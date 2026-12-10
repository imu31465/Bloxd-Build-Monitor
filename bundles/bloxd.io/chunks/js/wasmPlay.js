export const id = 85;
export const ids = [85];
export const modules = {
  43912: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      d: () => ns
    });
    const us = "The world isn't loaded, so no blocks can be seen.",
      ns = "The world isn't loaded, so nothing in it can be seen."
  },
  41001: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Us,
      h: () => Es,
      k: () => Ps,
      m: () => Zs,
      p: () => os,
      s: () => bs
    });
    var us = Gs(67),
      ns = Gs(868);
    const cs = {
      frame: ss => {
        const ws = requestAnimationFrame((() => {
          ss()
        }));
        return () => {
          cancelAnimationFrame(ws)
        }
      },
      afterFrame: ss => {
        const ws = setTimeout(ss, 0);
        return () => {
          clearTimeout(ws)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class Es {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ns.e,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cs,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = ss, this.page = ws, this.onHiddenMount = Gs, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1
      }
      request(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (ss(), () => {}) : (ws ? this.waiting.unshift(ss) : this.waiting.push(ss), this.schedule(), () => {
          const ws = this.waiting.indexOf(ss);
          ws >= 0 && (this.waiting.splice(ws, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.mountWhile((() => !0))
      }
      finish(ss) {
        const ws = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ss() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(ws))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? ws() : this.page.afterFrame(ws)
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const ws = performance.now();
        for (; this.waiting.length > 0 && ss() && (this.mountNext(), !(performance.now() - ws >= 30)););
      }
      mountWhile(ss) {
        for (; this.waiting.length > 0 && ss();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ss => {
          this.cancelIdle = null, this.mountForTask((() => ss.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const ss = this.waiting.shift(),
          ws = !this.shown,
          Gs = performance.now();
        try {
          ss()
        } finally {
          ws && this.onHiddenMount(performance.now() - Gs), this.settle()
        }
      }
      settle() {
        0 === this.waiting.length && this.stop()
      }
      stop() {
        var ss, ws, Gs;
        null === (ss = this.cancelIdle) || void 0 === ss || ss.call(this), this.cancelIdle = null, null === (ws = this.cancelFrame) || void 0 === ws || ws.call(this), this.cancelFrame = null, null === (Gs = this.cancelAfterFrame) || void 0 === Gs || Gs.call(this), this.cancelAfterFrame = null
      }
    }
    let Ks = null;

    function bs(ss) {
      return Ks = ss, () => {
        Ks === ss && (Ks = null)
      }
    }

    function os() {
      var ss;
      null === (ss = Ks) || void 0 === ss || ss.hurry()
    }

    function Zs(ss) {
      null !== Ks ? Ks.finish(ss) : ss()
    }
    const Us = (0, us.createContext)(null);

    function Ps(ss) {
      let {
        children: ws,
        first: Gs = !1
      } = ss;
      const ns = (0, us.useContext)(Us),
        [cs, Es] = (0, us.useState)(null === ns);
      return (0, us.useEffect)((() => {
        if (!cs && null !== ns) return ns.request((() => {
          Es(!0)
        }), Gs)
      }), [Gs, cs, ns]), cs ? (0, us.createElement)(us.Fragment, null, ws) : null
    }
  },
  6880: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Zs
    });
    var us = Gs(22),
      ns = Gs(25),
      cs = Gs(1490),
      Es = Gs(2745);
    const Ks = 3e4,
      bs = 1e3;

    function os() {
      return "visible" === document.visibilityState && "inGame" === us.e.get("gameState") && (0, cs.y)()
    }

    function Zs(ss, ws) {
      (0, Es.q)() || function(ss, ws, Gs) {
        let us = 0;
        const ns = setInterval((() => {
          ws() && (us += bs, us >= ss && (clearInterval(ns), Gs()))
        }), bs)
      }(Ks, os, (() => {
        ws().then((() => {
          ss(`saved for the player after ${Ks/1e3} s of play`), (0, Es.A)(), ns.j.bo("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  11369: (ss, ws, Gs) => {
    function us(ss, ws) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(ws * ss.length))]
    }

    function ns(ss) {
      return ss.toFixed(1)
    }
    Gs.d(ws, {
      c: () => ns,
      d: () => us
    })
  },
  41941: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os,
      g: () => Zs,
      i: () => ms,
      m: () => Cs,
      o: () => ls
    });
    var us = Gs(6880),
      ns = Gs(11369),
      cs = Gs(2745);
    const Es = 20,
      Ks = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function bs(ss) {
      return [...ss].sort(((ss, ws) => ss - ws))
    }
    const os = [];

    function Zs(ss, ws, Gs) {
      return `${ss},${ws},${Gs}`
    }
    class Us {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ss, ws) {
        var Gs;
        const us = null !== (Gs = this.pending.get(ss)) && void 0 !== Gs ? Gs : [];
        us.push({
          editAt: ws,
          meshJobId: 0
        }), this.pending.set(ss, us)
      }
      frame(ss) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ss - this.lastFrameAt)), this.lastFrameAt = ss, this.frames++, ss - this.windowStart >= 1e3 && this.summarise(ss)
      }
      sent(ss, ws, Gs, us, ns, cs, Es) {
        this.jobs.set(ws, {
          sentAt: Es,
          receivedAt: 0,
          ahead: Gs,
          inFlight: us,
          capacity: ns,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Gs), this.maxCapacity = Math.max(this.maxCapacity, ns);
        for (const bs of null !== (Ks = this.pending.get(ss)) && void 0 !== Ks ? Ks : []) {
          var Ks;
          cs.includes(bs.meshJobId) || (bs.meshJobId = ws)
        }
      }
      received(ss, ws, Gs) {
        const us = this.jobs.get(ss);
        void 0 !== us && (this.roundTrips.push(Gs - us.sentAt), us.receivedAt = Gs, us.jobMs = ws)
      }
      failed(ss) {
        this.jobs.delete(ss)
      }
      reassign(ss, ws, Gs) {
        this.jobs.delete(ws);
        for (const ns of null !== (us = this.pending.get(ss)) && void 0 !== us ? us : []) {
          var us;
          ns.meshJobId === ws && (ns.meshJobId = Gs)
        }
      }
      applied(ss, ws, Gs) {
        const us = this.jobs.get(ws);
        this.jobs.delete(ws), void 0 !== us && this.show(ss, us, Gs, (ss => ss.meshJobId === ws))
      }
      emptied(ss, ws) {
        const Gs = {
          sentAt: ws,
          receivedAt: ws,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(ss, Gs, ws, (() => !0))
      }
      show(ss, ws, Gs, us) {
        const ns = this.pending.get(ss);
        if (!ns) return;
        const cs = ns.filter((ns => !us(ns) || (this.record(ss, ns.editAt, ws, Gs), !1)));
        cs.length > 0 ? this.pending.set(ss, cs) : this.pending.delete(ss)
      }
      Qo(ss) {
        this.reported += ss, this === xs && this.reported >= Es && null !== qs && (qs(), qs = null)
      }
      record(ss, ws, Gs, us) {
        const ns = {
          totalMs: us - ws,
          slotMs: Gs.sentAt - ws,
          workerMs: Gs.receivedAt - Gs.sentAt,
          applyMs: us - Gs.receivedAt,
          ahead: Gs.ahead,
          inFlight: Gs.inFlight,
          capacity: Gs.capacity,
          jobMs: Gs.jobMs
        };
        if (this.edits[this.nextEdit] = ns, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(ns.totalMs), this.Qo(1), ns.totalMs < 100 || ++this.outliers > 5) return;
        const Es = ss => Math.round(ss);
        (0, cs.l)("remesh", `slow edit (${ss}) shown in ${Es(ns.totalMs)} ms: slot ${Es(ns.slotMs)}, worker ${Es(ns.workerMs)} (${ns.ahead} ahead, ${ns.inFlight}/${ns.capacity} in flight; job ${Es(ns.jobMs)}), apply ${Es(ns.applyMs)}`)
      }
      summarise(ss) {
        const ws = (ss - this.windowStart) / 1e3;
        for (const [Gs, us] of this.pending) {
          const ws = us.filter((ws => ss - ws.editAt <= 1e4));
          this.gaveUp += us.length - ws.length, this.Qo(us.length - ws.length), ws.length > 0 ? this.pending.set(Gs, ws) : this.pending.delete(Gs)
        }
        for (const [Gs, us] of this.jobs) ss - us.sentAt > (us.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Gs);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const ss = bs(this.roundTrips),
            Gs = bs(this.windowEdits),
            us = Math.max(0, this.outliers - 5);
          (0, cs.l)("remesh", `${Math.round(this.frames/ws)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,ns.d)(ss,.5))} max ${Math.round((0,ns.d)(ss,1))} ms | ${Gs.length} edits shown, p50 ${Math.round((0,ns.d)(Gs,.5))} max ${Math.round((0,ns.d)(Gs,1))} ms${us>0?`, ${us} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = ss, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ss = Ks.map((ss => {
          const ws = bs(this.edits.map((ws => ws[ss])));
          return `${ss}: p50 ${Math.round((0,ns.d)(ws,.5))} p90 ${Math.round((0,ns.d)(ws,.9))} max ${Math.round((0,ns.d)(ws,1))}`
        }));
        return [`${this.edits.length} edits`, ...ss].join("\n")
      }
      dump() {
        const ss = this.edits.map((ss => Ks.map((ws => Math.round(10 * ss[ws]) / 10)).join(",")));
        return [this.stats(), Ks.join(","), ...ss].join("\n")
      }
    }
    class Ps {
      constructor(ss, ws) {
        this.log = ss, this.YZ = ws
      }
      edit(ss, ws, Gs) {
        const [us, ns, cs] = this.YZ.Xo.XEs(ss, ws, Gs), Es = this.YZ.Xo.Rx.Wx(us, ns, cs);
        Es && Es.Sx && this.log.edit(Zs(us, ns, cs), performance.now())
      }
      sent(ss, ws, Gs, us, ns) {
        this.log.sent(Zs(ss.i, ss.j, ss.k), ws, Gs, us, ns, os, performance.now())
      }
      received(ss) {
        this.log.received(ss.meshJobId, ss.jobMs, performance.now())
      }
      failed(ss) {
        this.log.failed(ss)
      }
      applied(ss, ws) {
        this.log.applied(Zs(ss.i, ss.j, ss.k), ws, performance.now())
      }
    }
    let xs = null,
      qs = null,
      ks = !1,
      Qs = null;

    function Ms() {
      return new Promise((ss => {
        null !== xs && xs.reported >= Es ? ss() : qs = ss
      }))
    }

    function ls() {
      const ss = new Us;
      return xs = ss, (0, cs.i)("remesh", (() => ss.dump())), (0, cs.e)("remeshStats", (() => {
        console.log(ss.stats())
      })), ks || (ks = !0, (0, us.b)((ss => {
        (0, cs.l)("remesh", ss)
      }), Ms)), ss
    }

    function Cs(ss) {
      const ws = ls();
      Qs = new Ps(ws, ss), ss.mF.meshProbe = Qs, ss.on("beforeRender", (() => {
        ws.frame(performance.now())
      }))
    }

    function ms(ss, ws, Gs) {
      var us;
      null === (us = Qs) || void 0 === us || us.edit(ss, ws, Gs)
    }
  },
  37408: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    const us = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ns = {
        ...us,
        radius: 33,
        target: [0, 3.9, 0]
      },
      cs = {
        player: us,
        store: ns,
        showcase: {
          ...ns,
          target: [0, 1.9, 0]
        }
      }
  },
  37154: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    const us = new Set(["chunkBorders"])
  },
  40772: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      e: () => us
    });
    const us = 3,
      ns = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  37401: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => os
    });
    var us = Gs(1860),
      ns = Gs(37408);

    function cs(ss) {
      var ws;
      return {
        ...ns.e.store,
        yaw: ns.e.store.yaw + (null !== (ws = us.d[ss].previewYaw) && void 0 !== ws ? ws : 0)
      }
    }

    function Es(ss, ws) {
      ss instanceof Promise ? ss.then(ws).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : ws(ss)
    }
    class Ks {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Es(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var ws;
        this.view = ss, null === (ws = this.opened) || void 0 === ws || ws.show(ss)
      }
      resize(ss, ws) {
        var Gs;
        this.size = {
          width: ss,
          height: ws
        }, null === (Gs = this.opened) || void 0 === Gs || Gs.resize(ss, ws)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class bs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Es(ss, (ss => {
          if (this.closed) ss.close();
          else {
            this.opened = ss, null !== this.size && ss.resize(...this.size);
            for (const [ws, Gs] of this.cosmetics) ss.setCosmetic(ws, Gs);
            null !== this.armour && ss.setArmour(this.armour), this.still && ss.setStill(!0), this.parked && ss.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, ws;
        return null !== (ss = null === (ws = this.opened) || void 0 === ws ? void 0 : ws.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, ws) {
        var Gs;
        this.cosmetics.set(ss, ws), null === (Gs = this.opened) || void 0 === Gs || Gs.setCosmetic(ss, ws)
      }
      setNametag(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.setNametag(ss)
      }
      playEmote(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.playEmote(ss)
      }
      setArmour(ss) {
        var ws;
        this.armour = ss, null === (ws = this.opened) || void 0 === ws || ws.setArmour(ss)
      }
      setParked(ss) {
        var ws;
        this.parked = ss, null === (ws = this.opened) || void 0 === ws || ws.setParked(ss)
      }
      setStill(ss) {
        var ws;
        this.still = ss, null === (ws = this.opened) || void 0 === ws || ws.setStill(ss)
      }
      setOrbit(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var ws;
        await this.ready, await (null === (ws = this.opened) || void 0 === ws ? void 0 : ws.untilDrawn(ss))
      }
      resize() {
        for (var ss, ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        this.size = Gs, null === (ss = this.opened) || void 0 === ss || ss.resize(...Gs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const os = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ss) {
        this.host = ss
      }
      setDefaultHost(ss) {
        this.makeDefault = ss
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ss) {
        return new Ks(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Ks(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Ks(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, ws) {
        return new bs(this.current().openCharacter(ss, ws))
      }
    }
  },
  43274: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      reportShaderPackCouldntRun: () => Us,
      reportShaderPackFailedInGame: () => Ps,
      reportShaderPackSession: () => xs
    });
    var us = Gs(676),
      ns = Gs(824),
      cs = Gs(1789),
      Es = Gs(2132),
      Ks = Gs(1798),
      bs = Gs(40365),
      os = Gs(1005),
      Zs = Gs(5141);

    function Us(ss) {
      (0, Es.reportClientError)("matchmake_failed", ss, us.p[us.p.SHADER_PACK])
    }

    function Ps() {
      Us("shaderPack:failedToCompile"), Zs.shaderPackPage.loadActive().then((async ss => {
        if (null !== ss && void 0 !== ss && ss.presetCopy) {
          const {
            turnOffFailedPreset: ws
          } = await Gs.e(162).then((() => Gs(8917)));
          await ws(ss.presetCopy)
        }
      })).catch((ss => {
        console.error("Failed to turn off the shader pack preset", ss)
      }))
    }
    async function xs(ss, ws) {
      var Gs;
      const us = null === (Gs = await Zs.shaderPackPage.preload()) || void 0 === Gs ? void 0 : Gs.listing,
        Es = (0, bs.b)();
      us && null !== Es && await Ks.e.reportShaderPackSession(ss, {
        packId: us.packId,
        sourceHash: us.sourceHash,
        game: (0, cs.i)(ws, ns.y, "other"),
        playSessionId: Es,
        visitSessionId: (0, os.getVisitSessionId)()
      })
    }
  },
  37224: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(1510);

    function ns() {
      var ss, ws;
      return null !== (ss = null === (ws = screen.orientation) || void 0 === ws ? void 0 : ws.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const cs = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && ns() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = ns(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, us.Yx)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const ss of this.resizers) ss()
          }
        }), 1e3)
      }
      heldSizer(ss) {
        let ws = !1;
        return () => {
          if (ws && this.isHeld()) return null;
          const Gs = ss();
          return ws ||= null !== Gs, Gs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  11569: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      e: () => Es,
      i: () => Ks,
      m: () => cs
    });
    let us = Promise.resolve(),
      ns = !1;

    function cs(ss) {
      us = ss, ns = !1;
      const ws = () => {
        us === ss && (ns = !1)
      };
      ss.then(ws, ws)
    }

    function Es() {
      return us
    }

    function Ks() {
      ns = !0
    }

    function bs() {
      return ns
    }
  },
  40372: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      e: () => cs,
      f: () => Ks
    });
    let us = 0;
    const ns = new Set;

    function cs(ss) {
      us++;
      const ws = () => {
        if (us--, 0 === us)
          for (const ss of [...ns]) ss()
      };
      return ss.then(ws, ws), ss
    }

    function Es() {
      return us > 0
    }

    function Ks(ss) {
      return new Promise((ws => {
        let Gs = !1;
        const cs = () => {
            Gs || (Gs = !0, clearTimeout(Es), ns.delete(cs), setTimeout(ws, 0))
          },
          Es = setTimeout(cs, ss);
        0 !== us ? ns.add(cs) : cs()
      }))
    }
  },
  40354: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      e: () => cs
    });
    const us = 2;

    function ns(ss) {
      var ws;
      return !0 !== (null === ss || void 0 === ss ? void 0 : ss.saveData) && !/2g$/.test(null !== (ws = null === ss || void 0 === ss ? void 0 : ss.effectiveType) && void 0 !== ws ? ws : "")
    }

    function cs() {
      return ns(navigator.connection)
    }

    function Es() {
      return ss = navigator.connection, ws = navigator.hardwareConcurrency, void 0 !== ss && ns(ss) && "cellular" !== ss.type && void 0 !== ws && ws > 0 && ws <= us;
      var ss, ws
    }
  },
  45275: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      g: () => os,
      k: () => bs
    });
    var us = Gs(2110);
    const ns = 33177600,
      cs = 3e4;
    let Es = !1;

    function Ks(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Ks = 1,
        type: bs = "image/png",
        quality: os
      } = us;
      return ss.Ho() ? Es ? Promise.reject(new Error("A screenshot is already being taken")) : (Es = !0, new Promise(((us, Zs) => {
        let Us, Ps = 2,
          xs = null;
        const qs = () => {
          var ws;
          Es = !1, null === (ws = xs) || void 0 === ws || ws(), clearTimeout(Us);
          try {
            ss.restoreSize()
          } catch (Gs) {
            console.error("A screenshot couldn't size the canvas back", Gs)
          }
        };
        Us = setTimeout((() => {
          qs(), Zs(new Error("No frame was drawn to capture"))
        }), cs);
        try {
          const us = function(ss, ws, Gs) {
            const us = Math.max(1, ss),
              cs = Math.max(1, ws),
              Es = Math.min(1, Gs / Math.max(us, cs), Math.sqrt(ns / (us * cs)));
            return {
              width: Math.max(1, Math.floor(us * Es)),
              height: Math.max(1, Math.floor(cs * Es))
            }
          }(ws, Gs, ss.maxTextureSize);
          ss.resize(us.width, us.height, Ks * us.width / Math.max(1, ws))
        } catch (ks) {
          return qs(), void Zs(ks)
        }
        xs = ss.onFrameDrawn((() => {
          if (Ps--, Ps > 0) return;
          const {
            canvas: ws
          } = ss, Gs = {
            width: ws.width,
            height: ws.height
          };
          try {
            "toBlob" in ws ? ws.toBlob((ss => {
              ss ? us({
                blob: ss,
                ...Gs
              }) : Zs(new Error("The canvas gave no image"))
            }), bs, os) : ws.convertToBlob({
              type: bs,
              quality: os
            }).then((ss => {
              us({
                blob: ss,
                ...Gs
              })
            }), Zs)
          } catch (ks) {
            Zs(ks)
          } finally {
            qs()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function bs(ss) {
      return ss.Ho() ? new Promise(((ws, Gs) => {
        let us;
        const ns = ss.onFrameDrawn((() => {
          ns(), clearTimeout(us), createImageBitmap(ss.canvas).then(ws, Gs)
        }));
        us = setTimeout((() => {
          ns(), Gs(new Error("No frame was drawn to take"))
        }), cs)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function os(ss, ws, Gs) {
      try {
        const ns = await Ks(ss, ws, Gs);
        (0, us.b)(ns.blob, `bloxd-screenshot-${ns.width}x${ns.height}-${Date.now()}.png`)
      } catch (ns) {
        console.error("Error taking screenshot:", ns)
      }
    }
  },
  41667: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    const us = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    }
  },
  43233: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(405),
      ns = Gs(763),
      cs = Gs(41);

    function Es() {
      cs.f.setItem(us.Hb, cs.f.getItem(us.Hb) + 1), (0, ns.is99NightsCrazyGamesBundle)() && cs.f.setItem(us.Fb, cs.f.getItem(us.Fb) + 1)
    }
  },
  37182: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      f: () => ns
    });
    let us = null;

    function ns() {
      us = performance.now()
    }

    function cs() {
      return us
    }
  },
  45193: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => Ss,
      D: () => hs,
      F: () => ds,
      J: () => Rs,
      L: () => Bs,
      M: () => ts,
      N: () => es,
      P: () => as,
      T: () => Ys,
      V: () => Ts,
      c: () => fs,
      f: () => Vs,
      h: () => Os,
      l: () => Ns,
      o: () => Is,
      s: () => zs,
      v: () => Ws,
      x: () => Hs
    });
    var us = Gs(1675),
      ns = Gs(25),
      cs = Gs(1490),
      Es = Gs(3853),
      Ks = Gs(7093),
      bs = Gs(7058),
      os = Gs(5776);
    let Zs, Us = !1,
      Ps = !1,
      xs = !1,
      qs = !1;
    const ks = 1300,
      Qs = 3e3;
    let Ms = 0,
      ls = !1,
      Cs = !1,
      ms = 0;
    const gs = 2;
    let rs = !1,
      Ds = !1;
    const ys = new Set,
      Fs = new Set;

    function zs() {
      return Us
    }

    function Os() {
      return Cs
    }

    function Is() {
      return Ds
    }

    function es() {
      return (0, cs.y)() && !Ds
    }

    function Bs(ss) {
      let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss !== Ds) {
        Ds = ss;
        for (const ss of [...Fs]) ss(Ds);
        ws && Ys()
      }
    }

    function Hs(ss) {
      return Fs.add(ss), () => {
        Fs.delete(ss)
      }
    }

    function Ts() {
      (0, Ks.f)(Es.D.Menu, (0, cs.y)() ? 0 : Es.D.Menu)
    }

    function hs() {
      Cs = !1, ms = 0, Ts(), Ys()
    }

    function Ss(ss) {
      return ys.add(ss), () => {
        ys.delete(ss)
      }
    }

    function ts(ss) {
      Ps = !1, ss !== Us && (Us = ss, qs = !1, clearTimeout(Zs), xs = !Us && rs, Us ? (ls = !1, Cs = !1, ms = 0) : es() && !rs && (Cs = !0), rs = !1, Us && !es() && As(), is(), xs && Ys())
    }

    function Rs(ss) {
      ss !== ls && (ls = ss, ss || Ys())
    }

    function Ws() {
      Ps = !1, qs || !0 !== (0, os.e)() || (qs = !0, clearTimeout(Zs), Zs = setTimeout(Ls, ks))
    }

    function Vs() {
      return (!Ps || performance.now() - Ms > Qs) && (Ps = (0, bs.N)().lockPointer(), Ms = performance.now()), Ps
    }

    function Ls() {
      ps() && vs() && Vs()
    }

    function ps() {
      return es() && !Us && !ls && !(0, us.n)()
    }

    function vs() {
      return xs && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, os.b)()
    }

    function Ys() {
      es() ? ps() && !Cs && vs() && Vs() : Us && !rs && As()
    }

    function as() {
      Cs ? (0, os.d)() ? Xs() : ms = gs : Ys()
    }

    function fs() {
      ms > 0 && 0 === --ms && Xs()
    }

    function Ns() {
      ms = 0
    }

    function Xs() {
      ps() && !0 === (0, os.e)() && Vs()
    }

    function As() {
      rs = !0, (0, bs.N)().unlockPointer()
    }

    function ds() {
      Ps = !1, xs = !1, qs = !1, clearTimeout(Zs), ls = !1, Cs = !1, ms = 0, rs = !1;
      const ss = Us;
      Us = !1, ss && is()
    }

    function is() {
      for (const ss of [...ys]) ss(Us);
      ns.j.bo("pointerLockUpdate", Us)
    }
  },
  44022: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ps,
      f: () => Ks,
      h: () => Us,
      k: () => os,
      m: () => Es,
      n: () => Zs,
      r: () => bs
    });
    let us = null,
      ns = null,
      cs = null;

    function Es(ss) {
      us = ss
    }

    function Ks() {
      return us
    }

    function bs(ss) {
      ns = ss
    }

    function os() {
      return ns
    }

    function Zs(ss) {
      cs = ss
    }

    function Us() {
      return cs
    }

    function Ps() {
      var ss, ws;
      return !0 === (null === (ss = ns) || void 0 === ss || null === (ws = ss.currentViewer) || void 0 === ws ? void 0 : ws.inPlayback)
    }
  },
  45141: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs
    });
    var us = Gs(43912),
      ns = Gs(40772);

    function cs(ss) {
      return {
        current: () => ss,
        watch: () => () => {}
      }
    }

    function Es() {}
    const Ks = Object.freeze([0, 0, 0]),
      bs = {
        states: {
          health: cs({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: cs({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: cs({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: cs({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: cs({}),
          creativeVisibility: cs({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: cs(null),
          heldItemAim: cs({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: cs(!1),
          gliderBoostFuel: cs(0),
          flight: cs({
            canFly: !1,
            flying: !1
          }),
          crafting: cs({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: cs({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: cs({}),
          fullInventory: cs(!1),
          crosshairTarget: cs({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: cs(!0),
          freeCamera: cs({
            allowed: !1,
            movesFly: !1
          }),
          replay: cs(null),
          replayEdits: cs(null),
          replayRecorder: cs(ns.b),
          replayVideoExporting: cs(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: Es,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Es,
          setInventoryOpen: Es,
          changeIronChestPasskey: Es,
          dragReplayCamera: Es,
          applyTemporaryThirdPerson: Es,
          holdEmoteWheel: Es,
          recordFlyingMiddleText: Es,
          focusCrafting: Es,
          craftRecipe: () => ({
            uj: 0,
            Yb: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Es,
          setShopOpen: Es,
          buyShopItem: Es,
          saveBedwarsQuickBuy: Es,
          lobbyManage: Es,
          sendChatMessage: () => !1,
          ignorePlayer: Es,
          reportPlayer: Es,
          reportWorldCodeChat: Es,
          requestDiscordReportKey: Es,
          reportLobbyOrGame: Es,
          playEmote: Es,
          updateMyCosmetic: Es,
          writeOnBoard: Es,
          writeBook: Es,
          writeNameTag: Es,
          setCustomLobbyBlock: Es,
          openIronChest: Es,
          sendCodeCollab: Es,
          clickCodeBlock: Es,
          bindCustomButtonKeys: Es,
          pressCustomButton: Es,
          moveReplayFreecam: Es,
          holdReplayFreecamVertical: Es,
          respawn: Es,
          wakeUp: Es,
          requestLeaderboard: Es,
          completeTask: Es,
          setServerCookie: Es,
          achievementRequest: Es,
          answerUiRequest: Es,
          chooseRewardedAd: Es,
          setCameraZoom: Es,
          setFreeCameraMovesFly: Es,
          setBlockHighlight: Es,
          setCrosshairInteractPrompt: Es,
          setLookSensitivity: Es,
          replayAction: Es,
          setReplayPlaying: Es,
          seekReplay: Es,
          setReplayCameraMode: Es,
          syncReplayCameraMode: Es,
          setReplayCameraKeyframe: Es,
          moveReplayCameraKeyframe: Es,
          deleteReplayCameraKeyframes: Es,
          setReplayPlaybackMark: Es,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Es,
          exportReplayVideo: Es,
          toggleRecording: Es,
          saveClip: Es,
          setRecorderPrefs: Es,
          setReplayViewerOpen: Es
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => us.c,
          worldCodeAiGameState: () => us.d
        },
        lookups: {
          localPos: () => Ks,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  7083: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      e: () => cs,
      i: () => Ks
    });
    var us = Gs(3853),
      ns = Gs(7089);

    function cs(ss) {
      let {
        action: ws,
        flags: Gs
      } = ss;
      return "mid-fire" === ws && 0 !== (Gs & us.e.AltLeftClick)
    }
    const Es = new Set;

    function Ks(ss) {
      return Es.add(ss), () => {
        Es.delete(ss)
      }
    }

    function bs(ss) {
      const ws = ns.b[255 & ss];
      if (void 0 === ws) return;
      const Gs = ss >>> 8 & 255,
        cs = {
          action: ws,
          down: 0 !== (Gs & us.e.Down),
          flags: Gs,
          press: ss >>> 16
        };
      for (const us of Es) us(cs)
    }
  },
  40616: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      g: () => Ps,
      i: () => Ms,
      k: () => os
    });
    var us = Gs(22),
      ns = Gs(3853),
      cs = Gs(3858),
      Es = Gs(3861),
      Ks = Gs(4020),
      bs = Gs(25);

    function os(ss, ws) {
      return (!(0, Es.d)() || 0 === ss && 0 === ws) && (0, cs.A)(ns.l.Joystick, 0, ss, ws, 0)
    }
    const Zs = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Us(ss) {
      return ss.classList.contains("TouchKeyHit") && xs() ? null : ss.firstElementChild
    }

    function Ps(ss) {
      return ss.classList.contains("TouchKeyHit") && !ss.classList.contains("CanvasZone") ? {
        whole: !xs(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: qs(Us(ss))
      }
    }

    function xs() {
      return document.documentElement.classList.contains(Ks.m)
    }

    function qs(ss) {
      return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
        width: ss.offsetWidth,
        height: ss.offsetHeight
      }
    }

    function ks(ss, ws) {
      const Gs = ss => Math.min(65535, Math.round(4 * ss));
      return (Gs(ss) | Gs(ws) << 16) >>> 0
    }

    function Qs(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2,
        radius: Math.min(ss.width, ss.height) / 2
      }
    }
    const Ms = new class {
      constructor(ss) {
        this.write = ss, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ws ? this.elements.set(ss, {
          element: ws,
          hidden: Gs
        }) : this.elements.delete(ss), this.measureOne(ss)
      }
      measure() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ss.left, this.canvasTop = ss.top;
        for (const ws of this.elements.keys()) this.measureOne(ws)
      }
      hitZone(ss, ws) {
        let Gs = null,
          us = 1;
        for (const ns of this.elements.keys()) {
          const cs = this.shown(ns);
          if (!cs) continue;
          const {
            rect: Es,
            element: Ks
          } = cs, bs = Qs(Es), os = Math.max(0, Es.width / 2 - bs.radius), Zs = Math.max(0, Es.height / 2 - bs.radius), Ps = Math.max(0, Math.abs(ss - bs.x) - os), xs = Math.max(0, Math.abs(ws - bs.y) - Zs), ks = Ks.firstElementChild;
          let Ms = Math.hypot(Ps, xs) / bs.radius;
          const ls = qs(Us(Ks));
          ls && (Ms = Math.min(Ms, Math.max(2 * Math.abs(ss - bs.x) / ls.width, 2 * Math.abs(ws - bs.y) / ls.height))), Ms < us && (Gs = {
            code: ns,
            element: Ks,
            key: ks,
            ...bs
          }, us = Ms)
        }
        return Gs
      }
      measureOne(ss) {
        const ws = this.shown(ss);
        if (!ws) return void this.write(ns.l.TouchZone, ss, 0, 0, 0);
        const {
          rect: Gs,
          element: us
        } = ws, cs = Qs(Gs);
        this.write(ns.l.TouchZone, ss, cs.x - this.canvasLeft, cs.y - this.canvasTop, ks(Gs.width, Gs.height));
        const Es = qs(Us(us));
        this.write(ns.l.TouchZone, 256 | ss, 0, 0, Es ? ks(Es.width, Es.height) : 0)
      }
      shown(ss) {
        const ws = this.elements.get(ss),
          Gs = us.e.get("worldPanelHud");
        if (!ws || ws.hidden || "none" === Gs) return null;
        const ns = ws.element.getBoundingClientRect();
        return ns.width <= 0 || ns.height <= 0 ? null : {
          rect: ns,
          element: ws.element
        }
      }
    }(cs.A);
    (0, bs.n)(Ks.f, (() => {
      Ms.measure()
    }))
  },
  45182: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      d: () => os
    });
    var us = Gs(45184),
      ns = Gs(43114),
      cs = Gs(40362),
      Es = Gs(39781),
      Ks = Gs(39965);
    const bs = us.b.timeForPlayerToConnect - 1e4;
    async function os(ss, ws, Gs, us) {
      let bs;
      try {
        bs = await ss.getTrafficCode()
      } catch (qs) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", qs), new Ks.B(qs)
      }
      const {
        gameNameWithVariation: os,
        lobbyName: Zs
      } = ws, Us = () => {
        const ws = (0, cs.g)(ss, os, Zs, bs, (ss => {
          var ws;
          return null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.isUsingCustomGameTexturePack(ss)) && void 0 !== ws && ws
        }));
        ws.joinOptions.wasmClient = !0;
        const ns = (0, Es.D)();
        return null !== ns && (ws.joinOptions.renderBackend = ns), ws.joinOptions.joinAdHold = us, ws
      }, {
        roomName: Ps,
        joinOptions: xs
      } = Us();
      return {
        endpoint: ws.endpoint,
        roomName: Ps,
        joinOptions: xs,
        session: {
          gameNameWithVariation: os,
          lobbyName: Zs,
          playerDbId: ss.whamm
        },
        optionsAfterRefusal: async ws => await (0, ns.c)(ss, ws) ? Us().joinOptions : null
      }
    }
  },
  39585: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ls,
      g: () => Us,
      i: () => ks,
      m: () => xs,
      n: () => Ps,
      r: () => Cs,
      s: () => Qs,
      u: () => Ms,
      x: () => qs
    });
    const us = 30,
      ns = 4;
    let cs = 0,
      Es = [],
      Ks = !1,
      bs = !1,
      os = Number.NEGATIVE_INFINITY,
      Zs = [];

    function Us() {
      0 === cs && (Ks = !1, bs = !1), cs++;
      let ss = !1;
      return () => {
        ss || (ss = !0, cs--)
      }
    }

    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : us;
      cs + Es.length === 0 && (Ks = !1);
      const ws = {
        fps: ss
      };
      return Es.push(ws), () => {
        const ss = Es.indexOf(ws);
        ss >= 0 && Es.splice(ss, 1)
      }
    }

    function xs(ss) {
      ss && (bs = !0)
    }

    function qs() {
      return bs
    }

    function ks(ss) {
      Ks = ss
    }

    function Qs() {
      return cs > 0
    }

    function Ms(ss) {
      return !(cs + Es.length > 0 && (Ks || ss - os < 1e3 / Math.min(cs > 0 ? us : 1 / 0, ...Es.map((ss => ss.fps))) - ns)) && (os = ss, !0)
    }

    function ls(ss) {
      return Zs.push(ss), () => {
        Zs = Zs.filter((ws => ws !== ss))
      }
    }

    function Cs() {
      if (0 === Zs.length) return;
      const ss = Zs;
      Zs = [];
      for (const Gs of ss) try {
        Gs()
      } catch (ws) {
        console.warn("[bloxd-previews] an after-draw callback threw", ws)
      }
    }
  },
  7326: (ss, ws, Gs) => {
    function us(ss, ws) {
      return Es(ss, ws)
    }

    function ns(ss, ws) {
      return Es(cs(ss), cs(ws))
    }

    function cs(ss) {
      var ws, Gs, us, ns, cs;
      return {
        textureOverrides: null !== (ws = ss.textureOverrides) && void 0 !== ws ? ws : {},
        modelOverrides: null !== (Gs = ss.modelOverrides) && void 0 !== Gs ? Gs : {},
        skyBoxes: null !== (us = ss.skyBoxes) && void 0 !== us ? us : {},
        customCss: null !== (ns = ss.customCss) && void 0 !== ns ? ns : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (cs = ss.animations) && void 0 !== cs ? cs : {}
      }
    }

    function Es(ss, ws) {
      if (ss === ws) return !0;
      if ("object" !== typeof ss || "object" !== typeof ws || null === ss || null === ws || Array.isArray(ss) !== Array.isArray(ws)) return !1;
      const Gs = ss,
        us = ws,
        ns = Object.keys(Gs);
      return ns.length === Object.keys(us).length && ns.every((ss => Object.prototype.hasOwnProperty.call(us, ss) && Es(Gs[ss], us[ss])))
    }
    Gs.d(ws, {
      b: () => ns,
      f: () => us
    })
  },
  45215: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => rs,
      e: () => ms,
      i: () => ks,
      k: () => qs
    });
    var us = Gs(2193),
      ns = Gs(1412),
      cs = Gs(43108),
      Es = Gs(8727),
      Ks = Gs(39982),
      bs = Gs(39965);
    const os = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Zs = 3,
      Us = [500, 1500];

    function Ps(ss) {
      const ws = new URL(ss);
      return {
        secure: "https:" === ws.protocol || "wss:" === ws.protocol,
        host: ws.host,
        pathname: ws.pathname.replace(/\/+$/, ""),
        search: ws.searchParams.toString()
      }
    }

    function xs(ss, ws, Gs) {
      const {
        secure: us,
        host: ns,
        pathname: cs,
        search: Es
      } = Ps(ss);
      return `${us?"https":"http"}://${ns}${cs}/matchmake/${ws}/${encodeURIComponent(Gs)}${Es?`?${Es}`:""}`
    }

    function qs(ss, ws) {
      var Gs;
      const us = null !== (Gs = ws.protocol) && void 0 !== Gs ? Gs : "ws";
      if ("ws" !== us) throw new Error(`seat reservation asks for the ${us} transport`);
      const {
        secure: ns,
        host: cs,
        pathname: Es,
        search: Ks
      } = Ps(ss), bs = new URLSearchParams(Ks);
      bs.append("sessionId", ws.sessionId), ws.reconnectionToken && bs.append("reconnectionToken", ws.reconnectionToken);
      return `${ns?"wss":"ws"}://${ws.room.publicAddress||`${cs}${Es}`}/${ws.room.processId}/${ws.room.roomId}?${bs.toString()}`
    }
    async function ks(ss, ws, Gs) {
      var Ks;
      let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ps = null !== (Ks = os.sleep) && void 0 !== Ks ? Ks : us.d,
        qs = new ns.d(os.signal),
        ks = new Es.d((() => {
          (0, ns.o)(qs.controller, new Es.f("seat"))
        })),
        {
          signal: Cs
        } = qs;
      try {
        const us = await (0, cs.f)((() => async function(ss, ws, Gs, us) {
          var cs;
          const {
            signal: Es,
            sleep: Ks
          } = us, os = xs(ss, "joinOrCreate", ws), Ps = JSON.stringify(Gs);
          let qs = null;
          for (let xs = 0; xs < Zs; xs++) {
            var ks;
            if (xs > 0) await Ks(null !== (ks = Us[xs - 1]) && void 0 !== ks ? ks : 1500, Es);
            let ss;
            (0, ns.u)(Es);
            try {
              ss = await Ms(os, Ps, us)
            } catch (Cs) {
              (0, ns.u)(Es), qs = Qs(Cs);
              continue
            }
            const {
              response: ws,
              answer: Gs,
              refusal: cs,
              lost: Zs
            } = ss;
            if (null === Zs) {
              if (null !== cs) throw ls(cs, Gs);
              if (ws.ok && null !== Gs && Ds(Gs)) return Gs;
              qs = new bs.y(`seat request answered HTTP ${ws.status}${null===Gs?" without JSON":" without a seat"}`, !1, void 0, ws.status)
            } else qs = Qs(Zs.error)
          }
          throw null !== (cs = qs) && void 0 !== cs ? cs : new bs.y("seat request made no attempt", !1)
        }(ss, ws, Gs, {
          ...os,
          signal: Cs,
          sleep: Ps
        })), Cs, Ps);
        return ks.answered(), us
      } finally {
        ks.stop(), qs.unfollow()
      }
    }

    function Qs(ss) {
      return new bs.y(ss instanceof Error ? ss.message : String(ss), !0, ss)
    }
    async function Ms(ss, ws, Gs) {
      var us;
      const {
        signal: cs
      } = Gs, Es = null !== (us = Gs.fetch) && void 0 !== us ? us : fetch, Ks = await Es(ss, {
        method: "POST",
        headers: {
          ...os,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: ws,
        credentials: "include",
        signal: cs
      }), {
        answer: bs,
        lost: Zs
      } = await async function(ss) {
        try {
          const ws = await ss.json();
          return {
            answer: "object" === typeof ws && null !== ws ? ws : null,
            lost: null
          }
        } catch (ws) {
          return {
            answer: null,
            lost: ws instanceof SyntaxError ? null : {
              error: ws
            }
          }
        }
      }(Ks), Us = null !== bs && "string" === typeof bs.error ? bs.error : null;
      var Ps;
      null !== Us && (null === (Ps = Gs.onRefusal) || void 0 === Ps || Ps.call(Gs));
      return (0, ns.u)(cs), {
        response: Ks,
        answer: bs,
        refusal: Us,
        lost: Zs
      }
    }

    function ls(ss, ws) {
      return new bs.s(ss, "number" === typeof(null === ws || void 0 === ws ? void 0 : ws.code) ? ws.code : 0, (0, Ks.l)(ss).text)
    }
    class Cs extends Error {
      constructor(ss, ws) {
        super(ss), this.code = ws, this.name = "SeatHttpError"
      }
    }
    async function ms(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: ns,
        answer: cs,
        refusal: Es,
        lost: Ks
      } = await Ms(xs(ss, "reconnect", ws), JSON.stringify({
        reconnectionToken: Gs
      }), us);
      if (null !== Ks) throw Ks.error;
      if (!ns.ok) {
        const ss = null !== cs && "number" === typeof cs.code && 0 !== cs.code ? cs.code : ns.status;
        throw new Cs(`the seat's reconnect was refused: ${null!==Es&&void 0!==Es?Es:`HTTP ${ns.status}`}`, ss)
      }
      if (null !== Es) throw ls(Es, cs);
      if (null === cs || !Ds(cs)) throw new Error("the seat's reconnect answered " + (null === cs ? "without JSON" : "without a seat"));
      return {
        ...cs,
        reconnectionToken: Gs
      }
    }
    const gs = 10;

    function rs(ss) {
      if (ss.byteLength < 2 || ss[0] !== gs) return null;
      const ws = 2 + ss[1];
      return ws > ss.byteLength ? null : (new TextDecoder).decode(ss.subarray(2, ws))
    }

    function Ds(ss) {
      const ws = ss.room;
      return "string" === typeof ss.sessionId && "object" === typeof ws && null !== ws && "string" === typeof ws.roomId && "string" === typeof ws.processId && "string" === typeof ws.name
    }
  },
  7324: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      i: () => Ks
    });
    var us = Gs(2667),
      ns = Gs(7326);
    let cs = null;

    function Es(ss) {
      cs = {
        pack: ss.metaData.id === us.e ? null : ss
      }
    }

    function Ks(ss) {
      return !(null === cs || !(0, ns.f)(cs.pack, ss)) && (cs = null, !0)
    }
  },
  41694: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ts,
      e: () => hs,
      h: () => Os,
      k: () => Ss,
      l: () => Ws,
      p: () => Vs,
      t: () => zs
    });
    var us = Gs(41703),
      ns = Gs(53),
      cs = Gs(10);

    function Es(ss, ws) {
      for (let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Gs + ws.length <= ss.length; Gs++) {
        let us = 0;
        for (; us < ws.length && ss[Gs + us] === ws[us];) us++;
        if (us === ws.length) return Gs
      }
      return -1
    }
    const Ks = ["chrome-extension", "extension"],
      bs = ["http", "https", "ws", "wss", "ftp"],
      os = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Zs = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function Us(ss) {
      const ws = Es("ABCDEFGHIJKLMNOPQRSTUVWXYZ", ss);
      return -1 === ws ? ss : "abcdefghijklmnopqrstuvwxyz" [ws]
    }

    function Ps(ss, ws, Gs, us) {
      for (let ns = 0; ns < us.length; ns++)
        if (Gs - ws === us[ns].length && Es(ss, us[ns], ws) === ws) return !0;
      return !1
    }

    function xs(ss, ws) {
      const Gs = Es(ss, "://");
      if (-1 === Gs) return ss;
      let us = "";
      for (let Es = 0; Es < Gs; Es++) us += Us(ss[Es]);
      const ns = us + "://";
      let cs = "";
      for (let Es = Gs + 3; Es < ss.length && (":" !== ss[Es] || "[" === cs[0]); Es++) cs += Us(ss[Es]);
      if ("" === cs) return ns;
      if (function(ss, ws) {
          for (let Gs = Es(ss, ws); - 1 !== Gs; Gs = Es(ss, ws, Gs + 1))
            for (let us = Gs + ws.length; us < ss.length; us++) {
              const ws = ss[us];
              if ("@" === ws) return !0;
              if ("/" === ws || "\n" === ws || " " === ws || "?" === ws || "#" === ws) break
            }
          return !1
        }(ws, ss)) return ns + "-";
      const xs = Ps(us, 0, us.length, bs);
      if (xs && "[" === cs[0]) return ns + "ip";
      for (let Es = 0; Es < cs.length; Es++)
        if (!((qs = cs[Es]) >= "a" && qs <= "z" || qs >= "0" && qs <= "9" || "." === qs || "-" === qs || "_" === qs)) return ns + "-";
      var qs;
      return Ps(us, 0, us.length, Ks) ? ns + cs : ns + (xs ? function(ss) {
        let ws = ss.length;
        ws > 0 && "." === ss[ws - 1] && ws--;
        let Gs = 0,
          us = -1,
          ns = -1;
        for (let Ks = 0; Ks < ws; Ks++) "." === ss[Ks] && (ns = us, us = Gs, Gs = Ks + 1);
        let cs = Gs < ws;
        for (let Ks = Gs; Ks < ws; Ks++) cs = cs && ss[Ks] >= "0" && ss[Ks] <= "9";
        if (cs || ws - Gs > 2 && "0" === ss[Gs] && "x" === ss[Gs + 1]) return "ip";
        if (-1 === us || Ps(ss, Gs, ws, os)) return "local";
        let Es = "";
        for (let Ks = ws - Gs === 2 && Ps(ss, us, Gs - 1, Zs) && -1 !== ns ? ns : us; Ks < ws; Ks++) Es += ss[Ks];
        return Es
      }(cs) : "-")
    }
    const qs = /[(@\s]([^\s(@]+)$/,
      ks = /:\d/;

    function Qs(ss) {
      return "(" === ss || ")" === ss || "@" === ss || "," === ss || " " === ss || "\t" === ss
    }

    function Ms(ss, ws) {
      let Gs = ws;
      for (; Gs > 0 && !Qs(ss[Gs - 1]);) Gs--;
      let us = ws;
      for (; us < ss.length && !Qs(ss[us]);) us++;
      let ns = "";
      for (let cs = Gs; cs < us; cs++) ns += ss[cs];
      return ns
    }
    const ls = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      Cs = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      ms = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      gs = ".user.js";
    const rs = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Ds(ss, ws) {
      let Gs = "";
      for (let us = ws.index + ws[0].length; us < ss.length; us++) Gs += ss[us];
      return Gs
    }

    function ys(ss, ws) {
      return 0 === Es(ws[0], ns.c) ? function(ss, ws) {
        if (function(ss, ws) {
            const Gs = "blob:",
              us = ws.index - 5;
            let ns = 0;
            for (; us >= 0 && ns < 5 && ss[us + ns] === Gs[ns];) ns++;
            return 5 === ns
          }(ss, ws)) return "blob:" + ns.c;
        const Gs = (0, cs.o)(cs.U, rs, [Ds(ss, ws)]);
        return ns.c + (null === Gs ? "" : Gs[1])
      }(ss, ws) : xs(ws[0], ss)
    }

    function Fs(ss, ws) {
      let Gs = 0;
      for (; Gs < ls.length && ls[Gs].origin !== ws[0];) Gs++;
      if (Gs === ls.length) return ys(ss, ws);
      const us = (0, cs.o)(cs.U, Cs, [Ds(ss, ws)]),
        ns = null === us ? "" : function(ss) {
          let ws = ss.length,
            Gs = 0;
          for (; Gs < gs.length && ws > gs.length && ss[ws - gs.length + Gs] === gs[Gs];) Gs++;
          Gs === gs.length && (ws -= gs.length);
          let us = "",
            ns = !1;
          for (let cs = 0; cs < ws; cs++) {
            let ws = ss[cs];
            "+" === ws ? ws = " " : "%" === ws && (ws = "2" === ss[cs + 1] && "0" === ss[cs + 2] ? " " : "_", cs += 2), -1 !== Es(ms, ws) ? (us += ws, ns = !1) : ns || (us += "_", ns = !0)
          }
          return us
        }(us[1]);
      return "" === ns ? ws[0] : ls[Gs].tag + " " + ns
    }

    function zs(ss, ws) {
      return (0, us.y)(Is(ss, ws))
    }

    function Os(ss, ws, Gs) {
      const cs = (0, ns.g)(ss);
      let Ks = 0;
      for (; Ks < Gs && -1 === Es(cs, ws[Ks]);) Ks++;
      return (0, us.h)(Is(cs, Ks < Gs ? ws[Ks] : null))
    }

    function Is(ss, ws) {
      var Gs;
      const us = /[^\n]+/g,
        ns = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Ks = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let bs = null,
        os = null,
        Zs = (0, cs.o)(cs.U, us, [ss]);
      for (; null !== Zs;) {
        const Gs = (0, cs.o)(cs.U, ns, [Zs[0]]),
          Us = null === ws ? -1 : Es(Zs[0], ws);
        if (-1 !== Us) {
          if (null !== Gs) return Fs(Zs[0], Gs);
          const ss = Ms(Zs[0], Us),
            ws = (0, cs.o)(cs.U, qs, [Zs[0]]),
            us = null !== (0, cs.o)(cs.U, ks, [ss]) ? ss : null === ws ? null : ws[1],
            ns = null === us ? null : (0, cs.o)(cs.U, Ks, [us]);
          if (null !== ns && "" !== ns[1]) return ns[1]
        }
        null !== Gs && (null === bs ? bs = Gs[0] : null === os && Gs[0] !== bs && (os = ys(Zs[0], Gs))), Zs = (0, cs.o)(cs.U, us, [ss])
      }
      return null !== (Gs = os) && void 0 !== Gs ? Gs : null === bs ? "none" : "own"
    }
    const es = /:(\d+):(\d+)\)?$/;

    function Bs(ss, ws) {
      const Gs = (0, cs.o)(cs.U, es, [ws]);
      return null === Gs ? ss : ss + ":" + Gs[1] + ":" + Gs[2]
    }

    function Hs(ss) {
      const ws = /[^\n]+/g,
        Gs = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let us = null,
        ns = "",
        Ks = !1,
        bs = (0, cs.o)(cs.U, ws, [ss]);
      for (; null !== bs;) {
        const os = (0, cs.o)(cs.U, Gs, [bs[0]]),
          Zs = null === os ? (0, cs.o)(cs.U, qs, [bs[0]]) : null,
          Us = null !== Zs && null !== (0, cs.o)(cs.U, ks, [Zs[1]]) && 0 !== Es(Zs[1], "wasm:") ? Zs[1] : null;
        if (null === us) null !== os ? (us = os[2], ns = os[4]) : null !== Us && (us = "");
        else if (null !== os) {
          if (Ks = !0, "" !== os[1]) return {
            reader: "inline",
            frame: Bs("blob", bs[0])
          };
          if (os[2] !== us) {
            const ss = "moz-extension" === os[3] || "safari-web-extension" === os[3];
            let ws = "";
            for (let Gs = 0; Gs < os[5].length && Gs < 20; Gs++) ws += os[5][Gs];
            return {
              reader: ss ? os[3] : os[2],
              frame: Bs("" === ws ? "-" : ws, bs[0])
            }
          }
          if (os[4] !== ns) return {
            reader: "inline",
            frame: Bs("inline", bs[0])
          }
        } else if (null !== Us) {
          const ss = -1 !== Es(bs[0], "userscript") || -1 !== Es(bs[0], ".user.js");
          return {
            reader: ss ? "userscript" : "inline",
            frame: Bs(ss ? "userscript" : "eval", bs[0])
          }
        }
        bs = (0, cs.o)(cs.U, ws, [ss])
      }
      const os = Ks ? "own" : "unknown";
      return {
        reader: os,
        frame: os
      }
    }

    function Ts(ss) {
      return (0, us.g)(xs(Hs(ss).reader, ss))
    }

    function hs(ss, ws) {
      return (0, us.e)(Ls(ws), Hs(ss).frame)
    }

    function Ss(ss, ws) {
      if (null === ss) return null;
      let Gs = "";
      for (let us = Es(ss, "://") + 3; us < ss.length && "/" !== ss[us]; us++) Gs += ss[us];
      return (0, us.i)(Gs, ws)
    }
    const ts = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function Rs(ss) {
      let ws = "",
        Gs = 0,
        us = 0;
      for (let ns = 0; ns <= ss.length; ns++)
        if (ns === ss.length || "\n" === ss[ns]) {
          let Ks = "";
          for (let ws = us; ws < ns; ws++) Ks += ss[ws];
          if (1 === Gs && null !== (0, cs.o)(cs.U, ts, [Ks])) {
            us = ns + 1;
            continue
          }
          1 === Gs ? Gs = 2 : 0 === Gs && -1 !== Es(Ks, "://") && (Gs = 1), ws += Ks + "\n", us = ns + 1
        } return ws
    }

    function Ws(ss) {
      const ws = Rs(ss);
      return (0, us.t)(xs(Hs(ws).reader, ws))
    }

    function Vs(ss, ws) {
      return (0, us.s)(Ls(ws), Hs(Rs(ss)).frame)
    }

    function Ls(ss) {
      if ("string" !== typeof ss || 0 === ss.length) return "-";
      let ws = 2166136261;
      const Gs = ss.length < 4096 ? ss.length : 4096;
      for (let ns = 0; ns <= Gs; ns++) ws ^= ns === Gs ? ss.length : (0, cs.o)(cs.bb, ss, [ns]), ws = ws + (ws << 1) + (ws << 4) + (ws << 7) + (ws << 8) + (ws << 24) >>> 0;
      let us = "";
      for (let ns = 28; ns >= 0; ns -= 4) us += "0123456789abcdef" [ws >>> ns & 15];
      return us
    }
  },
  39631: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    const us = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  37117: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns,
      e: () => us
    });
    const us = "bloxd-wasm-joined",
      ns = "bloxd-wasm-first-view"
  },
  45177: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      followPageUiPack: () => eZ,
      loadGameAheadOfCode: () => Ub,
      packForGame: () => IZ,
      playWasmGame: () => vZ,
      prefetchWasmPreviews: () => cb,
      setGamePackConfirm: () => Do,
      startWasmPlay: () => SZ,
      startWasmPreviews: () => nb
    });
    var us = Gs(838),
      ns = Gs(1428),
      cs = Gs(676),
      Es = Gs(43128),
      Ks = Gs(2309),
      bs = Gs(25),
      os = Gs(6607),
      Zs = Gs(1583),
      Us = Gs(2071),
      Ps = Gs(1593),
      xs = Gs(37508),
      qs = Gs(1505),
      ks = Gs(11569),
      Qs = Gs(824),
      Ms = Gs(5284),
      ls = Gs(2182),
      Cs = Gs(5323);
    let ms = null,
      gs = null,
      rs = null,
      Ds = !1,
      ys = "previews",
      Fs = null,
      zs = !1,
      Os = 0;

    function Is(ss) {
      ys = ss
    }

    function es(ss) {
      var ws;
      const Gs = ss instanceof Error ? ss.name : null;
      return null !== (ws = Qs.d.find((ss => ss === Gs))) && void 0 !== ws ? ws : "other"
    }

    function Bs() {
      ms ??= performance.now()
    }

    function Hs(ss) {
      gs ??= performance.now(), Fs = ss, Os > 0 && Ts()
    }

    function Ts() {
      null !== gs && null !== Fs && (0, qs.N)("wasm_loaded", gs, `${Fs}:${(0,Ms.j)()}`)
    }
    const hs = {
      ready: () => {
        ls.b.markAdmissionAwaited()
      },
      adEnded: () => {
        ls.b.markJoinAdEnded()
      },
      admitted: () => {
        ls.b.markAdmitted()
      }
    };
    var Ss = Gs(43274),
      ts = Gs(43233),
      Rs = Gs(40365),
      Ws = Gs(1798),
      Vs = Gs(43108),
      Ls = Gs(11514),
      ps = Gs(8727),
      vs = Gs(44022),
      Ys = Gs(7058),
      as = Gs(39956),
      fs = Gs(45141),
      Ns = Gs(45094);
    const Xs = {
      states: {
        health: !0,
        aura: !0,
        hotbar: !0,
        heldItemAim: !0,
        crouching: !0,
        flight: !0,
        gliderBoostFuel: !0,
        crosshairTarget: !0,
        inventory: !0,
        crafting: !0,
        stationItems: !0,
        itemInfo: !0,
        creativeVisibility: !0,
        fullInventory: !0,
        replay: !0,
        replayEdits: !0,
        replayRecorder: !0,
        replayVideoExporting: !0,
        players: !0,
        lobbyLeaderboardRows: !0,
        freeCamera: !0
      },
      events: {
        hotbarSlotRequested: !0,
        hotbarScrolled: !0,
        numberKeyPressed: !0,
        shotDamageToShow: !0,
        chatReceived: !0,
        chatRemoved: !0,
        chestToggled: !0,
        chestRefreshed: !0,
        inventorySynced: !0,
        inventoryDropRequested: !0,
        enchantingTableOpened: !0,
        localEffectUpdated: !0,
        kill: !0,
        replayUiActionRequested: !0,
        replayViewerRequested: !0,
        cosmeticsUpdated: !0,
        boardEditRequested: !0,
        ironChestOpenRequested: !0
      },
      commands: {
        clickCodeBlock: !0,
        selectHotbarSlot: !0,
        setCrosshairInteractPrompt: !0,
        sendChatMessage: !0,
        removeInventoryItem: !0,
        swapInventorySlots: !0,
        moveInventoryItem: !0,
        quickMoveInventoryItem: !0,
        setInventoryOpen: !0,
        closeChest: !0,
        focusCrafting: !0,
        craftRecipe: !0,
        salvageItem: !0,
        enchantItem: !0,
        changeIronChestPasskey: !0,
        openIronChest: !0,
        completeTask: !0,
        setServerCookie: !0,
        achievementRequest: !0,
        answerUiRequest: !0,
        requestLeaderboard: !0,
        chooseRewardedAd: !0,
        ignorePlayer: !0,
        reportPlayer: !0,
        reportWorldCodeChat: !0,
        requestDiscordReportKey: !0,
        reportLobbyOrGame: !0,
        updateMyCosmetic: !0,
        holdEmoteWheel: !0,
        writeOnBoard: !0,
        writeBook: !0,
        writeNameTag: !0,
        setCustomLobbyBlock: !0,
        sendCodeCollab: !0,
        replayAction: !0,
        setReplayPlaying: !0,
        seekReplay: !0,
        setReplayCameraMode: !0,
        syncReplayCameraMode: !0,
        setReplayCameraKeyframe: !0,
        moveReplayCameraKeyframe: !0,
        deleteReplayCameraKeyframes: !0,
        setReplayPlaybackMark: !0,
        cropReplay: !0,
        holdReplayForShaderPackFailure: !0,
        exportReplayVideo: !0,
        toggleRecording: !0,
        saveClip: !0,
        setRecorderPrefs: !0,
        setReplayViewerOpen: !0,
        recordFlyingMiddleText: !0,
        dragReplayCamera: !0,
        moveReplayFreecam: !0,
        holdReplayFreecamVertical: !0,
        setShopOpen: !0,
        buyShopItem: !0,
        saveBedwarsQuickBuy: !0,
        setFreeCameraMovesFly: !0,
        setBlockHighlight: !0,
        lobbyManage: !0
      },
      queries: {
        enchantingOffer: !0,
        worldCodeAiChunk: !0,
        worldCodeAiGameState: !0
      },
      lookups: {
        momentumFrac: !0,
        localPos: !0,
        targetedBlockPos: !0,
        blockAtViewPoint: !0,
        screenPos: !0,
        codeBlockClickable: !0,
        blocksStandingOn: !0,
        dropAhead: !0,
        replayCamera: !0,
        leaveGameReloadsPage: !0,
        freeCameraPos: !0
      }
    };

    function As(ss) {
      const ws = {
        ...fs.e[ss]
      };
      for (const Gs of Object.keys(Xs[ss])) delete ws[Gs];
      return ws
    }

    function ds() {
      var ss, ws;
      return null === (ss = null === (ws = (0, as.h)()) || void 0 === ws ? void 0 : ws.localPlayerAlive()) || void 0 === ss || ss
    }

    function is() {
      var ss, ws;
      return null !== (ss = null === (ws = (0, as.h)()) || void 0 === ws ? void 0 : ws.localDeaths()) && void 0 !== ss ? ss : null
    }
    const sw = {
        current: ds,
        watch: ss => {
          let ws = ds(),
            Gs = is();
          return (0, Ys.x)((() => {
            const us = ds(),
              ns = is(),
              cs = null !== ns && null !== Gs && ns !== Gs;
            Gs = ns, cs ? (ws || ss(!0), ss(!1), us && ss(!0), ws = us) : us !== ws && (ws = us, ss(us))
          }))
        }
      },
      ww = {
        states: {
          ...As("states"),
          localPlayerAlive: sw
        },
        events: {
          ...As("events"),
          localPlayerAliveSet: {
            watch: sw.watch
          }
        },
        commands: {
          ...As("commands"),
          respawn: () => {
            var ss;
            null === (ss = (0, as.h)()) || void 0 === ss || ss.respawn()
          },
          playEmote: ss => {
            var ws;
            null === (ws = (0, as.h)()) || void 0 === ws || ws.send(Ns.c.PlayEmote, (0, Ns.C)({
              Ab: ss
            }))
          },
          applyTemporaryThirdPerson: ss => {
            var ws;
            let {
              durationMs: Gs
            } = ss;
            null === (ws = (0, as.h)()) || void 0 === ws || ws.thirdPersonFor(Gs)
          },
          bindCustomButtonKeys: ss => {
            var ws;
            null === (ws = (0, as.h)()) || void 0 === ws || ws.bindCustomButtonKeys(ss)
          },
          pressCustomButton: ss => {
            var ws;
            let {
              id: Gs,
              down: us
            } = ss;
            null === (ws = (0, as.h)()) || void 0 === ws || ws.pressCustomButton(Gs, us)
          },
          setLookSensitivity: () => {},
          wakeUp: ss => {
            const ws = (0, Ns.M)({
                tb: ss
              }),
              Gs = () => {
                const ss = (0, as.h)();
                return !(null !== ss && void 0 !== ss && ss.isSessionLive) || ss.send(Ns.c.StopSleeping, ws)
              };
            if (!Gs()) {
              const ss = (0, Ys.x)((() => {
                Gs() && ss()
              }))
            }
          },
          setCameraZoom: ss => {
            var ws;
            null === (ws = (0, as.h)()) || void 0 === ws || ws.setCameraZoom(ss)
          }
        },
        queries: As("queries"),
        lookups: {
          ...As("lookups"),
          cameraZoom: () => {
            var ss, ws;
            return null !== (ss = null === (ws = (0, as.h)()) || void 0 === ws ? void 0 : ws.cameraZoom()) && void 0 !== ss ? ss : 0
          }
        }
      };
    var Gw = Gs(39982),
      uw = Gs(39965),
      nw = Gs(39972),
      Ew = Gs(45182),
      Jw = Gs(1442),
      Kw = Gs(110),
      jw = Gs(6326),
      bw = Gs(3057),
      ow = Gs(1351);
    const Zw = {
      sj: () => (0, Jw.e)(),
      inbuiltOverwritten: () => jw.i,
      reflectApplyHit: () => ow.b,
      definerHit: () => Kw.currentUrl.c,
      emitReplaced: () => (0, bs.e)(),
      confirmMesh: () => (0, bw.b)(),
      confirmMeshHitStack: () => (0, bw.f)()
    };
    var Uw = Gs(39991),
      Pw = Gs(45190);
    var xw = Gs(22),
      qw = Gs(2314),
      kw = Gs(2287),
      Qw = Gs(2370),
      Mw = Gs(1389),
      lw = Gs(1436),
      Cw = Gs(39748);

    function mw() {
      return lw.f.get().getCurrentLanguageCode()
    }

    function gw(ss) {
      const ws = () => {
        ss({
          translate: (ss, ws) => (0, Mw.x)(mw(), ss, ws),
          keyBindingText: ss => {
            const ws = (0, kw.o)(ss, xw.e.get("isTouchScreen"));
            return null !== ws ? (0, Mw.z)(mw(), ws.translationKey, ws.params) : (0, kw.k)((0, kw.n)(ss))
          },
          socialBadge: Qw.j,
          hiddenNames: qw.b.shown,
          loadsFontRest: (0, Cw.d)(mw())
        })
      };
      let Gs = !1;
      const us = () => {
        const ss = mw();
        (0, Mw.o)(ss).then((() => {
          Gs || ss !== mw() || ws()
        }))
      };
      let ns = (0, Qw.n)();
      ws(), us();
      const cs = [(0, lw.i)((() => {
        ws(), us()
      })), (0, bs.n)("customBindingsChanged", ws), (0, bs.n)("appManagerUpdated|isTouchScreen", ws), (0, Qw.e)((() => {
        const ss = (0, Qw.n)();
        ss !== ns && (ns = ss, ws())
      })), qw.b.subscribe(ws)];
      return () => {
        Gs = !0;
        for (const ss of cs) ss()
      }
    }
    var rw = Gs(1391),
      Dw = Gs(6240),
      yw = Gs(40043);
    const Fw = {
      general: {
        ok: "OK",
        tryAgain: "Try Again",
        back: "Back",
        reload: "Reload",
        reconnect: "Rejoin"
      },
      wasmUnsupported: {
        title: "This browser can\u2019t run Bloxd",
        help: "Update your browser, or try another browser or device.",
        noWebAssemblyHelp: "Turn off your browser\u2019s strict security mode, update it, or try another browser.",
        titleApp: "This device can\u2019t run Bloxd",
        helpApp: "Update your device or try another one to play.",
        memoryTitle: "Bloxd ran out of memory",
        memoryHelp: "Close other tabs or apps, then try again.",
        memoryHelpApp: "Close other apps, then try again.",
        noContextTitle: "3D graphics are turned off",
        noContextHelp: "Turn on hardware acceleration in your browser\u2019s settings, or try another browser.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still off. Turn on hardware acceleration in your browser\u2019s settings, then restart your browser.",
        graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
      },
      wasmScreens: rw.wasmScreens
    };
    let zw = null;

    function Ow(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === zw ? function(ss) {
        var ws, Gs;
        let us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [ns, cs] = ss.split(":"), Es = null !== (ws = null === (Gs = Fw[ns]) || void 0 === Gs ? void 0 : Gs[cs]) && void 0 !== ws ? ws : ss;
        return Es.replace(/\{\{(\w+)\}\}/g, ((ss, ws) => {
          var Gs;
          return null !== (Gs = us[ws]) && void 0 !== Gs ? Gs : ss
        }))
      }(ss, ws) : zw(ss, ws)
    }

    function Iw(ss, ws) {
      (0, Dw.c)();
      const Gs = document.createElement("div");
      Gs.setAttribute("role", "alertdialog"), Gs.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const us = document.createElement("div");
      us.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const ns = document.createElement("h2");
      ns.textContent = Ow(ss.title);
      const cs = document.createElement("p");
      if (cs.textContent = Ow(ss.help, ss.helpValues), cs.style.whiteSpace = "pre-line", us.append(ns, cs), ss.discordLink) {
        const ss = document.createElement("a");
        ss.href = yw.c, ss.target = "_blank", ss.rel = "noreferrer", ss.style.color = "#8ab4ff", ss.textContent = Ow("wasmScreens:reportOnDiscord"), us.append(ss)
      }
      const Es = document.createElement("div");
      return Es.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", us.append(Es), Gs.append(us), document.body.append(Gs), new Promise((us => {
        const ns = ss => {
            null === ws || void 0 === ws || ws.removeEventListener("abort", cs), Gs.remove(), us(ss)
          },
          cs = () => {
            ns(!1)
          };
        null === ws || void 0 === ws || ws.addEventListener("abort", cs, {
          once: !0
        });
        const Ks = (ss, ws) => {
          const Gs = document.createElement("button");
          Gs.textContent = Ow(ss), Gs.style.cssText = "padding:0.5rem 1.25rem;font:inherit", Gs.addEventListener("click", (() => {
            ns(ws)
          })), Es.append(Gs)
        };
        null !== ss.cancel && Ks(ss.cancel, !1), Ks(ss.confirm, !0)
      }))
    }
    var ew = Gs(11508),
      Bw = Gs(710),
      Hw = Gs(716),
      Tw = Gs(2344),
      hw = Gs(405),
      Sw = Gs(3018),
      tw = Gs(39547),
      Rw = Gs(3021),
      Ww = Gs(42776),
      Vw = Gs(6900),
      Lw = Gs(45159),
      pw = Gs(1033),
      vw = Gs(987),
      Yw = Gs(1022),
      aw = Gs(5337),
      fw = Gs(2335),
      Nw = Gs(3063),
      Xw = Gs(40372),
      Aw = Gs(890);
    var dw = Gs(5616);
    let iw = null;
    var sG = Gs(1396),
      wG = Gs(1412),
      GG = Gs(2193),
      uG = Gs(6150),
      nG = Gs(6227),
      cG = Gs(5790),
      EG = Gs(63),
      JG = Gs(952),
      KG = Gs(1025),
      jG = Gs(950),
      bG = Gs(37182),
      oG = Gs(943),
      ZG = Gs(45193),
      UG = Gs(7064),
      PG = Gs(6164);
    var xG = Gs(6179),
      qG = Gs(41);

    function kG(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Gs;
        const us = ws(),
          ns = ss ? us.getContext("webgl") : us.getContext("webgl2");
        return null !== ns && (null === (Gs = ns.getExtension("WEBGL_lose_context")) || void 0 === Gs || Gs.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var QG = Gs(39556),
      MG = Gs(1510),
      lG = Gs(40354);
    const CG = "[bloxd-wasm-client]",
      mG = [6e4, 12e4];
    let gG, rG = null;

    function DG(ss, ws) {
      clearTimeout(gG), rG = ss;
      const Gs = (ss, us, ns) => {
        gG = setTimeout((() => {
          const {
            due: ns,
            filledBefore: cs
          } = (0, QG.c)(), Es = function(ss, ws, Gs) {
            if (!(0, lG.b)()) return "gate";
            const us = ss.joined();
            return null === us ? "no-game" : us !== rG ? "other-game" : ss.halted() ? "halted" : ws > 0 ? null : Gs > 0 ? "filled-before" : "none-listed"
          }(ws, ns, cs);
          if ((0, MG.logClientMeasurement)("wasm_cache_fill", {
              due: ns,
              filledBefore: cs,
              atS: us / 1e3
            }, {
              result: null !== Es && void 0 !== Es ? Es : "filling"
            }), null === Es) {
            console.info(`${CG} wasm cache fill: downloading ${ns} module(s) for the HTTP cache, ${us/1e3} s after playable`);
            const ss = performance.now();
            return void(0, QG.e)().then((ws => {
              let {
                downloaded: Gs,
                failed: us
              } = ws;
              const ns = (0, QG.c)().due,
                cs = Math.round(performance.now() - ss),
                Es = us > 0 ? "failed" : ns > 0 ? "left" : "filled";
              (0, MG.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Gs,
                failed: us,
                left: ns,
                ms: cs
              }, {
                result: Es
              }), console.info(`${CG} wasm cache fill ${Es}: ${Gs} downloaded, ${us} failed, ${ns} still due, ${cs} ms`)
            }))
          }
          const Ks = "gate" === Es ? void 0 : mG[ss + 1],
            bs = `${CG} wasm cache fill skipped: ${Es}, ${us/1e3} s after playable, ${`${ns} module(s) due, ${cs} filled before`}${void 0===Ks?"":"; checking again later"}`;
          "none-listed" === Es || "filled-before" === Es ? console.info(bs) : "gate" !== Es && console.warn(bs), void 0 !== Ks && Gs(ss + 1, Ks, Ks - us)
        }), ns)
      };
      Gs(0, mG[0], mG[0])
    }
    var yG = Gs(1145);
    var FG = Gs(41667),
      zG = Gs(45195);
    class OG {
      constructor(ss, ws, Gs) {
        this.showView = ss, this.holdForAd = ws, this.render = Gs
      }
      pointerUnlockRequestsChanged() {
        (0, ZG.D)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, ZG.s)())
        }]
      }
      setGameViewShown(ss) {
        this.showView(ss)
      }
      setGameView(ss) {
        (0, zG.j)(ss)
      }
      videoAdHold(ss, ws) {
        this.holdForAd(ss, ws)
      }
      gameRender() {
        return this.render()
      }
    }
    class IG {
      leave(ss) {
        ! function(ss) {
          if (null !== (0, Ps.b)().websocketUrl) try {
            (0, Ys.N)().leaveGame(ss)
          } finally {
            (0, Ps.q)({
              websocketUrl: null
            })
          }
        }(ss)
      }
      isReplay() {
        return !1
      }
    }
    class eG {
      constructor(ss) {
        this.workMs = ss
      }
      watchFrameStarts(ss) {
        return (0, Ys.s)(ss)
      }
      watchFrames(ss) {
        return (0, Ys.q)(ss)
      }
      watchTicks(ss) {
        return (0, Ys.x)(ss)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var BG = Gs(40047),
      HG = Gs(1601),
      TG = Gs(45197);

    function hG(ss) {
      return ss >= 0 ? Math.min(1, ss) : 0
    }

    function SG(ss, ws) {
      const {
        fade: Gs
      } = ss;
      return null === Gs || ws - Gs.at >= Gs.ms ? ss.volume : Gs.from + (ss.volume - Gs.from) * Math.max(0, (ws - Gs.at) / Gs.ms)
    }

    function tG(ss) {
      const ws = Object.entries(ss),
        Gs = new Uint32Array(ws.length);
      let us = 0;
      for (const [Es, [, Ks]] of ws.entries()) Gs[Es] = Ks.length, us += Ks.length;
      const ns = new Float64Array(3 * us);
      let cs = 0;
      for (const [, Es] of ws)
        for (const ss of Es) ns.set(ss, cs), cs += 3;
      return {
        blocks: ws.map((ss => {
          let [ws] = ss;
          return ws
        })).join("\0"),
        counts: Gs,
        values: ns
      }
    }
    class RG {
      constructor(ss, ws) {
        this.core = ss, this.warn = ws, this.latest = 0
      }
      async feed() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WG;
        const ws = ++this.latest;
        let Gs;
        try {
          Gs = await ss()
        } catch (us) {
          return void(this.core.isStopped || ws !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", us))
        }
        ws === this.latest && (this.core.setBlockColours(Gs) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function WG() {
      return tG((await Gs.e(268).then((() => Gs(37562)))).averageColors)
    }
    var VG = Gs(7073),
      LG = Gs(7080),
      pG = Gs(39913),
      vG = Gs(5583),
      YG = Gs(39489),
      aG = Gs(39882),
      fG = Gs(692),
      NG = Gs(41044),
      XG = Gs(683),
      AG = Gs(418),
      dG = Gs(39804);
    const iG = [3e4, 12e4, 3e5];
    class su extends Error {}
    const wu = {
      mobTypes: fG.i,
      vehicleTypes: NG.e,
      mobAiStates: fG.h,
      playerPoses: XG.n
    };
    var Gu = Gs(39790),
      uu = Gs(39813),
      nu = Gs(39839),
      cu = Gs(39904),
      Eu = Gs(5275),
      Ju = Gs(1231),
      Ku = Gs(45201),
      ju = Gs(45210),
      bu = Gs(3084),
      ou = Gs(43098),
      Zu = Gs(7093),
      Uu = Gs(3853);
    const Pu = Uu.D.KeysDisabled | Uu.D.LookFrozen | Uu.D.ClicksSuppressed,
      xu = bu.e;
    var qu = (0, ju.c)("resumingConn");
    class ku {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ss, this.now = ws, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, qu, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new ou.c({
          reconnect: ss => this.reconnect(ss),
          isLive: () => ss.isLive(),
          onReconnected: ws => {
            this.landed = ws, ss.onReconnected(ws), this.landIfResumed()
          },
          onGaveUp: (ws, Gs) => {
            this.abortAttempt(), ss.onGaveUp(ws, Gs)
          },
          freeze: ws => {
            ss.KV(ws), (0, Zu.f)(Pu, ws ? Pu : 0, "reconnectFreeze")
          },
          releaseSeat: ss => {
            this.releaseSeat(ss)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Ku.d)(this, qu)[qu]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ss) {
        let {
          conn: ws,
          graceMs: Gs,
          sessionBased: us,
          replayOffer: ns
        } = ss;
        this.session.onInitialInfo(Gs, us), this.isResuming() && (this.initialInfoConn = ws, this.initialInfoOffer = ns, this.landIfResumed())
      }
      onResumeComplete(ss) {
        0 !== ss && (ss === (0, Ku.d)(this, qu)[qu] ? ((0, Ku.d)(this, qu)[qu] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ss))
      }
      onDropped(ss) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Ku.d)(this, qu)[qu] = 0, this.session.onConnectionLost(ss)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Ku.d)(this, qu)[qu] = 0, this.session.end()
      }
      reconnect(ss) {
        const ws = this.attempt;
        if (null !== ws && this.awaitingJoinRoom(ws)) return ws.result;
        this.abortAttempt();
        const Gs = new AbortController,
          us = this.drops,
          ns = {
            attachedAt: null
          },
          cs = this.shell.reconnect(ss, Gs.signal, (() => {
            ns.attachedAt = this.now()
          })).then((ss => {
            if (this.clearAttempt(Es), this.drops !== us) throw new Error("the resumed room dropped before its attempt settled");
            return ss
          }), (ss => {
            throw this.clearAttempt(Es), ss
          })),
          Es = {
            abort: Gs,
            socket: ns,
            result: cs
          };
        return this.attempt = Es, cs
      }
      clearAttempt(ss) {
        this.attempt === ss && (this.attempt = null)
      }
      abortAttempt() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const ws = this.attempt;
        this.attempt = null, null === ws || void 0 === ws || ws.abort.abort(ss)
      }
      awaitingJoinRoom(ss) {
        const ws = ss.socket.attachedAt;
        return null !== ws && this.now() - ws < xu
      }
      releaseSeat(ss) {
        const ws = this.attempt,
          Gs = null !== ws && this.awaitingJoinRoom(ws);
        this.abortAttempt(new uw.w), Gs || this.shell.releaseSeat(ss)
      }
      landIfResumed() {
        const ss = this.landed;
        if (null !== ss && ss.conn === this.initialInfoConn) {
          const ws = this.initialInfoOffer && this.completedEarlyConn !== ss.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !ws) return void this.session.onResumed();
          (0, Ku.d)(this, qu)[qu] = ss.conn, this.session.onResuming()
        }
      }
    }
    var Qu = Gs(43106),
      Mu = Gs(45215),
      lu = Gs(39856),
      Cu = Gs(39848),
      mu = Gs(2667),
      gu = Gs(2269),
      ru = Gs(6013),
      Du = Gs(39889),
      yu = Gs(7324);

    function Fu(ss) {
      let {
        pack: ws,
        gameSource: Gs
      } = ss;
      if (null !== Gs && "" !== Gs) return `game:${Gs}`;
      if (null === ws) return "default";
      const {
        id: us,
        version: ns
      } = ws.metaData;
      if (us !== mu.r.CUSTOM) return `${us}@${ns}`;
      const cs = [];
      for (const Es of [ws.textureOverrides, ws.modelOverrides, ws.animations])
        for (const [ss, ws] of Object.entries(null !== Es && void 0 !== Es ? Es : {})) cs.push(`${ss}:${ws.length}`);
      return `${us}:${(0,gu.s)(cs.join())}`
    }
    var zu = Gs(6211),
      Ou = Gs(5600),
      Iu = Gs(45223),
      eu = Gs(995),
      Bu = Gs(5602),
      Hu = Gs(100),
      Tu = Gs(5378),
      hu = Gs(5354),
      Su = Gs(5371),
      tu = Gs(5356),
      Ru = Gs(6304),
      Wu = Gs(6023),
      Vu = Gs(39945),
      Lu = Gs(39939),
      pu = Gs(39954);
    const vu = LG.Z.ChunkRequested | LG.Z.ChunkStored | LG.Z.MeshLanded | LG.Z.PlayerChunk | LG.Z.WorldgenQueued | LG.Z.WorldgenGenerated;
    var Yu = Gs(5774),
      au = Gs(41001),
      fu = Gs(3858),
      Nu = Gs(1935),
      Xu = Gs(2016),
      Au = Gs(1490),
      du = Gs(4379),
      iu = Gs(750),
      sn = Gs(791),
      wn = Gs(6246),
      Gn = Gs(43121),
      un = Gs(3861),
      nn = Gs(7089),
      cn = Gs(2745),
      En = Gs(45225);
    const Jn = 1e3 / 72;
    class Kn {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(ss, ws, Gs) {
        if (null !== this.fell) return null;
        if (!Gs) return this.leftPlay(), null;
        const us = this.lastMs;
        if (this.lastMs = ss, null === us) return null;
        const ns = ss - us;
        if (!(ns > 0) || ns > 5e3) return this.leftPlay(), this.lastMs = ss, null;
        this.started = !0, this.playMs += ns, this.sinceEnteredMs += ns, this.windowMs += ns, this.intervals.push(ns);
        const cs = ns > 25,
          Es = "drawn" !== ws;
        return this.late += cs ? 1 : 0, this.undrawn += Es ? 1 : 0, this.hitches += cs || Es ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const ss = this.intervals.length,
          ws = jn(this.intervals),
          Gs = this.late / ss,
          us = this.undrawn / ss,
          ns = ws <= 20 && this.hitches / ss >= .2,
          cs = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), cs ? (this.badInRow = ns ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: ws,
          lateShare: Gs,
          undrawnShare: us
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function jn(ss) {
      var ws;
      const Gs = [...ss].sort(((ss, ws) => ss - ws));
      return null !== (ws = Gs[Gs.length >> 1]) && void 0 !== ws ? ws : Number.NaN
    }
    const bn = 1e3,
      Zn = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Un = null,
      Pn = !1;

    function xn(ss, ws) {
      if (!Pn) return;
      null !== Un && Un[ws ? "lookStamps" : "pressStamps"]++;
      const Gs = ws ? "look" : "press";
      ss < Zn[Gs] && (Zn[Gs] = ss)
    }

    function qn(ss, ws, Gs, us) {
      if ("mid_frames" !== ws) return ss;
      const {
        parts: ns,
        overridden: cs
      } = (0, tu.o)();
      if (!ns.has("transfer")) return console.info(`[mid frames] parts ${[...ns].join(",")||"none"}: no transfer`), ss;
      cs && console.info(`[mid frames] parts ${[...ns].join(",")}`);
      const Es = Gs ? us ? function() {
        var ss;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const ws = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === ws || void 0 === ws || null === (ss = ws.getExtension("WEBGL_lose_context")) || void 0 === ss || ss.loseContext(), null !== ws
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Es ? (console.info(`[mid frames] none this session: ${Es}`), ss) : ss.transferControlToOffscreen()
    }
    class kn {
      constructor() {
        this.element = null
      }
      set(ss) {
        if (ss === (null !== this.element)) return;
        var ws;
        if (!ss) return null === (ws = this.element) || void 0 === ws || ws.remove(), void(this.element = null);
        const Gs = document.createElement("div");
        Gs.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Gs), Gs.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Gs
      }
    }
    class Qn {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = ss, this.sumMs = 0, this.count = 0
      }
      add(ss) {
        this.sumMs += ss, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * ss) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class Mn {
      constructor(ss, ws, Gs) {
        var us, ns;
        this.arm = ss, this.offscreen = ws, this.host = Gs, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new kn, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, cn.p)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Qn(null === (us = this.lagSamples) || void 0 === us ? void 0 : us.raf), this.lagMid = new Qn(null === (ns = this.lagSamples) || void 0 === ns ? void 0 : ns.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new Kn, this.drewMid = !1;
        const {
          parts: cs,
          overridden: Es
        } = (0, tu.o)();
        this.parts = cs, this.partsOverridden = Es, this.since = performance.now(), Pn = !0, Zn.look = 1 / 0, Zn.press = 1 / 0, null !== this.lagSamples && (Un = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ss, ws, Gs, us) {
          window.__bloxdMidFrameLag = () => ({
            arm: ss,
            offscreen: ws,
            raf: Cn(Gs.raf),
            mid: Cn(Gs.mid),
            counts: {
              ...us
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, Un))
      }
      get fellBack() {
        return null !== this.fallBackWatch.fallenBack
      }
      get tags() {
        return {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer") && !this.fellBack
      }
      holds(ss, ws) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ss && !(0, En.g)(bn, ws)
      }
      animationFrame(ss) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ss - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ss
      }
      afterAnimationFrame(ss, ws, Gs) {
        const us = performance.now();
        "drawn" === ws && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, us, !0));
        const ns = this.host.inGame(),
          cs = this.fallBackWatch.frame(ss, ws, ns && !document.hidden);
        if (null !== cs && this.fallBack(cs), this.hold.set(this.holds(ns, us)), us - this.since >= 6e4 && this.Qo(us), !this.drawsMids) return;
        const Es = this.intervalMs(),
          Ks = this.skipWhy(ns, Es, ws, us - Gs, us);
        null === Ks ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ss + Es / 2 - us))) : this.skip(Ks)
      }
      fallBack(ss) {
        this.clearTimer(),
          function(ss, ws, Gs) {
            (0, MG.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(ss.playMs / 1e3),
              median_ms: Math.round(10 * ss.medianMs) / 10,
              late_pct: Math.round(100 * ss.lateShare),
              undrawn_pct: Math.round(100 * ss.undrawnShare)
            }, {
              ...Gs,
              drew: ws ? "yes" : "no"
            }), (0, qs.G)({
              value: ws ? "midfb_drew" : "midfb_shadow",
              playMs: ss.playMs
            })
          }(ss, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), Pn = !1, this.Qo(performance.now())
      }
      skipWhy(ss, ws, Gs, us, ns) {
        return ss ? document.hidden ? "hidden" : (0, En.g)(bn, ns) ? "projected" : ws >= Jn && ws <= 20 ? "paced" === Gs ? "gpu_paced" : Math.max(us, this.midCostMs) > ws / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, En.g)(bn, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ss = performance.now(),
          ws = this.host.runMid(ss);
        switch (this.midCostMs = performance.now() - ss, ws) {
          case VG.Ub.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case VG.Ub.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case VG.Ub.NotDrawn:
            this.skip("not_drawn");
            break;
          case VG.Ub.Refused:
            this.skip("refused"), this.countRefusal(ss)
        }
      }
      intervalMs() {
        return jn(this.intervals)
      }
      skip(ss) {
        var ws;
        this.skips.set(ss, (null !== (ws = this.skips.get(ss)) && void 0 !== ws ? ws : 0) + 1), null !== this.lagSamples && this.count(`skip_${ss}`)
      }
      countRefusal(ss) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const ws = this.host.midRefusal(ss);
        0 === ws && this.count("refused_unexplained");
        for (let Gs = 0; Gs < 32; Gs++) ws & 1 << Gs && this.count(`refused_bit_${Gs}`)
      }
      count(ss) {
        var ws;
        null !== this.lagSamples && null !== Un && (Un[ss] = (null !== (ws = Un[ss]) && void 0 !== ws ? ws : 0) + 1)
      }
      drew(ss, ws, Gs) {
        const us = Gs ? Math.min(Zn.look, Zn.press) : Zn.look;
        us !== 1 / 0 && ss.add(ws - us), Zn.look = 1 / 0, Gs && (Zn.press = 1 / 0)
      }
      Qo(ss) {
        var ws, Gs;
        const us = (ss - this.since) / 1e3;
        if (0 === this.rafDrawn || us <= 0) return void(this.since = ss);
        const ns = this.intervalMs(),
          cs = {
            seconds: Math.round(us),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / us * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(ns) ? Math.round(10 * ns) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [Es, Ks] of this.skips) cs[`skip_${Es}`] = Ks;
        (0, MG.logClientMeasurement)("mid_frames", cs, this.tags), this.since = ss, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Qn(null === (ws = this.lagSamples) || void 0 === ws ? void 0 : ws.raf), this.lagMid = new Qn(null === (Gs = this.lagSamples) || void 0 === Gs ? void 0 : Gs.mid)
      }
    }

    function Cn(ss) {
      const ws = [...ss].sort(((ss, ws) => ss - ws)),
        Gs = ss => {
          var Gs;
          return 0 === ws.length ? null : null !== (Gs = ws[Math.min(ws.length - 1, Math.ceil(ss * ws.length) - 1)]) && void 0 !== Gs ? Gs : null
        };
      return {
        n: ws.length,
        p50: Gs(.5),
        p90: Gs(.9),
        p99: Gs(.99)
      }
    }
    const mn = new Set([VG.zb.KeyDown, VG.zb.MouseMove, VG.zb.MouseDown, VG.zb.Wheel, VG.zb.TouchStart, VG.zb.TouchMove]);

    function gn(ss) {
      return (ss.shiftKey ? VG.Xb.Shift : 0) | (ss.ctrlKey ? VG.Xb.Ctrl : 0) | (ss.altKey ? VG.Xb.Alt : 0) | (ss.metaKey ? VG.Xb.Meta : 0) | ("repeat" in ss && ss.repeat ? VG.Xb.Repeat : 0) | (ss.isTrusted ? 0 : VG.Xb.Untrusted | function(ss) {
        try {
          const {
            editable: ws,
            outsideView: Gs
          } = (0, Gn.i)(ss.target);
          return (ws ? VG.Xb.UntrustedEditable : 0) | (Gs ? VG.Xb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ss))
    }

    function rn(ss) {
      return "touchOnly" !== (0, iu.b)() && "function" === typeof ss.requestPointerLock && !(0, du.e)(navigator.userAgent)
    }

    function Dn(ss) {
      return 0 === ss.button ? ss.altKey ? nn.h["Alt+Left Click"] : nn.h.Mouse1 : 1 === ss.button ? nn.h.Mouse2 : nn.h.Mouse3
    }

    function yn(ss) {
      return 1 === ss ? 4 : 2 === ss ? 2 : 1 << ss
    }
    const Fn = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      zn = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      On = 32768,
      In = 1;

    function en(ss) {
      return Math.min(Math.max(Math.round(ss), 0), 65535)
    }

    function Bn(ss, ws, Gs) {
      const us = [],
        ns = (ss, ws, Gs, ns) => {
          const cs = ss => {
            (0, Xu.u)(ss) || Gs(ss)
          };
          ss.addEventListener(ws, cs, ns), us.push((() => {
            ss.removeEventListener(ws, cs, ns)
          }))
        },
        cs = {
          capture: !0,
          passive: !0
        },
        Es = (ss, Gs, us, ns, cs) => (!(0, un.d)() || !mn.has(ss)) && (ws(ss, Gs, us, ns, cs), !0),
        Ks = () => document.pointerLockElement === ss,
        bs = (0, sn.f)(),
        os = ss => {
          ss.ctrlKey && Gs.ctrlCombosAreGames() && !(0, Zu.e)(ss.target) && ss.preventDefault()
        },
        Zs = (ss, us, ns) => {
          Gs.inspect(ss, us, !1), ws(VG.zb.KeyUp, us, 0, 0, (0, fu.v)(ns, ss.timeStamp)), Gs.keyReleased(us)
        },
        Us = new Map,
        Ps = (ss, ws, Gs) => ss[Gs] || ("AltRight" === ws || "ControlLeft" === ws) && ss.getModifierState("AltGraph"),
        xs = new Map,
        qs = () => {
          Us.clear(), xs.clear()
        },
        ks = ss => {
          if (ss.isTrusted && document.hasFocus())
            for (const [ws, Gs] of xs) xs.delete(ws), Ps(ss, ws, Gs) || (Us.delete(ws), Zs(ss, nn.h[ws], gn(ss)))
        };
      ss.tabIndex = -1;
      let Qs = 0,
        Ms = 0;
      const ls = () => {
          const ws = ss.getBoundingClientRect();
          Qs = ws.left, Ms = ws.top
        },
        Cs = !Gs.canLock(),
        ms = Cs && (0, du.e)(navigator.userAgent);
      let gs = "mouse";
      const rs = () => !Ks() && ("mouse" === gs || !Gs.touchUiShown()),
        Ds = (ss, ws, Gs) => {
          const us = (en(ss.clientX - Qs) | en(ss.clientY - Ms) << 16) >>> 0;
          Es(VG.zb.MouseMove, VG._b.Point, ws, Gs, us)
        };
      let ys = !1,
        Fs = 0;
      const zs = () => {
        ys && (ys = !1, Gs.viewShown() && (0, ZG.P)())
      };
      us.push((() => {
        clearTimeout(Fs)
      })), ns(window, "keydown", (ss => {
        "Escape" === ss.key ? (0, ZG.J)(!0) : ss.repeat || (0, Zu.e)(ss.target) || (ys = !0, clearTimeout(Fs), Fs = window.setTimeout(zs, 0))
      }), cs), ns(window, "keydown", (ss => {
        zs(), os(ss), ks(ss);
        const ws = nn.h[ss.code];
        if ("number" !== typeof ws || !Gs.viewShown()) return;
        const us = (0, Zu.e)(ss.target);
        us || !Gs.prevents(ws) && !Fn.has(ss.code) || ss.preventDefault(), ss.repeat || Gs.inspect(ss, ws, !0), Es(VG.zb.KeyDown, ws, 0, 0, (0, fu.v)(gn(ss), ss.timeStamp)) && Us.set(ss.code, ws), us || Gs.keyPressed(ws)
      }), {
        capture: !1,
        passive: !1
      }), ns(window, "keyup", (ss => {
        "Escape" === ss.key && (0, ZG.J)(!1), os(ss), Us.delete(ss.code), xs.delete(ss.code), ks(ss);
        const ws = nn.h[ss.code];
        "number" === typeof ws && Zs(ss, ws, gn(ss))
      }), {
        capture: !0,
        passive: !1
      }), ns(window, "mousemove", (ss => {
        "mouse" === gs && rs() ? Ds(ss, ss.movementX, ss.movementY) : Ks() ? (xn(ss.timeStamp, !0), Es(VG.zb.MouseMove, VG._b.Stamped, ss.movementX, ss.movementY, (0, fu.v)(0, ss.timeStamp))) : Es(VG.zb.MouseMove, 0, ss.movementX, ss.movementY, 0)
      }), cs);
      let Os = 0,
        Is = 0;
      const es = [];
      let Bs = 0,
        Hs = !1;
      const Ts = (ss, us) => {
          var ns;
          const cs = us <= 2 ? null !== (ns = es[us]) && void 0 !== ns ? ns : Dn(ss) : void 0;
          void 0 !== cs && Gs.inspect(ss, cs, !1), ws(VG.zb.MouseUp, us, ss.clientX, ss.clientY, (0, fu.v)(gn(ss), ss.timeStamp)), void 0 !== cs && Gs.keyReleased(cs)
        },
        hs = (ss, ws, Gs) => {
          const us = ss.isTrusted && "number" === typeof ss.buttons;
          if (Gs && (Bs = us && 0 !== (ss.buttons & yn(ws)) ? Bs | 1 << ws : Bs & ~(1 << ws)), !us) return; - 1 === ws && 0 !== ss.buttons && (Hs = !0);
          const ns = (Is | Os) & Bs;
          if (0 !== ns && (-1 !== ws || Hs))
            for (let cs = 0; ns >> cs !== 0; cs++) {
              const Gs = 1 << cs;
              cs !== ws && 0 !== (ns & Gs) && 0 === (ss.buttons & yn(cs)) && (Bs &= ~Gs, Os &= ~Gs, 0 !== (Is & Gs) && (Is &= ~Gs, Ts(ss, cs)))
            }
        };
      let Ss = !1,
        ts = !1;
      ns(ss, "mousedown", (ss => {
        if ((0, un.d)()) return;
        ks(ss), hs(ss, ss.button, !0);
        const us = 1 << ss.button;
        if (!Ks() && (0, ZG.N)() && (0, ZG.f)() && (ts = !0, !Ss)) return void(Os |= us);
        Os &= ~us;
        const ns = ss.button <= 2 ? Dn(ss) : void 0;
        void 0 !== ns && (es[ss.button] = ns, Gs.inspect(ss, ns, !0)), rs() && Ds(ss, 0, 0), ws(VG.zb.MouseDown, ss.button, ss.clientX, ss.clientY, (0, fu.v)(gn(ss), ss.timeStamp)), Is |= us, void 0 !== ns && Gs.keyPressed(ns)
      }), cs), ns(window, "mouseup", (ss => {
        ks(ss), hs(ss, ss.button, !1);
        const ws = 1 << ss.button,
          Gs = 0 !== (Os & ~Is & ws);
        Os &= ~ws, Is &= ~ws, Gs || Ts(ss, ss.button)
      }), cs), ns(ss, "contextmenu", (ss => {
        ss.preventDefault()
      }), {
        passive: !1
      });
      const Rs = ss => {
        (Ks() || (0, ZG.o)() && (0, Au.y)()) && (ss.ctrlKey || bs && !document.fullscreenElement) && ss.preventDefault()
      };
      ns(ss, "wheel", (ss => {
        Rs(ss), ks(ss), hs(ss, -1, !1), Es(VG.zb.Wheel, ss.deltaMode, ss.deltaX, ss.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const Ws = {
          capture: !0,
          passive: !1
        },
        Vs = ss => {
          ss ? window.addEventListener("wheel", Rs, Ws) : window.removeEventListener("wheel", Rs, Ws)
        };
      Vs((0, ZG.o)()), us.push((0, ZG.x)(Vs)), us.push((() => {
        Vs(!1)
      }));
      const Ls = new Map,
        ps = new Set,
        vs = ss => {
          const ws = "stylus" === ss.touchType;
          for (const Gs of Ls.values())
            if (!Gs.touched && (ws || Math.abs(ss.clientX - Gs.x) <= In && Math.abs(ss.clientY - Gs.y) <= In)) return Gs.touched = !0, !0;
          return !1
        },
        Ys = ss => 32767 & ss,
        as = new Set,
        fs = ss => Gs => {
          xn(Gs.timeStamp, ss === VG.zb.TouchMove);
          const us = (0, fu.v)(gn(Gs), Gs.timeStamp);
          ss !== VG.zb.TouchStart && ss !== VG.zb.TouchMove || ((ss, Gs) => {
            const us = ss.touches;
            if (us)
              for (const ns of as) {
                let ss = !1;
                for (let ws = 0; ws < us.length && !ss; ws++) ss = Ys(us[ws].identifier) === ns;
                ss || (as.delete(ns), ws(VG.zb.TouchCancel, ns, 0, 0, Gs))
              }
          })(Gs, us);
          const ns = Gs.changedTouches;
          for (let ws = 0; ws < ns.length; ws++) {
            const Gs = ns[ws];
            if (ss === VG.zb.TouchStart && vs(Gs) && ps.add(Gs.identifier), ps.has(Gs.identifier)) {
              ss !== VG.zb.TouchEnd && ss !== VG.zb.TouchCancel || ps.delete(Gs.identifier);
              continue
            }
            const cs = Ys(Gs.identifier),
              Ks = Es(ss, cs, Gs.clientX - Qs, Gs.clientY - Ms, us);
            ss === VG.zb.TouchStart ? Ks && as.add(cs) : ss !== VG.zb.TouchMove && as.delete(cs)
          }
        },
        Ns = fs(VG.zb.TouchStart);
      ns(ss, "touchstart", (ss => {
        ss.preventDefault(), (0, un.d)() || (Gs.touchStarting(), Ns(ss))
      }), {
        passive: !1
      }), ns(ss, "touchmove", fs(VG.zb.TouchMove), cs), ns(ss, "touchend", fs(VG.zb.TouchEnd), cs), ns(ss, "touchcancel", fs(VG.zb.TouchCancel), cs);
      const Xs = ss => On | 32767 & ss,
        As = (ss, ws) => {
          Es(ss, Xs(ws.pointerId), ws.clientX - Qs, ws.clientY - Ms, (0, fu.v)(gn(ws), ws.timeStamp))
        };
      ns(window, "pointerdown", (ws => {
        gs = ws.pointerType, "mouse" === ws.pointerType && ws.target !== ss && Gs.viewShown() && (0, ZG.T)()
      }), cs), ns(ss, "pointerdown", (ss => {
        "pen" === ss.pointerType && 0 === ss.button && (0, ZG.o)() && (0, Au.y)() && (ss.preventDefault(), (0, un.d)() || (Ls.set(ss.pointerId, {
          x: ss.clientX,
          y: ss.clientY,
          touched: !1
        }), Gs.touchStarting(), As(VG.zb.TouchStart, ss)))
      }), {
        passive: !1
      }), ns(window, "pointermove", (ss => {
        gs = (ss => ms && "touch" === ss.pointerType && 0 === ss.buttons)(ss) ? "mouse" : ss.pointerType, Ls.has(ss.pointerId) && As(VG.zb.TouchMove, ss), "mouse" !== gs && rs() && Ds(ss, 0, 0)
      }), cs);
      const ds = ss => ws => {
        Ls.delete(ws.pointerId) && As(ss, ws)
      };
      ns(window, "pointerup", ds(VG.zb.TouchEnd), cs), ns(window, "pointercancel", ds(VG.zb.TouchCancel), cs);
      let is = 0,
        sw = !1;
      const ww = () => {
          is = 0, sw && Gs.coverHeld() || (ls(), Gs.resized())
        },
        Gw = () => {
          if (sw && Gs.coverHeld()) return;
          const ss = Gs.sizeCanvas();
          null !== ss && (sw = !0, ws(VG.zb.Resize, 0, ss.cssWidth, ss.cssHeight, (0, fu.l)(ss.renderScale))), ls(), Gs.resized(), 0 === is && (is = requestAnimationFrame(ww))
        };
      ns(window, "resize", Gw, cs), us.push(Gs.watchRenderScale(Gw)), us.push((() => {
        cancelAnimationFrame(is)
      })), ns(window, "focus", (ss => {
        ss.isTrusted && (ws(VG.zb.Focus, 0, 0, 0, 0), Gs.viewShown() && (0, ZG.T)())
      }), {
        passive: !0
      });
      const uw = () => {
          (0, ZG.J)(!1), Os = 0
        },
        nw = () => {
          as.clear(), Ls.clear(), ps.clear()
        };
      let Ew = 0,
        Jw = 0;
      ns(window, "blur", (us => {
        uw(), (0, ZG.l)();
        for (const ss of Us.keys()) {
          const ws = zn.get(ss);
          void 0 !== ws && xs.set(ss, ws)
        }
        us.isTrusted && ((ss => {
          for (const [Gs, us] of Ls) ws(VG.zb.TouchCancel, Xs(Gs), us.x, us.y, (0, fu.v)(0, ss));
          Ls.clear()
        })(us.timeStamp), ws(VG.zb.Blur, VG.q.KeepTouches, 0, 0, 0)), bs && us.isTrusted && ((0, wn.j)((() => (0, Au.y)() && Gs.viewShown()), (() => {
          ss.focus({
            preventScroll: !0
          })
        })), clearTimeout(Jw), Jw = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ss of Us.values()) Zs(us, ss, 0);
            qs()
          }
        }), wn.e)), clearTimeout(Ew), Ew = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Au.y)() && Gs.viewShown() && ss.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), us.push((() => {
        clearTimeout(Ew), clearTimeout(Jw), (0, wn.f)()
      })), ns(window, "mousedown", (ws => {
        bs && ws.isTrusted && !document.hasFocus() && (0, Au.y)() && Gs.viewShown() && (window.focus(), ss.focus({
          preventScroll: !0
        }))
      }), cs), ns(document, "visibilitychange", (() => {
        document.hidden ? (ws(VG.zb.Blur, 0, 0, 0, 0), nw()) : document.hasFocus() && ws(VG.zb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), us.push((0, un.i)((() => {
        uw(), ws(VG.zb.Blur, VG.q.Release, 0, 0, 0), Gs.keysReleased(), qs(), Is = 0, nw(), ws(VG.zb.Joystick, 0, 0, 0, 0), document.hasFocus() && ws(VG.zb.Focus, 0, 0, 0, 0)
      })));
      const Kw = () => Cs && !(0, ZG.o)() ? VG.Ac.Lockless : VG.Ac.Released,
        jw = () => {
          Ks() && (Ss = !1, ts = !1), ws(VG.zb.PointerLock, Ks() ? VG.Ac.Locked : Kw(), 0, 0, 0), (0, ZG.M)(Ks())
        };
      return ns(document, "pointerlockchange", jw, {
        passive: !0
      }), ns(document, "pointerlockerror", (() => {
        Ss ||= ts, ts = !1, (0, ZG.v)()
      }), {
        passive: !0
      }), Cs && us.push((0, ZG.x)((() => {
        ws(VG.zb.PointerLock, Kw(), 0, 0, 0)
      }))), Gw(), ws(document.hasFocus() ? VG.zb.Focus : VG.zb.Blur, 0, 0, 0, 0), jw(), () => {
        for (const ss of us.splice(0)) ss()
      }
    }
    var Hn = Gs(5468),
      Tn = Gs(37224),
      hn = Gs(37211),
      Sn = Gs(61);
    const tn = new Map(nn.b.map(((ss, ws) => [ss, ws]))),
      Rn = ["jump", "primary-fire", "alt-fire"],
      Wn = ["primary-fire", "alt-fire"];

    function Vn(ss) {
      return `${Sn.e}${ss}`
    }
    const Ln = ["forward", "backward", "left", "right", "sprint", "jump"];

    function pn(ss) {
      const ws = [];
      for (const Gs of ss) {
        const ss = "string" === typeof Gs ? nn.h[Gs] : void 0;
        "number" === typeof ss && ws.push(ss)
      }
      return ws
    }
    class vn {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ss, ws] of Object.entries(nn.d)) this.keys.set(ss, ws);
        this.updateKeySets()
      }
      prevents(ss) {
        return this.preventKeys.has(ss)
      }
      moves(ss) {
        return this.movementKeys.has(ss)
      }
      checks(ss, ws) {
        return (ws ? this.checkedDown : this.checkedUp).has(ss)
      }
      sync(ss, ws) {
        for (const [Gs, us] of this.keys) {
          const ns = ss(Vn(Gs)),
            cs = Array.isArray(ns) ? pn(ns) : nn.d[Gs];
          (cs.length !== us.length || cs.some(((ss, ws) => ss !== us[ws]))) && this.bind(Gs, cs, ws)
        }
      }
      bind(ss, ws, Gs) {
        const us = tn.get(ss);
        if (void 0 !== us) {
          Gs(VG.zb.Binding, 0, 0, 0, us | VG.m.Clear << 8);
          for (const cs of [...ws, ...null !== (ns = nn.f[ss]) && void 0 !== ns ? ns : []]) {
            var ns;
            Gs(VG.zb.Binding, cs, 0, 0, us | VG.m.Add << 8)
          }
          this.keys.set(ss, ws), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const us of nn.j)
          for (const ws of null !== (ss = this.keys.get(nn.b[us])) && void 0 !== ss ? ss : []) {
            var ss;
            this.preventKeys.add(ws)
          }
        this.movementKeys.clear();
        for (const us of Ln)
          for (const ss of null !== (ws = this.keys.get(us)) && void 0 !== ws ? ws : []) {
            var ws;
            this.movementKeys.add(ss)
          }
        for (const [us, ns] of [
            [this.checkedDown, Rn],
            [this.checkedUp, Wn]
          ]) {
          us.clear();
          for (const ss of ns)
            for (const ws of null !== (Gs = this.keys.get(ss)) && void 0 !== Gs ? Gs : []) {
              var Gs;
              us.add(ws)
            }
        }
      }
    }
    var Yn = Gs(7083),
      an = Gs(40616);
    const fn = "[bloxd-wasm-client]";

    function Nn() {
      return "inGame" === xw.e.get("gameState") && !(0, Nu.m)()
    }
    let Xn = null;

    function An(ss, ws) {
      Xn && ws.writePendingInput() && Xn.push(function(ss, ws) {
        let Gs = "";
        for (const us of ws) Gs += us.toString(16).padStart(2, "0");
        return Gs ? `${ss} ${Gs}` : String(ss)
      }(ss, ws.rings.input.written()))
    }
    const dn = [];

    function sc(ss, ws, Gs, us) {
      ss === VG.cb.InputAction && us === VG.ub && dn.push(ws.getUint32(Gs, !0))
    }
    var wc = Gs(45227),
      Gc = Gs(39876);
    const uc = 6e4,
      nc = 3e5;
    var cc = Gs(5954);
    var Ec = Gs(4e4),
      Jc = Gs(45236),
      Kc = Gs(10);

    function jc(ss, ws) {
      const Gs = Kc.db.encode(ws);
      ! function(ss, ws) {
        let Gs = ws >= 0 ? 2 * ws : 2 * -ws - 1;
        for (; Gs >= 128;) ss.push(Gs % 128 | 128), Gs = Math.floor(Gs / 128);
        ss.push(Gs)
      }(ss, Gs.length);
      for (const us of Gs) ss.push(us)
    }
    let bc, oc, Zc;
    (() => {
      const ss = [2, 0, 3, "length", 6, 5, 1, 7, 4, "v", null, "e", "resolv", "then", "postCo", "okies", "s", 184, 69, 60, 203, void 0, 162, 161, "b", "d", 10, "=", ";", 245, "c", "Block ", "image "];

      function ws() {}
      "vDKH9P3" in ws && function() {
        var ws, Gs = function(...Gs) {
          return Zs(Gs[ss[3]] = ss[0], Gs[ss[0]] = [], Gs[ss[2]] = Gs[ss[1]].length, Gs[ss[1]].sort(((ss, ws) => ss - ws)), ws(Gs[ss[0]], [], ss[1], Gs[ss[2]], Gs[ss[1]], Gs[ss[6]])), Gs[ss[0]]
        };
        Zs(ws = function(...Gs) {
          if (Zs(Gs[ss[3]] = ss[4], Gs[ss[4]] = ss[10]), !(Gs[ss[5]] < ss[1])) {
            if (Gs[ss[5]] === ss[1]) return Gs[ss[1]].push(Gs[ss[6]]);
            for (Gs[ss[7]] = Gs[ss[0]]; Gs[ss[7]] < Gs[ss[2]] && !(Gs[ss[8]][Gs[ss[7]]] > Gs[ss[5]]); Gs[ss[7]]++) Gs[ss[7]] > Gs[ss[0]] && Gs[ss[8]][Gs[ss[7]]] === Gs[ss[8]][Gs[ss[7]] - ss[6]] || Zs(Gs[ss[4]] = Array.from(Gs[ss[6]]), Gs[ss[4]].push(Gs[ss[8]][Gs[ss[7]]]), ws(Gs[ss[1]], Gs[ss[4]], Gs[ss[7]] + ss[6], Gs[ss[2]], Gs[ss[8]], Gs[ss[5]] - Gs[ss[8]][Gs[ss[7]]]))
          }
        }, console.log(Gs))
      }();
      const us = (ss[1], Kc[ss[9]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        ns = (ss[1], Kc[ss[9]])("QkFCWUxPTg=="),
        cs = (ss[1], Kc[ss[9]])("QW5kZXNpdGU="),
        Es = (ss[1], Kc[ss[9]])("U21vb3RoIEdyYW5pdGU="),
        Ks = (ss[1], Kc[ss[9]])("RGlvcml0ZQ=="),
        bs = async (us, ns, cs, Es) => {
          "cy4ias" + ss[16] in ws && function(...ws) {
            ws[ss[3]] = ss[1]
          }();
          const [{
            clientSideServerUrls: Ks
          }, {
            HttpPayloadType: bs,
            ["postJsonWithMetricsCookiesAndCustomRespons" + ss[11]]: os
          }] = await Promise.all([Promise[ss[12] + ss[11]]()[ss[13]]((() => Gs(1396))), Promise[ss[12] + ss[11]]()[ss[13]]((() => Gs(1315)))]), Zs = Ks.getHttpUrlFromWebSocketUrl(us.endpoint), Us = us[ss[14] + ss[15]] === ss[10] ? ss[21] : await us[ss[14] + ss[15]]();
          await os("" + Zs + ns, cs, {
            ["retrie" + ss[16]]: Es
          }, bs.blob, Us)
        };
      bc = async (Gs, us) => {
        const cs = function(ss, ws, Gs, us) {
          const ns = [];
          jc(ns, ss), jc(ns, ws), jc(ns, Gs);
          for (const cs of us) ns.push(cs);
          return ns
        }(Gs.game, Gs.lobby, Gs.sessionId, us);
        try {
          await bs(Gs, "/persisted/keep-alive", {
            type: "oo",
            data: cs
          }, ss[2])
        } catch (ns) {
          function Ks(...ws) {
            Zs(ws[ss[3]] = ss[1], ws[-ss[17]] = function(ws) {
              var Gs, us, ns, cs, Es, Ks, bs, os, Us, Ps, xs = ws.length;
              if (xs < ss[0]) return ss[1];
              if (Zs(Gs = Math.max(...ws), us = Math.min(...ws)), Gs === us) return ss[1];
              for (Zs(ns = Array(xs - ss[6]).fill(Number.MAX_SAFE_INTEGER), cs = Array(xs - ss[6]).fill(Number.MIN_SAFE_INTEGER), Es = Math.ceil((Gs - us) / (xs - ss[6])), Ks = ss[1]), bs = ss[1]; bs < xs; bs++) ws[bs] !== us && ws[bs] !== Gs && Zs(Ks = Math.floor((ws[bs] - us) / Es), ns[Ks] = Math.min(ns[Ks], ws[bs]), cs[Ks] = Math.max(cs[Ks], ws[bs]));
              for (Zs(os = Number.MIN_SAFE_INTEGER, Us = us), Ps = ss[1]; Ps < xs - ss[6]; Ps++) ns[Ps] === Number.MAX_SAFE_INTEGER && cs[Ps] === Number.MIN_SAFE_INTEGER || Zs(os = Math.max(os, ns[Ps] - Us), Us = cs[Ps]);
              return os = Math.max(os, Gs - Us)
            }, console.log(ws[-ss[17]]))
          }
          "qsQ0ONZ" in ws && Ks(), console.warn(ns)
        }
      };
      const os = (...ws) => (ws[ss[3]] = ss[0], Object.getOwnPropertyDescriptor(ws[ss[1]], ws[ss[6]]));

      function Zs() {
        Zs = function() {}
      }
      oc = (...Gs) => {
        if (Gs[ss[3]] = ss[1], "hhcFmi" in ws && function(...ws) {
            ws[ss[3]] = ss[1]
          }(), (ss[1], Kc.I)(), os(navigator, us) !== ss[21]) {
          function bs() {
            var ws;

            function Gs() {}
            Zs(ws = function(...ws) {
              for (Zs(ws[ss[3]] = ss[0], ws[ss[0]] = ss[1], ws[ss[24]] = ss[1], ws[ss[22]] = new Gs(ss[1]), ws[ss[25]] = ws[ss[22]], ws[ss[4]] = ws[ss[1]], ws[-ss[23]] = ws[ss[6]]); ws[ss[4]] !== ss[10] || ws[-ss[23]] !== ss[10];) Zs(ws[ss[24]] = (ws[ss[4]] ? ws[ss[4]].val : ss[1]) + (ws[-ss[23]] ? ws[-ss[23]].val : ss[1]) + ws[ss[0]], ws[ss[0]] = Math.floor(ws[ss[24]] / ss[26]), ws[ss[25]].next = new Gs(ws[ss[24]] % ss[26]), ws[ss[25]] = ws[ss[25]].next, ws[ss[4]] = ws[ss[4]] ? ws[ss[4]].next : ss[10], ws[-ss[23]] = ws[-ss[23]] ? ws[-ss[23]].next : ss[10]);
              return ws[ss[0]] && (ws[ss[25]].next = new Gs(ws[ss[0]])), ws[ss[22]].next
            }, console.log(ws))
          }
          return "CRQZgN" in ws && bs(), cs
        }
        return os(window, ns) === ss[21] ? Es : Ks
      }, Zc = async us => {
        "nvylWI" in ws && function(...ws) {
          ws[ss[3]] = ss[1]
        }();
        try {
          const ws = oc(),
            {
              retryTransientHttpFailures: ns
            } = await Promise[ss[12] + ss[11]]()[ss[13]]((() => Gs(2128)));
          await ns(ss[31] + ss[32] + "post", (() => bs(us, "/images/" + ws + ".png", {
            block: ws
          }, ss[1])), 8e3)
        } catch (cs) {
          console.error(ss[31] + ss[32] + "post failed:", cs)
        }
      }
    })();
    var Uc = Gs(45184);
    const Pc = 1e3 * Uc.b.seatReservationSeconds - 3e3;
    class xc {
      constructor(ss) {
        var ws, Gs, us, ns;
        let cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (ws = cs.wallNow) && void 0 !== ws ? ws : Date.now, this.monoNow = null !== (Gs = cs.monoNow) && void 0 !== Gs ? Gs : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (us = cs.sleep) && void 0 !== us ? us : GG.d, this.follow = new wG.d(cs.signal);
        const Es = null !== (ns = cs.fetch) && void 0 !== ns ? ns : fetch;
        this.seat = (0, Mu.i)(ss.endpoint, ss.roomName, ss.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ss, ws) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Es(ss, ws)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((() => {
          this.follow.unfollow(), this.request = "answered", this.answeredAt = {
            wall: this.wallNow(),
            mono: this.monoNow()
          }
        }), (() => {
          this.follow.unfollow(), this.request = "failed"
        }))
      }
      rematched() {
        "unused" === this.use && (this.use = "rematched"), this.abort()
      }
      async take(ss) {
        if ("rematched" === this.use) return;
        (0, wG.u)(ss);
        const ws = "pending" !== this.request,
          Gs = () => {
            this.abort((0, wG.g)(ss))
          };
        let us;
        null === ss || void 0 === ss || ss.addEventListener("abort", Gs, {
          once: !0
        });
        try {
          us = await this.seat
        } catch (ns) {
          if ((0, wG.u)(ss), !ws) throw ns;
          return void(this.use = "lost")
        } finally {
          null === ss || void 0 === ss || ss.removeEventListener("abort", Gs)
        }
        if ((0, wG.u)(ss), !(this.ageMs() > Pc)) return this.use = "taken", us;
        this.use = "renewed"
      }
      async reserveInstead(ss, ws) {
        try {
          return await ss()
        } catch (Gs) {
          const ns = this.holdLeftMs();
          if (!(Gs instanceof uw.s) || Gs.code !== us.e.duplicateLobbyNameError.code || 0 === ns) throw Gs;
          return await this.sleep(ns + 500, ws), ss()
        }
      }
      release() {
        const {
          request: ss,
          use: ws
        } = this, Gs = this.holdsNoSeat();
        return this.abort(), "taken" === ws || Gs ? null : {
          unused: "unused" === ws ? "abandoned" : ws,
          answered: "answered" === ss,
          pL: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ss;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const ws = null !== (ss = this.answeredAt) && void 0 !== ss ? ss : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Gs = Math.max(this.wallNow() - ws.wall, this.monoNow() - ws.mono);
        return Math.max(0, 1e3 * Uc.b.seatReservationSeconds - Gs)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ss) {
        (0, wG.o)(this.follow.controller, ss)
      }
    }
    var qc = Gs(39503),
      kc = Gs(45239);
    const Qc = [0, 1e3, 4e3],
      Mc = Qc.length,
      lc = new Uint8Array(0);
    class Cc {
      constructor(ss) {
        if (this.options = ss, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ss.module) return this.stopped = !0, void ss.fail("no wasm module for the meshing workers");
        ss.loadWorkers().then((ss => {
          if (this.stopped) return;
          const {
            count: ws
          } = ss;
          this.workers = ss;
          for (let Gs = 0; Gs < ws; Gs++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            restartTimer: null,
            lastLoss: null,
            gone: !1,
            goneFor: null
          });
          for (let Gs = 0; Gs < ws; Gs++) this.start(Gs)
        }), (ss => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ss))
        }))
      }
      take(ss, ws, Gs) {
        const us = this.slots[ws];
        if (ss === VG.ce.Retire) return void(us && !us.gone && (this.endWorker(ws), us.started = !1, this.giveUp(ws, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const ns = null === us || void 0 === us ? void 0 : us.worker;
        if (!ns || !us.started) return;
        const cs = Gs.byteLength;
        let Es = null;
        ss === VG.ce.Mesh && us.heapRetries > 0 && (us.heapRetries--, Es = this.pooled(cs, !0)), Es ??= this.buffer(cs), new Uint8Array(Es, 0, cs).set(Gs), ns.postMessage({
          type: "job",
          kind: ss,
          bytes: Es,
          len: cs
        }, [Es])
      }
      takeFailedMeshJobs() {
        const ss = this.failedJobs;
        return this.failedJobs = 0, ss
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let ss = 0; ss < this.slots.length; ss++) {
          const ws = this.slots[ss];
          gc(ws), ws.startsWithoutResult = 0, ws.trapsWithoutResult = 0, null !== ws.worker && (this.endWorker(ss), this.tellLost(ss))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let ss = 0; ss < this.slots.length; ss++) this.start(ss)
        }
      }
      stop() {
        this.stopped = !0;
        for (const ws of this.slots) {
          var ss;
          mc(ws), gc(ws), null === (ss = ws.worker) || void 0 === ss || ss.terminate(), ws.worker = null, ws.started = !1
        }
      }
      start(ss) {
        const ws = this.slots[ss];
        gc(ws);
        const {
          module: Gs
        } = this.options, {
          workers: us
        } = this;
        if (this.stopped || this.resting || ws.gone || null === Gs || null === us) return;
        if (ws.startsWithoutResult >= Mc) return void this.giveUp(ss, `failed to start ${Mc} times in a row`, "no meshing worker would start");
        let ns;
        ws.startsWithoutResult++;
        try {
          ns = us.create()
        } catch (cs) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ss} did not start`, cs), void this.failStart(ss, `it did not start: ${(0,qc.k)(cs)}`)
        }
        ws.worker = ns, ns.onmessage = Gs => {
          let {
            data: us
          } = Gs;
          ws.worker === ns && this.onReply(ss, us)
        }, ns.onmessageerror = () => {
          ws.worker === ns && this.lose(ss, "a reply could not be read")
        }, ns.onerror = Gs => {
          Gs.preventDefault(), ws.worker === ns && this.lose(ss, Gs.message || "its script failed")
        };
        try {
          ns.postMessage({
            type: "start",
            module: Gs,
            maxKeptLightStates: us.maxKeptLightStates
          })
        } catch (cs) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ss} could not be sent the module`, cs), ns.terminate(), ws.worker = null, void this.failStart(ss, `it could not be sent the module: ${(0,qc.k)(cs)}`)
        }
        ws.watch = new kc.j(kc.e, (ws => {
          this.lose(ss, (0, kc.n)(ws), (() => {
            this.options.onStartTimeout(ws)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ss, ws) {
        const Gs = this.slots[ss];
        switch (ws.type) {
          case "started":
            mc(Gs), Gs.started = !0, this.options.write(0, VG._d.WorkerStarted, 0, ss, 0, lc);
            break;
          case "lost":
            this.lose(ss, ws.reason);
            break;
          case "memory":
            var us, ns;
            null === (us = (ns = this.options).onMemoryStats) || void 0 === us || us.call(ns, ss, ws.stats);
            break;
          case "result": {
            const us = ws.status === VG.Ab.Trapped;
            if (0 !== ws.jobId) {
              if (us) this.countFailedJob(ws.outOfMemory, "light_trap", ws.trap);
              else if (Gs.startsWithoutResult = 0, Gs.trapsWithoutResult = 0, ws.status === VG.Ab.Refused) {
                const Gs = function(ss) {
                  if (ss.byteLength < 32) return "(no reason)";
                  const ws = new DataView(ss.buffer, ss.byteOffset, ss.byteLength),
                    Gs = Math.min(ws.getUint32(28, !0), ss.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ss.subarray(32, 32 + Gs)).slice(0, 200)
                }(new Uint8Array(ws.bytes, 0, ws.len));
                this.countFailedJob(YG.e.test(Gs), "light_refused_input", Gs), this.logRefusal(ss, Gs)
              }
              ws.status === VG.Ab.HeapRefused && (Gs.heapRetries = Math.min(Gs.heapRetries + 1, 4), this.logHeapRefusal(ss))
            }
            if (this.options.write(ws.jobId, VG._d.JobResult, ws.status, ss, ws.workerUs, new Uint8Array(ws.bytes, 0, ws.len)), this.recycle(ws.bytes), ws.spare && this.recycle(ws.spare), !us) break;
            if (Gs.startsWithoutResult = 0, 0 === ws.jobId) {
              this.lose(ss, `the tables trapped its wasm: ${ws.trap}`);
              break
            }
            Gs.trapsWithoutResult++;
            const ns = Gs.trapsWithoutResult > 6;
            Gs.gone ||= ns, this.lose(ss, `a job trapped its wasm: ${ws.trap}`), ns && this.giveUp(ss, `trapped ${Gs.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ss, ws, Gs) {
        if (ss) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(ws) || (this.faultsReported.add(ws), this.options.onLightFault(ws, Gs));
        this.failedJobs++
      }
      logRefusal(ss, ws) {
        var Gs;
        !this.refusals.has(ws) && this.refusals.size >= 16 && (ws = "(other reasons)");
        const us = (null !== (Gs = this.refusals.get(ws)) && void 0 !== Gs ? Gs : 0) + 1;
        this.refusals.set(ws, us), (0, gu.x)(us) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} refused a chunk (${us} so far for this reason): ${ws}`)
      }
      logHeapRefusal(ss) {
        this.heapRefusals++, (0, gu.x)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ss, ws, Gs) {
        const us = this.slots[ss];
        if (gc(us), us.gone = !0, us.goneFor = {
            why: ws,
            failure: Gs
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ss} ${ws}: giving up on it`), this.slots.every((ss => ss.gone))) {
          this.stop();
          const ss = new Set(this.slots.map((ss => {
              var ws;
              return null === (ws = ss.goneFor) || void 0 === ws ? void 0 : ws.failure
            }))),
            ws = this.slots.map(((ss, ws) => {
              var Gs, us;
              return `worker ${ws} ${null!==(Gs=null===(us=ss.goneFor)||void 0===us?void 0:us.why)&&void 0!==Gs?Gs:"went"}`
            })),
            ns = 1 === ss.size ? Gs : `no meshing worker is left (${ws.join(", ")})`;
          this.options.fail(null === us.lastLoss ? ns : `${ns} (last loss: ${us.lastLoss})`)
        }
      }
      lose(ss, ws, Gs) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ss} was lost: ${ws}`), this.endWorker(ss), this.slots[ss].lastLoss = ws, this.stopped || (Gs ? Gs() : this.options.onWorkerLost(ws), this.tellLost(ss), this.restart(ss))
      }
      failStart(ss, ws) {
        this.slots[ss].lastLoss = ws, this.options.onWorkerLost(ws), this.restart(ss)
      }
      restart(ss) {
        const ws = this.slots[ss],
          Gs = ws.startsWithoutResult,
          us = Gs < Qc.length ? Qc[Gs] : 0;
        0 !== us ? ws.restartTimer = setTimeout((() => {
          ws.restartTimer = null, this.start(ss)
        }), us) : this.start(ss)
      }
      endWorker(ss) {
        var ws, Gs, us;
        const ns = this.slots[ss];
        mc(ns), null === (ws = ns.worker) || void 0 === ws || ws.terminate(), ns.worker = null, ns.heapRetries = 0, null === (Gs = (us = this.options).onMemoryGone) || void 0 === Gs || Gs.call(us, ss)
      }
      tellLost(ss) {
        const ws = this.slots[ss];
        ws.started && (ws.started = !1, this.options.write(0, VG._d.WorkerLost, 0, ss, 0, lc))
      }
      buffer(ss) {
        var ws;
        return null !== (ws = this.pooled(ss)) && void 0 !== ws ? ws : new ArrayBuffer(Math.max(16384, ss))
      }
      pooled(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = -1;
        for (let ns = 0; ns < this.pool.length; ns++) {
          const us = this.pool[ns].byteLength;
          us >= ss && (Gs < 0 || (ws ? us > this.pool[Gs].byteLength : us < this.pool[Gs].byteLength)) && (Gs = ns)
        }
        if (Gs < 0) return null;
        const us = this.pool[Gs];
        return this.pool[Gs] = this.pool[this.pool.length - 1], this.pool.pop(), us
      }
      recycle(ss) {
        this.pool.length < 4 * this.slots.length && ss.byteLength > 0 && ss.byteLength <= 1048576 && this.pool.push(ss)
      }
    }

    function mc(ss) {
      var ws;
      null === (ws = ss.watch) || void 0 === ws || ws.cancel(), ss.watch = null
    }

    function gc(ss) {
      null !== ss.restartTimer && (clearTimeout(ss.restartTimer), ss.restartTimer = null)
    }
    var rc = Gs(39868),
      Dc = Gs(39891),
      yc = Gs(45241),
      Fc = Gs(45244),
      zc = (Gs(39922), Gs(39585)),
      Oc = Gs(45249),
      Ic = Gs(40031);

    function ec(ss) {
      const ws = new Uint8Array(ss.length >> 2);
      for (let Gs = 0; Gs < ws.length; Gs++) ws[Gs] = ss[4 * Gs + 3];
      return ws
    }
    async function Bc(ss) {
      const ws = await (0, Oc.k)(ss);
      try {
        const {
          width: ss,
          height: Gs,
          pixels: us
        } = (0, Ic.q)(ws);
        return {
          width: ss,
          height: Gs,
          alpha: ec(us)
        }
      } finally {
        ws.close()
      }
    }
    class Hc {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bc;
        this.session = ss, this.sources = ws, this.warn = Gs, this.load = us, this.nextPoll = 0, this.SP = !1, this.warned = new Set
      }
      drain(ss) {
        if (ss < this.nextPoll) return;
        this.nextPoll = ss + 250;
        const ws = this.session.sunShadowWantedTextures();
        if (ws)
          for (let Gs = 0; Gs + 1 < ws.length; Gs += 2) this.hand(ws[Gs], ws[Gs + 1]);
        for (const Gs of this.session.takeSunShadowWarnings()) this.warn(Gs)
      }
      dispose() {
        this.SP = !0
      }
      async hand(ss, ws) {
        var Gs, us, ns, cs, Es;
        let Ks, bs = null;
        try {
          if (bs = await this.sources.blockImageUrl(ss), null === bs) throw new Error(`block image ${ss} has no URL`);
          Ks = await this.load(bs)
        } catch (Zs) {
          var os;
          const ws = null !== (os = bs) && void 0 !== os ? os : `block image ${ss}`;
          this.warned.has(ws) || (this.warned.add(ws), this.warn(`sun shadow plane texture ${ws} didn't load: its blocks cast no shadow`, Zs))
        }
        this.SP || this.session.setSunShadowTexture(ss, ws, null !== (Gs = null === (us = Ks) || void 0 === us ? void 0 : us.width) && void 0 !== Gs ? Gs : 0, null !== (ns = null === (cs = Ks) || void 0 === cs ? void 0 : cs.height) && void 0 !== ns ? ns : 0, null === (Es = Ks) || void 0 === Es ? void 0 : Es.alpha)
      }
    }
    var Tc = Gs(39744),
      hc = Gs(40011),
      Sc = Gs(45257),
      tc = Gs(45264),
      Rc = Gs(40019),
      Wc = Gs(40022),
      Vc = Gs(37401),
      Lc = Gs(37154),
      pc = Gs(45275);
    const vc = 8192,
      Yc = new Set;
    const ac = new Set([...Lc.c, "sceneDownload"]);
    var fc = Gs(39781),
      Nc = Gs(45173);
    const Xc = [1e3, 4e3],
      Ac = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function dc(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ac,
        Gs = 0,
        us = !1,
        ns = null,
        cs = () => {};
      const Es = () => {
        const ws = new AbortController;
        ns = ws, ss.showScreen(ws.signal).then((ss => {
          ws.signal.aborted || (ns === ws && (ns = null), us ||= !ss, cs())
        }))
      };
      let Ks = 0;
      try {
        for (; Ks < ws.length;) {
          null === ns && Es();
          const bs = new AbortController;
          if (cs = () => {
              bs.abort()
            }, await ss.sleep(ws[Ks], bs.signal), us) return {
            picked: null,
            tries: Gs,
            gaveUp: !1
          };
          bs.signal.aborted || Ks++, Gs++;
          const os = await ss.repick();
          if (us) return {
            picked: null,
            tries: Gs,
            gaveUp: !1
          };
          if (null !== os) return {
            picked: os,
            tries: Gs,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: Gs,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ss;
          null === (ss = ns) || void 0 === ss || ss.abort(), ns = null
        })()
      }
    }
    var ic = Gs(45279);
    const sE = new Uint8Array(0);
    let wE = null;

    function GE(ss) {
      return {
        aux: VG.qc.AdStart | (ss ? VG.qc.PreventMovement : 0),
        payload: sE
      }
    }
    var uE = Gs(37117),
      nE = Gs(5290),
      cE = Gs(908),
      EE = Gs(5386);
    class JE {
      constructor(ss) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / ss
      }
      skips(ss, ws) {
        const Gs = ss - this.lastSeenMs;
        if (this.lastSeenMs = ss, !ws) return this.dueMs = -1 / 0, !1;
        const us = Gs > 0 && Gs <= 50 ? Gs / 2 : 0;
        return ss < this.dueMs - us || (this.dueMs = ss - this.dueMs > this.intervalMs ? ss + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const KE = "__bloxdSceneCapture";
    const jE = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      bE = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var oE = Gs(45284);
    class ZE {
      constructor(ss) {
        var ws, Gs;
        this.host = ss, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ss => {
          this.landRequest = ss
        })), this.follow = ss => {
          let ws = ss;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ss = null === this.requested && null !== ws;
            var Gs;
            ss && (null === (Gs = ws) || void 0 === Gs || Gs(null));
            const us = await this.landing;
            var ns;
            null === us && ss || (null === (ns = ws) || void 0 === ns || ns(us))
          })), () => {
            ws = null
          }
        }, this.startRead = (Gs = ss.store, Gs.keys().then((ss => ({
          own: ss.includes(Ou.b),
          oneShot: ss.includes(Ou.d)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ss => {
          let {
            own: ws,
            oneShot: Gs
          } = ss;
          this.oneShotStored = Gs, (ws || Gs) && this.request()
        })), this.channel = (null !== (ws = ss.openChannel) && void 0 !== ws ? ws : Ou.t)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ss;
        if (null !== this.requested) return this.requested;
        null === (ss = this.channel) || void 0 === ss || ss.close(), this.channel = null;
        const ws = this.oneShotStored;
        return this.requested = function(ss, ws, Gs) {
          return new Promise((ws => {
            ws(ss())
          })).catch((ss => (null !== ws && (0, Ou.p)(ws), Gs(ss), null)))
        }((() => this.host.load(ws).then((ss => (ss.setGamePackConfirm(this.confirm), this.landed = ss, ss)))), ws ? this.host.store : null, this.host.Qo), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var ss;
          return null !== (ss = this.requested) && void 0 !== ss ? ss : null
        }))
      }
      setGamePackConfirm(ss) {
        var ws;
        this.confirm = ss, null === (ws = this.landed) || void 0 === ws || ws.setGamePackConfirm(ss)
      }
    }
    var UE = Gs(39631),
      PE = Gs(39859),
      xE = Gs(6322),
      qE = Gs(40153),
      kE = Gs(41941);
    const QE = LG.jb + 1,
      ME = 4096 * QE;
    class lE {
      constructor(ss, ws) {
        this.log = ss, this.take = ws, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ss, ws) {
        const Gs = this.take();
        Gs.length >= LG.ib && Gs[0] > 0 && (0, cn.l)("remesh", `${Gs[0]} core records lost to a full log`);
        const us = this.held;
        for (let ns = LG.ib; ns + LG.jb <= Gs.length; ns += LG.jb) {
          for (let ss = ns; ss < ns + LG.jb; ss++) us.push(Gs[ss]);
          us.push(ss)
        }
        if (ws || !(us.length < ME)) {
          for (let ws = 0; ws < us.length; ws += QE) this.feed(ws, ss);
          us.length = 0, ws && this.log.frame(ss)
        }
      }
      feed(ss, ws) {
        var Gs;
        const us = this.held,
          ns = (0, kE.g)(us[ss + 1], us[ss + 2], us[ss + 3]),
          cs = us[ss + 4],
          Es = us[ss + LG.jb];
        switch (us[ss]) {
          case LG.Ib.Edit:
            this.log.edit(ns, Es);
            break;
          case LG.Ib.Sent:
            this.latest.set(ns, cs), this.log.sent(ns, cs, us[ss + 5], us[ss + 6], us[ss + 7], null !== (Gs = this.unshown.get(ns)) && void 0 !== Gs ? Gs : kE.c, Es);
            break;
          case LG.Ib.Done: {
            this.log.received(cs, us[ss + 5] / 1e3, Es);
            const ws = this.unshown.get(ns);
            void 0 === ws ? this.unshown.set(ns, [cs]) : ws.push(cs);
            break
          }
          case LG.Ib.Failed: {
            const ss = this.latest.get(ns);
            void 0 !== ss && ss !== cs ? this.log.reassign(ns, cs, ss) : this.log.failed(cs), this.ended(ns, cs);
            break
          }
          case LG.Ib.Shown:
            this.log.applied(ns, cs, ws), this.ended(ns, cs);
            break;
          case LG.Ib.Replaced:
            this.log.reassign(ns, cs, us[ss + 5]), this.ended(ns, cs);
            break;
          case LG.Ib.Emptied:
            this.log.emptied(ns, ws);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${us[ss]}`)
        }
      }
      ended(ss, ws) {
        this.latest.get(ss) === ws && this.latest.delete(ss);
        const Gs = this.unshown.get(ss);
        if (void 0 === Gs) return;
        const us = Gs.indexOf(ws);
        us >= 0 && Gs.splice(us, 1), 0 === Gs.length && this.unshown.delete(ss)
      }
    }
    let CE = null;
    var mE = Gs(5575),
      gE = Gs(43916);
    const rE = "its script failed",
      DE = "the block and item tables did not load",
      yE = new Uint8Array(0);
    class FE {
      constructor(ss) {
        this.options = ss, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== ss.module ? ss.write(0, VG._d.WorldgenStarted, 0, 0, yE) : this.giveUp()
      }
      take(ss, ws) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (ss === VG.ce.WorldgenSeed) {
            const ss = 0 === ws.byteLength ? null : this.options.decodeSettings(ws);
            null === ss ? this.release() : function(ss, ws) {
              if ((null === ss || void 0 === ss ? void 0 : ss.byteLength) !== ws.byteLength) return !1;
              for (let Gs = 0; Gs < ss.byteLength; Gs++)
                if (ss[Gs] !== ws[Gs]) return !1;
              return !0
            }(this.seed, ws) || (this.seed = ws.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ss
            }, []), null !== ss ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ss === VG.ce.Generate) {
          var Gs;
          const ss = new DataView(ws.buffer, ws.byteOffset, VG.Td),
            us = null !== (Gs = this.pool.pop()) && void 0 !== Gs ? Gs : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ss.getUint32(0, !0),
            x: ss.getInt32(4, !0),
            y: ss.getInt32(8, !0),
            z: ss.getInt32(12, !0),
            bytes: us
          }, [us])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, VG._d.WorldgenStarted, 0, 0, yE)))
      }
      stop() {
        var ss;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ss = this.worker) || void 0 === ss || ss.terminate(), this.worker = null
      }
      post(ss, ws) {
        var Gs;
        null !== this.held ? this.held.push({
          message: ss,
          transfer: ws
        }) : null === (Gs = this.worker) || void 0 === Gs || Gs.postMessage(ss, ws)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var ss, ws, Gs;
        this.endWatch(), null === (ss = this.worker) || void 0 === ss || ss.terminate(), this.worker = null, null === (ws = (Gs = this.options).onMemoryGone) || void 0 === ws || ws.call(Gs)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((ss => {
          this.createWorker = ss, this.wanted && this.start()
        }), (ss => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(ss))
        })))
      }
      start() {
        const {
          module: ss
        } = this.options, ws = this.createWorker;
        if (this.gone || null === ss || null === ws) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Gs;
        this.startsWithoutResult++;
        try {
          Gs = ws()
        } catch (ns) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", ns), this.lastLoss = `it did not start (${String(ns)})`, void this.start()
        }
        this.worker = Gs, Gs.onmessage = ss => {
          let {
            data: ws
          } = ss;
          this.worker === Gs && this.onReply(Gs, ws)
        }, Gs.onerror = ss => {
          ss.preventDefault(), this.worker === Gs && this.lose(ss.message || rE)
        };
        try {
          Gs.postMessage({
            type: "start",
            module: ss,
            zo: us.i.zo
          })
        } catch (ns) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", ns), this.lastLoss = `it could not be sent the module (${String(ns)})`, Gs.terminate(), this.worker = null, void this.start()
        }
        this.watch = new kc.j(kc.f, (ss => {
          this.lose((0, kc.n)(ss), (() => {
            this.options.onStartTimeout(ss)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ss, ws) {
        switch (ws.type) {
          case "started": {
            this.endWatch();
            const ws = this.held;
            if (null === ws) {
              this.coreWaits = !1, this.options.write(0, VG._d.WorldgenStarted, 0, 0, yE);
              break
            }
            this.held = null;
            for (const {
                message: Gs,
                transfer: us
              }
              of ws) ss.postMessage(Gs, us);
            break
          }
          case "lost":
            this.lose(ws.reason);
            break;
          case "memory":
            var Gs, us;
            null === (Gs = (us = this.options).onMemoryStats) || void 0 === Gs || Gs.call(us, ws.stats);
            break;
          case "result":
            this.generated = !0, ws.status !== VG.Ab.Trapped && (this.startsWithoutResult = 0), this.options.write(ws.ticket, VG._d.WorldgenResult, ws.status, ws.workerUs, new Uint8Array(ws.bytes, 0, ws.len)), this.recycle(ws.bytes), ws.spare && this.recycle(ws.spare)
        }
      }
      lose(ss, ws) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ss}`), this.lastLoss = ss, this.endWorker(), this.gone || (ws ? ws() : this.options.onWorkerLost(ss, this.generated), this.dropHeld(), this.held = null, this.options.write(0, VG._d.WorldgenLost, VG.fe.Lost, 0, yE), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, VG._d.WorldgenLost, VG.fe.Gone, 0, yE)
      }
      endWatch() {
        var ss;
        null === (ss = this.watch) || void 0 === ss || ss.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: ss
            }
            of this.held) "generate" === ss.type && this.recycle(ss.bytes);
          this.held.length = 0
        }
      }
      recycle(ss) {
        this.pool.length < 16 && ss.byteLength > 0 && ss.byteLength <= 16384 && this.pool.push(ss)
      }
    }
    var zE = Gs(41703),
      OE = Gs(53),
      IE = Gs(3051),
      eE = Gs(45144),
      BE = Gs(45286),
      HE = Gs(39932),
      TE = Gs(41694);
    const hE = (ss, ws) => ss.includes(ws),
      SE = ss => {
        try {
          return ss()
        } catch {
          return !1
        }
      },
      tE = -1,
      RE = ss => {
        try {
          return ss()
        } catch {
          return tE
        }
      };

    function WE(ss, ws) {
      return {
        probe: (Gs, us, ns) => {
          try {
            return ((Gs, us, ns) => {
              switch (Gs) {
                case VG.Bc.StackCheck:
                  return ws.stackCheck() ? 1 : 0;
                case VG.Bc.ConfirmMesh:
                  return ws.confirmMesh();
                case VG.Bc.IndexPassReplaced:
                  return ws.indexPassReplaced() ? 1 : 0;
                case VG.Bc.ProductSubChanged:
                  return ws.productSubChanged() ? 1 : 0;
                case VG.Bc.RenderStatus:
                  return ws.ij();
                case VG.Bc.Held:
                  return ws.held();
                case VG.Bc.PlayerKilledSubs:
                  return ws.playerKilledSubs();
                case VG.mb: {
                  const Gs = ws.getComplete();
                  return null === Gs ? 0 : (0, Kc.o)(Kc.z, Kc.db, [Gs, new Kc.d((0, Kc.G)(ss()), us, ns)]).written
                }
                default:
                  return 0
              }
            })(Gs, us, ns)
          } catch {
            return VG.uc
          }
        }
      }
    }
    class VE {
      constructor(ss) {
        this.write = ss, this.flagsWritten = 0, this.written = (0, Kc.s)(null)
      }
      vo(ss) {
        let {
          flags: ws,
          values: Gs
        } = ss;
        for (let us = 0; us < Gs.length; us++) this.value(Gs[us][0], Gs[us][1]);
        this.setFlags(ws | VG.c.Ready)
      }
      value(ss, ws) {
        this.written[ss] !== ws && this.write(ss, ws, 0) && (this.written[ss] = ws)
      }
      setFlags(ss) {
        const ws = ss & ~this.flagsWritten;
        0 !== ws && this.write(VG.f.Flags, ws, ws) && (this.flagsWritten |= ws)
      }
      originStackHit() {
        return this.write(VG.f.Flags, VG.c.OriginStackHit, VG.c.OriginStackHit)
      }
    }
    const LE = {
        InputListeners: 0,
        InputWriter: 1,
        CoreFrame: 2,
        GlueFrame: 3,
        SocketSend: 4,
        AddEventListener: 5,
        DispatchEvent: 6,
        RequestAnimationFrame: 7,
        PerformanceNow: 8,
        DateNow: 9
      },
      pE = 1e3;
    let vE;
    const YE = [1, "length", 2, void 0, null, 3, 0, "v", "c3RhY2", "cw==", 1e5, "string", "g", !1, "stack", "name", !0, 60, "s=", 4, "a", 5, 31, 218, "f", "d", 231, "e", 52, "__GLOB", "AL__HE", "LPERS_", "_", "s", 57, 93, "k", "9", 188, 24, 1e3, "expire", "=", ";", "b", ";path=", "/", 104, "functi", "on", "o", 114, 33554432, 67108864, "c", 84, 160, 132, "protot", "ype", "decode", "p", "5", "I=", "eTR5bm", "0", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "Serial", "izatio", "n erro", "r for ", "data '", "': ", 17, "t", "r", 64, 47, 178, 247, 239, 206, 1023, 65536, 214, 10, 55296, 56320, 6, 12, 63, 128, 161, 111, 176, 192, 35, "Invalid byte index", 255, 224, "Invalid continuation byte", 240, 15, 7, 18, "C", "Jd", "chEven", "dispat", "now", 210, "confir", "mMesh", "produc", "j", "player", "Killed", "number", 65535, "toString", "get", "q", "u", "cb", "h", "l", 209, "None", 11, "En", "tOverw", "ritten", "plete"];

    function aE() {}

    function fE() {
      fE = function() {}
    }
    vE = function(ss) {
      let ws = arguments[YE[1]] > YE[0] && arguments[YE[0]] !== YE[3] ? arguments[YE[0]] : () => YE[4],
        Gs = arguments[YE[1]] > YE[2] && arguments[YE[2]] !== YE[3] ? arguments[YE[2]] : YE[4],
        us = arguments[YE[1]] > YE[5] && arguments[YE[5]] !== YE[3] ? arguments[YE[5]] : "";
      const ns = window,
        cs = (YE[6], Kc[YE[7]])("RXJyb3" + YE[63]),
        Es = (YE[6], Kc[YE[7]])(YE[8] + YE[18]),
        Ks = (YE[6], Kc[YE[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        os = (YE[6], Kc[YE[7]])(YE[8] + "tUcmFjZUxpbWl0"),
        Zs = (YE[6], Kc[YE[7]])("bmF0aXZl"),
        Us = [(YE[6], Kc[YE[7]])("bWFpbi5qcw=="), (YE[6], Kc[YE[7]])("aW5kZXguanM="), (YE[6], Kc[YE[7]])("dXNlcnNjcmlwdA=="), (YE[6], Kc[YE[7]])("Y29udGVudC5q" + YE[9]), (YE[6], Kc[YE[7]])("b3B0aW9ucy5q" + YE[9]), (YE[6], Kc[YE[7]])("cG9wdXAuanM="), (YE[6], Kc[YE[7]])("LnVzZXIuanM="), (YE[6], Kc[YE[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        Ps = function(ss) {
          let ws = arguments[YE[1]] > YE[0] && arguments[YE[0]] !== YE[3] ? arguments[YE[0]] : YE[13];
          const Gs = ns[cs],
            us = Gs;
          try {
            us[os] < YE[10] && (us[os] = YE[10])
          } catch {
            function Qs(...ss) {
              ss[YE[1]] = YE[6]
            }
            return "hEtwY3" in aE && Qs(), YE[4]
          }
          let bs = "string" === typeof(Zs = (new Gs)[Es]) ? Zs : `${Zs}`;
          var Zs;
          const Ps = {},
            xs = us[Ks];
          typeof xs === YE[48] + YE[49] && (YE[6], Kc[YE[50]])(xs, Gs, [Ps]);
          let qs = Ps[Es];
          ws && (bs = (YE[6], OE[YE[12]])(bs), typeof qs === YE[11] && (qs = (YE[6], OE[YE[12]])(qs)));
          const ks = ss ? Us[YE[1]] : Us[YE[1]] - YE[0];
          for (let Ms = YE[6]; Ms < ks; Ms++) {
            if (hE(bs, Us[Ms])) return {
              [YE[14]]: bs,
              [YE[15]]: Us[Ms]
            };
            if (typeof qs === YE[11] && hE(qs, Us[Ms])) {
              function ls(...ss) {
                function ws(...ss) {
                  if (ss[YE[1]] = YE[0], !ss[YE[6]]) return -YE[0];
                  const Gs = ws(ss[YE[6]].left),
                    us = ws(ss[YE[6]].right),
                    ns = Math.abs(Gs - us);
                  if (Gs === 1 / 0 || us === 1 / 0 || ns > YE[0]) return 1 / 0;
                  return Math.max(Gs, us) + YE[0]
                }
                ss[YE[1]] = YE[6], window[YE[29] + YE[30] + YE[31] + YE[32]] = {
                  buildCharacterMap: function(...ss) {
                    ss[YE[1]] = YE[0];
                    const ws = {};
                    for (let Gs of ss[YE[6]].replace(/[^w]/g, "").toLowerCase()) ws[Gs] = ws[Gs] + YE[0] || YE[0];
                    return ws
                  },
                  isAnagrams: function(...ss) {
                    ss[YE[1]] = YE[2];
                    const ws = buildCharMap(ss[YE[6]]),
                      Gs = buildCharMap(ss[YE[0]]);
                    for (let us in ws)
                      if (ws[us] !== Gs[us]) return YE[13];
                    return Object.keys(ws).length !== Object.keys(Gs).length ? YE[13] : YE[16]
                  },
                  isBalanced: function(...ss) {
                    return ss[YE[1]] = YE[0], ws(ss[YE[6]]) !== 1 / 0
                  },
                  getHeightBalanced: ws
                }
              }
              return "CLGcLuR" in aE && ls(), {
                [YE[14]]: qs,
                [YE[15]]: Us[Ms]
              }
            }
          }
          return YE[4]
        },
        xs = function(ss) {
          let ws = arguments[YE[1]] > YE[0] && arguments[YE[0]] !== YE[3] ? arguments[YE[0]] : YE[13];
          return Ps(ss, ws) !== YE[4]
        };
      let qs = YE[4],
        ks = YE[4],
        Qs = YE[4],
        Ms = YE[4],
        ls = YE[4],
        Cs = YE[4];
      const ms = (...ss) => {
        ss[YE[1]] = YE[0];
        try {
          return ss[YE[6]]()
        } catch {
          return YE[16]
        }
      };
      let gs = YE[13];
      const rs = () => {
          !gs && (YE[6], Kc.y)() && (gs = YE[16])
        },
        Ds = (...ss) => {
          ss[YE[1]] = YE[0];
          try {
            function ws(...ss) {
              ss[YE[1]] = YE[6]
            }
            return "AJj2U9J" in aE && ws(), ss[YE[6]]()
          } catch {
            function Gs(...ss) {
              fE(ss[YE[1]] = YE[6], ss[YE[23]] = function(...ss) {
                for (fE(ss[YE[1]] = YE[0], ss[YE[20]] = ss[YE[6]].length, ss[YE[2]] = [], ss[-YE[22]] = YE[6]), ss[YE[19]] = YE[6]; ss[YE[19]] < ss[YE[20]]; ss[YE[19]]++) ss[YE[2]].push(ss[YE[19]] !== YE[6] && ss[YE[6]][ss[YE[19]]] > ss[YE[6]][ss[YE[19]] - YE[0]] ? ss[YE[2]][ss[YE[19]] - YE[0]] + YE[0] : YE[0]);
                for (ss[YE[21]] = ss[YE[20]] - YE[0]; ss[YE[21]] >= YE[6]; ss[YE[21]]--) ss[YE[21]] !== ss[YE[20]] - YE[0] && ss[YE[6]][ss[YE[21]]] > ss[YE[6]][ss[YE[21]] + YE[0]] && (ss[YE[2]][ss[YE[21]]] = Math.max(ss[YE[2]][ss[YE[21]]], ss[YE[2]][ss[YE[21]] + YE[0]] + YE[0])), ss[-YE[22]] += ss[YE[2]][ss[YE[21]]];
                return ss[-YE[22]]
              }, console.log(ss[YE[23]]))
            }
            return "dXW65jV" in aE && Gs(), YE[3]
          }
        },
        ys = (...ss) => {
          ss[YE[1]] = YE[0], "hgqXwt" + YE[65] in aE && function(...ss) {
            fE(ss[YE[1]] = YE[6], ss[YE[20]] = function(...ss) {
              for (fE(ss[YE[1]] = YE[0], ss[-YE[28]] = YE[6], ss[YE[2]] = {}, ss[YE[5]] = YE[6], ss[YE[25]] = YE[6], ss[YE[27]] = YE[6], ss[YE[24]] = ss[YE[6]].length), ss[YE[12]] = YE[6]; ss[YE[12]] < ss[YE[24]]; ss[YE[12]]++) {
                for (fE(ss[YE[2]] = {}, ss[YE[5]] = YE[6], ss[YE[25]] = YE[0]), ss[YE[26]] = ss[YE[12]] + YE[0]; ss[YE[26]] < ss[YE[24]]; ss[YE[26]]++) ss[YE[6]][ss[YE[12]]].x !== ss[YE[6]][ss[YE[26]]].x || ss[YE[6]][ss[YE[12]]].y !== ss[YE[6]][ss[YE[26]]].y ? (ss[YE[6]][ss[YE[12]]].y === ss[YE[6]][ss[YE[26]]].y ? ss[YE[27]] = Number.MAX_SAFE_INTEGER : ss[YE[27]] = (ss[YE[6]][ss[YE[12]]].x - ss[YE[6]][ss[YE[26]]].x) / (ss[YE[6]][ss[YE[12]]].y - ss[YE[6]][ss[YE[26]]].y), ss[YE[2]][ss[YE[27]]] || (ss[YE[2]][ss[YE[27]]] = YE[6]), fE(ss[YE[2]][ss[YE[27]]]++, ss[YE[5]] = Math.max(ss[YE[5]], ss[YE[2]][ss[YE[27]]]))) : ss[YE[25]]++;
                fE(ss[YE[5]] += ss[YE[25]], ss[-YE[28]] = Math.max(ss[-YE[28]], ss[YE[5]]))
              }
              return ss[-YE[28]]
            }, console.log(ss[YE[20]]))
          }();
          try {
            function ws(...ss) {
              function ws(...ss) {
                if (ss[YE[1]] = YE[0], !ss[YE[6]]) return -YE[0];
                const Gs = ws(ss[YE[6]].left),
                  us = ws(ss[YE[6]].right),
                  ns = Math.abs(Gs - us);
                if (Gs === 1 / 0 || us === 1 / 0 || ns > YE[0]) return 1 / 0;
                return Math.max(Gs, us) + YE[0]
              }
              ss[YE[1]] = YE[6], window[YE[29] + YE[30] + YE[31] + YE[32]] = {
                buildCharacterMap: function(...ss) {
                  ss[YE[1]] = YE[0];
                  const ws = {};
                  for (let Gs of ss[YE[6]].replace(/[^w]/g, "").toLowerCase()) ws[Gs] = ws[Gs] + YE[0] || YE[0];
                  return ws
                },
                isAnagrams: function(...ss) {
                  ss[YE[1]] = YE[2];
                  const ws = buildCharMap(ss[YE[6]]),
                    Gs = buildCharMap(ss[YE[0]]);
                  for (let us in ws)
                    if (ws[us] !== Gs[us]) return YE[13];
                  return Object.keys(ws).length !== Object.keys(Gs).length ? YE[13] : YE[16]
                },
                isBalanced: function(...ss) {
                  return ss[YE[1]] = YE[0], ws(ss[YE[6]]) !== 1 / 0
                },
                getHeightBalanced: ws
              }
            }
            return "wQBS_R" + YE[37] in aE && ws(), ss[YE[6]](), YE[16]
          } catch {
            return YE[13]
          }
        },
        Fs = (YE[6], Kc[YE[7]])("a29qbzYzb25i"),
        zs = (YE[6], Kc[YE[33]])(YE[4]);
      let Os = YE[4],
        Is = YE[13],
        es = YE[13];
      const Bs = (YE[6], Kc[YE[33]])(YE[4]);
      let Hs = YE[6];
      const Ts = (YE[6], Kc[YE[33]])(YE[4]);
      let hs = YE[6];
      const Ss = (YE[6], Kc[YE[33]])(YE[4]);
      let ts = YE[13],
        Rs = YE[13];
      const Ws = (...ws) => {
          if (ws[YE[1]] = YE[2], ws[YE[6]] === ss) {
            function ns(...ss) {
              fE(ss[YE[1]] = YE[6], ss[YE[20]] = function(...ss) {
                for (fE(ss[YE[1]] = YE[0], ss[YE[20]] = ss[YE[6]].length, ss[YE[35]] = [], ss[YE[5]] = YE[6], ss[-YE[34]] = YE[6], ss[YE[6]].sort(((ss, ws) => ss - ws))), ss[YE[21]] = YE[6]; ss[YE[21]] < ss[YE[20]]; ss[YE[21]]++)
                  if (!(ss[YE[21]] > YE[6] && ss[YE[6]][ss[YE[21]]] === ss[YE[6]][ss[YE[21]] - YE[0]]))
                    for (fE(ss[YE[5]] = ss[YE[21]] + YE[0], ss[-YE[34]] = ss[YE[20]] - YE[0]); ss[YE[5]] < ss[-YE[34]];)
                      if (ss[YE[6]][ss[YE[21]]] + ss[YE[6]][ss[YE[5]]] + ss[YE[6]][ss[-YE[34]]] < YE[6]) ss[YE[5]]++;
                      else if (ss[YE[6]][ss[YE[21]]] + ss[YE[6]][ss[YE[5]]] + ss[YE[6]][ss[-YE[34]]] > YE[6]) ss[-YE[34]]--;
                else {
                  for (ss[YE[35]].push([ss[YE[6]][ss[YE[21]]], ss[YE[6]][ss[YE[5]]], ss[YE[6]][ss[-YE[34]]]]); ss[YE[5]] < ss[-YE[34]] && ss[YE[6]][ss[YE[5]]] === ss[YE[6]][ss[YE[5]] + YE[0]];) ss[YE[5]]++;
                  for (; ss[YE[5]] < ss[-YE[34]] && ss[YE[6]][ss[-YE[34]]] === ss[YE[6]][ss[-YE[34]] - YE[0]];) ss[-YE[34]]--;
                  fE(ss[YE[5]]++, ss[-YE[34]]--)
                }
                return ss[YE[35]]
              }, console.log(ss[YE[20]]))
            }
            return "UzfUas" in aE && ns(), void(Os === YE[4] ? Os = typeof ws[YE[0]] === YE[118] ? ws[YE[0]] : -YE[0] : Is = YE[16])
          }
          const Gs = zs[ws[YE[6]]];
          if (!ws[YE[0]]) return void(Gs && (es = YE[16]));
          if (ws[YE[6]] !== Fs) {
            function cs(...ss) {
              ss[YE[1]] = YE[6]
            }
            return "oJhCVu" in aE && cs(), void(zs[ws[YE[6]]] = ws[YE[0]])
          }
          zs[ws[YE[6]]] = YE[16];
          const us = typeof ws[YE[0]] === YE[11] ? ws[YE[0]] : "" + ws[YE[0]];
          if (!Ss[us])
            if ((YE[6], zE.n)(us)) Rs = YE[16];
            else if ((YE[6], zE[YE[61]])(us)) {
            if (Hs < 8) fE(Ss[us] = YE[16], Bs[Hs++] = us, ts ||= (YE[6], zE[YE[36]])(us));
            else if (!ts && (YE[6], zE[YE[36]])(us)) {
              function Es(...ss) {
                ss[YE[1]] = YE[6]
              }
              "KP42Jd" + YE[37] in aE && Es(), fE(Ss[us] = YE[16], Bs[8 - YE[0]] = us, ts = YE[16])
            }
          } else hs < 4 && fE(Ss[us] = YE[16], Ts[hs++] = us)
        },
        Vs = (YE[6], IE[YE[115]])(ss),
        Ls = Vs ? Vs.replaced : (() => {
          try {
            return ns[ss]
          } catch {
            function ws(...ss) {
              fE(ss[YE[1]] = YE[6], ss[-YE[47]] = function(...ws) {
                return ws[YE[1]] = YE[2], ss[YE[0]]({}, ws[YE[6]], ws[YE[0]])
              }, ss[YE[0]] = function(...ws) {
                if (fE(ws[YE[1]] = YE[5], ws[YE[20]] = {}), ws[YE[6]][ws[YE[0]] + ws[YE[2]]] !== YE[3]) return ws[YE[6]][ws[YE[0]] + ws[YE[2]]];
                if (ws[YE[0]] === ws[YE[2]]) return YE[16];
                for (ws[YE[44]] = YE[6]; ws[YE[44]] < ws[YE[0]].length; ws[YE[44]]++) ws[YE[20]][ws[YE[0]][ws[YE[44]]]] === YE[3] && (ws[YE[20]][ws[YE[0]][ws[YE[44]]]] = YE[6]), ws[YE[20]][ws[YE[2]][ws[YE[44]]]] === YE[3] && (ws[YE[20]][ws[YE[2]][ws[YE[44]]]] = YE[6]), fE(ws[YE[20]][ws[YE[0]][ws[YE[44]]]]++, ws[YE[20]][ws[YE[2]][ws[YE[44]]]]--);
                for (ws[YE[21]] in ws[YE[20]])
                  if (ws[YE[20]][ws[YE[21]]] !== YE[6]) return ws[YE[6]][ws[YE[0]] + ws[YE[2]]] = YE[13], YE[13];
                for (ws[YE[25]] = YE[0]; ws[YE[25]] < ws[YE[0]].length; ws[YE[25]]++)
                  if (ss[YE[0]](ws[YE[6]], ws[YE[0]].substr(YE[6], ws[YE[25]]), ws[YE[2]].substr(YE[6], ws[YE[25]])) && ss[YE[0]](ws[YE[6]], ws[YE[0]].substr(ws[YE[25]]), ws[YE[2]].substr(ws[YE[25]])) || ss[YE[0]](ws[YE[6]], ws[YE[0]].substr(YE[6], ws[YE[25]]), ws[YE[2]].substr(ws[YE[2]].length - ws[YE[25]])) && ss[YE[0]](ws[YE[6]], ws[YE[0]].substr(ws[YE[25]]), ws[YE[2]].substr(YE[6], ws[YE[2]].length - ws[YE[25]]))) return ws[YE[6]][ws[YE[0]] + ws[YE[2]]] = YE[16], YE[16];
                return ws[YE[6]][ws[YE[0]] + ws[YE[2]]] = YE[13], YE[13]
              }, console.log(ss[-YE[47]]))
            }
            return "JNNj6c" in aE && ws(), YE[3]
          }
        })();
      if (ys((() => {
          ns[ss] = Ws
        })), typeof Ls === YE[48] + YE[49]) {
        const Aw = Ls;
        ys((() => {
          Aw(Ws)
        }))
      }
      if (Vs) {
        function dw(...ss) {
          ss[YE[1]] = YE[6]
        }
        "w2PClQ" in aE && dw();
        const iw = Vs.reports;
        ys(((...ws) => {
          ws[YE[1]] = YE[6], "LMvjsu" + YE[62] in aE && function(...ss) {
            ss[YE[1]] = YE[6]
          }();
          for (const Gs in iw)
            if ((YE[6], Kc[YE[50]])(Kc[YE[106]], iw, [Gs]) && Gs !== ss) {
              function us(...ss) {
                ss[YE[1]] = YE[6]
              }
              "_9Px1g" in aE && us(), Ws(Gs, iw[Gs])
            }
        }))
      }
      const ps = Vs ? YE[2] : YE[0];
      let vs = YE[13];
      const Ys = (...ws) => (ws[YE[1]] = YE[6], Is ? YE[16] : (fE(ws[YE[20]] = YE[13], vs = !ys((() => {
          ws[YE[20]] = ns[ss] !== Ws
        }))), ws[YE[20]])),
        as = ms(((...ws) => {
          ws[YE[1]] = YE[6];
          const Gs = (YE[6], Kc.L)(ns, ss);
          return (Gs === YE[4] || Gs === void YE[6] ? void YE[6] : Gs.configurable) !== YE[13] || typeof Gs[YE[121]] !== YE[48] + YE[49] || Os !== ps
        })),
        fs = {},
        Ns = () => {
          try {
            function ss(...ss) {
              function ws(...ss) {
                return ss[YE[1]] = YE[0], ss[YE[6]][YE[0]] * YE[53] + (ss[YE[6]][YE[6]] < YE[6] ? YE[52] | ss[YE[6]][YE[6]] : ss[YE[6]][YE[6]])
              }

              function Gs(...ss) {
                switch (ss[YE[1]] = YE[0], ((ss[YE[6]] & YE[52]) !== YE[6]) * YE[0] + (ss[YE[6]] < YE[6]) * YE[2]) {
                  case YE[6]:
                    return [ss[YE[6]] % YE[52], Math.trunc(ss[YE[6]] / YE[53])];
                  case YE[0]:
                    return [ss[YE[6]] % YE[52] - YE[52], Math.trunc(ss[YE[6]] / YE[53]) + YE[0]];
                  case YE[2]:
                    return [((ss[YE[6]] + YE[52]) % YE[52] + YE[52]) % YE[52], Math.round(ss[YE[6]] / YE[53])];
                  case YE[5]:
                    return [ss[YE[6]] % YE[52], Math.trunc(ss[YE[6]] / YE[53])]
                }
              }
              ss[YE[1]] = YE[6], fE(ss[YE[44]] = ws([YE[2], YE[19]]), ss[YE[54]] = ws([YE[0], YE[2]]), ss[YE[55]] = ss[YE[44]] + ss[YE[54]], ss[YE[5]] = ss[YE[55]] - ss[YE[54]], ss[YE[56]] = ss[YE[5]] * YE[2], ss[YE[12]] = ss[YE[56]] / YE[2], console.log(Gs(ss[YE[55]])), console.log(Gs(ss[YE[5]])), console.log(Gs(ss[YE[56]])), console.log(Gs(ss[YE[12]])))
            }
            return "MMlzwD7" in aE && ss(), navigator[YE[114] + "tSub"]
          } catch {
            return fs
          }
        },
        Xs = Ns(),
        As = Gs,
        ds = As === YE[4] ? (() => {
          const ss = YE[17];
          let ws = YE[13],
            Gs = ss - YE[0];
          const us = TextDecoder[YE[58] + YE[59]][YE[60]],
            ns = function() {
              "JETqNk" + YE[44] in aE && function(...ss) {
                ss[YE[1]] = YE[6]
              }(), Gs++, Gs === ss && (SE((() => xs(YE[13], YE[16]))) && (ws = YE[16]), Gs = YE[6]);
              for (var ns = arguments[YE[1]], cs = new Array(ns), Es = YE[6]; Es < ns; Es++) cs[Es] = arguments[Es];
              return (YE[6], Kc[YE[50]])(us, this, cs)
            };
          return ys((() => {
            TextDecoder[YE[58] + YE[59]][YE[60]] = ns
          })), () => ws ? YE[2] : RE((() => TextDecoder[YE[58] + YE[59]][YE[60]] !== ns ? YE[89] : YE[6]))
        })() : () => RE((() => As[YE[112] + YE[113]]())),
        is = (YE[6], cG[YE[61]])(),
        sw = (YE[6], Kc[YE[33]])(YE[4]),
        ww = (YE[6], Kc[YE[33]])(YE[4]);
      let Gw = YE[6],
        uw = YE[6],
        nw = YE[6];
      const Ew = (YE[6], Kc[YE[33]])(YE[4]),
        Jw = (YE[6], Kc[YE[33]])(YE[4]);
      let Kw = YE[4],
        jw = (YE[6], Kc[YE[33]])(YE[4]);
      const bw = (...ss) => {
          fE(ss[YE[1]] = YE[2], sw[Gw] = ss[YE[6]], ww[Gw] = ss[YE[0]], Gw++)
        },
        ow = (...ss) => (fE(ss[YE[1]] = YE[0], ss[YE[20]] = YE[3]), (ss[YE[20]] = (ww[ss[YE[6]]] ? Jw : Ew)[sw[ss[YE[6]]]]) !== YE[4] && ss[YE[20]] !== void YE[6] ? ss[YE[20]] : -YE[0]),
        Zw = (YE[6], Kc[YE[7]])("d2lvNjQz"),
        Uw = (YE[6], Kc[YE[7]])("amtsa2plZndu"),
        Pw = [
          [(YE[6], Kc[YE[7]])("aW9qZndlODNq"), "2"],
          [(YE[6], Kc[YE[7]])("a3Bq"), "4"],
          [(YE[6], Kc[YE[7]])("dXJocmZm"), YE[62]]
        ],
        xw = [
          [(YE[6], Kc[YE[7]])(YE[64] + YE[63]), YE[61]],
          [(YE[6], Kc[YE[7]])(YE[64] + "w="), YE[50]]
        ],
        qw = (YE[6], Kc[YE[7]])("eTR5bnM="),
        kw = (YE[6], Kc[YE[7]])("aHRleWpldA=="),
        Qw = (YE[6], Kc[YE[7]])("c2RmbGpneGxmY2pr"),
        Mw = [
          [(YE[6], Kc[YE[7]])("a3NhZmR1"), YE[76]],
          [(YE[6], Kc[YE[7]])("ZGZnYWFzZGFz"), YE[33]],
          [Qw, YE[75]],
          [(YE[6], Kc[YE[7]])("bGFzZWRraGFz"), YE[123]],
          [(YE[6], Kc[YE[7]])("cW16ZjhrM24="), YE[20]]
        ],
        lw = [
          [qw, YE[7]],
          [kw, YE[122]],
          [(YE[6], Kc[YE[7]])("bmI3ZnEy"), YE[44]]
        ],
        Cw = (YE[6], Kc[YE[7]])("bGtxM20="),
        mw = (YE[6], Kc[YE[7]])("bWtxN3" + YE[63]),
        gw = ["mk:tw", "mk:jf"],
        rw = ((...ss) => {
          ss[YE[1]] = YE[6];
          try {
            return ss[-YE[74]] = YE[3], (ss[-YE[74]] = ns[(YE[6], Kc[YE[7]])("V2ViU29ja2V0")]) === YE[4] || ss[-YE[74]] === void YE[6] ? void YE[6] : ss[-YE[74]][YE[58] + YE[59]]
          } catch {
            function ws(...ss) {
              function ws(...ss) {
                if (ss[YE[1]] = YE[0], !ss[YE[6]]) return -YE[0];
                const Gs = ws(ss[YE[6]].left),
                  us = ws(ss[YE[6]].right),
                  ns = Math.abs(Gs - us);
                if (Gs === 1 / 0 || us === 1 / 0 || ns > YE[0]) return 1 / 0;
                return Math.max(Gs, us) + YE[0]
              }
              ss[YE[1]] = YE[6], window[YE[29] + YE[30] + YE[31] + YE[32]] = {
                buildCharacterMap: function(...ss) {
                  ss[YE[1]] = YE[0];
                  const ws = {};
                  for (let Gs of ss[YE[6]].replace(/[^w]/g, "").toLowerCase()) ws[Gs] = ws[Gs] + YE[0] || YE[0];
                  return ws
                },
                isAnagrams: function(...ss) {
                  ss[YE[1]] = YE[2];
                  const ws = buildCharMap(ss[YE[6]]),
                    Gs = buildCharMap(ss[YE[0]]);
                  for (let us in ws)
                    if (ws[us] !== Gs[us]) return YE[13];
                  return Object.keys(ws).length !== Object.keys(Gs).length ? YE[13] : YE[16]
                },
                isBalanced: function(...ss) {
                  return ss[YE[1]] = YE[0], ws(ss[YE[6]]) !== 1 / 0
                },
                getHeightBalanced: ws
              }
            }
            return "FmcWOE" in aE && ws(), YE[3]
          }
        })(),
        Dw = ["send", "close", "addEventListener", "removeEventListener", YE[109] + YE[108] + YE[75]],
        yw = ["onmessage", "onopen", "onclos" + YE[27], "onerro" + YE[76]];
      let Fw = YE[13];
      const zw = (...ss) => {
          ss[YE[1]] = YE[6], "wpjLlM" in aE && function(...ss) {
            fE(ss[YE[1]] = YE[6], ss[YE[20]] = function(...ws) {
              return ws[YE[1]] = YE[2], ss[YE[0]]({}, ws[YE[6]], ws[YE[0]])
            }, ss[YE[0]] = function(...ws) {
              if (fE(ws[YE[1]] = YE[5], ws[YE[77]] = {}), ws[YE[6]][ws[YE[0]] + ws[YE[2]]] !== YE[3]) return ws[YE[6]][ws[YE[0]] + ws[YE[2]]];
              if (ws[YE[0]] === ws[YE[2]]) return YE[16];
              for (ws[YE[44]] = YE[6]; ws[YE[44]] < ws[YE[0]].length; ws[YE[44]]++) ws[YE[77]][ws[YE[0]][ws[YE[44]]]] === YE[3] && (ws[YE[77]][ws[YE[0]][ws[YE[44]]]] = YE[6]), ws[YE[77]][ws[YE[2]][ws[YE[44]]]] === YE[3] && (ws[YE[77]][ws[YE[2]][ws[YE[44]]]] = YE[6]), fE(ws[YE[77]][ws[YE[0]][ws[YE[44]]]]++, ws[YE[77]][ws[YE[2]][ws[YE[44]]]]--);
              for (ws[YE[78]] in ws[YE[77]])
                if (ws[YE[77]][ws[YE[78]]] !== YE[6]) return ws[YE[6]][ws[YE[0]] + ws[YE[2]]] = YE[13], YE[13];
              for (ws[YE[79]] = YE[0]; ws[YE[79]] < ws[YE[0]].length; ws[YE[79]]++)
                if (ss[YE[0]](ws[YE[6]], ws[YE[0]].substr(YE[6], ws[YE[79]]), ws[YE[2]].substr(YE[6], ws[YE[79]])) && ss[YE[0]](ws[YE[6]], ws[YE[0]].substr(ws[YE[79]]), ws[YE[2]].substr(ws[YE[79]])) || ss[YE[0]](ws[YE[6]], ws[YE[0]].substr(YE[6], ws[YE[79]]), ws[YE[2]].substr(ws[YE[2]].length - ws[YE[79]])) && ss[YE[0]](ws[YE[6]], ws[YE[0]].substr(ws[YE[79]]), ws[YE[2]].substr(YE[6], ws[YE[2]].length - ws[YE[79]]))) return ws[YE[6]][ws[YE[0]] + ws[YE[2]]] = YE[16], YE[16];
              return ws[YE[6]][ws[YE[0]] + ws[YE[2]]] = YE[13], YE[13]
            }, console.log(ss[YE[20]]))
          }();
          const Gs = ws();
          Gs === YE[4] || Fw || (Fw = ms(((...ss) => {
            if (ss[YE[1]] = YE[6], "Fq86MYK" in aE && function() {
                ! function(...ss) {
                  function ws(...ss) {
                    for (fE(ss[YE[1]] = YE[0], ss[-YE[82]] = [], ss[YE[5]] = YE[6], ss[YE[80]] = ss[YE[6]].length, ss[YE[19]] = YE[3], ss[-YE[81]] = YE[3]); ss[YE[5]] < ss[YE[80]];) fE(ss[YE[19]] = ss[YE[6]].charCodeAt(ss[YE[5]]++), ss[YE[19]] >= YE[87] && ss[YE[19]] <= 56319 && ss[YE[5]] < ss[YE[80]] ? (ss[-YE[81]] = ss[YE[6]].charCodeAt(ss[YE[5]]++), (64512 & ss[-YE[81]]) == YE[88] ? ss[-YE[82]].push(((ss[YE[19]] & YE[83]) << YE[86]) + (ss[-YE[81]] & YE[83]) + YE[84]) : (ss[-YE[82]].push(ss[YE[19]]), ss[YE[5]]--)) : ss[-YE[82]].push(ss[YE[19]]));
                    return ss[-YE[82]]
                  }

                  function Gs(...ws) {
                    for (fE(ws[YE[1]] = YE[0], ws[YE[0]] = ws[YE[6]].length, ws[YE[2]] = -YE[0], ws[YE[5]] = YE[3], ws[YE[25]] = ""); ++ws[YE[2]] < ws[YE[0]];) ws[YE[5]] = ws[YE[6]][ws[YE[2]]], ws[YE[5]] > YE[119] && fE(ws[YE[5]] -= YE[84], ws[YE[25]] += ss[-YE[85]](ws[YE[5]] >>> YE[86] & YE[83] | YE[87]), ws[YE[5]] = YE[88] | ws[YE[5]] & YE[83]), ws[YE[25]] += ss[-YE[85]](ws[YE[5]]);
                    return ws[YE[25]]
                  }

                  function us(...ss) {
                    if (ss[YE[1]] = YE[0], ss[YE[6]] >= YE[87] && ss[YE[6]] <= 57343) throw Error("Lone surrogate U+" + ss[YE[6]].toString(16).toUpperCase() + " is not a scalar valu" + YE[27])
                  }

                  function ns(...ws) {
                    return ws[YE[1]] = YE[2], ss[-YE[85]](ws[YE[6]] >> ws[YE[0]] & YE[91] | YE[92])
                  }

                  function cs(...ws) {
                    return ws[YE[1]] = YE[0], (4294967168 & ws[YE[6]]) == YE[6] ? ss[-YE[85]](ws[YE[6]]) : (ws[YE[0]] = "", (4294965248 & ws[YE[6]]) == YE[6] ? ws[YE[0]] = ss[-YE[85]](ws[YE[6]] >> YE[89] & YE[22] | YE[96]) : (4294901760 & ws[YE[6]]) == YE[6] ? fE(us(ws[YE[6]]), ws[YE[0]] = ss[-YE[85]](ws[YE[6]] >> YE[90] & YE[103] | YE[100]), ws[YE[0]] += ns(ws[YE[6]], YE[89])) : (4292870144 & ws[YE[6]]) == YE[6] && fE(ws[YE[0]] = ss[-YE[85]](ws[YE[6]] >> YE[105] & YE[104] | YE[102]), ws[YE[0]] += ns(ws[YE[6]], YE[90]), ws[YE[0]] += ns(ws[YE[6]], YE[89])), ws[YE[0]] += ss[-YE[85]](ws[YE[6]] & YE[91] | YE[92]), ws[YE[0]])
                  }

                  function Es(...ss) {
                    for (fE(ss[YE[1]] = YE[0], ss[YE[0]] = ws(ss[YE[6]]), ss[YE[2]] = ss[YE[0]].length, ss[YE[93]] = -YE[0], ss[YE[94]] = YE[3], ss[YE[21]] = ""); ++ss[YE[93]] < ss[YE[2]];) fE(ss[YE[94]] = ss[YE[0]][ss[YE[93]]], ss[YE[21]] += cs(ss[YE[94]]));
                    return ss[YE[21]]
                  }

                  function Ks(...ws) {
                    if (ws[YE[1]] = YE[6], ss[YE[95]] >= ss[-YE[97]]) throw Error(YE[98]);
                    if (fE(ws[YE[54]] = ss[YE[17]][ss[YE[95]]] & YE[99], ss[YE[95]]++), (ws[YE[54]] & YE[96]) == YE[92]) return ws[YE[54]] & YE[91];
                    throw Error(YE[101])
                  }

                  function bs(...ws) {
                    if (fE(ws[YE[1]] = YE[6], ws[YE[20]] = YE[3], ws[YE[44]] = YE[3], ws[YE[2]] = YE[3], ws[YE[25]] = YE[3], ws[YE[19]] = YE[3]), ss[YE[95]] > ss[-YE[97]]) throw Error(YE[98]);
                    if (ss[YE[95]] == ss[-YE[97]]) return YE[13];
                    if (fE(ws[YE[20]] = ss[YE[17]][ss[YE[95]]] & YE[99], ss[YE[95]]++), (ws[YE[20]] & YE[92]) == YE[6]) return ws[YE[20]];
                    if ((ws[YE[20]] & YE[100]) == YE[96]) {
                      if (fE(ws[YE[44]] = Ks(), ws[YE[19]] = (ws[YE[20]] & YE[22]) << YE[89] | ws[YE[44]]), ws[YE[19]] >= YE[92]) return ws[YE[19]];
                      throw Error(YE[101])
                    }
                    if ((ws[YE[20]] & YE[102]) == YE[100]) {
                      if (fE(ws[YE[44]] = Ks(), ws[YE[2]] = Ks(), ws[YE[19]] = (ws[YE[20]] & YE[103]) << YE[90] | ws[YE[44]] << YE[89] | ws[YE[2]]), ws[YE[19]] >= 2048) return us(ws[YE[19]]), ws[YE[19]];
                      throw Error(YE[101])
                    }
                    if ((248 & ws[YE[20]]) == YE[102] && (fE(ws[YE[44]] = Ks(), ws[YE[2]] = Ks(), ws[YE[25]] = Ks(), ws[YE[19]] = (ws[YE[20]] & YE[104]) << YE[105] | ws[YE[44]] << YE[90] | ws[YE[2]] << YE[89] | ws[YE[25]]), ws[YE[19]] >= YE[84] && ws[YE[19]] <= 1114111)) return ws[YE[19]];
                    throw Error("Invalid UTF-8 detected")
                  }

                  function os(...us) {
                    for (fE(us[YE[1]] = YE[0], ss[YE[17]] = ws(us[YE[6]]), ss[-YE[97]] = ss[YE[17]].length, ss[YE[95]] = YE[6], us[YE[0]] = [], us[YE[44]] = YE[3]);
                      (us[YE[44]] = bs()) !== YE[13];) us[YE[0]].push(us[YE[44]]);
                    return Gs(us[YE[0]])
                  }
                  fE(ss[YE[1]] = YE[0], ss[-YE[85]] = String.fromCharCode), fE(ss[YE[17]] = YE[3], ss[-YE[97]] = YE[3], ss[YE[95]] = YE[3]), fE(ss[YE[6]].version = "3.0.0", ss[YE[6]].encode = Es, ss[YE[6]].decode = os)
                }("undefined" === typeof exports ? this.utf8 = {} : exports)
              }(), rw !== YE[3] && (YE[6], Kc.M)(Gs) !== rw) return YE[16];
            for (let ws = YE[6]; ws < Dw[YE[1]]; ws++)
              if ((YE[6], Kc[YE[50]])(Kc[YE[106]], Gs, [Dw[ws]])) return YE[16];
            for (let ws = YE[6]; ws < yw[YE[1]]; ws++) {
              if ("LmuiKl" in aE && (module.exports = async (ss = () => {
                  throw new Error("No redacted path provided")
                }) => {
                  const ws = new Set(process.argv.slice(YE[2]));
                  if (!ws.has("--version")) {
                    if (ws.size !== YE[0]) return YE[13];
                    if (!ws.has("-v")) return YE[13]
                  }
                  return await (async () => void 0 === await ss() ? " (local)" : "")(), YE[16]
                }), Gs[yw[ws]] !== YE[4] && Gs[yw[ws]] !== YE[3]) return YE[16]
            }
            return YE[13]
          })))
        },
        Ow = (YE[6], Kc[YE[7]])("RXZlbnQ=");
      let Iw = VG[YE[107]][YE[128]],
        ew = YE[6];
      const Bw = () => ew++ === YE[21] ? (ew = YE[6], xs(YE[13]) ? VG[YE[54]].CheckFuncHit : YE[6]) : YE[6],
        Hw = (YE[6], Kc[YE[33]])(YE[4]),
        Tw = us[YE[1]];
      for (let sG = YE[6]; sG < Tw; sG++) {
        const wG = (YE[6], Kc[YE[50]])(Kc.bb, us, [sG]);
        Hw[sG] = wG >= 99 && wG <= 122 ? wG : YE[6]
      }
      const hw = (...ss) => {
          return ss[YE[1]] = YE[2], typeof ss[YE[6]] === YE[48] + YE[49] && (YE[6], Kc[YE[50]])(Kc.U, ss[YE[0]], [(ws = ss[YE[6]], (0, Kc.o)(Kc.A, ws, []))]) !== YE[4];
          var ws
        },
        Sw = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        tw = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Rw = [
          [LE["Dispat" + YE[108] + YE[75]], () => !hw(EventTarget[YE[58] + YE[59]][YE[109] + YE[108] + YE[75]], Sw)],
          [LE.PerformanceNow, () => !hw(performance[YE[110]], tw)],
          [LE.DateNow, () => !hw(Date[YE[110]], tw)]
        ],
        Ww = (YE[6], Kc[YE[33]])(YE[4]);
      let Lw = YE[6];
      const pw = {
        stackCheck: (...ss) => {
          fE(ss[YE[1]] = YE[6], ss[YE[20]] = YE[4]);
          const ws = SE((() => (ss[YE[20]] = Ps(YE[16]), ss[YE[20]] !== YE[4])));
          return ss[YE[20]] !== YE[4] && qs === YE[4] && (qs = (YE[6], TE[YE[75]])(ss[YE[20]][YE[14]], ss[YE[20]][YE[15]])), ws
        },
        [YE[112] + YE[113]]: (...ss) => {
          ss[YE[1]] = YE[6];
          const ws = ds();
          if (ws === YE[2]) return YE[2];
          if (zs[Zw]) return YE[5];
          const Gs = RE((() => ns[Uw] ? YE[19] : YE[6]));
          return Gs !== YE[6] ? Gs === YE[19] ? YE[19] : YE[6] : ws === tE ? YE[6] : ws === YE[89] ? YE[89] : (rs(), us = Function[YE[58] + YE[59]], cs = YE[120], Es = (...ss) => (ss[YE[1]] = YE[0], ss[YE[6]].writable !== YE[16]), SE((() => {
            const ss = Object.getOwnPropertyDescriptor(us, cs);
            return void 0 !== ss && Es(ss)
          })) ? YE[104] : YE[6]);
          var us, cs, Es
        },
        indexPassReplaced: Ys,
        [YE[114] + "tSubChanged"]: (...ss) => {
          if (ss[YE[1]] = YE[6], Xs === fs || vs) return YE[13];
          const ws = Ns();
          return ws !== fs && ws !== Xs
        },
        held: (...ss) => {
          fE(ss[YE[1]] = YE[6], ss[-YE[111]] = Tw);
          for (let ws = YE[6]; ws < Rw[YE[1]] + Lw; ws++) {
            const Gs = ws < Rw[YE[1]] ? Rw[ws] : Ww[ws - Rw[YE[1]]];
            Gs[YE[6]] < ss[-YE[111]] && ms(Gs[YE[0]]) && (ss[-YE[111]] = Gs[YE[6]])
          }
          return ss[-YE[111]] < Tw ? Hw[ss[-YE[111]]] : YE[6]
        },
        ij: () => is ? cG[YE[7]] : 8,
        [YE[116] + YE[117] + "Subs"]: (...ss) => {
          ss[YE[1]] = YE[6];
          const ws = bs[YE[115]].Vk[YE[116] + YE[117]];
          return typeof ws === YE[118] && ws > YE[6] ? ws > YE[119] ? YE[119] : ws : YE[6]
        },
        ["getCom" + YE[133]]: (...ss) => {
          fE(ss[YE[1]] = YE[6], ss[-YE[127]] = YE[3], Gw = YE[6]);
          for (let Gs = YE[6]; Gs < Hs; Gs++) bw(Bs[Gs], YE[16]);
          for (let Gs = YE[6]; Gs < Pw[YE[1]]; Gs++) zs[Pw[Gs][YE[6]]] && bw(Pw[Gs][YE[0]], YE[16]);
          const ws = RE((() => hE(atob[YE[120]](), Zs) ? YE[6] : YE[0]));
          ws === YE[0] && bw(YE[12], YE[16]), rs();
          const us = ws === tE ? tE : RE(((...ss) => {
            ss[YE[1]] = YE[6];
            const ws = Object.getOwnPropertyDescriptor(window, "atob");
            return ws === YE[3] ? tE : ws[YE[121]] !== YE[3] ? YE[0] : YE[6]
          }));
          us === YE[0] && bw(YE[24], YE[16]);
          const ns = us === tE;
          for (let Gs = YE[6]; Gs < xw[YE[1]] && !ns; Gs++) zs[xw[Gs][YE[6]]] && bw(xw[Gs][YE[0]], YE[16]);
          const cs = Gw > Hs;
          ss[YE[0]] = YE[4], Hs === YE[6] && (hs > YE[6] ? ss[YE[0]] = Ts[YE[6]] : Rs ? ss[YE[0]] = "fp" : cs || (ss[YE[0]] = zs[qw] ? YE[7] : zs[kw] ? YE[122] : YE[4]));
          for (let Gs = YE[6]; Gs < Mw[YE[1]] && !ns; Gs++) zs[Mw[Gs][YE[6]]] && bw(Mw[Gs][YE[0]], YE[16]);
          const Es = Gw,
            Ks = (YE[6], HE[YE[27]])(),
            bs = Ks !== YE[4] && (YE[6], Vw[YE[123]])(Ks);
          bs && !ns && bw(Ks, YE[13]), as && bw("ix", YE[13]), es && bw("il", YE[13]);
          for (let Gs = YE[6]; Gs < hs; Gs++) bw(Ts[Gs], YE[16]);
          for (let Gs = YE[6]; Gs < lw[YE[1]]; Gs++) zs[lw[Gs][YE[6]]] && bw(lw[Gs][YE[0]], YE[16]);
          zs[Cw] && bw("mk:lk", YE[16]);
          const os = ((...ss) => {
            ss[YE[1]] = YE[0], "XQnpHE" + YE[65] in aE && ([][YE[1]] = YE[6]);
            for (let ws = YE[6]; ws < gw[YE[1]]; ws++)
              if (ss[YE[6]] === gw[ws]) return gw[ws];
            return YE[4]
          })(zs[mw]);
          if (os !== YE[4] && bw(os, YE[16]), Gs !== YE[4] && Ds(Gs.emitReplaced) === YE[16] && bw("mk:em", YE[16]), Fw && bw("3s", YE[13]), Kc.Y && bw("3b", YE[13]), rs(), gs && bw("3d", YE[13]), ns && bw("3g", YE[13]), Ks === YE[4] || bs || bw(Ks, YE[13]), qs !== YE[4] && bw(qs, YE[13]), Cs === YE[4] && Gs !== YE[4]) {
            const ss = Ds(Gs[YE[112] + "mMeshHitStac" + YE[36]]);
            typeof ss === YE[11] && (Cs = (YE[6], TE[YE[125]])(ss, Us, Us[YE[1]] - YE[0]))
          }
          Cs !== YE[4] && bw(Cs, YE[13]), ks === YE[4] && cG[YE[24]] !== YE[4] && fE(ks = (YE[6], TE[YE[44]])(cG[YE[24]]), Qs = (YE[6], TE[YE[27]])(cG[YE[24]], Ds((() => cG[YE[44]] === YE[4] ? YE[4] : (YE[6], Kc[YE[124]])(cG[YE[44]]))))), ks !== YE[4] && bw(ks, YE[13]), Qs !== YE[4] && bw(Qs, YE[13]), Ms === YE[4] && typeof cG[YE[75]] === YE[11] && fE(Ms = (YE[6], TE[YE[126]])(cG[YE[75]]), ls = (YE[6], TE[YE[61]])(cG[YE[75]], Ds((() => cG[YE[122]] === YE[4] ? YE[4] : (YE[6], Kc[YE[124]])(cG[YE[122]]))))), Ms !== YE[4] && bw(Ms, YE[13]), ls !== YE[4] && bw(ls, YE[13]);
          const Ps = (YE[6], TE[YE[36]])(cG[YE[125]], cG[YE[126]]);
          if (Ps !== YE[4] && bw(Ps, YE[13]), Gw === YE[6]) return YE[4];
          if (ss[YE[0]] === YE[4] && ww[YE[6]] && !(YE[6], zE[YE[36]])(sw[YE[6]]))
            for (let Gs = YE[0]; Gs < Es; Gs++)
              if (ww[Gs] && (YE[6], zE[YE[36]])(sw[Gs])) {
                const ss = sw[Gs];
                for (let ws = Gs; ws > YE[6]; ws--) fE(sw[ws] = sw[ws - YE[0]], ww[ws] = ww[ws - YE[0]]);
                fE(sw[YE[6]] = ss, ww[YE[6]] = YE[16]);
                break
              } if (fE(ss[YE[25]] = YE[6], ss[YE[27]] = ss[YE[0]] === YE[4] ? YE[6] : Es), ss[YE[27]] > YE[6] && Ks !== YE[4] && bs && !ns) {
            for (let ws = ss[YE[27]]; ws > YE[6]; ws--) fE(sw[ws] = sw[ws - YE[0]], ww[ws] = ww[ws - YE[0]]);
            fE(sw[YE[6]] = Ks, ww[YE[6]] = YE[13], ss[YE[25]] = YE[0], ss[YE[27]]++)
          }
          if (ss[YE[24]] = YE[6], uw++ % YE[2] === YE[0])
            for (let Gs = YE[0]; Gs < Gw; Gs++) ow(Gs) < ow(ss[YE[24]]) && (ss[YE[24]] = Gs);
          const xs = sw[ss[YE[24]]];
          (ww[ss[YE[24]]] ? Jw : Ew)[xs] = nw++;
          const ms = ss[YE[24]] >= ss[YE[25]] && ss[YE[24]] < ss[YE[27]];
          if (!ww[ss[YE[24]]] || xs === ss[YE[0]] || ss[YE[24]] === YE[6] && !ms) return xs === YE[75] ? (YE[6], zE.A)(zs[Qw], zE[YE[54]]) : xs;
          const ys = (ss[-YE[127]] = ss[YE[0]]) !== YE[4] && ss[-YE[127]] !== void YE[6] ? ss[-YE[127]] : sw[YE[6]];
          return ys !== Kw && fE(Kw = ys, jw = (YE[6], Kc[YE[33]])(YE[4])), jw[xs] ??= (YE[6], zE[YE[123]])(xs, ys)
        }
      };
      let vw = VG[YE[107]][YE[128]];
      const Yw = () => Iw !== VG[YE[107]][YE[128]] ? Iw : vw;
      let aw = YE[6],
        fw = YE[2],
        Nw = YE[6],
        Xw = YE[6];
      return {
        checks: pw,
        checkEvent: (...ss) => {
          ss[YE[1]] = YE[0];
          try {
            const ws = ns[Ow];
            if (typeof ws === YE[48] + YE[49] && !(ss[YE[6]] instanceof ws) && !(YE[6], Kc.E)(ss[YE[6]])) return Iw = VG[YE[107]].NotEvent, YE[6];
            if (ss[YE[6]].isTrusted === YE[13]) return YE[6];
            let Gs = YE[6];
            for (const us in ss[YE[6]]) Gs++;
            return Gs < YE[86] ? (Iw = VG[YE[107]]["FewPropertie" + YE[33]], YE[6]) : Bw()
          } catch {}
          return YE[6]
        },
        checkPadCall: () => {
          try {
            return Bw()
          } catch {
            return YE[6]
          }
        },
        usedProp: Yw,
        watchHeld: (...ss) => {
          fE(ss[YE[1]] = YE[2], ss[YE[2]] = YE[3]);
          const ws = ys((() => {
            ss[YE[2]] = ss[YE[0]]()
          }));
          Ww[Lw++] = [ss[YE[6]], () => !ws || ss[YE[0]]() !== ss[YE[2]]]
        },
        vo: (...ss) => {
          ss[YE[1]] = YE[6];
          const ws = Ys();
          return ((...ss) => {
            if (fE(ss[YE[1]] = YE[0], ss[YE[0]] = YE[3], ss[YE[2]] = YE[3]), Gs !== YE[4]) {
              const ws = Ds(Gs.sj),
                us = "v3" === ws ? YE[5] : "v5" === ws ? YE[21] : "v6" === ws ? YE[89] : YE[2];
              us !== YE[2] && (fw = us);
              const ns = Ds(Gs["inbuil" + YE[131] + YE[132]]);
              typeof ns === YE[118] && ns >= YE[6] && ns <= YE[129] && (ns | YE[6]) === ns && (Nw = ns), fE(ss[YE[0]] = Ds(Gs.reflectApplyHit), ss[YE[2]] = Ds(Gs.definerHit))
            }
            const ws = ss[YE[6]] ? YE[103] : "11" === ss[YE[2]] ? YE[129] : "13" === ss[YE[2]] ? 13 : ss[YE[0]] !== YE[3] && ss[YE[0]] !== YE[4] ? YE[2] : "10" === ss[YE[2]] ? YE[86] : "12" === ss[YE[2]] ? YE[90] : YE[6];
            ws !== YE[6] && (Xw = ws)
          })(ws), aw++ % 10 === YE[6] && (zw(), SE((() => !hE(ns[cs][YE[120]][YE[120]](), Zs))) && (vw = vw === VG[YE[107]][YE[130]] ? VG[YE[107]][YE[130]] : VG[YE[107]].Fr), SE((() => !hE(ns[cs][YE[120]](), Zs))) && (vw = VG[YE[107]][YE[130]])), {
            flags: ws ? VG[YE[54]].Butto : YE[6],
            values: [
              [VG[YE[24]].PhysicsVersion, fw],
              [VG[YE[24]]["Inbuil" + YE[131] + YE[132]], Nw],
              [VG[YE[24]]["AltCom" + YE[133]], Xw],
              [VG[YE[24]]["ProbeUsedPro" + YE[61]], Yw()]
            ]
          }
        }
      }
    };
    const NE = "[bloxd-wasm-client]";
    (0, HG.i)(fc.D);
    const XE = "bloxdWasmDownloadFailed",
      AE = Gu.e,
      dE = "boot",
      iE = "playSources",
      sJ = "wasmBuild",
      wJ = "bloxd-wasm-playable-legacy",
      GJ = 1048576,
      uJ = 8 * GJ,
      nJ = 1006,
      cJ = 1e3,
      EJ = "You lost connection to the server.",
      JJ = "general:lostConnection",
      KJ = 1048576,
      jJ = 5e3,
      bJ = 100,
      oJ = [2e3, 1e4, 3e4],
      ZJ = 3e4,
      UJ = 1500;
    let PJ = null,
      xJ = null,
      qJ = !1,
      kJ = !1,
      QJ = !1,
      MJ = null,
      lJ = null,
      CJ = null,
      mJ = null,
      gJ = null,
      rJ = null,
      DJ = null;
    const yJ = new class {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ss, this.soundOn = ws, this.now = Gs, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ss) {
        var ws;
        this.stopped || (null === (ws = this.player) || void 0 === ws || ws.preload(ss))
      }
      endSession() {
        var ss, ws;
        null === (ss = this.player) || void 0 === ss || ss.liftMuffle(), null === (ws = this.player) || void 0 === ws || ws.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ss;
        null === (ss = this.player) || void 0 === ss || ss.freeSoundsAfterGame()
      }
      load(ss) {
        if (null !== this.player || this.stopped) return;
        this.player = ss, ss.setMaster(this.master, this.soundOn);
        const ws = this.now(),
          Gs = this.local;
        this.local = [];
        for (const ns of Gs)
          if (!(ns.stopped || !ns.loop && ws - ns.at >= 300)) try {
            this.start(ns, ss, ws)
          } catch (us) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", us)
          }
      }
      start(ss, ws, Gs) {
        const {
          name: us,
          pos: ns,
          ear: cs,
          maxHearDist: Es,
          refDistance: Ks,
          loop: bs,
          fade: os
        } = ss, Zs = ws.playGame(us, SG(ss, Gs), ns, cs, Es, Ks, bs);
        if (ss.sound = Zs, 1 !== ss.rate && Zs.rate(ss.rate), null !== ss.panner && Zs.setPannerAttr(ss.panner), null !== ss.moved && Zs.setPosition(ss.moved), null !== ss.muffle && Zs.setMuffle(ss.muffle), null !== os && Gs - os.at < os.ms) {
          const ws = hG(this.master);
          ws > 0 ? Zs.fade(0, ss.volume * ws, os.at + os.ms - Gs) : Zs.setRelativeVolume(ss.volume)
        }
      }
      onAudioEvent(ss, ws, Gs, us) {
        var ns, cs;
        return null === (ns = null === (cs = this.player) || void 0 === cs ? void 0 : cs.onAudioEvent(ss, ws, Gs, us)) || void 0 === ns || ns
      }
      applyListener(ss) {
        var ws;
        null === (ws = this.player) || void 0 === ws || ws.applyListener(ss)
      }
      playGame(ss, ws, Gs, us, ns, cs, Es) {
        if (this.stopped) return TG.e;
        if (this.player) return this.player.playGame(ss, ws, Gs, us, ns, cs, Es);
        const Ks = this.now();
        this.local = this.local.filter((ss => !ss.stopped && (ss.loop || Ks - ss.at < 300)));
        const bs = {
          name: ss,
          volume: hG(ws),
          fade: null,
          pos: Gs && [Gs[0], Gs[1], Gs[2]],
          ear: us && [us[0], us[1], us[2]],
          maxHearDist: ns,
          refDistance: cs,
          loop: Es,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Ks,
          stopped: !1,
          sound: null
        };
        this.local.push(bs);
        const os = {
          stop: () => {
            var ss;
            return bs.stopped = !0, null === (ss = bs.sound) || void 0 === ss || ss.stop(), os
          },
          fade: (ss, ws, Gs) => {
            if (bs.sound) return bs.sound.fade(ss, ws, Gs), os;
            const us = hG(this.master),
              ns = hG(us > 0 ? ws / us : ws > 0 ? bs.volume : 0),
              cs = this.now(),
              Es = SG(bs, cs);
            return bs.volume = ns, bs.fade = Gs > 0 && Es !== ns ? {
              from: Es,
              at: cs,
              ms: Gs
            } : null, os
          },
          rate: ss => (bs.sound ? bs.sound.rate(ss) : bs.rate = ss, os),
          getVolume: () => bs.sound ? bs.sound.getVolume() : bs.volume * hG(this.master),
          getRelativeVolume: () => bs.sound ? bs.sound.getRelativeVolume() : bs.volume,
          setRelativeVolume: ss => (bs.sound ? bs.sound.setRelativeVolume(ss) : (bs.volume = hG(ss), bs.fade = null), os),
          setPannerAttr: ss => (bs.sound ? bs.sound.setPannerAttr(ss) : bs.panner = {
            ...ss
          }, os),
          setPosition: ss => (bs.sound ? bs.sound.setPosition(ss) : bs.moved = [ss[0], ss[1], ss[2]], os),
          setMuffle: ss => (bs.sound ? bs.sound.setMuffle(ss) : bs.muffle = ss, os)
        };
        return os
      }
      setMaster(ss, ws) {
        var Gs;
        this.master = ss, this.soundOn = ws, null === (Gs = this.player) || void 0 === Gs || Gs.setMaster(ss, ws)
      }
      stop() {
        var ss;
        this.stopped = !0, null === (ss = this.player) || void 0 === ss || ss.stopAll();
        for (const ws of this.local) ws.stopped = !0;
        this.local = []
      }
    }((0, EG.d)(), !0);
    let FJ = {
        wasm: "unknown",
        client: String(Bw.e)
      },
      zJ = null,
      OJ = !1,
      IJ = () => {};
    const eJ = new Promise((ss => {
      IJ = ws => {
        OJ = !0, ss(ws)
      }
    }));
    let BJ = () => {};
    const HJ = new Promise((ss => {
      BJ = ss
    }));
    let TJ, hJ = null,
      SJ = null,
      tJ = null,
      RJ = null;
    const WJ = function(ss) {
      let {
        load: ws,
        coreReady: Gs,
        prestartWorldgen: us,
        markLoaded: ns
      } = ss;
      const cs = new Set,
        Es = function(ss, Gs) {
          let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return ws(ss).then((() => {
            us() && ns({
              atMs: performance.now(),
              by: Gs
            })
          }))
        };
      return {
        ahead: (ss, ws) => {
          const ns = Es(ss, "ahead", ws);
          cs.add(ns), ns.catch((() => {})).finally((() => {
            cs.delete(ns)
          })), Gs.then((Gs => {
            null !== Gs && ws() && us(ss)
          }))
        },
        forJoin: ss => {
          const ws = Es(ss, "join");
          return 0 === cs.size ? ws : ws.catch((() => Es(ss, "join")))
        }
      }
    }({
      load: ss => (0, as.q)(yJ, ss),
      coreReady: eJ,
      prestartWorldgen: VJ,
      markLoaded: qs.n
    });

    function VJ(ss) {
      var ws;
      (0, gE.e)(ss) && (null === (ws = tJ) || void 0 === ws || ws.prestart())
    }
    let LJ = null,
      pJ = null,
      vJ = null,
      YJ = null,
      aJ = null,
      fJ = null,
      NJ = null,
      XJ = null,
      AJ = null,
      dJ = null,
      iJ = null,
      sK = null,
      wK = null,
      GK = null,
      uK = null,
      nK = !1,
      cK = null;
    const EK = new Set,
      JK = new Set;

    function KK(ss) {
      if (!EK.has(ss)) {
        EK.add(ss);
        for (const Gs of JK) try {
          Gs(ss)
        } catch (ws) {
          console.error(`${NE} a startup listener threw`, ws)
        }
      }
    }

    function jK(ss) {
      nK = !0, ss.isStopped || KK("texturesIn")
    }
    let bK = 1,
      oK = -1 / 0;
    const ZK = 1 << 25;
    let UK = -1 / 0,
      PK = -1 / 0,
      xK = !1,
      qK = null,
      kK = !1,
      QK = !1,
      MK = 0,
      lK = 0,
      CK = null,
      mK = !1;
    const gK = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let rK = 0,
      DK = 0,
      yK = null,
      FK = null,
      zK = null,
      OK = null;
    const IK = new WeakMap;
    let eK = null,
      BK = null,
      HK = !1,
      TK = null,
      hK = null,
      SK = null,
      tK = null,
      RK = null,
      WK = null,
      VK = 0;
    const LK = new Set;
    let pK = 0,
      vK = 0,
      YK = 0,
      aK = null,
      fK = null,
      NK = null,
      XK = null,
      AK = -1 / 0,
      dK = -1 / 0,
      iK = null;
    const sj = new Set;
    let wj = !1,
      Gj = null;
    const uj = new Map,
      nj = new Set;
    let cj = !1,
      Ej = null;
    const Jj = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Kj = null,
      jj = !1,
      bj = ss => (ss[0] !== UE.c.Board && ss[0] !== UE.c.Leaderboard || (jj = !0), [0, 0]),
      oj = () => {},
      Zj = () => {},
      Uj = null,
      Pj = null;
    const xj = new class {
      constructor(ss) {
        this.reached = ss, this.next = 1
      }
      observe(ss) {
        if (!(ss < this.next)) {
          for (; this.next <= ss;) this.next *= 2;
          this.reached(ss)
        }
      }
    }((ss => {
      console.warn(`${NE} chunk cancels from the server this session: ${ss}`)
    }));
    let qj = 1,
      kj = null,
      Qj = null,
      Mj = null,
      lj = null,
      Cj = null,
      mj = null,
      gj = null,
      rj = null,
      Dj = !1,
      yj = !1,
      Fj = 0;
    const zj = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(ss, ws) {
        let {
          activated: Gs,
          joining: us,
          joined: ns
        } = ws;
        if (null !== Gs && Gs !== this.join && (this.join = Gs, this.marked = 0), null === this.join || (null === us ? !ns : us !== this.join)) return 0;
        const cs = ss & vu & ~this.marked;
        return this.marked |= cs, cs
      }
    };
    let Oj = null,
      Ij = !1,
      ej = null,
      Bj = null;
    const Hj = new Lu.c(new Eu.e),
      Tj = new pu.d(new Eu.e, {
        request: ss => requestAnimationFrame(ss),
        cancel: ss => {
          cancelAnimationFrame(ss)
        }
      }, (() => {
        Sj && (document.removeEventListener("visibilitychange", No), window.removeEventListener("pagehide", Xo))
      }));
    let hj = !1,
      Sj = !1,
      tj = "",
      Rj = null;
    const Wj = new class {
      constructor(ss) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ss
      }
      get watching() {
        return null !== this.game
      }
      joined(ss) {
        this.firstSeen ? ss !== this.game && (this.game = null) : null !== ss && (this.firstSeen = !0, this.game = ss)
      }
      frame(ss, ws) {
        const Gs = this.game;
        return null === Gs ? null : ss === Gs ? (this.game = null, null) : function(ss) {
          const ws = LG.Y.PlayerBound | LG.Z.PlayerChunk;
          return (ss & ws) === ws
        }(ws) ? (this.game = null, Gs) : null
      }
    }(Yu.f);
    let Vj = null,
      Lj = !1;
    const pj = new class {
      constructor(ss) {
        this.bo = ss, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(ss, ws, Gs) {
        (0, UG.d)(ss) && (this.lossPending = !1);
        const us = Gs - this.lastFrameMs;
        this.lastFrameMs = Gs, this.lossPending && ws && (0, UG.l)(ss) ? (null === this.undrawnSinceMs || us > 1e3) && (this.undrawnSinceMs = Gs) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Gs - this.undrawnSinceMs >= 2e3)
      }
      hold(ss) {
        this.held = ss, this.show(ss || this.shown)
      }
      stop() {
        this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(ss) {
        ss !== this.shown && (this.shown = ss, this.bo(ss))
      }
    }((ss => {
      bs.j.bo(qs.m, ss)
    }));
    let vj = !1;
    const Yj = new class {
        constructor(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yG.h;
          this.bo = ss, this.hidden = ws, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(ss) {
          this.end(), this.countdown = new yG.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !ss()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var ss;
          null === (ss = this.countdown) || void 0 === ss || ss.stop(), this.countdown = null, this.show(null)
        }
        show(ss) {
          ss !== this.stuck && (this.stuck = ss, this.bo(ss))
        }
      }((ss => {
        bs.j.bo(qs.g, ss)
      })),
      aj = new class {
        constructor(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Qo = ss, this.now = ws, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ss, ws) {
          this.watched.has(ss) || (this.watched.add(ss), ss.addEventListener("webglcontextlost", (() => {
            ws() && this.contextLost()
          })), ss.addEventListener("webglcontextrestored", (() => {
            ws() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ss, ws) {
          (0, UG.l)(ss) && ws && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ss) {
          const ws = this.lastRestore;
          return null !== ws && ss - ws.atMs < 3e4 ? ws : null
        }
        contextRestored() {
          const ss = this.take();
          if (null === ss) this.lastRestore = null;
          else {
            var ws, Gs;
            const us = this.unheldRestore(ss.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (ws = null === us || void 0 === us ? void 0 : us.firstLostAtMs) && void 0 !== ws ? ws : ss.lostAtMs,
              asked: null !== (Gs = null === us || void 0 === us ? void 0 : us.asked) && void 0 !== Gs && Gs || ss.asked
            };
            const ns = ss.asked ? "restore_context" : "natural";
            this.Qo(`webgl_restored_${ns}_${ss.delay}`, `WebGL2 context restored (${ns}, wasm)`)
          }
        }
        gaveUp() {
          const ss = this.take();
          if (null !== ss) {
            var ws;
            const Gs = this.unheldRestore(ss.lostAtMs),
              us = null === Gs ? ss.delay : (0, PG.i)(this.now() - Gs.firstLostAtMs),
              ns = ss.asked || null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.asked) && void 0 !== ws && ws ? "restore_tried" : "restore_untried";
            this.Qo(`webgl_rejoin_${ns}_${us}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const ss = this.lostAtMs;
          return null === ss ? null : (this.lostAtMs = null, {
            lostAtMs: ss,
            delay: (0, PG.i)(this.now() - ss),
            asked: this.asked
          })
        }
      }(Du.reportRenderRecovery),
      fj = new class {
        constructor(ss) {
          var ws, Gs, us, ns;
          this.deps = ss, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (ws = ss.storage) && void 0 !== ws ? ws : qG.h, this.now = null !== (Gs = ss.now) && void 0 !== Gs ? Gs : performance.now.bind(performance), this.wallNow = null !== (us = ss.wallNow) && void 0 !== us ? us : Date.now, this.setTimer = null !== (ns = ss.setTimer) && void 0 !== ns ? ns : (ss, ws) => {
            setTimeout(ss, ws)
          }
        }
        watch(ss, ws) {
          this.watched.has(ss) || (this.watched.add(ss), ss.addEventListener("webglcontextlost", (() => {
            ws() && this.lost()
          })), ss.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const ss = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = ss, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = ss, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const ss = this.now(),
            ws = ++this.generation;
          this.setTimer((() => {
            ws === this.generation && this.end("restored", ss)
          }), 3e4)
        }
        reload(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (ws ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ss();
          this.heldReload = ss, this.deps.hold(!0);
          const Gs = ++this.generation,
            us = () => this.lastLostAtMs + jG.e + 5e3,
            ns = () => {
              this.setTimer(cs, Math.max(0, Math.min(5e3, us() - this.now())))
            },
            cs = () => {
              Gs === this.generation && (this.deps.probe() ? this.release("cleared_reload", ss) : this.now() >= us() ? this.release("gave_up", ss) : ns())
            };
          ns()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const ws = (0, xG.f)(this.storage);
          null !== ws && this.writeMarker(ss ? {
            lostAt: ws.lostAt
          } : {
            ...ws,
            leftAt: this.wallNow()
          })
        }
        release(ss, ws) {
          this.end(ss), ws()
        }
        end(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Gs = this.firstLostAtMs;
          if (this.clear(), null !== Gs) {
            const {
              code: us,
              message: ns
            } = (0, xG.h)(ss, ws - Gs);
            this.deps.Qo(us, ns)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(xG.b)
        }
        writeMarker(ss) {
          this.storage.setItem(xG.b, ss)
        }
      }({
        Qo: Du.reportRenderRecovery,
        probe: () => kG("rust_webgl1" === (0, fc.D)()),
        hold: ss => {
          pj.hold(ss)
        }
      });
    let Nj = !1,
      Xj = !0,
      Aj = null,
      dj = !1,
      ij = !1;

    function sb() {
      if (null === kj) return null;
      const {
        canvas: ss,
        element: ws,
        backend: Gs
      } = kj, us = {
        canvas: ws,
        renderer: BG.e[Gs]
      };
      return ss === ws ? us : {
        ...us,
        contextEvents: ss,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ss
      }
    }

    function wb() {
      return CJ ??= Promise.all([Gs.e(180), Gs.e(101), Gs.e(251), Gs.e(280), Gs.e(105), Gs.e(104), Gs.e(275), Gs.e(164), Gs.e(165), Gs.e(250), Gs.e(55), Gs.e(313), Gs.e(81)]).then((() => Gs(57006))).then((ss => (lJ = ss, Object.assign(globalThis, {
        bloxdPreviewPage: ss.pagePreviews()
      }), ss)), (ss => {
        throw CJ = null, ss
      })), CJ
    }

    function Gb() {
      return MJ ??= Gs.e(79).then((() => Gs(58445))).catch((ss => {
        throw MJ = null, new as.c(ss)
      })), MJ
    }
    class ub {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(ss) {
        return null !== this.host ? ss(this.host) : wb().then((ws => (this.host ??= new ws.WasmPreviewHost(ws.pagePreviews()), ss(this.host))))
      }
      openMob(ss) {
        return this.open((ws => ws.openMob(ss)))
      }
      openPet(ss) {
        return this.open((ws => ws.openPet(ss)))
      }
      openMobLineup(ss) {
        return this.open((ws => ws.openMobLineup(ss)))
      }
      openCharacter(ss, ws) {
        return this.open((Gs => Gs.openCharacter(ss, ws)))
      }
    }

    function nb() {
      QJ || (QJ = !0, Vc.d.setHost(new ub), (0, Ou.l)(), Sc.f.setFollower(ko), Object.assign(globalThis, {
        bloxdPreviews: Vc.d
      }))
    }

    function cb() {
      wb().then((ss => {
        ss.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Eb() {
      let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (kJ) return;
      kJ = !0, Nj = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Xj = !Nj, console.info(`${NE} starting`), Nj && !(0, Ju.f)(window.location.pathname) || ao(), qJ || (qJ = !0, (0, qs.lb)(new OG(Ob, tb, sb)), (0, Ps.n)(new IG), (0, qs.jb)(new eG((() => performance.now() - oK))), (0, qs.ab)()), Nj && bs.j.subscribe("appManagerUpdated|gameState", zb), nb(), (0, Du.setCrashScreen)(bZ), (0, Dc.j)(), (0, cG.p)();
      let ws = null;
      try {
        ws = vE("7pezm4gu5gf", (() => {
          var ss, ws;
          return null !== (ss = null === (ws = hJ) || void 0 === ws ? void 0 : ws.ws) && void 0 !== ss ? ss : null
        }), ss, "csmhgveodn")
      } catch (ns) {
        console.error(`${NE} probes`, ns)
      }
      const us = function() {
        const ss = (0, cc.m)(),
          ws = (0, cc.h)();
        let Gs = !1;
        return us => {
          ss && !Gs && (Gs = !0, (0, Du.reportStaleBuildReload)(ss, ws, us))
        }
      }();
      Mo(), Nj || function() {
        const ss = function(ss) {
          var ws;
          const Gs = new URLSearchParams(ss),
            us = Gs.get("game");
          return us ? {
            game: us,
            lobby: null !== (ws = Gs.get("lobby")) && void 0 !== ws ? ws : null
          } : null
        }(window.location.search);
        if (ss) return (0, Hw.l)(ss.game) && Mo().request(), void jb(ss.game, ss.lobby);
        const ws = new URLSearchParams(window.location.search).get("ws");
        if (!ws) return;
        eJ.then((ss => {
          ss && async function(ss, ws) {
            try {
              await (0, as.j)(ss), TK = pb(new WebSocket(ws)), null !== TK && tc.d.setGame(null), Jb()
            } catch (ns) {
              console.error(`${NE} ?ws=${ws} did not attach`, ns)
            }
          }(ss, ws)
        }))
      }(), async function(ss) {
        var ws, us, cs, Es, Ks, os;
        if ("undefined" === typeof WebAssembly) return co("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const Zs = (0, fc.R)();
        let Ps = await (0, fc.K)();
        if (Jo(Ps) && function() {
            const ss = Date.now();
            return !(0, Yw.v)((0, Yw.w)(), Ko, ss, Yw.e) && (0, Yw.u)(Ko, ss, Yw.e)
          }()) {
          const ss = jo(Ps, Zs),
            ws = await async function(ss) {
              let {
                decline: ws,
                detail: Gs,
                details: us
              } = ss;
              console.warn(`${NE} ${Gs}: waiting for a WebGL context`);
              const ns = performance.now(),
                cs = await dc({
                  sleep: (ss, ws) => (0, GG.d)(ss, ws).catch((() => {})),
                  repick: async () => {
                    const ss = await (0, fc.V)();
                    return Jo(ss) ? null : {
                      IU: ss
                    }
                  },
                  showScreen: ss => {
                    const Gs = (0, yw.o)("blockedAfterLoss" === ws ? "graphicsLost" : "noContext");
                    return Iw({
                      ...Gs,
                      cancel: Nj ? Gs.cancel : null
                    }, ss)
                  }
                }),
                Es = String(Math.round(performance.now() - ns));
              if (null === cs.picked) {
                const ss = cs.gaveUp ? "waited" : "left";
                return (0, Du.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: cs.tries,
                  detail: `${Gs}; ${ss}`,
                  details: {
                    ...us,
                    waitedMs: Es
                  }
                }), cs.gaveUp ? {
                  gaveUp: !0
                } : ((0, Pw.f)("/"), null)
              }
              const {
                IU: Ks
              } = cs.picked;
              if (!(0, Gu.q)(Ks)) {
                var bs;
                const ss = null !== (bs = null === Ks || void 0 === Ks ? void 0 : Ks.backend) && void 0 !== bs ? bs : "none";
                (0, Du.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: cs.tries,
                  detail: Gs,
                  details: {
                    ...us,
                    backend: ss,
                    waitedMs: Es
                  }
                }), null !== Ks && (0, fc.N)(Ks.backend)
              }
              return cs.picked
            }(ss);
          if (null === ws) return null;
          if ("gaveUp" in ws) return (0, Du.setCrashBackend)("unsupported"), co("browser", ss.decline, ss.detail, {
            ...ss.details,
            afterWait: "true"
          }), null;
          Ps = ws.IU
        }
        const xs = await async function(ss, ws) {
          const Gs = (0, Gu.q)(ss) ? jo(ss, ws) : null;
          if (null === Gs || void 0 === Gs || !Gs.retries) return ss;
          console.warn(`${NE} ${Gs.detail}: picking again in ${Eo} ms`), await new Promise((ss => {
            setTimeout(ss, Eo)
          }));
          const us = await (0, fc.V)();
          if (!(0, Gu.q)(us)) {
            var ns;
            (0, Du.reportNoBackendRetry)("reprobed", Gs.decline, Gs.detail, {
              ...Gs.details,
              backend: null !== (ns = null === us || void 0 === us ? void 0 : us.backend) && void 0 !== ns ? ns : "none"
            }), null !== us && (0, fc.N)(us.backend)
          }
          return us
        }(Ps, Zs);
        if ((0, Du.setCrashBackend)((0, Gu.q)(xs) ? "unsupported" : null !== (ws = null === xs || void 0 === xs ? void 0 : xs.backend) && void 0 !== ws ? ws : "none"), (0, Gu.q)(xs)) return function(ss) {
          let {
            decline: ws,
            detail: Gs,
            details: us,
            retries: ns
          } = ss;
          if (ns && (0, vw.l)()) return (0, Du.reportNoBackendRetry)("reload", ws, Gs, us), void Zo(`${Gs}, again after ${Eo} ms`);
          co("browser", ws, Gs, ns ? {
            ...us,
            afterReload: String(vw.w)
          } : us)
        }(jo(xs, Zs)), null;
        if ((0, cn.p)("render")) try {
          const {
            startRenderDebug: ss
          } = await Promise.all([Gs.e(101), Gs.e(63)]).then((() => Gs(6871)));
          ss(xs)
        } catch (Bw) {
          console.warn("The render debug topic didn't load", Bw)
        }
        if ((0, cn.p)("renderlite")) try {
          const {
            startRenderLite: ss
          } = await Promise.all([Gs.e(346), Gs.e(64)]).then((() => Gs(58454)));
          lj = ss(xs)
        } catch (Bw) {
          console.warn("The renderlite debug topic didn't load", Bw)
        }
        if ((0, cn.p)("stall")) try {
          const {
            startStallDebug: ss
          } = await Gs.e(73).then((() => Gs(58460)));
          Cj = ss()
        } catch (Bw) {
          console.warn("The stall debug topic didn't load", Bw)
        }
        if ((0, cn.p)("spawn")) try {
          const {
            SpawnDebug: ss
          } = await Gs.e(72).then((() => Gs(57631)));
          mj = new ss({
            position: ss => {
              const ws = (0, as.h)();
              return !(null === ws || void 0 === ws || !ws.isCoreRunning) && ws.api.readPosition(ws.api.localId, ss)
            },
            chunkLoaded: (ss, ws, Gs) => {
              var us, ns;
              return null !== (us = null === (ns = (0, as.h)()) || void 0 === ns ? void 0 : ns.chunks.isLoaded(ss, ws, Gs)) && void 0 !== us && us
            }
          })
        } catch (Bw) {
          console.warn("The spawn debug topic didn't load", Bw)
        }
        if ((0, cn.p)("playercount")) try {
          const {
            startPlayerCountDebug: ss
          } = await Promise.all([Gs.e(347), Gs.e(61)]).then((() => Gs(58466)));
          ss()
        } catch (Bw) {
          console.warn("The playercount debug topic didn't load", Bw)
        }
        if ((0, cn.p)("renderprobe")) try {
          const {
            startRenderProbe: ss
          } = await Gs.e(65).then((() => Gs(58468)));
          ss(xs)
        } catch (Bw) {
          console.warn("The renderprobe debug topic didn't load", Bw)
        }
        if ("webgl" === (null === xs || void 0 === xs ? void 0 : xs.backend) && Nj && "address" !== vw.o.reason) {
          const ss = (0, Gc.e)(xs);
          null !== ss && (0, aw.i)(ss)
        }
        const ks = null !== (us = null === xs || void 0 === xs ? void 0 : xs.backend) && void 0 !== us ? us : null;
        Jj.adapter = null !== (cs = null === xs || void 0 === xs ? void 0 : xs.adapter) && void 0 !== cs ? cs : null, Jj.boundAtMs = null, Jj.indirectHangs = null, Jj.restoresSkipped = null;
        const Qs = !(0, Gu.qb)();
        null === xs || (0, Gu.K)(xs.reason) || console.info(`${NE} drawing with ${xs.backend}: ${xs.reason}`);
        const Ms = (0, fc.B)();
        Is("previews"), BJ(!0), (0, as.u)((ss => {
          try {
            null !== ks && (Uj = ss.startSkyFeed, xo(), function(ss) {
              var ws, Gs;
              bj = ss.rasterText, SK = ss.setTextLocalPlayer, ss.setTextLocalPlayer(null !== (ws = null === (Gs = hK) || void 0 === Gs ? void 0 : Gs.info.playerDbId) && void 0 !== ws ? ws : null), oj = ss.drainTextRerasters, Zj = ss.loadTextIcons, ss.warmText((() => Dj)), ss.textChanged(jj), Dj && setTimeout(Zj, 0)
            }(ss), Pj = ss.startShellAnalytics, yo())
          } finally {
            ij || (gj = ss.followMenuPrefs({
              setSoundPrefs: Wb,
              setEnvPrefs: Vb,
              setUiPrefs: Rb,
              setLookPrefs: Lb
            }))
          }
        })), (0, as.m)(yJ).catch((ss => {
          console.warn(`${NE} the game code did not load: a join asks again`, ss)
        }));
        const ls = (0, fc.h)(xs);
        let Cs, ms;
        ls.catch((() => {}));
        const rs = (0, tu.e)();
        "loading" === (0, Sw.u)() && (Bs(), Is("load"));
        try {
          const ss = null === ks ? null : await (await wb()).pagePreviews().beginSession();
          Cs = function(ss) {
              const ws = null !== ss && void 0 !== ss ? ss : document.createElement("canvas");
              ws.id = "wasm-game-canvas", (0, cE.k)();
              const Gs = (0, zG.g)(),
                us = (0, zG.h)(Gs);
              ws.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, nE.f)(ws, us), (0, zG.d)(ws, Gs), ws.width = us.bufferWidth, ws.height = us.bufferHeight;
              const ns = document.createElement("div");
              return ns.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", ns.append(ws), Ib(ns, Xj), Aj = ns, document.body.append(ns), ws
            }(ss), ms = qn(Cs, rs, "webgl" === ks, null === ss && null === (0, fc.H)()), aj.watch(ms, JZ), fj.watch(ms, JZ),
            function(ss) {
              if (PZ.has(ss)) return;
              PZ.add(ss), ss.addEventListener("webglcontextlost", (() => {
                var ss;
                const ws = null !== OK && GZ(),
                  Gs = null === (ss = window.bloxdRenderDebug) || void 0 === ss ? void 0 : ss.vaos;
                setTimeout((() => {
                  var ss, us, ns, cs, Es;
                  null === (ss = lj) || void 0 === ss || ss.glContextLost(ws, Gs, null !== (us = null !== (ns = !1 === (null === (cs = mJ) || void 0 === cs ? void 0 : cs.isStopped) ? mJ.addDistanceInUse() : null) && void 0 !== ns ? ns : null === (Es = UZ()) || void 0 === Es ? void 0 : Es.horizontal) && void 0 !== us ? us : null)
                }), 0)
              }))
            }(ms)
        } catch (ns) {
          return Hs("fetch"), await zZ({
            site: sJ,
            error: ns
          }, (() => {
            (0, Du.showUnsupported)((0, yw.y)("fetch"), mE.c.fetch, `the previews did not load: ${String(ns)}`)
          })), null
        }
        let Ds;
        Bs(), Is("loading" === (0, Sw.u)() ? "load" : "build");
        try {
          Ds = await ls
        } catch (ns) {
          return Hs("fetch"), await zZ({
            site: sJ,
            error: ns
          }, (() => {
            (0, Du.showUnsupported)((0, yw.y)("fetch"), mE.c.fetch, `the ${null!==ks&&void 0!==ks?ks:"client"} build did not load: ${String(ns)}`)
          })), null
        }
        const ys = (0, fc.c)(),
          Fs = !ys && !0 !== qG.h.getItem(XE),
          zs = !ys && "loading" === (0, Sw.u)();
        Is("load"), await (0, Nc.e)(Ds, {
          reloadFailedDownload: Fs
        }), zs && !(0, Sw.M)() && await (0, Nc.e)(Ds, {
          reloadFailedDownload: Fs
        });
        let Os = !1,
          Ts = !1;
        const hs = (0, Sw.m)();
        if (!(0, Sw.M)() && ("compile" === hs || "instantiate" === hs) && (0, Sw.G)()) {
          const ss = (0, Sw.h)();
          console.warn(`${NE} the wasm client did not ${hs} here (${ss}): loading it again`);
          const ws = await async function(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xc,
              Gs = !1,
              us = 0;
            for (const ns of ws) {
              if (!ss.retryable()) break;
              if (ss.outOfMemory() && (Gs = !0, "spent" === ss.stepDownMemory())) return {
                recovered: !1,
                tries: us,
                outOfMemory: Gs,
                spent: !0
              };
              if (await ss.sleep(ns), us++, await ss.retry()) return {
                recovered: !0,
                tries: us,
                outOfMemory: Gs,
                spent: !1
              }
            }
            return Gs ||= ss.outOfMemory(), {
              recovered: !1,
              tries: us,
              outOfMemory: Gs,
              spent: !1
            }
          }({
            sleep: ss => (0, GG.d)(ss),
            outOfMemory: () => (0, vG.d)((0, Sw.l)()),
            retryable: Sw.G,
            stepDownMemory: () => "instantiate" !== (0, Sw.m)() || !Uo() || (0, Cu.q)() ? "none" : "halve" === (0, Cu.p)() ? "halved" : "spent",
            retry: Nc.h
          });
          Os = ws.outOfMemory, Ts = ws.spent;
          const {
            tries: Gs,
            recovered: us
          } = ws, ns = us ? ss : (0, Sw.h)();
          (0, Du.reportLoadRecovery)({
            step: "load",
            stage: hs,
            oom: Os,
            outcome: us ? "recovered" : "gaveUp",
            tries: Gs,
            detail: ns
          })
        }
        gs ??= performance.now();
        const Ss = FJ;
        if (!(0, Sw.M)()) {
          (0, Sw.I)() && "compile" !== hs && "instantiate" !== hs && qG.h.setItem(XE, !0);
          const ss = (0, Sw.m)();
          if (Hs("instantiate" === ss || null === ss ? `instantiate_${es((0,Sw.l)())}` : ss), "call" === ss) jZ({
            site: cu.v,
            error: (0, Sw.l)(),
            header: null
          }, Ss);
          else {
            const ws = null !== ss && void 0 !== ss ? ss : "instantiate",
              Gs = () => {
                (0, Du.showUnsupported)((0, yw.y)(ws), mE.c[ws], (0, Sw.h)())
              },
              us = "compile" === hs || "instantiate" === hs ? hs : ss;
            if ("compile" === us || "instantiate" === us) {
              const ss = Os || (0, vG.d)((0, Sw.l)());
              if (Nj && (ss && Uo() ? !Ts && "spent" !== (0, Cu.p)(Date.now(), !0) : (0, vw.l)())) {
                const ws = (0, Sw.h)();
                return (0, Du.reportLoadReload)((0, yw.y)(us), mE.c[us], ws), Zo(`the wasm client ${ss?"ran out of memory to":"did not"} ${us} here (${ws})`), null
              }(0, Du.showUnsupported)(ss ? "memory" : (0, yw.y)(us), mE.c[us], (0, Sw.h)())
            } else if ("fetch" === ws) {
              const ss = [Ds.url().href, Lw.c.url().href];
              await zZ({
                site: sJ,
                error: (0, Sw.h)(),
                urls: ss
              }, (() => {
                Gs()
              }))
            } else Gs()
          }
          return null
        }(0, Rw.N)(Ds.url()) && (0, Du.reportUnstreamedCoreLoad)();
        const ts = (0, Sw.y)();
        let Rs, Ws = Ss;
        Is("core");
        try {
          Ws = {
            ...Ss,
            wasm: ts.oZ()
          };
          const {
            Qk: ss
          } = Ds.bindings, ws = ss.sJs();
          if (ws !== VG.A) return Hs("core_other"), jZ({
            site: cu.d,
            error: `core ABI ${ws}, page ABI ${VG.A}`,
            header: null
          }, Ws), null;
          const [Gs, us] = (0, VG.De)();
          Rs = new ss(Gs, us)
        } catch (ns) {
          return Hs(`core_${es(ns)}`), jZ({
            site: cu.d,
            error: ns,
            header: null
          }, Ws), null
        }
        Hs("ok"), FJ = Ws, zJ = Ds.bindings;
        const Vs = new cu.l(Rs, Sw.r, {
          onCrash: ss => {
            var ws;
            null === (ws = lj) || void 0 === ws || ws.crashed(ss),
              function(ss, ws, Gs, us) {
                if ("webgpu" !== ws || (0, fc.b)()) return !1;
                const ns = function(ss) {
                  if (ss.site === cu.h && (0, Gu.w)(ss.error)) return "frames_refused";
                  return ss.site === AE && (0, Gu.y)(ss.error) ? "start_failed" : null
                }(ss);
                if (null === ns) return !1;
                if (null !== (0, Gu.mb)(ns, us, (0, nu.c)(ss.error))) return (0, Du.countRenderLost)(ns, ss.error, Jj), !1;
                return jG.E.reloaded(null, !1), (0, Du.reportRenderReload)("webgpu", "start_failed" === ns ? 0 : 1, Gs, {
                  cause: ns,
                  error: ss.error,
                  context: Jj,
                  session: xZ(null)
                }), Ho(), !0
              }(ss, ks, Ws, Qs) || jZ(ss, Ws)
          },
          onNetEvent: Io,
          onReconnectGrace: Go,
          onJoinPreloadEnded: wo,
          onCoreErrors: (ss, ws) => {
            var Gs, us;
            ss.some((ss => {
              let {
                code: ws
              } = ss;
              return ws === VG.M.RenderDeviceLost
            })) && ((0, fc.v)(), (0, bG.f)(), pj.deviceLost(), "webgpu" === ks && ((0, nu.g)(Kj), jG.E.lost())), null === (Gs = lj) || void 0 === Gs || Gs.coreErrors(ss);
            const ns = () => {
              (0, Du.reportCoreErrors)(ss, ws, Ws, ((ss, ws) => {
                var Gs;
                return ss === VG.M.EnvUnknownSky ? (0, Du.unknownSkyWords)(fw.e.get("skyBox")) : ss === VG.M.RenderDeviceLost ? (0, Du.deviceLossWords)(ws, Jj.boundAtMs) : null === (Gs = Kj) || void 0 === Gs ? void 0 : Gs.wJs(ss, ws)
              }))
            };
            ss.some((ss => {
              let {
                code: ws
              } = ss;
              return ws === VG.M.EnvUnknownSky
            })) ? queueMicrotask(ns) : ns(), null === (us = cK) || void 0 === us || us.coreErrors(ss)
          },
          onRenderReload: (ss, ws, Gs) => {
            ! function(ss, ws, Gs, us, ns, cs) {
              var Es;
              if ((0, fc.b)()) return;
              const Ks = ws === VG.cd.WEBGPU,
                bs = us === VG.cd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                os = us === VG.cd.RESTORE_LOST,
                Zs = Ks && (0, jG.n)(Jj.adapter, Gs, "lost" === bs, os),
                Ps = (0, nu.m)(Kj);
              null === (Es = lj) || void 0 === Es || Es.reload(Ks, Gs, bs, null === Ps || void 0 === Ps ? void 0 : Ps.message);
              const xs = Ks ? (0, Gu.mb)(bs, ns, Ps) : null;
              if (null !== xs) {
                (0, Du.countRenderLost)(bs, Ps, Jj);
                const ws = void 0 === Ps ? "" : ` (${Ps.message})`;
                return void ss.crash(Du.RENDER_RELOAD_SITE, new Error(`${(0,Du.renderReloadMessage)("webgpu",bs,Gs)} and ${xs}${ws}`))
              }
              const qs = Ks ? "webgpu" : "webgl1" === cs ? "webgl1" : "webgl";
              "lost" === bs && (0, fc.v)();
              if (!Ks) {
                if (aj.gaveUp(), !(0, vw.l)()) {
                  (0, Du.countRenderLost)(bs, Ps, Jj);
                  const ws = void 0 === Ps ? "" : ` (${Ps.message})`;
                  return void ss.crash(Du.RENDER_RELOAD_SITE, new Du.GraphicsLostError(`${(0,Du.renderReloadMessage)(qs,bs,Gs)} and ${vw.f}${ws}`))
                }
                console.warn(`${NE} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, Du.reportRenderReload)(qs, Gs, FJ, {
                from: "game",
                cause: bs,
                restoreLost: os,
                adapterRemembered: Zs,
                error: Ps,
                context: Jj,
                session: xZ(ss.sunShadowsHeld())
              }), (0, fc.p)();
              const ks = (0, Us.e)();
              let Qs = !1;
              const Ms = () => {
                Qs || (Qs = !0, Ks && "lost" !== bs ? Ho() : fj.reload(Ho, Ks))
              };
              let ls = null;
              const Cs = (0, Us.r)((() => {
                null !== ls && clearTimeout(ls), ks ? setTimeout(Ms, Bo) : Ms()
              }));
              !Qs && ks && (ls = setTimeout((() => {
                Cs(), Ms()
              }), eo))
            }(Vs, ss, ws, Gs, Qs, ks)
          },
          onEnvEvent: ss => {
            var ws;
            ss.kind === VG.cb.SkyImages ? null === (ws = sK) || void 0 === ws || ws.onEvent(ss.payload) : ss.kind === VG.cb.EnvLighting && (wK = 1 === ss.payload[0])
          },
          onImages: ss => {
            var ws;
            null === (ws = GK) || void 0 === ws || ws.onEvent(ss)
          },
          onModelRequest: ss => {
            var ws;
            null === (ws = AJ) || void 0 === ws || ws.request(ss)
          },
          onModelTaken: (ss, ws) => {
            var Gs;
            null === (Gs = AJ) || void 0 === Gs || Gs.taken(ss, ws)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ss, ws) {
                const Gs = DJ;
                if (null === Gs || ss.isStopped) return;
                Gs.restore((ss => {
                  (0, Du.reportTerrainTextureFailure)(ss, ws)
                })).then((ws => {
                  !1 !== ws || ss.isStopped ? !0 === ws && console.info(`${NE} terrain textures handed over again after the renderer lost them`) : console.warn(`${NE} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Vs, Ws)
            }))
          },
          onKeepAlive: ss => {
            const ws = null === OK ? void 0 : IK.get(OK);
            void 0 !== ws && bc(ws, ss)
          },
          onSends: () => {
            ! function(ss) {
              const ws = performance.now();
              if (ss.forEachNetOut(cZ), wZ(ss), (0, cu.L)(ss, {
                  worldgen: tJ,
                  mesh: LJ
                }), null !== Qj) try {
                Qj.sendsWent(ss, ws, performance.now())
              } catch (ns) {
                Oo(ns)
              }
            }(Vs)
          }
        }, "webgpu" === ks);
        if (mJ = Vs, null === (Es = FG.e.wasmNetReady) || void 0 === Es || Es.call(FG.e, (() => Vs.isStopped ? 0 : Vs.netKeptFrames)), null !== ss) {
          Vs.setAntiCheatProbes(WE(Sw.r, ss.checks)), ss.watchHeld(LE.CoreFrame, (() => Vs.frame)), ss.watchHeld(LE.GlueFrame, (() => Rs.frame));
          const ws = function(ss, ws) {
            const Gs = new VE(ws);
            let us = !1;
            Gs.vo(ss.vo());
            const ns = (0, Kc._)((() => {
              Gs.vo(ss.vo())
            }), pE);
            let cs = 6 * (0, Kc.O)() | 0;
            const Es = () => {
              ++cs < 6 || (cs = 0, ss.checks.stackCheck() && (us = !0))
            };
            (0, BE.f)(Es);
            const Ks = () => {
              const ws = ss.checkPadCall();
              0 !== ws && Gs.setFlags(ws)
            };
            return (0, eE.i)(Ks), {
              onSend: Es,
              beforeFrame: () => {
                us && Gs.originStackHit() && (us = !1)
              },
              onEvent: ws => {
                const us = ss.checkEvent(ws);
                Gs.value(VG.f.ProbeUsedProp, ss.usedProp()), 0 !== us && Gs.setFlags(us)
              },
              stop: () => {
                (0, Kc.ab)(ns), (0, BE.e)(Es), (0, eE.h)(Ks)
              }
            }
          }(ss, ((ss, ws, Gs) => {
            let us = !1;
            return lZ(Vs, (() => {
              us = Vs.rings.input.writeRecord(VG.zb.AntiCheat, ss, ws, Gs, 0)
            })), us
          }));
          Vs.isStopped ? ws.stop() : NJ = ws
        }
        PJ = (ss, ws, Gs) => Vs.rings.cmd.writeCmd(ss, ws, Gs), xJ = ss => Vs.rings.cmd.growForCmd(ss), mK = !1, xo(), (0, as.y)(Vs, {
          core: Rs,
          memory: Sw.r,
          staleOr: (ss, ws, Gs, us) => zZ({
            site: ss,
            error: ws
          }, Gs, us),
          reportReplayFault: (ss, ws) => {
            (0, Du.reportReplayFault)(ss, ws, FJ)
          },
          reportCameraFault: ss => {
            (0, Du.reportCameraDirectorFault)(ss, FJ)
          },
          audio: yJ,
          options: fw.e,
          onNetEvent: Io,
          sessionInfo: ss => {
            var ws;
            return (null === (ws = hK) || void 0 === ws ? void 0 : ws.conn) === ss ? hK.info : null
          },
          onEventOverflow: yb,
          replayShaderPack: ss => {
            var ws;
            null === (ws = cK) || void 0 === ws || ws.replay(ss)
          },
          hasPackModel: ss => {
            var ws, Gs;
            return null !== (null !== (ws = null === (Gs = qo()) || void 0 === Gs ? void 0 : Gs.modelUrl(ss)) && void 0 !== ws ? ws : null)
          },
          connectionSuspended: () => {
            var ss, ws;
            return null !== (ss = null === (ws = RK) || void 0 === ws ? void 0 : ws.resume.isResuming()) && void 0 !== ss && ss
          },
          beforeWrite: () => (!kK && Vs.rings.net.cursor > 0 && So(Vs, !1, "all"), !Vs.isStopped),
          beforeOp: () => (!kK && Vs.netWrittenSinceFrame > 0 && So(Vs, !1, "budget"), !Vs.isStopped)
        }), (0, Ys.K)({
          lockPointer: () => {
            if (!rn(Cs)) return !1;
            try {
              Promise.resolve(Cs.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Dw.c)()
          },
          leaveGame: () => {
            Db()
          },
          canvas: () => Cs
        }), XJ = (0, Ys.x)((() => {
          var ss;
          const ws = (0, as.h)();
          null === (ss = (0, as.r)()) || void 0 === ss || ss.followCursorAim(!0 === (null === ws || void 0 === ws ? void 0 : ws.isSessionLive) ? ws : null)
        })), yK && Vs.setUiPrefs(yK);
        FK && Vs.setEnvPrefs(FK);
        zK && Vs.setLookPrefs(zK);
        const Ls = wE ? GE(wE.preventMovement) : null;
        Ls && Sb(Ls);
        const ps = (0, Cu.k)(),
          vs = (0, Cu.d)(Vs, ps);
        aJ = ps.basis, (0, Ru.n)((0, Iu.d)(null === vs ? null : (0, lu.h)(vs), (0, Iu.k)())), YJ = vs;
        const fs = (0, Ww.e)();
        let Ns = 1 / 0,
          Xs = !0,
          As = ps.shedFootprintBytes;
        const ds = new rc.b(fs, (() => Rs.Tk()), (ss => {
          Vs.crash(cu.p, ss)
        }));
        pJ = ds, vJ = ds, (0, Bu.o)(QZ), null !== vs && ds.setCeiling(Math.min((0, rc.n)(vs), Ns, (0, Cu.l)()));
        if (Xs) {
          ds.setShed((ss => {
            const ws = Vs.shedMemory("joinReserve" !== ss && "gcPressure" !== ss);
            return null !== ws && (null === YJ || ws < YJ) && (YJ = ws, (0, Ru.n)((0, Iu.d)((0, lu.h)(ws), (0, Iu.k)()))), ws
          }), ((ss, ws, Gs) => {
            1 === ws ? (0, Du.reportMemoryShed)(ss, Gs, FJ) : console.warn(`${NE} wasm memory: shed again (${ss}): shed ${ws}`, Gs.wasmMemoryShed)
          }), (() => Vs.addDistanceInUse()));
          const ss = (0, Gu.$)(ts);
          ds.setFootprint(new PE.b(As, {
            storedChunks: () => Rs.GJs(),
            gpuBytes: () => {
              var ws;
              return null !== (ws = null === ss || void 0 === ss ? void 0 : ss.uJs()) && void 0 !== ws ? ws : 0
            },
            jsHeapBytes: PE.i,
            jsHeapFloorBytes: (0, PE.g)((0, hu.c)())
          })), (0, Su.f)("wasm", ds, (() => {
            yJ.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          pJ === ds && (ds.refreshStats(), MZ(ds))
        })), document.addEventListener("visibilitychange", Lo), window.addEventListener("pagehide", po), window.addEventListener("pagehide", To), window.addEventListener("pagehide", ho), !1;
        const [is, sw] = (0, zu.e)();
        rj = (0, Iu.m)((ss => {
          const ws = (0, Iu.u)(ss, (0, Iu.k)());
          return Vs.setChunkAddDistance(ws.horizontal, ws.vertical)
        }), {
          horizontal: is,
          vertical: sw
        }), Vs.setAmbientOcclusion(!0 !== qG.f.getItem("disableAmbientOcclusion")), Vs.setPoseLod(!0 !== qG.f.getItem(hw.X)), Vs.setDebugLog(VG.T.Look, !0), Vs.setDebugLog(VG.T.CameraSet, !0), (0, qE.startLookDebug)("wasm", {
          look: () => Vs.takeDebugLog(VG.T.Look),
          cameraSets: () => Vs.takeDebugLog(VG.T.CameraSet)
        }), (0, cn.p)("remesh") && (Vs.setDebugLog(VG.T.Remesh, !0), ww = () => Vs.takeDebugLog(VG.T.Remesh), CE = new lE((0, kE.o)(), ww));
        var ww;
        const Gw = function(ss, ws, Gs, us) {
          const ns = new vn,
            cs = ss => qG.f.getItem(ss);
          ns.sync(cs, ws), (0, ZG.V)();
          const Es = (0, bs.n)("customBindingsChanged", (() => {
            ns.sync(cs, ws)
          }));
          (0, fu.t)(ws);
          const Ks = new Set,
            os = (0, Ys.x)((() => {
              var ss;
              Ks.size > 0 && Nn() && !0 === (null === (ss = (0, as.h)()) || void 0 === ss ? void 0 : ss.localPlayerAlive()) && bs.j.bo("usedKeyboard")
            })),
            Zs = Tn.d.heldSizer((() => (0, zG.m)(ss))),
            Us = Bn(ss, ws, {
              prevents: ss => ns.prevents(ss) && !(0, Nu.C)(),
              keyPressed: ss => {
                ns.moves(ss) && (Ks.add(ss), Nn() ? bs.j.bo("usedKeyboard") : Yu.f && (0, xw.l)(xw.e.get("gameState")) && !(0, Nu.m)() && bs.j.bo(qs.O))
              },
              keyReleased: ss => {
                Ks.delete(ss)
              },
              keysReleased: () => {
                Ks.clear()
              },
              resized: () => {
                an.i.measure(ss.getBoundingClientRect()), (0, hn.r)()
              },
              sizeCanvas: Zs,
              watchRenderScale: ws => {
                const Gs = (0, zG.n)(ss, ws),
                  us = Tn.d.onRelease(ws),
                  ns = Hn.e.onRelease(ws);
                return () => {
                  Gs(), us(), ns()
                }
              },
              coverHeld: () => Hn.e.isHeld(),
              touchStarting: () => {
                an.i.measure(ss.getBoundingClientRect())
              },
              viewShown: Gs,
              touchUiShown: () => xw.e.get("isTouchScreen"),
              ctrlCombosAreGames: Nn,
              inspect: (ss, ws, Gs) => {
                ns.checks(ws, Gs) && us(ss)
              },
              canLock: () => rn(ss)
            }),
            Ps = (0, Zu.c)(ws);
          return () => {
            Es(), os(), (0, fu.t)(null), Ps(), Us()
          }
        }(Cs, ((ss, ws, Gs, us, ns) => {
          lZ(Vs, (() => {
            Vs.rings.input.writeRecord(ss, ws, Gs, us, ns)
          })), !QK && (0, wc.f)(ss, ns) && (0, wc.e)((() => {
            mJ !== Vs || ij || Vs.isStopped || !uZ() || So(Vs, !1, "budget", !1)
          }))
        }), (() => Xj), (ss => {
          var ws;
          null === (ws = NJ) || void 0 === ws || ws.onEvent(ss)
        }));
        if (Vs.isStopped) return Gw(), null;
        SJ = Gw;
        const uw = () => !Vs.isStopped && !dj;
        if (Vs.isStopped) return null;
        (0, Sw.O)((() => {
          "call" === (0, Sw.m)() && Vs.crash(cu.v, (0, Sw.l)())
        }));
        const nw = (0, cu.N)(Vs.rings.worker, (() => {
          So(Vs, !1, document.hidden ? "all" : "budget")
        }));
        tJ = function(ss, ws, Gs) {
          return CZ().then((ss => {
            let {
              prefetchWorldgenWorker: ws
            } = ss;
            ws()
          }), (() => {})), new FE({
            module: (0, Sw.t)(),
            decodeSettings: ss => {
              const ws = (0, as.r)();
              if (null === ws) throw new Error("no game code to decode the world-gen seed with");
              return ws.decodeMapSettings(ss)
            },
            loadWorker: mZ,
            onMapWithoutWorldgen: () => {
              gZ((ss => {
                let {
                  stopWorldgenWorkerPrefetch: ws
                } = ss;
                ws()
              }))
            },
            onLoadFailed: ss => {
              (0, Du.reportWorldgenLoadFailure)(ss, FJ)
            },
            onWorkerLost: (ss, ws) => {
              !async function(ss, ws, Gs) {
                const us = ss === rE || ss.startsWith(DE);
                if (!us || ws) return void Gs.Qo(us);
                const ns = () => {
                  Gs.Qo(!0)
                };
                let cs;
                try {
                  cs = await Gs.scriptUrl()
                } catch {
                  return void ns()
                }
                await Gs.staleOr({
                  site: cu.G,
                  error: new Error(`a world-gen worker's load failed (${ss}): ${cs}`),
                  urls: [cs]
                }, ns)
              }(ss, ws, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ss
                  } = await CZ();
                  return ss()
                },
                staleOr: (ss, ws) => zZ(ss, ws, {
                  stillWanted: Gs
                }),
                Qo: ws => {
                  (0, Du.reportWorldgenWorkerLost)(ss, ws, FJ, {
                    build: (0, cc.h)(),
                    ageMs: (0, eu.E)()
                  })
                }
              })
            },
            onStartTimeout: ss => {
              (0, Du.reportWorkerStartTimeout)(cu.G, ss, FJ)
            },
            onGaveUp: ss => {
              (0, Du.reportWorldgenGaveUp)(ss, FJ)
            },
            onMemoryStats: ss => {
              var ws;
              null === (ws = pJ) || void 0 === ws || ws.noteWorldgen(ss)
            },
            onMemoryGone: () => {
              var ss;
              null === (ss = pJ) || void 0 === ss || ss.worldgenGone()
            },
            write: (Gs, us, ns, cs, Es) => {
              lZ(ss, (() => {
                ss.rings.worker.writeWorkerRecord(Gs, us, ns, 0, cs, Es) || ss.crash(cu.G, `a world-gen record of kind ${us} did not fit the worker-in ring`)
              })), ws()
            }
          })
        }(Vs, nw, uw), LJ = function(ss, ws) {
          return new Cc({
            module: (0, Sw.t)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ss
              }, ws] = await Promise.all([Gs.e(54).then((() => Gs(58500))), Promise.resolve().then((() => Gs(100))).then((ss => {
                let {
                  isMobile: ws
                } = ss;
                return ws()
              }), (() => !1))]);
              return {
                create: ss,
                count: (0, nG.f)(ws),
                maxKeptLightStates: ws || (0, uG.i)() ? 1 : void 0
              }
            },
            write: (Gs, us, ns, cs, Es, Ks) => {
              (0, hn.n)(), lZ(ss, (() => {
                ss.rings.worker.writeWorkerRecord(Gs, us, ns, cs, Es, Ks) || ss.crash(cu.r, `a meshing record of kind ${us} did not fit the worker-in ring`)
              })), ws()
            },
            onWorkerLost: ss => {
              (0, Du.reportWorkerLost)(cu.r, ss, FJ)
            },
            onLightFault: (ss, ws) => {
              (0, Du.reportLightFault)(ss, ws, FJ)
            },
            onStartTimeout: ss => {
              (0, Du.reportWorkerStartTimeout)(cu.r, ss, FJ)
            },
            onMemoryStats: (ss, ws) => {
              var Gs;
              null === (Gs = pJ) || void 0 === Gs || Gs.noteMeshWorker(ss, ws)
            },
            onMemoryGone: ss => {
              var ws;
              null === (ws = pJ) || void 0 === ws || ws.meshWorkerGone(ss)
            },
            fail: (ws, Gs) => {
              const us = () => {
                ss.crash(cu.r, void 0 === Gs ? ws : new Error(ws, {
                  cause: Gs
                }))
              };
              void 0 !== Gs ? zZ({
                site: cu.r,
                error: Gs
              }, us) : us()
            }
          })
        }(Vs, nw), zb();
        const Ew = (0, Rc.i)(sG.clientSideServerUrls.staticUrl, {
            onTableFailed: ss => {
              zZ({
                site: Du.MODEL_FEED_SITE,
                error: ss
              }, (() => {}), {
                stillWanted: uw
              })
            },
            packUrl: ss => {
              var ws, Gs;
              return null !== (ws = null === (Gs = qo()) || void 0 === Gs ? void 0 : Gs.modelUrl(ss)) && void 0 !== ws ? ws : null
            }
          }),
          Jw = function(ss, ws, Gs) {
            const us = Gs => {
              var us, ns;
              return null !== (us = null === (ns = ws()) || void 0 === ns ? void 0 : ns.drawnUrl(Gs)) && void 0 !== us ? us : ss.url(Gs)
            };
            return (0, Sc.i)((0, yc.l)(us), Gs)
          }(Ew, (() => AJ), qo),
          Kw = new yc.e(Jw, (ss => {
            console.warn(`${NE} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
          }));
        GK = Kw, uK = new Hc(Vs, Jw, ((ss, ws) => {
          void 0 === ws ? console.warn(`${NE} ${ss}`) : Qo(ss, ws)
        }));
        const jw = new hc.g(Ew, function(ss, ws) {
          let us = !1,
            ns = null,
            cs = null;
          const Es = {
              onUnavailable: (Gs, us) => {
                cs ??= zZ({
                  site: Du.MODEL_POOL_SITE,
                  error: Gs,
                  urls: us
                }, (() => {
                  (0, Du.reportModelPoolFailure)(Gs, ss)
                }), {
                  stillWanted: ws
                })
              },
              onWorkerLost: ws => {
                (0, Du.reportWorkerLost)(Du.MODEL_POOL_SITE, ws, ss)
              },
              onModuleRetry: (ws, Gs) => {
                (0, Du.reportModelsModuleRetry)(ws, Gs, ss)
              }
            },
            Ks = Gs.e(56).then((() => Gs(58509))).then((ss => {
              let {
                pageModelPool: ws
              } = ss;
              if (us) return null;
              const Gs = ws(Es);
              return ns = Gs.unlisten, dJ = Gs.pool, zb(), Gs.pool
            }), (ss => (us || Es.onUnavailable(ss, void 0), null)));
          return iJ = () => {
            var ss;
            us = !0, null === (ss = ns) || void 0 === ss || ss(), dJ = null
          }, (ss, ws) => Ks.then((Gs => {
            var us;
            return null !== (us = null === Gs || void 0 === Gs ? void 0 : Gs.build(ss, ws)) && void 0 !== us ? us : (0, Wc.n)(ss, "the model workers did not load")
          })).then((ss => null !== cs && (0, Wc.i)(ss) ? cs.then((() => ss)) : ss))
        }(Ws, uw), (ss => {
          ss.startup ? (KZ(), zZ({
            site: Du.MODEL_FEED_SITE,
            error: ss.error,
            urls: "" === ss.url ? void 0 : [ss.url]
          }, (() => {
            (0, Du.reportModelFailure)(ss, Ws)
          }))) : (0, Du.reportModelFailure)(ss, Ws)
        }), {
          onWritten: (ss, ws) => {
            Kw.glbWritten(ss, ws)
          },
          onTaken: (ss, ws) => {
            Kw.glbTaken(ss, ws)
          },
          onPackFileFailed: (ss, ws) => {
            console.warn(`${NE} the texture pack's model file ${ss} failed: the shipped one loads`, ws)
          }
        });
        AJ = jw;
        const bw = new Ic.f(Vs);
        DJ = bw, bw.swap((ss => {
          const ws = () => {
            (0, Du.reportTerrainTextureFailure)(ss, Ws)
          };
          if (Dj) return void ws();
          const Gs = () => !Dj,
            us = null === ss.url ? void 0 : [ss.url];
          zZ({
            site: cu.D,
            error: ss.error,
            urls: us
          }, ws, {
            stillWanted: Gs
          })
        })).then((ss => {
          null !== ss && (ss || Vs.isStopped || console.warn(`${NE} the core refused the terrain textures: terrain draws untextured`), jK(Vs))
        }));
        const ow = new RG(Vs, ((ss, ws) => {
          console.warn(`${NE} ${ss}`, ...void 0 === ws ? [] : [ws])
        }));
        ow.feed(), null !== ks && function(ss, ws, us, ns, cs, Es) {
          let Ks = null,
            os = null,
            Zs = !1;
          const Us = {
            textures: null,
            stop: () => {
              var ss, ws;
              Zs = !0, null === (ss = os) || void 0 === ss || ss(), null === (ws = Ks) || void 0 === ws || ws(), tc.d.setSettled(null), null !== zJ && Kb.clear(zJ)
            }
          };
          rJ = Us, os = Mo().follow((os => {
            null !== os && Promise.all([Gs.e(265), Gs.e(59)]).then((() => Gs(58476))).then((Gs => {
              let {
                PackTextures: Ps
              } = Gs;
              if (Zs || ss.isStopped) return;
              const xs = new Ps({
                feed: os,
                terrain: ws,
                backend: us,
                stopped: () => ss.isStopped,
                landed: () => {
                  jK(ss)
                },
                packSwapped: () => {
                  (0, Sc.h)(ns), Es.feed((() => async function(ss) {
                    const ws = null === ss ? null : await ss.averageColours;
                    return null === ws ? WG() : tG(ws)
                  }(xs.assets))), (0, Tc.l)(xs.files()), cs.refresh().then((ss => {
                    null !== ss && console.info(`${NE} texture pack models: ${ss.resent} of ${ss.delivered} files written again, ${ss.refetched} refetched`)
                  }))
                },
                settled: (ss, ws, Gs) => {
                  var us;
                  (tc.d.setSettled({
                    state: ss,
                    files: ws
                  }), function(ss, ws, Gs) {
                    const us = null === ss.gameSource && (0, yu.i)(ss.pack);
                    if (null === ws) return;
                    const ns = (0, ru.j)(ws.error),
                      cs = us ? "settings" : ws.source;
                    bs.j.bo(ru.c, {
                      failure: ns,
                      source: cs,
                      pack: Fu(ss)
                    }), (0, Du.reportTexturePackKeptOut)(cs, ns, ws.error, Gs)
                  }(ss, Gs, FJ), null === Gs) && function(ss) {
                    const ws = zJ;
                    null !== ws && Kb.apply(ws, ss).then((ws => {
                      ws && ss && console.info(`${NE} the texture pack's animations are in (${Object.keys(ss).length} files)`)
                    }))
                  }(null === (us = ss.pack) || void 0 === us ? void 0 : us.animations)
                },
                settling: () => {
                  tc.d.setSettled(null)
                },
                warn: Qo,
                maxTextureSize: () => Promise.resolve((0, Gu.wb)(document.createElement("canvas")))
              });
              Us.textures = xs, Ks = xs.start()
            }), (ss => {
              console.warn(`${NE} the texture pack's terrain didn't load: the built atlas stays`, ss)
            }))
          }))
        }(Vs, bw, ks, Kw, jw, ow);
        const Zw = () => {
            Vs.setTextureLayers("")
          },
          qw = ss => {
            (iw ??= Gs.e(74).then((() => Gs(58511))).then((ss => {
              let {
                TEXTURE_NAMES: ws
              } = ss;
              return ws
            }), (ss => {
              throw iw = null, ss
            })), iw).then((ss => {
              Vs.setTextureLayers(ss) || Vs.isStopped || (console.warn(`${NE} the core refused the texture names: textured Boxes draw textureNotFound`), Zw())
            }), (ws => {
              if (Vs.isStopped) return;
              const [Gs, ...us] = ss;
              void 0 === Gs ? zZ({
                site: Du.TEXTURE_NAMES_SITE,
                error: ws
              }, (() => {
                console.warn(`${NE} the texture names didn't load, so textured Boxes draw textureNotFound`, ws), Zw()
              }), {
                stillWanted: uw
              }) : setTimeout((() => {
                qw(us)
              }), Gs)
            }))
          };
        if (qw(oJ), null !== ks && !await async function(ss, ws, Gs, us, cs, Es) {
            var Ks;
            const bs = (0, Gu.$)(Gs);
            if (null === bs) return ss.crash(AE, new Error(`this ${us} build has no openRenderer`)), !1;
            let os;
            Kj = bs;
            try {
              var Zs, Us, Ps, xs;
              const ns = null !== (Zs = null === (Us = lJ) || void 0 === Us ? void 0 : Us.pagePreviews()) && void 0 !== Zs ? Zs : null,
                Ks = null !== (Ps = null === (xs = lJ) || void 0 === xs ? void 0 : xs.previewModule(Gs)) && void 0 !== Ps ? Ps : null;
              if (null === ns || null === Ks) {
                null === ns || void 0 === ns || ns.endSession(!1), os = (0, zG.g)().sampleCount, await (0, Gu.h)(ws, bs, Es, Po, os, await cs), KG.d.noteOpened();
                const ss = (0, Gu.n)(Gs);
                null === ss && console.warn(`${NE} this ${us} build has no image registry: sky and model images won't show`), (0, Oc.g)(ss)
              } else {
                (0, fc.b)() && await (0, Pw.m)();
                const Gs = (0, fc.F)();
                if (null !== Gs) {
                  const ws = (0, nu.m)(bs),
                    us = `${Gs.why}${void 0===ws?"":` (${ws.message})`}`;
                  return ss.crash(Du.RENDER_RELOAD_SITE, Gs.webgpu ? new Error(us) : new Du.GraphicsLostError(us)), !1
                }
                os = await ns.bindSession(Ks, ws, (async ss => (0, Gu.C)(bs, AE, Es, ss, Po, await cs)))
              }
            } catch (ns) {
              return function(ss) {
                if (!Nj || !(0, uu.l)(ss) || (0, fc.b)()) return !1;
                if (!(0, vw.l)()) return vw.u && (ss.message += bo), !1;
                return (0, vw.y)(), (0, Du.reportGlOpenReload)(ss.message), oo(), Zo(`the renderer couldn't open (${ss.message})`), !0
              }(ns) || ss.crash(AE, ns), !1
            }(function(ss, ws) {
              const Gs = ss,
                {
                  requestCapture: us,
                  takeCapture: ns
                } = Gs;
              if ("function" !== typeof us || "function" !== typeof ns) return;
              const cs = {
                request() {
                  us.call(Gs, ws)
                },
                take() {
                  var ss;
                  return null !== (ss = ns.call(Gs)) && void 0 !== ss ? ss : null
                }
              };
              window[KE] = cs
            })(ws, os), qj = os, cj = !0;
            const qs = performance.now();
            return Jj.boundAtMs = null !== (Ks = (0, fc.H)()) && void 0 !== Ks ? Ks : qs, Jj.indirectHangs = (0, fc.y)(), Jj.restoresSkipped = (0, fc.I)(), console.info(`${NE} ${us} renderer bound at ${Math.round(qs)} ms`), !ss.isStopped
          }(Vs, Rs, ts, ks, Ms, ms)) return null;
        null !== ks && null !== rs && (Mj = new Mn(rs, ms !== Cs, {
          runMid: ss => ij || QK ? VG.Ub.Refused : Vs.renderMid(ss),
          midRefusal: ss => ij || QK ? ZK : Vs.midRefusal(ss),
          inGame: () => Xj && GZ() && zo()
        }));
        if (null !== ks) {
          var kw, Qw, Mw;
          (0, Vw.O)(ks);
          const ss = function(ss, ws, Gs) {
            return {
              canvas: ws,
              maxTextureSize: vc,
              Ho: Gs,
              resize: (ss, ws, Gs) => {
                (0, fu.A)(VG.zb.Resize, 0, ss / Gs, ws / Gs, (0, fu.l)(Gs))
              },
              restoreSize: () => {
                const ws = (0, zG.m)(ss);
                null !== ws && (0, fu.A)(VG.zb.Resize, 0, ws.cssWidth, ws.cssHeight, (0, fu.l)(ws.renderScale))
              },
              onFrameDrawn: ss => (Yc.add(ss), () => {
                Yc.delete(ss)
              })
            }
          }(Cs, ms, (() => !Vs.isStopped && GZ()));
          Ej = ss, Gs.e(247).then((() => Gs(37145))).then((ws => {
            let {
              devTools: Gs
            } = ws;
            Vs.isStopped || Gs.setHost(function(ss) {
              return {
                tools: ac,
                async downloadScene(ws, Gs) {
                  let {
                    width: us,
                    height: ns,
                    colouring: cs
                  } = Gs;
                  "screenshot" === ws && null === cs ? await (0, pc.g)(ss, us, ns) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (ws, Gs, us) => (0, pc.e)(ss, ws, Gs, us),
                snapshotNextFrame: () => (0, pc.k)(ss)
              }
            }(ss))
          }), (ss => {
            console.warn(`${NE} the developer tools didn't load: no captures this session`, ss)
          }));
          const ws = "webgpu" === ks && null !== (kw = null === xs || void 0 === xs || null === (Qw = xs.adapter) || void 0 === Qw ? void 0 : Qw.vendor) && void 0 !== kw ? kw : null;
          kj = {
            backend: ks,
            canvas: ms,
            element: Cs,
            fallbackReason: null !== (Mw = null === xs || void 0 === xs ? void 0 : xs.reason) && void 0 !== Mw ? Mw : null,
            adapterVendor: ws
          }, yo();
          try {
            (0, hn.D)(ks, ms, ws)
          } catch (ns) {
            (0, hn.F)(), console.error(`${NE} the quality steps didn't start`, ns)
          }
        }
        const {
          storagePullBreaks: lw,
          splitPassBreaks: Cw
        } = await Ms;
        Cw && console.warn(`${NE} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const mw = function(ss, ws, Gs) {
          var us;
          const ns = null !== (us = null === ss || void 0 === ss ? void 0 : ss.reason) && void 0 !== us ? us : "none";
          return jE.has(ns) ? {
            messageKey: ws ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === ns && "override" === (null === ss || void 0 === ss ? void 0 : ss.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: bE.has(ns) && !Gs ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(xs, (0, jG.j)(), (0, oG.h)());
        if ((0, cn.p)("webgpuloss")) {
          var gw, rw;
          const ss = {
            backend: ks,
            reason: null !== (gw = null === xs || void 0 === xs ? void 0 : xs.reason) && void 0 !== gw ? gw : null,
            source: null !== (rw = null === xs || void 0 === xs ? void 0 : xs.source) && void 0 !== rw ? rw : null,
            storagePullBreaks: lw,
            noWebGpu: mw.messageKey
          };
          (0, xE.c)((ws => {
            ws.noteWasmPick(ss)
          }))
        }
        const Fw = "webgpu" === ks;
        if (cK = (0, Uw.e)(Fw ? Vs : null, Fw && null !== (Ks = null === (os = lJ) || void 0 === os ? void 0 : os.pagePreviews().zP) && void 0 !== Ks ? Ks : null, mw, Qo), ij) return null;
        if (ds.reserveAtJoin((0, rc.m)(null !== vs && void 0 !== vs ? vs : lu.e)), Vs.isStopped) return null;
        const zw = function() {
            const ss = (0, EE.j)();
            return null === ss ? null : new JE(ss)
          }(),
          Ow = ss => {
            var ws, Gs;
            if (PK = performance.now(), xK = !1, null !== zw && void 0 !== zw && zw.skips(ss, zo())) return MK++, void requestAnimationFrame(Ow);
            if (null === (ws = Mj) || void 0 === ws || ws.animationFrame(ss), null !== Qj) try {
              Qj.animationFrame(ss)
            } catch (ns) {
              Oo(ns)
            }
            if (function(ss, ws) {
                return ws && !ij && !QK && uZ() && GZ() && ss.framePaces(performance.now())
              }(Vs, Xj)) {
              var us;
              if (MK++, Hj.animationFrame(PK, "paced", Xj), Vs.writePendingInput(), (0, Ys.g)(ss, to), Fo(!1, ss), null !== Qj) try {
                Qj.framePaced()
              } catch (ns) {
                Oo(ns)
              }
              return null === (us = Mj) || void 0 === us || us.afterAnimationFrame(ss, "paced", PK), void requestAnimationFrame(Ow)
            }
            So(Vs, Xj, "budget", !0, "animationFrame") && (Hj.animationFrame(PK, Vs.lastFrameKind, Xj), (0, UG.l)(Vs.lastFrameKind) && GZ() && (0, Ys.g)(ss, to), Fo(Xj && Lj, ss), pj.frame(Vs.lastFrameKind, Xj && GZ(), ss), aj.frame(Vs.lastFrameKind, Xj && GZ()), (0, UG.d)(Vs.lastFrameKind) && jG.E.drew(), ZZ(Vs), ds.afterFrame(), null === (Gs = Mj) || void 0 === Gs || Gs.afterAnimationFrame(ss, Vs.lastFrameKind, PK), requestAnimationFrame(Ow))
          },
          ew = () => {
            requestAnimationFrame(Ow), Vs.warmBeforeJoin((0, Ec.c)(null), cu.o.Home)
          };
        ! function(ss, ws) {
          return function(ss, ws, Gs) {
            return "after_answer" === Gs && ss && "webgpu" !== ws
          }(ss, ws, Aw.b.wasm_boot_after_matchmake_v1)
        }(Nj, ks) ? ew(): (0, Xw.f)(UJ).then((() => {
          ij || Vs.isStopped || ew()
        }));
        return function(ss) {
          if (ss.has("inputLog") && (0, Yn.i)((ss => {
              let {
                action: ws,
                down: Gs,
                press: us
              } = ss;
              console.info(`${fn} input ${ws} ${Gs?"down":"up"} press ${us} at ${performance.now().toFixed(1)}`)
            })), ss.has("inputDump")) {
            const ss = [];
            Xn = ss, Object.assign(window, {
              bloxdInputDump: () => ss.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), fJ = function(ss) {
          let ws = null;
          const Gs = () => {
              null !== ws && (clearInterval(ws), ws = null)
            },
            us = () => {
              document.hidden ? ws ??= setInterval((() => {
                yZ(ss) || Gs()
              }), bJ) : Gs()
            };
          return document.addEventListener("visibilitychange", us), us(), () => {
            Gs(), document.removeEventListener("visibilitychange", us)
          }
        }(Vs), Vs
      }(ws).then((ss => {
        var ws;
        (us(FJ), BJ(null !== ss), null !== ss ? (rs = performance.now(), Tj.reach("core_ready", performance.now())) : Tj.done(), IJ(ss), null === ss) ? null === (ws = lJ) || void 0 === ws || ws.pagePreviews().endSession(null === (0, Sw.m)()): KK("booted")
      }), (ss => {
        us(FJ), BJ(!1), Tj.done(), IJ(null), jZ({
          site: dE,
          error: ss,
          header: null
        }, FJ)
      }))
    }

    function Jb() {
      const ss = zJ;
      null !== ss && wb().then((ws => {
        let {
          pageBuiltInAnimationPack: Gs
        } = ws;
        Gs().provide(ss)
      }), (ss => {
        console.warn(`${NE} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ss)
      }))
    }
    const Kb = new class {
      constructor(ss) {
        this.deps = ss, this.latest = 0, this.held = null
      }
      apply(ss, ws) {
        return this.load(ss, ws, 0)
      }
      async load(ss, ws, Gs) {
        var us;
        const ns = ++this.latest,
          cs = this.deps.compiler;
        if (void 0 === ws || null === ws || "object" !== typeof ws || 0 === Object.keys(ws).length || null === cs) return this.drop(ss), !1;
        if ((null === (us = this.held) || void 0 === us ? void 0 : us.module) === ss && (0, AG.te)(this.held.files, ws)) return !1;
        try {
          const [Gs, us] = await Promise.all([cs(), this.deps.builtIns()]);
          if (ns !== this.latest) return !1;
          const Es = await Gs(ws, wu, {
            builtIns: us
          });
          if (ns !== this.latest) return !1;
          const Ks = this.call(ss, Es);
          if (void 0 === Ks) throw new su("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: ss,
              files: ws
            },
            function(ss) {
              for (let ws = 0; ws + 2 < ss.length; ws += 3) {
                ("error" === ss[ws] ? console.error : console.warn)(`Animation for the texture pack: ${ss[ws+1]}: ${ss[ws+2]}`)
              }
            }(Ks), !0
        } catch (Ks) {
          var Es;
          if (ns !== this.latest) return !1;
          this.drop(ss), 0 === Gs && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Ks);
          const us = (null !== (Es = this.deps.retryAfterMs) && void 0 !== Es ? Es : iG)[Gs];
          return void 0 === us || Ks instanceof su || (0, dG.m)(ss) || setTimeout((() => {
            ns === this.latest && this.load(ss, ws, Gs + 1)
          }), us), !1
        }
      }
      call(ss, ws) {
        try {
          return ss.iEs(ws)
        } catch (Gs) {
          throw (0, dG.o)(ss, Gs), Gs
        }
      }
      clear(ss) {
        this.latest++, this.drop(ss)
      }
      drop(ss) {
        const ws = this.held;
        if (this.held = null, (null === ws || void 0 === ws ? void 0 : ws.module) === ss && !(0, dG.m)(ss)) try {
          this.call(ss, null)
        } catch {}
      }
    }({
      compiler: aG.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ss
        } = await wb();
        return ss().whenSet()
      },
      warn: Qo
    });
    async function jb(ss, ws) {
      let us = !1;
      await bb({
        matchmake: async () => {
          const {
            guestJoinTarget: ns,
            guestJoinWithPack: cs
          } = await Gs.e(139).then((() => Gs(58448)));
          return us ? ns(ss, ws, mo()) : (us = !0, cs(ss, ws, (ws => go(ss, ws)), mo))
        },
        onFailure: ss => {
          (0, Du.showJoinFailure)(ss, FJ)
        },
        rejoin: eb,
        invalidateTrafficCode: Bb
      })
    }
    async function bb(ss) {
      let {
        matchmake: ws,
        onFailure: Gs,
        rejoin: ns,
        invalidateTrafficCode: cs,
        pageReady: Es,
        signal: Ks
      } = ss;
      const bs = () => !0 === (null === Ks || void 0 === Ks ? void 0 : Ks.aborted);
      let os;
      const Zs = tc.d.rejoinHold();
      BK = null, ao(), (0, Tu.e)();
      const Us = (0, eu.fb)("wasm", kZ);
      let Ps = !1,
        xs = performance.now();
      try {
        if (!await HJ) return {
          kind: "stopped"
        };
        if (bs()) return {
          kind: "Kc"
        };
        Gb().catch((() => {}));
        let ss = await ws();
        var ks, Qs;
        if (xs = performance.now(), !bs()) qZ(null !== (ks = null === (Qs = ss.target.session) || void 0 === Qs ? void 0 : Qs.gameNameWithVariation) && void 0 !== ks ? ks : null);
        const Gs = () => performance.now() - ss.matchedAt <= ss.freshMs,
          us = Zb(ss.target).catch((() => {}));
        Gs() && !bs() && (os = new xc(ss.target, {
          signal: Ks
        }));
        const cs = performance.now();
        let Zs = () => {};
        bs() || (Zs = function(ss, ws) {
          Ts(), ss || zs || null !== Fs && "ok" !== Fs || (zs = !0, (0, qs.N)("wasm_boot_wait", performance.now(), `${ys}:${ws()}:${(0,Ms.j)()}`)), Os++;
          let Gs = !1;
          return () => {
            Gs || (Gs = !0, Os--)
          }
        }(OJ, tw.h), null === Ks || void 0 === Ks || Ks.addEventListener("abort", Zs, {
          once: !0
        }));
        const Us = await eJ;
        if (Zs(), null === Ks || void 0 === Ks || Ks.removeEventListener("abort", Zs), null === Us) return {
          kind: "stopped"
        };
        var Is;
        if (function(ss) {
            var ws, Gs;
            if (ls.b.markGameEngineConstructed(), Ds) return;
            Ds = !0;
            const us = Math.max(ss, null !== (ws = ms) && void 0 !== ws ? ws : ss);
            (0, Cs.h)("ready", Math.max(0, (null !== (Gs = gs) && void 0 !== Gs ? Gs : us) - us) / 1e3)
          }(cs), bs() || (null !== gs && null !== rs ? (0, qs.N)("wasm_core_ready", rs) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ss.target.session && VJ(ss.target.session.gameNameWithVariation)), await us, !Gs() && !bs()) null === (Is = os) || void 0 === Is || Is.rematched(), ss = await ws(), xs = performance.now();
        if (bs()) return {
          kind: "Kc"
        };
        const es = await async function(ss) {
          var ws, Gs, us;
          let {
            signal: ns,
            rejoin: cs = null,
            early: Es,
            pageReady: Ks
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== ns && void 0 !== ns && ns.aborted) throw new DOMException("the join was left", "AbortError");
          const bs = (os = fK, Zs = performance.now(), null !== os && Zs - os < uc);
          var os, Zs;
          fK = null;
          const Us = new AbortController,
            Ps = null !== (ws = null === (Gs = ss.session) || void 0 === Gs ? void 0 : Gs.gameNameWithVariation) && void 0 !== ws ? ws : null;
          qZ(Ps), qb({
            controller: Us,
            game: Ps
          }), NK = null, null === (us = iK) || void 0 === us || us.abort(), iK = null, wj = !1, Gj = null, uj.clear();
          const xs = () => {
            (0, wG.o)(Us, (0, wG.g)(ns))
          };
          null === ns || void 0 === ns || ns.addEventListener("abort", xs, {
            once: !0
          });
          try {
            var ks, Qs, Ms, ls, Cs, ms, gs;
            const ws = await eJ;
            if (null === ws || ws.isStopped || ij) throw new Error("no core is running to join a game with");
            if (ws.warmBeforeJoin((0, Ec.c)(null !== (ks = null === (Qs = ss.session) || void 0 === Qs ? void 0 : Qs.gameNameWithVariation) && void 0 !== ks ? ks : null), cu.o.Play), ss.session && null !== cK) {
              const ws = await Pb(cK.join(ss.session.gameNameWithVariation), Us.signal);
              if ((0, cn.p)("webgpuloss")) {
                const Gs = ss.session.gameNameWithVariation,
                  us = cK.couldntRunInJoinedGame();
                (0, xE.c)((ss => ss.noteWasmJoin(Gs, ws, us)))
              }
              if (null !== ws) throw new Uw.c(ws)
            } else null !== cK && await Pb(cK.joinWithoutGame(), Us.signal);
            const [, , , {
              joinRoom: Gs
            }] = await Pb(Promise.all([(0, as.j)(ws), Zb(ss), null === Ks || void 0 === Ks ? void 0 : Ks(), Gb()]), Us.signal), us = ss.session, ns = us ? {
              ...hb,
              attachSocket: ws => {
                const Gs = pb(ws, ss.endpoint);
                var ns;
                null !== Gs && (hK = {
                  conn: Gs,
                  info: us
                }, null === (ns = SK) || void 0 === ns || ns(us.playerDbId));
                return Gs
              }
            } : hb, os = await Gs(ns, ss, {
              signal: Us.signal,
              early: Es
            }).catch((ss => {
              throw function(ss) {
                if (!(ss instanceof uw.e)) return ss;
                if ("roomError" === ss.stage && null !== Gj) return ob(new uw.e(ss.message, ss.stage, ss.code, Gj), ss);
                const ws = "closed" === ss.stage && null !== XK ? uj.get(XK.conn) : void 0;
                return void 0 === ws ? ss : ob(new uw.e(ss.message, ss.stage, ws.code, null, ss.socketOpened), ss)
              }(ss)
            }));
            if (eK !== Us) throw os.leave(), new DOMException("the join was left", "AbortError");
            mb(os), null === (Ms = LJ) || void 0 === Ms || Ms.newGame();
            const Zs = function(ss, ws) {
              var Gs, us;
              const {
                session: ns
              } = ss, cs = void 0 === ns ? ss.joinOptions.lobbyName : ns.lobbyName;
              return {
                endpoint: ss.endpoint,
                game: null !== (Gs = null === ns || void 0 === ns ? void 0 : ns.gameNameWithVariation) && void 0 !== Gs ? Gs : ss.roomName,
                lobby: String(null !== cs && void 0 !== cs ? cs : null),
                sessionId: ws,
                postCookies: null !== (us = ss.postCookies) && void 0 !== us ? us : null
              }
            }(ss, os.seat.sessionId);
            IK.set(os, Zs), Zc(Zs);
            const Ps = performance.now(),
              xs = {
                conn: os.conn,
                rejoin: cs,
                game: null !== (ls = null === (Cs = ss.session) || void 0 === Cs ? void 0 : Cs.gameNameWithVariation) && void 0 !== ls ? ls : "",
                joinedAt: Ps,
                rejoinedAt: bs ? Ps : null,
                overflow: null
              };
            tK = xs,
              function(ss, ws) {
                db();
                const Gs = {
                  endpoint: ws,
                  roomId: ss.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new ku({
                    reconnect: (ss, ws, us) => async function(ss, ws, Gs, us) {
                      const {
                        roomId: ns,
                        roomToken: cs
                      } = so(ss, ws), Es = mJ;
                      if (null === Es || Es.isStopped || ij) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Ks
                      } = await Pb(Gb(), Gs), bs = {
                        ...hb,
                        attachSocket: ws => RK !== ss || 0 === ss.heldConn ? (ws.close(), null) : pb(ws, ss.endpoint, !0)
                      };
                      return Ks(bs, ss.endpoint, ns, cs, {
                        signal: Gs,
                        onAttached: us
                      })
                    }(Gs, ss, ws, us),
                    releaseSeat: ss => {
                      !async function(ss, ws) {
                        const {
                          roomId: Gs,
                          roomToken: us
                        } = so(ss, ws);
                        try {
                          const {
                            leaveHeldSeat: ws
                          } = await Gb();
                          await ws(ss.endpoint, Gs, us)
                        } catch (ns) {
                          console.warn(`${NE} the held seat of a game left while it reconnected couldn't be released`, ns)
                        }
                      }(Gs, ss)
                    },
                    isLive: () => RK === Gs && null !== tK && !ij,
                    KV: ss => {
                      aK = ss, Ab()
                    },
                    onReconnected: ss => {
                      ! function(ss) {
                        const ws = OK;
                        if (null !== ws && ws !== ss) {
                          const Gs = IK.get(ws);
                          void 0 !== Gs && IK.set(ss, Gs), Rj === ws && (Rj = ss),
                            function(ss, ws) {
                              rG === ss && (rG = ws)
                            }(ws, ss), ws.detach()
                        }
                        mb(ss)
                      }(ss)
                    },
                    onGaveUp: (ss, ws) => {
                      ! function(ss, ws, Gs) {
                        var us, ns;
                        console.warn(`${NE} gave up reconnecting (${Gs.reason}, ${Gs.attempts} attempts)`, Gs.lastError), (0, Du.reportReconnectGaveUp)(Gs, FJ);
                        const cs = null !== (us = null === (ns = tK) || void 0 === ns ? void 0 : ns.rejoin) && void 0 !== us ? us : null;
                        ib(ss, "gaveUp"), rb();
                        const Es = {
                          code: ss.dropCode,
                          name: null,
                          reason: EJ,
                          canReconnect: !ws,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Tb(Es, ws ? null : cs, !1, {
                          reasonKey: JJ,
                          canPlayAgain: ws
                        })
                      }(Gs, ss, ws)
                    }
                  })
                };
                RK = Gs, null !== WK && WK.conn === ss.conn && Gs.resume.onInitialInfo(WK)
              }(os, ss.endpoint), performance.mark(uE.e), null === (ms = Cj) || void 0 === ms || ms.joined(), null === (gs = mj) || void 0 === gs || gs.joined(), (0, qs.N)("wasm_joined", Ps), Tj.reach("joined", Ps), ws.warmBeforeJoin(new Uint32Array, cu.o.Joined), setTimeout((() => {
                OK === os && (0, qs.o)()
              }), 0), Jb(), console.info(`${NE} joined ${ss.roomName} as ${os.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const rs = NK;
            NK = null, null !== rs && Fb(xs, rs.mask, rs.frames);
            const Ds = uj.get(os.conn);
            return uj.clear(), void 0 !== Ds && (mb(null), Hb(os.conn, Ds.code, Ds.reason)), os
          } finally {
            var rs;
            null === ns || void 0 === ns || ns.removeEventListener("abort", xs), eK === Us && Cb(OK, null), (null === (rs = XK) || void 0 === rs ? void 0 : rs.join) === Us && (XK = null)
          }
        }(ss.target, {
          signal: Ks,
          rejoin: ns(ss.target),
          early: os,
          pageReady: Es
        });
        return Ps = !0, {
          kind: "joined",
          game: es
        }
      } catch (Bs) {
        if (Bs instanceof DOMException && "AbortError" === Bs.name || bs()) return {
          kind: "Kc"
        };
        if (ij) return {
          kind: "stopped"
        };
        if (wj && (wj = !1, await cs().catch((ss => {
            console.warn(`${NE} the cached traffic code could not be dropped`, ss)
          }))), null === await eJ) return {
          kind: "stopped"
        };
        if (Bs instanceof Uw.c) return Gs(Bs, performance.now() - xs), {
          kind: "failed",
          error: Bs,
          reloading: !1
        };
        const ss = Bs instanceof uw.e && Bs.code === us.e.outdatedVersion.code,
          ws = () => null === OK,
          ns = await zZ({
            site: Du.JOIN_SITE,
            error: Bs,
            outdated: ss
          }, (() => {
            Gs(Bs, performance.now() - xs)
          }), {
            stillWanted: ws
          });
        return {
          kind: "failed",
          error: Bs,
          reloading: ns
        }
      } finally {
        var es;
        Ps || Us.end(), tc.d.releaseHold(Zs);
        const ss = null === (es = os) || void 0 === es ? void 0 : es.release();
        ss && (0, Du.reportUnusedSeat)(ss, FJ)
      }
    }

    function ob(ss, ws) {
      return ss.stack = ws.stack, ss
    }

    function Zb(ss) {
      return ss.session ? WJ.forJoin(ss.session.gameNameWithVariation) : Promise.resolve()
    }

    function Ub(ss, ws) {
      WJ.ahead(ss, ws)
    }

    function Pb(ss, ws) {
      return (0, wG.u)(ws), new Promise(((Gs, us) => {
        const ns = () => {
          us((0, wG.g)(ws))
        };
        ws.addEventListener("abort", ns, {
          once: !0
        }), ss.then((ss => {
          ws.removeEventListener("abort", ns), Gs(ss)
        }), (ss => {
          ws.removeEventListener("abort", ns), us(ss)
        }))
      }))
    }

    function xb() {
      qb(null)
    }

    function qb(ss) {
      var ws, Gs, us, ns;
      (Vo(null === ss ? "left" : "replaced"), null === ss && Tj.done(), null === (ws = mj) || void 0 === ws || ws.left(), function() {
        const ss = RK;
        null !== ss && ib(ss, "left")
      }(), null === hJ || hJ.left) || (hJ.left = !0, null === (ns = (0, as.h)()) || void 0 === ns || ns.socketLeft(), (0, Ps.q)({
        websocketUrl: null
      }));
      eK && (0, wG.o)(eK, new DOMException("the join was left", "AbortError")), rb(null !== ss), null === (Gs = cK) || void 0 === Gs || Gs.leave();
      const cs = OK;
      null !== ss && tc.d.setGame(ss.game), Cb(null, null !== (us = null === ss || void 0 === ss ? void 0 : ss.controller) && void 0 !== us ? us : null), null === cs || void 0 === cs || cs.leave(), null === ss && (Mb = !0, lb()), gb(0), (0, Nw.h)()
    }

    function kb() {
      return null !== mJ && 0 !== (mJ.headerWord(LG.L.LoadSteps) & LG.Y.PlayerBound) && uZ() && !pj.isShown()
    }

    function Qb() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const ws = performance.now();
      return (0, bu.g)(ss, ws - AK, ws - dK)
    }
    let Mb = !1;

    function lb() {
      const ss = mJ;
      !Mb || QK || Xj || (Mb = !1, ij || null === ss || ss.isStopped || ss.releaseLeftGame())
    }

    function Cb(ss, ws) {
      null !== ws && ws !== eK && (vj = document.hidden), null === ss ? Yj.end() : null === OK && Yj.join(kb), OK = ss, eK = ws, Wj.joined(ss), null === OK && null === eK || (Mb = !1), null === OK && null === eK && tc.d.setGame(void 0)
    }

    function mb(ss) {
      Cb(ss, eK)
    }

    function gb(ss) {
      const ws = mJ;
      return null !== PJ && !ij && null !== ws && !ws.isStopped && (!!PJ(uw.l, 0, (0, uw.C)(ss)) && (mK = !0, 0 === ss || QK || So(ws, !1, "all"), !0))
    }

    function rb() {
      var ss, ws;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, eu.f)();
      const Gs = null !== (ss = null === (ws = tK) || void 0 === ws ? void 0 : ws.overflow) && void 0 !== ss ? ss : null;
      tK = null, null !== Gs && (0, Du.reportEventOverflow)(Gs, FJ)
    }

    function Db() {
      null !== OK || null !== eK ? xb() : vb()
    }

    function yb(ss, ws) {
      console.warn(`${NE} the event buffer refused records in ${ws} frames (categories ${ss})`), ij || (null !== tK ? Fb(tK, ss, ws) : null !== eK && function(ss, ws, Gs) {
        var us;
        const ns = function(ss, ws) {
          return null === ss ? "drop" : ss.activated ? "keep" : 0 !== (ws & LG.z.NetSession) ? "fail" : "drop"
        }((null === (us = XK) || void 0 === us ? void 0 : us.join) === ss ? XK : null, ws);
        "keep" === ns ? NK = {
          mask: ws,
          frames: Gs
        } : "fail" === ns && (0, wG.o)(ss, new Error("the join's net session was lost to an event overflow"))
      }(eK, ss, ws))
    }

    function Fb(ss, ws, Gs) {
      const us = ss.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      us.frames += Gs, us.acks++, us.mask |= ws;
      const ns = function(ss, ws, Gs) {
        if (0 === (ss & LG.z.NetSession)) return "none";
        const us = null !== ws.rejoinedAt && Gs - ws.rejoinedAt < nc;
        return null === ws.rejoin || us ? "fail" : "rejoin"
      }(ws, ss, performance.now());
      "none" !== ns && queueMicrotask((() => {
        if (tK !== ss) return;
        const ws = "rejoin" === ns && Qb();
        us.outcome = ws ? "rejoined" : "failed", Tb(function(ss, ws) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ss,
            automaticallyReconnect: ws,
            requiresRefresh: !1
          }
        }(null !== ss.rejoin, ws), ss.rejoin, ws), xb(), ws && (fK = performance.now())
      }))
    }

    function zb() {
      Nj && function(ss, ws) {
        let {
          mesh: Gs,
          worldgen: us,
          modelPool: ns
        } = ss;
        "landingPage" === ws ? (null === Gs || void 0 === Gs || Gs.stopWorkers(), null === us || void 0 === us || us.stopWorker(), null === ns || void 0 === ns || ns.stopWorkers()) : ((0, xw.l)(ws) || "inGame" === ws) && (null === Gs || void 0 === Gs || Gs.restartWorkers(), null === ns || void 0 === ns || ns.startWorkers())
      }({
        mesh: LJ,
        worldgen: tJ,
        modelPool: dJ
      }, xw.e.get("gameState"))
    }

    function Ob(ss) {
      Xj = ss, Aj && Ib(Aj, ss), lb()
    }

    function Ib(ss, ws) {
      ss.style.visibility = ws ? "visible" : "hidden"
    }

    function eb(ss) {
      var ws;
      const Gs = ss.roomName,
        us = null !== (ws = ss.joinOptions.lobbyName) && void 0 !== ws ? ws : null;
      return () => {
        jb(Gs, us)
      }
    }

    function Bb() {
      return Gs.e(139).then((() => Gs(58448))).then((ss => {
        let {
          invalidateGuestTrafficCode: ws
        } = ss;
        return ws()
      })).catch((ss => {
        console.warn(`${NE} the cached traffic code could not be dropped`, ss)
      }))
    }

    function Hb(ss, ws, Gs) {
      var ns, cs, Es;
      let Ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (ij) return;
      if ((null === (ns = tK) || void 0 === ns ? void 0 : ns.conn) !== ss) return void(null !== eK && uj.set(ss, {
        code: ws,
        reason: Gs
      }));
      Vo("lost");
      const bs = (null === (cs = Rj) || void 0 === cs ? void 0 : cs.conn) !== ss,
        {
          rejoin: os,
          game: Zs,
          joinedAt: Us
        } = tK;
      rb(), db();
      const Ps = (0, Gw.d)(ws, (0, Jc.i)(ss));
      if (console.info(`${NE} the game's connection closed with code ${ws} (${null!==(Es=Ps.name)&&void 0!==Es?Es:"unrecognised"})`), ws === us.e.gameOrPluginKick.code || Ks || (0, Du.reportDisconnect)(Ps, FJ, {
          closeReason: Gs,
          sinceJoinedMs: performance.now() - Us,
          game: Zs
        }), Ps.requiresRefresh) {
        const ss = "outdatedVersion" === Ps.name,
          Gs = new Error(`the game's connection closed with code ${ws}`),
          us = () => null === tK && null === eK;
        return void zZ({
          site: Du.JOIN_SITE,
          error: Gs,
          outdated: ss
        }, (() => {
          us() && Tb(Ps, null, !1)
        }), {
          stillWanted: us
        })
      }
      const xs = Ps.canReconnect ? os : null,
        qs = null !== xs && (Ps.automaticallyReconnect || bs && vj && "inactivity" === Ps.name) && Qb(ws);
      Tb(Ps, xs, qs)
    }

    function Tb(ss, ws, Gs) {
      var ns;
      let cs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (dj) return;
      tc.d.unwantedLeave(Gs && null !== ws && 0 === sj.size), null === (ns = iK) || void 0 === ns || ns.abort();
      const Es = new AbortController;
      iK = Es;
      const Ks = null === ws ? null : () => {
        Es.signal.aborted || (Es.abort(), ws())
      };
      if (Gs && null !== Ks) {
        const ws = ss.code === us.e.roomOutOfMemory.code;
        AK = performance.now(), ws && (dK = AK);
        const Gs = new yG.d(bu.c, (() => {
          AK = performance.now(), ws && (dK = AK), Ks()
        }));
        Es.signal.addEventListener("abort", (() => {
          Gs.stop()
        }))
      }
      const bs = {
        code: ss.code,
        name: ss.name,
        reason: ss.reason,
        reasonKey: cs.reasonKey,
        reconnect: Ks,
        reconnecting: Gs,
        requiresRefresh: ss.requiresRefresh,
        canPlayAgain: cs.canPlayAgain
      };
      if (sj.size > 0)
        for (const us of [...sj]) try {
          us(bs)
        } catch (os) {
          console.error(`${NE} an unwanted-leave listener threw`, os)
        } else Iw((0, yw.k)(ss, null !== Ks, Gs), Es.signal).then((ws => {
          ws && (null !== Ks ? Ks() : ss.requiresRefresh && (0, Pw.i)())
        }))
    }
    const hb = {
      attachSocket: ss => pb(ss),
      onConnection: ss => (nj.add(ss), () => {
        nj.delete(ss)
      }),
      sendRaw: (ss, ws) => {
        const Gs = hJ;
        return null !== Gs && Gs.conn === ss && EZ(Gs, ws)
      },
      leaveRoom: gb,
      closeSocket: ss => {
        var ws;
        (null === (ws = hJ) || void 0 === ws ? void 0 : ws.conn) === ss && vb()
      },
      flushNet: Yb
    };

    function Sb(ss) {
      var ws;
      let {
        aux: Gs,
        payload: us
      } = ss;
      null === (ws = mJ) || void 0 === ws || ws.queueOptions(Gs, us)
    }

    function tb(ss, ws) {
      Sb(function(ss, ws) {
        return wE = ss ? {
          preventMovement: ws
        } : null, ss ? GE(ws) : {
          aux: VG.qc.AdEnd,
          payload: sE
        }
      }(ss, ws))
    }

    function Rb(ss) {
      var ws;
      yK = ss, null === (ws = mJ) || void 0 === ws || ws.setUiPrefs(ss)
    }

    function Wb(ss, ws) {
      yJ.setMaster(ss, ws)
    }

    function Vb(ss) {
      var ws;
      FK = ss, null === (ws = mJ) || void 0 === ws || ws.setEnvPrefs(ss)
    }

    function Lb(ss) {
      var ws;
      zK = ss, null === (ws = mJ) || void 0 === ws || ws.setLookPrefs(ss)
    }

    function pb(ss) {
      var ws;
      let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ss.url).origin,
        us = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ss.readyState === WebSocket.CLOSING || ss.readyState === WebSocket.CLOSED) return console.warn(`${NE} a closing or closed socket can't be attached`), null;
      const ns = mJ;
      if (!ns || ns.isStopped) return console.warn(`${NE} no core is running to attach a socket to`), ss.close(), null;
      if (null === (0, as.h)()) return console.warn(`${NE} the game has not started to attach a socket to`), ss.close(), null;
      if (bK > VG.w) return console.warn(`${NE} this core has attached all the sockets it can; reload to play on`), ss.close(), null;
      if (mK && !QK && (So(ns, !1, "all"), ns.isStopped || ij)) return ss.close(), null;
      vb();
      const cs = bK++;
      if (!no(ns, "open", cs, us ? VG.mc.Resume : 0)) return ss.close(), null;
      us || fw.e.reset(), XK = null === eK ? null : {
        join: eK,
        conn: cs,
        activated: !1
      }, ss.binaryType = "arraybuffer";
      const Es = new Qu.e((() => {
          ! function(ss, ws) {
            if (hJ !== ws || ss.isStopped || null === Nb(ws, nJ)) return;
            ws.detach(), hJ = null, fb(ss, ws, nJ, "", !0), ws.ws.close()
          }(ns, Ks)
        })),
        Ks = {
          ws: ss,
          conn: cs,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: us,
          token: null,
          detach: () => {
            Es.dispose(), ss.removeEventListener("message", bs), ss.removeEventListener("open", os), ss.removeEventListener("close", Zs)
          }
        },
        bs = ss => {
          if (ss.data instanceof ArrayBuffer) {
            var ws;
            const Gs = new Uint8Array(ss.data);
            Es.heard(), Ks.token = null !== (ws = (0, Mu.c)(Gs)) && void 0 !== ws ? ws : Ks.token,
              function(ss, ws, Gs) {
                lZ(ss, (() => {
                  ss.rings.net.writeFrame(ws, Gs) || ss.crash(cu.u, `a socket frame of ${Gs.byteLength} bytes did not fit the net-in ring`)
                }));
                const us = ss.rings.net.cursor >= uJ;
                !DZ() && (us || ss.netWrittenSinceFrame >= GJ) && So(ss, !1, document.hidden ? "all" : "budget");
                FZ(ss)
              }(ns, cs, Gs)
          }
        },
        os = () => {
          us || (0, qs.N)("wasm_socket_open", performance.now());
          for (const ws of Ks.pending.splice(0)) ss.send(ws);
          Ks.pendingBytes = 0
        },
        Zs = ss => {
          if (hJ === Ks && ns.rings.net.cursor > 0 && So(ns, !1, "all"), hJ === Ks) {
            if (Ks.detach(), hJ = null, fb(ns, Ks, ss.code, ss.reason) || ab(ns, Ks)) return;
            no(ns, "close", cs), Xb(cs, Ks.left), Hb(cs, ss.code, ss.reason)
          }
        };
      return ss.addEventListener("message", bs), ss.addEventListener("open", os), ss.addEventListener("close", Zs), hJ = Ks, null === (ws = (0, as.h)()) || void 0 === ws || ws.socketAttached(cs), (0, Ps.q)({
        websocketUrl: Gs
      }), cs
    }

    function vb() {
      const ss = hJ;
      if (!ss) return;
      const ws = mJ,
        Gs = ss.resume;
      Gs && (Yb(), hJ !== ss) || (hJ = null, ss.detach(), ss.ws.close(), null !== ws && (ab(ws, ss) || Gs && fb(ws, ss, cJ)) || (null !== ws && no(ws, "close", ss.conn), Xb(ss.conn, ss.left)))
    }

    function Yb() {
      const ss = mJ;
      null !== ss && !ss.isStopped && !ij && !QK && ss.rings.net.cursor > 0 && So(ss, !1, "all")
    }

    function ab(ss, ws) {
      var Gs;
      if (!ws.resume) return !1;
      const us = RK;
      return null !== us && null !== ws.token && "" !== ws.token && (us.pendingHold = {
        conn: ws.conn,
        token: `${us.roomId}:${ws.token}`
      }), no(ss, "close", ws.conn), null === (Gs = (0, as.h)()) || void 0 === Gs || Gs.socketDetached(ws.conn), !0
    }

    function fb(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const cs = Nb(ws, Gs);
      if (null === cs) return !1;
      const {
        held: Es,
        token: Ks,
        game: bs,
        joinedAt: os
      } = cs;
      if (!no(ss, "close", ws.conn, VG.E.Held)) return !0;
      console.warn(`${NE} the game's connection ${ns?"went silent":`dropped with code ${Gs}`}, holding it`);
      const Zs = {
        closeReason: us,
        sinceJoinedMs: performance.now() - os,
        game: bs
      };
      return (0, Du.reportDisconnect)((0, Gw.d)(Gs), FJ, Zs, ns ? "silent" : void 0), Es.heldConn = ws.conn, Es.dropCode = Gs, Es.pendingHold = {
        conn: ws.conn,
        token: `${Es.roomId}:${Ks}`
      }, QK || So(ss, !1, "all"), !0
    }

    function Nb(ss, ws) {
      const Gs = RK,
        ns = tK,
        cs = ss.token;
      return null === Gs || null === ns || ij || ss.left || ns.conn !== ss.conn || null === cs || "" === cs ? null : (0, us.k)(ws) && Gs.resume.canHoldSeat() ? {
        held: Gs,
        token: cs,
        game: ns.game,
        joinedAt: ns.joinedAt
      } : null
    }

    function Xb(ss, ws) {
      var Gs;
      null === (Gs = (0, as.h)()) || void 0 === Gs || Gs.closeGame(ss), (0, ic.e)().close(ss), ws || (0, Ps.q)({
        websocketUrl: null
      })
    }

    function Ab() {
      const ss = aK;
      if (null === ss) return;
      const ws = (0, as.h)();
      ij || null === ws || ws.KV(ss) ? aK = null : performance.now() - gK.pause >= jJ && (gK.pause = performance.now(), console.warn(`${NE} the cmd ring had no room for SetPaused(${ss}): written before the next frame`))
    }

    function db() {
      const ss = RK;
      RK = null, null === ss || void 0 === ss || ss.resume.dispose()
    }

    function ib(ss, ws) {
      var Gs, us;
      const {
        heldConn: ns
      } = ss, cs = ss.resume.resumingConn;
      ss.heldConn = 0, ss.pendingHold = null, RK === ss && (RK = null), "left" === ws ? ss.resume.leave() : ss.resume.dispose(), 0 === YK || (null === (Gs = hJ) || void 0 === Gs ? void 0 : Gs.conn) !== YK || "left" === ws && (null === (us = OK) || void 0 === us ? void 0 : us.conn) === YK || uo(YK), "gaveUp" === ws && 0 !== cs && uo(cs), 0 !== ns && "refused" !== ws && (console.info(`${NE} the game held through its drop ${"left"===ws?"was left":"is given up"}`), null === mJ || mJ.isStopped || no(mJ, "close", ns), Xb(ns, !1))
    }

    function so(ss, ws) {
      const Gs = ws.indexOf(":");
      return {
        roomId: Gs < 0 ? ss.roomId : ws.slice(0, Gs),
        roomToken: ws.slice(Gs + 1)
      }
    }

    function wo(ss) {
      (0, MG.logClientMeasurement)("join_preload", ss, {
        client: "wasm"
      })
    }

    function Go(ss) {
      var ws;
      WK = ss;
      const Gs = ss.replayOffer && vK !== ss.conn;
      pK = Gs ? ss.conn : 0, VK = Gs || LK.has(ss.conn) ? 0 : ss.conn, hs.admitted(), ss.conn === YK && (YK = 0);
      const us = RK;
      null !== us && (null === (ws = tK) || void 0 === ws ? void 0 : ws.conn) === ss.conn && us.resume.onInitialInfo(ss)
    }

    function uo(ss) {
      var ws;
      const Gs = hJ;
      (null === Gs || void 0 === Gs ? void 0 : Gs.conn) === ss && (Gs.left = !0, null === (ws = (0, as.h)()) || void 0 === ws || ws.socketLeft(), (0, Ps.q)({
        websocketUrl: null
      }), gb(ss) ? setTimeout((() => {
        hJ === Gs && vb()
      }), uw.h) : vb())
    }

    function no(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ns = !1;
      return lZ(ss, (() => {
        const {
          net: cs
        } = ss.rings;
        ns = "open" === ws ? cs.writeOpen(Gs, us) : cs.writeClose(Gs, us), ns || ss.crash(cu.u, `a socket ${ws} did not fit the net-in ring`)
      })), ns
    }

    function co(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ns = "noContext" === ws ? "noContext" : "blockedAfterLoss" === ws ? "graphicsLost" : ss;
      (0, Du.showUnsupported)(ns, "unsupported", Gs, {
        ...us,
        decline: ws
      })
    }
    const Eo = 1500;

    function Jo(ss) {
      return (0, Gu.q)(ss) && (0, Gu.u)(ss)
    }
    const Ko = "wasmNoContextWaited";

    function jo(ss, ws) {
      const Gs = (0, Gu.u)(ss),
        us = Gs ? (0, Gu.ub)() : "",
        ns = ws || (0, Gu.jb)(us) ? "blockedAfterLoss" : Gs ? "noContext" : "unsupported",
        cs = `No WebGPU or WebGL2, and WebGL1 lacks ${ss.missing.join(", ")}`;
      return {
        decline: ns,
        detail: "" === us ? cs : `${cs}; ${us}`,
        details: {
          missing: ss.missing.join(",")
        },
        retries: "unsupported" !== ns && Nj
      }
    }
    const bo = "; again after a reload";

    function oo() {
      try {
        KZ()
      } catch (ss) {
        console.warn(`${NE} stopping before the reload threw`, ss)
      }
    }

    function Zo(ss) {
      console.warn(`${NE} ${ss}: reloading once more onto the wasm client`), (0, fc.p)(), (0, Du.flushCrashReports)(Pw.c).then(Pw.i, Pw.i)
    }

    function Uo() {
      return Nj && "address" !== vw.o.reason
    }

    function Po(ss, ws, Gs, us) {
      return bj(ss, ws, Gs, us)
    }

    function xo() {
      null === Uj || null === mJ || mJ.isStopped || ij || null !== sK || null === PJ || (sK = Uj(PJ, Qo, Mo().follow))
    }

    function qo() {
      var ss, ws, Gs;
      return null !== (ss = null === (ws = rJ) || void 0 === ws || null === (Gs = ws.textures) || void 0 === Gs ? void 0 : Gs.files()) && void 0 !== ss ? ss : null
    }

    function ko(ss) {
      Mo().follow((ws => {
        null !== ws && Promise.all([Promise.all([Gs.e(265), Gs.e(59)]).then((() => Gs(58485))), (0, fc.K)()]).then((ss => {
          let [{
            followPagePackFiles: Gs
          }, us] = ss;
          const ns = null === us || (0, Gu.q)(us) ? "webgl" : us.backend;
          Gs(ws, Sc.f, ns, (ss => {
            Sc.f.setPageFiles(ss)
          }), Qo)
        }), (ws => {
          console.warn(`${NE} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, ws), ss()
        }))
      }))
    }

    function Qo(ss, ws) {
      console.warn(`${NE} ${ss}`, ws)
    }

    function Mo() {
      return gJ ??= new ZE({
        load: ss => Promise.all([Gs.e(265), Gs.e(75)]).then((() => Gs(58491))).then((ws => {
          let {
            startPageTexturePackFeed: Gs
          } = ws;
          return Gs(Qo, ss)
        })),
        store: qG.e,
        Qo: ss => {
          eJ.then((() => {
            (0, Du.reportTexturePackFeedLoadFailure)(ss, FJ)
          }))
        }
      }), gJ
    }
    const Co = ss => Mo().follow(ss);

    function mo() {
      return Mo().loaded()
    }
    const go = function(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          ns = 0;
        return async function(cs, Es) {
          let Ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const bs = ++ns,
            os = us() + ws,
            Zs = await
          function(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((us => {
              const ns = setTimeout((() => {
                us(null), ss.then((ss => {
                  null !== ss && (ss.joinedWithout(), Gs(ss))
                }))
              }), ws);
              ss.then((ss => {
                clearTimeout(ns), us(ss)
              }))
            }))
          }(ss(cs), ws, (ss => {
            bs === ns && Ks() && Es(ss, us() + ws).catch((ss => {
              Gs("the texture pack step after the join failed", ss)
            }))
          }));
          return null === Zs ? null : Es(Zs, os)
        }
      }((ss => (0, Hw.l)(ss) ? Mo().request() : Mo().forJoin()), oE.e, Qo),
      ro = function(ss, ws) {
        let Gs = !1;
        return {
          setGamePackConfirm: ss => {
            Gs = null !== ss, ws(ss)
          },
          packStep: (ws, us, ns) => ss(ws, us, (() => Gs && ns()))
        }
      }(go, (ss => {
        Mo().setGamePackConfirm(ss)
      }));

    function Do(ss) {
      ro.setGamePackConfirm(ss)
    }

    function yo() {
      if (ij || null !== Qj || null === Pj || null === kj) return;
      const {
        backend: ss,
        canvas: ws,
        fallbackReason: Gs,
        adapterVendor: us
      } = kj, ns = Pj;
      Pj = null;
      try {
        Qj = ns({
          backend: ss,
          canvas: ws,
          fallbackReason: Gs,
          adapterVendor: us,
          joinedGame: () => ij ? null : OK,
          canSend: () => !ij && null !== OK && OK.conn === VK,
          inGame: zo,
          shaderPackReach: () => {
            var ss, ws;
            return null !== (ss = null === (ws = cK) || void 0 === ws ? void 0 : ws.reachInJoinedGame()) && void 0 !== ss ? ss : null
          },
          Jq: () => wK,
          msaa: () => qj > 1,
          writeCmd: (ss, ws, Gs) => null !== PJ && PJ(ss, ws, Gs),
          takeFailedMeshJobs: () => {
            var ss, ws;
            return null !== (ss = null === (ws = LJ) || void 0 === ws ? void 0 : ws.takeFailedMeshJobs()) && void 0 !== ss ? ss : 0
          },
          readLoadCounts: ss => {
            var ws, Gs;
            return null !== (ws = null === (Gs = mJ) || void 0 === Gs ? void 0 : Gs.readLoadCounts(ss)) && void 0 !== ws && ws
          },
          mainStalled: (ss, ws, Gs, us) => {
            (0, Du.reportMainStall)(ss, ws, Gs, us, FJ)
          },
          cV: ss => {
            var ws, Gs, us;
            return null !== (ws = null === (Gs = Kj) || void 0 === Gs || null === (us = Gs.cV) || void 0 === us ? void 0 : us.call(Gs, ss)) && void 0 !== ws ? ws : -1
          }
        })
      } catch (cs) {
        console.error(`${NE} the frame telemetry didn't start`, cs)
      }
    }

    function Fo(ss, ws) {
      try {
        var Gs, us, ns;
        const cs = cj && null !== (Gs = null === (us = mJ) || void 0 === us || null === (ns = us.lastHeader) || void 0 === ns ? void 0 : ns.renderPending) && void 0 !== Gs ? Gs : 0;
        (0, hn.j)(ws, ss, zo() && !(null !== wE), cs)
      } catch (cs) {
        (0, hn.F)(), console.error(`${NE} the quality steps stopped`, cs)
      }
    }

    function zo() {
      return null !== OK && Rj === OK && !ij
    }

    function Oo(ss) {
      const ws = Qj;
      Qj = null;
      try {
        null === ws || void 0 === ws || ws.stop()
      } catch {}
      console.error(`${NE} the frame telemetry threw: it stops`, ss)
    }

    function Io(ss) {
      var ws, Gs, us, ns;
      if ((0, ic.e)().fire(ss), "message" === ss.type) {
        if (lK++, ss.Go === VG.Vc.ERROR && null !== eK) {
          var cs;
          const {
            text: ws,
            dropsCache: Gs
          } = (0, Gw.l)((new TextDecoder).decode(ss.payload));
          wj ||= Gs, (null === (cs = XK) || void 0 === cs ? void 0 : cs.conn) === ss.conn && (Gj = ws)
        } else if (ss.Go === LG.cc.ResumeComplete) {
          var Es;
          vK = ss.conn, ss.conn === pK && (pK = 0, VK = LK.has(ss.conn) ? 0 : ss.conn), null === (Es = RK) || void 0 === Es || Es.resume.onResumeComplete(ss.conn)
        }
        return
      }
      ss.phase === VG.G.Left ? CK = ss.conn : ss.phase === VG.G.Activated && (null === (ws = XK) || void 0 === ws ? void 0 : ws.conn) === ss.conn ? XK.activated = !0 : ss.phase === VG.G.Resumed ? function(ss) {
        var ws, Gs;
        YK = ss;
        const us = RK;
        if (null === us || 0 === us.heldConn || (null === (ws = hJ) || void 0 === ws ? void 0 : ws.conn) !== ss || !hJ.resume || null === tK) return;
        console.info(`${NE} the game resumed on conn ${ss}, waiting for its InitialInfo`);
        const ns = us.heldConn;
        us.heldConn = 0, hJ.resume = !1, tK.conn = ss, (null === (Gs = hK) || void 0 === Gs ? void 0 : Gs.conn) === ns && (hK = {
          conn: ss,
          info: hK.info
        }), fw.e.apply({
          shopInfo: null,
          _shopVersion: Tw.e
        })
      }(ss.conn) : ss.phase === VG.G.Held ? function(ss) {
        var ws;
        const Gs = RK,
          us = null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.pendingHold) && void 0 !== ws ? ws : null;
        if (null !== Gs && null !== us && us.conn === ss) return Gs.pendingHold = null, Gs.heldConn = ss, YK = 0, console.warn(`${NE} the core holds the game, reconnecting`), void Gs.resume.onDropped(us.token);
        if (ss === YK) {
          YK = 0;
          const ws = mJ;
          null === ws || ws.isStopped || (console.info(`${NE} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), no(ws, "close", ss))
        }
      }(ss.conn) : ss.phase === VG.G.Closed && (null === (Gs = RK) || void 0 === Gs || null === (us = Gs.pendingHold) || void 0 === us ? void 0 : us.conn) === ss.conn && (RK.heldConn === ss.conn ? function(ss) {
        const ws = ss.heldConn,
          Gs = ss.dropCode;
        ib(ss, "refused"), console.info(`${NE} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Xb(ws, !1), Hb(ws, Gs, "", !0)
        }))
      }(RK) : RK.pendingHold = null), ss.phase !== VG.G.Held && ss.phase !== VG.G.Left && ss.phase !== VG.G.Closed || (LK.add(ss.conn), ss.conn === VK && (VK = 0));
      const Ks = Object.keys(VG.G).find((ws => VG.G[ws] === ss.phase)),
        bs = 0 === ss.code ? "" : ` (code ${ss.code})`;
      console.info(`${NE} conn ${ss.conn}: ${null!==Ks&&void 0!==Ks?Ks:ss.phase}${bs}, ${lK} raw messages so far`), (null === (ns = OK) || void 0 === ns ? void 0 : ns.conn) !== ss.conn || ss.phase !== VG.G.Left && ss.phase !== VG.G.Closed || mb(null), TK !== ss.conn || ss.phase !== VG.G.Left && ss.phase !== VG.G.Closed || (TK = null, null === OK && null === eK && tc.d.setGame(void 0));
      for (const Zs of [...nj]) try {
        Zs(ss.conn, ss.phase, ss.code)
      } catch (os) {
        (0, pG.n)(os, `${NE} a connection listener threw`)
      }
    }
    const eo = 9e4,
      Bo = 1e3;

    function Ho() {
      (0, fc.p)(), fj.forget(), null === OK && null === eK || (0, Wu.f)(), queueMicrotask((() => {
        oo(), (0, Du.flushCrashReports)(Pw.c).then(Pw.i, Pw.i)
      }))
    }

    function To() {
      const ss = mJ;
      null === ss || ss.isStopped || null === hJ || QK || !ss.hasPendingCommands() || So(ss, !1, "budget")
    }

    function ho(ss) {
      var ws;
      const Gs = OK;
      ss.persisted || null === Gs || (null === (ws = hJ) || void 0 === ws ? void 0 : ws.conn) !== Gs.conn || hJ.left || Gs.leave()
    }

    function So(ss, ws, us) {
      let ns = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const Es = QK;
      QK = !0;
      try {
        const Ks = ss.rings.net.cursor >= uJ;
        Ks && "all" !== us && !document.hidden && oZ("backlog", `a shown tab's net-in is ${ss.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ss, ws, us, ns, cs, Es) {
          var Ks, bs, os, Zs, Us;
          if (ij) return !1;
          const Ps = performance.now();
          if (lZ(ss, Ro), ij || ss.isStopped) return !1;
          nZ() && KK("modelsIn");
          Ab(), oK = performance.now();
          const xs = oK;
          CK = null, mK = !1, (0, Ys.P)(), null === (Ks = NJ) || void 0 === Ks || Ks.beforeFrame(), An(oK, ss), (0, Ys.G)(oK, Wo), kK = !0;
          const ks = ws && uZ();
          let Ms;
          try {
            Ms = ss.frame(oK, ks, us)
          } finally {
            kK = !1
          }
          if (!Ms) return !1;
          const ls = ss.lastFrameKind;
          null === (bs = lj) || void 0 === bs || bs.frame(ss, ls, {
            enteredMs: Ps,
            coreStartMs: xs,
            raf: cs,
            nested: Es,
            skippedAnimationFrames: MK
          }), Es || (MK = 0);
          xj.observe(null !== (os = null === (Zs = ss.lastHeader) || void 0 === Zs ? void 0 : Zs.chunksCancelled) && void 0 !== os ? os : 0);
          const Cs = (0, UG.d)(ls);
          (function(ss) {
            null !== CE && CE.afterFrame(performance.now(), ss)
          })(Cs), null === (Us = Cj) || void 0 === Us || Us.frame(ss, oK), ws && (Lj = Cs);
          Cs && ((0, JG.b)(oK), Hj.frame(oK), Yj.end());
          if (null !== Qj) try {
            Qj.frameRan(ss, oK, performance.now(), ls)
          } catch (gs) {
            Oo(gs)
          }
          "drawn" === ls && GZ() && function() {
            for (const ss of [...Yc]) ss()
          }();
          ss.forEachNetOut(cZ);
          const ms = hJ;
          null !== CK && (null === ms || void 0 === ms ? void 0 : ms.conn) === CK && EZ(ms, uw.o);
          wZ(ss), Wj.watching && function(ss) {
            const ws = Wj.frame(Rj, ss.headerWord(LG.L.LoadSteps));
            if (null === ws) return;
            setTimeout((() => {
              OK === ws && Rj !== ws && (0, qs.v)()
            }), 0)
          }(ss);
          (function(ss) {
            const ws = 0 !== (ss.headerWord(LG.L.LoadSteps) & LG.Y.JoinPreload);
            ws !== HK && (HK = ws, (0, Du.setCrashAdPreload)(ws), (0, eu.X)())
          })(ss), ws && (! function(ss) {
            var ws, us, ns, cs, Es;
            if (null === OK || !uZ()) return;
            const Ks = ss.headerWord(LG.L.LoadSteps);
            null === Bj || Rj === OK && !Bj.frame(oK, 0 !== (Ks & LG.Z.TerrainDrawn)) || (Bj = null);
            if (0 === (Ks & LG.Y.PlayerBound)) return;
            const bs = ss.lastHeader,
              os = !cj || 0 === (null === bs || void 0 === bs ? void 0 : bs.renderPending);
            !yj && os && (yj = !0, performance.mark(wJ));
            if (Rj === OK) return;
            const Zs = null !== (ws = null === bs || void 0 === bs ? void 0 : bs.firstView) && void 0 !== ws ? ws : VG.db.NotYet;
            if (cj && Zs === VG.db.NotYet) return void(0, au.p)();
            if (Dj && (!0 !== (null === (us = (0, as.h)()) || void 0 === us ? void 0 : us.isSessionLive) || !os)) return;
            var Us;
            Rj = OK, Yj.shown(), cj && null !== tK && (0, Ec.d)(tK.game, null !== (Us = ss.firstViewTerrainCodes()) && void 0 !== Us ? Us : []);
            const Ps = OK;
            if (setTimeout((() => {
                if (OK === Ps) {
                  const ss = performance.now();
                  (0, au.m)((() => {
                    OK === Ps && (0, qs.r)(ss)
                  }))
                }
              }), 0), null === (ns = cK) || void 0 === ns || ns.playable(), function() {
                clearTimeout(TJ), TJ = setTimeout((() => {
                  zo() && gZ((ss => {
                    let {
                      prefetchWorldgenWorker: ws
                    } = ss;
                    ws()
                  }))
                }), ZJ)
              }(), DG(Ps, rZ), Dj) return;
            Dj = !0, Tj.done(), Hj.shown(), performance.mark(uE.d), null === (cs = Cj) || void 0 === cs || cs.view(), (0, cn.p)("render") && Promise.all([Gs.e(101), Gs.e(63)]).then((() => Gs(6871))).then((ss => {
              let {
                renderDebugPlayable: ws
              } = ss;
              ws()
            }), (ss => {
              console.warn("The render debug topic didn't load", ss)
            }));
            const xs = Math.round(performance.now()),
              ks = ss.readViewQueuedPrograms();
            null !== ks && (0, qs.N)("wasm_view_links", xs, (0, Qs.Hb)(ks));
            const Ms = null === ej || null === Oj ? 0 : Math.max(0, Oj - ej),
              ls = null === ej ? null : Math.max(0, xs - ej),
              Cs = cj ? ss.readFirstViewWait(Ms, null !== ls && void 0 !== ls ? ls : 0) : null;
            null !== Cs && (0, qs.J)(Cs);
            let ms = null;
            if (cj && Zs !== VG.db.Drawn) {
              const ws = Zs === VG.db.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Gs
                } = Ao(ss);
              if (console.warn(`${NE} playable at ${xs} ms on the first view's ${ws} backstop, ${Gs}: it wasn't drawn whole in time`), ms = {
                  backstop: ws,
                  cause: Gs
                }, (0, qs.N)("wasm_view_backstop", xs, `${ws}:${Gs}`), "long" === ws) {
                var gs, rs;
                const ws = null !== (gs = null === (rs = tK) || void 0 === rs ? void 0 : rs.game) && void 0 !== gs ? gs : "";
                Bj = new Vu.e((() => {
                  const {
                    cause: Gs,
                    census: us
                  } = Ao(ss);
                  (0, Du.reportFirstViewNoTerrain)(ws, Gs, us, FJ), (0, pw.q)("noTerrain")
                }))
              }
            } else console.info(`${NE} playable at ${xs} ms${cj?"":" (no renderer)"}`);
            null === (Es = lj) || void 0 === Es || Es.playable({
              at: xs,
              sinceBoundMs: ls,
              rendererBound: cj,
              shownBy: ms
            }), setTimeout(Zj, 0), (0, dw.c)().catch((ss => {
              console.error(`${NE} item sprites didn't load, so item particles show the missing texture`, ss)
            })), Fc.e.warm()
          }(ss), Cs && null !== OK && 0 !== (ss.headerWord(LG.L.LoadSteps) & LG.Z.MeshLanded) && (Vj = OK), (0, zc.i)(null !== OK && Vj === OK && Rj !== OK), (0, zc.m)(null !== OK));
          (0, cu.L)(ss, {
            worldgen: tJ,
            mesh: LJ
          }),
          function(ss) {
            ss.forEachEvent(sc);
            for (const ws of dn) try {
              (0, Yn.b)(ws)
            } catch (gs) {
              if ((0, pG.i)(gs)) {
                ss.crashOn(cu.m, gs);
                break
              }
              console.error(`${fn} an input action listener threw`, gs)
            }
            dn.length = 0
          }(ss), ns && (0, ZG.c)();
          return !ss.isStopped
        }(ss, ws, "all" === us || Ks, ns, "animationFrame" === cs && !Es, Es)
      } finally {
        QK = Es, Es || (UK = performance.now(), lb())
      }
    }

    function to(ss) {
      console.error(`${NE} a frame-start listener threw`, ss)
    }

    function Ro() {
      var ss, ws, Gs, us;
      null === (ss = AJ) || void 0 === ss || ss.drain(PJ, xJ), null === (ws = GK) || void 0 === ws || ws.drain(PJ), null === (Gs = uK) || void 0 === Gs || Gs.drain(performance.now()), oj(PJ), null === (us = sK) || void 0 === us || us.drain()
    }

    function Wo(ss) {
      console.error(`${NE} a before-frame listener threw`, ss)
    }

    function Vo(ss) {
      var ws, Gs;
      const us = mJ;
      if (null === us) return;
      if (vo()) return void Hj.shown();
      const ns = Hj.end(ss, performance.now());
      if (null === ns) return;
      const {
        cause: cs,
        census: Es,
        loadSteps: Ks
      } = Ao(us), bs = {
        cause: cs,
        bound: 0 !== (Ks & LG.Y.PlayerBound),
        preload: 0 !== (Ks & LG.Y.JoinPreload),
        startupLoaded: uZ(),
        renderPending: null !== (ws = null === (Gs = us.lastHeader) || void 0 === Gs ? void 0 : Gs.renderPending) && void 0 !== ws ? ws : 0,
        wait: us.readFirstViewWait(0, 0),
        canvasEmpty: null !== kj && (0, Lu.g)(kj.element, kj.canvas)
      };
      bs.bound && null === bs.wait && console.warn(`${NE} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Du.reportFirstViewUnshown)(tj, ns, bs, Es, FJ), "hidden" !== ss && "pagehide" !== ss || (0, Du.flushCrashReports)(Pw.c)
    }

    function Lo() {
      document.hidden ? (vj = !0, Vo("hidden")) : Hj.pageShown(performance.now())
    }

    function po() {
      Vo(document.hidden ? "hidden" : "pagehide")
    }

    function vo() {
      var ss;
      return !0 === (null === (ss = mJ) || void 0 === ss ? void 0 : ss.isStopped) || ij || (0, fc.b)()
    }

    function Yo() {
      var ss, ws, Gs;
      return null !== (ss = null !== (ws = null === (Gs = tK) || void 0 === Gs ? void 0 : Gs.game) && void 0 !== ws ? ws : BK) && void 0 !== ss ? ss : ""
    }

    function ao() {
      hj || (hj = !0, Tj.start(performance.now(), document.hidden, OJ && null !== mJ ? "core_ready" : "boot") && (Sj = !0, document.addEventListener("visibilitychange", No), window.addEventListener("pagehide", Xo), Nj && (bs.j.subscribe("leftPlayPage", (() => {
        fo("left")
      })), bs.j.subscribe("joinFailed", (() => {
        Tj.done()
      }))), (0, Du.warmCrashCounts)()))
    }

    function fo(ss) {
      var ws, Gs;
      if (vo() || "left" !== ss && Nj && !(0, Ju.f)(window.location.pathname)) return void Tj.done();
      const us = performance.now(),
        ns = Tj.end(ss, us);
      if (null === ns) return;
      const cs = null !== (ws = null === (Gs = (0, Us.b)()) || void 0 === Gs ? void 0 : Gs.endedAt) && void 0 !== ws ? ws : null,
        Es = (0, Us.e)() ? "showing" : null !== cs && cs >= us - ns.waitedMs ? "shown" : "none";
      (0, Du.reportBootUnshown)(Yo(), ns, {
        matchmaking: (0, Xw.b)(),
        pack: (0, ks.b)(),
        videoAd: Es
      }, FJ), "hidden" !== ss && "pagehide" !== ss || (0, Du.flushCrashReports)(Pw.c)
    }

    function No() {
      document.hidden ? fo("hidden") : Tj.pageShown(performance.now())
    }

    function Xo() {
      fo(document.hidden ? "hidden" : "pagehide")
    }

    function Ao(ss) {
      const ws = (0, as.h)(),
        Gs = (0, as.r)(),
        us = null === ws || null === Gs ? null : Gs.readDrawCensus(ws.api),
        ns = ss.headerWord(LG.L.LoadSteps);
      return {
        cause: (0, Vu.l)(ns, us),
        census: us,
        loadSteps: ns
      }
    }
    const io = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function sZ(ss) {
      return Object.entries(io).filter((ws => {
        let [Gs] = ws;
        return 0 !== (ss & LG.Z[Gs])
      })).map((ss => {
        let [, ws] = ss;
        return ws
      }))
    }

    function wZ(ss) {
      var ws;
      if (Dj) return void
      function(ss) {
        var ws;
        const Gs = !0 === (null === (ws = XK) || void 0 === ws ? void 0 : ws.activated) ? XK.join : null,
          us = zj.take(ss.headerWord(LG.L.LoadSteps), {
            activated: Gs,
            joining: eK,
            joined: null !== OK
          });
        if (0 === us) return;
        const ns = performance.now();
        for (const cs of sZ(us))(0, qs.D)(cs, ns)
      }(ss);
      if (null === Oj && uZ() && (Oj = performance.now()), null === OK || 0 === (ss.headerWord(LG.L.LoadSteps) & LG.Y.PlayerBound) ? ej = null : ej ??= performance.now(), null === eK && null === OK) return;
      null === Oj || Ij || (Ij = !0, (0, qs.N)("wasm_startup_loaded", Oj));
      let Gs = 0;
      null !== OK ? Gs = -1 : !0 === (null === (ws = XK) || void 0 === ws ? void 0 : ws.activated) && (Gs = ~LG.Z.TerrainDrawn);
      const us = ss.headerWord(LG.L.LoadSteps) & Gs & ~Fj;
      if (0 === us) return;
      Fj |= us;
      const ns = performance.now();
      0 !== (us & LG.Z.PlayerChunk) && (Tj.done(), Hj.playerChunk(ns, document.hidden), tj = Yo(), (0, Du.warmCrashCounts)());
      for (const cs of sZ(us))(0, qs.N)(cs, ns)
    }

    function GZ() {
      return cj && uZ()
    }

    function uZ() {
      return nK && nZ()
    }

    function nZ() {
      return null === AJ || AJ.startupDone
    }

    function cZ(ss, ws) {
      const Gs = hJ;
      (null === Gs || void 0 === Gs ? void 0 : Gs.conn) === ss ? EZ(Gs, ws) : DK++
    }

    function EZ(ss, ws) {
      const {
        ws: Gs
      } = ss;
      return Gs.readyState === WebSocket.OPEN ? (Gs.send(ws), !0) : Gs.readyState === WebSocket.CONNECTING && ss.pendingBytes + ws.byteLength <= KJ ? (ss.pending.push(ws.slice()), ss.pendingBytes += ws.byteLength, !0) : (DK++, !1)
    }

    function JZ() {
      return null !== OK && GZ()
    }

    function KZ() {
      var ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms;
      ij = !0, pj.stop(), Yj.end(), (0, qE.endLookDebugTake)(), CE = null, db(), (0, Ys.N)().unlockPointer(), (0, Ys.K)(null), null === (ss = XJ) || void 0 === ss || ss(), XJ = null, null === (ws = (0, as.r)()) || void 0 === ws || ws.followCursorAim(null), (0, ZG.F)(), (0, as.g)(), yJ.stop(), null === (Gs = gj) || void 0 === Gs || Gs(), gj = null, null === (us = rj) || void 0 === us || us(), rj = null, null === (ns = Qj) || void 0 === ns || ns.stop(), Qj = null, null === (cs = Mj) || void 0 === cs || cs.stop(), Mj = null, (0, fu.t)(null), null === (Es = SJ) || void 0 === Es || Es(), SJ = null, null === (Ks = tJ) || void 0 === Ks || Ks.stop(), tJ = null, null === (bs = LJ) || void 0 === bs || bs.stop(), LJ = null, null !== (os = rJ) && void 0 !== os && null !== (Zs = os.textures) && void 0 !== Zs && Zs.assets && (0, Tc.l)(null), null === (Us = rJ) || void 0 === Us || Us.stop(), rJ = null, DJ = null;
      const ls = pJ;
      pJ = null, ls && (ls.stop(), MZ(ls)), null === (Ps = GK) || void 0 === Ps || Ps.dispose(), GK = null, null === (xs = uK) || void 0 === xs || xs.dispose(), uK = null, AJ = null, null === (qs = iJ) || void 0 === qs || qs(), iJ = null, null === (ks = fJ) || void 0 === ks || ks(), fJ = null, null !== qK && (clearTimeout(qK), qK = null), null === (Qs = NJ) || void 0 === Qs || Qs.stop(), NJ = null, xb(), tc.d.release(), vb();
      const Cs = sK;
      sK = null;
      try {
        null === Cs || void 0 === Cs || Cs.dispose()
      } catch (ms) {
        console.warn(`${NE} the sky's images didn't release`, ms)
      }(0, Oc.g)(null), null === (Ms = lJ) || void 0 === Ms || Ms.pagePreviews().endSession(null === (0, Sw.m)())
    }

    function jZ(ss, ws) {
      var Gs, us;
      const ns = null !== (Gs = null === (us = pJ) || void 0 === us ? void 0 : us.details()) && void 0 !== Gs ? Gs : {},
        cs = ss.site === AE || ss.site === dE || ss.site === Du.RENDER_RELOAD_SITE || ss.site === iE ? ss.error instanceof WebAssembly.RuntimeError || ss.error instanceof dG.e : !(0, Gu.w)(ss.error) && (0, cu.H)(ss);
      cs && ss.error instanceof Error && (0, Sw.N)(ss.error);
      const Es = cs || ss.site === cu.v ? (0, Du.readTrap)(ss.error) : null,
        Ks = null !== Es && (0, YG.f)(Es.kind, Es.refusedBytes) ? Es.refusedBytes : 0,
        bs = (0, Cu.l)(),
        os = null === vJ ? (0, rc.o)(function() {
          try {
            return (0, Sw.r)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Ks, bs) : vJ.ceilingMayRefuse(Ks, bs),
        Zs = Ks > 0 && !os && Uo() && !(0, fc.b)() ? (0, Cu.p)() : void 0;
      var Us;
      if (KZ(), (0, fc.b)()) return fj.releaseNow(), console.warn(`${NE} the session stopped at ${ss.site} as the page reloads`, ss.error), void((0, Gu.w)(ss.error) || (null === (Us = ss.header) || void 0 === Us ? void 0 : Us.lastError) === VG.M.CoreBusy || (0, Du.reportStoppedCore)(ss, ws, Es, {
        memoryDetails: ns,
        memoryStep: Zs
      }));
      (0, Du.showCrash)(ss, ws, Es, {
        memoryDetails: ns,
        memoryStep: Zs
      })
    }

    function bZ(ss) {
      var ws, Gs;
      let {
        text: us,
        reload: ns,
        stillBlocked: cs
      } = ss;
      if (dj) return;
      dj = !0, Tj.done(), (0, eu.gb)(), null === (ws = iK) || void 0 === ws || ws.abort(), iK = null, tc.d.release();
      const Es = Nj ? null !== (Gs = us.cancel) && void 0 !== Gs ? Gs : "general:back" : null;
      !async function(ss, ws, Gs) {
        let us = ss;
        for (; await Iw(us) && ws;) {
          if (null === Gs || kG(!1) || kG(!0)) return void(0, Pw.i)();
          us = Gs
        }
        Nj && (0, Pw.f)("/")
      }({
        ...us,
        cancel: Es
      }, ns, null === cs ? null : {
        ...cs,
        cancel: Es
      })
    }

    function oZ(ss, ws) {
      const Gs = performance.now();
      return !(Gs - gK[ss] < jJ) && (gK[ss] = Gs, console.warn(`${NE} ${ws}`), !0)
    }

    function ZZ(ss) {
      const {
        input: ws,
        net: Gs,
        worker: us
      } = ss.rings, ns = ss.optionsDropped, cs = ws.dropped + ns + Gs.dropped + us.dropped + DK;
      cs !== rK && oZ("dropped", `${cs} records dropped so far (input ${ws.dropped}, options ${ns}, net ${Gs.dropped}, worker ${us.dropped}, net-out ${DK})`) && (rK = cs)
    }

    function UZ() {
      var ss, ws;
      const Gs = (0, Iu.g)();
      if (null === Gs) return null;
      const us = (0, Ru.r)(Gs);
      return {
        ...us,
        horizontal: Math.min(us.horizontal, null !== (ss = null === (ws = pJ) || void 0 === ws ? void 0 : ws.shedDistanceInUse()) && void 0 !== ss ? ss : 1 / 0)
      }
    }
    const PZ = new WeakSet;

    function xZ(ss) {
      var ws, Gs;
      return {
        samples: cj ? qj : null,
        sunShadows: ss,
        renderDistance: null !== (ws = null === (Gs = UZ()) || void 0 === Gs ? void 0 : Gs.horizontal) && void 0 !== ws ? ws : null
      }
    }

    function qZ(ss) {
      BK = ss, (0, eu.X)()
    }

    function kZ() {
      var ss, ws, Gs;
      const us = UZ();
      return {
        ...null === (ss = pJ) || void 0 === ss ? void 0 : ss.pageKillSnapshot(),
        renderDistance: null !== (ws = null === us || void 0 === us ? void 0 : us.horizontal) && void 0 !== ws ? ws : null,
        renderDistanceVertical: null !== (Gs = null === us || void 0 === us ? void 0 : us.vertical) && void 0 !== Gs ? Gs : null,
        chunkCap: YJ,
        budgetBasis: aJ,
        renderBackend: (0, fc.D)(),
        adPreload: HK,
        ...(0, Bu.d)(BK)
      }
    }

    function QZ() {
      var ss, ws, Gs, us;
      if (null === pJ) return {};
      const ns = null !== (ss = null === (ws = kj) || void 0 === ws ? void 0 : ws.canvas) && void 0 !== ss ? ss : null;
      return {
        ...pJ.pageKillSnapshot(),
        renderBackend: (0, fc.D)(),
        canvasW: null !== (Gs = null === ns || void 0 === ns ? void 0 : ns.width) && void 0 !== Gs ? Gs : null,
        canvasH: null !== (us = null === ns || void 0 === ns ? void 0 : ns.height) && void 0 !== us ? us : null,
        canvasMP: null === ns ? null : Math.round(ns.width * ns.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === ns ? null : qj
      }
    }

    function MZ(ss) {
      var ws;
      console.info(`${NE} wasm memory at the session's end`, ss.details());
      const {
        wasmMainMiB: Gs,
        wasmWorkersMiB: us,
        peakStoredChunks: ns
      } = ss.pageKillSnapshot(), cs = navigator.deviceMemory;
      (0, MG.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: Gs,
        wasmWorkersMiB: us,
        peakStoredChunks: ns
      }, {
        client: "wasm",
        renderBackend: null !== (ws = (0, fc.D)()) && void 0 !== ws ? ws : "none",
        os: (0, Hu.getOperatingSystem)(),
        deviceMemory: String(null !== cs && void 0 !== cs ? cs : "unreported")
      })
    }

    function lZ(ss, ws) {
      if (!ss.isStopped) try {
        ws()
      } catch (Gs) {
        ss.crash(cu.z, Gs)
      }
    }

    function CZ() {
      return RJ ??= Gs.e(93).then((() => Gs(58494))).catch((ss => {
        throw RJ = null, ss
      })), RJ
    }
    async function mZ() {
      const {
        createWorldgenWorker: ss,
        worldgenWorkerReady: ws
      } = await CZ();
      return await ws(), ss
    }

    function gZ(ss) {
      var ws;
      null === (ws = RJ) || void 0 === ws || ws.then(ss, (() => {}))
    }
    const rZ = {
      joined: () => OK,
      halted: () => ij
    };

    function DZ() {
      return performance.now() - Math.max(UK, PK) >= bJ
    }

    function yZ(ss) {
      const ws = document.hidden || xK ? "all" : "budget";
      xK = !0;
      const Gs = So(ss, !1, ws);
      var us;
      Gs && (ZZ(ss), null === (us = pJ) || void 0 === us || us.afterFrame());
      return Gs
    }

    function FZ(ss) {
      ss.isStopped || 0 === ss.rings.net.cursor || DZ() && !yZ(ss) || ss.rings.net.cursor > 0 && performance.now() - PK >= bJ / 2 && function(ss) {
        qK ??= setTimeout((() => {
          qK = null, FZ(ss)
        }), bJ)
      }(ss)
    }

    function zZ(ss, ws) {
      return async function(ss, ws, Gs) {
        let {
          stop: us,
          stillWanted: ns,
          beforeReload: cs
        } = Gs;
        const Es = await (0, cc.j)(ss, {
          stillWanted: ns,
          beforeReload: async () => {
            us(), await Promise.all([(0, Du.flushCrashReports)(Pw.c), null === cs || void 0 === cs ? void 0 : cs()])
          },
          reload: Pw.i
        });
        return Es || ws(), Es
      }(ss, ws, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: KZ
      })
    }
    let OZ = !1;

    function IZ() {
      return OZ = !0, async function(ss, ws, us) {
        const {
          gamePackSource: ns
        } = await Gs.e(140).then((() => Gs(45333)));
        await ro.packStep(ss, ((Gs, cs) => Gs.packForGame(ss, ns(ws), cs, us)), us)
      }(...arguments)
    }

    function eZ(ss) {
      ! function(ss, ws) {
        ss((ss => {
          null === ss || void 0 === ss || ss.subscribe((ss => {
            let {
              pack: Gs,
              gameSource: us
            } = ss;
            ws(null === us || null === Gs ? null : {
              pack: Gs,
              source: "" === us ? null : us
            })
          }))
        }))
      }(Co, ss)
    }
    let BZ = !1,
      HZ = null,
      TZ = !1,
      hZ = !1;

    function SZ() {
      var ss;
      BZ || (BZ = !0, zw = (ss, ws) => (0, Mw.z)(lw.f.get().getCurrentLanguageCode(), ss, ws), Eb("play", Zw), (0, Ps.n)(new XZ), Ks.gameBridge.attach(ww), pZ().catch((() => {})), (0, as.u)((ss => {
        gw(ss.setTextHost)
      })), ss = WZ, sj.add(ss), function(ss) {
        for (const ws of EK) ss(ws);
        JK.add(ss)
      }((ss => {
        RZ(tZ[ss])
      })))
    }
    const tZ = {
      booted: cs.p.INITIALISE_NOA,
      texturesIn: cs.p.REGISTRATION,
      modelsIn: cs.p.SETUP_LIFEFORMS
    };

    function RZ(ss) {
      bs.j.bo("matchmakeAndPlayStepCompleted", {
        step: ss,
        totalSubSteps: 1
      })
    }

    function WZ(ss) {
      if (!TZ) return;
      const {
        gameNameWithVariation: ws,
        lobbyName: Gs
      } = (0, Ps.b)();
      if (ss.code === us.e.serverUpdating.code && !(0, Ps.h)()) return (new XZ).leaveLive(), void LZ(ws, Gs);
      Ws.e.leftGame(ws, ss.code), bs.j.bo("unwantedLeftGame", {
        reason: VZ(ss),
        requiresRefresh: ss.requiresRefresh,
        canReconnect: null !== ss.reconnect,
        automaticallyReconnect: ss.reconnecting,
        canPlayAgain: ss.canPlayAgain,
        gameNameWithVariation: ws,
        lobbyName: Gs,
        leaveCode: ss.code
      }), (new XZ).leaveLive()
    }

    function VZ(ss) {
      return null !== ss.reasonKey ? {
        translationKey: ss.reasonKey
      } : "gameOrPluginKick" === ss.name ? (0, ew.e)(ss.reason) : `You have disconnected from the server.\n${ss.reason}`
    }

    function LZ(ss, ws) {
      var us;
      us = (0, os.o)(ss, ws), Promise.resolve().then((() => Gs(1817))).then((ss => {
        let {
          navigatePreserveSearch: ws
        } = ss;
        ws(us)
      })).catch((ss => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ss), (0, Pw.f)(us)
      }))
    }

    function pZ() {
      return HZ ??= Promise.all([Gs.e(94), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(96), Gs.e(97), Gs.e(120), Gs.e(346), Gs.e(347), Gs.e(116), Gs.e(232), Gs.e(282), Gs.e(264), Gs.e(60)]).then((() => Gs(45292))).then((ss => {
        try {
          ss.attachPlayGameSources()
        } catch (ws) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", ws),
            function(ss) {
              eJ.then((ws => {
                null === ws || ws.isStopped || ij ? console.warn(`${NE} the play sources threw as they attached, after the client stopped`, ss) : jZ({
                  site: iE,
                  error: ss,
                  header: null
                }, FJ)
              }))
            }(ws), ws
        }
      }), (ss => {
        throw HZ = null, new as.c(ss)
      })), HZ
    }
    async function vZ(ss, ws) {
      SZ(), OZ = !0, TZ = !0;
      let Gs = {
          place: ss.place,
          matchedAt: ss.matchedAt
        },
        Es = ss.place.gameNameWithVariation;
      const Ks = (0, Us.e)();
      let bs = null;
      const os = await bb({
        matchmake: async () => {
          let ws = Gs;
          if (Gs = null, null === ws) {
            const Gs = await ss.rematch();
            if (Gs.isError()) throw bs = Gs.asError().forward(), new Error(Gs.asError().message);
            ws = {
              place: Gs.getValue(),
              matchedAt: performance.now()
            }
          }
          Es = ws.place.gameNameWithVariation, await (0, ks.e)();
          return {
            target: await (0, Ew.d)(ss.userContext, ws.place, mo(), Ks),
            matchedAt: ws.matchedAt,
            freshMs: Ew.c
          }
        },
        pageReady: pZ,
        onFailure: (ss, ws) => {
          null === bs && function(ss, ws) {
            Tj.done(), (0, Du.reportPageJoinFailure)(ss, FJ, ws)
          }(ss, {
            sinceJoinStartMs: ws,
            game: Es
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ss.userContext.invalidateTrafficCode(),
        signal: ws
      });
      switch (os.kind) {
        case "joined":
          if (Ks) {
            setTimeout((() => {
              hs.ready()
            }), 0);
            const {
              game: ss
            } = os;
            (0, Us.r)((() => {
              ss.endJoinAd() && ((0, qs.z)(), hs.adEnded())
            }))
          }
          return hZ || (hZ = !0, (0, ts.c)()), TZ ? (RZ(cs.p.CONNECT_TO_GAME_SERVER), RZ(cs.p.SHADER_PACK), function() {
            var ss, ws;
            return null !== (ss = null === (ws = cK) || void 0 === ws ? void 0 : ws.runsInJoinedGame()) && void 0 !== ss && ss
          }() && (0, Ss.reportShaderPackSession)(ss.userContext, Es).catch((ss => {
            console.error("Failed to report the shader pack session", ss)
          })), function() {
            const ss = function() {
              var ss, ws;
              return null !== (ss = null === (ws = cK) || void 0 === ws ? void 0 : ws.couldntRunInJoinedGame()) && void 0 !== ss ? ss : null
            }();
            null !== ss && (0, Ss.reportShaderPackCouldntRun)(ss)
          }(), ns.b.value(void 0)) : NZ("The server ended the game as it joined");
        case "failed":
          if (!os.reloading) {
            if (null !== bs) return bs;
            if ((os.error instanceof uw.s || os.error instanceof uw.e) && os.error.code === us.e.serverUpdating.code) {
              if (ws.aborted) return NZ("Left the game while it loaded");
              const {
                gameNameWithVariation: ss,
                lobbyName: Gs
              } = (0, Ps.b)();
              return LZ(ss, Gs), NZ("The server is updating")
            }
            return os.error instanceof Uw.c ? ns.b.errorWithCode(os.error.messageKey, cs.p.SHADER_PACK, {
              severity: "medium"
            }) : ns.b.errorWithCode(function(ss) {
              if (ss instanceof uw.B || ss instanceof ps.f) return ss.message;
              if (YZ(ss)) return (0, Gw.h)(ss.code, ss.serverText);
              return Gw.c
            }(os.error), cs.p.CONNECT_TO_GAME_SERVER, {
              error: aZ(os.error) ? os.error : void 0,
              severity: fZ(os.error),
              gameServerUnreachable: (0, nw.e)(os.error),
              joinFailure: (0, nw.k)(os.error),
              rematch: (0, Vs.e)(os.error),
              gameRefused: (0, Ls.d)(os.error)
            })
          }
          return NZ("Reloading into the new build");
        case "stopped":
          return NZ("The game client stopped, and shows why");
        case "Kc":
          return NZ("Left the game while it loaded")
      }
    }

    function YZ(ss) {
      return ss instanceof uw.s || ss instanceof uw.e && "attach" !== ss.stage
    }

    function aZ(ss) {
      return !(ss instanceof uw.B) && !YZ(ss) && void 0 === (0, nw.e)(ss)
    }

    function fZ(ss) {
      return YZ(ss) ? ss instanceof uw.e && (0, Gw.d)(ss.code).requiresRefresh ? "medium" : "low" : aZ(ss) || ss instanceof uw.B ? "medium" : "low"
    }

    function NZ(ss) {
      return ns.b.errorWithCode(ss, cs.p.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Kc: !0
      })
    }
    class XZ {
      leave(ss) {
        if ((0, vs.d)()) {
          var ws, Gs;
          if ((0, Es.e)()) return;
          (0, xs.e)(!0 === (null === (ws = (0, vs.k)()) || void 0 === ws || null === (Gs = ws.currentViewer) || void 0 === Gs ? void 0 : Gs.unsavedChanges), ss)
        } else this.leaveLive()
      }
      leaveLive() {
        var ss;
        OZ && (null === (ss = mo()) || void 0 === ss || ss.endGamePack());
        if (!TZ) return;
        TZ = !1, (0, Rs.d)();
        try {
          var ws;
          null === (ws = (0, as.r)()) || void 0 === ws || ws.clearWasmCameraScreen()
        } catch (us) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", us)
        }
        const {
          gameNameWithVariation: Gs
        } = (0, Ps.b)();
        try {
          Db()
        } finally {
          (0, Ps.q)({
            websocketUrl: null
          }), bs.j.bo("leaveGame", {
            gameNameWithVariation: Gs
          }), (0, Zs.I)()
        }
      }
      isReplay() {
        return (0, vs.d)()
      }
    }
  },
  45239: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      f: () => us,
      j: () => Ks,
      n: () => Es
    });
    const us = 12e4,
      ns = 3e4,
      cs = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ss => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        })
      };

    function Es(ss) {
      return `it sent no start within ${Math.round(ss)} ms`
    }
    class Ks {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cs;
        this.timeoutMs = ss, this.onTimeout = ws, this.now = Gs, this.visibility = us, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = us.listen((() => {
          this.onVisibility()
        })), us.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ss = this.step;
        return null === ss ? 0 : Math.min(this.now() - ss.at, ss.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ss = this.timeoutMs - this.counted;
        if (ss <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const ws = Math.min(ss, 5e3);
        this.step = {
          at: this.now(),
          ms: ws
        }, this.arm(ws, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ss, ws) {
        this.timer = setTimeout((() => {
          this.timer = null, ws()
        }), ss)
      }
    }
  },
  43916: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks
    });
    var us = Gs(418),
      ns = Gs(716);
    const cs = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Es = new Set(["creativeFlat", "skyGrid"]);

    function Ks(ss) {
      const ws = (0, us.ac)(ss);
      return "greenville" === ws ? !(0, us.Wb)(ss) : "classic" !== ws ? cs.has(ws) : !(0, ns.l)(ss) && !Es.has((0, us.Wb)(ss))
    }
  },
  41703: (ss, ws, Gs) => {
    function us(ss) {
      return "string" !== typeof ss || 2 !== ss.length && ":" !== ss[2] ? null : ss[0] + ss[1]
    }
    Gs.d(ws, {
      A: () => Ms,
      c: () => ls,
      e: () => Is,
      g: () => zs,
      h: () => Bs,
      i: () => Ts,
      k: () => Ks,
      n: () => Es,
      p: () => cs,
      s: () => es,
      t: () => Os,
      u: () => bs,
      y: () => Cs
    });
    const ns = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function cs(ss) {
      if (function(ss) {
          for (let ws = 0; ws < ns.length; ws++)
            if (ss === ns[ws]) return !0;
          return !1
        }(ss)) return !1;
      const ws = us(ss);
      return "op" === ws || "ep" === ws || "wi" === ws || "pp" === ws || "fp:call" === ss || "fp:t" === ss
    }

    function Es(ss) {
      return "fp" === us(ss) && !cs(ss)
    }

    function Ks(ss) {
      if ("string" !== typeof ss) return !1;
      return "o" === ss[0] && "p" === ss[1] && (2 === ss.length || ":" === ss[2]) || "fp:call" === ss || "2" === ss || "t" === ss || "a" === ss
    }

    function bs(ss, ws) {
      return `~${function(ss){return ss.length<2?ss:":"===ss[1]?ss[0]:ss[0]+ss[1]}(ws)}~${ss}`
    }
    const os = 200;

    function Zs(ss) {
      let ws = ss.length - 1;
      for (let Gs = 0; Gs < 2; Gs++) {
        const Gs = ws;
        for (; ws >= 0 && ss[ws] >= "0" && ss[ws] <= "9";) ws--;
        if (ws < 0 || ws === Gs || ":" !== ss[ws]) return -1;
        ws--
      }
      return ws + 1
    }

    function Us(ss) {
      return "unknown" === ss || Zs(ss) >= 0
    }

    function Ps(ss, ws) {
      return ss[ws] >= "\ud800" && ss[ws] <= "\udbff" && ws + 1 < ss.length && ss[ws + 1] >= "\udc00" && ss[ws + 1] <= "\udfff" ? 2 : 1
    }

    function xs(ss, ws, Gs) {
      return 2 === Gs ? 4 : ss[ws] <= "\x7f" ? 1 : ss[ws] <= "\u07ff" ? 2 : 3
    }

    function qs(ss, ws, Gs) {
      let us = 0;
      for (; us < ws;) {
        const ws = Ps(ss, us),
          ns = xs(ss, us, ws);
        if (ns > Gs) break;
        Gs -= ns, us += ws
      }
      return us
    }

    function ks(ss, ws) {
      let Gs = ws + 8;
      if (ws < ss.length && "-" === ss[ws]) Gs = ws + 1;
      else
        for (let us = ws; us < Gs; us++)
          if (us >= ss.length || !(ss[us] >= "0" && ss[us] <= "9" || ss[us] >= "a" && ss[us] <= "f")) return -1;
      return Gs < ss.length && " " === ss[Gs] ? Gs + 1 : -1
    }

    function Qs(ss, ws) {
      const Gs = ks(ss, ws),
        us = Gs < 0 ? -1 : ks(ss, Gs);
      return us < 0 ? null : {
        script: Gs,
        where: us
      }
    }

    function Ms(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof ss) return "t";
      const Gs = Qs(ss, 0);
      if (null === Gs || ss.length - Gs.where > os) return "t";
      let us = "";
      for (let os = Gs.where; os < ss.length; os++) us += ss[os];
      if (!Us(us)) return "t";
      let ns = 2;
      for (let os = 0; os < ss.length;) {
        const ws = Ps(ss, os);
        ns += xs(ss, os, ws), os += ws
      }
      if (ns <= ws) return `t ${ss}`;
      const cs = Zs(ss),
        Es = ws - 2 - (ss.length - cs);
      if (Es < Gs.where) return "t";
      const Ks = qs(ss, cs, Es);
      let bs = "t ";
      for (let os = 0; os < Ks; os++) bs += ss[os];
      for (let os = cs; os < ss.length; os++) bs += ss[os];
      return bs
    }
    const ls = 62;

    function Cs(ss) {
      let ws = "so:";
      const Gs = qs(ss, ss.length, ls - ws.length);
      for (let us = 0; us < Gs; us++) ws += ss[us];
      return ws
    }
    const ms = "BABYLON ",
      gs = "DECODE ",
      rs = "BABYLON@ ",
      Ds = "BABYLON~ ",
      ys = "BABYLON~@ ",
      Fs = "BABYLON+ ";

    function zs(ss) {
      return Cs(ms + ss)
    }

    function Os(ss) {
      return Cs(Ds + ss)
    }

    function Is(ss, ws) {
      return Cs(rs + ss + " " + ws)
    }

    function es(ss, ws) {
      return Cs(ys + ss + " " + ws)
    }

    function Bs(ss) {
      return Cs(gs + ss)
    }
    const Hs = ["1", "2+", "10+", "100+", "1000+"];

    function Ts(ss, ws) {
      return Cs(Fs + ss + " " + function(ss) {
        return Hs[ss >= 1e3 ? 4 : ss >= 100 ? 3 : ss >= 10 ? 2 : ss >= 2 ? 1 : 0]
      }(ws))
    }
  },
  45184: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    const us = {
      roomsPerServerMax: 30,
      timeForPlayerToConnect: 3e4,
      seatReservationSeconds: 15,
      healthWindowMs: 3e5,
      minAttemptsForRoomHealthWindow: 6,
      minAttemptsForServerHealthWindow: 20,
      minAttemptsForEmptyServerHealthWindow: 6,
      playerTimeoutThreshold: .8,
      gameServerMatchmakingHeartbeatInterval: 2e3,
      gameServerMatchmakingAnalyticsHeartbeatInterval: 1e4,
      SetRoomsHeartbeatBackoffMultiplier: 1.5,
      SetRoomsHeartbeatMaxInterval: 1e4,
      AnalyticsHeartbeatBackoffMultiplier: 1.2,
      AnalyticsHeartbeatMaxInterval: 3e4,
      defaultSubtractionFromMaxPlayersForSoftCap: 2,
      saveExpectedPlayersEvery: 1e4,
      unregisterFrozenGameServersIntervalMs: 1e3,
      gameServerFrozenThresholdMs: 3e4,
      matchmakingSkipsDrainingLobbies: !0,
      minNotDrainingShareToSkipDrainingLobbies: .5,
      drainingSessionLobbyFillMs: 3e5
    }
  },
  42776: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(3018);
    const ns = ["none", "idle", "now"];

    function cs() {
      const ss = () => (0, us.y)();
      return {
        memoryBytes: () => (0, us.r)().buffer.byteLength,
        reserveUpFront: ws => ss().sZ(ws),
        reserveAhead: ws => ss().Ao(ws),
        setCeiling: ws => {
          ss().wZ(ws)
        },
        lowWater: () => ns[ss().Lo()] ?? "none",
        stats: () => function(ss) {
          const ws = new Uint32Array((0, us.r)().buffer, ss, 17),
            Gs = ss => ws[ss] ?? 0,
            ns = ss => ({
              upFront: Gs(ss),
              ahead: Gs(ss + 1),
              onDemandInFrame: Gs(ss + 2),
              onDemand: Gs(ss + 3)
            });
          return {
            memoryBytes: Gs(0),
            initialBytes: Gs(1),
            liveBytes: Gs(2),
            peakLiveBytes: Gs(3),
            headroomBytes: Gs(4),
            unusedBytes: Gs(5),
            ceilingBytes: Gs(6),
            reservesRefused: Gs(7),
            grows: ns(8),
            grownBytes: ns(12),
            allocationsRefused: Gs(16)
          }
        }(ss().GZ()),
        takeBallast: () => ss().uZ(),
        takePressure: () => ss().cZ()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);