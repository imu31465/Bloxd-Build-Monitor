export const id = 182;
export const ids = [182];
export const modules = {
  41449: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx,
      c: () => cx
    });
    var rx = Ox(21);
    let Kx = !1;

    function hx() {
      return Kx
    }

    function cx(xx) {
      Kx !== xx && (Kx = xx, rx.j.ao("replayViewer|videoExportChanged"))
    }
  },
  38729: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Dx,
      e: () => Jx,
      h: () => Sx,
      k: () => tx,
      m: () => Tx
    });
    var rx = Ox(737),
      Kx = Ox(2098),
      hx = Ox(5964);
    class cx {
      constructor(xx, Hx) {
        this.width = xx, this.ji = Hx, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * Hx)
      }
      push(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ox = this.data,
          rx = this.next * this.width;
        for (let Kx = 0; Kx < this.width; Kx++) Ox[rx + Kx] = xx[Hx + Kx];
        this.next = (this.next + 1) % this.ji, this.size = Math.min(this.size + 1, this.ji)
      }
      rows() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Ox = [],
          rx = (this.next - this.size + this.ji) % this.ji;
        for (let Kx = 0; Kx < this.size; Kx++) {
          const hx = (rx + Kx) % this.ji * this.width;
          this.data[hx + xx] >= Hx && Ox.push(Array.from(this.data.subarray(hx, hx + this.width)))
        }
        return Ox
      }
      lines() {
        return this.rows().map((xx => xx.join(",")))
      }
    }
    const Jx = 10,
      tx = {
        idle: 0,
        Wo: 1,
        mq: 2,
        lq: 3,
        nN: 4
      },
      Sx = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Dx = {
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
      ox = 12e3,
      ix = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      Xx = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Ix = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      jx = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Nx = ["nowMs", "change", "count"];

    function Ax(xx) {
      return "js" === xx ? Dx.jsClient : Dx.wasmClient
    }
    class fx {
      constructor() {
        this.steps = new cx(Jx, ox), this.events = new cx(Xx.length, ox), this.frames = new cx(Ix.length, ox), this.cameraSets = new cx(hx.d, 256), this.changes = new cx(Nx.length, 256)
      }
    }
    const Tx = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Xx.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(xx, Hx) {
        this.startedClient = xx, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ax(xx)) : Hx && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Dx.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new fx, null !== this.startedClient && this.changeAt(this.startedAtMs, Ax(this.startedClient), 1))
      }
      step(xx, Hx) {
        var Ox;
        xx[Hx + 6] !== tx.nN && (null === (Ox = this.rings) || void 0 === Ox || Ox.steps.push(xx, Hx))
      }
      cameraSet(xx, Hx) {
        var Ox;
        null === (Ox = this.rings) || void 0 === Ox || Ox.cameraSets.push(xx, Hx)
      }
      mouseMove(xx, Hx) {
        const Ox = this.rings;
        if (null === Ox) return;
        const rx = this.sample;
        rx[0] = xx.timeStamp, rx[1] = performance.now(), rx[2] = xx.movementX, rx[3] = xx.movementY, rx[4] = Hx ? 1 : 0, Ox.events.push(rx)
      }
      frame(xx, Hx, Ox, rx) {
        const Kx = this.rings;
        if (null === Kx || rx === Sx.none) return;
        const hx = this.sample;
        hx[0] = performance.now(), hx[1] = xx, hx[2] = Hx, hx[3] = Ox, hx[4] = rx, Kx.frames.push(hx)
      }
      change(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), xx, Hx)
      }
      changeAt(xx, Hx, Ox) {
        const rx = this.rings;
        if (null === rx) return;
        const Kx = this.sample;
        Kx[0] = xx, Kx[1] = Hx, Kx[2] = Ox, rx.changes.push(Kx)
      }
      dumpText() {
        var xx, Hx;
        const Ox = this.rings;
        return [`look records (${this.startedClient}): ${ix.join(",")}`, ...null !== (xx = null === Ox || void 0 === Ox ? void 0 : Ox.steps.lines()) && void 0 !== xx ? xx : [], `mousemove events: ${Xx.join(",")}`, ...null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.events.lines()) && void 0 !== Hx ? Hx : []].join("\n")
      }
      toJson(xx, Hx) {
        var Ox;
        const Kx = xx - 6e4,
          hx = this.rings,
          cx = function(xx, Hx) {
            var Ox;
            let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const hx = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.rows(rx, Kx)) && void 0 !== Ox ? Ox : [];
            return {
              columns: Hx,
              fromMs: 0 === hx.length ? null : hx[0][rx],
              rows: hx
            }
          };
        return {
          version: rx.c,
          client: null !== (Ox = this.startedClient) && void 0 !== Ox ? Ox : "not started",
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
          fA: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Hx,
          outcomes: tx,
          frameKinds: Sx,
          changes: Dx,
          lookSteps: cx(null === hx || void 0 === hx ? void 0 : hx.steps, ix),
          mouseMoves: cx(null === hx || void 0 === hx ? void 0 : hx.events, Xx, 1),
          frames: cx(null === hx || void 0 === hx ? void 0 : hx.frames, Ix),
          cameraSets: cx(null === hx || void 0 === hx ? void 0 : hx.cameraSets, jx),
          pageChanges: cx(null === hx || void 0 === hx ? void 0 : hx.changes, Nx)
        }
      }
      save(xx) {
        const Hx = JSON.stringify(this.toJson(performance.now(), xx));
        (0, Kx.e)(new Blob([Hx], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  38725: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      LOOK_DEBUG_HEADER: () => Dx,
      endLookDebugTake: () => Ax,
      noteLookDroppedCopy: () => fx,
      saveLookCapture: () => Tx,
      startLookDebug: () => Nx
    });
    var rx = Ox(5964),
      Kx = Ox(4160),
      hx = Ox(2282);
    const cx = new Map(Object.entries(rx.j).map((xx => {
      let [Hx, Ox] = xx;
      return [Ox, Hx]
    })));

    function Jx(xx) {
      return (0, hx.A)(xx).toFixed(1)
    }

    function tx(xx, Hx) {
      return `camera set by ${cx.get(xx[Hx+1])}: heading ${`${Jx(xx[Hx+2])} -> ${Jx(xx[Hx+4])}`} deg, pitch ${`${Jx(xx[Hx+3])} -> ${Jx(xx[Hx+5])}`} deg, at ${xx[Hx].toFixed(1)} ms`
    }
    var Sx = Ox(38729);
    const Dx = 2;

    function ox(xx) {
      return Number.isFinite(xx) ? String(Math.round(10 * xx) / 10) : String(xx)
    }

    function ix(xx) {
      return Number.isFinite(xx) ? xx.toFixed(1) : String(xx)
    }
    class Xx {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.mq = 0, this.pastLimit = 0, this.lockSkips = 0, this.nN = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.mq > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.mq > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Ix {
      constructor() {
        var xx = this;
        this.topicOn = (0, Kx.o)("look"), this.remote = (0, Kx.r)(), this.tally = new Xx, this.takes = null, this.started = !1, this.record = function(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Sx.m.step(Hx, Ox), !xx.topicOn) return;
          const rx = Hx[Ox],
            Kx = Hx[Ox + 1],
            hx = Hx[Ox + 2],
            cx = Hx[Ox + 3],
            Jx = Hx[Ox + 4],
            tx = Hx[Ox + 5],
            Dx = Hx[Ox + 6],
            Xx = Hx[Ox + 7],
            Ix = Hx[Ox + 8],
            jx = Hx[Ox + 9],
            Nx = xx.tally;
          switch (Nx.frames++, Dx) {
            case Sx.k.idle:
              return void Nx.idle++;
            case Sx.k.nN:
              return void Nx.nN++;
            case Sx.k.lq:
              return Nx.lockSkips++, void(0 === hx && 0 === cx || xx.outlier(`lock skip dropped raw (${ox(hx)}, ${ox(cx)}) at ${ix(rx)} ms`))
          }
          Nx.looked++, Number.isFinite(Kx) && (Nx.dtMin = Math.min(Nx.dtMin, Kx), Nx.dtMax = Math.max(Nx.dtMax, Kx), Nx.dtSum += Kx, Kx > 0 && (Nx.peakRate = Math.max(Nx.peakRate, Math.hypot(Jx, tx) / Kx))), Nx.raw[0] += hx, Nx.raw[1] += cx, Nx.turned[0] += Jx, Nx.turned[1] += tx;
          const Ax = Math.abs(hx) > jx || Math.abs(cx) > jx,
            fx = `raw (${ox(hx)}, ${ox(cx)}) over ${ix(Kx)} ms, limit ${ox(jx)}, filter v (${Xx.toFixed(3)}, ${Ix.toFixed(3)}) px/ms, at ${ix(rx)} ms`;
          Dx === Sx.k.mq ? (Nx.mq++, xx.outlier(`spike put right: ${fx} -> turned (${ox(Jx)}, ${ox(tx)})`)) : Ax ? (Nx.pastLimit++, xx.outlier(`kept past limit: ${fx}`)) : Kx > 50 && (Nx.longFrames++, xx.remote || xx.outlier(`long frame: ${fx}, turned in full`))
        }, this.onMouseMove = xx => {
          const Hx = null !== document.pointerLockElement;
          if (Sx.m.mouseMove(xx, Hx), !this.topicOn) return;
          const Ox = this.tally,
            {
              movementX: rx,
              movementY: Kx
            } = xx;
          Ox.events++;
          const hx = Math.max(Math.abs(rx), Math.abs(Kx));
          Ox.eventMax = Math.max(Ox.eventMax, hx), hx >= 200 && (Ox.bigEvents++, this.eventOutlier(`big mousemove (${rx}, ${Kx}) at ${ix(xx.timeStamp)} ms, lock ${Hx?"UJ":"free"}`))
        }, this.onLockChange = () => {
          const xx = document.pointerLockElement;
          xx ? Sx.m.lockGained() : Sx.m.change(Sx.b.lockLost), this.topicOn && (0, Kx.j)("look", `pointer lock ${xx?`gained (${xx.tagName.toLowerCase()})`:"lost"} at ${ix(performance.now())} ms`)
        }, this.onLockError = () => {
          Sx.m.change(Sx.b.lockError), this.topicOn && (0, Kx.j)("look", `pointer lock request failed at ${ix(performance.now())} ms`)
        }, this.onVisibility = () => {
          Sx.m.change("hidden" === document.visibilityState ? Sx.b.hidden : Sx.b.visible), this.topicOn && (0, Kx.j)("look", `page ${document.visibilityState} at ${ix(performance.now())} ms`)
        }, this.onFocus = () => {
          Sx.m.change(Sx.b.focus)
        }, this.onBlur = () => {
          Sx.m.change(Sx.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const xx = this.tally;
          if (this.tally = new Xx, !xx.moved() || this.remote && !xx.hasEvent()) return;
          const Hx = xx.looked > 0 ? xx.dtSum / xx.looked : NaN,
            Ox = [`${xx.frames} frames (${xx.looked} looked, ${xx.idle} idle${"wasm"===Sx.m.client?`, ${xx.nN} carried`:""})`, `dt avg ${ix(Hx)} min ${ix(xx.dtMin)} max ${ix(xx.dtMax)}, ${xx.longFrames} long`, `${xx.events} mousemoves (max ${ox(xx.eventMax)} px, ${xx.bigEvents} big)`, `raw (${ox(xx.raw[0])}, ${ox(xx.raw[1])}) turned (${ox(xx.turned[0])}, ${ox(xx.turned[1])})`, `peak ${xx.peakRate.toFixed(2)} px/ms`, `put right ${xx.mq}, past limit ${xx.pastLimit}, lock skips ${xx.lockSkips}`, "lock " + (document.pointerLockElement ? "UJ" : "free")];
          xx.dropped > 0 && Ox.push(`${xx.dropped} doubled spike copies dropped`), xx.cameraSets > 0 && Ox.push(`${xx.cameraSets} camera sets`), xx.cameraSetsLost > 0 && Ox.push(`${xx.cameraSetsLost} camera set records lost`), xx.lost > 0 && Ox.push(`${xx.lost} records lost`), xx.suppressed > 0 && Ox.push(`${xx.suppressed} outlier lines not shown`), (0, Kx.j)("look", `1s: ${Ox.join("; ")}`)
        }
      }
      start(xx, Hx) {
        if (Sx.m.start(xx, null !== document.pointerLockElement), this.takes = Hx, this.topicOn) {
          const {
            screen: Hx
          } = window;
          (0, Kx.j)("look", `start: ${xx} client, dpr ${window.devicePixelRatio}, screen ${Hx.width}x${Hx.height}, pointer lock ${document.pointerLockElement?"UJ":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, Kx.f)("look", (() => Sx.m.dumpText())))
      }
      outlier(xx) {
        const Hx = this.tally;
        Hx.outliers >= 20 ? Hx.suppressed++ : (Hx.outliers++, (0, Kx.j)("look", xx))
      }
      eventOutlier(xx) {
        const Hx = this.tally;
        Hx.eventLines >= 10 ? Hx.suppressed++ : (Hx.eventLines++, (0, Kx.j)("look", xx))
      }
      takeRecords() {
        if (null === this.takes) return;
        const xx = this.takes.look();
        if (xx.length >= Dx) {
          this.counted(Sx.b.stepsLost, xx[0]), this.counted(Sx.b.droppedCopies, xx[1]);
          for (let Hx = Dx; Hx + Sx.e <= xx.length; Hx += Sx.e) this.record(xx, Hx)
        }
        const Hx = this.takes.cameraSets();
        if (Hx.length >= rx.b) {
          this.counted(Sx.b.cameraSetsLost, Hx[0]);
          for (let xx = rx.b; xx + rx.d <= Hx.length; xx += rx.d) Sx.m.cameraSet(Hx, xx), this.topicOn && (this.tally.cameraSets++, this.outlier(tx(Hx, xx)))
        }
      }
      droppedCopy() {
        this.counted(Sx.b.droppedCopies, 1)
      }
      counted(xx, Hx) {
        if (0 === Hx) return;
        if (Sx.m.change(xx, Hx), !this.topicOn) return;
        const Ox = this.tally;
        xx === Sx.b.droppedCopies ? Ox.dropped += Hx : xx === Sx.b.stepsLost ? Ox.lost += Hx : Ox.cameraSetsLost += Hx
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let jx = null;

    function Nx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return jx ??= new Ix, jx.start(xx, Hx), jx.record
    }

    function Ax() {
      var xx;
      null === (xx = jx) || void 0 === xx || xx.endTake()
    }

    function fx() {
      var xx;
      null === (xx = jx) || void 0 === xx || xx.droppedCopy()
    }
    async function Tx(xx) {
      var Hx;
      null === (Hx = jx) || void 0 === Hx || Hx.takeRecords();
      const {
        clientHintsRead: rx,
        debugDeviceLines: Kx
      } = await Ox.e(35).then((() => Ox(35835)));
      await rx, Sx.m.save({
        ...xx,
        device: Kx()
      })
    }
  },
  41411: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx
    });
    var rx = Ox(21),
      Kx = Ox(1499),
      hx = Ox(2738);
    const cx = "Reconnecting";
    class Jx {
      constructor(xx) {
        this.hooks = xx, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = xx => {
          xx.persisted || this.leave()
        }, this.controller = new hx.k((Hx => xx.reconnect(Hx)), {
          isSessionLive: () => !this.ended && xx.isLive(),
          onPhaseChanged: xx => {
            this.onPhaseChanged(xx)
          },
          onReconnected: Hx => {
            xx.onReconnected(Hx)
          },
          onGaveUp: Hx => {
            !this.ended && xx.isLive() && xx.onGaveUp(this.sessionBased, Hx)
          }
        })
      }
      onInitialInfo(xx, Hx) {
        this.graceMs = xx, this.sessionBased = Hx
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(xx) {
        this.ended || this.controller.onConnectionLost(xx, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const xx = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          Hx = this.controller.heldToken;
        this.end(), xx && "" !== Hx && this.hooks.releaseSeat(Hx)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(xx) {
        const Hx = (0, hx.z)(xx);
        Hx !== this.stopped && (this.stopped = Hx, this.hooks.freeze(Hx));
        const Ox = "frozen" === xx || "resuming" === xx && this.frozen;
        Ox && !this.frozen ? (0, Kx.v)(cx, {
          overridesPause: !0
        }) : !Ox && this.frozen && (0, Kx.u)(cx), this.frozen = Ox, this.setListening("connected" !== xx), rx.j.ao(hx.w, Ox ? "frozen" : xx)
      }
      setListening(xx) {
        xx !== this.listening && (this.listening = xx, xx ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  41414: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    var rx = Ox(40045);
    class Kx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = xx, this.now = Hx, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var xx;
          const Hx = this.now(),
            Ox = Hx - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Hx;
          const Kx = "visible" === document.visibilityState;
          !Kx || Ox && this.wasVisible || (this.resumedAt = Hx), this.wasVisible = Kx, Kx && null !== (xx = rx.b.serverSilenceExcused) && void 0 !== xx && xx.call(rx.b) ? this.lastHeardAt = Hx : Kx && Hx - this.lastHeardAt > 12e3 && Hx - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Hx(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  41430: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ix,
      i: () => Xx
    });
    var rx = Ox(2056),
      Kx = Ox(212),
      hx = Ox(2033),
      cx = Ox(2159),
      Jx = Ox(1373),
      tx = Ox(142),
      Sx = Ox(1294);
    async function Dx(xx, Hx) {
      const {
        "3PSIDMCPP": Ox
      } = await (0, Sx.postJsonWithMetricsCookiesAndJsonResponse)(`${Jx.clientSideServerUrls.indexUrl}/index/app-attestation`, Hx, {
        retries: 0
      }, xx.getMetricsCookies());
      xx.setAppAttestedAuthJwt(Ox)
    }
    async function ox(xx) {
      if ("mobileAndroid" === tx.siteUsed && await async function(xx) {
          try {
            return await Dx(xx, {
              trafficCode: await xx.getTrafficCode()
            }), !0
          } catch (Hx) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Hx), !1
          }
        }(xx)) return !0;
      try {
        const {
          token: Hx
        } = await (0, cx.d)();
        return await Dx(xx, {
          appCheckToken: Hx
        }), !0
      } catch (Hx) {
        return Hx instanceof rx.b && "failed" === Hx.code ? (console.warn("The app couldn't get an App Check token:", Hx), xx.markAppAttestationTried()) : console.error("Failed to attest the app:", Hx), !1
      }
    }
    async function ix(xx, Hx) {
      return function(xx) {
        return "object" === typeof xx && null !== xx && xx.code === Kx.e.VpnIp.code
      }(Hx) && function(xx) {
        return hx.c.supports("appCheck") && xx.isLoggedIn() && !xx.hasTriedAppAttestation()
      }(xx) && await ox(xx)
    }
    async function Xx(xx, Hx) {
      try {
        return await Hx()
      } catch (Ox) {
        if (!await ix(xx, Ox)) throw Ox
      }
      return Hx()
    }
  },
  41421: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ix,
      f: () => Dx
    });
    var rx = Ox(212),
      Kx = Ox(2186),
      hx = Ox(1379),
      cx = Ox(10444);
    const Jx = [250, 500, 1e3, 2e3, 1250],
      tx = 406;

    function Sx(xx) {
      if ("object" !== typeof xx || null === xx) return !1;
      const {
        code: Hx,
        message: Ox
      } = xx, Kx = rx.e.duplicateLobbyNameError;
      return (Hx === Kx.code || Hx === tx) && (Ox === Kx.text || Ox === Kx.text + rx.n)
    }
    async function Dx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx.d;
      for (let Kx = 0;; Kx++) {
        let cx;
        (0, hx.p)(Hx);
        try {
          return await xx()
        } catch (rx) {
          if (cx = Jx[Kx], void 0 === cx || !Sx(rx)) throw rx
        }
        await Ox(cx, Hx)
      }
    }
    const ox = new Set([rx.e.duplicateLobbyNameError.code, rx.e.lobbyCantBeCreated.code, rx.e.roomDisposedEarlyError.code, rx.e.roomDisposedLateError.code, rx.e.serverRoomLimitReached.code]);

    function ix(xx) {
      if (Sx(xx)) return !0;
      const Hx = (0, cx.i)(xx);
      return "number" === typeof Hx && ox.has(Hx)
    }
  },
  10426: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Sx,
      g: () => tx
    });
    var rx = Ox(409);

    function Kx(xx) {
      if (!xx.startsWith("{")) return xx;
      let Hx;
      try {
        Hx = JSON.parse(xx)
      } catch {
        return xx
      }
      return function(xx) {
        if (null === (0, rx.we)(xx)) return !1;
        const {
          params: Hx
        } = xx;
        return void 0 === Hx || "object" === typeof Hx && null !== Hx && Object.values(Hx).every((xx => "string" === typeof xx))
      }(Hx) ? Hx : xx
    }
    var hx = Ox(1360),
      cx = Ox(1430);

    function Jx(xx) {
      return (0, hx.z)(cx.f.get().getCurrentLanguageCode(), xx.translationKey, xx.params)
    }

    function tx(xx) {
      const Hx = Kx(xx);
      return "string" === typeof Hx ? Hx : Jx(Hx)
    }

    function Sx(xx) {
      const Hx = Kx(xx);
      return "string" === typeof Hx ? Hx : Jx({
        translationKey: "moderation:kicked",
        params: {
          reason: Jx(Hx)
        }
      })
    }
  },
  38919: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ix,
      h: () => Dx,
      k: () => Xx,
      l: () => ox
    });
    var rx = Ox(409),
      Kx = Ox(778),
      hx = Ox(793),
      cx = Ox(29);
    const Jx = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      tx = "playSessionGameNameWithVariation",
      Sx = "wasMatchmakePlayer";

    function Dx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j;
      (0, hx.i)(xx, Jx)
    }

    function ox() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j).setItem(Sx, !0)
    }

    function ix() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j;
      return (0, hx.d)(xx, Jx)
    }

    function Xx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx.j;
      const Ox = (0, hx.d)(Hx, Jx),
        Dx = function(xx) {
          const Hx = xx.getItem(tx);
          return "string" !== typeof Hx ? null : Hx
        }(Hx),
        ox = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j).getItem(Sx)
        }(Hx);
      let ix;
      return ix = null !== Ox && null !== Dx && (0, hx.f)(Hx, Jx) && function(xx, Hx, Ox) {
          const Kx = (0, rx.Yb)(xx),
            hx = (0, rx.Yb)(Hx),
            cx = (0, rx.Sb)(xx),
            Jx = (0, rx.Sb)(Hx);
          return !(Kx !== hx || !Ox) || Kx === hx && cx === Jx
        }(Dx, xx, ox) ? Ox : (0, Kx.d)(), (0, hx.k)(Hx, Jx, ix), Hx.setItem(tx, xx),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j).removeItem(Sx)
        }(Hx), ix
    }
  },
  38910: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Px,
      i: () => zx
    });
    var rx = Ox(1235),
      Kx = Ox(224),
      hx = Ox(401),
      cx = Ox(737),
      Jx = Ox(409),
      tx = Ox(1240),
      Sx = Ox(769),
      Dx = Ox(812),
      ox = Ox(5616),
      ix = Ox(99),
      Xx = Ox(142),
      Ix = Ox(2082),
      jx = Ox(111),
      Nx = Ox(38919),
      Ax = Ox(29),
      fx = Ox(786),
      Tx = Ox(739),
      ax = Ox(38496);

    function Px() {
      var xx, Hx;
      return [...null !== (xx = navigator.languages) && void 0 !== xx ? xx : [null !== (Hx = navigator.language) && void 0 !== Hx ? Hx : "none"], "en-Gb"]
    }

    function zx(xx, Hx, Ox, zx, Wx) {
      const Yx = (0, rx.l)(Hx) ? (0, rx.t)(Hx) : null,
        Fx = xx.isLoggedIn() && void 0 !== (0, Kx.b)(hx.r, Xx.siteUsed) ? (0, Tx.i)() : null,
        ux = {
          cookies: (0, Ix.getAllCookiesForGameNameWithVariation)(Hx),
          isMobile: (0, ix.isMobile)(),
          isUsingCustomGameTexturePack: null !== Yx && Wx(Yx),
          generalCookies: {
            joinDiscord: !!Ax.g.getItem("DiscordPressed"),
            newGo: ox.e,
            ...xx.getMetricsCookies(),
            trafficCode: zx,
            compliance: ix.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, ix.getBrowserName)(),
            version: (0, ix.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, ix.getPlatformType)(),
            deviceType: (0, jx.d)()
          },
          isLoggedIn: xx.isLoggedIn(),
          lobbyName: Ox,
          languages: Px(),
          version: cx.c,
          siteUsed: Xx.siteUsed,
          subsiteUsed: Xx.subsiteUsed,
          playSessionId: (0, Nx.k)(Hx),
          visitSessionId: (0, fx.getVisitSessionId)(),
          clientReason: Sx.u.reason,
          budgetBasis: (0, ax.g)(),
          ...null !== Dx.s && {
            diagClaim: Dx.s.claimId
          },
          ...null !== Fx && {
            webGpuLoss: Fx
          }
        };
      return null !== Yx && (0, Jx.Ic)(Yx) ? (ux.lobbyName = (0, rx.h)(Yx, (0, rx.p)(Hx), Ox), {
        roomName: `classic_${tx.e}`,
        joinOptions: ux
      }) : {
        roomName: Hx,
        joinOptions: ux
      }
    }
  },
  41440: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Xx,
      i: () => ix
    });
    const rx = "ue:",
      Kx = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      hx = "[A-Za-z0-9]{1,24}",
      cx = 15,
      Jx = new RegExp(`^${hx}$`);
    new RegExp(`^${rx}(${[...Kx,"other"].join("|")}):(?:n|k(${hx})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function tx(xx, Hx, Ox, hx, tx) {
      const Sx = "string" === typeof xx && Kx.includes(xx) ? xx : "other";
      let Dx = "n";
      return "string" === typeof Hx ? Dx = Jx.test(Hx) ? `k${Hx}` : "n" : "number" === typeof Ox && Number.isInteger(Ox) && Ox >= 0 && Ox <= cx && (Dx = `b${Ox}`), `${rx}${Sx}:${Dx}:${hx?1:0}${tx?1:0}`
    }
    var Sx = Ox(2019),
      Dx = Ox(2086);
    let ox = null;

    function ix(xx) {
      const Hx = xx instanceof Element && xx !== document.body && xx !== document.documentElement && !(0, Sx.t)(xx) && !xx.closest("#root");
      return {
        editable: (0, Dx.d)(xx),
        outsideView: Hx
      }
    }

    function Xx(xx) {
      return ox ??= function(xx) {
        try {
          const {
            editable: Hx,
            outsideView: Ox
          } = ix(xx.target), rx = xx;
          return tx(xx.type, rx.code, rx.button, Hx, Ox)
        } catch {
          return tx(null, null, null, !1, !1)
        }
      }(xx), ox
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);