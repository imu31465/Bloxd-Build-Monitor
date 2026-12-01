export const id = 77;
export const ids = [77, 133, 134, 155];
export const modules = {
  42140: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      f: () => Kx
    });
    const rx = "The world isn't loaded, so no blocks can be seen.",
      Kx = "The world isn't loaded, so nothing in it can be seen."
  },
  5835: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Dx
    });
    var rx = Ox(17),
      Kx = Ox(21),
      hx = Ox(1499),
      cx = Ox(4160);
    const Jx = 3e4,
      tx = 1e3;

    function Sx() {
      return "visible" === document.visibilityState && "inGame" === rx.b.get("gameState") && (0, hx.z)()
    }

    function Dx(xx, Hx) {
      (0, cx.r)() || function(xx, Hx, Ox) {
        let rx = 0;
        const Kx = setInterval((() => {
          Hx() && (rx += tx, rx >= xx && (clearInterval(Kx), Ox()))
        }), tx)
      }(Jx, Sx, (() => {
        Hx().then((() => {
          xx(`saved for the player after ${Jx/1e3} s of play`), (0, cx.F)(), Kx.j.ao("chat", {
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
  35814: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return 0 === xx.length ? 0 : xx[Math.min(xx.length - 1, Math.floor(Hx * xx.length))]
    }

    function Kx(xx) {
      return xx.toFixed(1)
    }
    Ox.d(Hx, {
      e: () => Kx,
      h: () => rx
    })
  },
  40295: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Sx,
      i: () => Dx,
      j: () => ax,
      k: () => Tx,
      o: () => fx
    });
    var rx = Ox(5835),
      Kx = Ox(35814),
      hx = Ox(4160);
    const cx = 20,
      Jx = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "ji", "jobMs"];

    function tx(xx) {
      return [...xx].sort(((xx, Hx) => xx - Hx))
    }
    const Sx = [];

    function Dx(xx, Hx, Ox) {
      return `${xx},${Hx},${Ox}`
    }
    class ox {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(xx, Hx) {
        var Ox;
        const rx = null !== (Ox = this.pending.get(xx)) && void 0 !== Ox ? Ox : [];
        rx.push({
          editAt: Hx,
          meshJobId: 0
        }), this.pending.set(xx, rx)
      }
      frame(xx) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, xx - this.lastFrameAt)), this.lastFrameAt = xx, this.frames++, xx - this.windowStart >= 1e3 && this.summarise(xx)
      }
      sent(xx, Hx, Ox, rx, Kx, hx, cx) {
        this.jobs.set(Hx, {
          sentAt: cx,
          receivedAt: 0,
          ahead: Ox,
          inFlight: rx,
          ji: Kx,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Ox), this.maxCapacity = Math.max(this.maxCapacity, Kx);
        for (const tx of null !== (Jx = this.pending.get(xx)) && void 0 !== Jx ? Jx : []) {
          var Jx;
          hx.includes(tx.meshJobId) || (tx.meshJobId = Hx)
        }
      }
      received(xx, Hx, Ox) {
        const rx = this.jobs.get(xx);
        void 0 !== rx && (this.roundTrips.push(Ox - rx.sentAt), rx.receivedAt = Ox, rx.jobMs = Hx)
      }
      failed(xx) {
        this.jobs.delete(xx)
      }
      reassign(xx, Hx, Ox) {
        this.jobs.delete(Hx);
        for (const Kx of null !== (rx = this.pending.get(xx)) && void 0 !== rx ? rx : []) {
          var rx;
          Kx.meshJobId === Hx && (Kx.meshJobId = Ox)
        }
      }
      applied(xx, Hx, Ox) {
        const rx = this.jobs.get(Hx);
        this.jobs.delete(Hx), void 0 !== rx && this.show(xx, rx, Ox, (xx => xx.meshJobId === Hx))
      }
      emptied(xx, Hx) {
        const Ox = {
          sentAt: Hx,
          receivedAt: Hx,
          ahead: 0,
          inFlight: 0,
          ji: 0,
          jobMs: 0
        };
        this.show(xx, Ox, Hx, (() => !0))
      }
      show(xx, Hx, Ox, rx) {
        const Kx = this.pending.get(xx);
        if (!Kx) return;
        const hx = Kx.filter((Kx => !rx(Kx) || (this.record(xx, Kx.editAt, Hx, Ox), !1)));
        hx.length > 0 ? this.pending.set(xx, hx) : this.pending.delete(xx)
      }
      bo(xx) {
        this.reported += xx, this === Xx && this.reported >= cx && null !== Ix && (Ix(), Ix = null)
      }
      record(xx, Hx, Ox, rx) {
        const Kx = {
          totalMs: rx - Hx,
          slotMs: Ox.sentAt - Hx,
          workerMs: Ox.receivedAt - Ox.sentAt,
          applyMs: rx - Ox.receivedAt,
          ahead: Ox.ahead,
          inFlight: Ox.inFlight,
          ji: Ox.ji,
          jobMs: Ox.jobMs
        };
        if (this.edits[this.nextEdit] = Kx, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Kx.totalMs), this.bo(1), Kx.totalMs < 100 || ++this.outliers > 5) return;
        const cx = xx => Math.round(xx);
        (0, hx.j)("remesh", `slow edit (${xx}) shown in ${cx(Kx.totalMs)} ms: slot ${cx(Kx.slotMs)}, worker ${cx(Kx.workerMs)} (${Kx.ahead} ahead, ${Kx.inFlight}/${Kx.ji} in flight; job ${cx(Kx.jobMs)}), apply ${cx(Kx.applyMs)}`)
      }
      summarise(xx) {
        const Hx = (xx - this.windowStart) / 1e3;
        for (const [Ox, rx] of this.pending) {
          const Hx = rx.filter((Hx => xx - Hx.editAt <= 1e4));
          this.gaveUp += rx.length - Hx.length, this.bo(rx.length - Hx.length), Hx.length > 0 ? this.pending.set(Ox, Hx) : this.pending.delete(Ox)
        }
        for (const [Ox, rx] of this.jobs) xx - rx.sentAt > (rx.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Ox);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const xx = tx(this.roundTrips),
            Ox = tx(this.windowEdits),
            rx = Math.max(0, this.outliers - 5);
          (0, hx.j)("remesh", `${Math.round(this.frames/Hx)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Kx.h)(xx,.5))} max ${Math.round((0,Kx.h)(xx,1))} ms | ${Ox.length} edits shown, p50 ${Math.round((0,Kx.h)(Ox,.5))} max ${Math.round((0,Kx.h)(Ox,1))} ms${rx>0?`, ${rx} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = xx, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const xx = Jx.map((xx => {
          const Hx = tx(this.edits.map((Hx => Hx[xx])));
          return `${xx}: p50 ${Math.round((0,Kx.h)(Hx,.5))} p90 ${Math.round((0,Kx.h)(Hx,.9))} max ${Math.round((0,Kx.h)(Hx,1))}`
        }));
        return [`${this.edits.length} edits`, ...xx].join("\n")
      }
      dump() {
        const xx = this.edits.map((xx => Jx.map((Hx => Math.round(10 * xx[Hx]) / 10)).join(",")));
        return [this.stats(), Jx.join(","), ...xx].join("\n")
      }
    }
    class ix {
      constructor(xx, Hx) {
        this.log = xx, this.xX = Hx
      }
      edit(xx, Hx, Ox) {
        const [rx, Kx, hx] = this.xX.Ki.CKx(xx, Hx, Ox), cx = this.xX.Ki.Lj.Vj(rx, Kx, hx);
        cx && cx.Uj && this.log.edit(Dx(rx, Kx, hx), performance.now())
      }
      sent(xx, Hx, Ox, rx, Kx) {
        this.log.sent(Dx(xx.i, xx.j, xx.k), Hx, Ox, rx, Kx, Sx, performance.now())
      }
      received(xx) {
        this.log.received(xx.meshJobId, xx.jobMs, performance.now())
      }
      failed(xx) {
        this.log.failed(xx)
      }
      applied(xx, Hx) {
        this.log.applied(Dx(xx.i, xx.j, xx.k), Hx, performance.now())
      }
    }
    let Xx = null,
      Ix = null,
      jx = !1,
      Nx = null;

    function Ax() {
      return new Promise((xx => {
        null !== Xx && Xx.reported >= cx ? xx() : Ix = xx
      }))
    }

    function fx() {
      const xx = new ox;
      return Xx = xx, (0, hx.f)("remesh", (() => xx.dump())), (0, hx.d)("remeshStats", (() => {
        console.log(xx.stats())
      })), jx || (jx = !0, (0, rx.b)((xx => {
        (0, hx.j)("remesh", xx)
      }), Ax)), xx
    }

    function Tx(xx) {
      const Hx = fx();
      Nx = new ix(Hx, xx), xx.JG.meshProbe = Nx, xx.on("beforeRender", (() => {
        Hx.frame(performance.now())
      }))
    }

    function ax(xx, Hx, Ox) {
      var rx;
      null === (rx = Nx) || void 0 === rx || rx.edit(xx, Hx, Ox)
    }
  },
  35843: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    const rx = new Set(["chunkBorders"])
  },
  39157: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      h: () => rx
    });
    const rx = 3,
      Kx = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  36047: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => Kx,
      i: () => ox
    });
    var rx = Ox(1898);

    function Kx(xx) {
      var Hx;
      return {
        ...Jx.store,
        yaw: Jx.store.yaw + (null !== (Hx = rx.d[xx].previewYaw) && void 0 !== Hx ? Hx : 0)
      }
    }
    const hx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      cx = {
        ...hx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Jx = {
        player: hx,
        store: cx,
        showcase: {
          ...cx,
          target: [0, 1.9, 0]
        }
      };

    function tx(xx, Hx) {
      xx instanceof Promise ? xx.then(Hx).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : Hx(xx)
    }
    class Sx {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, tx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var Hx;
        this.view = xx, null === (Hx = this.opened) || void 0 === Hx || Hx.show(xx)
      }
      resize(xx, Hx) {
        var Ox;
        this.size = {
          width: xx,
          height: Hx
        }, null === (Ox = this.opened) || void 0 === Ox || Ox.resize(xx, Hx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class Dx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), tx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, Hx) {
        var Ox;
        null === (Ox = this.opened) || void 0 === Ox || Ox.setCosmetic(xx, Hx)
      }
      setNametag(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.setNametag(xx)
      }
      playEmote(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.playEmote(xx)
      }
      setOrbit(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var Hx;
        await this.ready, await (null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.untilDrawn(xx))
      }
      resize() {
        for (var xx, Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        this.size = Ox, null === (xx = this.opened) || void 0 === xx || xx.resize(...Ox)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const ox = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(xx) {
        this.host = xx
      }
      setDefaultHost(xx) {
        this.makeDefault = xx
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(xx) {
        return new Sx(this.current().openMob(xx))
      }
      openPet(xx) {
        return new Sx(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new Sx(this.current().openMobLineup(xx))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, Hx) {
        return new Dx(this.current().openCharacter(xx, Hx))
      }
    }
  },
  6239: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.j,
      i: () => Kx,
      j: () => rx.m
    });
    var rx = Ox(6243);
    const Kx = [!1, !0].flatMap((xx => ["terrain", "liquid", "model"].map((Hx => ({
      strict: xx,
      program: Hx
    })))))
  },
  41609: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      ShaderPackPage: () => Sx,
      harnessShaderPackMode: () => Xx,
      setHarnessUrlShaderPack: () => ix,
      shaderPackPage: () => ox
    });
    var rx = Ox(99),
      Kx = Ox(29),
      hx = (Ox(5007), Ox(6239), Ox(5005)),
      cx = Ox(842),
      Jx = Ox(7981);
    Ox(7953);
    const tx = {
      status: "none"
    };
    class Sx {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
      }
      preload() {
        if (null === this.stored) {
          if ((0, hx.d)(rx.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), Dx().then((xx => {
            xx && Kx.g.removeItem(cx.c)
          })), this.stored;
          this.prefetchHint() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, hx.c)(rx.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const xx = await this.load();
        return "active" === xx.status ? xx.pack : null
      }
      load() {
        return this.pagePack ??= this.read().catch((xx => (console.error("Failed to load the shader pack", xx), tx))).then((xx => (this.resolved ??= xx, xx))), this.pagePack
      }
      hasNone() {
        var xx;
        return "none" === (null === (xx = this.resolved) || void 0 === xx ? void 0 : xx.status)
      }
      block(xx) {
        this.resolved = {
          status: "blocked",
          messageKey: xx,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      compiler() {
        return this.compiling ??= Promise.all([Ox.e(92), Ox.e(153), Ox.e(159)]).then((() => Ox(55112))).then((xx => (xx.prefetchCompiler(), xx))), this.compiling
      }
      async readStored() {
        const xx = await Dx();
        return xx && this.compiler().then((xx => xx.reconcileHint())).catch((xx => {
          console.error("Failed to correct the shader pack hint", xx)
        })), xx
      }
      async read() {
        const xx = await this.preload();
        return xx ? (await this.compiler()).compilePagePack(xx) : tx
      }
    }
    async function Dx() {
      if (!(0, hx.g)(rx.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const xx = await (0, Jx.e)(!0);
        return xx || Kx.g.setItem(cx.c, !1), xx
      } catch (xx) {
        return console.error("Failed to read the stored shader pack", xx), Kx.g.removeItem(cx.c), null
      }
    }
    const ox = new Sx;

    function ix(xx, Hx) {}

    function Xx() {
      return null
    }
  },
  41641: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ox,
      i: () => ix
    });
    var rx = Ox(170),
      Kx = Ox(195),
      hx = Ox(1811),
      cx = Ox(2119),
      Jx = Ox(1824),
      tx = Ox(38919),
      Sx = Ox(786),
      Dx = Ox(41609);

    function ox(xx) {
      (0, cx.reportClientError)("matchmake_failed", xx, rx.k[rx.k.SHADER_PACK])
    }
    async function ix(xx, Hx) {
      var Ox;
      const rx = null === (Ox = await Dx.shaderPackPage.preload()) || void 0 === Ox ? void 0 : Ox.listing,
        cx = (0, tx.e)();
      rx && null !== cx && await Jx.b.reportShaderPackSession(xx, {
        packId: rx.packId,
        sourceHash: rx.sourceHash,
        game: (0, hx.g)(Hx, Kx.z, "other"),
        playSessionId: cx,
        visitSessionId: (0, Sx.getVisitSessionId)()
      })
    }
  },
  7981: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      e: () => hx
    });
    var rx = Ox(29);
    const Kx = "shaderPack";
    async function hx() {
      var xx;
      let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (xx = await rx.e.getItem(Kx, Hx)) && void 0 !== xx ? xx : null
    }
  },
  7953: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      loadShaderPackTextures: () => cx,
      shaderPackTextures: () => Jx
    });
    var rx = Ox(6243);
    let Kx = null,
      hx = null;

    function cx() {
      return hx ??= Promise.all([Ox.e(86), Ox.e(215)]).then((() => Ox(43250))).then((xx => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Hx,
          textureNameToIndex: Ox,
          textureAnimationData: hx
        } = xx;
        return Kx ??= (0, rx.k)(Ox, hx, Hx), Kx
      })), hx
    }

    function Jx() {
      if (null === Kx) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Kx
    }
  },
  35895: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(1518);

    function Kx() {
      var xx, Hx;
      return null !== (xx = null === (Hx = screen.orientation) || void 0 === Hx ? void 0 : Hx.type) && void 0 !== xx ? xx : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const hx = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Kx() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Kx(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, rx.gj)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const xx of this.resizers) xx()
          }
        }), 1e3)
      }
      heldSizer(xx) {
        let Hx = !1;
        return () => {
          if (Hx && this.isHeld()) return null;
          const Ox = xx();
          return Hx ||= null !== Ox, Ox
        }
      }
      onRelease(xx) {
        return this.resizers.add(xx), () => {
          this.resizers.delete(xx)
        }
      }
    }
  },
  10492: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => Kx
    });
    let rx = Promise.resolve();

    function Kx(xx) {
      rx = xx
    }

    function hx() {
      return rx
    }
  },
  43579: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx,
      f: () => Sx,
      i: () => tx
    });
    var rx = Ox(2098);
    const Kx = 33177600,
      hx = 3e4;
    let cx = !1;

    function Jx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Jx = 1,
        type: tx = "image/png",
        quality: Sx
      } = rx;
      return xx.Bo() ? cx ? Promise.reject(new Error("A screenshot is already being taken")) : (cx = !0, new Promise(((rx, Dx) => {
        let ox, ix = 2,
          Xx = null;
        const Ix = () => {
          var Hx;
          cx = !1, null === (Hx = Xx) || void 0 === Hx || Hx(), clearTimeout(ox);
          try {
            xx.restoreSize()
          } catch (Ox) {
            console.error("A screenshot couldn't size the canvas back", Ox)
          }
        };
        ox = setTimeout((() => {
          Ix(), Dx(new Error("No frame was drawn to capture"))
        }), hx);
        try {
          const rx = function(xx, Hx, Ox) {
            const rx = Math.max(1, xx),
              hx = Math.max(1, Hx),
              cx = Math.min(1, Ox / Math.max(rx, hx), Math.sqrt(Kx / (rx * hx)));
            return {
              width: Math.max(1, Math.floor(rx * cx)),
              height: Math.max(1, Math.floor(hx * cx))
            }
          }(Hx, Ox, xx.maxTextureSize);
          xx.resize(rx.width, rx.height, Jx * rx.width / Math.max(1, Hx))
        } catch (jx) {
          return Ix(), void Dx(jx)
        }
        Xx = xx.onFrameDrawn((() => {
          if (ix--, ix > 0) return;
          const {
            canvas: Hx
          } = xx, Ox = {
            width: Hx.width,
            height: Hx.height
          };
          try {
            "toBlob" in Hx ? Hx.toBlob((xx => {
              xx ? rx({
                blob: xx,
                ...Ox
              }) : Dx(new Error("The canvas gave no image"))
            }), tx, Sx) : Hx.convertToBlob({
              type: tx,
              quality: Sx
            }).then((xx => {
              rx({
                blob: xx,
                ...Ox
              })
            }), Dx)
          } catch (jx) {
            Dx(jx)
          } finally {
            Ix()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function tx(xx) {
      return xx.Bo() ? new Promise(((Hx, Ox) => {
        let rx;
        const Kx = xx.onFrameDrawn((() => {
          Kx(), clearTimeout(rx), createImageBitmap(xx.canvas).then(Hx, Ox)
        }));
        rx = setTimeout((() => {
          Kx(), Ox(new Error("No frame was drawn to take"))
        }), hx)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function Sx(xx, Hx, Ox) {
      try {
        const Kx = await Jx(xx, Hx, Ox);
        (0, rx.e)(Kx.blob, `bloxd-screenshot-${Kx.width}x${Kx.height}-${Date.now()}.png`)
      } catch (Kx) {
        console.error("Error taking screenshot:", Kx)
      }
    }
  },
  40045: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx
    });
    const rx = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  41564: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(390),
      Kx = Ox(142),
      hx = Ox(29);

    function cx() {
      hx.g.setItem(rx.Gb, hx.g.getItem(rx.Gb) + 1), (0, Kx.is99NightsCrazyGamesBundle)() && hx.g.setItem(rx.Fb, hx.g.getItem(rx.Fb) + 1)
    }
  },
  35867: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      h: () => Kx
    });
    let rx = null;

    function Kx() {
      rx = performance.now()
    }

    function hx() {
      return rx
    }
  },
  43476: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      B: () => sx,
      F: () => Cx,
      H: () => ex,
      J: () => Mx,
      L: () => lx,
      M: () => bx,
      N: () => Vx,
      O: () => Lx,
      S: () => mx,
      b: () => wx,
      d: () => Ex,
      h: () => dx,
      l: () => Bx,
      n: () => Gx,
      o: () => ux,
      r: () => px,
      t: () => Qx,
      x: () => nx
    });
    var rx = Ox(1703),
      Kx = Ox(21),
      hx = Ox(1499),
      cx = Ox(3594),
      Jx = Ox(5983),
      tx = Ox(5939),
      Sx = Ox(4983);
    let Dx, ox = !1,
      ix = !1,
      Xx = !1,
      Ix = !1;
    const jx = 1300,
      Nx = 3e3;
    let Ax = 0,
      fx = !1,
      Tx = !1,
      ax = 0;
    const Px = 2;
    let zx = !1,
      Wx = !1;
    const Yx = new Set,
      Fx = new Set;

    function ux() {
      return ox
    }

    function dx() {
      return Tx
    }

    function Gx() {
      return Wx
    }

    function bx() {
      return (0, hx.z)() && !Wx
    }

    function Mx(xx) {
      let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (xx !== Wx) {
        Wx = xx;
        for (const xx of [...Fx]) xx(Wx);
        Hx && Lx()
      }
    }

    function Qx(xx) {
      return Fx.add(xx), () => {
        Fx.delete(xx)
      }
    }

    function mx() {
      (0, Jx.l)(cx.z.Menu, (0, hx.z)() ? 0 : cx.z.Menu)
    }

    function sx() {
      Tx = !1, ax = 0, mx(), Lx()
    }

    function nx(xx) {
      return Yx.add(xx), () => {
        Yx.delete(xx)
      }
    }

    function lx(xx) {
      ix = !1, xx !== ox && (ox = xx, Ix = !1, clearTimeout(Dx), Xx = !ox && zx, ox ? (fx = !1, Tx = !1, ax = 0) : bx() && !zx && (Tx = !0), zx = !1, ox && !bx() && gx(), kx(), Xx && Lx())
    }

    function ex(xx) {
      xx !== fx && (fx = xx, xx || Lx())
    }

    function px() {
      ix = !1, Ix || !0 !== (0, Sx.i)() || (Ix = !0, clearTimeout(Dx), Dx = setTimeout(Rx, jx))
    }

    function Ex() {
      return (!ix || performance.now() - Ax > Nx) && (ix = (0, tx.J)().lockPointer(), Ax = performance.now()), ix
    }

    function Rx() {
      Ux() && qx() && Ex()
    }

    function Ux() {
      return bx() && !ox && !fx && !(0, rx.j)()
    }

    function qx() {
      return Xx && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Sx.e)()
    }

    function Lx() {
      bx() ? Ux() && !Tx && qx() && Ex() : ox && !zx && gx()
    }

    function Vx() {
      Tx ? (0, Sx.g)() ? Zx() : ax = Px : Lx()
    }

    function wx() {
      ax > 0 && 0 === --ax && Zx()
    }

    function Bx() {
      ax = 0
    }

    function Zx() {
      Ux() && !0 === (0, Sx.i)() && Ex()
    }

    function gx() {
      zx = !0, (0, tx.J)().unlockPointer()
    }

    function Cx() {
      ix = !1, Xx = !1, Ix = !1, clearTimeout(Dx), fx = !1, Tx = !1, ax = 0, zx = !1;
      const xx = ox;
      ox = !1, xx && kx()
    }

    function kx() {
      for (const xx of [...Yx]) xx(ox);
      Kx.j.ao("pointerLockUpdate", ox)
    }
  },
  43453: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ix,
      f: () => Jx,
      g: () => ox,
      h: () => Sx,
      j: () => cx,
      k: () => Dx,
      o: () => tx
    });
    let rx = null,
      Kx = null,
      hx = null;

    function cx(xx) {
      rx = xx
    }

    function Jx() {
      return rx
    }

    function tx(xx) {
      Kx = xx
    }

    function Sx() {
      return Kx
    }

    function Dx(xx) {
      hx = xx
    }

    function ox() {
      return hx
    }

    function ix() {
      var xx, Hx;
      return !0 === (null === (xx = Kx) || void 0 === xx || null === (Hx = xx.currentViewer) || void 0 === Hx ? void 0 : Hx.inPlayback)
    }
  },
  43389: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => tx
    });
    var rx = Ox(42140),
      Kx = Ox(39157);

    function hx(xx) {
      return {
        current: () => xx,
        watch: () => () => {}
      }
    }

    function cx() {}
    const Jx = Object.freeze([0, 0, 0]),
      tx = {
        states: {
          health: hx({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: hx({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: hx({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: hx({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: hx({}),
          creativeVisibility: hx({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: hx(null),
          heldItemAim: hx({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: hx(!1),
          gliderBoostFuel: hx(0),
          flight: hx({
            canFly: !1,
            flying: !1
          }),
          crafting: hx({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: hx({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: hx({}),
          fullInventory: hx(!1),
          crosshairTarget: hx({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: hx(!0),
          freeCamera: hx({
            allowed: !1,
            movesFly: !1
          }),
          replay: hx(null),
          replayEdits: hx(null),
          replayRecorder: hx(Kx.d),
          replayVideoExporting: hx(!1)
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
          selectHotbarSlot: cx,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: cx,
          setInventoryOpen: cx,
          changeIronChestPasskey: cx,
          dragReplayCamera: cx,
          applyTemporaryThirdPerson: cx,
          holdEmoteWheel: cx,
          recordFlyingMiddleText: cx,
          focusCrafting: cx,
          craftRecipe: () => ({
            MJ: 0,
            Xt: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: cx,
          setShopOpen: cx,
          buyShopItem: cx,
          lobbyManage: cx,
          sendChatMessage: () => !1,
          ignorePlayer: cx,
          reportPlayer: cx,
          reportWorldCodeChat: cx,
          requestDiscordReportKey: cx,
          reportLobbyOrGame: cx,
          playEmote: cx,
          updateMyCosmetic: cx,
          writeOnBoard: cx,
          writeBook: cx,
          writeNameTag: cx,
          setCustomLobbyBlock: cx,
          openIronChest: cx,
          sendCodeCollab: cx,
          clickCodeBlock: cx,
          bindCustomButtonKeys: cx,
          pressCustomButton: cx,
          moveReplayFreecam: cx,
          holdReplayFreecamVertical: cx,
          respawn: cx,
          wakeUp: cx,
          requestLeaderboard: cx,
          completeTask: cx,
          setServerCookie: cx,
          answerUiRequest: cx,
          chooseRewardedAd: cx,
          setCameraZoom: cx,
          setFreeCameraMovesFly: cx,
          setBlockHighlight: cx,
          setCrosshairInteractPrompt: cx,
          setLookSensitivity: cx,
          replayAction: cx,
          setReplayPlaying: cx,
          seekReplay: cx,
          setReplayCameraMode: cx,
          syncReplayCameraMode: cx,
          setReplayCameraKeyframe: cx,
          moveReplayCameraKeyframe: cx,
          deleteReplayCameraKeyframes: cx,
          setReplayPlaybackMark: cx,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: cx,
          exportReplayVideo: cx,
          toggleRecording: cx,
          saveClip: cx,
          setRecorderPrefs: cx,
          setReplayViewerOpen: cx
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => rx.c,
          worldCodeAiGameState: () => rx.f
        },
        lookups: {
          localPos: () => Jx,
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
  43397: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      f: () => hx,
      h: () => Kx
    });
    let rx = null;

    function Kx(xx) {
      rx = xx
    }

    function hx(xx) {
      rx === xx && (rx = null)
    }

    function cx() {
      var xx;
      null === (xx = rx) || void 0 === xx || xx()
    }
  },
  39041: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx,
      i: () => ix,
      m: () => Ax,
      p: () => Sx
    });
    var rx = Ox(17),
      Kx = Ox(3594),
      hx = Ox(3602),
      cx = Ox(3611),
      Jx = Ox(3735),
      tx = Ox(21);

    function Sx(xx, Hx) {
      return (!(0, cx.e)() || 0 === xx && 0 === Hx) && (0, hx.z)(Kx.f.Joystick, 0, xx, Hx, 0)
    }
    const Dx = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function ox(xx) {
      return xx.classList.contains("TouchKeyHit") && Xx() ? null : xx.firstElementChild
    }

    function ix(xx) {
      return xx.classList.contains("TouchKeyHit") && !xx.classList.contains("CanvasZone") ? {
        whole: !Xx(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Ix(ox(xx))
      }
    }

    function Xx() {
      return document.documentElement.classList.contains(Jx.j)
    }

    function Ix(xx) {
      return !(xx instanceof HTMLElement) || xx.offsetWidth <= 0 || xx.offsetHeight <= 0 ? null : {
        width: xx.offsetWidth,
        height: xx.offsetHeight
      }
    }

    function jx(xx, Hx) {
      const Ox = xx => Math.min(65535, Math.round(4 * xx));
      return (Ox(xx) | Ox(Hx) << 16) >>> 0
    }

    function Nx(xx) {
      return {
        x: xx.left + xx.width / 2,
        y: xx.top + xx.height / 2,
        radius: Math.min(xx.width, xx.height) / 2
      }
    }
    const Ax = new class {
      constructor(xx) {
        this.write = xx, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Hx ? this.elements.set(xx, {
          element: Hx,
          hidden: Ox
        }) : this.elements.delete(xx), this.measureOne(xx)
      }
      measure() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = xx.left, this.canvasTop = xx.top;
        for (const Hx of this.elements.keys()) this.measureOne(Hx)
      }
      hitZone(xx, Hx) {
        let Ox = null,
          rx = 1;
        for (const Kx of this.elements.keys()) {
          const hx = this.shown(Kx);
          if (!hx) continue;
          const {
            rect: cx,
            element: Jx
          } = hx, tx = Nx(cx), Sx = Math.max(0, cx.width / 2 - tx.radius), Dx = Math.max(0, cx.height / 2 - tx.radius), ix = Math.max(0, Math.abs(xx - tx.x) - Sx), Xx = Math.max(0, Math.abs(Hx - tx.y) - Dx), jx = Jx.firstElementChild;
          let Ax = Math.hypot(ix, Xx) / tx.radius;
          const fx = Ix(ox(Jx));
          fx && (Ax = Math.min(Ax, Math.max(2 * Math.abs(xx - tx.x) / fx.width, 2 * Math.abs(Hx - tx.y) / fx.height))), Ax < rx && (Ox = {
            code: Kx,
            element: Jx,
            key: jx,
            ...tx
          }, rx = Ax)
        }
        return Ox
      }
      measureOne(xx) {
        const Hx = this.shown(xx);
        if (!Hx) return void this.write(Kx.f.TouchZone, xx, 0, 0, 0);
        const {
          rect: Ox,
          element: rx
        } = Hx, hx = Nx(Ox);
        this.write(Kx.f.TouchZone, xx, hx.x - this.canvasLeft, hx.y - this.canvasTop, jx(Ox.width, Ox.height));
        const cx = Ix(ox(rx));
        this.write(Kx.f.TouchZone, 256 | xx, 0, 0, cx ? jx(cx.width, cx.height) : 0)
      }
      shown(xx) {
        const Hx = this.elements.get(xx),
          Ox = rx.b.get("worldPanelHud");
        if (!Hx || Hx.hidden || "none" === Ox) return null;
        const Kx = Hx.element.getBoundingClientRect();
        return Kx.width <= 0 || Kx.height <= 0 ? null : {
          rect: Kx,
          element: Hx.element
        }
      }
    }(hx.z);
    (0, tx.m)(Jx.f, (() => {
      Ax.measure()
    }))
  },
  43458: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => tx,
      g: () => Sx
    });
    var rx = Ox(43462),
      Kx = Ox(41430),
      hx = Ox(38910),
      cx = Ox(38447),
      Jx = Ox(38603);
    const tx = rx.d.timeForPlayerToConnect - 1e4;
    async function Sx(xx, Hx, Ox, rx) {
      let tx;
      try {
        tx = await xx.getTrafficCode()
      } catch (Ix) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Ix), new Jx.u(Ix)
      }
      const {
        gameNameWithVariation: Sx,
        lobbyName: Dx
      } = Hx, ox = () => {
        const Hx = (0, hx.i)(xx, Sx, Dx, tx, (xx => {
          var Hx;
          return null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.isUsingCustomGameTexturePack(xx)) && void 0 !== Hx && Hx
        }));
        Hx.joinOptions.wasmClient = !0;
        const Kx = (0, cx.F)();
        return null !== Kx && (Hx.joinOptions.renderBackend = Kx), Hx.joinOptions.joinAdHold = rx, Hx
      }, {
        roomName: ix,
        joinOptions: Xx
      } = ox();
      return {
        endpoint: Hx.endpoint,
        roomName: ix,
        joinOptions: Xx,
        session: {
          gameNameWithVariation: Sx,
          lobbyName: Dx,
          playerDbId: xx.whamm
        },
        optionsAfterRefusal: async Hx => await (0, Kx.e)(xx, Hx) ? ox().joinOptions : null
      }
    }
  },
  6261: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return Kx(xx, Hx)
    }

    function Kx(xx, Hx) {
      if (xx === Hx) return !0;
      if ("object" !== typeof xx || "object" !== typeof Hx || null === xx || null === Hx || Array.isArray(xx) !== Array.isArray(Hx)) return !1;
      const Ox = xx,
        rx = Hx,
        hx = Object.keys(Ox);
      return hx.length === Object.keys(rx).length && hx.every((xx => Object.prototype.hasOwnProperty.call(rx, xx) && Kx(Ox[xx], rx[xx])))
    }
    Ox.d(Hx, {
      c: () => rx
    })
  },
  43503: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => zx,
      d: () => ax,
      f: () => jx,
      h: () => Ix
    });
    var rx = Ox(2186),
      Kx = Ox(1379),
      hx = Ox(41421),
      cx = Ox(38547),
      Jx = Ox(38622),
      tx = Ox(38603);
    const Sx = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Dx = 3,
      ox = [500, 1500];

    function ix(xx) {
      const Hx = new URL(xx);
      return {
        secure: "https:" === Hx.protocol || "wss:" === Hx.protocol,
        host: Hx.host,
        pathname: Hx.pathname.replace(/\/+$/, ""),
        search: Hx.searchParams.toString()
      }
    }

    function Xx(xx, Hx, Ox) {
      const {
        secure: rx,
        host: Kx,
        pathname: hx,
        search: cx
      } = ix(xx);
      return `${rx?"https":"http"}://${Kx}${hx}/matchmake/${Hx}/${encodeURIComponent(Ox)}${cx?`?${cx}`:""}`
    }

    function Ix(xx, Hx) {
      var Ox;
      const rx = null !== (Ox = Hx.protocol) && void 0 !== Ox ? Ox : "ws";
      if ("ws" !== rx) throw new Error(`seat reservation asks for the ${rx} transport`);
      const {
        secure: Kx,
        host: hx,
        pathname: cx,
        search: Jx
      } = ix(xx), tx = new URLSearchParams(Jx);
      tx.append("sessionId", Hx.sessionId), Hx.reconnectionToken && tx.append("reconnectionToken", Hx.reconnectionToken);
      return `${Kx?"wss":"ws"}://${Hx.room.publicAddress||`${hx}${cx}`}/${Hx.room.processId}/${Hx.room.roomId}?${tx.toString()}`
    }
    async function jx(xx, Hx, Ox) {
      var Jx;
      let Sx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ix = null !== (Jx = Sx.sleep) && void 0 !== Jx ? Jx : rx.d,
        Ix = new Kx.c(Sx.signal),
        jx = new cx.d((() => {
          (0, Kx.h)(Ix.controller, new cx.e("seat"))
        })),
        {
          signal: Tx
        } = Ix;
      try {
        const rx = await (0, hx.f)((() => async function(xx, Hx, Ox, rx) {
          var hx;
          const {
            signal: cx,
            sleep: Jx
          } = rx, Sx = Xx(xx, "joinOrCreate", Hx), ix = JSON.stringify(Ox);
          let Ix = null;
          for (let Xx = 0; Xx < Dx; Xx++) {
            var jx;
            if (Xx > 0) await Jx(null !== (jx = ox[Xx - 1]) && void 0 !== jx ? jx : 1500, cx);
            let xx;
            (0, Kx.p)(cx);
            try {
              xx = await Ax(Sx, ix, rx)
            } catch (Tx) {
              (0, Kx.p)(cx), Ix = Nx(Tx);
              continue
            }
            const {
              response: Hx,
              answer: Ox,
              refusal: hx,
              lost: Dx
            } = xx;
            if (null === Dx) {
              if (null !== hx) throw fx(hx, Ox);
              if (Hx.ok && null !== Ox && Wx(Ox)) return Ox;
              Ix = new tx.t(`seat request answered HTTP ${Hx.status}${null===Ox?" without JSON":" without a seat"}`, !1, void 0, Hx.status)
            } else Ix = Nx(Dx.error)
          }
          throw null !== (hx = Ix) && void 0 !== hx ? hx : new tx.t("seat request made no attempt", !1)
        }(xx, Hx, Ox, {
          ...Sx,
          signal: Tx,
          sleep: ix
        })), Tx, ix);
        return jx.answered(), rx
      } finally {
        jx.stop(), Ix.unfollow()
      }
    }

    function Nx(xx) {
      return new tx.t(xx instanceof Error ? xx.message : String(xx), !0, xx)
    }
    async function Ax(xx, Hx, Ox) {
      var rx;
      const {
        signal: hx
      } = Ox, cx = null !== (rx = Ox.fetch) && void 0 !== rx ? rx : fetch, Jx = await cx(xx, {
        method: "POST",
        headers: {
          ...Sx,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Hx,
        credentials: "include",
        signal: hx
      }), {
        answer: tx,
        lost: Dx
      } = await async function(xx) {
        try {
          const Hx = await xx.json();
          return {
            answer: "object" === typeof Hx && null !== Hx ? Hx : null,
            lost: null
          }
        } catch (Hx) {
          return {
            answer: null,
            lost: Hx instanceof SyntaxError ? null : {
              error: Hx
            }
          }
        }
      }(Jx), ox = null !== tx && "string" === typeof tx.error ? tx.error : null;
      var ix;
      null !== ox && (null === (ix = Ox.onRefusal) || void 0 === ix || ix.call(Ox));
      return (0, Kx.p)(hx), {
        response: Jx,
        answer: tx,
        refusal: ox,
        lost: Dx
      }
    }

    function fx(xx, Hx) {
      return new tx.m(xx, "number" === typeof(null === Hx || void 0 === Hx ? void 0 : Hx.code) ? Hx.code : 0, (0, Jx.l)(xx).text)
    }
    class Tx extends Error {
      constructor(xx, Hx) {
        super(xx), this.code = Hx, this.name = "SeatHttpError"
      }
    }
    async function ax(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Kx,
        answer: hx,
        refusal: cx,
        lost: Jx
      } = await Ax(Xx(xx, "reconnect", Hx), JSON.stringify({
        reconnectionToken: Ox
      }), rx);
      if (null !== Jx) throw Jx.error;
      if (!Kx.ok) {
        const xx = null !== hx && "number" === typeof hx.code && 0 !== hx.code ? hx.code : Kx.status;
        throw new Tx(`the seat's reconnect was refused: ${null!==cx&&void 0!==cx?cx:`HTTP ${Kx.status}`}`, xx)
      }
      if (null !== cx) throw fx(cx, hx);
      if (null === hx || !Wx(hx)) throw new Error("the seat's reconnect answered " + (null === hx ? "without JSON" : "without a seat"));
      return {
        ...hx,
        reconnectionToken: Ox
      }
    }
    const Px = 10;

    function zx(xx) {
      if (xx.byteLength < 2 || xx[0] !== Px) return null;
      const Hx = 2 + xx[1];
      return Hx > xx.byteLength ? null : (new TextDecoder).decode(xx.subarray(2, Hx))
    }

    function Wx(xx) {
      const Hx = xx.room;
      return "string" === typeof xx.sessionId && "object" === typeof Hx && null !== Hx && "string" === typeof Hx.roomId && "string" === typeof Hx.processId && "string" === typeof Hx.name
    }
  },
  43330: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      D: () => Nx,
      F: () => ux,
      H: () => Qx,
      I: () => Ix,
      J: () => sx,
      M: () => fx,
      N: () => Ax,
      O: () => Tx,
      S: () => zx,
      c: () => Kx,
      g: () => mx,
      i: () => Mx,
      k: () => Xx,
      l: () => jx,
      p: () => Gx,
      q: () => Yx,
      r: () => dx,
      s: () => Fx,
      v: () => Wx,
      x: () => bx,
      y: () => ax,
      z: () => Px
    });
    var rx = Ox(3200);
    const Kx = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function hx(xx, Hx) {
      return !ArrayBuffer.isView(xx) || xx instanceof DataView ? Array.isArray(xx) ? xx.map((xx => Hx(xx))) : xx : Array.from(xx, (xx => Hx(xx)))
    }

    function cx(xx) {
      if ("string" !== typeof xx) return xx;
      for (let Hx = 0; Hx < xx.length; Hx++) {
        const Ox = xx.charCodeAt(Hx);
        if (Ox >= 55296 && Ox <= 57343) return tx.decode(Jx.encode(xx))
      }
      return xx
    }
    const Jx = new TextEncoder,
      tx = new TextDecoder;

    function Sx(xx) {
      return xx
    }
    let Dx;

    function ox(xx) {
      return null === xx || "object" !== typeof xx ? xx : [cx(xx.policy), cx(xx.Nc)]
    }

    function ix(xx) {
      return null === xx || "object" !== typeof xx ? xx : [hx(xx.zx, Sx), hx(xx.Lc, Sx)]
    }

    function Xx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.Uc), cx(Hx.qc)];
      var Hx
    }

    function Ix(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [Hx.id, Hx.St];
      var Hx
    }

    function jx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [Hx.KH, cx(Hx.hH), Hx.cH, cx(Hx.SH), Hx.XH, Hx.IH, Hx.QJ, cx(Hx.mJ), cx(Hx.sJ)];
      var Hx
    }

    function Nx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [hx(Hx.FJ, Sx), Hx.uJ];
      var Hx
    }

    function Ax(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [hx(Hx.zc, (xx => cx(xx))), cx(Hx.Wc), Hx.Yc];
      var Hx
    }

    function fx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [hx(Hx.jJ, Sx), cx(Hx.NJ), cx(Hx.AJ), Hx.fJ];
      var Hx
    }

    function Tx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.sH), cx(Hx.nH)];
      var Hx
    }

    function ax(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.Ic)];
      var Hx
    }

    function Px(xx) {
      return cx(xx)
    }

    function zx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.Mt), cx(Hx.Qt), cx(Hx.policy), cx(Hx.Nc), hx(Hx.st, (xx => cx(xx)))];
      var Hx
    }

    function Wx(xx) {
      return ox(xx)
    }

    function Yx(xx) {
      return ox(xx)
    }

    function Fx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.dJ)];
      var Hx
    }

    function ux(xx) {
      return xx
    }

    function dx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.Zc), cx(Hx.gc)];
      var Hx
    }

    function Gx(xx) {
      return cx(xx)
    }

    function bx(xx) {
      return ix(xx)
    }

    function Mx(xx) {
      return ix(xx)
    }

    function Qx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.gJ)];
      var Hx
    }

    function mx(xx) {
      return (Dx ??= (0, rx.d)().map((xx => xx.name)), Dx).map((Hx => {
        return "string" === typeof(Ox = xx[Hx]) ? cx(Ox) : hx(Ox, Sx);
        var Ox
      }))
    }

    function sx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [Hx.Ft, Hx.ut, Hx.dt];
      var Hx
    }
  },
  6258: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      f: () => Jx
    });
    var rx = Ox(2578),
      Kx = Ox(6261);
    let hx = null;

    function cx(xx) {
      hx = {
        pack: xx.metaData.id === rx.c ? null : xx
      }
    }

    function Jx(xx) {
      return !(null === hx || !(0, Kx.c)(hx.pack, xx)) && (hx = null, !0)
    }
  },
  35817: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      i: () => rx
    });
    const rx = "bloxd-wasm-joined",
      Kx = "bloxd-wasm-first-view"
  },
  43446: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      followPageUiPack: () => Hi,
      loadGameAheadOfCode: () => wS,
      packForGame: () => xi,
      playWasmGame: () => Ii,
      prefetchWasmPreviews: () => eS,
      setGamePackConfirm: () => Oo,
      startWasmPlay: () => Ji,
      startWasmPreviews: () => lS
    });
    var rx = Ox(212),
      Kx = Ox(1422),
      hx = Ox(170),
      cx = Ox(41449),
      Jx = Ox(2318),
      tx = Ox(21),
      Sx = Ox(5822),
      Dx = Ox(1595),
      ox = Ox(2058),
      ix = Ox(1602),
      Xx = Ox(36111),
      Ix = Ox(1510),
      jx = Ox(10492),
      Nx = Ox(195),
      Ax = Ox(4242),
      fx = Ox(2179),
      Tx = Ox(4277);
    let ax = null,
      Px = null,
      zx = null,
      Wx = !1,
      Yx = "previews",
      Fx = null,
      ux = !1,
      dx = 0;

    function Gx(xx) {
      Yx = xx
    }

    function bx(xx) {
      var Hx;
      const Ox = xx instanceof Error ? xx.name : null;
      return null !== (Hx = Nx.e.find((xx => xx === Ox))) && void 0 !== Hx ? Hx : "other"
    }

    function Mx() {
      ax ??= performance.now()
    }

    function Qx(xx) {
      Px ??= performance.now(), Fx = xx, dx > 0 && mx()
    }

    function mx() {
      null !== Px && null !== Fx && (0, Ix.B)("wasm_loaded", Px, `${Fx}:${(0,Ax.m)()}`)
    }
    const sx = {
      ready: () => {
        fx.b.markAdmissionAwaited()
      },
      adEnded: () => {
        fx.b.markJoinAdEnded()
      },
      admitted: () => {
        fx.b.markAdmitted()
      }
    };
    var nx = Ox(41641),
      lx = Ox(41564),
      ex = Ox(38919),
      px = Ox(1824),
      Ex = Ox(41421),
      Rx = Ox(10444),
      Ux = Ox(38547),
      qx = Ox(43453),
      Lx = Ox(5939),
      Vx = Ox(38598),
      wx = Ox(43389),
      Bx = Ox(43330);
    const Zx = {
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

    function gx(xx) {
      const Hx = {
        ...wx.c[xx]
      };
      for (const Ox of Object.keys(Zx[xx])) delete Hx[Ox];
      return Hx
    }

    function Cx() {
      var xx, Hx;
      return null === (xx = null === (Hx = (0, Vx.g)()) || void 0 === Hx ? void 0 : Hx.localPlayerAlive()) || void 0 === xx || xx
    }

    function kx() {
      var xx, Hx;
      return null !== (xx = null === (Hx = (0, Vx.g)()) || void 0 === Hx ? void 0 : Hx.localDeaths()) && void 0 !== xx ? xx : null
    }
    const yx = {
        current: Cx,
        watch: xx => {
          let Hx = Cx(),
            Ox = kx();
          return (0, Lx.r)((() => {
            const rx = Cx(),
              Kx = kx(),
              hx = null !== Kx && null !== Ox && Kx !== Ox;
            Ox = Kx, hx ? (Hx || xx(!0), xx(!1), rx && xx(!0), Hx = rx) : rx !== Hx && (Hx = rx, xx(rx))
          }))
        }
      },
      vx = {
        states: {
          ...gx("states"),
          localPlayerAlive: yx
        },
        events: {
          ...gx("events"),
          localPlayerAliveSet: {
            watch: yx.watch
          }
        },
        commands: {
          ...gx("commands"),
          respawn: () => {
            var xx;
            null === (xx = (0, Vx.g)()) || void 0 === xx || xx.respawn()
          },
          playEmote: xx => {
            var Hx;
            null === (Hx = (0, Vx.g)()) || void 0 === Hx || Hx.send(Bx.c.PlayEmote, (0, Bx.y)({
              Ic: xx
            }))
          },
          applyTemporaryThirdPerson: xx => {
            var Hx;
            let {
              durationMs: Ox
            } = xx;
            null === (Hx = (0, Vx.g)()) || void 0 === Hx || Hx.thirdPersonFor(Ox)
          },
          bindCustomButtonKeys: xx => {
            var Hx;
            null === (Hx = (0, Vx.g)()) || void 0 === Hx || Hx.bindCustomButtonKeys(xx)
          },
          pressCustomButton: xx => {
            var Hx;
            let {
              id: Ox,
              down: rx
            } = xx;
            null === (Hx = (0, Vx.g)()) || void 0 === Hx || Hx.pressCustomButton(Ox, rx)
          },
          setLookSensitivity: () => {},
          wakeUp: xx => {
            const Hx = (0, Bx.H)({
                gJ: xx
              }),
              Ox = () => {
                const xx = (0, Vx.g)();
                return !(null !== xx && void 0 !== xx && xx.isSessionLive) || xx.send(Bx.c.StopSleeping, Hx)
              };
            if (!Ox()) {
              const xx = (0, Lx.r)((() => {
                Ox() && xx()
              }))
            }
          },
          setCameraZoom: xx => {
            var Hx;
            null === (Hx = (0, Vx.g)()) || void 0 === Hx || Hx.setCameraZoom(xx)
          }
        },
        queries: gx("queries"),
        lookups: {
          ...gx("lookups"),
          cameraZoom: () => {
            var xx, Hx;
            return null !== (xx = null === (Hx = (0, Vx.g)()) || void 0 === Hx ? void 0 : Hx.cameraZoom()) && void 0 !== xx ? xx : 0
          }
        }
      };
    var xH = Ox(38622),
      HH = Ox(38603),
      OH = Ox(38611),
      rH = Ox(43458),
      KH = Ox(1438),
      hH = Ox(107),
      cH = Ox(5616),
      JH = Ox(2706),
      tH = Ox(1331);
    const SH = {
      oo: () => (0, KH.f)(),
      inbuiltOverwritten: () => cH.i,
      reflectApplyHit: () => tH.b,
      definerHit: () => hH.currentUrl.c,
      emitReplaced: () => (0, tx.d)(),
      confirmMesh: () => (0, JH.b)(),
      confirmMeshHitStack: () => (0, JH.c)()
    };
    var DH = Ox(38624),
      oH = Ox(43470);
    var iH = Ox(17),
      XH = Ox(2320),
      IH = Ox(2379),
      jH = Ox(1979),
      NH = Ox(2427),
      AH = Ox(1360),
      fH = Ox(1430),
      TH = Ox(38424);

    function aH() {
      return fH.f.get().getCurrentLanguageCode()
    }

    function PH(xx) {
      const Hx = () => {
        xx({
          translate: (xx, Hx) => (0, AH.x)(aH(), xx, Hx),
          keyBindingText: xx => {
            const Hx = (0, IH.u)(xx, iH.b.get("isTouchScreen"));
            return null !== Hx ? (0, AH.z)(aH(), Hx.translationKey, Hx.params) : (0, IH.r)((0, IH.t)(xx))
          },
          isFriend: NH.h,
          hiddenNames: XH.d.shown,
          loadsFontRest: (0, TH.c)(aH())
        })
      };
      let Ox = !1;
      const rx = () => {
          const xx = aH();
          (0, AH.o)(xx).then((() => {
            Ox || xx !== aH() || Hx()
          }))
        },
        Kx = () => jH.c.getSocialState().friends.map((xx => xx.name.toLowerCase())).sort().join(" ");
      let hx = Kx();
      Hx(), rx();
      const cx = [(0, fH.j)((() => {
        Hx(), rx()
      })), (0, tx.m)("customBindingsChanged", Hx), (0, tx.m)("appManagerUpdated|isTouchScreen", Hx), (0, NH.e)((() => {
        const xx = Kx();
        xx !== hx && (hx = xx, Hx())
      })), XH.d.subscribe(Hx)];
      return () => {
        Ox = !0;
        for (const xx of cx) xx()
      }
    }
    var zH = Ox(1368),
      WH = Ox(5540),
      YH = Ox(38668);
    const FH = {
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
      wasmScreens: zH.wasmScreens
    };
    let uH = null;

    function dH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === uH ? function(xx) {
        var Hx, Ox;
        let rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Kx, hx] = xx.split(":"), cx = null !== (Hx = null === (Ox = FH[Kx]) || void 0 === Ox ? void 0 : Ox[hx]) && void 0 !== Hx ? Hx : xx;
        return cx.replace(/\{\{(\w+)\}\}/g, ((xx, Hx) => {
          var Ox;
          return null !== (Ox = rx[Hx]) && void 0 !== Ox ? Ox : xx
        }))
      }(xx, Hx) : uH(xx, Hx)
    }

    function GH(xx, Hx) {
      (0, WH.c)();
      const Ox = document.createElement("div");
      Ox.setAttribute("role", "alertdialog"), Ox.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const rx = document.createElement("div");
      rx.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const Kx = document.createElement("h2");
      Kx.textContent = dH(xx.title);
      const hx = document.createElement("p");
      if (hx.textContent = dH(xx.help, xx.helpValues), hx.style.whiteSpace = "pre-line", rx.append(Kx, hx), xx.discordLink) {
        const xx = document.createElement("a");
        xx.href = YH.e, xx.target = "_blank", xx.rel = "noreferrer", xx.style.color = "#8ab4ff", xx.textContent = dH("wasmScreens:reportOnDiscord"), rx.append(xx)
      }
      const cx = document.createElement("div");
      return cx.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", rx.append(cx), Ox.append(rx), document.body.append(Ox), new Promise((rx => {
        const Kx = xx => {
            null === Hx || void 0 === Hx || Hx.removeEventListener("abort", hx), Ox.remove(), rx(xx)
          },
          hx = () => {
            Kx(!1)
          };
        null === Hx || void 0 === Hx || Hx.addEventListener("abort", hx, {
          once: !0
        });
        const Jx = (xx, Hx) => {
          const Ox = document.createElement("button");
          Ox.textContent = dH(xx), Ox.style.cssText = "padding:0.5rem 1.25rem;font:inherit", Ox.addEventListener("click", (() => {
            Kx(Hx)
          })), cx.append(Ox)
        };
        null !== xx.cancel && Jx(xx.cancel, !1), Jx(xx.confirm, !0)
      }))
    }
    var bH = Ox(10426),
      MH = Ox(737),
      QH = Ox(1235),
      mH = Ox(2343),
      sH = Ox(390),
      nH = Ox(2671),
      lH = Ox(38270),
      eH = Ox(2677),
      pH = Ox(41123),
      EH = Ox(5844),
      RH = Ox(43416),
      UH = Ox(812),
      qH = Ox(769),
      LH = Ox(803),
      VH = Ox(4290),
      wH = Ox(2336),
      BH = Ox(2715),
      ZH = Ox(4778);
    let gH = null;
    var CH = Ox(1373),
      kH = Ox(1379),
      yH = Ox(2186),
      vH = Ox(5458),
      xO = Ox(5521),
      HO = Ox(4998),
      OO = Ox(59),
      rO = Ox(385),
      KO = Ox(381),
      hO = Ox(35867),
      cO = Ox(369),
      JO = Ox(43476),
      tO = Ox(5948),
      SO = Ox(5477);
    var DO = Ox(5486),
      oO = Ox(29);

    function iO(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Ox;
        const rx = Hx(),
          Kx = xx ? rx.getContext("webgl") : rx.getContext("webgl2");
        return null !== Kx && (null === (Ox = Kx.getExtension("WEBGL_lose_context")) || void 0 === Ox || Ox.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var XO = Ox(1999);
    var IO = Ox(40045),
      jO = Ox(43482);
    class NO {
      constructor(xx, Hx, Ox) {
        this.showView = xx, this.holdForAd = Hx, this.render = Ox
      }
      pointerUnlockRequestsChanged() {
        (0, JO.B)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, JO.o)())
        }]
      }
      setGameViewShown(xx) {
        this.showView(xx)
      }
      setGameView(xx) {
        (0, jO.m)(xx)
      }
      videoAdHold(xx, Hx) {
        this.holdForAd(xx, Hx)
      }
      gameRender() {
        return this.render()
      }
    }
    class AO {
      leave(xx) {
        ! function(xx) {
          if (null !== (0, ix.c)().websocketUrl) try {
            (0, Lx.J)().leaveGame(xx)
          } finally {
            (0, ix.p)({
              websocketUrl: null
            })
          }
        }(xx)
      }
      isReplay() {
        return !1
      }
    }
    class fO {
      constructor(xx) {
        this.workMs = xx
      }
      watchFrameStarts(xx) {
        return (0, Lx.o)(xx)
      }
      watchFrames(xx) {
        return (0, Lx.n)(xx)
      }
      watchTicks(xx) {
        return (0, Lx.r)(xx)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var TO = Ox(38676),
      aO = Ox(1611),
      PO = Ox(43485);

    function zO(xx) {
      return xx >= 0 ? Math.min(1, xx) : 0
    }

    function WO(xx, Hx) {
      const {
        fade: Ox
      } = xx;
      return null === Ox || Hx - Ox.at >= Ox.ms ? xx.volume : Ox.from + (xx.volume - Ox.from) * Math.max(0, (Hx - Ox.at) / Ox.ms)
    }

    function YO(xx) {
      const Hx = Object.entries(xx),
        Ox = new Uint32Array(Hx.length);
      let rx = 0;
      for (const [cx, [, Jx]] of Hx.entries()) Ox[cx] = Jx.length, rx += Jx.length;
      const Kx = new Float64Array(3 * rx);
      let hx = 0;
      for (const [, cx] of Hx)
        for (const xx of cx) Kx.set(xx, hx), hx += 3;
      return {
        blocks: Hx.map((xx => {
          let [Hx] = xx;
          return Hx
        })).join("\0"),
        counts: Ox,
        values: Kx
      }
    }
    class FO {
      constructor(xx, Hx) {
        this.core = xx, this.warn = Hx, this.latest = 0
      }
      async feed() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uO;
        const Hx = ++this.latest;
        let Ox;
        try {
          Ox = await xx()
        } catch (rx) {
          return void(this.core.isStopped || Hx !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", rx))
        }
        Hx === this.latest && (this.core.setBlockColours(Ox) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function uO() {
      return YO((await Ox.e(239).then((() => Ox(36166)))).averageColors)
    }
    var dO = Ox(5956),
      GO = Ox(5964),
      bO = Ox(38560),
      MO = Ox(4746),
      QO = Ox(38225),
      mO = Ox(38519),
      sO = Ox(724),
      nO = Ox(39394),
      lO = Ox(722),
      eO = Ox(409),
      pO = Ox(38466);
    const EO = [3e4, 12e4, 3e5];
    class RO extends Error {}
    const UO = {
      mobTypes: sO.l,
      vehicleTypes: nO.e,
      mobAiStates: sO.j,
      playerPoses: lO.w
    };
    var qO = Ox(38455),
      LO = Ox(38488),
      VO = Ox(38551),
      wO = Ox(1518),
      BO = Ox(4236),
      ZO = Ox(43492),
      gO = Ox(43498),
      CO = Ox(2738),
      kO = Ox(41411),
      yO = Ox(5983),
      vO = Ox(3594);
    const xr = vO.z.KeysDisabled | vO.z.LookFrozen | vO.z.ClicksSuppressed,
      Hr = CO.o;
    var Or = (0, gO.e)("resumingConn");
    class rr {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = xx, this.now = Hx, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, Or, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new kO.b({
          reconnect: xx => this.reconnect(xx),
          isLive: () => xx.isLive(),
          onReconnected: Hx => {
            this.landed = Hx, xx.onReconnected(Hx), this.landIfResumed()
          },
          onGaveUp: (Hx, Ox) => {
            this.abortAttempt(), xx.onGaveUp(Hx, Ox)
          },
          freeze: Hx => {
            xx.bR(Hx), (0, yO.l)(xr, Hx ? xr : 0, "reconnectFreeze")
          },
          releaseSeat: xx => {
            this.releaseSeat(xx)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, ZO.e)(this, Or)[Or]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(xx) {
        let {
          conn: Hx,
          graceMs: Ox,
          sessionBased: rx,
          replayOffer: Kx
        } = xx;
        this.session.onInitialInfo(Ox, rx), this.isResuming() && (this.initialInfoConn = Hx, this.initialInfoOffer = Kx, this.landIfResumed())
      }
      onResumeComplete(xx) {
        0 !== xx && (xx === (0, ZO.e)(this, Or)[Or] ? ((0, ZO.e)(this, Or)[Or] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = xx))
      }
      onDropped(xx) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, ZO.e)(this, Or)[Or] = 0, this.session.onConnectionLost(xx)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, ZO.e)(this, Or)[Or] = 0, this.session.end()
      }
      reconnect(xx) {
        const Hx = this.attempt;
        if (null !== Hx && this.awaitingJoinRoom(Hx)) return Hx.result;
        this.abortAttempt();
        const Ox = new AbortController,
          rx = this.drops,
          Kx = {
            attachedAt: null
          },
          hx = this.shell.reconnect(xx, Ox.signal, (() => {
            Kx.attachedAt = this.now()
          })).then((xx => {
            if (this.clearAttempt(cx), this.drops !== rx) throw new Error("the resumed room dropped before its attempt settled");
            return xx
          }), (xx => {
            throw this.clearAttempt(cx), xx
          })),
          cx = {
            abort: Ox,
            socket: Kx,
            result: hx
          };
        return this.attempt = cx, hx
      }
      clearAttempt(xx) {
        this.attempt === xx && (this.attempt = null)
      }
      abortAttempt() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Hx = this.attempt;
        this.attempt = null, null === Hx || void 0 === Hx || Hx.abort.abort(xx)
      }
      awaitingJoinRoom(xx) {
        const Hx = xx.socket.attachedAt;
        return null !== Hx && this.now() - Hx < Hr
      }
      releaseSeat(xx) {
        const Hx = this.attempt,
          Ox = null !== Hx && this.awaitingJoinRoom(Hx);
        this.abortAttempt(new HH.s), Ox || this.shell.releaseSeat(xx)
      }
      landIfResumed() {
        const xx = this.landed;
        if (null !== xx && xx.conn === this.initialInfoConn) {
          const Hx = this.initialInfoOffer && this.completedEarlyConn !== xx.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Hx) return void this.session.onResumed();
          (0, ZO.e)(this, Or)[Or] = xx.conn, this.session.onResuming()
        }
      }
    }
    var Kr = Ox(41414),
      hr = Ox(43503),
      cr = Ox(38502),
      Jr = Ox(38496),
      tr = Ox(2578),
      Sr = Ox(2282),
      Dr = Ox(5339),
      or = Ox(38528),
      ir = Ox(6258);

    function Xr(xx) {
      let {
        pack: Hx,
        gameSource: Ox
      } = xx;
      if (null !== Ox && "" !== Ox) return `game:${Ox}`;
      if (null === Hx) return "default";
      const {
        id: rx,
        version: Kx
      } = Hx.metaData;
      if (rx !== tr.p.CUSTOM) return `${rx}@${Kx}`;
      const hx = [];
      for (const cx of [Hx.textureOverrides, Hx.modelOverrides, Hx.animations])
        for (const [xx, Hx] of Object.entries(null !== cx && void 0 !== cx ? cx : {})) hx.push(`${xx}:${Hx.length}`);
      return `${rx}:${(0,Sr.t)(hx.join())}`
    }
    var Ir = Ox(5508),
      jr = Ox(4764),
      Nr = Ox(43506),
      Ar = Ox(773),
      fr = Ox(4768),
      Tr = Ox(99),
      ar = Ox(4340),
      Pr = Ox(4309),
      zr = Ox(4330),
      Wr = Ox(4317),
      Yr = Ox(5593),
      Fr = Ox(5350),
      ur = Ox(38592),
      dr = Ox(38584);
    var Gr = Ox(4978),
      br = Ox(3602),
      Mr = Ox(1975),
      Qr = Ox(2019),
      mr = Ox(1499),
      sr = Ox(824),
      nr = Ox(111),
      lr = Ox(345),
      er = Ox(41440),
      pr = Ox(3611),
      Er = Ox(5978),
      Rr = Ox(4160),
      Ur = Ox(43512);
    const qr = 1e3 / 72,
      Lr = 1e3,
      Vr = {
        look: 1 / 0,
        press: 1 / 0
      };
    let wr = null,
      Br = !1;

    function Zr(xx, Hx) {
      if (!Br) return;
      null !== wr && wr[Hx ? "lookStamps" : "pressStamps"]++;
      const Ox = Hx ? "look" : "press";
      xx < Vr[Ox] && (Vr[Ox] = xx)
    }

    function gr(xx, Hx, Ox, rx) {
      if ("mid_frames" !== Hx) return xx;
      const {
        parts: Kx,
        overridden: hx
      } = (0, Wr.h)();
      if (!Kx.has("transfer")) return console.info(`[mid frames] parts ${[...Kx].join(",")||"none"}: no transfer`), xx;
      hx && console.info(`[mid frames] parts ${[...Kx].join(",")}`);
      const cx = Ox ? rx ? function() {
        var xx;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Hx = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Hx || void 0 === Hx || null === (xx = Hx.getExtension("WEBGL_lose_context")) || void 0 === xx || xx.loseContext(), null !== Hx
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== cx ? (console.info(`[mid frames] none this session: ${cx}`), xx) : xx.transferControlToOffscreen()
    }
    class Cr {
      constructor() {
        this.element = null
      }
      set(xx) {
        if (xx === (null !== this.element)) return;
        var Hx;
        if (!xx) return null === (Hx = this.element) || void 0 === Hx || Hx.remove(), void(this.element = null);
        const Ox = document.createElement("div");
        Ox.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Ox), Ox.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Ox
      }
    }
    class kr {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = xx, this.sumMs = 0, this.count = 0
      }
      add(xx) {
        this.sumMs += xx, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * xx) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class yr {
      constructor(xx, Hx, Ox) {
        var rx, Kx;
        this.arm = xx, this.offscreen = Hx, this.host = Ox, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Cr, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Rr.o)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new kr(null === (rx = this.lagSamples) || void 0 === rx ? void 0 : rx.raf), this.lagMid = new kr(null === (Kx = this.lagSamples) || void 0 === Kx ? void 0 : Kx.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: hx,
          overridden: cx
        } = (0, Wr.h)();
        this.parts = hx, this.partsOverridden = cx, this.since = performance.now(), Br = !0, Vr.look = 1 / 0, Vr.press = 1 / 0, null !== this.lagSamples && (wr = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(xx, Hx, Ox, rx) {
          window.__bloxdMidFrameLag = () => ({
            arm: xx,
            offscreen: Hx,
            raf: vr(Ox.raf),
            mid: vr(Ox.mid),
            counts: {
              ...rx
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, wr))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(xx, Hx) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && xx && !(0, Ur.h)(Lr, Hx)
      }
      animationFrame(xx) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(xx - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = xx
      }
      afterAnimationFrame(xx, Hx, Ox) {
        const rx = performance.now();
        "drawn" === Hx && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, rx, !0));
        const Kx = this.host.inGame();
        if (this.hold.set(this.holds(Kx, rx)), rx - this.since >= 6e4 && this.bo(rx), !this.drawsMids) return;
        const hx = this.intervalMs(),
          cx = this.skipWhy(Kx, hx, Hx, rx - Ox, rx);
        null === cx ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, xx + hx / 2 - rx))) : this.skip(cx)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), Br = !1, this.bo(performance.now())
      }
      skipWhy(xx, Hx, Ox, rx, Kx) {
        return xx ? document.hidden ? "hidden" : (0, Ur.h)(Lr, Kx) ? "projected" : Hx >= qr && Hx <= 20 ? "paced" === Ox ? "gpu_paced" : Math.max(rx, this.midCostMs) > Hx / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, Ur.h)(Lr, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const xx = performance.now(),
          Hx = this.host.runMid(xx);
        switch (this.midCostMs = performance.now() - xx, Hx) {
          case dO.Fb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case dO.Fb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case dO.Fb.NotDrawn:
            this.skip("not_drawn");
            break;
          case dO.Fb.Refused:
            this.skip("refused"), this.countRefusal(xx)
        }
      }
      intervalMs() {
        var xx;
        const Hx = [...this.intervals].sort(((xx, Hx) => xx - Hx));
        return 0 === Hx.length ? Number.NaN : null !== (xx = Hx[Hx.length >> 1]) && void 0 !== xx ? xx : Number.NaN
      }
      skip(xx) {
        var Hx;
        this.skips.set(xx, (null !== (Hx = this.skips.get(xx)) && void 0 !== Hx ? Hx : 0) + 1), null !== this.lagSamples && this.count(`skip_${xx}`)
      }
      countRefusal(xx) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Hx = this.host.midRefusal(xx);
        0 === Hx && this.count("refused_unexplained");
        for (let Ox = 0; Ox < 32; Ox++) Hx & 1 << Ox && this.count(`refused_bit_${Ox}`)
      }
      count(xx) {
        var Hx;
        null !== this.lagSamples && null !== wr && (wr[xx] = (null !== (Hx = wr[xx]) && void 0 !== Hx ? Hx : 0) + 1)
      }
      drew(xx, Hx, Ox) {
        const rx = Ox ? Math.min(Vr.look, Vr.press) : Vr.look;
        rx !== 1 / 0 && xx.add(Hx - rx), Vr.look = 1 / 0, Ox && (Vr.press = 1 / 0)
      }
      bo(xx) {
        var Hx, Ox;
        const rx = (xx - this.since) / 1e3;
        if (0 === this.rafDrawn || rx <= 0) return void(this.since = xx);
        const Kx = this.intervalMs(),
          hx = {
            seconds: Math.round(rx),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / rx * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Kx) ? Math.round(10 * Kx) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [cx, Jx] of this.skips) hx[`skip_${cx}`] = Jx;
        (0, wO.logClientMeasurement)("mid_frames", hx, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = xx, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new kr(null === (Hx = this.lagSamples) || void 0 === Hx ? void 0 : Hx.raf), this.lagMid = new kr(null === (Ox = this.lagSamples) || void 0 === Ox ? void 0 : Ox.mid)
      }
    }

    function vr(xx) {
      const Hx = [...xx].sort(((xx, Hx) => xx - Hx)),
        Ox = xx => {
          var Ox;
          return 0 === Hx.length ? null : null !== (Ox = Hx[Math.min(Hx.length - 1, Math.ceil(xx * Hx.length) - 1)]) && void 0 !== Ox ? Ox : null
        };
      return {
        n: Hx.length,
        p50: Ox(.5),
        p90: Ox(.9),
        p99: Ox(.99)
      }
    }
    const xK = new Set([dO.jb.KeyDown, dO.jb.MouseMove, dO.jb.MouseDown, dO.jb.Wheel, dO.jb.TouchStart, dO.jb.TouchMove]);

    function HK(xx) {
      return (xx.shiftKey ? dO.Hb.Shift : 0) | (xx.ctrlKey ? dO.Hb.Ctrl : 0) | (xx.altKey ? dO.Hb.Alt : 0) | (xx.metaKey ? dO.Hb.Meta : 0) | ("repeat" in xx && xx.repeat ? dO.Hb.Repeat : 0) | (xx.isTrusted ? 0 : dO.Hb.Untrusted | function(xx) {
        try {
          const {
            editable: Hx,
            outsideView: Ox
          } = (0, er.i)(xx.target);
          return (Hx ? dO.Hb.UntrustedEditable : 0) | (Ox ? dO.Hb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(xx))
    }

    function OK(xx) {
      return "touchOnly" !== (0, nr.d)() && "function" === typeof xx.requestPointerLock && !(0, sr.h)(navigator.userAgent)
    }

    function rK(xx) {
      return 0 === xx.button ? xx.altKey ? Er.j["Alt+Left Click"] : Er.j.Mouse1 : 1 === xx.button ? Er.j.Mouse2 : Er.j.Mouse3
    }
    const KK = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      hK = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      cK = 32768,
      JK = 1;

    function tK(xx) {
      return Math.min(Math.max(Math.round(xx), 0), 65535)
    }

    function SK(xx, Hx, Ox) {
      const rx = [],
        Kx = (xx, Hx, Ox, Kx) => {
          const hx = xx => {
            (0, Qr.y)(xx) || Ox(xx)
          };
          xx.addEventListener(Hx, hx, Kx), rx.push((() => {
            xx.removeEventListener(Hx, hx, Kx)
          }))
        },
        hx = {
          capture: !0,
          passive: !0
        },
        cx = (xx, Ox, rx, Kx, hx) => (!(0, pr.e)() || !xK.has(xx)) && (Hx(xx, Ox, rx, Kx, hx), !0),
        Jx = () => document.pointerLockElement === xx,
        tx = (0, lr.g)(),
        Sx = xx => {
          xx.ctrlKey && Ox.ctrlCombosAreGames() && !(0, yO.i)(xx.target) && xx.preventDefault()
        },
        Dx = (xx, rx, Kx) => {
          Ox.inspect(xx, rx, !1), Hx(dO.jb.KeyUp, rx, 0, 0, (0, br.r)(Kx, xx.timeStamp)), Ox.keyReleased(rx)
        },
        ox = new Map,
        ix = (xx, Hx, Ox) => xx[Ox] || ("AltRight" === Hx || "ControlLeft" === Hx) && xx.getModifierState("AltGraph"),
        Xx = new Map,
        Ix = () => {
          ox.clear(), Xx.clear()
        },
        jx = xx => {
          if (xx.isTrusted && document.hasFocus())
            for (const [Hx, Ox] of Xx) Xx.delete(Hx), ix(xx, Hx, Ox) || (ox.delete(Hx), Dx(xx, Er.j[Hx], HK(xx)))
        };
      xx.tabIndex = -1;
      let Nx = 0,
        Ax = 0;
      const fx = () => {
        const Hx = xx.getBoundingClientRect();
        Nx = Hx.left, Ax = Hx.top
      };
      let Tx = "mouse";
      const ax = () => !Jx() && ("mouse" === Tx || !Ox.touchUiShown()),
        Px = (xx, Hx, Ox) => {
          const rx = (tK(xx.clientX - Nx) | tK(xx.clientY - Ax) << 16) >>> 0;
          cx(dO.jb.MouseMove, dO.Ib.Point, Hx, Ox, rx)
        };
      let zx = !1,
        Wx = 0;
      const Yx = () => {
        zx && (zx = !1, Ox.viewShown() && (0, JO.N)())
      };
      rx.push((() => {
        clearTimeout(Wx)
      })), Kx(window, "keydown", (xx => {
        "Escape" === xx.key ? (0, JO.H)(!0) : xx.repeat || (0, yO.i)(xx.target) || (zx = !0, clearTimeout(Wx), Wx = window.setTimeout(Yx, 0))
      }), hx), Kx(window, "keydown", (xx => {
        Yx(), Sx(xx), jx(xx);
        const Hx = Er.j[xx.code];
        if ("number" !== typeof Hx || !Ox.viewShown()) return;
        const rx = (0, yO.i)(xx.target);
        rx || !Ox.prevents(Hx) && !KK.has(xx.code) || xx.preventDefault(), xx.repeat || Ox.inspect(xx, Hx, !0), cx(dO.jb.KeyDown, Hx, 0, 0, (0, br.r)(HK(xx), xx.timeStamp)) && ox.set(xx.code, Hx), rx || Ox.keyPressed(Hx)
      }), {
        capture: !1,
        passive: !1
      }), Kx(window, "keyup", (xx => {
        "Escape" === xx.key && (0, JO.H)(!1), Sx(xx), ox.delete(xx.code), Xx.delete(xx.code), jx(xx);
        const Hx = Er.j[xx.code];
        "number" === typeof Hx && Dx(xx, Hx, HK(xx))
      }), {
        capture: !0,
        passive: !1
      }), Kx(window, "mousemove", (xx => {
        "mouse" === Tx && ax() ? Px(xx, xx.movementX, xx.movementY) : Jx() ? (Zr(xx.timeStamp, !0), cx(dO.jb.MouseMove, dO.Ib.Stamped, xx.movementX, xx.movementY, (0, br.r)(0, xx.timeStamp))) : cx(dO.jb.MouseMove, 0, xx.movementX, xx.movementY, 0)
      }), hx);
      let Fx = 0,
        ux = 0;
      const dx = [];
      let Gx = !1,
        bx = !1;
      Kx(xx, "mousedown", (xx => {
        if ((0, pr.e)()) return;
        jx(xx);
        const rx = 1 << xx.button;
        if (!Jx() && (0, JO.M)() && (0, JO.d)() && (bx = !0, !Gx)) return void(Fx |= rx);
        Fx &= ~rx;
        const Kx = xx.button <= 2 ? rK(xx) : void 0;
        void 0 !== Kx && (dx[xx.button] = Kx, Ox.inspect(xx, Kx, !0)), ax() && Px(xx, 0, 0), Hx(dO.jb.MouseDown, xx.button, xx.clientX, xx.clientY, (0, br.r)(HK(xx), xx.timeStamp)), ux |= rx, void 0 !== Kx && Ox.keyPressed(Kx)
      }), hx), Kx(window, "mouseup", (xx => {
        var rx;
        jx(xx);
        const Kx = 1 << xx.button,
          hx = 0 !== (Fx & ~ux & Kx);
        if (Fx &= ~Kx, ux &= ~Kx, hx) return;
        const cx = xx.button <= 2 ? null !== (rx = dx[xx.button]) && void 0 !== rx ? rx : rK(xx) : void 0;
        void 0 !== cx && Ox.inspect(xx, cx, !1), Hx(dO.jb.MouseUp, xx.button, xx.clientX, xx.clientY, (0, br.r)(HK(xx), xx.timeStamp)), void 0 !== cx && Ox.keyReleased(cx)
      }), hx), Kx(xx, "contextmenu", (xx => {
        xx.preventDefault()
      }), {
        passive: !1
      });
      const Mx = xx => {
        (Jx() || (0, JO.n)() && (0, mr.z)()) && (xx.ctrlKey || tx && !document.fullscreenElement) && xx.preventDefault()
      };
      Kx(xx, "wheel", (xx => {
        Mx(xx), jx(xx), cx(dO.jb.Wheel, xx.deltaMode, xx.deltaX, xx.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const Qx = {
          capture: !0,
          passive: !1
        },
        mx = xx => {
          xx ? window.addEventListener("wheel", Mx, Qx) : window.removeEventListener("wheel", Mx, Qx)
        };
      mx((0, JO.n)()), rx.push((0, JO.t)(mx)), rx.push((() => {
        mx(!1)
      }));
      const sx = new Map,
        nx = new Set,
        lx = xx => {
          const Hx = "stylus" === xx.touchType;
          for (const Ox of sx.values())
            if (!Ox.touched && (Hx || Math.abs(xx.clientX - Ox.x) <= JK && Math.abs(xx.clientY - Ox.y) <= JK)) return Ox.touched = !0, !0;
          return !1
        },
        ex = xx => 32767 & xx,
        px = new Set,
        Ex = xx => Ox => {
          Zr(Ox.timeStamp, xx === dO.jb.TouchMove);
          const rx = (0, br.r)(HK(Ox), Ox.timeStamp);
          xx !== dO.jb.TouchStart && xx !== dO.jb.TouchMove || ((xx, Ox) => {
            const rx = xx.touches;
            if (rx)
              for (const Kx of px) {
                let xx = !1;
                for (let Hx = 0; Hx < rx.length && !xx; Hx++) xx = ex(rx[Hx].identifier) === Kx;
                xx || (px.delete(Kx), Hx(dO.jb.TouchCancel, Kx, 0, 0, Ox))
              }
          })(Ox, rx);
          const Kx = Ox.changedTouches;
          for (let Hx = 0; Hx < Kx.length; Hx++) {
            const Ox = Kx[Hx];
            if (xx === dO.jb.TouchStart && lx(Ox) && nx.add(Ox.identifier), nx.has(Ox.identifier)) {
              xx !== dO.jb.TouchEnd && xx !== dO.jb.TouchCancel || nx.delete(Ox.identifier);
              continue
            }
            const hx = ex(Ox.identifier),
              Jx = cx(xx, hx, Ox.clientX - Nx, Ox.clientY - Ax, rx);
            xx === dO.jb.TouchStart ? Jx && px.add(hx) : xx !== dO.jb.TouchMove && px.delete(hx)
          }
        },
        Rx = Ex(dO.jb.TouchStart);
      Kx(xx, "touchstart", (xx => {
        xx.preventDefault(), (0, pr.e)() || (Ox.touchStarting(), Rx(xx))
      }), {
        passive: !1
      }), Kx(xx, "touchmove", Ex(dO.jb.TouchMove), hx), Kx(xx, "touchend", Ex(dO.jb.TouchEnd), hx), Kx(xx, "touchcancel", Ex(dO.jb.TouchCancel), hx);
      const Ux = xx => cK | 32767 & xx,
        qx = (xx, Hx) => {
          cx(xx, Ux(Hx.pointerId), Hx.clientX - Nx, Hx.clientY - Ax, (0, br.r)(HK(Hx), Hx.timeStamp))
        };
      Kx(window, "pointerdown", (Hx => {
        Tx = Hx.pointerType, "mouse" === Hx.pointerType && Hx.target !== xx && Ox.viewShown() && (0, JO.O)()
      }), hx), Kx(xx, "pointerdown", (xx => {
        "pen" === xx.pointerType && 0 === xx.button && (0, JO.n)() && (0, mr.z)() && (xx.preventDefault(), (0, pr.e)() || (sx.set(xx.pointerId, {
          x: xx.clientX,
          y: xx.clientY,
          touched: !1
        }), Ox.touchStarting(), qx(dO.jb.TouchStart, xx)))
      }), {
        passive: !1
      }), Kx(window, "pointermove", (xx => {
        Tx = xx.pointerType, sx.has(xx.pointerId) && qx(dO.jb.TouchMove, xx), "mouse" !== xx.pointerType && ax() && Px(xx, 0, 0)
      }), hx);
      const Lx = xx => Hx => {
        sx.delete(Hx.pointerId) && qx(xx, Hx)
      };
      Kx(window, "pointerup", Lx(dO.jb.TouchEnd), hx), Kx(window, "pointercancel", Lx(dO.jb.TouchCancel), hx);
      let Vx = 0,
        wx = !1;
      const Bx = () => {
          Vx = 0, wx && Ox.coverHeld() || (fx(), Ox.resized())
        },
        Zx = () => {
          if (wx && Ox.coverHeld()) return;
          const xx = Ox.sizeCanvas();
          null !== xx && (wx = !0, Hx(dO.jb.Resize, 0, xx.cssWidth, xx.cssHeight, (0, br.l)(xx.renderScale))), fx(), Ox.resized(), 0 === Vx && (Vx = requestAnimationFrame(Bx))
        };
      Kx(window, "resize", Zx, hx), rx.push(Ox.watchRenderScale(Zx)), rx.push((() => {
        cancelAnimationFrame(Vx)
      })), Kx(window, "focus", (xx => {
        xx.isTrusted && (Hx(dO.jb.Focus, 0, 0, 0, 0), Ox.viewShown() && (0, JO.O)())
      }), {
        passive: !0
      });
      const gx = () => {
          (0, JO.H)(!1), Fx = 0
        },
        Cx = () => {
          px.clear(), sx.clear(), nx.clear()
        };
      let kx = 0,
        yx = 0;
      Kx(window, "blur", (rx => {
        gx(), (0, JO.l)();
        for (const xx of ox.keys()) {
          const Hx = hK.get(xx);
          void 0 !== Hx && Xx.set(xx, Hx)
        }
        rx.isTrusted && ((xx => {
          for (const [Ox, rx] of sx) Hx(dO.jb.TouchCancel, Ux(Ox), rx.x, rx.y, (0, br.r)(0, xx));
          sx.clear()
        })(rx.timeStamp), Hx(dO.jb.Blur, dO.j.KeepTouches, 0, 0, 0)), tx && rx.isTrusted && (clearTimeout(yx), yx = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const xx of ox.values()) Dx(rx, xx, 0);
            Ix()
          }
        }), 0)), clearTimeout(kx), kx = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, mr.z)() && Ox.viewShown() && xx.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), rx.push((() => {
        clearTimeout(kx), clearTimeout(yx)
      })), Kx(window, "mousedown", (Hx => {
        tx && Hx.isTrusted && !document.hasFocus() && (0, mr.z)() && Ox.viewShown() && (window.focus(), xx.focus({
          preventScroll: !0
        }))
      }), hx), Kx(document, "visibilitychange", (() => {
        document.hidden ? (Hx(dO.jb.Blur, 0, 0, 0, 0), Cx()) : document.hasFocus() && Hx(dO.jb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), rx.push((0, pr.k)((() => {
        gx(), Hx(dO.jb.Blur, dO.j.Release, 0, 0, 0), Ox.keysReleased(), Ix(), ux = 0, Cx(), Hx(dO.jb.Joystick, 0, 0, 0, 0), document.hasFocus() && Hx(dO.jb.Focus, 0, 0, 0, 0)
      })));
      const vx = !Ox.canLock(),
        xH = () => vx && !(0, JO.n)() ? dO.cc.Lockless : dO.cc.Released,
        HH = () => {
          Jx() && (Gx = !1, bx = !1), Hx(dO.jb.PointerLock, Jx() ? dO.cc.Locked : xH(), 0, 0, 0), (0, JO.L)(Jx())
        };
      return Kx(document, "pointerlockchange", HH, {
        passive: !0
      }), Kx(document, "pointerlockerror", (() => {
        Gx ||= bx, bx = !1, (0, JO.r)()
      }), {
        passive: !0
      }), vx && rx.push((0, JO.t)((() => {
        Hx(dO.jb.PointerLock, xH(), 0, 0, 0)
      }))), Zx(), Hx(document.hasFocus() ? dO.jb.Focus : dO.jb.Blur, 0, 0, 0, 0), HH(), () => {
        for (const xx of rx.splice(0)) xx()
      }
    }
    var DK = Ox(4648),
      oK = Ox(35895),
      iK = Ox(35886),
      XK = Ox(2385);
    const IK = new Map(Er.b.map(((xx, Hx) => [xx, Hx]))),
      jK = ["jump", "primary-fire", "alt-fire"],
      NK = ["primary-fire", "alt-fire"];

    function AK(xx) {
      return `${XK.c}${xx}`
    }
    const fK = ["forward", "backward", "left", "right", "sprint", "jump"];

    function TK(xx) {
      const Hx = [];
      for (const Ox of xx) {
        const xx = "string" === typeof Ox ? Er.j[Ox] : void 0;
        "number" === typeof xx && Hx.push(xx)
      }
      return Hx
    }
    class aK {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [xx, Hx] of Object.entries(Er.f)) this.keys.set(xx, Hx);
        this.updateKeySets()
      }
      prevents(xx) {
        return this.preventKeys.has(xx)
      }
      moves(xx) {
        return this.movementKeys.has(xx)
      }
      checks(xx, Hx) {
        return (Hx ? this.checkedDown : this.checkedUp).has(xx)
      }
      sync(xx, Hx) {
        for (const [Ox, rx] of this.keys) {
          const Kx = xx(AK(Ox)),
            hx = Array.isArray(Kx) ? TK(Kx) : Er.f[Ox];
          (hx.length !== rx.length || hx.some(((xx, Hx) => xx !== rx[Hx]))) && this.bind(Ox, hx, Hx)
        }
      }
      bind(xx, Hx, Ox) {
        const rx = IK.get(xx);
        if (void 0 !== rx) {
          Ox(dO.jb.Binding, 0, 0, 0, rx | dO.h.Clear << 8);
          for (const hx of [...Hx, ...null !== (Kx = Er.g[xx]) && void 0 !== Kx ? Kx : []]) {
            var Kx;
            Ox(dO.jb.Binding, hx, 0, 0, rx | dO.h.Add << 8)
          }
          this.keys.set(xx, Hx), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const rx of Er.l)
          for (const Hx of null !== (xx = this.keys.get(Er.b[rx])) && void 0 !== xx ? xx : []) {
            var xx;
            this.preventKeys.add(Hx)
          }
        this.movementKeys.clear();
        for (const rx of fK)
          for (const xx of null !== (Hx = this.keys.get(rx)) && void 0 !== Hx ? Hx : []) {
            var Hx;
            this.movementKeys.add(xx)
          }
        for (const [rx, Kx] of [
            [this.checkedDown, jK],
            [this.checkedUp, NK]
          ]) {
          rx.clear();
          for (const xx of Kx)
            for (const Hx of null !== (Ox = this.keys.get(xx)) && void 0 !== Ox ? Ox : []) {
              var Ox;
              rx.add(Hx)
            }
        }
      }
    }
    var PK = Ox(5969),
      zK = Ox(39041);
    const WK = "[bloxd-wasm-client]";

    function YK() {
      return "inGame" === iH.b.get("gameState") && !(0, Mr.n)()
    }
    let FK = null;

    function uK(xx, Hx) {
      FK && Hx.writePendingInput() && FK.push(function(xx, Hx) {
        let Ox = "";
        for (const rx of Hx) Ox += rx.toString(16).padStart(2, "0");
        return Ox ? `${xx} ${Ox}` : String(xx)
      }(xx, Hx.rings.input.written()))
    }
    const dK = [];

    function GK(xx, Hx, Ox, rx) {
      xx === dO.R.InputAction && rx === dO.eb && dK.push(Hx.getUint32(Ox, !0))
    }
    var bK = Ox(43521),
      MK = Ox(38513);
    const QK = 6e4,
      mK = 3e5;
    var sK = Ox(5249);
    const nK = "wasmJoinWarm",
      lK = 8,
      eK = 64;

    function pK(xx) {
      return "number" === typeof xx && Number.isInteger(xx) && xx >= 0 && xx <= 4294967295
    }

    function EK(xx) {
      if ("object" !== typeof xx || null === xx) return !1;
      const {
        game: Hx,
        codes: Ox
      } = xx;
      return "string" === typeof Hx && "" !== Hx && Array.isArray(Ox) && Ox.every(pK)
    }

    function RK(xx) {
      const Hx = xx.getItem(nK);
      return Array.isArray(Hx) ? Hx.filter(EK).slice(0, lK) : []
    }

    function UK(xx) {
      var Hx;
      const Ox = RK(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oO.g),
        rx = null === xx ? Ox[0] : Ox.find((Hx => Hx.game === xx));
      return Uint32Array.from(null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.codes.slice(0, eK)) && void 0 !== Hx ? Hx : [])
    }
    var qK = Ox(43527),
      LK = Ox(8);

    function VK(xx, Hx) {
      const Ox = LK.qb.encode(Hx);
      ! function(xx, Hx) {
        let Ox = Hx >= 0 ? 2 * Hx : 2 * -Hx - 1;
        for (; Ox >= 128;) xx.push(Ox % 128 | 128), Ox = Math.floor(Ox / 128);
        xx.push(Ox)
      }(xx, Ox.length);
      for (const rx of Ox) xx.push(rx)
    }
    let wK, BK, ZK;
    (() => {
      const xx = [0, "=", "v", "length", 1, "a", "resolv", "e", "then", "postCo", "okies", null, 2, "string", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "Serial", "izatio", "n erro", "r for ", "data '", "': ", 235, "b", "c", !1, void 0, 178, "d", 1023, 35, 65536, 10, 55296, 56320, 123, 6, 12, 63, 128, 193, 246, 93, 3, 54, 192, 18, 4, "Invalid byte index", 255, 224, 223, 31, "Invalid continuation byte", 240, "f", 15, 221, 7, 58, "_", 36, 5, !0, 237, 16, 160, "Block ", "image "];

      function Hx() {}
      "UYjpii" in Hx && function(...Hx) {
        Hx[xx[3]] = xx[0]
      }();
      const rx = (0, LK[xx[2]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + xx[1]),
        Kx = (0, LK[xx[2]])("QkFCWUxPTg=="),
        hx = (0, LK[xx[2]])("QW5kZXNpdGU="),
        cx = (0, LK[xx[2]])("U21vb3RoIEdyYW5pdGU="),
        Jx = (0, LK[xx[2]])("RGlvcml0ZQ=="),
        tx = async (rx, Kx, hx, cx) => {
          "GGisJe" in Hx && function(...Hx) {
            Dx(Hx[xx[3]] = xx[0], Hx[xx[5]] = function(Hx) {
              var Ox, rx, Kx, hx, cx = Hx.length;
              for (Dx(Ox = [], rx = xx[0], Kx = xx[0], Hx.sort(((xx, Hx) => xx - Hx))), hx = xx[0]; hx < cx; hx++)
                if (!(hx > xx[0] && Hx[hx] === Hx[hx - xx[4]]))
                  for (Dx(rx = hx + xx[4], Kx = cx - xx[4]); rx < Kx;)
                    if (Hx[hx] + Hx[rx] + Hx[Kx] < xx[0]) rx++;
                    else if (Hx[hx] + Hx[rx] + Hx[Kx] > xx[0]) Kx--;
              else {
                for (Ox.push([Hx[hx], Hx[rx], Hx[Kx]]); rx < Kx && Hx[rx] === Hx[rx + xx[4]];) rx++;
                for (; rx < Kx && Hx[Kx] === Hx[Kx - xx[4]];) Kx--;
                Dx(rx++, Kx--)
              }
              return Ox
            }, console.log(Hx[xx[5]]))
          }();
          const [{
            clientSideServerUrls: Jx
          }, {
            HttpPayloadType: tx,
            postJsonWithMetricsCookiesAndCustomResponse: Sx
          }] = await Promise.all([Promise[xx[6] + xx[7]]()[xx[8]]((() => Ox(1373))), Promise[xx[6] + xx[7]]()[xx[8]]((() => Ox(1294)))]), ox = Jx.getHttpUrlFromWebSocketUrl(rx.endpoint), ix = rx[xx[9] + xx[10]] === xx[11] ? xx[26] : await rx[xx[9] + xx[10]]();
          await Sx("" + ox + Kx, hx, {
            retries: cx
          }, tx.blob, ix)
        };
      wK = async (Ox, rx) => {
        "bDJXbY" in Hx && function(...Hx) {
          Hx[xx[3]] = xx[0]
        }();
        const Kx = function(xx, Hx, Ox, rx) {
          const Kx = [];
          VK(Kx, xx), VK(Kx, Hx), VK(Kx, Ox);
          for (const hx of rx) Kx.push(hx);
          return Kx
        }(Ox.game, Ox.lobby, Ox.sessionId, rx);
        try {
          function hx(...Hx) {
            Hx[xx[3]] = xx[0]
          }
          "Jud9jeo" in Hx && hx(), await tx(Ox, "/persisted/keep-alive", {
            type: "Po",
            data: Kx
          }, xx[43])
        } catch (cx) {
          function Sx(...Hx) {
            Dx(Hx[xx[3]] = xx[0], Hx[-xx[22]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", Hx[xx[23]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", Hx[xx[24]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", Hx[-xx[22]].match(Hx[xx[23]] + Hx[xx[24]]))
          }
          "KuExX0A" in Hx && Sx(), console.warn(cx)
        }
      };
      const Sx = (...Ox) => (Ox[xx[3]] = xx[12], "U8ro7C" in Hx && function() {
        function Hx(...Hx) {
          Hx[xx[3]] = xx[4];
          const Ox = {};
          for (let rx of Hx[xx[0]].replace(/[^w]/g, "").toLowerCase()) Ox[rx] = Ox[rx] + xx[4] || xx[4];
          return Ox
        }

        function Ox(...Hx) {
          Hx[xx[3]] = xx[12];
          const Ox = buildCharMap(Hx[xx[0]]),
            rx = buildCharMap(Hx[xx[4]]);
          for (let Kx in Ox)
            if (Ox[Kx] !== rx[Kx]) return xx[25];
          return Object.keys(Ox).length !== Object.keys(rx).length ? xx[25] : xx[63]
        }

        function rx(...Hx) {
          Hx[xx[3]] = xx[4];
          return Kx(Hx[xx[0]]) !== 1 / 0
        }

        function Kx(...Hx) {
          if (Hx[xx[3]] = xx[4], !Hx[xx[0]]) return -xx[4];
          const Ox = Kx(Hx[xx[0]].left),
            rx = Kx(Hx[xx[0]].right),
            hx = Math.abs(Ox - rx);
          if (Ox === 1 / 0 || rx === 1 / 0 || hx > xx[4]) return 1 / 0;
          return Math.max(Ox, rx) + xx[4]
        }
        window["__GLOBAL__HELPERS_" + xx[60]] = {
          buildCharacterMap: Hx,
          isAnagrams: Ox,
          isBalanced: rx,
          getHeightBalanced: Kx
        }
      }(), Object.getOwnPropertyDescriptor(Ox[xx[0]], Ox[xx[4]]));

      function Dx() {
        Dx = function() {}
      }
      BK = (...Ox) => {
        if (Ox[xx[3]] = xx[0], "GBZK1HB" in Hx && function() {
            ! function(...Hx) {
              function Ox(...Hx) {
                for (Dx(Hx[xx[3]] = xx[4], Hx[xx[4]] = [], Hx[-xx[27]] = xx[0], Hx[xx[24]] = Hx[xx[0]].length, Hx[xx[28]] = xx[26], Hx[xx[7]] = xx[26]); Hx[-xx[27]] < Hx[xx[24]];) Dx(Hx[xx[28]] = Hx[xx[0]].charCodeAt(Hx[-xx[27]]++), Hx[xx[28]] >= xx[33] && Hx[xx[28]] <= 56319 && Hx[-xx[27]] < Hx[xx[24]] ? (Hx[xx[7]] = Hx[xx[0]].charCodeAt(Hx[-xx[27]]++), (64512 & Hx[xx[7]]) == xx[34] ? Hx[xx[4]].push(((Hx[xx[28]] & xx[29]) << xx[32]) + (Hx[xx[7]] & xx[29]) + xx[31]) : (Hx[xx[4]].push(Hx[xx[28]]), Hx[-xx[27]]--)) : Hx[xx[4]].push(Hx[xx[28]]));
                return Hx[xx[4]]
              }

              function rx(...Ox) {
                for (Dx(Ox[xx[3]] = xx[4], Ox[xx[4]] = Ox[xx[0]].length, Ox[xx[23]] = -xx[4], Ox[xx[30]] = xx[26], Ox[xx[28]] = ""); ++Ox[xx[23]] < Ox[xx[4]];) Ox[xx[30]] = Ox[xx[0]][Ox[xx[23]]], Ox[xx[30]] > 65535 && Dx(Ox[xx[30]] -= xx[31], Ox[xx[28]] += Hx[xx[4]](Ox[xx[30]] >>> xx[32] & xx[29] | xx[33]), Ox[xx[30]] = xx[34] | Ox[xx[30]] & xx[29]), Ox[xx[28]] += Hx[xx[4]](Ox[xx[30]]);
                return Ox[xx[28]]
              }

              function Kx(...Hx) {
                if (Hx[xx[3]] = xx[4], Hx[xx[0]] >= xx[33] && Hx[xx[0]] <= 57343) throw Error("Lone surrogate U+" + Hx[xx[0]].toString(xx[65]).toUpperCase() + " is not a scalar valu" + xx[7])
              }

              function hx(...Ox) {
                return Ox[xx[3]] = xx[12], Hx[xx[4]](Ox[xx[0]] >> Ox[xx[4]] & xx[38] | xx[39])
              }

              function cx(...Ox) {
                return Ox[xx[3]] = xx[4], (4294967168 & Ox[xx[0]]) == xx[0] ? Hx[xx[4]](Ox[xx[0]]) : (Ox[xx[35]] = "", (4294965248 & Ox[xx[0]]) == xx[0] ? Ox[xx[35]] = Hx[xx[4]](Ox[xx[0]] >> xx[36] & xx[52] | xx[45]) : (4294901760 & Ox[xx[0]]) == xx[0] ? Dx(Kx(Ox[xx[0]]), Ox[xx[35]] = Hx[xx[4]](Ox[xx[0]] >> xx[37] & xx[56] | xx[50]), Ox[xx[35]] += hx(Ox[xx[0]], xx[36])) : (4292870144 & Ox[xx[0]]) == xx[0] && Dx(Ox[xx[35]] = Hx[xx[4]](Ox[xx[0]] >> xx[46] & xx[58] | xx[54]), Ox[xx[35]] += hx(Ox[xx[0]], xx[37]), Ox[xx[35]] += hx(Ox[xx[0]], xx[36])), Ox[xx[35]] += Hx[xx[4]](Ox[xx[0]] & xx[38] | xx[39]), Ox[xx[35]])
              }

              function Jx(...Hx) {
                for (Dx(Hx[xx[3]] = xx[4], Hx[xx[40]] = Ox(Hx[xx[0]]), Hx[xx[12]] = Hx[xx[40]].length, Hx[-xx[41]] = -xx[4], Hx[-xx[42]] = xx[26], Hx[xx[7]] = ""); ++Hx[-xx[41]] < Hx[xx[12]];) Dx(Hx[-xx[42]] = Hx[xx[40]][Hx[-xx[41]]], Hx[xx[7]] += cx(Hx[-xx[42]]));
                return Hx[xx[7]]
              }

              function tx(...Ox) {
                if (Ox[xx[3]] = xx[0], Hx[xx[12]] >= Hx[xx[43]]) throw Error(xx[48]);
                if (Dx(Ox[xx[44]] = Hx[xx[47]][Hx[xx[12]]] & xx[49], Hx[xx[12]]++), (Ox[xx[44]] & xx[45]) == xx[39]) return Ox[xx[44]] & xx[38];
                throw Error(xx[53])
              }

              function Sx(...Ox) {
                if (Dx(Ox[xx[3]] = xx[0], Ox[xx[46]] = xx[26], Ox[xx[51]] = xx[26], Ox[xx[55]] = xx[26], Ox[xx[57]] = xx[26], Ox[xx[47]] = xx[26]), Hx[xx[12]] > Hx[xx[43]]) throw Error(xx[48]);
                if (Hx[xx[12]] == Hx[xx[43]]) return xx[25];
                if (Dx(Ox[xx[46]] = Hx[xx[47]][Hx[xx[12]]] & xx[49], Hx[xx[12]]++), (Ox[xx[46]] & xx[39]) == xx[0]) return Ox[xx[46]];
                if ((Ox[xx[46]] & xx[50]) == xx[45]) {
                  if (Dx(Ox[xx[51]] = tx(), Ox[xx[47]] = (Ox[xx[46]] & xx[52]) << xx[36] | Ox[xx[51]]), Ox[xx[47]] >= xx[39]) return Ox[xx[47]];
                  throw Error(xx[53])
                }
                if ((Ox[xx[46]] & xx[54]) == xx[50]) {
                  if (Dx(Ox[xx[51]] = tx(), Ox[xx[55]] = tx(), Ox[xx[47]] = (Ox[xx[46]] & xx[56]) << xx[37] | Ox[xx[51]] << xx[36] | Ox[xx[55]]), Ox[xx[47]] >= 2048) return Kx(Ox[xx[47]]), Ox[xx[47]];
                  throw Error(xx[53])
                }
                if ((248 & Ox[xx[46]]) == xx[54] && (Dx(Ox[xx[51]] = tx(), Ox[xx[55]] = tx(), Ox[xx[57]] = tx(), Ox[xx[47]] = (Ox[xx[46]] & xx[58]) << xx[46] | Ox[xx[51]] << xx[37] | Ox[xx[55]] << xx[36] | Ox[xx[57]]), Ox[xx[47]] >= xx[31] && Ox[xx[47]] <= 1114111)) return Ox[xx[47]];
                throw Error("Invalid UTF-8 detected")
              }

              function ox(...Kx) {
                for (Dx(Kx[xx[3]] = xx[4], Hx[xx[47]] = Ox(Kx[xx[0]]), Hx[xx[43]] = Hx[xx[47]].length, Hx[xx[12]] = xx[0], Kx[xx[59]] = [], Kx[xx[23]] = xx[26]);
                  (Kx[xx[23]] = Sx()) !== xx[25];) Kx[xx[59]].push(Kx[xx[23]]);
                return rx(Kx[xx[59]])
              }
              Dx(Hx[xx[3]] = xx[4], Hx[xx[4]] = String.fromCharCode), Dx(Hx[xx[47]] = xx[26], Hx[xx[43]] = xx[26], Hx[xx[12]] = xx[26]), Dx(Hx[xx[0]].version = "3.0.0", Hx[xx[0]].encode = Jx, Hx[xx[0]].decode = ox)
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }(), (0, LK.O)(), Sx(navigator, rx) !== xx[26]) {
          function tx(...Hx) {
            Dx(Hx[xx[3]] = xx[0], Hx[xx[64]] = function(...Ox) {
              return Dx(Ox[xx[3]] = xx[4], Ox[xx[5]] = []), (Ox[xx[0]] === xx[4] || Ox[xx[0]] >= xx[47]) && Hx[xx[23]](Ox[xx[5]], [], Ox[xx[0]], xx[0]), Ox[xx[5]]
            }, Hx[xx[23]] = function(...Ox) {
              for (Ox[xx[3]] = xx[47], Ox[xx[61]] = Ox[xx[43]]; Ox[xx[61]] < Ox[xx[12]]; Ox[xx[61]]++) {
                if (Ox[xx[4]].length !== Ox[xx[61]]) return;
                for (Ox[xx[62]] = xx[0]; Ox[xx[62]] < Ox[xx[12]]; Ox[xx[62]]++) Hx[xx[12]](Ox[xx[4]], [Ox[xx[61]], Ox[xx[62]]]) && (Dx(Ox[xx[4]].push([Ox[xx[61]], Ox[xx[62]]]), Hx[xx[23]](Ox[xx[0]], Ox[xx[4]], Ox[xx[12]], Ox[xx[61]] + xx[4])), Ox[xx[4]].length === Ox[xx[12]] && Ox[xx[0]].push(Hx[xx[28]](Ox[xx[4]])), Ox[xx[4]].pop())
              }
            }, Hx[xx[28]] = function(...Hx) {
              for (Dx(Hx[xx[3]] = xx[4], Hx[xx[5]] = [], Hx[xx[23]] = Hx[xx[0]].length), Hx[xx[43]] = xx[0]; Hx[xx[43]] < Hx[xx[23]]; Hx[xx[43]]++)
                for (Hx[xx[5]][Hx[xx[43]]] = "", Hx[xx[28]] = xx[0]; Hx[xx[28]] < Hx[xx[23]]; Hx[xx[28]]++) Hx[xx[5]][Hx[xx[43]]] += Hx[xx[0]][Hx[xx[43]]][xx[4]] === Hx[xx[28]] ? "Q" : ".";
              return Hx[xx[5]]
            }, Hx[xx[12]] = function(...Hx) {
              for (Dx(Hx[xx[3]] = xx[12], Hx[xx[5]] = Hx[xx[0]].length), Hx[xx[43]] = xx[0]; Hx[xx[43]] < Hx[xx[5]]; Hx[xx[43]]++) {
                if (Hx[xx[0]][Hx[xx[43]]][xx[0]] === Hx[xx[4]][xx[0]] || Hx[xx[0]][Hx[xx[43]]][xx[4]] === Hx[xx[4]][xx[4]]) return xx[25];
                if (Math.abs((Hx[xx[0]][Hx[xx[43]]][xx[0]] - Hx[xx[4]][xx[0]]) / (Hx[xx[0]][Hx[xx[43]]][xx[4]] - Hx[xx[4]][xx[4]])) === xx[4]) return xx[25]
              }
              return xx[63]
            }, console.log(Hx[xx[64]]))
          }
          return "G_ssEd" + xx[60] in Hx && tx(), hx
        }
        return Sx(window, Kx) === xx[26] ? cx : Jx
      }, ZK = async rx => {
        try {
          const Kx = BK(),
            {
              retryTransientHttpFailures: hx
            } = await Promise[xx[6] + xx[7]]()[xx[8]]((() => Ox(2164)));
          await hx(xx[67] + xx[68] + "post", ((...Ox) => (Ox[xx[3]] = xx[0], "Kr0vra4" in Hx && function(...Hx) {
            var Ox;
            Dx(Hx[xx[3]] = xx[0], Ox = function(...Hx) {
              Dx(Hx[xx[3]] = xx[4], this.ji = Hx[xx[0]], this.length = xx[0], this.map = {}, this.head = xx[11], this.tail = xx[11])
            }, Ox.prototype.get = function(...Hx) {
              var Ox;
              return Dx(Hx[xx[3]] = xx[4], Ox = this.map[Hx[xx[0]]]), Ox ? (this.remove(Ox), this.insert(Ox.key, Ox.val), Ox.val) : -xx[4]
            }, Ox.prototype.put = function(...Hx) {
              Dx(Hx[xx[3]] = xx[12], this.map[Hx[xx[0]]] ? (this.remove(this.map[Hx[xx[0]]]), this.insert(Hx[xx[0]], Hx[xx[4]])) : this.length === this.ji ? (this.remove(this.head), this.insert(Hx[xx[0]], Hx[xx[4]])) : (this.insert(Hx[xx[0]], Hx[xx[4]]), this.length++))
            }, Ox.prototype.remove = function(...Hx) {
              Dx(Hx[xx[3]] = xx[4], Hx[-xx[66]] = Hx[xx[0]].prev, Hx[-xx[65]] = Hx[xx[0]].next), Hx[-xx[65]] && (Hx[-xx[65]].prev = Hx[-xx[66]]), Hx[-xx[66]] && (Hx[-xx[66]].next = Hx[-xx[65]]), this.head === Hx[xx[0]] && (this.head = Hx[-xx[65]]), this.tail === Hx[xx[0]] && (this.tail = Hx[-xx[66]]), delete this.map[Hx[xx[0]].key]
            }, Ox.prototype.insert = function(...Hx) {
              Dx(Hx[xx[3]] = xx[12], Hx[xx[12]] = new List(Hx[xx[0]], Hx[xx[4]]), this.tail ? (this.tail.next = Hx[xx[12]], Hx[xx[12]].prev = this.tail, this.tail = Hx[xx[12]]) : (this.tail = Hx[xx[12]], this.head = Hx[xx[12]]), this.map[Hx[xx[0]]] = Hx[xx[12]])
            }, console.log(Ox))
          }(), tx(rx, "/images/" + Kx + ".png", {
            block: Kx
          }, xx[0]))), 8e3)
        } catch (Kx) {
          console.error(xx[67] + xx[68] + "post failed:", Kx)
        }
      }
    })();
    var gK = Ox(43462);
    const CK = 1e3 * gK.d.seatReservationSeconds - 3e3;
    class kK {
      constructor(xx) {
        var Hx, Ox, rx, Kx;
        let hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Hx = hx.wallNow) && void 0 !== Hx ? Hx : Date.now, this.monoNow = null !== (Ox = hx.monoNow) && void 0 !== Ox ? Ox : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (rx = hx.sleep) && void 0 !== rx ? rx : yH.d, this.follow = new kH.c(hx.signal);
        const cx = null !== (Kx = hx.fetch) && void 0 !== Kx ? Kx : fetch;
        this.seat = (0, hr.f)(xx.endpoint, xx.roomName, xx.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (xx, Hx) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), cx(xx, Hx)),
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
      async take(xx) {
        if ("rematched" === this.use) return;
        (0, kH.p)(xx);
        const Hx = "pending" !== this.request,
          Ox = () => {
            this.abort((0, kH.g)(xx))
          };
        let rx;
        null === xx || void 0 === xx || xx.addEventListener("abort", Ox, {
          once: !0
        });
        try {
          rx = await this.seat
        } catch (Kx) {
          if ((0, kH.p)(xx), !Hx) throw Kx;
          return void(this.use = "lost")
        } finally {
          null === xx || void 0 === xx || xx.removeEventListener("abort", Ox)
        }
        if ((0, kH.p)(xx), !(this.ageMs() > CK)) return this.use = "taken", rx;
        this.use = "renewed"
      }
      async reserveInstead(xx, Hx) {
        try {
          return await xx()
        } catch (Ox) {
          const Kx = this.holdLeftMs();
          if (!(Ox instanceof HH.m) || Ox.code !== rx.e.duplicateLobbyNameError.code || 0 === Kx) throw Ox;
          return await this.sleep(Kx + 500, Hx), xx()
        }
      }
      release() {
        const {
          request: xx,
          use: Hx
        } = this, Ox = this.holdsNoSeat();
        return this.abort(), "taken" === Hx || Ox ? null : {
          unused: "unused" === Hx ? "abandoned" : Hx,
          answered: "answered" === xx,
          oq: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var xx;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Hx = null !== (xx = this.answeredAt) && void 0 !== xx ? xx : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Ox = Math.max(this.wallNow() - Hx.wall, this.monoNow() - Hx.mono);
        return Math.max(0, 1e3 * gK.d.seatReservationSeconds - Ox)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(xx) {
        (0, kH.h)(this.follow.controller, xx)
      }
    }
    var yK = Ox(43533);
    const vK = new Uint8Array(0);
    class xh {
      constructor(xx) {
        if (this.options = xx, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === xx.module) return this.stopped = !0, void xx.fail("no wasm module for the meshing workers");
        xx.loadWorkers().then((xx => {
          if (this.stopped) return;
          const {
            count: Hx
          } = xx;
          this.workers = xx;
          for (let Ox = 0; Ox < Hx; Ox++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let Ox = 0; Ox < Hx; Ox++) this.start(Ox)
        }), (xx => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", xx))
        }))
      }
      take(xx, Hx, Ox) {
        const rx = this.slots[Hx];
        if (xx === dO.Fd.Retire) return void(rx && !rx.gone && (this.endWorker(Hx), rx.started = !1, this.giveUp(Hx, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Kx = null === rx || void 0 === rx ? void 0 : rx.worker;
        if (!Kx || !rx.started) return;
        const hx = Ox.byteLength;
        let cx = null;
        xx === dO.Fd.Mesh && rx.heapRetries > 0 && (rx.heapRetries--, cx = this.pooled(hx, !0)), cx ??= this.buffer(hx), new Uint8Array(cx, 0, hx).set(Ox), Kx.postMessage({
          type: "job",
          kind: xx,
          bytes: cx,
          len: hx
        }, [cx])
      }
      takeFailedMeshJobs() {
        const xx = this.failedJobs;
        return this.failedJobs = 0, xx
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let xx = 0; xx < this.slots.length; xx++) {
          const Hx = this.slots[xx];
          null !== Hx.worker && (this.endWorker(xx), Hx.startsWithoutResult = 0, Hx.trapsWithoutResult = 0, this.tellLost(xx))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let xx = 0; xx < this.slots.length; xx++) this.start(xx)
        }
      }
      stop() {
        this.stopped = !0;
        for (const Hx of this.slots) {
          var xx;
          Hh(Hx), null === (xx = Hx.worker) || void 0 === xx || xx.terminate(), Hx.worker = null, Hx.started = !1
        }
      }
      start(xx) {
        const Hx = this.slots[xx],
          {
            module: Ox
          } = this.options,
          {
            workers: rx
          } = this;
        if (this.stopped || this.resting || Hx.gone || null === Ox || null === rx) return;
        if (Hx.startsWithoutResult >= 3) return void this.giveUp(xx, "failed to start 3 times in a row", "no meshing worker would start");
        let Kx;
        Hx.startsWithoutResult++;
        try {
          Kx = rx.create()
        } catch (hx) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${xx} did not start`, hx), void this.start(xx)
        }
        Hx.worker = Kx, Kx.onmessage = Ox => {
          let {
            data: rx
          } = Ox;
          Hx.worker === Kx && this.onReply(xx, rx)
        }, Kx.onmessageerror = () => {
          Hx.worker === Kx && this.lose(xx, "a reply could not be read")
        }, Kx.onerror = Ox => {
          Ox.preventDefault(), Hx.worker === Kx && this.lose(xx, Ox.message || "its script failed")
        };
        try {
          Kx.postMessage({
            type: "start",
            module: Ox,
            maxKeptLightStates: rx.maxKeptLightStates
          })
        } catch (hx) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${xx} could not be sent the module`, hx), Kx.terminate(), Hx.worker = null, void this.start(xx)
        }
        Hx.watch = new yK.e(yK.c, (Hx => {
          this.lose(xx, (0, yK.h)(Hx), (() => {
            this.options.onStartTimeout(Hx)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(xx, Hx) {
        const Ox = this.slots[xx];
        switch (Hx.type) {
          case "started":
            Hh(Ox), Ox.started = !0, this.options.write(0, dO.Cd.WorkerStarted, 0, xx, 0, vK);
            break;
          case "lost":
            this.lose(xx, Hx.reason);
            break;
          case "memory":
            var rx, Kx;
            null === (rx = (Kx = this.options).onMemoryStats) || void 0 === rx || rx.call(Kx, xx, Hx.stats);
            break;
          case "result": {
            const rx = Hx.status === dO.mb.Trapped;
            if (0 !== Hx.jobId) {
              if (rx) this.countFailedJob(Hx.outOfMemory, "light_trap", Hx.trap);
              else if (Ox.startsWithoutResult = 0, Ox.trapsWithoutResult = 0, Hx.status === dO.mb.Refused) {
                const Ox = function(xx) {
                  if (xx.byteLength < 32) return "(no reason)";
                  const Hx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength),
                    Ox = Math.min(Hx.getUint32(28, !0), xx.byteLength - 28 - 4);
                  return (new TextDecoder).decode(xx.subarray(32, 32 + Ox)).slice(0, 200)
                }(new Uint8Array(Hx.bytes, 0, Hx.len));
                this.countFailedJob(QO.b.test(Ox), "light_refused_input", Ox), this.logRefusal(xx, Ox)
              }
              Hx.status === dO.mb.HeapRefused && (Ox.heapRetries = Math.min(Ox.heapRetries + 1, 4), this.logHeapRefusal(xx))
            }
            if (this.options.write(Hx.jobId, dO.Cd.JobResult, Hx.status, xx, Hx.workerUs, new Uint8Array(Hx.bytes, 0, Hx.len)), this.recycle(Hx.bytes), Hx.spare && this.recycle(Hx.spare), !rx) break;
            if (Ox.startsWithoutResult = 0, 0 === Hx.jobId) {
              this.lose(xx, `the tables trapped its wasm: ${Hx.trap}`);
              break
            }
            Ox.trapsWithoutResult++;
            const Kx = Ox.trapsWithoutResult > 6;
            Ox.gone ||= Kx, this.lose(xx, `a job trapped its wasm: ${Hx.trap}`), Kx && this.giveUp(xx, `trapped ${Ox.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(xx, Hx, Ox) {
        if (xx) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Hx) || (this.faultsReported.add(Hx), this.options.onLightFault(Hx, Ox));
        this.failedJobs++
      }
      logRefusal(xx, Hx) {
        var Ox;
        !this.refusals.has(Hx) && this.refusals.size >= 16 && (Hx = "(other reasons)");
        const rx = (null !== (Ox = this.refusals.get(Hx)) && void 0 !== Ox ? Ox : 0) + 1;
        this.refusals.set(Hx, rx), (0, Sr.x)(rx) && console.warn(`[bloxd-wasm-client] meshing worker ${xx} refused a chunk (${rx} so far for this reason): ${Hx}`)
      }
      logHeapRefusal(xx) {
        this.heapRefusals++, (0, Sr.x)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${xx} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(xx, Hx, Ox) {
        const rx = this.slots[xx];
        if (rx.gone = !0, rx.goneFor = {
            why: Hx,
            failure: Ox
          }, console.warn(`[bloxd-wasm-client] meshing worker ${xx} ${Hx}: giving up on it`), this.slots.every((xx => xx.gone))) {
          this.stop();
          const xx = new Set(this.slots.map((xx => {
              var Hx;
              return null === (Hx = xx.goneFor) || void 0 === Hx ? void 0 : Hx.failure
            }))),
            Hx = this.slots.map(((xx, Hx) => {
              var Ox, rx;
              return `worker ${Hx} ${null!==(Ox=null===(rx=xx.goneFor)||void 0===rx?void 0:rx.why)&&void 0!==Ox?Ox:"went"}`
            }));
          this.options.fail(1 === xx.size ? Ox : `no meshing worker is left (${Hx.join(", ")})`)
        }
      }
      lose(xx, Hx, Ox) {
        console.warn(`[bloxd-wasm-client] meshing worker ${xx} was lost: ${Hx}`), this.endWorker(xx), this.stopped || (Ox ? Ox() : this.options.onWorkerLost(Hx), this.tellLost(xx), this.start(xx))
      }
      endWorker(xx) {
        var Hx, Ox, rx;
        const Kx = this.slots[xx];
        Hh(Kx), null === (Hx = Kx.worker) || void 0 === Hx || Hx.terminate(), Kx.worker = null, Kx.heapRetries = 0, null === (Ox = (rx = this.options).onMemoryGone) || void 0 === Ox || Ox.call(rx, xx)
      }
      tellLost(xx) {
        const Hx = this.slots[xx];
        Hx.started && (Hx.started = !1, this.options.write(0, dO.Cd.WorkerLost, 0, xx, 0, vK))
      }
      buffer(xx) {
        var Hx;
        return null !== (Hx = this.pooled(xx)) && void 0 !== Hx ? Hx : new ArrayBuffer(Math.max(16384, xx))
      }
      pooled(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = -1;
        for (let Kx = 0; Kx < this.pool.length; Kx++) {
          const rx = this.pool[Kx].byteLength;
          rx >= xx && (Ox < 0 || (Hx ? rx > this.pool[Ox].byteLength : rx < this.pool[Ox].byteLength)) && (Ox = Kx)
        }
        if (Ox < 0) return null;
        const rx = this.pool[Ox];
        return this.pool[Ox] = this.pool[this.pool.length - 1], this.pool.pop(), rx
      }
      recycle(xx) {
        this.pool.length < 4 * this.slots.length && xx.byteLength > 0 && xx.byteLength <= 1048576 && this.pool.push(xx)
      }
    }

    function Hh(xx) {
      var Hx;
      null === (Hx = xx.watch) || void 0 === Hx || Hx.cancel(), xx.watch = null
    }
    var Oh = Ox(38509),
      rh = Ox(38530),
      Kh = Ox(43541),
      hh = Ox(43543),
      ch = (Ox(38567), Ox(38292)),
      Jh = Ox(43550),
      th = Ox(38657);

    function Sh(xx) {
      const Hx = new Uint8Array(xx.length >> 2);
      for (let Ox = 0; Ox < Hx.length; Ox++) Hx[Ox] = xx[4 * Ox + 3];
      return Hx
    }
    async function Dh(xx) {
      const Hx = await (0, Jh.j)(xx);
      try {
        const {
          width: xx,
          height: Ox,
          pixels: rx
        } = (0, th.l)(Hx);
        return {
          width: xx,
          height: Ox,
          alpha: Sh(rx)
        }
      } finally {
        Hx.close()
      }
    }
    class oh {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Dh;
        this.session = xx, this.sources = Hx, this.warn = Ox, this.load = rx, this.nextPoll = 0, this.wI = !1, this.warned = new Set
      }
      drain(xx) {
        if (xx < this.nextPoll) return;
        this.nextPoll = xx + 250;
        const Hx = this.session.sunShadowWantedTextures();
        if (Hx)
          for (let Ox = 0; Ox + 1 < Hx.length; Ox += 2) this.hand(Hx[Ox], Hx[Ox + 1]);
        for (const Ox of this.session.takeSunShadowWarnings()) this.warn(Ox)
      }
      dispose() {
        this.wI = !0
      }
      async hand(xx, Hx) {
        var Ox, rx, Kx, hx, cx;
        let Jx, tx = null;
        try {
          if (tx = await this.sources.blockImageUrl(xx), null === tx) throw new Error(`block image ${xx} has no URL`);
          Jx = await this.load(tx)
        } catch (Dx) {
          var Sx;
          const Hx = null !== (Sx = tx) && void 0 !== Sx ? Sx : `block image ${xx}`;
          this.warned.has(Hx) || (this.warned.add(Hx), this.warn(`sun shadow plane texture ${Hx} didn't load: its blocks cast no shadow`, Dx))
        }
        this.wI || this.session.setSunShadowTexture(xx, Hx, null !== (Ox = null === (rx = Jx) || void 0 === rx ? void 0 : rx.width) && void 0 !== Ox ? Ox : 0, null !== (Kx = null === (hx = Jx) || void 0 === hx ? void 0 : hx.height) && void 0 !== Kx ? Kx : 0, null === (cx = Jx) || void 0 === cx ? void 0 : cx.alpha)
      }
    }
    var ih = Ox(38403),
      Xh = Ox(38633),
      Ih = Ox(43555),
      jh = Ox(43564),
      Nh = Ox(38642),
      Ah = Ox(38648),
      fh = Ox(36047),
      Th = Ox(35843),
      ah = Ox(43579);
    const Ph = 8192,
      zh = new Set;
    const Wh = new Set([...Th.c, "sceneDownload"]);
    var Yh = Ox(38447),
      Fh = Ox(43437);
    const uh = [1e3, 4e3],
      dh = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Gh(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dh,
        Ox = 0,
        rx = !1,
        Kx = null,
        hx = () => {};
      const cx = () => {
        const Hx = new AbortController;
        Kx = Hx, xx.showScreen(Hx.signal).then((xx => {
          Hx.signal.aborted || (Kx === Hx && (Kx = null), rx ||= !xx, hx())
        }))
      };
      let Jx = 0;
      try {
        for (; Jx < Hx.length;) {
          null === Kx && cx();
          const tx = new AbortController;
          if (hx = () => {
              tx.abort()
            }, await xx.sleep(Hx[Jx], tx.signal), rx) return {
            picked: null,
            tries: Ox,
            gaveUp: !1
          };
          tx.signal.aborted || Jx++, Ox++;
          const Sx = await xx.repick();
          if (rx) return {
            picked: null,
            tries: Ox,
            gaveUp: !1
          };
          if (null !== Sx) return {
            picked: Sx,
            tries: Ox,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: Ox,
          gaveUp: !0
        }
      } finally {
        (() => {
          var xx;
          null === (xx = Kx) || void 0 === xx || xx.abort(), Kx = null
        })()
      }
    }
    var bh = Ox(43586);
    const Mh = new Uint8Array(0);
    let Qh = null;

    function mh(xx) {
      return {
        aux: dO.Wb.AdStart | (xx ? dO.Wb.PreventMovement : 0),
        payload: Mh
      }
    }
    var sh = Ox(35817),
      nh = Ox(4249),
      lh = Ox(336);
    const eh = "__bloxdSceneCapture";
    var ph = Ox(43594);
    class Eh {
      constructor(xx) {
        var Hx, Ox;
        this.host = xx, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((xx => {
          this.landRequest = xx
        })), this.follow = xx => {
          let Hx = xx;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const xx = null === this.requested && null !== Hx;
            var Ox;
            xx && (null === (Ox = Hx) || void 0 === Ox || Ox(null));
            const rx = await this.landing;
            var Kx;
            null === rx && xx || (null === (Kx = Hx) || void 0 === Kx || Kx(rx))
          })), () => {
            Hx = null
          }
        }, this.startRead = (Ox = xx.store, Ox.keys().then((xx => ({
          own: xx.includes(jr.e),
          oneShot: xx.includes(jr.i)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((xx => {
          let {
            own: Hx,
            oneShot: Ox
          } = xx;
          this.oneShotStored = Ox, (Hx || Ox) && this.request()
        })), this.channel = (null !== (Hx = xx.openChannel) && void 0 !== Hx ? Hx : jr.z)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var xx;
        if (null !== this.requested) return this.requested;
        null === (xx = this.channel) || void 0 === xx || xx.close(), this.channel = null;
        const Hx = this.oneShotStored;
        return this.requested = function(xx, Hx, Ox) {
          return new Promise((Hx => {
            Hx(xx())
          })).catch((xx => (null !== Hx && (0, jr.t)(Hx), Ox(xx), null)))
        }((() => this.host.load(Hx).then((xx => (xx.setGamePackConfirm(this.confirm), this.landed = xx, xx)))), Hx ? this.host.store : null, this.host.bo), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var xx;
          return null !== (xx = this.requested) && void 0 !== xx ? xx : null
        }))
      }
      setGamePackConfirm(xx) {
        var Hx;
        this.confirm = xx, null === (Hx = this.landed) || void 0 === Hx || Hx.setGamePackConfirm(xx)
      }
    }
    var Rh = Ox(38504),
      Uh = Ox(5612),
      qh = Ox(38725),
      Lh = Ox(40295);
    const Vh = GO._ + 1,
      wh = 4096 * Vh;
    class Bh {
      constructor(xx, Hx) {
        this.log = xx, this.take = Hx, this.UJ = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(xx, Hx) {
        const Ox = this.take();
        Ox.length >= GO.Y && Ox[0] > 0 && (0, Rr.j)("remesh", `${Ox[0]} core records lost to a full log`);
        const rx = this.UJ;
        for (let Kx = GO.Y; Kx + GO._ <= Ox.length; Kx += GO._) {
          for (let xx = Kx; xx < Kx + GO._; xx++) rx.push(Ox[xx]);
          rx.push(xx)
        }
        if (Hx || !(rx.length < wh)) {
          for (let Hx = 0; Hx < rx.length; Hx += Vh) this.feed(Hx, xx);
          rx.length = 0, Hx && this.log.frame(xx)
        }
      }
      feed(xx, Hx) {
        var Ox;
        const rx = this.UJ,
          Kx = (0, Lh.i)(rx[xx + 1], rx[xx + 2], rx[xx + 3]),
          hx = rx[xx + 4],
          cx = rx[xx + GO._];
        switch (rx[xx]) {
          case GO.Cb.Edit:
            this.log.edit(Kx, cx);
            break;
          case GO.Cb.Sent:
            this.latest.set(Kx, hx), this.log.sent(Kx, hx, rx[xx + 5], rx[xx + 6], rx[xx + 7], null !== (Ox = this.unshown.get(Kx)) && void 0 !== Ox ? Ox : Lh.e, cx);
            break;
          case GO.Cb.Done: {
            this.log.received(hx, rx[xx + 5] / 1e3, cx);
            const Hx = this.unshown.get(Kx);
            void 0 === Hx ? this.unshown.set(Kx, [hx]) : Hx.push(hx);
            break
          }
          case GO.Cb.Failed: {
            const xx = this.latest.get(Kx);
            void 0 !== xx && xx !== hx ? this.log.reassign(Kx, hx, xx) : this.log.failed(hx), this.ended(Kx, hx);
            break
          }
          case GO.Cb.Shown:
            this.log.applied(Kx, hx, Hx), this.ended(Kx, hx);
            break;
          case GO.Cb.Replaced:
            this.log.reassign(Kx, hx, rx[xx + 5]), this.ended(Kx, hx);
            break;
          case GO.Cb.Emptied:
            this.log.emptied(Kx, Hx);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${rx[xx]}`)
        }
      }
      ended(xx, Hx) {
        this.latest.get(xx) === Hx && this.latest.delete(xx);
        const Ox = this.unshown.get(xx);
        if (void 0 === Ox) return;
        const rx = Ox.indexOf(Hx);
        rx >= 0 && Ox.splice(rx, 1), 0 === Ox.length && this.unshown.delete(xx)
      }
    }
    let Zh = null;
    var gh = Ox(4741),
      Ch = Ox(42146);
    const kh = "its script failed",
      yh = "the block and item tables did not load",
      vh = new Uint8Array(0);
    class xc {
      constructor(xx) {
        this.options = xx, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.UJ = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== xx.module ? xx.write(0, dO.Cd.WorldgenStarted, 0, 0, vh) : this.giveUp()
      }
      take(xx, Hx) {
        if (!(this.gone || null === this.worker && null === this.UJ))
          if (xx === dO.Fd.WorldgenSeed) {
            const xx = 0 === Hx.byteLength ? null : this.options.decodeSettings(Hx);
            null === xx ? this.release() : function(xx, Hx) {
              if ((null === xx || void 0 === xx ? void 0 : xx.byteLength) !== Hx.byteLength) return !1;
              for (let Ox = 0; Ox < xx.byteLength; Ox++)
                if (xx[Ox] !== Hx[Ox]) return !1;
              return !0
            }(this.seed, Hx) || (this.seed = Hx.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: xx
            }, []), null !== xx ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (xx === dO.Fd.Generate) {
          var Ox;
          const xx = new DataView(Hx.buffer, Hx.byteOffset, dO.yd),
            rx = null !== (Ox = this.pool.pop()) && void 0 !== Ox ? Ox : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: xx.getUint32(0, !0),
            x: xx.getInt32(4, !0),
            y: xx.getInt32(8, !0),
            z: xx.getInt32(12, !0),
            bytes: rx
          }, [rx])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, dO.Cd.WorldgenStarted, 0, 0, vh)))
      }
      stop() {
        var xx;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (xx = this.worker) || void 0 === xx || xx.terminate(), this.worker = null
      }
      post(xx, Hx) {
        var Ox;
        null !== this.UJ ? this.UJ.push({
          message: xx,
          transfer: Hx
        }) : null === (Ox = this.worker) || void 0 === Ox || Ox.postMessage(xx, Hx)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.UJ ??= [])
      }
      endWorker() {
        var xx, Hx, Ox;
        this.endWatch(), null === (xx = this.worker) || void 0 === xx || xx.terminate(), this.worker = null, null === (Hx = (Ox = this.options).onMemoryGone) || void 0 === Hx || Hx.call(Ox)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((xx => {
          this.createWorker = xx, this.wanted && this.start()
        }), (xx => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(xx))
        })))
      }
      start() {
        const {
          module: xx
        } = this.options, Hx = this.createWorker;
        if (this.gone || null === xx || null === Hx) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Ox;
        this.startsWithoutResult++;
        try {
          Ox = Hx()
        } catch (Kx) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Kx), this.lastLoss = `it did not start (${String(Kx)})`, void this.start()
        }
        this.worker = Ox, Ox.onmessage = xx => {
          let {
            data: Hx
          } = xx;
          this.worker === Ox && this.onReply(Ox, Hx)
        }, Ox.onerror = xx => {
          xx.preventDefault(), this.worker === Ox && this.lose(xx.message || kh)
        };
        try {
          Ox.postMessage({
            type: "start",
            module: xx,
            Ro: rx.i.Ro
          })
        } catch (Kx) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Kx), this.lastLoss = `it could not be sent the module (${String(Kx)})`, Ox.terminate(), this.worker = null, void this.start()
        }
        this.watch = new yK.e(yK.d, (xx => {
          this.lose((0, yK.h)(xx), (() => {
            this.options.onStartTimeout(xx)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(xx, Hx) {
        switch (Hx.type) {
          case "started": {
            this.endWatch();
            const Hx = this.UJ;
            if (null === Hx) {
              this.coreWaits = !1, this.options.write(0, dO.Cd.WorldgenStarted, 0, 0, vh);
              break
            }
            this.UJ = null;
            for (const {
                message: Ox,
                transfer: rx
              }
              of Hx) xx.postMessage(Ox, rx);
            break
          }
          case "lost":
            this.lose(Hx.reason);
            break;
          case "memory":
            var Ox, rx;
            null === (Ox = (rx = this.options).onMemoryStats) || void 0 === Ox || Ox.call(rx, Hx.stats);
            break;
          case "result":
            this.generated = !0, Hx.status !== dO.mb.Trapped && (this.startsWithoutResult = 0), this.options.write(Hx.ticket, dO.Cd.WorldgenResult, Hx.status, Hx.workerUs, new Uint8Array(Hx.bytes, 0, Hx.len)), this.recycle(Hx.bytes), Hx.spare && this.recycle(Hx.spare)
        }
      }
      lose(xx, Hx) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${xx}`), this.lastLoss = xx, this.endWorker(), this.gone || (Hx ? Hx() : this.options.onWorkerLost(xx, this.generated), this.dropHeld(), this.UJ = null, this.options.write(0, dO.Cd.WorldgenLost, dO.Hd.Lost, 0, vh), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, dO.Cd.WorldgenLost, dO.Hd.Gone, 0, vh)
      }
      endWatch() {
        var xx;
        null === (xx = this.watch) || void 0 === xx || xx.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.UJ) {
          for (const {
              message: xx
            }
            of this.UJ) "generate" === xx.type && this.recycle(xx.bytes);
          this.UJ.length = 0
        }
      }
      recycle(xx) {
        this.pool.length < 16 && xx.byteLength > 0 && xx.byteLength <= 16384 && this.pool.push(xx)
      }
    }
    var Hc = Ox(40090),
      Oc = Ox(53),
      rc = Ox(2704),
      Kc = Ox(43397),
      hc = Ox(43598),
      cc = Ox(38577);
    const Jc = /[(@\s]([^\s(@]+)$/,
      tc = /:\d/;

    function Sc(xx, Hx) {
      for (let Ox = 0; Ox + Hx.length <= xx.length; Ox++) {
        let rx = 0;
        for (; rx < Hx.length && xx[Ox + rx] === Hx[rx];) rx++;
        if (rx === Hx.length) return Ox
      }
      return -1
    }

    function Dc(xx) {
      return "(" === xx || ")" === xx || "@" === xx || "," === xx || " " === xx || "\t" === xx
    }

    function oc(xx, Hx) {
      let Ox = Hx;
      for (; Ox > 0 && !Dc(xx[Ox - 1]);) Ox--;
      let rx = Hx;
      for (; rx < xx.length && !Dc(xx[rx]);) rx++;
      let Kx = "";
      for (let hx = Ox; hx < rx; hx++) Kx += xx[hx];
      return Kx
    }
    const ic = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      Xc = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      Ic = ".user.js";
    const jc = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Nc(xx, Hx) {
      let Ox = "";
      for (let rx = Hx.index + Hx[0].length; rx < xx.length; rx++) Ox += xx[rx];
      return Ox
    }

    function Ac(xx, Hx) {
      if (function(xx, Hx) {
          const Ox = "blob:",
            rx = Hx.index - 5;
          let Kx = 0;
          for (; rx >= 0 && Kx < 5 && xx[rx + Kx] === Ox[Kx];) Kx++;
          return 5 === Kx
        }(xx, Hx)) return "blob:" + Oc.b;
      const Ox = (0, LK.p)(LK.Z, jc, [Nc(xx, Hx)]);
      return Oc.b + (null === Ox ? "" : Ox[1])
    }

    function fc(xx, Hx) {
      if (0 === Sc(Hx[0], Oc.b)) return Ac(xx, Hx);
      let Ox = 0;
      for (; Ox < ic.length && ic[Ox].origin !== Hx[0];) Ox++;
      if (Ox === ic.length) return Hx[0];
      const rx = (0, LK.p)(LK.Z, Xc, [Nc(xx, Hx)]),
        Kx = null === rx ? "" : function(xx) {
          let Hx = xx.length,
            Ox = 0;
          for (; Ox < 8 && Hx > 8 && xx[Hx - 8 + Ox] === Ic[Ox];) Ox++;
          8 === Ox && (Hx -= 8);
          let rx = "",
            Kx = !1;
          for (let hx = 0; hx < Hx; hx++) {
            let Hx = xx[hx];
            "+" === Hx ? Hx = " " : "%" === Hx && (Hx = "2" === xx[hx + 1] && "0" === xx[hx + 2] ? " " : "_", hx += 2), -1 !== Sc("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", Hx) ? (rx += Hx, Kx = !1) : Kx || (rx += "_", Kx = !0)
          }
          return rx
        }(rx[1]);
      return "" === Kx ? Hx[0] : ic[Ox].tag + " " + Kx
    }

    function Tc(xx, Hx) {
      var Ox;
      const rx = /[^\n]+/g,
        Kx = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        hx = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let cx = null,
        Jx = null,
        tx = (0, LK.p)(LK.Z, rx, [xx]);
      for (; null !== tx;) {
        const Ox = (0, LK.p)(LK.Z, Kx, [tx[0]]),
          Sx = null === Hx ? -1 : Sc(tx[0], Hx);
        if (-1 !== Sx) {
          if (null !== Ox) return fc(tx[0], Ox);
          const xx = oc(tx[0], Sx),
            Hx = (0, LK.p)(LK.Z, Jc, [tx[0]]),
            rx = null !== (0, LK.p)(LK.Z, tc, [xx]) ? xx : null === Hx ? null : Hx[1],
            Kx = null === rx ? null : (0, LK.p)(LK.Z, hx, [rx]);
          if (null !== Kx && "" !== Kx[1]) return Kx[1]
        }
        null !== Ox && (null === cx ? cx = Ox[0] : null === Jx && Ox[0] !== cx && (Jx = 0 === Sc(Ox[0], Oc.b) ? Ac(tx[0], Ox) : Ox[0])), tx = (0, LK.p)(LK.Z, rx, [xx])
      }
      return null !== (Ox = Jx) && void 0 !== Ox ? Ox : null === cx ? "none" : "own"
    }
    const ac = /:(\d+):(\d+)\)?$/;

    function Pc(xx, Hx) {
      const Ox = (0, LK.p)(LK.Z, ac, [Hx]);
      return null === Ox ? xx : xx + ":" + Ox[1] + ":" + Ox[2]
    }

    function zc(xx) {
      const Hx = /[^\n]+/g,
        Ox = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let rx = null,
        Kx = "",
        hx = !1,
        cx = (0, LK.p)(LK.Z, Hx, [xx]);
      for (; null !== cx;) {
        const Jx = (0, LK.p)(LK.Z, Ox, [cx[0]]),
          tx = null === Jx ? (0, LK.p)(LK.Z, Jc, [cx[0]]) : null,
          Sx = null !== tx && null !== (0, LK.p)(LK.Z, tc, [tx[1]]) && 0 !== Sc(tx[1], "wasm:") ? tx[1] : null;
        if (null === rx) null !== Jx ? (rx = Jx[2], Kx = Jx[4]) : null !== Sx && (rx = "");
        else if (null !== Jx) {
          if (hx = !0, "" !== Jx[1]) return {
            reader: "inline",
            frame: Pc("blob", cx[0])
          };
          if (Jx[2] !== rx) {
            const xx = "moz-extension" === Jx[3] || "safari-web-extension" === Jx[3];
            let Hx = "";
            for (let Ox = 0; Ox < Jx[5].length && Ox < 20; Ox++) Hx += Jx[5][Ox];
            return {
              reader: xx ? Jx[3] : Jx[2],
              frame: Pc("" === Hx ? "-" : Hx, cx[0])
            }
          }
          if (Jx[4] !== Kx) return {
            reader: "inline",
            frame: Pc("inline", cx[0])
          }
        } else if (null !== Sx) {
          const xx = -1 !== Sc(cx[0], "userscript") || -1 !== Sc(cx[0], ".user.js");
          return {
            reader: xx ? "userscript" : "inline",
            frame: Pc(xx ? "userscript" : "eval", cx[0])
          }
        }
        cx = (0, LK.p)(LK.Z, Hx, [xx])
      }
      const Jx = hx ? "own" : "unknown";
      return {
        reader: Jx,
        frame: Jx
      }
    }

    function Wc(xx, Hx) {
      return (0, Hc.f)(function(xx) {
        if ("string" !== typeof xx || 0 === xx.length) return "-";
        let Hx = 2166136261;
        const Ox = xx.length < 4096 ? xx.length : 4096;
        for (let Kx = 0; Kx <= Ox; Kx++) Hx ^= Kx === Ox ? xx.length : (0, LK.p)(LK.jb, xx, [Kx]), Hx = Hx + (Hx << 1) + (Hx << 4) + (Hx << 7) + (Hx << 8) + (Hx << 24) >>> 0;
        let rx = "";
        for (let Kx = 28; Kx >= 0; Kx -= 4) rx += "0123456789abcdef" [Hx >>> Kx & 15];
        return rx
      }(Hx), zc(xx).frame)
    }
    const Yc = (xx, Hx) => xx.includes(Hx),
      Fc = xx => {
        try {
          return xx()
        } catch {
          return !1
        }
      },
      uc = -1,
      dc = xx => {
        try {
          return xx()
        } catch {
          return uc
        }
      };

    function Gc(xx, Hx) {
      return {
        probe: (Ox, rx, Kx) => {
          try {
            return ((Ox, rx, Kx) => {
              switch (Ox) {
                case dO.gc.StackCheck:
                  return Hx.stackCheck() ? 1 : 0;
                case dO.gc.ConfirmMesh:
                  return Hx.confirmMesh();
                case dO.gc.IndexPassReplaced:
                  return Hx.indexPassReplaced() ? 1 : 0;
                case dO.gc.ProductSubChanged:
                  return Hx.productSubChanged() ? 1 : 0;
                case dO.gc.RenderStatus:
                  return Hx.hJ();
                case dO.gc.Held:
                  return Hx.UJ();
                case dO.gc.PlayerKilledSubs:
                  return Hx.playerKilledSubs();
                case dO.X: {
                  const Ox = Hx.getComplete();
                  return null === Ox ? 0 : (0, LK.p)(LK.A, LK.qb, [Ox, new LK.c((0, LK.L)(xx()), rx, Kx)]).written
                }
                default:
                  return 0
              }
            })(Ox, rx, Kx)
          } catch {
            return dO.Zb
          }
        }
      }
    }
    class bc {
      constructor(xx) {
        this.write = xx, this.flagsWritten = 0, this.written = (0, LK.t)(null)
      }
      xi(xx) {
        let {
          flags: Hx,
          values: Ox
        } = xx;
        for (let rx = 0; rx < Ox.length; rx++) this.value(Ox[rx][0], Ox[rx][1]);
        this.setFlags(Hx | dO.e.Ready)
      }
      value(xx, Hx) {
        this.written[xx] !== Hx && this.write(xx, Hx, 0) && (this.written[xx] = Hx)
      }
      setFlags(xx) {
        const Hx = xx & ~this.flagsWritten;
        0 !== Hx && this.write(dO.f.Flags, Hx, Hx) && (this.flagsWritten |= Hx)
      }
      originStackHit() {
        return this.write(dO.f.Flags, dO.e.OriginStackHit, dO.e.OriginStackHit)
      }
    }
    const Mc = {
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
      Qc = 1e3;
    let mc;
    const sc = ["length", 0, 85, 3, "c", 6, 5, 1, 2, 30, 4, 177, null, void 0, "v", "cw==", "a", !1, !0, 1e5, 152, 213, 121, "d", 33554432, 67108864, 151, "f", "string", "b", "stack", "name", 29, 64, "h", "g", 208, 141, "k", 223, "j", 200, 108, 234, 256, 65537, 100, 70, "t", 54, 184, 14, 109, 140, 8, 22, 192, 145, 82, 164, 218, 244, 196, "l", "functi", "on", "p", 115, "protot", "ype", "decode", "5", "I=", "eTR5bm", "o", "My", "check", "codes", "count", "r", "E", "ld", "s", "e", "chEven", "dispat", "w", "now", 36, "confir", "mMesh", 7, "produc", "player", "Killed", "number", 65535, "toString", "get", 157, "q", "u", 78, 199, "None", 11, 10, "En", "tOverw", "ritten", "plete"];

    function nc() {}

    function lc() {
      lc = function() {}
    }
    mc = function(xx) {
      let Hx = arguments[sc[0]] > sc[7] && arguments[sc[7]] !== sc[13] ? arguments[sc[7]] : () => sc[12],
        Ox = arguments[sc[0]] > sc[8] && arguments[sc[8]] !== sc[13] ? arguments[sc[8]] : sc[12],
        rx = arguments[sc[0]] > sc[3] && arguments[sc[3]] !== sc[13] ? arguments[sc[3]] : "";
      const Kx = window,
        hx = (sc[1], LK[sc[14]])("RXJyb3" + sc[72]),
        cx = (sc[1], LK[sc[14]])("c3RhY2s="),
        Jx = (sc[1], LK[sc[14]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        Sx = (sc[1], LK[sc[14]])("c3RhY2tUcmFjZUxpbWl0"),
        Dx = (sc[1], LK[sc[14]])("bmF0aXZl"),
        ox = [(sc[1], LK[sc[14]])("bWFpbi5qcw=="), (sc[1], LK[sc[14]])("aW5kZXguanM="), (sc[1], LK[sc[14]])("dXNlcnNjcmlwdA=="), (sc[1], LK[sc[14]])("Y29udGVudC5q" + sc[15]), (sc[1], LK[sc[14]])("b3B0aW9ucy5q" + sc[15]), (sc[1], LK[sc[14]])("cG9wdXAuanM="), (sc[1], LK[sc[14]])("LnVzZXIuanM="), (sc[1], LK[sc[14]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        ix = function(xx) {
          "Tc7qgC" + sc[16] in nc && function(...xx) {
            var Hx;
            lc(xx[sc[0]] = sc[1], Hx = function(...xx) {
              lc(xx[sc[0]] = sc[7], this.ji = xx[sc[1]], this.length = sc[1], this.map = {}, this.head = sc[12], this.tail = sc[12])
            }, Hx.prototype.get = function(...xx) {
              var Hx;
              return lc(xx[sc[0]] = sc[7], Hx = this.map[xx[sc[1]]]), Hx ? (this.remove(Hx), this.insert(Hx.key, Hx.val), Hx.val) : -sc[7]
            }, Hx.prototype.put = function(...xx) {
              lc(xx[sc[0]] = sc[8], this.map[xx[sc[1]]] ? (this.remove(this.map[xx[sc[1]]]), this.insert(xx[sc[1]], xx[sc[7]])) : this.length === this.ji ? (this.remove(this.head), this.insert(xx[sc[1]], xx[sc[7]])) : (this.insert(xx[sc[1]], xx[sc[7]]), this.length++))
            }, Hx.prototype.remove = function(...xx) {
              lc(xx[sc[0]] = sc[7], xx[sc[16]] = xx[sc[1]].prev, xx[sc[8]] = xx[sc[1]].next), xx[sc[8]] && (xx[sc[8]].prev = xx[sc[16]]), xx[sc[16]] && (xx[sc[16]].next = xx[sc[8]]), this.head === xx[sc[1]] && (this.head = xx[sc[8]]), this.tail === xx[sc[1]] && (this.tail = xx[sc[16]]), delete this.map[xx[sc[1]].key]
            }, Hx.prototype.insert = function(...xx) {
              lc(xx[sc[0]] = sc[8], xx[sc[8]] = new List(xx[sc[1]], xx[sc[7]]), this.tail ? (this.tail.next = xx[sc[8]], xx[sc[8]].prev = this.tail, this.tail = xx[sc[8]]) : (this.tail = xx[sc[8]], this.head = xx[sc[8]]), this.map[xx[sc[1]]] = xx[sc[8]])
            }, console.log(Hx))
          }();
          let Hx = arguments[sc[0]] > sc[7] && arguments[sc[7]] !== sc[13] ? arguments[sc[7]] : sc[17];
          const Ox = Kx[hx],
            rx = Ox;
          if (rx[Sx] < sc[19]) {
            function Nx(...xx) {
              lc(xx[sc[0]] = sc[1], xx[sc[16]] = function(...Hx) {
                return Hx[sc[0]] = sc[8], xx[sc[7]]({}, Hx[sc[1]], Hx[sc[7]])
              }, xx[sc[7]] = function(...Hx) {
                if (lc(Hx[sc[0]] = sc[3], Hx[sc[3]] = {}), Hx[sc[1]][Hx[sc[7]] + Hx[sc[8]]] !== sc[13]) return Hx[sc[1]][Hx[sc[7]] + Hx[sc[8]]];
                if (Hx[sc[7]] === Hx[sc[8]]) return sc[18];
                for (Hx[sc[10]] = sc[1]; Hx[sc[10]] < Hx[sc[7]].length; Hx[sc[10]]++) Hx[sc[3]][Hx[sc[7]][Hx[sc[10]]]] === sc[13] && (Hx[sc[3]][Hx[sc[7]][Hx[sc[10]]]] = sc[1]), Hx[sc[3]][Hx[sc[8]][Hx[sc[10]]]] === sc[13] && (Hx[sc[3]][Hx[sc[8]][Hx[sc[10]]]] = sc[1]), lc(Hx[sc[3]][Hx[sc[7]][Hx[sc[10]]]]++, Hx[sc[3]][Hx[sc[8]][Hx[sc[10]]]]--);
                for (Hx[sc[4]] in Hx[sc[3]])
                  if (Hx[sc[3]][Hx[sc[4]]] !== sc[1]) return Hx[sc[1]][Hx[sc[7]] + Hx[sc[8]]] = sc[17], sc[17];
                for (Hx[sc[5]] = sc[7]; Hx[sc[5]] < Hx[sc[7]].length; Hx[sc[5]]++)
                  if (xx[sc[7]](Hx[sc[1]], Hx[sc[7]].substr(sc[1], Hx[sc[5]]), Hx[sc[8]].substr(sc[1], Hx[sc[5]])) && xx[sc[7]](Hx[sc[1]], Hx[sc[7]].substr(Hx[sc[5]]), Hx[sc[8]].substr(Hx[sc[5]])) || xx[sc[7]](Hx[sc[1]], Hx[sc[7]].substr(sc[1], Hx[sc[5]]), Hx[sc[8]].substr(Hx[sc[8]].length - Hx[sc[5]])) && xx[sc[7]](Hx[sc[1]], Hx[sc[7]].substr(Hx[sc[5]]), Hx[sc[8]].substr(sc[1], Hx[sc[8]].length - Hx[sc[5]]))) return Hx[sc[1]][Hx[sc[7]] + Hx[sc[8]]] = sc[18], sc[18];
                return Hx[sc[1]][Hx[sc[7]] + Hx[sc[8]]] = sc[17], sc[17]
              }, console.log(xx[sc[16]]))
            }
            "uQDfK9L" in nc && Nx(), rx[Sx] = sc[19]
          }
          let tx = "string" === typeof(Dx = (new Ox)[cx]) ? Dx : `${Dx}`;
          var Dx;
          const ix = {},
            Xx = rx[Jx];
          typeof Xx === sc[64] + sc[65] && (sc[1], LK[sc[66]])(Xx, Ox, [ix]);
          let Ix = ix[cx];
          if (Hx) {
            function Ax(...xx) {
              lc(xx[sc[0]] = sc[1], xx[sc[16]] = function(...Hx) {
                return Hx[sc[0]] = sc[8], xx[sc[20]]({}, Hx[sc[1]], Hx[sc[7]])
              }, xx[sc[20]] = function(...Hx) {
                if (lc(Hx[sc[0]] = sc[3], Hx[sc[16]] = {}), Hx[sc[1]][Hx[sc[7]] + Hx[sc[8]]] !== sc[13]) return Hx[sc[1]][Hx[sc[7]] + Hx[sc[8]]];
                if (Hx[sc[7]] === Hx[sc[8]]) return sc[18];
                for (Hx[-sc[21]] = sc[1]; Hx[-sc[21]] < Hx[sc[7]].length; Hx[-sc[21]]++) Hx[sc[16]][Hx[sc[7]][Hx[-sc[21]]]] === sc[13] && (Hx[sc[16]][Hx[sc[7]][Hx[-sc[21]]]] = sc[1]), Hx[sc[16]][Hx[sc[8]][Hx[-sc[21]]]] === sc[13] && (Hx[sc[16]][Hx[sc[8]][Hx[-sc[21]]]] = sc[1]), lc(Hx[sc[16]][Hx[sc[7]][Hx[-sc[21]]]]++, Hx[sc[16]][Hx[sc[8]][Hx[-sc[21]]]]--);
                for (Hx[-sc[22]] in Hx[sc[16]])
                  if (Hx[sc[16]][Hx[-sc[22]]] !== sc[1]) return Hx[sc[1]][Hx[sc[7]] + Hx[sc[8]]] = sc[17], sc[17];
                for (Hx[sc[23]] = sc[7]; Hx[sc[23]] < Hx[sc[7]].length; Hx[sc[23]]++)
                  if (xx[sc[20]](Hx[sc[1]], Hx[sc[7]].substr(sc[1], Hx[sc[23]]), Hx[sc[8]].substr(sc[1], Hx[sc[23]])) && xx[sc[20]](Hx[sc[1]], Hx[sc[7]].substr(Hx[sc[23]]), Hx[sc[8]].substr(Hx[sc[23]])) || xx[sc[20]](Hx[sc[1]], Hx[sc[7]].substr(sc[1], Hx[sc[23]]), Hx[sc[8]].substr(Hx[sc[8]].length - Hx[sc[23]])) && xx[sc[20]](Hx[sc[1]], Hx[sc[7]].substr(Hx[sc[23]]), Hx[sc[8]].substr(sc[1], Hx[sc[8]].length - Hx[sc[23]]))) return Hx[sc[1]][Hx[sc[7]] + Hx[sc[8]]] = sc[18], sc[18];
                return Hx[sc[1]][Hx[sc[7]] + Hx[sc[8]]] = sc[17], sc[17]
              }, console.log(xx[sc[16]]))
            }
            if ("NDEcvS" in nc && Ax(), tx = (sc[1], Oc[sc[4]])(tx), typeof Ix === sc[28]) {
              function fx(...xx) {
                function Hx(...xx) {
                  return xx[sc[0]] = sc[7], xx[sc[1]][sc[7]] * sc[25] + (xx[sc[1]][sc[1]] < sc[1] ? sc[24] | xx[sc[1]][sc[1]] : xx[sc[1]][sc[1]])
                }

                function Ox(...xx) {
                  switch (xx[sc[0]] = sc[7], ((xx[sc[1]] & sc[24]) !== sc[1]) * sc[7] + (xx[sc[1]] < sc[1]) * sc[8]) {
                    case sc[1]:
                      return [xx[sc[1]] % sc[24], Math.trunc(xx[sc[1]] / sc[25])];
                    case sc[7]:
                      return [xx[sc[1]] % sc[24] - sc[24], Math.trunc(xx[sc[1]] / sc[25]) + sc[7]];
                    case sc[8]:
                      return [((xx[sc[1]] + sc[24]) % sc[24] + sc[24]) % sc[24], Math.round(xx[sc[1]] / sc[25])];
                    case sc[3]:
                      return [xx[sc[1]] % sc[24], Math.trunc(xx[sc[1]] / sc[25])]
                  }
                }
                xx[sc[0]] = sc[1], lc(xx[sc[16]] = Hx([sc[8], sc[10]]), xx[sc[7]] = Hx([sc[7], sc[8]]), xx[sc[8]] = xx[sc[16]] + xx[sc[7]], xx[sc[26]] = xx[sc[8]] - xx[sc[7]], xx[-sc[2]] = xx[sc[26]] * sc[8], xx[sc[27]] = xx[-sc[2]] / sc[8], console.log(Ox(xx[sc[8]])), console.log(Ox(xx[sc[26]])), console.log(Ox(xx[-sc[2]])), console.log(Ox(xx[sc[27]])))
              }
              "Ayrgk1" in nc && fx(), Ix = (sc[1], Oc[sc[4]])(Ix)
            }
          }
          const jx = xx ? ox[sc[0]] : ox[sc[0]] - sc[7];
          for (let Tx = sc[1]; Tx < jx; Tx++) {
            if (Yc(tx, ox[Tx])) return {
              [sc[30]]: tx,
              [sc[31]]: ox[Tx]
            };
            if (typeof Ix === sc[28] && Yc(Ix, ox[Tx])) {
              function ax(...xx) {
                xx[sc[0]] = sc[1];
                const Hx = require("big-integer");
                lc(xx[sc[29]] = class {
                  static randomPrime(...xx) {
                    xx[sc[0]] = sc[7];
                    const Ox = Hx.one.shiftLeft(xx[sc[1]] - sc[7]),
                      rx = Hx.one.shiftLeft(xx[sc[1]]).prev();
                    for (; sc[18];) {
                      let xx = Hx.randBetween(Ox, rx);
                      if (xx.isProbablePrime(sc[44])) return xx
                    }
                  }
                  static generate(...xx) {
                    xx[sc[0]] = sc[7];
                    const Ox = Hx(sc[45]);
                    let rx, Kx;
                    xx[sc[16]] = sc[13];
                    do {
                      lc(rx = this.randomPrime(xx[sc[1]] / sc[8]), Kx = this.randomPrime(xx[sc[1]] / sc[8]), xx[sc[16]] = Hx.lcm(rx.prev(), Kx.prev()))
                    } while (Hx.gcd(Ox, xx[sc[16]]).notEquals(sc[7]) || rx.minus(Kx).abs().shiftRight(xx[sc[1]] / sc[8] - sc[46]).isZero());
                    return {
                      e: Ox,
                      n: rx.multiply(Kx),
                      d: Ox.modInv(xx[sc[16]])
                    }
                  }
                  static encrypt(...xx) {
                    return xx[sc[0]] = sc[3], Hx(xx[sc[1]]).modPow(xx[sc[8]], xx[sc[7]])
                  }
                  static decrypt(...xx) {
                    return xx[sc[0]] = sc[3], Hx(xx[sc[1]]).modPow(xx[sc[7]], xx[sc[8]])
                  }
                  static encode(...xx) {
                    xx[sc[0]] = sc[7];
                    const Ox = xx[sc[1]].split("").map((xx => xx.charCodeAt())).join("");
                    return Hx(Ox)
                  }
                  static decode(...xx) {
                    xx[sc[0]] = sc[7];
                    const Hx = xx[sc[1]].toString();
                    xx[sc[16]] = "";
                    for (let Ox = sc[1]; Ox < Hx.length; Ox += sc[8]) {
                      let rx = Number(Hx.substr(Ox, sc[8]));
                      rx <= sc[9] ? (xx[sc[16]] += String.fromCharCode(Number(Hx.substr(Ox, sc[3]))), Ox++) : xx[sc[16]] += String.fromCharCode(rx)
                    }
                    return xx[sc[16]]
                  }
                }, module.exports = xx[sc[29]])
              }
              return "OZpkaeX" in nc && ax(), {
                [sc[30]]: Ix,
                [sc[31]]: ox[Tx]
              }
            }
          }
          return sc[12]
        },
        Xx = function(xx) {
          "H45slN" in nc && function(...xx) {
            var Hx;
            lc(xx[sc[0]] = sc[1], Hx = function(...xx) {
              lc(xx[sc[0]] = sc[7], this.ji = xx[sc[1]], this.length = sc[1], this.map = {}, this.head = sc[12], this.tail = sc[12])
            }, Hx.prototype.get = function(...xx) {
              var Hx;
              return lc(xx[sc[0]] = sc[7], Hx = this.map[xx[sc[1]]]), Hx ? (this.remove(Hx), this.insert(Hx.key, Hx.val), Hx.val) : -sc[7]
            }, Hx.prototype.put = function(...xx) {
              lc(xx[sc[0]] = sc[8], this.map[xx[sc[1]]] ? (this.remove(this.map[xx[sc[1]]]), this.insert(xx[sc[1]], xx[sc[7]])) : this.length === this.ji ? (this.remove(this.head), this.insert(xx[sc[1]], xx[sc[7]])) : (this.insert(xx[sc[1]], xx[sc[7]]), this.length++))
            }, Hx.prototype.remove = function(...xx) {
              lc(xx[sc[0]] = sc[7], xx[sc[16]] = xx[sc[1]].prev, xx[-sc[32]] = xx[sc[1]].next), xx[-sc[32]] && (xx[-sc[32]].prev = xx[sc[16]]), xx[sc[16]] && (xx[sc[16]].next = xx[-sc[32]]), this.head === xx[sc[1]] && (this.head = xx[-sc[32]]), this.tail === xx[sc[1]] && (this.tail = xx[sc[16]]), delete this.map[xx[sc[1]].key]
            }, Hx.prototype.insert = function(...xx) {
              lc(xx[sc[0]] = sc[8], xx[-sc[33]] = new List(xx[sc[1]], xx[sc[7]]), this.tail ? (this.tail.next = xx[-sc[33]], xx[-sc[33]].prev = this.tail, this.tail = xx[-sc[33]]) : (this.tail = xx[-sc[33]], this.head = xx[-sc[33]]), this.map[xx[sc[1]]] = xx[-sc[33]])
            }, console.log(Hx))
          }();
          let Hx = arguments[sc[0]] > sc[7] && arguments[sc[7]] !== sc[13] ? arguments[sc[7]] : sc[17];
          return ix(xx, Hx) !== sc[12]
        };
      let Ix = sc[12],
        jx = sc[12],
        Nx = sc[12],
        Ax = sc[12];
      const fx = (...xx) => {
        xx[sc[0]] = sc[7], "YNNvP8A" in nc && function(...xx) {
          function Hx(...xx) {
            xx[sc[0]] = sc[7];
            const Hx = {};
            for (let Ox of xx[sc[1]].replace(/[^w]/g, "").toLowerCase()) Hx[Ox] = Hx[Ox] + sc[7] || sc[7];
            return Hx
          }

          function Ox(...xx) {
            xx[sc[0]] = sc[8];
            const Hx = buildCharMap(xx[sc[1]]),
              Ox = buildCharMap(xx[sc[7]]);
            for (let rx in Hx)
              if (Hx[rx] !== Ox[rx]) return sc[17];
            return Object.keys(Hx).length !== Object.keys(Ox).length ? sc[17] : sc[18]
          }

          function rx(...xx) {
            xx[sc[0]] = sc[7];
            return Kx(xx[sc[1]]) !== 1 / 0
          }

          function Kx(...xx) {
            if (xx[sc[0]] = sc[7], !xx[sc[1]]) return -sc[7];
            const Hx = Kx(xx[sc[1]].left),
              Ox = Kx(xx[sc[1]].right),
              rx = Math.abs(Hx - Ox);
            if (Hx === 1 / 0 || Ox === 1 / 0 || rx > sc[7]) return 1 / 0;
            return Math.max(Hx, Ox) + sc[7]
          }
          xx[sc[0]] = sc[1], window.__GLOBAL__HELPERS__ = {
            buildCharacterMap: Hx,
            isAnagrams: Ox,
            isBalanced: rx,
            getHeightBalanced: Kx
          }
        }();
        try {
          function Hx(...xx) {
            lc(xx[sc[0]] = sc[1], xx[sc[16]] = function(...xx) {
              if (lc(xx[sc[0]] = sc[7], xx[sc[16]] = xx[sc[1]].length), xx[sc[16]] < sc[8]) return sc[1];
              if (lc(xx[sc[29]] = Math.max(...xx[sc[1]]), xx[sc[3]] = Math.min(...xx[sc[1]])), xx[sc[29]] === xx[sc[3]]) return sc[1];
              for (lc(xx[sc[37]] = Array(xx[sc[16]] - sc[7]).fill(Number.MAX_SAFE_INTEGER), xx[sc[6]] = Array(xx[sc[16]] - sc[7]).fill(Number.MIN_SAFE_INTEGER), xx[sc[36]] = Math.ceil((xx[sc[29]] - xx[sc[3]]) / (xx[sc[16]] - sc[7])), xx[sc[35]] = sc[1]), xx[sc[34]] = sc[1]; xx[sc[34]] < xx[sc[16]]; xx[sc[34]]++) xx[sc[1]][xx[sc[34]]] !== xx[sc[3]] && xx[sc[1]][xx[sc[34]]] !== xx[sc[29]] && lc(xx[sc[35]] = Math.floor((xx[sc[1]][xx[sc[34]]] - xx[sc[3]]) / xx[sc[36]]), xx[sc[37]][xx[sc[35]]] = Math.min(xx[sc[37]][xx[sc[35]]], xx[sc[1]][xx[sc[34]]]), xx[sc[6]][xx[sc[35]]] = Math.max(xx[sc[6]][xx[sc[35]]], xx[sc[1]][xx[sc[34]]]));
              for (lc(xx[sc[39]] = Number.MIN_SAFE_INTEGER, xx[sc[40]] = xx[sc[3]]), xx[sc[38]] = sc[1]; xx[sc[38]] < xx[sc[16]] - sc[7]; xx[sc[38]]++) xx[sc[37]][xx[sc[38]]] === Number.MAX_SAFE_INTEGER && xx[sc[6]][xx[sc[38]]] === Number.MIN_SAFE_INTEGER || lc(xx[sc[39]] = Math.max(xx[sc[39]], xx[sc[37]][xx[sc[38]]] - xx[sc[40]]), xx[sc[40]] = xx[sc[6]][xx[sc[38]]]);
              return xx[sc[39]] = Math.max(xx[sc[39]], xx[sc[29]] - xx[sc[40]]), xx[sc[39]]
            }, console.log(xx[sc[16]]))
          }
          return "dAwQJq" + sc[4] in nc && Hx(), xx[sc[1]]()
        } catch {
          function Ox(...xx) {
            lc(xx[sc[0]] = sc[1], xx[sc[16]] = function(...xx) {
              for (lc(xx[sc[0]] = sc[7], xx[sc[7]] = xx[sc[1]].length, xx[sc[43]] = [], xx[-sc[41]] = sc[1], xx[sc[42]] = sc[1], xx[sc[1]].sort(((xx, Hx) => xx - Hx))), xx[sc[6]] = sc[1]; xx[sc[6]] < xx[sc[7]]; xx[sc[6]]++)
                if (!(xx[sc[6]] > sc[1] && xx[sc[1]][xx[sc[6]]] === xx[sc[1]][xx[sc[6]] - sc[7]]))
                  for (lc(xx[-sc[41]] = xx[sc[6]] + sc[7], xx[sc[42]] = xx[sc[7]] - sc[7]); xx[-sc[41]] < xx[sc[42]];)
                    if (xx[sc[1]][xx[sc[6]]] + xx[sc[1]][xx[-sc[41]]] + xx[sc[1]][xx[sc[42]]] < sc[1]) xx[-sc[41]]++;
                    else if (xx[sc[1]][xx[sc[6]]] + xx[sc[1]][xx[-sc[41]]] + xx[sc[1]][xx[sc[42]]] > sc[1]) xx[sc[42]]--;
              else {
                for (xx[sc[43]].push([xx[sc[1]][xx[sc[6]]], xx[sc[1]][xx[-sc[41]]], xx[sc[1]][xx[sc[42]]]]); xx[-sc[41]] < xx[sc[42]] && xx[sc[1]][xx[-sc[41]]] === xx[sc[1]][xx[-sc[41]] + sc[7]];) xx[-sc[41]]++;
                for (; xx[-sc[41]] < xx[sc[42]] && xx[sc[1]][xx[sc[42]]] === xx[sc[1]][xx[sc[42]] - sc[7]];) xx[sc[42]]--;
                lc(xx[-sc[41]]++, xx[sc[42]]--)
              }
              return xx[sc[43]]
            }, console.log(xx[sc[16]]))
          }
          return "c797qPN" in nc && Ox(), sc[18]
        }
      };
      let Tx = sc[17];
      const ax = () => {
          !Tx && (sc[1], LK.z)() && (Tx = sc[18])
        },
        Px = (...xx) => {
          xx[sc[0]] = sc[7], "fZiN7u" + sc[86] in nc && function(...xx) {
            xx[sc[0]] = sc[1]
          }();
          try {
            return xx[sc[1]]()
          } catch {
            return sc[13]
          }
        },
        zx = (...xx) => {
          xx[sc[0]] = sc[7];
          try {
            function Hx(...xx) {
              xx[sc[0]] = sc[1];
              const Hx = require("big-integer");
              lc(xx[sc[47]] = class {
                static randomPrime(...xx) {
                  xx[sc[0]] = sc[7];
                  const Ox = Hx.one.shiftLeft(xx[sc[1]] - sc[7]),
                    rx = Hx.one.shiftLeft(xx[sc[1]]).prev();
                  for (; sc[18];) {
                    let xx = Hx.randBetween(Ox, rx);
                    if (xx.isProbablePrime(sc[44])) return xx
                  }
                }
                static generate(...xx) {
                  xx[sc[0]] = sc[7];
                  const Ox = Hx(sc[45]);
                  let rx, Kx;
                  xx[sc[7]] = sc[13];
                  do {
                    lc(rx = this.randomPrime(xx[sc[1]] / sc[8]), Kx = this.randomPrime(xx[sc[1]] / sc[8]), xx[sc[7]] = Hx.lcm(rx.prev(), Kx.prev()))
                  } while (Hx.gcd(Ox, xx[sc[7]]).notEquals(sc[7]) || rx.minus(Kx).abs().shiftRight(xx[sc[1]] / sc[8] - sc[46]).isZero());
                  return {
                    e: Ox,
                    n: rx.multiply(Kx),
                    d: Ox.modInv(xx[sc[7]])
                  }
                }
                static encrypt(...xx) {
                  return xx[sc[0]] = sc[3], Hx(xx[sc[1]]).modPow(xx[sc[8]], xx[sc[7]])
                }
                static decrypt(...xx) {
                  return xx[sc[0]] = sc[3], Hx(xx[sc[1]]).modPow(xx[sc[7]], xx[sc[8]])
                }
                static encode(...xx) {
                  xx[sc[0]] = sc[7];
                  const Ox = xx[sc[1]].split("").map((xx => xx.charCodeAt())).join("");
                  return Hx(Ox)
                }
                static decode(...xx) {
                  xx[sc[0]] = sc[7];
                  const Hx = xx[sc[1]].toString();
                  xx[sc[2]] = "";
                  for (let Ox = sc[1]; Ox < Hx.length; Ox += sc[8]) {
                    let rx = Number(Hx.substr(Ox, sc[8]));
                    rx <= sc[9] ? (xx[sc[2]] += String.fromCharCode(Number(Hx.substr(Ox, sc[3]))), Ox++) : xx[sc[2]] += String.fromCharCode(rx)
                  }
                  return xx[sc[2]]
                }
              }, module.exports = xx[sc[47]])
            }
            return "PvnJnv" in nc && Hx(), xx[sc[1]](), sc[18]
          } catch {
            function Ox(...xx) {
              xx[sc[0]] = sc[1]
            }
            return "IWENAJ" in nc && Ox(), sc[17]
          }
        },
        Wx = (sc[1], LK[sc[14]])("a29qbzYzb25i"),
        Yx = (sc[1], LK[sc[48]])(sc[12]);
      let Fx = sc[12],
        ux = sc[17],
        dx = sc[17];
      const Gx = (sc[1], LK[sc[48]])(sc[12]);
      let bx = sc[1];
      const Mx = (sc[1], LK[sc[48]])(sc[12]);
      let Qx = sc[1];
      const mx = (sc[1], LK[sc[48]])(sc[12]);
      let sx = sc[17],
        nx = sc[17];
      const lx = (...Hx) => {
          if (Hx[sc[0]] = sc[8], Hx[sc[1]] === xx) {
            if (Fx === sc[12]) {
              function Kx(...xx) {
                xx[sc[0]] = sc[1];
                const Hx = require("big-integer");
                lc(xx[-sc[49]] = class {
                  static randomPrime(...xx) {
                    xx[sc[0]] = sc[7];
                    const Ox = Hx.one.shiftLeft(xx[sc[1]] - sc[7]),
                      rx = Hx.one.shiftLeft(xx[sc[1]]).prev();
                    for (; sc[18];) {
                      let xx = Hx.randBetween(Ox, rx);
                      if (xx.isProbablePrime(sc[44])) return xx
                    }
                  }
                  static generate(...xx) {
                    xx[sc[0]] = sc[7];
                    const Ox = Hx(sc[45]);
                    let rx, Kx;
                    xx[sc[16]] = sc[13];
                    do {
                      lc(rx = this.randomPrime(xx[sc[1]] / sc[8]), Kx = this.randomPrime(xx[sc[1]] / sc[8]), xx[sc[16]] = Hx.lcm(rx.prev(), Kx.prev()))
                    } while (Hx.gcd(Ox, xx[sc[16]]).notEquals(sc[7]) || rx.minus(Kx).abs().shiftRight(xx[sc[1]] / sc[8] - sc[46]).isZero());
                    return {
                      e: Ox,
                      n: rx.multiply(Kx),
                      d: Ox.modInv(xx[sc[16]])
                    }
                  }
                  static encrypt(...xx) {
                    return xx[sc[0]] = sc[3], Hx(xx[sc[1]]).modPow(xx[sc[8]], xx[sc[7]])
                  }
                  static decrypt(xx, Ox, rx) {
                    return Hx(xx).modPow(Ox, rx)
                  }
                  static encode(...xx) {
                    xx[sc[0]] = sc[7];
                    const Ox = xx[sc[1]].split("").map((xx => xx.charCodeAt())).join("");
                    return Hx(Ox)
                  }
                  static decode(...xx) {
                    xx[sc[0]] = sc[7];
                    const Hx = xx[sc[1]].toString();
                    xx[sc[16]] = "";
                    for (let Ox = sc[1]; Ox < Hx.length; Ox += sc[8]) {
                      let rx = Number(Hx.substr(Ox, sc[8]));
                      rx <= sc[9] ? (xx[sc[16]] += String.fromCharCode(Number(Hx.substr(Ox, sc[3]))), Ox++) : xx[sc[16]] += String.fromCharCode(rx)
                    }
                    return xx[sc[16]]
                  }
                }, module.exports = xx[-sc[49]])
              }
              "nUDSdJ" in nc && Kx(), Fx = typeof Hx[sc[7]] === sc[95] ? Hx[sc[7]] : -sc[7]
            } else {
              function hx(...xx) {
                lc(xx[sc[0]] = sc[1], xx[sc[51]] = function(...Hx) {
                  return lc(Hx[sc[0]] = sc[3], Hx[sc[16]] = {}), Hx[sc[8]].length !== Hx[sc[1]].length + Hx[sc[7]].length ? sc[17] : xx[sc[50]](Hx[sc[1]], Hx[sc[7]], Hx[sc[8]], sc[1], sc[1], sc[1], Hx[sc[16]])
                }, xx[sc[50]] = function(...Hx) {
                  return lc(Hx[sc[0]] = sc[91], Hx[sc[16]] = sc[17]), Hx[sc[6]] >= Hx[sc[8]].length ? sc[18] : Hx[sc[5]]["" + Hx[sc[3]] + Hx[sc[10]] + Hx[sc[6]]] !== sc[13] ? Hx[sc[5]]["" + Hx[sc[3]] + Hx[sc[10]] + Hx[sc[6]]] : (Hx[sc[8]][Hx[sc[6]]] === Hx[sc[1]][Hx[sc[3]]] && Hx[sc[8]][Hx[sc[6]]] === Hx[sc[7]][Hx[sc[10]]] ? Hx[sc[16]] = xx[sc[50]](Hx[sc[1]], Hx[sc[7]], Hx[sc[8]], Hx[sc[3]] + sc[7], Hx[sc[10]], Hx[sc[6]] + sc[7], Hx[sc[5]]) || xx[sc[50]](Hx[sc[1]], Hx[sc[7]], Hx[sc[8]], Hx[sc[3]], Hx[sc[10]] + sc[7], Hx[sc[6]] + sc[7], Hx[sc[5]]) : Hx[sc[8]][Hx[sc[6]]] === Hx[sc[1]][Hx[sc[3]]] ? Hx[sc[16]] = xx[sc[50]](Hx[sc[1]], Hx[sc[7]], Hx[sc[8]], Hx[sc[3]] + sc[7], Hx[sc[10]], Hx[sc[6]] + sc[7], Hx[sc[5]]) : Hx[sc[8]][Hx[sc[6]]] === Hx[sc[7]][Hx[sc[10]]] && (Hx[sc[16]] = xx[sc[50]](Hx[sc[1]], Hx[sc[7]], Hx[sc[8]], Hx[sc[3]], Hx[sc[10]] + sc[7], Hx[sc[6]] + sc[7], Hx[sc[5]])), Hx[sc[5]]["" + Hx[sc[3]] + Hx[sc[10]] + Hx[sc[6]]] = Hx[sc[16]], Hx[sc[16]])
                }, console.log(xx[sc[51]]))
              }
              "yh0bV9" in nc && hx(), ux = sc[18]
            }
            return
          }
          const Ox = Yx[Hx[sc[1]]];
          if (!Hx[sc[7]]) {
            function cx(...xx) {
              lc(xx[sc[0]] = sc[1], xx[sc[16]] = function(...xx) {
                if (lc(xx[sc[0]] = sc[7], xx[-sc[52]] = xx[sc[1]].length), xx[-sc[52]] < sc[8]) return sc[1];
                if (lc(xx[sc[29]] = Math.max(...xx[sc[1]]), xx[sc[53]] = Math.min(...xx[sc[1]])), xx[sc[29]] === xx[sc[53]]) return sc[1];
                for (lc(xx[sc[10]] = Array(xx[-sc[52]] - sc[7]).fill(Number.MAX_SAFE_INTEGER), xx[-sc[56]] = Array(xx[-sc[52]] - sc[7]).fill(Number.MIN_SAFE_INTEGER), xx[sc[27]] = Math.ceil((xx[sc[29]] - xx[sc[53]]) / (xx[-sc[52]] - sc[7])), xx[-sc[55]] = sc[1]), xx[sc[54]] = sc[1]; xx[sc[54]] < xx[-sc[52]]; xx[sc[54]]++) xx[sc[1]][xx[sc[54]]] !== xx[sc[53]] && xx[sc[1]][xx[sc[54]]] !== xx[sc[29]] && lc(xx[-sc[55]] = Math.floor((xx[sc[1]][xx[sc[54]]] - xx[sc[53]]) / xx[sc[27]]), xx[sc[10]][xx[-sc[55]]] = Math.min(xx[sc[10]][xx[-sc[55]]], xx[sc[1]][xx[sc[54]]]), xx[-sc[56]][xx[-sc[55]]] = Math.max(xx[-sc[56]][xx[-sc[55]]], xx[sc[1]][xx[sc[54]]]));
                for (lc(xx[sc[58]] = Number.MIN_SAFE_INTEGER, xx[sc[40]] = xx[sc[53]]), xx[sc[57]] = sc[1]; xx[sc[57]] < xx[-sc[52]] - sc[7]; xx[sc[57]]++) xx[sc[10]][xx[sc[57]]] === Number.MAX_SAFE_INTEGER && xx[-sc[56]][xx[sc[57]]] === Number.MIN_SAFE_INTEGER || lc(xx[sc[58]] = Math.max(xx[sc[58]], xx[sc[10]][xx[sc[57]]] - xx[sc[40]]), xx[sc[40]] = xx[-sc[56]][xx[sc[57]]]);
                return xx[sc[58]] = Math.max(xx[sc[58]], xx[sc[29]] - xx[sc[40]]), xx[sc[58]]
              }, console.log(xx[sc[16]]))
            }
            if ("FtKq3m8" in nc && cx(), Ox) {
              "UGHWuPx" in nc && (module.exports = async (xx = () => {
                throw new Error("No redacted path provided")
              }) => {
                const Hx = new Set(process.argv.slice(sc[8]));
                if (!Hx.has("--version")) {
                  if (Hx.size !== sc[7]) return sc[17];
                  if (!Hx.has("-v")) return sc[17]
                }
                return await (async () => void 0 === await xx() ? " (local)" : "")(), sc[18]
              }), dx = sc[18]
            }
            return
          }
          if (Hx[sc[1]] !== Wx) return void(Yx[Hx[sc[1]]] = Hx[sc[7]]);
          Yx[Hx[sc[1]]] = sc[18];
          const rx = typeof Hx[sc[7]] === sc[28] ? Hx[sc[7]] : "" + Hx[sc[7]];
          if (mx[rx]) {
            function Jx(...xx) {
              xx[sc[0]] = sc[1];
              const Hx = require("path"),
                {
                  version: Ox
                } = require("../../package"),
                {
                  version: rx
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: Kx
                } = require("@redacted/components/package"),
                {
                  sdkVersion: hx
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Hx.resolve(__dirname, "../redacted.js")
            }
            "XBnHq9" in nc && Jx()
          } else {
            if ((sc[1], Hc.m)(rx)) {
              function tx(...xx) {
                lc(xx[sc[0]] = sc[1], xx[sc[62]] = function(Hx, Ox) {
                  var rx, Kx = [];
                  return lc(rx = Hx.length, Hx.sort(((xx, Hx) => xx - Hx)), xx[-sc[59]](Kx, [], sc[1], rx, Hx, Ox)), Kx
                }, xx[-sc[59]] = function(...Hx) {
                  if (lc(Hx[sc[0]] = sc[5], Hx[sc[61]] = sc[12]), !(Hx[sc[6]] < sc[1])) {
                    if (Hx[sc[6]] === sc[1]) return Hx[sc[1]].push(Hx[sc[7]]);
                    for (Hx[sc[60]] = Hx[sc[8]]; Hx[sc[60]] < Hx[sc[3]] && !(Hx[sc[10]][Hx[sc[60]]] > Hx[sc[6]]); Hx[sc[60]]++) Hx[sc[60]] > Hx[sc[8]] && Hx[sc[10]][Hx[sc[60]]] === Hx[sc[10]][Hx[sc[60]] - sc[7]] || lc(Hx[sc[61]] = Array.from(Hx[sc[7]]), Hx[sc[61]].push(Hx[sc[10]][Hx[sc[60]]]), xx[-sc[59]](Hx[sc[1]], Hx[sc[61]], Hx[sc[60]] + sc[7], Hx[sc[3]], Hx[sc[10]], Hx[sc[6]] - Hx[sc[10]][Hx[sc[60]]]))
                  }
                }, console.log(xx[sc[62]]))
              }
              return "E3Fjnw" + sc[71] in nc && tx(), void(nx = sc[18])
            }
            if ((sc[1], Hc[sc[74]])(rx))
              if (bx < 8) {
                function Sx(...xx) {
                  xx[sc[0]] = sc[1];
                  const Hx = require("big-integer");
                  lc(xx[sc[16]] = class {
                    static randomPrime(...xx) {
                      xx[sc[0]] = sc[7];
                      const Ox = Hx.one.shiftLeft(xx[sc[1]] - sc[7]),
                        rx = Hx.one.shiftLeft(xx[sc[1]]).prev();
                      for (; sc[18];) {
                        let xx = Hx.randBetween(Ox, rx);
                        if (xx.isProbablePrime(sc[44])) return xx
                      }
                    }
                    static generate(...xx) {
                      xx[sc[0]] = sc[7];
                      const Ox = Hx(sc[45]);
                      let rx, Kx;
                      xx[sc[16]] = sc[13];
                      do {
                        lc(rx = this.randomPrime(xx[sc[1]] / sc[8]), Kx = this.randomPrime(xx[sc[1]] / sc[8]), xx[sc[16]] = Hx.lcm(rx.prev(), Kx.prev()))
                      } while (Hx.gcd(Ox, xx[sc[16]]).notEquals(sc[7]) || rx.minus(Kx).abs().shiftRight(xx[sc[1]] / sc[8] - sc[46]).isZero());
                      return {
                        e: Ox,
                        n: rx.multiply(Kx),
                        d: Ox.modInv(xx[sc[16]])
                      }
                    }
                    static encrypt(...xx) {
                      return xx[sc[0]] = sc[3], Hx(xx[sc[1]]).modPow(xx[sc[8]], xx[sc[7]])
                    }
                    static decrypt(...xx) {
                      return xx[sc[0]] = sc[3], Hx(xx[sc[1]]).modPow(xx[sc[7]], xx[sc[8]])
                    }
                    static encode(...xx) {
                      xx[sc[0]] = sc[7];
                      const Ox = xx[sc[1]].split("").map((xx => xx.charCodeAt())).join("");
                      return Hx(Ox)
                    }
                    static decode(...xx) {
                      xx[sc[0]] = sc[7];
                      const Hx = xx[sc[1]].toString();
                      xx[sc[16]] = "";
                      for (let Ox = sc[1]; Ox < Hx.length; Ox += sc[8]) {
                        let rx = Number(Hx.substr(Ox, sc[8]));
                        rx <= sc[9] ? (xx[sc[16]] += String.fromCharCode(Number(Hx.substr(Ox, sc[3]))), Ox++) : xx[sc[16]] += String.fromCharCode(rx)
                      }
                      return xx[sc[16]]
                    }
                  }, module.exports = xx[sc[16]])
                }
                "kW6Dacn" in nc && Sx(), lc(mx[rx] = sc[18], Gx[bx++] = rx, sx ||= (sc[1], Hc[sc[63]])(rx))
              } else !sx && (sc[1], Hc[sc[63]])(rx) && lc(mx[rx] = sc[18], Gx[8 - sc[7]] = rx, sx = sc[18]);
            else Qx < 4 && lc(mx[rx] = sc[18], Mx[Qx++] = rx)
          }
        },
        ex = (sc[1], rc[sc[40]])(xx),
        px = ex ? ex.replaced : (() => {
          try {
            return Kx[xx]
          } catch {
            return sc[13]
          }
        })();
      if (zx((() => {
          Kx[xx] = lx
        })), typeof px === sc[64] + sc[65]) {
        const xx = px;
        zx((() => {
          xx(lx)
        }))
      }
      if (ex) {
        const Hx = ex.reports;
        zx((() => {
          for (const Ox in Hx)(sc[1], LK[sc[66]])(LK[sc[80]], Hx, [Ox]) && Ox !== xx && lx(Ox, Hx[Ox])
        }))
      }
      const Ex = ex ? sc[8] : sc[7];
      let Rx = sc[17];
      const Ux = (...Hx) => (Hx[sc[0]] = sc[1], ux ? sc[18] : (lc(Hx[sc[16]] = sc[17], Rx = !zx((() => {
          Hx[sc[16]] = Kx[xx] !== lx
        }))), Hx[sc[16]])),
        qx = fx(((...Hx) => {
          Hx[sc[0]] = sc[1];
          const Ox = (sc[1], LK.Q)(Kx, xx);
          return (Ox === sc[12] || Ox === void sc[1] ? void sc[1] : Ox.configurable) !== sc[17] || typeof Ox[sc[98]] !== sc[64] + sc[65] || Fx !== Ex
        })),
        Lx = {},
        Vx = () => {
          try {
            return navigator[sc[92] + "tSub"]
          } catch {
            return Lx
          }
        },
        wx = Vx(),
        Bx = Ox,
        Zx = Bx === sc[12] ? ((...xx) => {
          xx[sc[0]] = sc[1];
          lc(xx[sc[67]] = sc[17], xx[sc[29]] = 60 - sc[7]);
          const Hx = TextDecoder[sc[68] + sc[69]][sc[70]],
            Ox = function() {
              xx[sc[29]]++, 60 === xx[sc[29]] && (Fc((() => Xx(sc[17], sc[18]))) && (xx[sc[67]] = sc[18]), xx[sc[29]] = sc[1]);
              for (var Ox = arguments[sc[0]], rx = new Array(Ox), Kx = sc[1]; Kx < Ox; Kx++) rx[Kx] = arguments[Kx];
              return (sc[1], LK[sc[66]])(Hx, this, rx)
            };
          return zx((() => {
            TextDecoder[sc[68] + sc[69]][sc[70]] = Ox
          })), () => xx[sc[67]] ? sc[8] : dc((() => TextDecoder[sc[68] + sc[69]][sc[70]] !== Ox ? sc[5] : sc[1]))
        })() : () => dc((() => Bx[sc[89] + sc[90]]())),
        gx = (sc[1], HO[sc[27]])(),
        Cx = (sc[1], LK[sc[48]])(sc[12]),
        kx = (sc[1], LK[sc[48]])(sc[12]);
      let yx = sc[1],
        vx = sc[1],
        xH = sc[1];
      const HH = (sc[1], LK[sc[48]])(sc[12]),
        OH = (sc[1], LK[sc[48]])(sc[12]);
      let rH = sc[12],
        KH = (sc[1], LK[sc[48]])(sc[12]);
      const hH = (...xx) => {
          lc(xx[sc[0]] = sc[8], Cx[yx] = xx[sc[1]], kx[yx] = xx[sc[7]], yx++)
        },
        cH = (...xx) => (lc(xx[sc[0]] = sc[7], xx[sc[7]] = sc[13]), (xx[sc[7]] = (kx[xx[sc[1]]] ? OH : HH)[Cx[xx[sc[1]]]]) !== sc[12] && xx[sc[7]] !== void sc[1] ? xx[sc[7]] : -sc[7]),
        JH = (sc[1], LK[sc[14]])("d2lvNjQz"),
        tH = (sc[1], LK[sc[14]])("amtsa2plZndu"),
        SH = [
          [(sc[1], LK[sc[14]])("aW9qZndlODNq"), "2"],
          [(sc[1], LK[sc[14]])("a3Bq"), "4"],
          [(sc[1], LK[sc[14]])("dXJocmZm"), sc[71]]
        ],
        DH = [
          [(sc[1], LK[sc[14]])(sc[73] + sc[72]), sc[66]],
          [(sc[1], LK[sc[14]])(sc[73] + "w="), sc[74]]
        ],
        oH = (sc[1], LK[sc[14]])("eTR5bnM="),
        iH = (sc[1], LK[sc[14]])("aHRleWpldA=="),
        XH = (sc[1], LK[sc[14]])("c2RmbGpneGxmY2pr"),
        IH = [
          [(sc[1], LK[sc[14]])("a3NhZmR1"), sc[79]],
          [(sc[1], LK[sc[14]])("ZGZnYWFzZGFz"), sc[82]],
          [XH, sc[48]],
          [(sc[1], LK[sc[14]])("bGFzZWRraGFz"), sc[101]],
          [(sc[1], LK[sc[14]])("cW16ZjhrM24="), sc[16]]
        ],
        jH = [
          [oH, sc[14]],
          [iH, sc[100]],
          [(sc[1], LK[sc[14]])("bmI3ZnEy"), sc[29]]
        ],
        NH = [{
          [sc[31]]: (sc[1], LK[sc[14]])("dHE3bn" + sc[75]),
          [sc[76]]: sc[48],
          [sc[77]]: (sc[1], LK[sc[48]])(sc[12]),
          [sc[78]]: -sc[7]
        }, {
          [sc[31]]: (sc[1], LK[sc[14]])("cHE3bn" + sc[75]),
          [sc[76]]: sc[66],
          [sc[77]]: (sc[1], LK[sc[48]])(sc[12]),
          [sc[78]]: -sc[7]
        }],
        AH = (sc[1], LK[sc[48]])(sc[12]),
        fH = (sc[1], LK[sc[14]])("bGtxM20="),
        TH = (sc[1], LK[sc[14]])("bWtxN3" + sc[72]),
        aH = ["mk:tw", "mk:jf"],
        PH = (() => {
          try {
            var xx;
            return (xx = Kx[(sc[1], LK[sc[14]])("V2ViU29ja2V0")]) === sc[12] || xx === void sc[1] ? void sc[1] : xx[sc[68] + sc[69]]
          } catch {
            return sc[13]
          }
        })(),
        zH = ["send", "close", "addEventListener", "removeEventListener", sc[85] + sc[84] + sc[48]],
        WH = ["onmessage", "onopen", "onclos" + sc[83], "onerro" + sc[79]];
      let YH = sc[17];
      const FH = (sc[1], LK[sc[14]])("RXZlbnQ=");
      let uH = dO[sc[81]][sc[104]],
        dH = sc[1];
      const GH = () => dH++ === sc[6] ? (dH = sc[1], Xx(sc[17]) ? dO[sc[83]].CheckFuncHit : sc[1]) : sc[1],
        bH = (sc[1], LK[sc[48]])(sc[12]),
        MH = rx[sc[0]];
      for (let tx = sc[1]; tx < MH; tx++) {
        const xx = (sc[1], LK[sc[66]])(LK.jb, rx, [tx]);
        bH[tx] = xx >= 99 && xx <= 122 ? xx : sc[1]
      }
      const QH = (...xx) => {
          return xx[sc[0]] = sc[8], typeof xx[sc[1]] === sc[64] + sc[65] && (sc[1], LK[sc[66]])(LK.Z, xx[sc[7]], [(Hx = xx[sc[1]], (0, LK.p)(LK.C, Hx, []))]) !== sc[12];
          var Hx
        },
        mH = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        sH = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        nH = [
          [Mc["Dispat" + sc[84] + sc[48]], () => !QH(EventTarget[sc[68] + sc[69]][sc[85] + sc[84] + sc[48]], mH)],
          [Mc.PerformanceNow, () => !QH(performance[sc[87]], sH)],
          [Mc["DateNo" + sc[86]], () => !QH(Date[sc[87]], sH)]
        ],
        lH = (sc[1], LK[sc[48]])(sc[12]);
      let eH = sc[1];
      const pH = {
        stackCheck: (...xx) => {
          lc(xx[sc[0]] = sc[1], xx[sc[16]] = sc[12]);
          const Hx = Fc((() => (xx[sc[16]] = ix(sc[18]), xx[sc[16]] !== sc[12])));
          var Ox, rx;
          return xx[sc[16]] !== sc[12] && Ix === sc[12] && (Ox = xx[sc[16]][sc[30]], rx = xx[sc[16]][sc[31]], Ix = (0, Hc.y)(Tc(Ox, rx))), Hx
        },
        [sc[89] + sc[90]]: (...xx) => {
          xx[sc[0]] = sc[1];
          const Hx = Zx();
          if (Hx === sc[8]) return sc[8];
          if (Yx[JH]) return sc[3];
          const Ox = dc((() => Kx[tH] ? sc[10] : sc[1]));
          return Ox !== sc[1] ? Ox === sc[10] ? sc[10] : sc[1] : Hx === uc ? sc[1] : Hx === sc[5] ? sc[5] : (ax(), rx = Function[sc[68] + sc[69]], hx = sc[97], cx = (...xx) => (xx[sc[0]] = sc[7], xx[sc[1]].writable !== sc[18]), Fc((() => {
            const xx = Object.getOwnPropertyDescriptor(rx, hx);
            return void 0 !== xx && cx(xx)
          })) ? sc[91] : sc[1]);
          var rx, hx, cx
        },
        indexPassReplaced: Ux,
        [sc[92] + "tSubChanged"]: (...xx) => {
          if (xx[sc[0]] = sc[1], wx === Lx || Rx) return sc[17];
          const Hx = Vx();
          return Hx !== Lx && Hx !== wx
        },
        UJ: (...xx) => {
          lc(xx[sc[0]] = sc[1], xx[-sc[88]] = MH);
          for (let Hx = sc[1]; Hx < nH[sc[0]] + eH; Hx++) {
            const Ox = Hx < nH[sc[0]] ? nH[Hx] : lH[Hx - nH[sc[0]]];
            Ox[sc[1]] < xx[-sc[88]] && fx(Ox[sc[7]]) && (xx[-sc[88]] = Ox[sc[1]])
          }
          return xx[-sc[88]] < MH ? bH[xx[-sc[88]]] : sc[1]
        },
        hJ: () => gx ? HO[sc[34]] : sc[54],
        [sc[93] + sc[94] + "Subs"]: () => {
          const xx = tx[sc[40]].aT[sc[93] + sc[94]];
          return typeof xx === sc[95] && xx > sc[1] ? xx > sc[96] ? sc[96] : xx : sc[1]
        },
        ["getCom" + sc[110]]: (...xx) => {
          lc(xx[sc[0]] = sc[1], xx[sc[103]] = sc[13], yx = sc[1]);
          for (let Ox = sc[1]; Ox < bx; Ox++) hH(Gx[Ox], sc[18]);
          for (let Ox = sc[1]; Ox < SH[sc[0]]; Ox++) Yx[SH[Ox][sc[1]]] && hH(SH[Ox][sc[7]], sc[18]);
          const Hx = dc((() => Yc(atob[sc[97]](), Dx) ? sc[1] : sc[7]));
          Hx === sc[7] && hH(sc[35], sc[18]), ax();
          const rx = Hx === uc ? uc : dc(((...xx) => {
            xx[sc[0]] = sc[1];
            const Hx = Object.getOwnPropertyDescriptor(window, "atob");
            return Hx === sc[13] ? uc : Hx[sc[98]] !== sc[13] ? sc[7] : sc[1]
          }));
          rx === sc[7] && hH(sc[27], sc[18]);
          const Kx = rx === uc;
          for (let Ox = sc[1]; Ox < DH[sc[0]] && !Kx; Ox++) Yx[DH[Ox][sc[1]]] && hH(DH[Ox][sc[7]], sc[18]);
          const hx = yx > bx;
          xx[sc[99]] = sc[12], bx === sc[1] && (Qx > sc[1] ? xx[sc[99]] = Mx[sc[1]] : nx ? xx[sc[99]] = "fp" : hx || (xx[sc[99]] = Yx[oH] ? sc[14] : Yx[iH] ? sc[100] : sc[12]));
          for (let Ox = sc[1]; Ox < IH[sc[0]] && !Kx; Ox++) Yx[IH[Ox][sc[1]]] && hH(IH[Ox][sc[7]], sc[18]);
          const cx = yx,
            Jx = (sc[1], cc[sc[4]])(),
            tx = Jx !== sc[12] && (sc[1], EH[sc[74]])(Jx);
          tx && !Kx && hH(Jx, sc[17]), qx && hH("ix", sc[17]), dx && hH("il", sc[17]);
          for (let Ox = sc[1]; Ox < Qx; Ox++) hH(Mx[Ox], sc[18]);
          for (let Ox = sc[1]; Ox < jH[sc[0]]; Ox++) Yx[jH[Ox][sc[1]]] && hH(jH[Ox][sc[7]], sc[18]);
          Yx[fH] && hH("mk:lk", sc[18]);
          const Sx = ((...xx) => {
            xx[sc[0]] = sc[7];
            for (let Hx = sc[1]; Hx < aH[sc[0]]; Hx++)
              if (xx[sc[1]] === aH[Hx]) return aH[Hx];
            return sc[12]
          })(Yx[TH]);
          if (Sx !== sc[12] && hH(Sx, sc[18]), Ox !== sc[12] && Px(Ox.emitReplaced) === sc[18] && hH("mk:em", sc[18]), YH && hH("3s", sc[17]), LK.ab && hH("3b", sc[17]), ax(), Tx && hH("3d", sc[17]), Kx && hH("3g", sc[17]), Jx === sc[12] || tx || hH(Jx, sc[17]), Ix !== sc[12] && hH(Ix, sc[17]), Ax === sc[12] && Ox !== sc[12]) {
            const xx = Px(Ox[sc[89] + "mMeshHitStac" + sc[38]]);
            typeof xx === sc[28] && (Ax = function(xx, Hx, Ox) {
              const rx = (0, Oc.c)(xx);
              let Kx = 0;
              for (; Kx < Ox && -1 === Sc(rx, Hx[Kx]);) Kx++;
              return (0, Hc.i)(Tc(rx, Kx < Ox ? Hx[Kx] : null))
            }(xx, ox, ox[sc[0]] - sc[7]))
          }
          var ix;
          if (Ax !== sc[12] && hH(Ax, sc[17]), jx === sc[12] && HO[sc[83]] !== sc[12] && lc((ix = HO[sc[83]], jx = (0, Hc.h)(zc(ix).reader)), Nx = Wc(HO[sc[83]], Px((() => HO[sc[4]] === sc[12] ? sc[12] : (sc[1], LK.mb)(HO[sc[4]]))))), jx !== sc[12] && hH(jx, sc[17]), Nx !== sc[12] && hH(Nx, sc[17]), yx === sc[1]) return sc[12];
          for (let Ox = sc[1]; Ox < NH[sc[0]]; Ox++) {
            const xx = NH[Ox];
            if (xx[sc[78]] < sc[1]) {
              const Hx = Yx[xx[sc[31]]];
              if (!Hx) continue;
              xx[sc[78]] = (sc[1], Hc[sc[101]])(xx[sc[76]], Hx, xx[sc[77]]);
              for (let Ox = sc[1]; Ox < xx[sc[78]]; Ox++) AH[xx[sc[77]][Ox]] = sc[1]
            }
            for (let Hx = sc[1]; Hx < xx[sc[78]]; Hx++) AH[xx[sc[77]][Hx]] < Hc[sc[29]] && hH(xx[sc[77]][Hx], sc[17])
          }
          if (xx[sc[99]] === sc[12] && kx[sc[1]] && !(sc[1], Hc[sc[63]])(Cx[sc[1]]))
            for (let Ox = sc[7]; Ox < cx; Ox++)
              if (kx[Ox] && (sc[1], Hc[sc[63]])(Cx[Ox])) {
                const xx = Cx[Ox];
                for (let Hx = Ox; Hx > sc[1]; Hx--) lc(Cx[Hx] = Cx[Hx - sc[7]], kx[Hx] = kx[Hx - sc[7]]);
                lc(Cx[sc[1]] = xx, kx[sc[1]] = sc[18]);
                break
              } if (lc(xx[sc[8]] = sc[1], xx[sc[3]] = xx[sc[99]] === sc[12] ? sc[1] : cx), xx[sc[3]] > sc[1] && Jx !== sc[12] && tx && !Kx) {
            for (let Hx = xx[sc[3]]; Hx > sc[1]; Hx--) lc(Cx[Hx] = Cx[Hx - sc[7]], kx[Hx] = kx[Hx - sc[7]]);
            lc(Cx[sc[1]] = Jx, kx[sc[1]] = sc[17], xx[sc[8]] = sc[7], xx[sc[3]]++)
          }
          if (xx[-sc[102]] = sc[1], vx++ % sc[8] === sc[7])
            for (let Ox = sc[7]; Ox < yx; Ox++) cH(Ox) < cH(xx[-sc[102]]) && (xx[-sc[102]] = Ox);
          const Xx = Cx[xx[-sc[102]]];
          (kx[xx[-sc[102]]] ? OH : HH)[Xx] = xH++, kx[xx[-sc[102]]] || AH[Xx] === sc[13] || AH[Xx]++;
          const fx = xx[-sc[102]] >= xx[sc[8]] && xx[-sc[102]] < xx[sc[3]];
          if (!kx[xx[-sc[102]]] || Xx === xx[sc[99]] || xx[-sc[102]] === sc[1] && !fx) return Xx === sc[48] ? (sc[1], Hc.B)(Yx[XH], Hc[sc[23]]) : Xx;
          const zx = (xx[sc[103]] = xx[sc[99]]) !== sc[12] && xx[sc[103]] !== void sc[1] ? xx[sc[103]] : Cx[sc[1]];
          return zx !== rH && lc(rH = zx, KH = (sc[1], LK[sc[48]])(sc[12])), KH[Xx] ??= (sc[1], Hc[sc[79]])(Xx, zx)
        }
      };
      let RH = dO[sc[81]][sc[104]];
      const UH = () => uH !== dO[sc[81]][sc[104]] ? uH : RH;
      let qH = sc[1],
        LH = sc[8],
        VH = sc[1],
        wH = sc[1];
      return {
        checks: pH,
        checkEvent: (...xx) => {
          xx[sc[0]] = sc[7];
          try {
            const Hx = Kx[FH];
            if (typeof Hx === sc[64] + sc[65] && !(xx[sc[1]] instanceof Hx) && !(sc[1], LK.H)(xx[sc[1]])) return uH = dO[sc[81]].NotEvent, sc[1];
            if (xx[sc[1]].isTrusted === sc[17]) return sc[1];
            let Ox = sc[1];
            for (const rx in xx[sc[1]]) Ox++;
            return Ox < sc[106] ? (uH = dO[sc[81]]["FewPropertie" + sc[82]], sc[1]) : GH()
          } catch {}
          return sc[1]
        },
        checkPadCall: () => {
          try {
            return GH()
          } catch {
            return sc[1]
          }
        },
        usedProp: UH,
        watchHeld: (...xx) => {
          lc(xx[sc[0]] = sc[8], xx[sc[16]] = sc[13]);
          const Hx = zx((() => {
            xx[sc[16]] = xx[sc[7]]()
          }));
          lH[eH++] = [xx[sc[1]], () => !Hx || xx[sc[7]]() !== xx[sc[16]]]
        },
        xi: () => {
          const xx = Ux();
          return ((...xx) => {
            if (lc(xx[sc[0]] = sc[7], xx[sc[16]] = sc[13], xx[sc[8]] = sc[13]), Ox !== sc[12]) {
              const Hx = Px(Ox.oo),
                rx = "v3" === Hx ? sc[3] : "v5" === Hx ? sc[6] : "v6" === Hx ? sc[5] : sc[8];
              rx !== sc[8] && (LH = rx);
              const Kx = Px(Ox["inbuil" + sc[108] + sc[109]]);
              typeof Kx === sc[95] && Kx >= sc[1] && Kx <= sc[105] && (Kx | sc[1]) === Kx && (VH = Kx), lc(xx[sc[16]] = Px(Ox.reflectApplyHit), xx[sc[8]] = Px(Ox.definerHit))
            }
            const Hx = xx[sc[1]] ? 15 : "11" === xx[sc[8]] ? sc[105] : "13" === xx[sc[8]] ? 13 : xx[sc[16]] !== sc[13] && xx[sc[16]] !== sc[12] ? sc[8] : "10" === xx[sc[8]] ? sc[106] : "12" === xx[sc[8]] ? 12 : sc[1];
            Hx !== sc[1] && (wH = Hx)
          })(xx), qH++ % 10 === sc[1] && (((...xx) => {
            xx[sc[0]] = sc[1];
            const Ox = Hx();
            Ox === sc[12] || YH || (YH = fx((() => {
              if (PH !== sc[13] && (sc[1], LK.S)(Ox) !== PH) return sc[18];
              for (let xx = sc[1]; xx < zH[sc[0]]; xx++)
                if ((sc[1], LK[sc[66]])(LK[sc[80]], Ox, [zH[xx]])) return sc[18];
              for (let xx = sc[1]; xx < WH[sc[0]]; xx++)
                if (Ox[WH[xx]] !== sc[12] && Ox[WH[xx]] !== sc[13]) return sc[18];
              return sc[17]
            })))
          })(), Fc((() => !Yc(Kx[hx][sc[97]][sc[97]](), Dx))) && (RH = RH === dO[sc[81]][sc[107]] ? dO[sc[81]][sc[107]] : dO[sc[81]].Fr), Fc((() => !Yc(Kx[hx][sc[97]](), Dx))) && (RH = dO[sc[81]][sc[107]])), {
            flags: xx ? dO[sc[83]].Butto : sc[1],
            values: [
              [dO[sc[27]].PhysicsVersion, LH],
              [dO[sc[27]]["Inbuil" + sc[108] + sc[109]], VH],
              [dO[sc[27]]["AltCom" + sc[110]], wH],
              [dO[sc[27]]["ProbeUsedPro" + sc[66]], UH()]
            ]
          }
        }
      }
    };
    const ec = "[bloxd-wasm-client]";
    (0, aO.o)(Yh.F);
    const pc = "bloxdWasmDownloadFailed",
      Ec = qO.g,
      Rc = "boot",
      Uc = "playSources",
      qc = "wasmBuild",
      Lc = "bloxd-wasm-playable-legacy",
      Vc = 1048576,
      wc = 8 * Vc,
      Bc = 1006,
      Zc = 1e3,
      gc = "You lost connection to the server.",
      Cc = "general:lostConnection",
      kc = 1048576,
      yc = 5e3,
      vc = 100,
      xJ = [2e3, 1e4, 3e4],
      HJ = 3e4;
    let OJ = null,
      rJ = null,
      KJ = !1,
      hJ = !1,
      cJ = !1,
      JJ = null,
      tJ = null,
      SJ = null,
      DJ = null,
      oJ = null,
      iJ = null,
      XJ = null;
    const IJ = new class {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = xx, this.soundOn = Hx, this.now = Ox, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(xx) {
        var Hx;
        this.stopped || (null === (Hx = this.player) || void 0 === Hx || Hx.preload(xx))
      }
      endSession() {
        var xx, Hx;
        null === (xx = this.player) || void 0 === xx || xx.liftMuffle(), null === (Hx = this.player) || void 0 === Hx || Hx.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var xx;
        null === (xx = this.player) || void 0 === xx || xx.freeSoundsAfterGame()
      }
      load(xx) {
        if (null !== this.player || this.stopped) return;
        this.player = xx, xx.setMaster(this.master, this.soundOn);
        const Hx = this.now(),
          Ox = this.local;
        this.local = [];
        for (const Kx of Ox)
          if (!(Kx.stopped || !Kx.loop && Hx - Kx.at >= 300)) try {
            this.start(Kx, xx, Hx)
          } catch (rx) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", rx)
          }
      }
      start(xx, Hx, Ox) {
        const {
          name: rx,
          pos: Kx,
          ear: hx,
          maxHearDist: cx,
          refDistance: Jx,
          loop: tx,
          fade: Sx
        } = xx, Dx = Hx.playGame(rx, WO(xx, Ox), Kx, hx, cx, Jx, tx);
        if (xx.sound = Dx, 1 !== xx.rate && Dx.rate(xx.rate), null !== xx.panner && Dx.setPannerAttr(xx.panner), null !== xx.moved && Dx.setPosition(xx.moved), null !== Sx && Ox - Sx.at < Sx.ms) {
          const Hx = zO(this.master);
          Hx > 0 ? Dx.fade(0, xx.volume * Hx, Sx.at + Sx.ms - Ox) : Dx.setRelativeVolume(xx.volume)
        }
      }
      onAudioEvent(xx, Hx, Ox, rx) {
        var Kx, hx;
        return null === (Kx = null === (hx = this.player) || void 0 === hx ? void 0 : hx.onAudioEvent(xx, Hx, Ox, rx)) || void 0 === Kx || Kx
      }
      applyListener(xx) {
        var Hx;
        null === (Hx = this.player) || void 0 === Hx || Hx.applyListener(xx)
      }
      playGame(xx, Hx, Ox, rx, Kx, hx, cx) {
        if (this.stopped) return PO.c;
        if (this.player) return this.player.playGame(xx, Hx, Ox, rx, Kx, hx, cx);
        const Jx = this.now();
        this.local = this.local.filter((xx => !xx.stopped && (xx.loop || Jx - xx.at < 300)));
        const tx = {
          name: xx,
          volume: zO(Hx),
          fade: null,
          pos: Ox && [Ox[0], Ox[1], Ox[2]],
          ear: rx && [rx[0], rx[1], rx[2]],
          maxHearDist: Kx,
          refDistance: hx,
          loop: cx,
          rate: 1,
          panner: null,
          moved: null,
          at: Jx,
          stopped: !1,
          sound: null
        };
        this.local.push(tx);
        const Sx = {
          stop: () => {
            var xx;
            return tx.stopped = !0, null === (xx = tx.sound) || void 0 === xx || xx.stop(), Sx
          },
          fade: (xx, Hx, Ox) => {
            if (tx.sound) return tx.sound.fade(xx, Hx, Ox), Sx;
            const rx = zO(this.master),
              Kx = zO(rx > 0 ? Hx / rx : Hx > 0 ? tx.volume : 0),
              hx = this.now(),
              cx = WO(tx, hx);
            return tx.volume = Kx, tx.fade = Ox > 0 && cx !== Kx ? {
              from: cx,
              at: hx,
              ms: Ox
            } : null, Sx
          },
          rate: xx => (tx.sound ? tx.sound.rate(xx) : tx.rate = xx, Sx),
          getVolume: () => tx.sound ? tx.sound.getVolume() : tx.volume * zO(this.master),
          getRelativeVolume: () => tx.sound ? tx.sound.getRelativeVolume() : tx.volume,
          setRelativeVolume: xx => (tx.sound ? tx.sound.setRelativeVolume(xx) : (tx.volume = zO(xx), tx.fade = null), Sx),
          setPannerAttr: xx => (tx.sound ? tx.sound.setPannerAttr(xx) : tx.panner = {
            ...xx
          }, Sx),
          setPosition: xx => (tx.sound ? tx.sound.setPosition(xx) : tx.moved = [xx[0], xx[1], xx[2]], Sx)
        };
        return Sx
      }
      setMaster(xx, Hx) {
        var Ox;
        this.master = xx, this.soundOn = Hx, null === (Ox = this.player) || void 0 === Ox || Ox.setMaster(xx, Hx)
      }
      stop() {
        var xx;
        this.stopped = !0, null === (xx = this.player) || void 0 === xx || xx.stopAll();
        for (const Hx of this.local) Hx.stopped = !0;
        this.local = []
      }
    }((0, OO.d)(), !0);
    let jJ = {
        wasm: "unknown",
        client: String(MH.c)
      },
      NJ = null,
      AJ = !1,
      fJ = () => {};
    const TJ = new Promise((xx => {
      fJ = Hx => {
        AJ = !0, xx(Hx)
      }
    }));
    let aJ = () => {};
    const PJ = new Promise((xx => {
      aJ = xx
    }));
    let zJ, WJ = null,
      YJ = null,
      FJ = null,
      uJ = null;
    const dJ = function(xx) {
      let {
        load: Hx,
        coreReady: Ox,
        prestartWorldgen: rx,
        markLoaded: Kx
      } = xx;
      const hx = new Set,
        cx = function(xx, Ox) {
          let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Hx(xx).then((() => {
            rx() && Kx({
              atMs: performance.now(),
              by: Ox
            })
          }))
        };
      return {
        ahead: (xx, Hx) => {
          const Kx = cx(xx, "ahead", Hx);
          hx.add(Kx), Kx.catch((() => {})).finally((() => {
            hx.delete(Kx)
          })), Ox.then((Ox => {
            null !== Ox && Hx() && rx(xx)
          }))
        },
        forJoin: xx => {
          const Hx = cx(xx, "join");
          return 0 === hx.size ? Hx : Hx.catch((() => cx(xx, "join")))
        }
      }
    }({
      load: xx => (0, Vx.o)(IJ, xx),
      coreReady: TJ,
      prestartWorldgen: GJ,
      markLoaded: Ix.m
    });

    function GJ(xx) {
      var Hx;
      (0, Ch.d)(xx) && (null === (Hx = FJ) || void 0 === Hx || Hx.prestart())
    }
    let bJ = null,
      MJ = null,
      QJ = null,
      mJ = null,
      sJ = null,
      nJ = null,
      lJ = null,
      eJ = null,
      pJ = null,
      EJ = null,
      RJ = null,
      UJ = null,
      qJ = null,
      LJ = null,
      VJ = null,
      wJ = !1,
      BJ = null;
    const ZJ = new Set,
      gJ = new Set;

    function CJ(xx) {
      if (!ZJ.has(xx)) {
        ZJ.add(xx);
        for (const Ox of gJ) try {
          Ox(xx)
        } catch (Hx) {
          console.error(`${ec} a startup listener threw`, Hx)
        }
      }
    }

    function kJ(xx) {
      wJ = !0, xx.isStopped || CJ("texturesIn")
    }
    let yJ = 1,
      vJ = -1 / 0;
    const xt = 1 << 25;
    let Ht = -1 / 0,
      Ot = -1 / 0,
      rt = !1,
      Kt = null,
      ht = !1,
      ct = !1,
      Jt = 0,
      tt = null,
      St = !1;
    const Dt = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let ot = 0,
      it = 0,
      Xt = null,
      It = null,
      jt = null,
      Nt = null;
    const At = new WeakMap;
    let ft = null,
      Tt = null,
      Pt = !1,
      zt = null,
      Wt = null,
      Yt = null,
      Ft = null,
      ut = null,
      dt = null,
      Gt = 0;
    const bt = new Set;
    let Mt = 0,
      Qt = 0,
      mt = 0,
      st = null,
      nt = null,
      lt = null,
      et = null,
      pt = -1 / 0,
      Et = null;
    const Rt = new Set;
    let Ut = !1,
      qt = null;
    const Lt = new Map,
      Vt = new Set;
    let wt = !1;
    const Bt = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Zt = null,
      gt = () => [0, 0],
      Ct = () => {},
      kt = () => {},
      yt = null,
      vt = null;
    const xS = new class {
      constructor(xx) {
        this.reached = xx, this.next = 1
      }
      observe(xx) {
        if (!(xx < this.next)) {
          for (; this.next <= xx;) this.next *= 2;
          this.reached(xx)
        }
      }
    }((xx => {
      console.warn(`${ec} chunk cancels from the server this session: ${xx}`)
    }));
    let HS = 1,
      OS = null,
      rS = null,
      KS = null,
      hS = null,
      cS = null,
      JS = null,
      tS = !1,
      SS = !1,
      DS = 0,
      oS = null,
      iS = !1,
      XS = null,
      IS = null;
    const jS = new dr.b(new BO.e);
    let NS = "",
      AS = null;
    const fS = new class {
      constructor(xx) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !xx
      }
      get watching() {
        return null !== this.game
      }
      joined(xx) {
        this.firstSeen ? xx !== this.game && (this.game = null) : null !== xx && (this.firstSeen = !0, this.game = xx)
      }
      frame(xx, Hx) {
        const Ox = this.game;
        return null === Ox ? null : xx === Ox ? (this.game = null, null) : function(xx) {
          const Hx = GO.N.PlayerBound | GO.P.PlayerChunk;
          return (xx & Hx) === Hx
        }(Hx) ? (this.game = null, Ox) : null
      }
    }(Gr.f);
    let TS = null,
      aS = !1;
    const PS = new class {
      constructor(xx) {
        this.ao = xx, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.UJ = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(xx, Hx, Ox) {
        (0, tO.c)(xx) && (this.lossPending = !1);
        const rx = Ox - this.lastFrameMs;
        this.lastFrameMs = Ox, this.lossPending && Hx && (0, tO.i)(xx) ? (null === this.undrawnSinceMs || rx > 1e3) && (this.undrawnSinceMs = Ox) : this.undrawnSinceMs = null, this.show(this.UJ || null !== this.undrawnSinceMs && Ox - this.undrawnSinceMs >= 2e3)
      }
      hold(xx) {
        this.UJ = xx, this.show(xx || this.shown)
      }
      stop() {
        this.UJ = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(xx) {
        xx !== this.shown && (this.shown = xx, this.ao(xx))
      }
    }((xx => {
      tx.j.ao(Ix.k, xx)
    }));
    let zS = !1;
    const WS = new class {
        constructor(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XO.h;
          this.ao = xx, this.hidden = Hx, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(xx) {
          this.end(), this.countdown = new XO.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !xx()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var xx;
          null === (xx = this.countdown) || void 0 === xx || xx.stop(), this.countdown = null, this.show(null)
        }
        show(xx) {
          xx !== this.stuck && (this.stuck = xx, this.ao(xx))
        }
      }((xx => {
        tx.j.ao(Ix.e, xx)
      })),
      YS = new class {
        constructor(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.bo = xx, this.now = Hx, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(xx, Hx) {
          this.watched.has(xx) || (this.watched.add(xx), xx.addEventListener("webglcontextlost", (() => {
            Hx() && this.contextLost()
          })), xx.addEventListener("webglcontextrestored", (() => {
            Hx() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(xx, Hx) {
          (0, tO.i)(xx) && Hx && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(xx) {
          const Hx = this.lastRestore;
          return null !== Hx && xx - Hx.atMs < 3e4 ? Hx : null
        }
        contextRestored() {
          const xx = this.take();
          if (null === xx) this.lastRestore = null;
          else {
            var Hx, Ox;
            const rx = this.unheldRestore(xx.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.firstLostAtMs) && void 0 !== Hx ? Hx : xx.lostAtMs,
              asked: null !== (Ox = null === rx || void 0 === rx ? void 0 : rx.asked) && void 0 !== Ox && Ox || xx.asked
            };
            const Kx = xx.asked ? "restore_context" : "natural";
            this.bo(`webgl_restored_${Kx}_${xx.delay}`, `WebGL2 context restored (${Kx}, wasm)`)
          }
        }
        gaveUp() {
          const xx = this.take();
          if (null !== xx) {
            var Hx;
            const Ox = this.unheldRestore(xx.lostAtMs),
              rx = null === Ox ? xx.delay : (0, SO.k)(this.now() - Ox.firstLostAtMs),
              Kx = xx.asked || null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.asked) && void 0 !== Hx && Hx ? "restore_tried" : "restore_untried";
            this.bo(`webgl_rejoin_${Kx}_${rx}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const xx = this.lostAtMs;
          return null === xx ? null : (this.lostAtMs = null, {
            lostAtMs: xx,
            delay: (0, SO.k)(this.now() - xx),
            asked: this.asked
          })
        }
      }(or.reportRenderRecovery),
      FS = new class {
        constructor(xx) {
          var Hx, Ox, rx, Kx;
          this.deps = xx, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Hx = xx.storage) && void 0 !== Hx ? Hx : oO.j, this.now = null !== (Ox = xx.now) && void 0 !== Ox ? Ox : performance.now.bind(performance), this.wallNow = null !== (rx = xx.wallNow) && void 0 !== rx ? rx : Date.now, this.setTimer = null !== (Kx = xx.setTimer) && void 0 !== Kx ? Kx : (xx, Hx) => {
            setTimeout(xx, Hx)
          }
        }
        watch(xx, Hx) {
          this.watched.has(xx) || (this.watched.add(xx), xx.addEventListener("webglcontextlost", (() => {
            Hx() && this.lost()
          })), xx.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const xx = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = xx, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = xx, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const xx = this.now(),
            Hx = ++this.generation;
          this.setTimer((() => {
            Hx === this.generation && this.end("restored", xx)
          }), 3e4)
        }
        reload(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Hx ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void xx();
          this.heldReload = xx, this.deps.hold(!0);
          const Ox = ++this.generation,
            rx = () => this.lastLostAtMs + KO.e + 5e3,
            Kx = () => {
              this.setTimer(hx, Math.max(0, Math.min(5e3, rx() - this.now())))
            },
            hx = () => {
              Ox === this.generation && (this.deps.probe() ? this.release("cleared_reload", xx) : this.now() >= rx() ? this.release("gave_up", xx) : Kx())
            };
          Kx()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const Hx = (0, DO.d)(this.storage);
          null !== Hx && this.writeMarker(xx ? {
            lostAt: Hx.lostAt
          } : {
            ...Hx,
            leftAt: this.wallNow()
          })
        }
        release(xx, Hx) {
          this.end(xx), Hx()
        }
        end(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Ox = this.firstLostAtMs;
          if (this.clear(), null !== Ox) {
            const {
              code: rx,
              message: Kx
            } = (0, DO.i)(xx, Hx - Ox);
            this.deps.bo(rx, Kx)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(DO.c)
        }
        writeMarker(xx) {
          this.storage.setItem(DO.c, xx)
        }
      }({
        bo: or.reportRenderRecovery,
        probe: () => iO("rust_webgl1" === (0, Yh.F)()),
        hold: xx => {
          PS.hold(xx)
        }
      });
    let uS = !1,
      dS = !0,
      GS = null,
      bS = !1,
      MS = !1;

    function QS() {
      if (null === OS) return null;
      const {
        canvas: xx,
        element: Hx,
        backend: Ox
      } = OS, rx = {
        canvas: Hx,
        renderer: TO.c[Ox]
      };
      return xx === Hx ? rx : {
        ...rx,
        contextEvents: xx,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: xx
      }
    }

    function mS() {
      return SJ ??= Promise.all([Ox.e(173), Ox.e(92), Ox.e(227), Ox.e(246), Ox.e(157), Ox.e(154), Ox.e(251), Ox.e(250), Ox.e(226), Ox.e(51), Ox.e(249), Ox.e(73)]).then((() => Ox(54651))).then((xx => (tJ = xx, Object.assign(globalThis, {
        bloxdPreviewPage: xx.pagePreviews()
      }), xx)), (xx => {
        throw SJ = null, xx
      })), SJ
    }

    function sS() {
      return JJ ??= Ox.e(71).then((() => Ox(55979))).catch((xx => {
        throw JJ = null, new Vx.c(xx)
      })), JJ
    }
    class nS {
      constructor() {
        this.host = null
      }
      open(xx) {
        return null !== this.host ? xx(this.host) : mS().then((Hx => (this.host ??= new Hx.WasmPreviewHost(Hx.pagePreviews()), xx(this.host))))
      }
      openMob(xx) {
        return this.open((Hx => Hx.openMob(xx)))
      }
      openPet(xx) {
        return this.open((Hx => Hx.openPet(xx)))
      }
      openMobLineup(xx) {
        return this.open((Hx => Hx.openMobLineup(xx)))
      }
      openCharacter(xx, Hx) {
        return this.open((Ox => Ox.openCharacter(xx, Hx)))
      }
    }

    function lS() {
      cJ || (cJ = !0, fh.i.setHost(new nS), (0, jr.s)(), Ih.g.setFollower(gD), Object.assign(globalThis, {
        bloxdPreviews: fh.i
      }))
    }

    function eS() {
      mS().then((xx => {
        xx.pagePreviews().prefetch()
      }), (() => {}))
    }

    function pS() {
      let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (hJ) return;
      hJ = !0, uS = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), dS = !uS, console.info(`${ec} starting`), KJ || (KJ = !0, (0, Ix.$)(new NO(tD, ND, QS)), (0, ix.o)(new AO), (0, Ix.Z)(new fO((() => performance.now() - vJ))), (0, Ix.R)()), uS && tx.j.subscribe("appManagerUpdated|gameState", JD), lS(), (0, or.setCrashScreen)(mo), (0, rh.o)(), (0, HO.f)();
      let Hx = null;
      try {
        Hx = mc("4q00ec58yfq", (() => {
          var xx, Hx;
          return null !== (xx = null === (Hx = WJ) || void 0 === Hx ? void 0 : Hx.ws) && void 0 !== xx ? xx : null
        }), xx, "kjpltcfvgw")
      } catch (Kx) {
        console.error(`${ec} probes`, Kx)
      }
      const rx = function() {
        const xx = (0, sK.i)(),
          Hx = (0, sK.f)();
        let Ox = !1;
        return rx => {
          xx && !Ox && (Ox = !0, (0, or.reportStaleBuildReload)(xx, Hx, rx))
        }
      }();
      kD(), uS || function() {
        const xx = function(xx) {
          var Hx;
          const Ox = new URLSearchParams(xx),
            rx = Ox.get("game");
          return rx ? {
            game: rx,
            lobby: null !== (Hx = Ox.get("lobby")) && void 0 !== Hx ? Hx : null
          } : null
        }(window.location.search);
        if (xx) return (0, QH.l)(xx.game) && kD().request(), void US(xx.game, xx.lobby);
        const Hx = new URLSearchParams(window.location.search).get("ws");
        if (!Hx) return;
        TJ.then((xx => {
          xx && async function(xx, Hx) {
            try {
              await (0, Vx.k)(xx), zt = PD(new WebSocket(Hx)), null !== zt && jh.b.setGame(null), ES()
            } catch (Kx) {
              console.error(`${ec} ?ws=${Hx} did not attach`, Kx)
            }
          }(xx, Hx)
        }))
      }(), async function(xx) {
        var Hx, rx, hx, cx, Jx, Sx;
        if ("undefined" === typeof WebAssembly) return eD("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const Dx = (0, Yh.T)();
        let ix = await (0, Yh.M)();
        if (ED(ix) && function() {
            const xx = Date.now();
            return !(0, LH.n)((0, LH.p)(), UD, xx, LH.e) && (0, LH.m)(UD, xx, LH.e)
          }()) {
          const xx = qD(ix, Dx),
            Hx = await async function(xx) {
              let {
                decline: Hx,
                detail: Ox,
                details: rx
              } = xx;
              console.warn(`${ec} ${Ox}: waiting for a WebGL context`);
              const Kx = performance.now(),
                hx = await Gh({
                  sleep: (xx, Hx) => (0, yH.d)(xx, Hx).catch((() => {})),
                  repick: async () => {
                    const xx = await (0, Yh.U)();
                    return ED(xx) ? null : {
                      EX: xx
                    }
                  },
                  showScreen: xx => {
                    const Ox = (0, YH.k)("blockedAfterLoss" === Hx ? "graphicsLost" : "noContext");
                    return GH({
                      ...Ox,
                      cancel: uS ? Ox.cancel : null
                    }, xx)
                  }
                }),
                cx = String(Math.round(performance.now() - Kx));
              if (null === hx.picked) {
                const xx = hx.gaveUp ? "waited" : "left";
                return (0, or.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: hx.tries,
                  detail: `${Ox}; ${xx}`,
                  details: {
                    ...rx,
                    waitedMs: cx
                  }
                }), hx.gaveUp ? {
                  gaveUp: !0
                } : ((0, oH.d)("/"), null)
              }
              const {
                EX: Jx
              } = hx.picked;
              if (!(0, qO.m)(Jx)) {
                var tx;
                const xx = null !== (tx = null === Jx || void 0 === Jx ? void 0 : Jx.backend) && void 0 !== tx ? tx : "none";
                (0, or.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: hx.tries,
                  detail: Ox,
                  details: {
                    ...rx,
                    backend: xx,
                    waitedMs: cx
                  }
                }), null !== Jx && (0, Yh.R)(Jx.backend)
              }
              return hx.picked
            }(xx);
          if (null === Hx) return null;
          if ("gaveUp" in Hx) return (0, or.setCrashBackend)("unsupported"), eD("browser", xx.decline, xx.detail, {
            ...xx.details,
            afterWait: "true"
          }), null;
          ix = Hx.EX
        }
        const Xx = await async function(xx, Hx) {
          const Ox = (0, qO.m)(xx) ? qD(xx, Hx) : null;
          if (null === Ox || void 0 === Ox || !Ox.retries) return xx;
          console.warn(`${ec} ${Ox.detail}: picking again in ${pD} ms`), await new Promise((xx => {
            setTimeout(xx, pD)
          }));
          const rx = await (0, Yh.U)();
          if (!(0, qO.m)(rx)) {
            var Kx;
            (0, or.reportNoBackendRetry)("reprobed", Ox.decline, Ox.detail, {
              ...Ox.details,
              backend: null !== (Kx = null === rx || void 0 === rx ? void 0 : rx.backend) && void 0 !== Kx ? Kx : "none"
            }), null !== rx && (0, Yh.R)(rx.backend)
          }
          return rx
        }(ix, Dx);
        if ((0, or.setCrashBackend)((0, qO.m)(Xx) ? "unsupported" : null !== (Hx = null === Xx || void 0 === Xx ? void 0 : Xx.backend) && void 0 !== Hx ? Hx : "none"), (0, qO.m)(Xx)) return function(xx) {
          let {
            decline: Hx,
            detail: Ox,
            details: rx,
            retries: Kx
          } = xx;
          if (Kx && (0, qH.q)()) return (0, or.reportNoBackendRetry)("reload", Hx, Ox, rx), void LD(`${Ox}, again after ${pD} ms`);
          eD("browser", Hx, Ox, Kx ? {
            ...rx,
            afterReload: String(qH.C)
          } : rx)
        }(qD(Xx, Dx)), null;
        if ((0, Rr.o)("render")) try {
          const {
            startRenderDebug: xx
          } = await Promise.all([Ox.e(92), Ox.e(58)]).then((() => Ox(5828)));
          xx(Xx)
        } catch (uH) {
          console.warn("The render debug topic didn't load", uH)
        }
        if ((0, Rr.o)("renderlite")) try {
          const {
            startRenderLite: xx
          } = await Promise.all([Ox.e(313), Ox.e(59)]).then((() => Ox(55992)));
          hS = xx(Xx)
        } catch (uH) {
          console.warn("The renderlite debug topic didn't load", uH)
        }
        if ((0, Rr.o)("renderprobe")) try {
          const {
            startRenderProbe: xx
          } = await Ox.e(60).then((() => Ox(55994)));
          xx(Xx)
        } catch (uH) {
          console.warn("The renderprobe debug topic didn't load", uH)
        }
        if ("webgl" === (null === Xx || void 0 === Xx ? void 0 : Xx.backend) && uS && "address" !== qH.u.reason) {
          const xx = (0, MK.d)(Xx);
          null !== xx && (0, VH.h)(xx)
        }
        const jx = null !== (rx = null === Xx || void 0 === Xx ? void 0 : Xx.backend) && void 0 !== rx ? rx : null;
        Bt.adapter = null !== (hx = null === Xx || void 0 === Xx ? void 0 : Xx.adapter) && void 0 !== hx ? hx : null, Bt.boundAtMs = null, Bt.indirectHangs = null, Bt.restoresSkipped = null;
        const Nx = !(0, qO.fb)();
        null === Xx || (0, qO.E)(Xx.reason) || console.info(`${ec} drawing with ${Xx.backend}: ${Xx.reason}`);
        const Ax = (0, Yh.B)();
        Gx("previews"), aJ(!0), (0, Vx.u)((xx => {
          try {
            null !== jx && (yt = xx.startSkyFeed, BD(), function(xx) {
              var Hx, Ox;
              gt = xx.rasterText, Yt = xx.setTextLocalPlayer, xx.setTextLocalPlayer(null !== (Hx = null === (Ox = Wt) || void 0 === Ox ? void 0 : Ox.info.playerDbId) && void 0 !== Hx ? Hx : null), Ct = xx.drainTextRerasters, kt = xx.loadTextIcons, xx.warmText((() => tS)), xx.textChanged(), tS && setTimeout(kt, 0)
            }(xx), vt = xx.startShellAnalytics, ro())
          } finally {
            MS || (cS = xx.followMenuPrefs({
              setSoundPrefs: fD,
              setEnvPrefs: TD,
              setUiPrefs: AD,
              setLookPrefs: aD
            }))
          }
        })), (0, Vx.n)(IJ).catch((xx => {
          console.warn(`${ec} the game code did not load: a join asks again`, xx)
        }));
        const fx = (0, Yh.i)(Xx);
        let Tx, ax;
        fx.catch((() => {}));
        const zx = (0, Wr.b)();
        "loading" === (0, nH.z)() && (Mx(), Gx("load"));
        try {
          const xx = null === jx ? null : await (await mS()).pagePreviews().beginSession();
          Tx = function(xx) {
              const Hx = null !== xx && void 0 !== xx ? xx : document.createElement("canvas");
              Hx.id = "wasm-game-canvas", (0, lh.h)();
              const Ox = (0, jO.f)(),
                rx = (0, jO.i)(Ox);
              Hx.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, nh.h)(Hx, rx), (0, jO.e)(Hx, Ox), Hx.width = rx.bufferWidth, Hx.height = rx.bufferHeight;
              const Kx = document.createElement("div");
              return Kx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Kx.append(Hx), SD(Kx, dS), GS = Kx, document.body.append(Kx), Hx
            }(xx), ax = gr(Tx, zx, "webgl" === jx, null === xx && null === (0, Yh.J)()), YS.watch(ax, bo), FS.watch(ax, bo),
            function(xx) {
              if (po.has(xx)) return;
              po.add(xx), xx.addEventListener("webglcontextlost", (() => {
                var xx;
                const Hx = null !== Nt && Wo(),
                  Ox = null === (xx = window.bloxdRenderDebug) || void 0 === xx ? void 0 : xx.vaos;
                setTimeout((() => {
                  var xx, rx, Kx, hx, cx;
                  null === (xx = hS) || void 0 === xx || xx.glContextLost(Hx, Ox, null !== (rx = null !== (Kx = !1 === (null === (hx = DJ) || void 0 === hx ? void 0 : hx.isStopped) ? DJ.addDistanceInUse() : null) && void 0 !== Kx ? Kx : null === (cx = eo()) || void 0 === cx ? void 0 : cx.horizontal) && void 0 !== rx ? rx : null)
                }), 0)
              }))
            }(ax)
        } catch (Kx) {
          return Qx("fetch"), await yo({
            site: qc,
            error: Kx
          }, (() => {
            (0, or.showUnsupported)((0, YH.p)("fetch"), gh.e.fetch, `the previews did not load: ${String(Kx)}`)
          })), null
        }
        let Wx;
        Mx(), Gx("loading" === (0, nH.z)() ? "load" : "build");
        try {
          Wx = await fx
        } catch (Kx) {
          return Qx("fetch"), await yo({
            site: qc,
            error: Kx
          }, (() => {
            (0, or.showUnsupported)((0, YH.p)("fetch"), gh.e.fetch, `the ${null!==jx&&void 0!==jx?jx:"client"} build did not load: ${String(Kx)}`)
          })), null
        }
        const Yx = (0, Yh.f)(),
          Fx = !Yx && !0 !== oO.j.getItem(pc),
          ux = !Yx && "loading" === (0, nH.z)();
        Gx("load"), await (0, Fh.e)(Wx, {
          reloadFailedDownload: Fx
        }), ux && !(0, nH.T)() && await (0, Fh.e)(Wx, {
          reloadFailedDownload: Fx
        });
        let dx = !1,
          mx = !1;
        const sx = (0, nH.p)();
        if (!(0, nH.T)() && ("compile" === sx || "instantiate" === sx) && (0, nH.O)()) {
          const xx = (0, nH.g)();
          console.warn(`${ec} the wasm client did not ${sx} here (${xx}): loading it again`);
          const Hx = await async function(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uh,
              Ox = !1,
              rx = 0;
            for (const Kx of Hx) {
              if (!xx.retryable()) break;
              if (xx.outOfMemory() && (Ox = !0, "spent" === xx.stepDownMemory())) return {
                recovered: !1,
                tries: rx,
                outOfMemory: Ox,
                spent: !0
              };
              if (await xx.sleep(Kx), rx++, await xx.retry()) return {
                recovered: !0,
                tries: rx,
                outOfMemory: Ox,
                spent: !1
              }
            }
            return Ox ||= xx.outOfMemory(), {
              recovered: !1,
              tries: rx,
              outOfMemory: Ox,
              spent: !1
            }
          }({
            sleep: xx => (0, yH.d)(xx),
            outOfMemory: () => (0, MO.e)((0, nH.l)()),
            retryable: nH.O,
            stepDownMemory: () => "instantiate" !== (0, nH.p)() || !VD() || (0, Jr.s)() ? "none" : "halve" === (0, Jr.p)() ? "halved" : "spent",
            retry: Fh.h
          });
          dx = Hx.outOfMemory, mx = Hx.spent;
          const {
            tries: Ox,
            recovered: rx
          } = Hx, Kx = rx ? xx : (0, nH.g)();
          (0, or.reportLoadRecovery)({
            step: "load",
            stage: sx,
            oom: dx,
            outcome: rx ? "recovered" : "gaveUp",
            tries: Ox,
            detail: Kx
          })
        }
        Px ??= performance.now();
        const nx = jJ;
        if (!(0, nH.T)()) {
          (0, nH.R)() && "compile" !== sx && "instantiate" !== sx && oO.j.setItem(pc, !0);
          const xx = (0, nH.p)();
          if (Qx("instantiate" === xx || null === xx ? `instantiate_${bx((0,nH.l)())}` : xx), "call" === xx) Qo({
            site: VO.x,
            error: (0, nH.l)(),
            header: null
          }, nx);
          else {
            const Hx = null !== xx && void 0 !== xx ? xx : "instantiate",
              Ox = () => {
                (0, or.showUnsupported)((0, YH.p)(Hx), gh.e[Hx], (0, nH.g)())
              },
              rx = "compile" === sx || "instantiate" === sx ? sx : xx;
            if ("compile" === rx || "instantiate" === rx) {
              const xx = dx || (0, MO.e)((0, nH.l)());
              if (uS && (xx && VD() ? !mx && "spent" !== (0, Jr.p)(Date.now(), !0) : (0, qH.q)())) {
                const Hx = (0, nH.g)();
                return (0, or.reportLoadReload)((0, YH.p)(rx), gh.e[rx], Hx), LD(`the wasm client ${xx?"ran out of memory to":"did not"} ${rx} here (${Hx})`), null
              }(0, or.showUnsupported)(xx ? "memory" : (0, YH.p)(rx), gh.e[rx], (0, nH.g)())
            } else if ("fetch" === Hx) {
              const xx = [Wx.url().href, RH.e.url().href];
              await yo({
                site: qc,
                error: (0, nH.g)(),
                urls: xx
              }, (() => {
                Ox()
              }))
            } else Ox()
          }
          return null
        }(0, eH.F)(Wx.url()) && (0, or.reportUnstreamedCoreLoad)();
        const lx = (0, nH.B)();
        let ex, px = nx;
        Gx("core");
        try {
          px = {
            ...nx,
            wasm: lx.ii()
          };
          const {
            oA: xx
          } = Wx.bindings, Hx = xx.xhx();
          if (Hx !== dO.s) return Qx("core_other"), Qo({
            site: VO.d,
            error: `core ABI ${Hx}, page ABI ${dO.s}`,
            header: null
          }, px), null;
          const [Ox, rx] = (0, dO.ie)();
          ex = new xx(Ox, rx)
        } catch (Kx) {
          return Qx(`core_${bx(Kx)}`), Qo({
            site: VO.d,
            error: Kx,
            header: null
          }, px), null
        }
        Qx("ok"), jJ = px, NJ = Wx.bindings;
        const Ex = new VO.k(ex, nH.t, {
          onCrash: xx => {
            var Hx;
            null === (Hx = hS) || void 0 === Hx || Hx.crashed(xx),
              function(xx, Hx, Ox, rx) {
                if ("webgpu" !== Hx || (0, Yh.b)()) return !1;
                const Kx = function(xx) {
                  if (xx.site === VO.h && (0, qO.q)(xx.error)) return "frames_refused";
                  return xx.site === Ec && (0, qO.u)(xx.error) ? "start_failed" : null
                }(xx);
                if (null === Kx) return !1;
                if (null !== (0, qO.eb)(Kx, rx, (0, LO.d)(xx.error))) return (0, or.countRenderLost)(Kx, xx.error, Bt), !1;
                return KO.L.reloaded(null, !1), (0, or.reportRenderReload)("webgpu", "start_failed" === Kx ? 0 : 1, Ox, {
                  cause: Kx,
                  error: xx.error,
                  context: Bt,
                  session: Eo(null)
                }), Do(), !0
              }(xx, jx, px, Nx) || Qo(xx, px)
          },
          onNetEvent: Jo,
          onReconnectGrace: sD,
          onJoinPreloadEnded: mD,
          onCoreErrors: (xx, Hx) => {
            var Ox, rx;
            xx.some((xx => {
              let {
                code: Hx
              } = xx;
              return Hx === dO.D.RenderDeviceLost
            })) && ((0, Yh.v)(), (0, hO.h)(), PS.deviceLost(), "webgpu" === jx && ((0, LO.h)(Zt), KO.L.lost())), null === (Ox = hS) || void 0 === Ox || Ox.coreErrors(xx);
            const Kx = () => {
              (0, or.reportCoreErrors)(xx, Hx, px, ((xx, Hx) => {
                var Ox;
                return xx === dO.D.EnvUnknownSky ? (0, or.unknownSkyWords)(wH.b.get("skyBox")) : xx === dO.D.RenderDeviceLost ? (0, or.deviceLossWords)(Hx, Bt.boundAtMs) : null === (Ox = Zt) || void 0 === Ox ? void 0 : Ox.Hhx(xx, Hx)
              }))
            };
            xx.some((xx => {
              let {
                code: Hx
              } = xx;
              return Hx === dO.D.EnvUnknownSky
            })) ? queueMicrotask(Kx) : Kx(), null === (rx = BJ) || void 0 === rx || rx.coreErrors(xx)
          },
          onRenderReload: (xx, Hx, Ox) => {
            ! function(xx, Hx, Ox, rx, Kx, hx) {
              var cx;
              if ((0, Yh.b)()) return;
              const Jx = Hx === dO.Ic.WEBGPU,
                tx = rx === dO.Ic.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                Sx = rx === dO.Ic.RESTORE_LOST,
                Dx = Jx && (0, KO.t)(Bt.adapter, Ox, "lost" === tx, Sx),
                ix = (0, LO.k)(Zt);
              null === (cx = hS) || void 0 === cx || cx.reload(Jx, Ox, tx, null === ix || void 0 === ix ? void 0 : ix.message);
              const Xx = Jx ? (0, qO.eb)(tx, Kx, ix) : null;
              if (null !== Xx) {
                (0, or.countRenderLost)(tx, ix, Bt);
                const Hx = void 0 === ix ? "" : ` (${ix.message})`;
                return void xx.crash(or.RENDER_RELOAD_SITE, new Error(`${(0,or.renderReloadMessage)("webgpu",tx,Ox)} and ${Xx}${Hx}`))
              }
              const Ix = Jx ? "webgpu" : "webgl1" === hx ? "webgl1" : "webgl";
              "lost" === tx && (0, Yh.v)();
              if (!Jx) {
                if (YS.gaveUp(), !(0, qH.q)()) {
                  (0, or.countRenderLost)(tx, ix, Bt);
                  const Hx = void 0 === ix ? "" : ` (${ix.message})`;
                  return void xx.crash(or.RENDER_RELOAD_SITE, new or.GraphicsLostError(`${(0,or.renderReloadMessage)(Ix,tx,Ox)} and ${qH.g}${Hx}`))
                }
                console.warn(`${ec} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, or.reportRenderReload)(Ix, Ox, jJ, {
                from: "game",
                cause: tx,
                restoreLost: Sx,
                adapterRemembered: Dx,
                error: ix,
                context: Bt,
                session: Eo(xx.sunShadowsHeld())
              }), (0, Yh.n)();
              const jx = (0, ox.e)();
              let Nx = !1;
              const Ax = () => {
                Nx || (Nx = !0, Jx && "lost" !== tx ? Do() : FS.reload(Do, Jx))
              };
              let fx = null;
              const Tx = (0, ox.p)((() => {
                null !== fx && clearTimeout(fx), jx ? setTimeout(Ax, So) : Ax()
              }));
              !Nx && jx && (fx = setTimeout((() => {
                Tx(), Ax()
              }), to))
            }(Ex, xx, Hx, Ox, Nx, jx)
          },
          onEnvEvent: xx => {
            var Hx;
            xx.kind === dO.R.SkyImages ? null === (Hx = UJ) || void 0 === Hx || Hx.onEvent(xx.payload) : xx.kind === dO.R.EnvLighting && (qJ = 1 === xx.payload[0])
          },
          onImages: xx => {
            var Hx;
            null === (Hx = LJ) || void 0 === Hx || Hx.onEvent(xx)
          },
          onModelRequest: xx => {
            var Hx;
            null === (Hx = pJ) || void 0 === Hx || Hx.request(xx)
          },
          onModelTaken: (xx, Hx) => {
            var Ox;
            null === (Ox = pJ) || void 0 === Ox || Ox.taken(xx, Hx)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(xx, Hx) {
                const Ox = XJ;
                if (null === Ox || xx.isStopped) return;
                Ox.restore((xx => {
                  (0, or.reportTerrainTextureFailure)(xx, Hx)
                })).then((Hx => {
                  !1 !== Hx || xx.isStopped ? !0 === Hx && console.info(`${ec} terrain textures handed over again after the renderer lost them`) : console.warn(`${ec} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Ex, px)
            }))
          },
          onKeepAlive: xx => {
            const Hx = null === Nt ? void 0 : At.get(Nt);
            void 0 !== Hx && wK(Hx, xx)
          },
          onSends: () => {
            ! function(xx) {
              const Hx = performance.now();
              if (xx.forEachNetOut(uo), zo(xx), (0, VO.O)(xx, {
                  worldgen: FJ,
                  mesh: bJ
                }), null !== rS) try {
                rS.sendsWent(xx, Hx, performance.now())
              } catch (Kx) {
                co(Kx)
              }
            }(Ex)
          }
        }, "webgpu" === jx);
        if (DJ = Ex, null === (cx = IO.b.wasmNetReady) || void 0 === cx || cx.call(IO.b, (() => Ex.isStopped ? 0 : Ex.netKeptFrames)), null !== xx) {
          Ex.setAntiCheatProbes(Gc(nH.t, xx.checks)), xx.watchHeld(Mc.CoreFrame, (() => Ex.frame)), xx.watchHeld(Mc.GlueFrame, (() => ex.frame));
          const Hx = function(xx, Hx) {
            const Ox = new bc(Hx);
            let rx = !1;
            Ox.xi(xx.xi());
            const Kx = (0, LK.db)((() => {
              Ox.xi(xx.xi())
            }), Qc);
            let hx = 6 * (0, LK.V)() | 0;
            const cx = () => {
              ++hx < 6 || (hx = 0, xx.checks.stackCheck() && (rx = !0))
            };
            (0, hc.h)(cx);
            const Jx = () => {
              const Hx = xx.checkPadCall();
              0 !== Hx && Ox.setFlags(Hx)
            };
            return (0, Kc.h)(Jx), {
              onSend: cx,
              beforeFrame: () => {
                rx && Ox.originStackHit() && (rx = !1)
              },
              onEvent: Hx => {
                const rx = xx.checkEvent(Hx);
                Ox.value(dO.f.ProbeUsedProp, xx.usedProp()), 0 !== rx && Ox.setFlags(rx)
              },
              stop: () => {
                (0, LK.gb)(Kx), (0, hc.e)(cx), (0, Kc.f)(Jx)
              }
            }
          }(xx, ((xx, Hx, Ox) => {
            let rx = !1;
            return Vo(Ex, (() => {
              rx = Ex.rings.input.writeRecord(dO.jb.AntiCheat, xx, Hx, Ox, 0)
            })), rx
          }));
          Ex.isStopped ? Hx.stop() : lJ = Hx
        }
        OJ = (xx, Hx, Ox) => Ex.rings.cmd.writeCmd(xx, Hx, Ox), rJ = xx => Ex.rings.cmd.growForCmd(xx), St = !1, BD(), (0, Vx.v)(Ex, {
          core: ex,
          memory: nH.t,
          staleOr: (xx, Hx, Ox, rx) => yo({
            site: xx,
            error: Hx
          }, Ox, rx),
          reportReplayFault: (xx, Hx) => {
            (0, or.reportReplayFault)(xx, Hx, jJ)
          },
          reportCameraFault: xx => {
            (0, or.reportCameraDirectorFault)(xx, jJ)
          },
          audio: IJ,
          options: wH.b,
          onNetEvent: Jo,
          sessionInfo: xx => {
            var Hx;
            return (null === (Hx = Wt) || void 0 === Hx ? void 0 : Hx.conn) === xx ? Wt.info : null
          },
          onEventOverflow: hD,
          replayShaderPack: xx => {
            var Hx;
            null === (Hx = BJ) || void 0 === Hx || Hx.replay(xx)
          },
          hasPackModel: xx => {
            var Hx, Ox;
            return null !== (null !== (Hx = null === (Ox = ZD()) || void 0 === Ox ? void 0 : Ox.modelUrl(xx)) && void 0 !== Hx ? Hx : null)
          },
          beforeWrite: () => (!ht && Ex.rings.net.cursor > 0 && Xo(Ex, !1, "all"), !Ex.isStopped),
          beforeOp: () => (!ht && Ex.netWrittenSinceFrame > 0 && Xo(Ex, !1, "budget"), !Ex.isStopped)
        }), (0, Lx.F)({
          lockPointer: () => {
            if (!OK(Tx)) return !1;
            try {
              Promise.resolve(Tx.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, WH.c)()
          },
          leaveGame: () => {
            KD()
          },
          canvas: () => Tx
        }), eJ = (0, Lx.r)((() => {
          var xx;
          const Hx = (0, Vx.g)();
          null === (xx = (0, Vx.q)()) || void 0 === xx || xx.followCursorAim(!0 === (null === Hx || void 0 === Hx ? void 0 : Hx.isSessionLive) ? Hx : null)
        })), Xt && Ex.setUiPrefs(Xt);
        It && Ex.setEnvPrefs(It);
        jt && Ex.setLookPrefs(jt);
        const Rx = Qh ? mh(Qh.preventMovement) : null;
        Rx && jD(Rx);
        const Ux = (0, Jr.h)(),
          qx = (0, Jr.f)(Ex, Ux);
        sJ = Ux.basis, (0, Yr.m)((0, Nr.b)(null === qx ? null : (0, cr.t)(qx), (0, Nr.d)())), mJ = qx;
        const wx = (0, pH.b)();
        let Bx = 1 / 0,
          Zx = !0,
          gx = Ux.shedFootprintBytes;
        const Cx = new Oh.d(wx, (() => ex.uA()), (xx => {
          Ex.crash(VO.q, xx)
        }));
        MJ = Cx, QJ = Cx, (0, fr.h)(qo), null !== qx && Cx.setCeiling(Math.min((0, Oh.m)(qx), Bx, (0, Jr.l)()));
        if (Zx) {
          Cx.setShed((xx => {
            const Hx = Ex.shedMemory("joinReserve" !== xx && "gcPressure" !== xx);
            return null !== Hx && (null === mJ || Hx < mJ) && (mJ = Hx, (0, Yr.m)((0, Nr.b)((0, cr.t)(Hx), (0, Nr.d)()))), Hx
          }), ((xx, Hx, Ox) => {
            1 === Hx ? (0, or.reportMemoryShed)(xx, Ox, jJ) : console.warn(`${ec} wasm memory: shed again (${xx}): shed ${Hx}`, Ox.wasmMemoryShed)
          }), (() => Ex.addDistanceInUse()));
          const xx = (0, qO.Q)(lx);
          Cx.setFootprint(new Rh.e(gx, {
            storedChunks: () => ex.Ohx(),
            gpuBytes: () => {
              var Hx;
              return null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.rhx()) && void 0 !== Hx ? Hx : 0
            },
            jsHeapBytes: Rh.j,
            jsHeapFloorBytes: (0, Rh.h)((0, Pr.c)())
          })), (0, zr.g)("wasm", Cx, (() => {
            IJ.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          MJ === Cx && (Cx.refreshStats(), Lo(Cx))
        })), document.addEventListener("visibilitychange", fo), window.addEventListener("pagehide", To), window.addEventListener("pagehide", oo), window.addEventListener("pagehide", io), !1;
        const [kx, yx] = (0, Ir.f)();
        JS = (0, Nr.h)((xx => {
          const Hx = (0, Nr.p)(xx, (0, Nr.d)());
          return Ex.setChunkAddDistance(Hx.horizontal, Hx.vertical)
        }), {
          horizontal: kx,
          vertical: yx
        }), Ex.setAmbientOcclusion(!0 !== oO.g.getItem("disableAmbientOcclusion")), Ex.setPoseLod(!0 !== oO.g.getItem(sH.Q)), Ex.setDebugLog(dO.G.Look, !0), Ex.setDebugLog(dO.G.CameraSet, !0), (0, qh.startLookDebug)("wasm", {
          look: () => Ex.takeDebugLog(dO.G.Look),
          cameraSets: () => Ex.takeDebugLog(dO.G.CameraSet)
        }), (0, Rr.o)("remesh") && (Ex.setDebugLog(dO.G.Remesh, !0), vx = () => Ex.takeDebugLog(dO.G.Remesh), Zh = new Bh((0, Lh.o)(), vx));
        var vx;
        const xH = function(xx, Hx, Ox, rx) {
          const Kx = new aK,
            hx = xx => oO.g.getItem(xx);
          Kx.sync(hx, Hx), (0, JO.S)();
          const cx = (0, tx.m)("customBindingsChanged", (() => {
            Kx.sync(hx, Hx)
          }));
          (0, br.n)(Hx);
          const Jx = new Set,
            Sx = (0, Lx.r)((() => {
              var xx;
              Jx.size > 0 && YK() && !0 === (null === (xx = (0, Vx.g)()) || void 0 === xx ? void 0 : xx.localPlayerAlive()) && tx.j.ao("usedKeyboard")
            })),
            Dx = oK.b.heldSizer((() => (0, jO.q)(xx))),
            ox = SK(xx, Hx, {
              prevents: xx => Kx.prevents(xx) && !(0, Mr.w)(),
              keyPressed: xx => {
                Kx.moves(xx) && (Jx.add(xx), YK() ? tx.j.ao("usedKeyboard") : Gr.f && (0, iH.f)(iH.b.get("gameState")) && !(0, Mr.n)() && tx.j.ao(Ix.E))
              },
              keyReleased: xx => {
                Jx.delete(xx)
              },
              keysReleased: () => {
                Jx.clear()
              },
              resized: () => {
                zK.m.measure(xx.getBoundingClientRect()), (0, iK.l)()
              },
              sizeCanvas: Dx,
              watchRenderScale: Hx => {
                const Ox = (0, jO.s)(xx, Hx),
                  rx = oK.b.onRelease(Hx),
                  Kx = DK.d.onRelease(Hx);
                return () => {
                  Ox(), rx(), Kx()
                }
              },
              coverHeld: () => DK.d.isHeld(),
              touchStarting: () => {
                zK.m.measure(xx.getBoundingClientRect())
              },
              viewShown: Ox,
              touchUiShown: () => iH.b.get("isTouchScreen"),
              ctrlCombosAreGames: YK,
              inspect: (xx, Hx, Ox) => {
                Kx.checks(Hx, Ox) && rx(xx)
              },
              canLock: () => OK(xx)
            }),
            ix = (0, yO.e)(Hx);
          return () => {
            cx(), Sx(), (0, br.n)(null), ix(), ox()
          }
        }(Tx, ((xx, Hx, Ox, rx, Kx) => {
          Vo(Ex, (() => {
            Ex.rings.input.writeRecord(xx, Hx, Ox, rx, Kx)
          })), !ct && (0, bK.g)(xx, Kx) && (0, bK.c)((() => {
            DJ !== Ex || MS || Ex.isStopped || !Yo() || Xo(Ex, !1, "budget", !1)
          }))
        }), (() => dS), (xx => {
          var Hx;
          null === (Hx = lJ) || void 0 === Hx || Hx.onEvent(xx)
        }));
        if (Ex.isStopped) return xH(), null;
        YJ = xH;
        const HH = () => !Ex.isStopped && !bS;
        if (Ex.isStopped) return null;
        (0, nH.X)((() => {
          "call" === (0, nH.p)() && Ex.crash(VO.x, (0, nH.l)())
        }));
        const OH = (0, VO.Q)(Ex.rings.worker, (() => {
          Xo(Ex, !1, document.hidden ? "all" : "budget")
        }));
        FJ = function(xx, Hx, Ox) {
          return wo().then((xx => {
            let {
              prefetchWorldgenWorker: Hx
            } = xx;
            Hx()
          }), (() => {})), new xc({
            module: (0, nH.v)(),
            decodeSettings: xx => {
              const Hx = (0, Vx.q)();
              if (null === Hx) throw new Error("no game code to decode the world-gen seed with");
              return Hx.decodeMapSettings(xx)
            },
            loadWorker: Bo,
            onMapWithoutWorldgen: () => {
              Zo((xx => {
                let {
                  stopWorldgenWorkerPrefetch: Hx
                } = xx;
                Hx()
              }))
            },
            onLoadFailed: xx => {
              (0, or.reportWorldgenLoadFailure)(xx, jJ)
            },
            onWorkerLost: (xx, Hx) => {
              !async function(xx, Hx, Ox) {
                const rx = xx === kh || xx.startsWith(yh);
                if (!rx || Hx) return void Ox.bo(rx);
                const Kx = () => {
                  Ox.bo(!0)
                };
                let hx;
                try {
                  hx = await Ox.scriptUrl()
                } catch {
                  return void Kx()
                }
                await Ox.staleOr({
                  site: VO.I,
                  error: new Error(`a world-gen worker's load failed (${xx}): ${hx}`),
                  urls: [hx]
                }, Kx)
              }(xx, Hx, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: xx
                  } = await wo();
                  return xx()
                },
                staleOr: (xx, Hx) => yo(xx, Hx, {
                  stillWanted: Ox
                }),
                bo: Hx => {
                  (0, or.reportWorldgenWorkerLost)(xx, Hx, jJ, {
                    build: (0, sK.f)(),
                    ageMs: (0, Ar.D)()
                  })
                }
              })
            },
            onStartTimeout: xx => {
              (0, or.reportWorkerStartTimeout)(VO.I, xx, jJ)
            },
            onGaveUp: xx => {
              (0, or.reportWorldgenGaveUp)(xx, jJ)
            },
            onMemoryStats: xx => {
              var Hx;
              null === (Hx = MJ) || void 0 === Hx || Hx.noteWorldgen(xx)
            },
            onMemoryGone: () => {
              var xx;
              null === (xx = MJ) || void 0 === xx || xx.worldgenGone()
            },
            write: (Ox, rx, Kx, hx, cx) => {
              Vo(xx, (() => {
                xx.rings.worker.writeWorkerRecord(Ox, rx, Kx, 0, hx, cx) || xx.crash(VO.I, `a world-gen record of kind ${rx} did not fit the worker-in ring`)
              })), Hx()
            }
          })
        }(Ex, OH, HH), bJ = function(xx, Hx) {
          return new xh({
            module: (0, nH.v)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: xx
              }, Hx] = await Promise.all([Ox.e(50).then((() => Ox(56038))), Promise.resolve().then((() => Ox(99))).then((xx => {
                let {
                  isMobile: Hx
                } = xx;
                return Hx()
              }), (() => !1))]);
              return {
                create: xx,
                count: (0, xO.i)(Hx),
                maxKeptLightStates: Hx || (0, vH.h)() ? 1 : void 0
              }
            },
            write: (Ox, rx, Kx, hx, cx, Jx) => {
              (0, iK.i)(), Vo(xx, (() => {
                xx.rings.worker.writeWorkerRecord(Ox, rx, Kx, hx, cx, Jx) || xx.crash(VO.t, `a meshing record of kind ${rx} did not fit the worker-in ring`)
              })), Hx()
            },
            onWorkerLost: xx => {
              (0, or.reportWorkerLost)(VO.t, xx, jJ)
            },
            onLightFault: (xx, Hx) => {
              (0, or.reportLightFault)(xx, Hx, jJ)
            },
            onStartTimeout: xx => {
              (0, or.reportWorkerStartTimeout)(VO.t, xx, jJ)
            },
            onMemoryStats: (xx, Hx) => {
              var Ox;
              null === (Ox = MJ) || void 0 === Ox || Ox.noteMeshWorker(xx, Hx)
            },
            onMemoryGone: xx => {
              var Hx;
              null === (Hx = MJ) || void 0 === Hx || Hx.meshWorkerGone(xx)
            },
            fail: (Hx, Ox) => {
              const rx = () => {
                xx.crash(VO.t, void 0 === Ox ? Hx : new Error(Hx, {
                  cause: Ox
                }))
              };
              void 0 !== Ox ? yo({
                site: VO.t,
                error: Ox
              }, rx) : rx()
            }
          })
        }(Ex, OH), JD();
        const rH = (0, Nh.l)(CH.clientSideServerUrls.staticUrl, {
            onTableFailed: xx => {
              yo({
                site: or.MODEL_FEED_SITE,
                error: xx
              }, (() => {}), {
                stillWanted: HH
              })
            },
            packUrl: xx => {
              var Hx, Ox;
              return null !== (Hx = null === (Ox = ZD()) || void 0 === Ox ? void 0 : Ox.modelUrl(xx)) && void 0 !== Hx ? Hx : null
            }
          }),
          KH = function(xx, Hx, Ox) {
            const rx = Ox => {
              var rx, Kx;
              return null !== (rx = null === (Kx = Hx()) || void 0 === Kx ? void 0 : Kx.drawnUrl(Ox)) && void 0 !== rx ? rx : xx.url(Ox)
            };
            return (0, Ih.m)((0, Kh.m)(rx), Ox)
          }(rH, (() => pJ), ZD),
          hH = new Kh.f(KH, (xx => {
            console.warn(`${ec} image ${xx.key.kind}:${xx.key.index}:${xx.key.word} failed`, xx.error)
          }));
        LJ = hH, VJ = new oh(Ex, KH, ((xx, Hx) => {
          void 0 === Hx ? console.warn(`${ec} ${xx}`) : CD(xx, Hx)
        }));
        const cH = new Xh.e(rH, function(xx, Hx) {
          let rx = !1,
            Kx = null,
            hx = null;
          const cx = {
              onUnavailable: (Ox, rx) => {
                hx ??= yo({
                  site: or.MODEL_POOL_SITE,
                  error: Ox,
                  urls: rx
                }, (() => {
                  (0, or.reportModelPoolFailure)(Ox, xx)
                }), {
                  stillWanted: Hx
                })
              },
              onWorkerLost: Hx => {
                (0, or.reportWorkerLost)(or.MODEL_POOL_SITE, Hx, xx)
              },
              onModuleRetry: (Hx, Ox) => {
                (0, or.reportModelsModuleRetry)(Hx, Ox, xx)
              }
            },
            Jx = Ox.e(52).then((() => Ox(56046))).then((xx => {
              let {
                pageModelPool: Hx
              } = xx;
              if (rx) return null;
              const Ox = Hx(cx);
              return Kx = Ox.unlisten, EJ = Ox.pool, JD(), Ox.pool
            }), (xx => (rx || cx.onUnavailable(xx, void 0), null)));
          return RJ = () => {
            var xx;
            rx = !0, null === (xx = Kx) || void 0 === xx || xx(), EJ = null
          }, (xx, Hx) => Jx.then((Ox => {
            var rx;
            return null !== (rx = null === Ox || void 0 === Ox ? void 0 : Ox.build(xx, Hx)) && void 0 !== rx ? rx : (0, Ah.p)(xx, "the model workers did not load")
          })).then((xx => null !== hx && (0, Ah.i)(xx) ? hx.then((() => xx)) : xx))
        }(px, HH), (xx => {
          xx.startup ? (Mo(), yo({
            site: or.MODEL_FEED_SITE,
            error: xx.error,
            urls: "" === xx.url ? void 0 : [xx.url]
          }, (() => {
            (0, or.reportModelFailure)(xx, px)
          }))) : (0, or.reportModelFailure)(xx, px)
        }), {
          onWritten: (xx, Hx) => {
            hH.glbWritten(xx, Hx)
          },
          onTaken: (xx, Hx) => {
            hH.glbTaken(xx, Hx)
          },
          onPackFileFailed: (xx, Hx) => {
            console.warn(`${ec} the texture pack's model file ${xx} failed: the shipped one loads`, Hx)
          }
        });
        pJ = cH;
        const JH = new th.c(Ex);
        XJ = JH, JH.swap((xx => {
          const Hx = () => {
            (0, or.reportTerrainTextureFailure)(xx, px)
          };
          if (tS) return void Hx();
          const Ox = () => !tS,
            rx = null === xx.url ? void 0 : [xx.url];
          yo({
            site: VO.F,
            error: xx.error,
            urls: rx
          }, Hx, {
            stillWanted: Ox
          })
        })).then((xx => {
          null !== xx && (xx || Ex.isStopped || console.warn(`${ec} the core refused the terrain textures: terrain draws untextured`), kJ(Ex))
        }));
        const tH = new FO(Ex, ((xx, Hx) => {
          console.warn(`${ec} ${xx}`, ...void 0 === Hx ? [] : [Hx])
        }));
        tH.feed(), null !== jx && function(xx, Hx, rx, Kx, hx, cx) {
          let Jx = null,
            Sx = null,
            Dx = !1;
          const ox = {
            textures: null,
            stop: () => {
              var xx, Hx;
              Dx = !0, null === (xx = Sx) || void 0 === xx || xx(), null === (Hx = Jx) || void 0 === Hx || Hx(), jh.b.setSettled(null), null !== NJ && RS.clear(NJ)
            }
          };
          iJ = ox, Sx = kD().follow((Sx => {
            null !== Sx && Promise.all([Ox.e(236), Ox.e(55)]).then((() => Ox(56002))).then((Ox => {
              let {
                PackTextures: ix
              } = Ox;
              if (Dx || xx.isStopped) return;
              const Xx = new ix({
                feed: Sx,
                terrain: Hx,
                backend: rx,
                stopped: () => xx.isStopped,
                landed: () => {
                  kJ(xx)
                },
                packSwapped: () => {
                  (0, Ih.j)(Kx), cx.feed((() => async function(xx) {
                    const Hx = null === xx ? null : await xx.averageColours;
                    return null === Hx ? uO() : YO(Hx)
                  }(Xx.assets))), (0, ih.l)(Xx.files()), hx.refresh().then((xx => {
                    null !== xx && console.info(`${ec} texture pack models: ${xx.resent} of ${xx.delivered} files written again, ${xx.refetched} refetched`)
                  }))
                },
                settled: (xx, Hx, Ox) => {
                  var rx;
                  (jh.b.setSettled({
                    state: xx,
                    files: Hx
                  }), function(xx, Hx, Ox) {
                    const rx = null === xx.gameSource && (0, ir.f)(xx.pack);
                    if (null === Hx) return;
                    const Kx = (0, Dr.k)(Hx.error),
                      hx = rx ? "settings" : Hx.source;
                    tx.j.ao(Dr.e, {
                      failure: Kx,
                      source: hx,
                      pack: Xr(xx)
                    }), (0, or.reportTexturePackKeptOut)(hx, Kx, Hx.error, Ox)
                  }(xx, Ox, jJ), null === Ox) && function(xx) {
                    const Hx = NJ;
                    null !== Hx && RS.apply(Hx, xx).then((Hx => {
                      Hx && xx && console.info(`${ec} the texture pack's animations are in (${Object.keys(xx).length} files)`)
                    }))
                  }(null === (rx = xx.pack) || void 0 === rx ? void 0 : rx.animations)
                },
                settling: () => {
                  jh.b.setSettled(null)
                },
                warn: CD,
                maxTextureSize: () => Promise.resolve((0, qO.jb)(document.createElement("canvas")))
              });
              ox.textures = Xx, Jx = Xx.start()
            }), (xx => {
              console.warn(`${ec} the texture pack's terrain didn't load: the built atlas stays`, xx)
            }))
          }))
        }(Ex, JH, jx, hH, cH, tH);
        const SH = () => {
            Ex.setTextureLayers("")
          },
          XH = xx => {
            (gH ??= Ox.e(67).then((() => Ox(56048))).then((xx => {
              let {
                TEXTURE_NAMES: Hx
              } = xx;
              return Hx
            }), (xx => {
              throw gH = null, xx
            })), gH).then((xx => {
              Ex.setTextureLayers(xx) || Ex.isStopped || (console.warn(`${ec} the core refused the texture names: textured Boxes draw textureNotFound`), SH())
            }), (Hx => {
              if (Ex.isStopped) return;
              const [Ox, ...rx] = xx;
              void 0 === Ox ? yo({
                site: or.TEXTURE_NAMES_SITE,
                error: Hx
              }, (() => {
                console.warn(`${ec} the texture names didn't load, so textured Boxes draw textureNotFound`, Hx), SH()
              }), {
                stillWanted: HH
              }) : setTimeout((() => {
                XH(rx)
              }), Ox)
            }))
          };
        if (XH(xJ), null !== jx && !await async function(xx, Hx, Ox, rx, hx, cx) {
            var Jx;
            const tx = (0, qO.Q)(Ox);
            if (null === tx) return xx.crash(Ec, new Error(`this ${rx} build has no openRenderer`)), !1;
            let Sx;
            Zt = tx;
            try {
              var Dx, ox, ix, Xx;
              const Kx = null !== (Dx = null === (ox = tJ) || void 0 === ox ? void 0 : ox.pagePreviews()) && void 0 !== Dx ? Dx : null,
                Jx = null !== (ix = null === (Xx = tJ) || void 0 === Xx ? void 0 : Xx.previewModule(Ox)) && void 0 !== ix ? ix : null;
              if (null === Kx || null === Jx) {
                null === Kx || void 0 === Kx || Kx.endSession(!1), Sx = (0, jO.f)().sampleCount, await (0, qO.h)(Hx, tx, cx, wD, Sx, await hx);
                const xx = (0, qO.l)(Ox);
                null === xx && console.warn(`${ec} this ${rx} build has no image registry: sky and model images won't show`), (0, Jh.g)(xx)
              } else {
                (0, Yh.b)() && await (0, oH.g)();
                const Ox = (0, Yh.I)();
                if (null !== Ox) {
                  const Hx = (0, LO.k)(tx),
                    rx = `${Ox.why}${void 0===Hx?"":` (${Hx.message})`}`;
                  return xx.crash(or.RENDER_RELOAD_SITE, Ox.webgpu ? new Error(rx) : new or.GraphicsLostError(rx)), !1
                }
                Sx = await Kx.bindSession(Jx, Hx, (async xx => (0, qO.x)(tx, Ec, cx, xx, wD, await hx)))
              }
            } catch (Kx) {
              return xx.crash(Ec, Kx), !1
            }(function(xx, Hx) {
              const Ox = xx,
                {
                  requestCapture: rx,
                  takeCapture: Kx
                } = Ox;
              if ("function" !== typeof rx || "function" !== typeof Kx) return;
              const hx = {
                request() {
                  rx.call(Ox, Hx)
                },
                take() {
                  var xx;
                  return null !== (xx = Kx.call(Ox)) && void 0 !== xx ? xx : null
                }
              };
              window[eh] = hx
            })(Hx, Sx), HS = Sx, wt = !0;
            const Ix = performance.now();
            return Bt.boundAtMs = null !== (Jx = (0, Yh.J)()) && void 0 !== Jx ? Jx : Ix, Bt.indirectHangs = (0, Yh.z)(), Bt.restoresSkipped = (0, Yh.K)(), console.info(`${ec} ${rx} renderer bound at ${Math.round(Ix)} ms`), !xx.isStopped
          }(Ex, ex, lx, jx, Ax, ax)) return null;
        null !== jx && null !== zx && (KS = new yr(zx, ax !== Tx, {
          runMid: xx => MS || ct ? dO.Fb.Refused : Ex.renderMid(xx),
          midRefusal: xx => MS || ct ? xt : Ex.midRefusal(xx),
          inGame: () => dS && Wo() && ho()
        }));
        if (null !== jx) {
          var IH, jH, NH;
          (0, EH.H)(jx);
          const xx = () => !Ex.isStopped && Wo();
          Ox.e(223).then((() => Ox(35840))).then((Hx => {
            let {
              devTools: Ox
            } = Hx;
            Ex.isStopped || Ox.setHost(function(xx) {
              return {
                tools: Wh,
                async downloadScene(Hx, Ox) {
                  let {
                    width: rx,
                    height: Kx,
                    colouring: hx
                  } = Ox;
                  "screenshot" === Hx && null === hx ? await (0, ah.f)(xx, rx, Kx) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (Hx, Ox, rx) => (0, ah.d)(xx, Hx, Ox, rx),
                snapshotNextFrame: () => (0, ah.i)(xx)
              }
            }(function(xx, Hx, Ox) {
              return {
                canvas: Hx,
                maxTextureSize: Ph,
                Bo: Ox,
                resize: (xx, Hx, Ox) => {
                  (0, br.z)(dO.jb.Resize, 0, xx / Ox, Hx / Ox, (0, br.l)(Ox))
                },
                restoreSize: () => {
                  const Hx = (0, jO.q)(xx);
                  null !== Hx && (0, br.z)(dO.jb.Resize, 0, Hx.cssWidth, Hx.cssHeight, (0, br.l)(Hx.renderScale))
                },
                onFrameDrawn: xx => (zh.add(xx), () => {
                  zh.delete(xx)
                })
              }
            }(Tx, ax, xx)))
          }), (xx => {
            console.warn(`${ec} the developer tools didn't load: no captures this session`, xx)
          }));
          const Hx = "webgpu" === jx && null !== (IH = null === Xx || void 0 === Xx || null === (jH = Xx.adapter) || void 0 === jH ? void 0 : jH.vendor) && void 0 !== IH ? IH : null;
          OS = {
            backend: jx,
            canvas: ax,
            element: Tx,
            fallbackReason: null !== (NH = null === Xx || void 0 === Xx ? void 0 : Xx.reason) && void 0 !== NH ? NH : null,
            adapterVendor: Hx
          }, ro();
          try {
            (0, iK.w)(jx, ax, Hx)
          } catch (Kx) {
            (0, iK.z)(), console.error(`${ec} the quality steps didn't start`, Kx)
          }
        }
        const {
          storagePullBreaks: AH,
          splitPassBreaks: fH
        } = await Ax;
        fH && console.warn(`${ec} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const TH = (0, DH.e)(Xx, (0, KO.m)(), (0, cO.i)());
        if ((0, Rr.o)("webgpuloss")) {
          var aH, PH;
          const xx = {
            backend: jx,
            reason: null !== (aH = null === Xx || void 0 === Xx ? void 0 : Xx.reason) && void 0 !== aH ? aH : null,
            source: null !== (PH = null === Xx || void 0 === Xx ? void 0 : Xx.source) && void 0 !== PH ? PH : null,
            storagePullBreaks: AH,
            noWebGpu: TH.messageKey
          };
          (0, Uh.c)((Hx => {
            Hx.noteWasmPick(xx)
          }))
        }
        const zH = "webgpu" === jx;
        if (BJ = (0, DH.g)(zH ? Ex : null, zH && null !== (Jx = null === (Sx = tJ) || void 0 === Sx ? void 0 : Sx.pagePreviews().eI) && void 0 !== Jx ? Jx : null, TH, CD), MS) return null;
        if (Cx.reserveAtJoin((0, Oh.k)(null !== qx && void 0 !== qx ? qx : cr.k)), Ex.isStopped) return null;
        const FH = xx => {
          var Hx, Ox;
          if (Ot = performance.now(), null === (Hx = KS) || void 0 === Hx || Hx.animationFrame(xx), rt = !1, null !== rS) try {
            rS.animationFrame(xx)
          } catch (Kx) {
            co(Kx)
          }
          if (function(xx, Hx) {
              return Hx && !MS && !ct && Yo() && Wo() && xx.framePaces(performance.now())
            }(Ex, dS)) {
            var rx;
            if (jS.animationFrame(Ot, "paced", dS), Ex.writePendingInput(), (0, Lx.e)(xx, Io), Ko(!1, xx), null !== rS) try {
              rS.framePaced()
            } catch (Kx) {
              co(Kx)
            }
            return null === (rx = KS) || void 0 === rx || rx.afterAnimationFrame(xx, "paced", Ot), void requestAnimationFrame(FH)
          }
          Xo(Ex, dS, "budget") && (jS.animationFrame(Ot, Ex.lastFrameKind, dS), (0, tO.i)(Ex.lastFrameKind) && Wo() && (0, Lx.e)(xx, Io), Ko(dS && aS, xx), PS.frame(Ex.lastFrameKind, dS && Wo(), xx), YS.frame(Ex.lastFrameKind, dS && Wo()), (0, tO.c)(Ex.lastFrameKind) && KO.L.drew(), no(Ex), Cx.afterFrame(), null === (Ox = KS) || void 0 === Ox || Ox.afterAnimationFrame(xx, Ex.lastFrameKind, Ot), requestAnimationFrame(FH))
        };
        requestAnimationFrame(FH), Ex.warmBeforeJoin(UK(null), VO.p.Home);
        return function(xx) {
          if (xx.has("inputLog") && (0, PK.k)((xx => {
              let {
                action: Hx,
                down: Ox,
                press: rx
              } = xx;
              console.info(`${WK} input ${Hx} ${Ox?"down":"up"} press ${rx} at ${performance.now().toFixed(1)}`)
            })), xx.has("inputDump")) {
            const xx = [];
            FK = xx, Object.assign(window, {
              bloxdInputDump: () => xx.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), nJ = function(xx) {
          let Hx = null;
          const Ox = () => {
              null !== Hx && (clearInterval(Hx), Hx = null)
            },
            rx = () => {
              document.hidden ? Hx ??= setInterval((() => {
                Co(xx) || Ox()
              }), vc) : Ox()
            };
          return document.addEventListener("visibilitychange", rx), rx(), () => {
            Ox(), document.removeEventListener("visibilitychange", rx)
          }
        }(Ex), Ex
      }(Hx).then((xx => {
        var Hx;
        (rx(jJ), aJ(null !== xx), null !== xx && (zx = performance.now()), fJ(xx), null === xx) ? null === (Hx = tJ) || void 0 === Hx || Hx.pagePreviews().endSession(null === (0, nH.p)()): CJ("booted")
      }), (xx => {
        rx(jJ), aJ(!1), fJ(null), Qo({
          site: Rc,
          error: xx,
          header: null
        }, jJ)
      }))
    }

    function ES() {
      const xx = NJ;
      null !== xx && mS().then((Hx => {
        let {
          pageBuiltInAnimationPack: Ox
        } = Hx;
        Ox().provide(xx)
      }), (xx => {
        console.warn(`${ec} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, xx)
      }))
    }
    const RS = new class {
      constructor(xx) {
        this.deps = xx, this.latest = 0, this.UJ = null
      }
      apply(xx, Hx) {
        return this.load(xx, Hx, 0)
      }
      async load(xx, Hx, Ox) {
        var rx;
        const Kx = ++this.latest,
          hx = this.deps.compiler;
        if (void 0 === Hx || null === Hx || "object" !== typeof Hx || 0 === Object.keys(Hx).length || null === hx) return this.drop(xx), !1;
        if ((null === (rx = this.UJ) || void 0 === rx ? void 0 : rx.module) === xx && (0, eO.Yd)(this.UJ.files, Hx)) return !1;
        try {
          const [Ox, rx] = await Promise.all([hx(), this.deps.builtIns()]);
          if (Kx !== this.latest) return !1;
          const cx = await Ox(Hx, UO, {
            builtIns: rx
          });
          if (Kx !== this.latest) return !1;
          const Jx = this.call(xx, cx);
          if (void 0 === Jx) throw new RO("the compiled animations didn't read against the built-in pack");
          return this.UJ = {
              module: xx,
              files: Hx
            },
            function(xx) {
              for (let Hx = 0; Hx + 2 < xx.length; Hx += 3) {
                ("error" === xx[Hx] ? console.error : console.warn)(`Animation for the texture pack: ${xx[Hx+1]}: ${xx[Hx+2]}`)
              }
            }(Jx), !0
        } catch (Jx) {
          var cx;
          if (Kx !== this.latest) return !1;
          this.drop(xx), 0 === Ox && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Jx);
          const rx = (null !== (cx = this.deps.retryAfterMs) && void 0 !== cx ? cx : EO)[Ox];
          return void 0 === rx || Jx instanceof RO || (0, pO.e)(xx) || setTimeout((() => {
            Kx === this.latest && this.load(xx, Hx, Ox + 1)
          }), rx), !1
        }
      }
      call(xx, Hx) {
        try {
          return xx.yKx(Hx)
        } catch (Ox) {
          throw (0, pO.g)(xx, Ox), Ox
        }
      }
      clear(xx) {
        this.latest++, this.drop(xx)
      }
      drop(xx) {
        const Hx = this.UJ;
        if (this.UJ = null, (null === Hx || void 0 === Hx ? void 0 : Hx.module) === xx && !(0, pO.e)(xx)) try {
          this.call(xx, null)
        } catch {}
      }
    }({
      compiler: mO.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: xx
        } = await mS();
        return xx().whenSet()
      },
      warn: CD
    });
    async function US(xx, Hx) {
      let rx = !1;
      await qS({
        matchmake: async () => {
          const {
            guestJoinTarget: Kx,
            guestJoinWithPack: hx
          } = await Ox.e(128).then((() => Ox(55984)));
          return rx ? Kx(xx, Hx, vD()) : (rx = !0, hx(xx, Hx, (Hx => xo(xx, Hx)), vD))
        },
        onFailure: xx => {
          (0, or.showJoinFailure)(xx, jJ)
        },
        rejoin: DD,
        invalidateTrafficCode: oD
      })
    }
    async function qS(xx) {
      let {
        matchmake: Hx,
        onFailure: Ox,
        rejoin: Kx,
        invalidateTrafficCode: hx,
        pageReady: cx,
        signal: Jx
      } = xx;
      const tx = () => !0 === (null === Jx || void 0 === Jx ? void 0 : Jx.aborted);
      let Sx;
      const Dx = jh.b.rejoinHold();
      Tt = null, (0, ar.e)();
      const ox = (0, Ar.Y)("wasm", Uo);
      let ix = !1,
        Xx = performance.now();
      try {
        if (!await PJ) return {
          kind: "stopped"
        };
        if (tx()) return {
          kind: "rH"
        };
        sS().catch((() => {}));
        let xx = await Hx();
        var jx, Nx;
        if (Xx = performance.now(), !tx()) Ro(null !== (jx = null === (Nx = xx.target.session) || void 0 === Nx ? void 0 : Nx.gameNameWithVariation) && void 0 !== jx ? jx : null);
        const Ox = () => performance.now() - xx.matchedAt <= xx.freshMs,
          rx = VS(xx.target).catch((() => {}));
        Ox() && !tx() && (Sx = new kK(xx.target, {
          signal: Jx
        }));
        const hx = performance.now();
        let Dx = () => {};
        tx() || (Dx = function(xx, Hx) {
          mx(), xx || ux || null !== Fx && "ok" !== Fx || (ux = !0, (0, Ix.B)("wasm_boot_wait", performance.now(), `${Yx}:${Hx()}:${(0,Ax.m)()}`)), dx++;
          let Ox = !1;
          return () => {
            Ox || (Ox = !0, dx--)
          }
        }(AJ, lH.h), null === Jx || void 0 === Jx || Jx.addEventListener("abort", Dx, {
          once: !0
        }));
        const ox = await TJ;
        if (Dx(), null === Jx || void 0 === Jx || Jx.removeEventListener("abort", Dx), null === ox) return {
          kind: "stopped"
        };
        var Gx;
        if (function(xx) {
            var Hx, Ox;
            if (fx.b.markGameEngineConstructed(), Wx) return;
            Wx = !0;
            const rx = Math.max(xx, null !== (Hx = ax) && void 0 !== Hx ? Hx : xx);
            (0, Tx.h)("ready", Math.max(0, (null !== (Ox = Px) && void 0 !== Ox ? Ox : rx) - rx) / 1e3)
          }(hx), tx() || (null !== Px && null !== zx ? (0, Ix.B)("wasm_core_ready", zx) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), xx.target.session && GJ(xx.target.session.gameNameWithVariation)), await rx, !Ox() && !tx()) null === (Gx = Sx) || void 0 === Gx || Gx.rematched(), xx = await Hx(), Xx = performance.now();
        if (tx()) return {
          kind: "rH"
        };
        const bx = await async function(xx) {
          var Hx, Ox, rx;
          let {
            signal: Kx,
            rejoin: hx = null,
            early: cx,
            pageReady: Jx
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Kx && void 0 !== Kx && Kx.aborted) throw new DOMException("the join was left", "AbortError");
          const tx = (Sx = nt, Dx = performance.now(), null !== Sx && Dx - Sx < QK);
          var Sx, Dx;
          nt = null;
          const ox = new AbortController,
            ix = null !== (Hx = null === (Ox = xx.session) || void 0 === Ox ? void 0 : Ox.gameNameWithVariation) && void 0 !== Hx ? Hx : null;
          Ro(ix), gS({
            controller: ox,
            game: ix
          }), lt = null, null === (rx = Et) || void 0 === rx || rx.abort(), Et = null, Ut = !1, qt = null, Lt.clear();
          const Xx = () => {
            (0, kH.h)(ox, (0, kH.g)(Kx))
          };
          null === Kx || void 0 === Kx || Kx.addEventListener("abort", Xx, {
            once: !0
          });
          try {
            var jx, Nx, Ax, fx, Tx;
            const Hx = await TJ;
            if (null === Hx || Hx.isStopped || MS) throw new Error("no core is running to join a game with");
            if (Hx.warmBeforeJoin(UK(null !== (jx = null === (Nx = xx.session) || void 0 === Nx ? void 0 : Nx.gameNameWithVariation) && void 0 !== jx ? jx : null), VO.p.Play), xx.session && null !== BJ) {
              const Hx = await BS(BJ.join(xx.session.gameNameWithVariation), ox.signal);
              if ((0, Rr.o)("webgpuloss")) {
                const Ox = xx.session.gameNameWithVariation,
                  rx = BJ.couldntRunInJoinedGame();
                (0, Uh.c)((xx => xx.noteWasmJoin(Ox, Hx, rx)))
              }
              if (null !== Hx) throw new DH.c(Hx)
            }
            const [, , , {
              joinRoom: Ox
            }] = await BS(Promise.all([(0, Vx.k)(Hx), VS(xx), null === Jx || void 0 === Jx ? void 0 : Jx(), sS()]), ox.signal), rx = xx.session, Kx = rx ? {
              ...ID,
              attachSocket: Hx => {
                const Ox = PD(Hx, xx.endpoint);
                var Kx;
                null !== Ox && (Wt = {
                  conn: Ox,
                  info: rx
                }, null === (Kx = Yt) || void 0 === Kx || Kx(rx.playerDbId));
                return Ox
              }
            } : ID, Sx = await Ox(Kx, xx, {
              signal: ox.signal,
              early: cx
            }).catch((xx => {
              throw function(xx) {
                if (!(xx instanceof HH.d)) return xx;
                if ("roomError" === xx.stage && null !== qt) return LS(new HH.d(xx.message, xx.stage, xx.code, qt), xx);
                const Hx = "closed" === xx.stage && null !== et ? Lt.get(et.conn) : void 0;
                return void 0 === Hx ? xx : LS(new HH.d(xx.message, xx.stage, Hx.code, null, xx.socketOpened), xx)
              }(xx)
            }));
            if (ft !== ox) throw Sx.leave(), new DOMException("the join was left", "AbortError");
            HD(Sx), null === (Ax = bJ) || void 0 === Ax || Ax.newGame();
            const Dx = function(xx, Hx) {
              var Ox, rx;
              const {
                session: Kx
              } = xx, hx = void 0 === Kx ? xx.joinOptions.lobbyName : Kx.lobbyName;
              return {
                endpoint: xx.endpoint,
                game: null !== (Ox = null === Kx || void 0 === Kx ? void 0 : Kx.gameNameWithVariation) && void 0 !== Ox ? Ox : xx.roomName,
                lobby: String(null !== hx && void 0 !== hx ? hx : null),
                sessionId: Hx,
                postCookies: null !== (rx = xx.postCookies) && void 0 !== rx ? rx : null
              }
            }(xx, Sx.seat.sessionId);
            At.set(Sx, Dx), ZK(Dx);
            const ix = performance.now(),
              Xx = {
                conn: Sx.conn,
                rejoin: hx,
                game: null !== (fx = null === (Tx = xx.session) || void 0 === Tx ? void 0 : Tx.gameNameWithVariation) && void 0 !== fx ? fx : "",
                joinedAt: ix,
                rejoinedAt: tx ? ix : null,
                overflow: null
              };
            Ft = Xx,
              function(xx, Hx) {
                bD();
                const Ox = {
                  endpoint: Hx,
                  roomId: xx.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new rr({
                    reconnect: (xx, Hx, rx) => async function(xx, Hx, Ox, rx) {
                      const {
                        roomId: Kx,
                        roomToken: hx
                      } = QD(xx, Hx), cx = DJ;
                      if (null === cx || cx.isStopped || MS) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Jx
                      } = await BS(sS(), Ox), tx = {
                        ...ID,
                        attachSocket: Hx => ut !== xx || 0 === xx.heldConn ? (Hx.close(), null) : PD(Hx, xx.endpoint, !0)
                      };
                      return Jx(tx, xx.endpoint, Kx, hx, {
                        signal: Ox,
                        onAttached: rx
                      })
                    }(Ox, xx, Hx, rx),
                    releaseSeat: xx => {
                      !async function(xx, Hx) {
                        const {
                          roomId: Ox,
                          roomToken: rx
                        } = QD(xx, Hx);
                        try {
                          const {
                            leaveHeldSeat: Hx
                          } = await sS();
                          await Hx(xx.endpoint, Ox, rx)
                        } catch (Kx) {
                          console.warn(`${ec} the held seat of a game left while it reconnected couldn't be released`, Kx)
                        }
                      }(Ox, xx)
                    },
                    isLive: () => ut === Ox && null !== Ft && !MS,
                    bR: xx => {
                      st = xx, GD()
                    },
                    onReconnected: xx => {
                      ! function(xx) {
                        const Hx = Nt;
                        if (null !== Hx && Hx !== xx) {
                          const Ox = At.get(Hx);
                          void 0 !== Ox && At.set(xx, Ox), AS === Hx && (AS = xx), Hx.detach()
                        }
                        HD(xx)
                      }(xx)
                    },
                    onGaveUp: (xx, Hx) => {
                      ! function(xx, Hx, Ox) {
                        var rx, Kx;
                        console.warn(`${ec} gave up reconnecting (${Ox.reason}, ${Ox.attempts} attempts)`, Ox.lastError), (0, or.reportReconnectGaveUp)(Ox, jJ);
                        const hx = null !== (rx = null === (Kx = Ft) || void 0 === Kx ? void 0 : Kx.rejoin) && void 0 !== rx ? rx : null;
                        MD(xx, "gaveUp"), rD();
                        const cx = {
                          code: xx.dropCode,
                          name: null,
                          reason: gc,
                          canReconnect: !Hx,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        XD(cx, Hx ? null : hx, !1, {
                          reasonKey: Cc,
                          canPlayAgain: Hx
                        })
                      }(Ox, xx, Hx)
                    }
                  })
                };
                ut = Ox, null !== dt && dt.conn === xx.conn && Ox.resume.onInitialInfo(dt)
              }(Sx, xx.endpoint), performance.mark(sh.i), (0, Ix.B)("wasm_joined", ix), Hx.warmBeforeJoin(new Uint32Array, VO.p.Joined), setTimeout((() => {
                Nt === Sx && (0, Ix.p)()
              }), 0), ES(), console.info(`${ec} joined ${xx.roomName} as ${Sx.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const ax = lt;
            lt = null, null !== ax && cD(Xx, ax.mask, ax.frames);
            const Px = Lt.get(Sx.conn);
            return Lt.clear(), void 0 !== Px && (HD(null), iD(Sx.conn, Px.code, Px.reason)), Sx
          } finally {
            var ax;
            null === Kx || void 0 === Kx || Kx.removeEventListener("abort", Xx), ft === ox && xD(Nt, null), (null === (ax = et) || void 0 === ax ? void 0 : ax.join) === ox && (et = null)
          }
        }(xx.target, {
          signal: Jx,
          rejoin: Kx(xx.target),
          early: Sx,
          pageReady: cx
        });
        return ix = !0, {
          kind: "joined",
          game: bx
        }
      } catch (Mx) {
        if (Mx instanceof DOMException && "AbortError" === Mx.name || tx()) return {
          kind: "rH"
        };
        if (MS) return {
          kind: "stopped"
        };
        if (Ut && (Ut = !1, await hx().catch((xx => {
            console.warn(`${ec} the cached traffic code could not be dropped`, xx)
          }))), null === await TJ) return {
          kind: "stopped"
        };
        if (Mx instanceof DH.c) return Ox(Mx, performance.now() - Xx), {
          kind: "failed",
          error: Mx,
          reloading: !1
        };
        const xx = Mx instanceof HH.d && Mx.code === rx.e.wasmClientNotAllowed.code,
          Hx = Mx instanceof HH.d && Mx.code === rx.e.outdatedVersion.code,
          Kx = () => null === Nt,
          cx = await yo({
            site: or.JOIN_SITE,
            error: Mx,
            outdated: Hx
          }, (() => {
            xx && (0, qH.F)(), Ox(Mx, performance.now() - Xx)
          }), {
            stillWanted: Kx
          });
        return {
          kind: "failed",
          error: Mx,
          reloading: cx
        }
      } finally {
        var bx;
        ix || ox.end(), jh.b.releaseHold(Dx);
        const xx = null === (bx = Sx) || void 0 === bx ? void 0 : bx.release();
        xx && (0, or.reportUnusedSeat)(xx, jJ)
      }
    }

    function LS(xx, Hx) {
      return xx.stack = Hx.stack, xx
    }

    function VS(xx) {
      return xx.session ? dJ.forJoin(xx.session.gameNameWithVariation) : Promise.resolve()
    }

    function wS(xx, Hx) {
      dJ.ahead(xx, Hx)
    }

    function BS(xx, Hx) {
      return (0, kH.p)(Hx), new Promise(((Ox, rx) => {
        const Kx = () => {
          rx((0, kH.g)(Hx))
        };
        Hx.addEventListener("abort", Kx, {
          once: !0
        }), xx.then((xx => {
          Hx.removeEventListener("abort", Kx), Ox(xx)
        }), (xx => {
          Hx.removeEventListener("abort", Kx), rx(xx)
        }))
      }))
    }

    function ZS() {
      gS(null)
    }

    function gS(xx) {
      var Hx, Ox, rx;
      (Ao(null === xx ? "left" : "replaced"), function() {
        const xx = ut;
        null !== xx && MD(xx, "left")
      }(), null === WJ || WJ.left) || (WJ.left = !0, null === (rx = (0, Vx.g)()) || void 0 === rx || rx.socketLeft(), (0, ix.p)({
        websocketUrl: null
      }));
      ft && (0, kH.h)(ft, new DOMException("the join was left", "AbortError")), rD(null !== xx), null === (Hx = BJ) || void 0 === Hx || Hx.leave();
      const Kx = Nt;
      null !== xx && jh.b.setGame(xx.game), xD(null, null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.controller) && void 0 !== Ox ? Ox : null), null === Kx || void 0 === Kx || Kx.leave(), null === xx && (yS = !0, vS()), OD(0), (0, BH.e)()
    }

    function CS() {
      return null !== DJ && 0 !== (DJ.headerWord(GO.F.LoadSteps) & GO.N.PlayerBound) && Yo() && !PS.isShown()
    }

    function kS() {
      return performance.now() - pt >= CO.h
    }
    let yS = !1;

    function vS() {
      const xx = DJ;
      !yS || ct || dS || (yS = !1, MS || null === xx || xx.isStopped || xx.releaseLeftGame())
    }

    function xD(xx, Hx) {
      null !== Hx && Hx !== ft && (zS = document.hidden), null === xx ? WS.end() : null === Nt && WS.join(CS), Nt = xx, ft = Hx, fS.joined(xx), null === Nt && null === ft || (yS = !1), null === Nt && null === ft && jh.b.setGame(void 0)
    }

    function HD(xx) {
      xD(xx, ft)
    }

    function OD(xx) {
      const Hx = DJ;
      return null !== OJ && !MS && null !== Hx && !Hx.isStopped && (!!OJ(HH.j, 0, (0, HH.w)(xx)) && (St = !0, 0 === xx || ct || Xo(Hx, !1, "all"), !0))
    }

    function rD() {
      var xx, Hx;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Ar.f)();
      const Ox = null !== (xx = null === (Hx = Ft) || void 0 === Hx ? void 0 : Hx.overflow) && void 0 !== xx ? xx : null;
      Ft = null, null !== Ox && (0, or.reportEventOverflow)(Ox, jJ)
    }

    function KD() {
      null !== Nt || null !== ft ? ZS() : zD()
    }

    function hD(xx, Hx) {
      console.warn(`${ec} the event buffer refused records in ${Hx} frames (categories ${xx})`), MS || (null !== Ft ? cD(Ft, xx, Hx) : null !== ft && function(xx, Hx, Ox) {
        var rx;
        const Kx = function(xx, Hx) {
          return null === xx ? "drop" : xx.activated ? "keep" : 0 !== (Hx & GO.t.NetSession) ? "fail" : "drop"
        }((null === (rx = et) || void 0 === rx ? void 0 : rx.join) === xx ? et : null, Hx);
        "keep" === Kx ? lt = {
          mask: Hx,
          frames: Ox
        } : "fail" === Kx && (0, kH.h)(xx, new Error("the join's net session was lost to an event overflow"))
      }(ft, xx, Hx))
    }

    function cD(xx, Hx, Ox) {
      const rx = xx.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      rx.frames += Ox, rx.acks++, rx.mask |= Hx;
      const Kx = function(xx, Hx, Ox) {
        if (0 === (xx & GO.t.NetSession)) return "none";
        const rx = null !== Hx.rejoinedAt && Ox - Hx.rejoinedAt < mK;
        return null === Hx.rejoin || rx ? "fail" : "rejoin"
      }(Hx, xx, performance.now());
      "none" !== Kx && queueMicrotask((() => {
        if (Ft !== xx) return;
        const Hx = "rejoin" === Kx && kS();
        rx.outcome = Hx ? "rejoined" : "failed", XD(function(xx, Hx) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: xx,
            automaticallyReconnect: Hx,
            requiresRefresh: !1
          }
        }(null !== xx.rejoin, Hx), xx.rejoin, Hx), ZS(), Hx && (nt = performance.now())
      }))
    }

    function JD() {
      uS && function(xx, Hx) {
        let {
          mesh: Ox,
          worldgen: rx,
          modelPool: Kx
        } = xx;
        "landingPage" === Hx ? (null === Ox || void 0 === Ox || Ox.stopWorkers(), null === rx || void 0 === rx || rx.stopWorker(), null === Kx || void 0 === Kx || Kx.stopWorkers()) : ((0, iH.f)(Hx) || "inGame" === Hx) && (null === Ox || void 0 === Ox || Ox.restartWorkers(), null === Kx || void 0 === Kx || Kx.startWorkers())
      }({
        mesh: bJ,
        worldgen: FJ,
        modelPool: EJ
      }, iH.b.get("gameState"))
    }

    function tD(xx) {
      dS = xx, GS && SD(GS, xx), vS()
    }

    function SD(xx, Hx) {
      xx.style.visibility = Hx ? "visible" : "hidden"
    }

    function DD(xx) {
      var Hx;
      const Ox = xx.roomName,
        rx = null !== (Hx = xx.joinOptions.lobbyName) && void 0 !== Hx ? Hx : null;
      return () => {
        US(Ox, rx)
      }
    }

    function oD() {
      return Ox.e(128).then((() => Ox(55984))).then((xx => {
        let {
          invalidateGuestTrafficCode: Hx
        } = xx;
        return Hx()
      })).catch((xx => {
        console.warn(`${ec} the cached traffic code could not be dropped`, xx)
      }))
    }

    function iD(xx, Hx, Ox) {
      var Kx, hx, cx;
      let Jx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (MS) return;
      if ((null === (Kx = Ft) || void 0 === Kx ? void 0 : Kx.conn) !== xx) return void(null !== ft && Lt.set(xx, {
        code: Hx,
        reason: Ox
      }));
      Ao("lost");
      const tx = (null === (hx = AS) || void 0 === hx ? void 0 : hx.conn) !== xx,
        {
          rejoin: Sx,
          game: Dx,
          joinedAt: ox
        } = Ft;
      rD(), bD();
      const ix = (0, xH.e)(Hx, (0, qK.d)(xx));
      if (console.info(`${ec} the game's connection closed with code ${Hx} (${null!==(cx=ix.name)&&void 0!==cx?cx:"unrecognised"})`), Hx === rx.e.gameOrPluginKick.code || Jx || (0, or.reportDisconnect)(ix, jJ, {
          closeReason: Ox,
          sinceJoinedMs: performance.now() - ox,
          game: Dx
        }), ix.requiresRefresh) {
        const xx = "outdatedVersion" === ix.name,
          Ox = new Error(`the game's connection closed with code ${Hx}`),
          rx = () => null === Ft && null === ft;
        return void yo({
          site: or.JOIN_SITE,
          error: Ox,
          outdated: xx
        }, (() => {
          rx() && XD(ix, null, !1)
        }), {
          stillWanted: rx
        })
      }
      const Xx = ix.canReconnect ? Sx : null,
        Ix = null !== Xx && (ix.automaticallyReconnect || tx && zS && "inactivity" === ix.name) && kS();
      XD(ix, Xx, Ix)
    }

    function XD(xx, Hx, Ox) {
      var rx;
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (bS) return;
      jh.b.unwantedLeave(Ox && null !== Hx && 0 === Rt.size), null === (rx = Et) || void 0 === rx || rx.abort();
      const hx = new AbortController;
      Et = hx;
      const cx = null === Hx ? null : () => {
        hx.signal.aborted || (hx.abort(), Hx())
      };
      if (Ox && null !== cx) {
        pt = performance.now();
        const xx = new XO.d(CO.d, (() => {
          pt = performance.now(), cx()
        }));
        hx.signal.addEventListener("abort", (() => {
          xx.stop()
        }))
      }
      const Jx = {
        code: xx.code,
        name: xx.name,
        reason: xx.reason,
        reasonKey: Kx.reasonKey,
        reconnect: cx,
        reconnecting: Ox,
        requiresRefresh: xx.requiresRefresh,
        canPlayAgain: Kx.canPlayAgain
      };
      if (Rt.size > 0)
        for (const Sx of [...Rt]) try {
          Sx(Jx)
        } catch (tx) {
          console.error(`${ec} an unwanted-leave listener threw`, tx)
        } else GH((0, YH.h)(xx, null !== cx, Ox), hx.signal).then((Hx => {
          Hx && (null !== cx ? cx() : xx.requiresRefresh && (0, oH.e)())
        }))
    }
    const ID = {
      attachSocket: xx => PD(xx),
      onConnection: xx => (Vt.add(xx), () => {
        Vt.delete(xx)
      }),
      sendRaw: (xx, Hx) => {
        const Ox = WJ;
        return null !== Ox && Ox.conn === xx && Go(Ox, Hx)
      },
      leaveRoom: OD,
      closeSocket: xx => {
        var Hx;
        (null === (Hx = WJ) || void 0 === Hx ? void 0 : Hx.conn) === xx && zD()
      },
      flushNet: WD
    };

    function jD(xx) {
      var Hx;
      let {
        aux: Ox,
        payload: rx
      } = xx;
      null === (Hx = DJ) || void 0 === Hx || Hx.queueOptions(Ox, rx)
    }

    function ND(xx, Hx) {
      jD(function(xx, Hx) {
        return Qh = xx ? {
          preventMovement: Hx
        } : null, xx ? mh(Hx) : {
          aux: dO.Wb.AdEnd,
          payload: Mh
        }
      }(xx, Hx))
    }

    function AD(xx) {
      var Hx;
      Xt = xx, null === (Hx = DJ) || void 0 === Hx || Hx.setUiPrefs(xx)
    }

    function fD(xx, Hx) {
      IJ.setMaster(xx, Hx)
    }

    function TD(xx) {
      var Hx;
      It = xx, null === (Hx = DJ) || void 0 === Hx || Hx.setEnvPrefs(xx)
    }

    function aD(xx) {
      var Hx;
      jt = xx, null === (Hx = DJ) || void 0 === Hx || Hx.setLookPrefs(xx)
    }

    function PD(xx) {
      var Hx;
      let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(xx.url).origin,
        rx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (xx.readyState === WebSocket.CLOSING || xx.readyState === WebSocket.CLOSED) return console.warn(`${ec} a closing or closed socket can't be attached`), null;
      const Kx = DJ;
      if (!Kx || Kx.isStopped) return console.warn(`${ec} no core is running to attach a socket to`), xx.close(), null;
      if (null === (0, Vx.g)()) return console.warn(`${ec} the game has not started to attach a socket to`), xx.close(), null;
      if (yJ > dO.q) return console.warn(`${ec} this core has attached all the sockets it can; reload to play on`), xx.close(), null;
      if (St && !ct && (Xo(Kx, !1, "all"), Kx.isStopped || MS)) return xx.close(), null;
      zD();
      const hx = yJ++;
      if (!lD(Kx, "open", hx, rx ? dO.Sb.Resume : 0)) return xx.close(), null;
      rx || wH.b.reset(), et = null === ft ? null : {
        join: ft,
        conn: hx,
        activated: !1
      }, xx.binaryType = "arraybuffer";
      const cx = new Kr.e((() => {
          ! function(xx, Hx) {
            if (WJ !== Hx || xx.isStopped || null === uD(Hx, Bc)) return;
            Hx.detach(), WJ = null, FD(xx, Hx, Bc, "", !0), Hx.ws.close()
          }(Kx, Jx)
        })),
        Jx = {
          ws: xx,
          conn: hx,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: rx,
          token: null,
          detach: () => {
            cx.dispose(), xx.removeEventListener("message", tx), xx.removeEventListener("open", Sx), xx.removeEventListener("close", Dx)
          }
        },
        tx = xx => {
          if (xx.data instanceof ArrayBuffer) {
            var Hx;
            const Ox = new Uint8Array(xx.data);
            cx.heard(), Jx.token = null !== (Hx = (0, hr.b)(Ox)) && void 0 !== Hx ? Hx : Jx.token,
              function(xx, Hx, Ox) {
                Vo(xx, (() => {
                  xx.rings.net.writeFrame(Hx, Ox) || xx.crash(VO.v, `a socket frame of ${Ox.byteLength} bytes did not fit the net-in ring`)
                }));
                const rx = xx.rings.net.cursor >= wc;
                !go() && (rx || xx.netWrittenSinceFrame >= Vc) && Xo(xx, !1, document.hidden ? "all" : "budget");
                ko(xx)
              }(Kx, hx, Ox)
          }
        },
        Sx = () => {
          rx || (0, Ix.B)("wasm_socket_open", performance.now());
          for (const Hx of Jx.pending.splice(0)) xx.send(Hx);
          Jx.pendingBytes = 0
        },
        Dx = xx => {
          if (WJ === Jx && Kx.rings.net.cursor > 0 && Xo(Kx, !1, "all"), WJ === Jx) {
            if (Jx.detach(), WJ = null, FD(Kx, Jx, xx.code, xx.reason) || YD(Kx, Jx)) return;
            lD(Kx, "close", hx), dD(hx, Jx.left), iD(hx, xx.code, xx.reason)
          }
        };
      return xx.addEventListener("message", tx), xx.addEventListener("open", Sx), xx.addEventListener("close", Dx), WJ = Jx, null === (Hx = (0, Vx.g)()) || void 0 === Hx || Hx.socketAttached(hx), (0, ix.p)({
        websocketUrl: Ox
      }), hx
    }

    function zD() {
      const xx = WJ;
      if (!xx) return;
      const Hx = DJ,
        Ox = xx.resume;
      Ox && (WD(), WJ !== xx) || (WJ = null, xx.detach(), xx.ws.close(), null !== Hx && (YD(Hx, xx) || Ox && FD(Hx, xx, Zc)) || (null !== Hx && lD(Hx, "close", xx.conn), dD(xx.conn, xx.left)))
    }

    function WD() {
      const xx = DJ;
      null !== xx && !xx.isStopped && !MS && !ct && xx.rings.net.cursor > 0 && Xo(xx, !1, "all")
    }

    function YD(xx, Hx) {
      var Ox;
      if (!Hx.resume) return !1;
      const rx = ut;
      return null !== rx && null !== Hx.token && "" !== Hx.token && (rx.pendingHold = {
        conn: Hx.conn,
        token: `${rx.roomId}:${Hx.token}`
      }), lD(xx, "close", Hx.conn), null === (Ox = (0, Vx.g)()) || void 0 === Ox || Ox.socketDetached(Hx.conn), !0
    }

    function FD(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const hx = uD(Hx, Ox);
      if (null === hx) return !1;
      const {
        UJ: cx,
        token: Jx,
        game: tx,
        joinedAt: Sx
      } = hx;
      if (!lD(xx, "close", Hx.conn, dO.w.Held)) return !0;
      console.warn(`${ec} the game's connection ${Kx?"went silent":`dropped with code ${Ox}`}, holding it`);
      const Dx = {
        closeReason: rx,
        sinceJoinedMs: performance.now() - Sx,
        game: tx
      };
      return (0, or.reportDisconnect)((0, xH.e)(Ox), jJ, Dx, Kx ? "silent" : void 0), cx.heldConn = Hx.conn, cx.dropCode = Ox, cx.pendingHold = {
        conn: Hx.conn,
        token: `${cx.roomId}:${Jx}`
      }, ct || Xo(xx, !1, "all"), !0
    }

    function uD(xx, Hx) {
      const Ox = ut,
        Kx = Ft,
        hx = xx.token;
      return null === Ox || null === Kx || MS || xx.left || Kx.conn !== xx.conn || null === hx || "" === hx ? null : (0, rx.k)(Hx) && Ox.resume.canHoldSeat() ? {
        UJ: Ox,
        token: hx,
        game: Kx.game,
        joinedAt: Kx.joinedAt
      } : null
    }

    function dD(xx, Hx) {
      var Ox;
      null === (Ox = (0, Vx.g)()) || void 0 === Ox || Ox.closeGame(xx), (0, bh.d)().close(xx), Hx || (0, ix.p)({
        websocketUrl: null
      })
    }

    function GD() {
      const xx = st;
      if (null === xx) return;
      const Hx = (0, Vx.g)();
      MS || null === Hx || Hx.bR(xx) ? st = null : performance.now() - Dt.pause >= yc && (Dt.pause = performance.now(), console.warn(`${ec} the cmd ring had no room for SetPaused(${xx}): written before the next frame`))
    }

    function bD() {
      const xx = ut;
      ut = null, null === xx || void 0 === xx || xx.resume.dispose()
    }

    function MD(xx, Hx) {
      var Ox, rx;
      const {
        heldConn: Kx
      } = xx, hx = xx.resume.resumingConn;
      xx.heldConn = 0, xx.pendingHold = null, ut === xx && (ut = null), "left" === Hx ? xx.resume.leave() : xx.resume.dispose(), 0 === mt || (null === (Ox = WJ) || void 0 === Ox ? void 0 : Ox.conn) !== mt || "left" === Hx && (null === (rx = Nt) || void 0 === rx ? void 0 : rx.conn) === mt || nD(mt), "gaveUp" === Hx && 0 !== hx && nD(hx), 0 !== Kx && "refused" !== Hx && (console.info(`${ec} the game held through its drop ${"left"===Hx?"was left":"is given up"}`), null === DJ || DJ.isStopped || lD(DJ, "close", Kx), dD(Kx, !1))
    }

    function QD(xx, Hx) {
      const Ox = Hx.indexOf(":");
      return {
        roomId: Ox < 0 ? xx.roomId : Hx.slice(0, Ox),
        roomToken: Hx.slice(Ox + 1)
      }
    }

    function mD(xx) {
      (0, wO.logClientMeasurement)("join_preload", xx, {
        client: "wasm"
      })
    }

    function sD(xx) {
      var Hx;
      dt = xx;
      const Ox = xx.replayOffer && Qt !== xx.conn;
      Mt = Ox ? xx.conn : 0, Gt = Ox || bt.has(xx.conn) ? 0 : xx.conn, sx.admitted(), xx.conn === mt && (mt = 0);
      const rx = ut;
      null !== rx && (null === (Hx = Ft) || void 0 === Hx ? void 0 : Hx.conn) === xx.conn && rx.resume.onInitialInfo(xx)
    }

    function nD(xx) {
      var Hx;
      const Ox = WJ;
      (null === Ox || void 0 === Ox ? void 0 : Ox.conn) === xx && (Ox.left = !0, null === (Hx = (0, Vx.g)()) || void 0 === Hx || Hx.socketLeft(), (0, ix.p)({
        websocketUrl: null
      }), OD(xx) ? setTimeout((() => {
        WJ === Ox && zD()
      }), HH.f) : zD())
    }

    function lD(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Kx = !1;
      return Vo(xx, (() => {
        const {
          net: hx
        } = xx.rings;
        Kx = "open" === Hx ? hx.writeOpen(Ox, rx) : hx.writeClose(Ox, rx), Kx || xx.crash(VO.v, `a socket ${Hx} did not fit the net-in ring`)
      })), Kx
    }

    function eD(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Kx = "noContext" === Hx ? "noContext" : "blockedAfterLoss" === Hx ? "graphicsLost" : xx;
      (0, or.showUnsupported)(Kx, "unsupported", Ox, {
        ...rx,
        decline: Hx
      })
    }
    const pD = 1500;

    function ED(xx) {
      return (0, qO.m)(xx) && RD(xx)
    }

    function RD(xx) {
      return 1 === xx.missing.length && xx.missing[0] === qO.d
    }
    const UD = "wasmNoContextWaited";

    function qD(xx, Hx) {
      const Ox = RD(xx),
        rx = Ox ? (0, qO.ib)() : "",
        Kx = Hx || (0, qO.cb)(rx) ? "blockedAfterLoss" : Ox ? "noContext" : "unsupported",
        hx = `No WebGPU or WebGL2, and WebGL1 lacks ${xx.missing.join(", ")}`;
      return {
        decline: Kx,
        detail: "" === rx ? hx : `${hx}; ${rx}`,
        details: {
          missing: xx.missing.join(",")
        },
        retries: "unsupported" !== Kx && uS
      }
    }

    function LD(xx) {
      console.warn(`${ec} ${xx}: reloading once more onto the wasm client`), (0, Yh.n)(), (0, or.flushCrashReports)(oH.b).then(oH.e, oH.e)
    }

    function VD() {
      return uS && "address" !== qH.u.reason
    }

    function wD(xx, Hx, Ox, rx) {
      return gt(xx, Hx, Ox, rx)
    }

    function BD() {
      null === yt || null === DJ || DJ.isStopped || MS || null !== UJ || null === OJ || (UJ = yt(OJ, CD, kD().follow))
    }

    function ZD() {
      var xx, Hx, Ox;
      return null !== (xx = null === (Hx = iJ) || void 0 === Hx || null === (Ox = Hx.textures) || void 0 === Ox ? void 0 : Ox.files()) && void 0 !== xx ? xx : null
    }

    function gD(xx) {
      kD().follow((Hx => {
        null !== Hx && Promise.all([Promise.all([Ox.e(236), Ox.e(55)]).then((() => Ox(56025))), (0, Yh.M)()]).then((xx => {
          let [{
            followPagePackFiles: Ox
          }, rx] = xx;
          const Kx = null === rx || (0, qO.m)(rx) ? "webgl" : rx.backend;
          Ox(Hx, Ih.g, Kx, (xx => {
            Ih.g.setPageFiles(xx)
          }), CD)
        }), (Hx => {
          console.warn(`${ec} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Hx), xx()
        }))
      }))
    }

    function CD(xx, Hx) {
      console.warn(`${ec} ${xx}`, Hx)
    }

    function kD() {
      return oJ ??= new Eh({
        load: xx => Promise.all([Ox.e(236), Ox.e(68)]).then((() => Ox(56027))).then((Hx => {
          let {
            startPageTexturePackFeed: Ox
          } = Hx;
          return Ox(CD, xx)
        })),
        store: oO.e,
        bo: xx => {
          TJ.then((() => {
            (0, or.reportTexturePackFeedLoadFailure)(xx, jJ)
          }))
        }
      }), oJ
    }
    const yD = xx => kD().follow(xx);

    function vD() {
      return kD().loaded()
    }
    const xo = function(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Kx = 0;
        return async function(hx, cx) {
          let Jx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const tx = ++Kx,
            Sx = rx() + Hx,
            Dx = await
          function(xx, Hx) {
            let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((rx => {
              const Kx = setTimeout((() => {
                rx(null), xx.then((xx => {
                  null !== xx && (xx.joinedWithout(), Ox(xx))
                }))
              }), Hx);
              xx.then((xx => {
                clearTimeout(Kx), rx(xx)
              }))
            }))
          }(xx(hx), Hx, (xx => {
            tx === Kx && Jx() && cx(xx, rx() + Hx).catch((xx => {
              Ox("the texture pack step after the join failed", xx)
            }))
          }));
          return null === Dx ? null : cx(Dx, Sx)
        }
      }((xx => (0, QH.l)(xx) ? kD().request() : kD().forJoin()), ph.c, CD),
      Ho = function(xx, Hx) {
        let Ox = !1;
        return {
          setGamePackConfirm: xx => {
            Ox = null !== xx, Hx(xx)
          },
          packStep: (Hx, rx, Kx) => xx(Hx, rx, (() => Ox && Kx()))
        }
      }(xo, (xx => {
        kD().setGamePackConfirm(xx)
      }));

    function Oo(xx) {
      Ho.setGamePackConfirm(xx)
    }

    function ro() {
      if (MS || null !== rS || null === vt || null === OS) return;
      const {
        backend: xx,
        canvas: Hx,
        fallbackReason: Ox,
        adapterVendor: rx
      } = OS, Kx = vt;
      vt = null;
      try {
        rS = Kx({
          backend: xx,
          canvas: Hx,
          fallbackReason: Ox,
          adapterVendor: rx,
          joinedGame: () => MS ? null : Nt,
          canSend: () => !MS && null !== Nt && Nt.conn === Gt,
          inGame: ho,
          shaderPackReach: () => {
            var xx, Hx;
            return null !== (xx = null === (Hx = BJ) || void 0 === Hx ? void 0 : Hx.reachInJoinedGame()) && void 0 !== xx ? xx : null
          },
          cN: () => qJ,
          msaa: () => HS > 1,
          writeCmd: (xx, Hx, Ox) => null !== OJ && OJ(xx, Hx, Ox),
          takeFailedMeshJobs: () => {
            var xx, Hx;
            return null !== (xx = null === (Hx = bJ) || void 0 === Hx ? void 0 : Hx.takeFailedMeshJobs()) && void 0 !== xx ? xx : 0
          },
          readLoadCounts: xx => {
            var Hx, Ox;
            return null !== (Hx = null === (Ox = DJ) || void 0 === Ox ? void 0 : Ox.readLoadCounts(xx)) && void 0 !== Hx && Hx
          },
          mainStalled: (xx, Hx, Ox, rx) => {
            (0, or.reportMainStall)(xx, Hx, Ox, rx, jJ)
          },
          fR: xx => {
            var Hx, Ox, rx;
            return null !== (Hx = null === (Ox = Zt) || void 0 === Ox || null === (rx = Ox.fR) || void 0 === rx ? void 0 : rx.call(Ox, xx)) && void 0 !== Hx ? Hx : -1
          }
        })
      } catch (hx) {
        console.error(`${ec} the frame telemetry didn't start`, hx)
      }
    }

    function Ko(xx, Hx) {
      try {
        var Ox, rx, Kx;
        const hx = wt && null !== (Ox = null === (rx = DJ) || void 0 === rx || null === (Kx = rx.lastHeader) || void 0 === Kx ? void 0 : Kx.renderPending) && void 0 !== Ox ? Ox : 0;
        (0, iK.e)(Hx, xx, ho() && !(null !== Qh), hx)
      } catch (hx) {
        (0, iK.z)(), console.error(`${ec} the quality steps stopped`, hx)
      }
    }

    function ho() {
      return null !== Nt && AS === Nt && !MS
    }

    function co(xx) {
      const Hx = rS;
      rS = null;
      try {
        null === Hx || void 0 === Hx || Hx.stop()
      } catch {}
      console.error(`${ec} the frame telemetry threw: it stops`, xx)
    }

    function Jo(xx) {
      var Hx, Ox, rx, Kx;
      if ((0, bh.d)().fire(xx), "message" === xx.type) {
        if (Jt++, xx.Uc === dO.yc.ERROR && null !== ft) {
          var hx;
          const {
            text: Hx,
            dropsCache: Ox
          } = (0, xH.l)((new TextDecoder).decode(xx.payload));
          Ut ||= Ox, (null === (hx = et) || void 0 === hx ? void 0 : hx.conn) === xx.conn && (qt = Hx)
        } else if (xx.Uc === GO.dc.ResumeComplete) {
          var cx;
          Qt = xx.conn, xx.conn === Mt && (Mt = 0, Gt = bt.has(xx.conn) ? 0 : xx.conn), null === (cx = ut) || void 0 === cx || cx.resume.onResumeComplete(xx.conn)
        }
        return
      }
      xx.phase === dO.A.Left ? tt = xx.conn : xx.phase === dO.A.Activated && (null === (Hx = et) || void 0 === Hx ? void 0 : Hx.conn) === xx.conn ? et.activated = !0 : xx.phase === dO.A.Resumed ? function(xx) {
        var Hx, Ox;
        mt = xx;
        const rx = ut;
        if (null === rx || 0 === rx.heldConn || (null === (Hx = WJ) || void 0 === Hx ? void 0 : Hx.conn) !== xx || !WJ.resume || null === Ft) return;
        console.info(`${ec} the game resumed on conn ${xx}, waiting for its InitialInfo`);
        const Kx = rx.heldConn;
        rx.heldConn = 0, WJ.resume = !1, Ft.conn = xx, (null === (Ox = Wt) || void 0 === Ox ? void 0 : Ox.conn) === Kx && (Wt = {
          conn: xx,
          info: Wt.info
        }), wH.b.apply({
          shopInfo: null,
          _shopVersion: mH.c
        })
      }(xx.conn) : xx.phase === dO.A.Held ? function(xx) {
        var Hx;
        const Ox = ut,
          rx = null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.pendingHold) && void 0 !== Hx ? Hx : null;
        if (null !== Ox && null !== rx && rx.conn === xx) return Ox.pendingHold = null, Ox.heldConn = xx, mt = 0, console.warn(`${ec} the core holds the game, reconnecting`), void Ox.resume.onDropped(rx.token);
        if (xx === mt) {
          mt = 0;
          const Hx = DJ;
          null === Hx || Hx.isStopped || (console.info(`${ec} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), lD(Hx, "close", xx))
        }
      }(xx.conn) : xx.phase === dO.A.Closed && (null === (Ox = ut) || void 0 === Ox || null === (rx = Ox.pendingHold) || void 0 === rx ? void 0 : rx.conn) === xx.conn && (ut.heldConn === xx.conn ? function(xx) {
        const Hx = xx.heldConn,
          Ox = xx.dropCode;
        MD(xx, "refused"), console.info(`${ec} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          dD(Hx, !1), iD(Hx, Ox, "", !0)
        }))
      }(ut) : ut.pendingHold = null), xx.phase !== dO.A.Held && xx.phase !== dO.A.Left && xx.phase !== dO.A.Closed || (bt.add(xx.conn), xx.conn === Gt && (Gt = 0));
      const Jx = Object.keys(dO.A).find((Hx => dO.A[Hx] === xx.phase)),
        tx = 0 === xx.code ? "" : ` (code ${xx.code})`;
      console.info(`${ec} conn ${xx.conn}: ${null!==Jx&&void 0!==Jx?Jx:xx.phase}${tx}, ${Jt} raw messages so far`), (null === (Kx = Nt) || void 0 === Kx ? void 0 : Kx.conn) !== xx.conn || xx.phase !== dO.A.Left && xx.phase !== dO.A.Closed || HD(null), zt !== xx.conn || xx.phase !== dO.A.Left && xx.phase !== dO.A.Closed || (zt = null, null === Nt && null === ft && jh.b.setGame(void 0));
      for (const Dx of [...Vt]) try {
        Dx(xx.conn, xx.phase, xx.code)
      } catch (Sx) {
        (0, bO.p)(Sx, `${ec} a connection listener threw`)
      }
    }
    const to = 9e4,
      So = 1e3;

    function Do() {
      (0, Yh.n)(), FS.forget(), null === Nt && null === ft || (0, Fr.f)(), queueMicrotask((() => {
        try {
          Mo()
        } catch (xx) {
          console.warn(`${ec} stopping before the reload threw`, xx)
        }(0, or.flushCrashReports)(oH.b).then(oH.e, oH.e)
      }))
    }

    function oo() {
      const xx = DJ;
      null === xx || xx.isStopped || null === WJ || ct || !xx.hasPendingCommands() || Xo(xx, !1, "budget")
    }

    function io(xx) {
      var Hx;
      const Ox = Nt;
      xx.persisted || null === Ox || (null === (Hx = WJ) || void 0 === Hx ? void 0 : Hx.conn) !== Ox.conn || WJ.left || Ox.leave()
    }

    function Xo(xx, Hx, rx) {
      let Kx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const hx = ct;
      ct = !0;
      try {
        const hx = xx.rings.net.cursor >= wc;
        hx && "all" !== rx && !document.hidden && so("backlog", `a shown tab's net-in is ${xx.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(xx, Hx, rx, Kx) {
          var hx, cx, Jx, tx;
          if (MS) return !1;
          if (Vo(xx, jo), MS || xx.isStopped) return !1;
          Fo() && CJ("modelsIn");
          GD(), vJ = performance.now(), tt = null, St = !1, (0, Lx.M)(), null === (hx = lJ) || void 0 === hx || hx.beforeFrame(), uK(vJ, xx), (0, Lx.B)(vJ, No), ht = !0;
          const Sx = Hx && Yo();
          let Dx;
          try {
            Dx = xx.frame(vJ, Sx, rx)
          } finally {
            ht = !1
          }
          if (!Dx) return !1;
          xS.observe(null !== (cx = null === (Jx = xx.lastHeader) || void 0 === Jx ? void 0 : Jx.chunksCancelled) && void 0 !== cx ? cx : 0);
          const ox = xx.lastFrameKind,
            ix = (0, tO.c)(ox);
          (function(xx) {
            null !== Zh && Zh.afterFrame(performance.now(), xx)
          })(ix), null === (tx = hS) || void 0 === tx || tx.frame(xx, vJ, ox), Hx && (aS = ix);
          ix && ((0, rO.d)(vJ), jS.frame(vJ), WS.end());
          if (null !== rS) try {
            rS.frameRan(xx, vJ, performance.now(), ox)
          } catch (jx) {
            co(jx)
          }
          "drawn" === ox && Wo() && function() {
            for (const xx of [...zh]) xx()
          }();
          xx.forEachNetOut(uo);
          const Xx = WJ;
          null !== tt && (null === Xx || void 0 === Xx ? void 0 : Xx.conn) === tt && Go(Xx, HH.k);
          zo(xx), fS.watching && function(xx) {
            const Hx = fS.frame(AS, xx.headerWord(GO.F.LoadSteps));
            if (null === Hx) return;
            setTimeout((() => {
              Nt === Hx && AS !== Hx && (0, Ix.u)()
            }), 0)
          }(xx);
          (function(xx) {
            const Hx = 0 !== (xx.headerWord(GO.F.LoadSteps) & GO.N.JoinPreload);
            Hx !== Pt && (Pt = Hx, (0, or.setCrashAdPreload)(Hx), (0, Ar.Q)())
          })(xx), Hx && (! function(xx) {
            var Hx, rx, Kx;
            if (null === Nt || !Yo()) return;
            const hx = xx.headerWord(GO.F.LoadSteps);
            null === IS || AS === Nt && !IS.frame(vJ, 0 !== (hx & GO.P.TerrainDrawn)) || (IS = null);
            if (0 === (hx & GO.N.PlayerBound)) return;
            const cx = xx.lastHeader,
              Jx = !wt || 0 === (null === cx || void 0 === cx ? void 0 : cx.renderPending);
            !SS && Jx && (SS = !0, performance.mark(Lc));
            if (AS === Nt) return;
            const tx = null !== (Hx = null === cx || void 0 === cx ? void 0 : cx.firstView) && void 0 !== Hx ? Hx : dO.S.NotYet;
            if (wt && tx === dO.S.NotYet) return;
            if (tS && (!0 !== (null === (rx = (0, Vx.g)()) || void 0 === rx ? void 0 : rx.isSessionLive) || !Jx)) return;
            var Sx;
            AS = Nt, WS.shown(), wt && null !== Ft && function(xx, Hx) {
              let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oO.g;
              const rx = Array.from(Hx).filter(pK).slice(0, eK);
              if ("" === xx || 0 === rx.length) return;
              const Kx = RK(Ox).filter((Hx => Hx.game !== xx));
              Ox.setItem(nK, [{
                game: xx,
                codes: rx
              }, ...Kx].slice(0, lK))
            }(Ft.game, null !== (Sx = xx.firstViewTerrainCodes()) && void 0 !== Sx ? Sx : []);
            const Dx = Nt;
            if (setTimeout((() => {
                Nt === Dx && (0, Ix.q)()
              }), 0), null === (Kx = BJ) || void 0 === Kx || Kx.playable(), function() {
                clearTimeout(zJ), zJ = setTimeout((() => {
                  ho() && Zo((xx => {
                    let {
                      prefetchWorldgenWorker: Hx
                    } = xx;
                    Hx()
                  }))
                }), HJ)
              }(), tS) return;
            tS = !0, jS.shown(), performance.mark(sh.e), (0, Rr.o)("render") && Promise.all([Ox.e(92), Ox.e(58)]).then((() => Ox(5828))).then((xx => {
              let {
                renderDebugPlayable: Hx
              } = xx;
              Hx()
            }), (xx => {
              console.warn("The render debug topic didn't load", xx)
            }));
            const ox = Math.round(performance.now()),
              ix = xx.readViewQueuedPrograms();
            null !== ix && (0, Ix.B)("wasm_view_links", ox, (0, Nx.Jb)(ix));
            const Xx = null === XS || null === oS ? 0 : Math.max(0, oS - XS),
              jx = null === XS ? 0 : Math.max(0, ox - XS),
              Ax = wt ? xx.readFirstViewWait(Xx, jx) : null;
            null !== Ax && (0, Ix.x)(Ax);
            if (wt && tx !== dO.S.Drawn) {
              const Hx = tx === dO.S.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Ox
                } = ao(xx);
              if (console.warn(`${ec} playable at ${ox} ms on the first view's ${Hx} backstop, ${Ox}: it wasn't drawn whole in time`), (0, Ix.B)("wasm_view_backstop", ox, `${Hx}:${Ox}`), "long" === Hx) {
                var fx, Tx;
                const Hx = null !== (fx = null === (Tx = Ft) || void 0 === Tx ? void 0 : Tx.game) && void 0 !== fx ? fx : "";
                IS = new ur.e((() => {
                  const {
                    cause: Ox,
                    census: rx
                  } = ao(xx);
                  (0, or.reportFirstViewNoTerrain)(Hx, Ox, rx, jJ), (0, UH.w)("noTerrain")
                }))
              }
            } else console.info(`${ec} playable at ${ox} ms${wt?"":" (no renderer)"}`);
            setTimeout(kt, 0), (0, ZH.e)().catch((xx => {
              console.error(`${ec} item sprites didn't load, so item particles show the missing texture`, xx)
            })), hh.d.warm()
          }(xx), ix && null !== Nt && 0 !== (xx.headerWord(GO.F.LoadSteps) & GO.P.MeshLanded) && (TS = Nt), (0, ch.j)(null !== Nt && TS === Nt && AS !== Nt), (0, ch.l)(null !== Nt));
          (0, VO.O)(xx, {
            worldgen: FJ,
            mesh: bJ
          }),
          function(xx) {
            xx.forEachEvent(GK);
            for (const Hx of dK) try {
              (0, PK.e)(Hx)
            } catch (jx) {
              if ((0, bO.j)(jx)) {
                xx.crashOn(VO.m, jx);
                break
              }
              console.error(`${WK} an input action listener threw`, jx)
            }
            dK.length = 0
          }(xx), Kx && (0, JO.b)();
          return !xx.isStopped
        }(xx, Hx, "all" === rx || hx, Kx)
      } finally {
        ct = hx, hx || (Ht = performance.now(), vS())
      }
    }

    function Io(xx) {
      console.error(`${ec} a frame-start listener threw`, xx)
    }

    function jo() {
      var xx, Hx, Ox, rx;
      null === (xx = pJ) || void 0 === xx || xx.drain(OJ, rJ), null === (Hx = LJ) || void 0 === Hx || Hx.drain(OJ), null === (Ox = VJ) || void 0 === Ox || Ox.drain(performance.now()), Ct(OJ), null === (rx = UJ) || void 0 === rx || rx.drain()
    }

    function No(xx) {
      console.error(`${ec} a before-frame listener threw`, xx)
    }

    function Ao(xx) {
      var Hx, Ox;
      const rx = DJ;
      if (null === rx) return;
      if (rx.isStopped || MS || (0, Yh.b)()) return void jS.shown();
      const Kx = jS.end(xx, performance.now());
      if (null === Kx) return;
      const {
        cause: hx,
        census: cx,
        loadSteps: Jx
      } = ao(rx), tx = {
        cause: hx,
        bound: 0 !== (Jx & GO.N.PlayerBound),
        preload: 0 !== (Jx & GO.N.JoinPreload),
        startupLoaded: Yo(),
        renderPending: null !== (Hx = null === (Ox = rx.lastHeader) || void 0 === Ox ? void 0 : Ox.renderPending) && void 0 !== Hx ? Hx : 0,
        wait: rx.readFirstViewWait(0, 0),
        canvasEmpty: null !== OS && (0, dr.d)(OS.element, OS.canvas)
      };
      tx.bound && null === tx.wait && console.warn(`${ec} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, or.reportFirstViewUnshown)(NS, Kx, tx, cx, jJ), "hidden" !== xx && "pagehide" !== xx || (0, or.flushCrashReports)(oH.b)
    }

    function fo() {
      document.hidden ? (zS = !0, Ao("hidden")) : jS.pageShown(performance.now())
    }

    function To() {
      Ao(document.hidden ? "hidden" : "pagehide")
    }

    function ao(xx) {
      const Hx = (0, Vx.g)(),
        Ox = (0, Vx.q)(),
        rx = null === Hx || null === Ox ? null : Ox.readDrawCensus(Hx.api),
        Kx = xx.headerWord(GO.F.LoadSteps);
      return {
        cause: (0, ur.m)(Kx, rx),
        census: rx,
        loadSteps: Kx
      }
    }
    const Po = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function zo(xx) {
      var Hx;
      if (tS) return;
      if (null === oS && Yo() && (oS = performance.now()), null === Nt || 0 === (xx.headerWord(GO.F.LoadSteps) & GO.N.PlayerBound) ? XS = null : XS ??= performance.now(), null === ft && null === Nt) return;
      null === oS || iS || (iS = !0, (0, Ix.B)("wasm_startup_loaded", oS));
      let Ox = 0;
      null !== Nt ? Ox = -1 : !0 === (null === (Hx = et) || void 0 === Hx ? void 0 : Hx.activated) && (Ox = ~GO.P.TerrainDrawn);
      const rx = xx.headerWord(GO.F.LoadSteps) & Ox & ~DS;
      if (0 === rx) return;
      DS |= rx;
      const Kx = performance.now();
      var hx, cx, Jx;
      0 !== (rx & GO.P.PlayerChunk) && (jS.playerChunk(Kx, document.hidden), NS = null !== (hx = null !== (cx = null === (Jx = Ft) || void 0 === Jx ? void 0 : Jx.game) && void 0 !== cx ? cx : Tt) && void 0 !== hx ? hx : "", (0, or.warmCrashCounts)());
      for (const [tx, Sx] of Object.entries(Po)) 0 !== (rx & GO.P[tx]) && (0, Ix.B)(Sx, Kx)
    }

    function Wo() {
      return wt && Yo()
    }

    function Yo() {
      return wJ && Fo()
    }

    function Fo() {
      return null === pJ || pJ.startupDone
    }

    function uo(xx, Hx) {
      const Ox = WJ;
      (null === Ox || void 0 === Ox ? void 0 : Ox.conn) === xx ? Go(Ox, Hx) : it++
    }

    function Go(xx, Hx) {
      const {
        ws: Ox
      } = xx;
      return Ox.readyState === WebSocket.OPEN ? (Ox.send(Hx), !0) : Ox.readyState === WebSocket.CONNECTING && xx.pendingBytes + Hx.byteLength <= kc ? (xx.pending.push(Hx.slice()), xx.pendingBytes += Hx.byteLength, !0) : (it++, !1)
    }

    function bo() {
      return null !== Nt && Wo()
    }

    function Mo() {
      var xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax;
      MS = !0, PS.stop(), WS.end(), (0, qh.endLookDebugTake)(), Zh = null, bD(), (0, Lx.J)().unlockPointer(), (0, Lx.F)(null), null === (xx = eJ) || void 0 === xx || xx(), eJ = null, null === (Hx = (0, Vx.q)()) || void 0 === Hx || Hx.followCursorAim(null), (0, JO.F)(), (0, Vx.e)(), IJ.stop(), null === (Ox = cS) || void 0 === Ox || Ox(), cS = null, null === (rx = JS) || void 0 === rx || rx(), JS = null, null === (Kx = rS) || void 0 === Kx || Kx.stop(), rS = null, null === (hx = KS) || void 0 === hx || hx.stop(), KS = null, (0, br.n)(null), null === (cx = YJ) || void 0 === cx || cx(), YJ = null, null === (Jx = FJ) || void 0 === Jx || Jx.stop(), FJ = null, null === (tx = bJ) || void 0 === tx || tx.stop(), bJ = null, null !== (Sx = iJ) && void 0 !== Sx && null !== (Dx = Sx.textures) && void 0 !== Dx && Dx.assets && (0, ih.l)(null), null === (ox = iJ) || void 0 === ox || ox.stop(), iJ = null, XJ = null;
      const fx = MJ;
      MJ = null, fx && (fx.stop(), Lo(fx)), null === (ix = LJ) || void 0 === ix || ix.dispose(), LJ = null, null === (Xx = VJ) || void 0 === Xx || Xx.dispose(), VJ = null, pJ = null, null === (Ix = RJ) || void 0 === Ix || Ix(), RJ = null, null === (jx = nJ) || void 0 === jx || jx(), nJ = null, null !== Kt && (clearTimeout(Kt), Kt = null), null === (Nx = lJ) || void 0 === Nx || Nx.stop(), lJ = null, ZS(), jh.b.release(), zD();
      const Tx = UJ;
      UJ = null;
      try {
        null === Tx || void 0 === Tx || Tx.dispose()
      } catch (ax) {
        console.warn(`${ec} the sky's images didn't release`, ax)
      }(0, Jh.g)(null), null === (Ax = tJ) || void 0 === Ax || Ax.pagePreviews().endSession(null === (0, nH.p)())
    }

    function Qo(xx, Hx) {
      var Ox, rx;
      const Kx = null !== (Ox = null === (rx = MJ) || void 0 === rx ? void 0 : rx.details()) && void 0 !== Ox ? Ox : {},
        hx = xx.site === Ec || xx.site === Rc || xx.site === or.RENDER_RELOAD_SITE || xx.site === Uc ? xx.error instanceof WebAssembly.RuntimeError || xx.error instanceof pO.b : !(0, qO.q)(xx.error) && (0, VO.L)(xx);
      hx && xx.error instanceof Error && (0, nH.V)(xx.error);
      const cx = hx || xx.site === VO.x ? (0, or.readTrap)(xx.error) : null,
        Jx = null !== cx && (0, QO.e)(cx.kind, cx.refusedBytes) ? cx.refusedBytes : 0,
        tx = (0, Jr.l)(),
        Sx = null === QJ ? (0, Oh.p)(function() {
          try {
            return (0, nH.t)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Jx, tx) : QJ.ceilingMayRefuse(Jx, tx),
        Dx = Jx > 0 && !Sx && VD() && !(0, Yh.b)() ? (0, Jr.p)() : void 0;
      var ox;
      if (Mo(), (0, Yh.b)()) return FS.releaseNow(), console.warn(`${ec} the session stopped at ${xx.site} as the page reloads`, xx.error), void((0, qO.q)(xx.error) || (null === (ox = xx.header) || void 0 === ox ? void 0 : ox.lastError) === dO.D.CoreBusy || (0, or.reportStoppedCore)(xx, Hx, cx, {
        memoryDetails: Kx,
        memoryStep: Dx
      }));
      (0, or.showCrash)(xx, Hx, cx, {
        memoryDetails: Kx,
        memoryStep: Dx
      })
    }

    function mo(xx) {
      var Hx, Ox;
      let {
        text: rx,
        reload: Kx,
        stillBlocked: hx
      } = xx;
      if (bS) return;
      bS = !0, (0, Ar.$)(), null === (Hx = Et) || void 0 === Hx || Hx.abort(), Et = null, jh.b.release();
      const cx = uS ? null !== (Ox = rx.cancel) && void 0 !== Ox ? Ox : "general:back" : null;
      !async function(xx, Hx, Ox) {
        let rx = xx;
        for (; await GH(rx) && Hx;) {
          if (null === Ox || iO(!1) || iO(!0)) return void(0, oH.e)();
          rx = Ox
        }
        uS && (0, oH.d)("/")
      }({
        ...rx,
        cancel: cx
      }, Kx, null === hx ? null : {
        ...hx,
        cancel: cx
      })
    }

    function so(xx, Hx) {
      const Ox = performance.now();
      return !(Ox - Dt[xx] < yc) && (Dt[xx] = Ox, console.warn(`${ec} ${Hx}`), !0)
    }

    function no(xx) {
      const {
        input: Hx,
        net: Ox,
        worker: rx
      } = xx.rings, Kx = xx.optionsDropped, hx = Hx.dropped + Kx + Ox.dropped + rx.dropped + it;
      hx !== ot && so("dropped", `${hx} records dropped so far (input ${Hx.dropped}, options ${Kx}, net ${Ox.dropped}, worker ${rx.dropped}, net-out ${it})`) && (ot = hx)
    }

    function eo() {
      var xx, Hx;
      const Ox = (0, Nr.c)();
      if (null === Ox) return null;
      const rx = (0, Yr.t)(Ox);
      return {
        ...rx,
        horizontal: Math.min(rx.horizontal, null !== (xx = null === (Hx = MJ) || void 0 === Hx ? void 0 : Hx.shedDistanceInUse()) && void 0 !== xx ? xx : 1 / 0)
      }
    }
    const po = new WeakSet;

    function Eo(xx) {
      var Hx, Ox;
      return {
        samples: wt ? HS : null,
        sunShadows: xx,
        renderDistance: null !== (Hx = null === (Ox = eo()) || void 0 === Ox ? void 0 : Ox.horizontal) && void 0 !== Hx ? Hx : null
      }
    }

    function Ro(xx) {
      Tt = xx, (0, Ar.Q)()
    }

    function Uo() {
      var xx, Hx, Ox;
      const rx = eo();
      return {
        ...null === (xx = MJ) || void 0 === xx ? void 0 : xx.pageKillSnapshot(),
        renderDistance: null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.horizontal) && void 0 !== Hx ? Hx : null,
        renderDistanceVertical: null !== (Ox = null === rx || void 0 === rx ? void 0 : rx.vertical) && void 0 !== Ox ? Ox : null,
        chunkCap: mJ,
        budgetBasis: sJ,
        renderBackend: (0, Yh.F)(),
        adPreload: Pt,
        ...(0, fr.d)(Tt)
      }
    }

    function qo() {
      var xx, Hx, Ox, rx;
      if (null === MJ) return {};
      const Kx = null !== (xx = null === (Hx = OS) || void 0 === Hx ? void 0 : Hx.canvas) && void 0 !== xx ? xx : null;
      return {
        ...MJ.pageKillSnapshot(),
        renderBackend: (0, Yh.F)(),
        canvasW: null !== (Ox = null === Kx || void 0 === Kx ? void 0 : Kx.width) && void 0 !== Ox ? Ox : null,
        canvasH: null !== (rx = null === Kx || void 0 === Kx ? void 0 : Kx.height) && void 0 !== rx ? rx : null,
        canvasMP: null === Kx ? null : Math.round(Kx.width * Kx.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Kx ? null : HS
      }
    }

    function Lo(xx) {
      var Hx;
      console.info(`${ec} wasm memory at the session's end`, xx.details());
      const {
        wasmMainMiB: Ox,
        wasmWorkersMiB: rx,
        peakStoredChunks: Kx
      } = xx.pageKillSnapshot(), hx = navigator.deviceMemory;
      (0, wO.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: Ox,
        wasmWorkersMiB: rx,
        peakStoredChunks: Kx
      }, {
        client: "wasm",
        renderBackend: null !== (Hx = (0, Yh.F)()) && void 0 !== Hx ? Hx : "none",
        os: (0, Tr.getOperatingSystem)(),
        deviceMemory: String(null !== hx && void 0 !== hx ? hx : "unreported")
      })
    }

    function Vo(xx, Hx) {
      if (!xx.isStopped) try {
        Hx()
      } catch (Ox) {
        xx.crash(VO.A, Ox)
      }
    }

    function wo() {
      return uJ ??= Ox.e(85).then((() => Ox(56030))).catch((xx => {
        throw uJ = null, xx
      })), uJ
    }
    async function Bo() {
      const {
        createWorldgenWorker: xx,
        worldgenWorkerReady: Hx
      } = await wo();
      return await Hx(), xx
    }

    function Zo(xx) {
      var Hx;
      null === (Hx = uJ) || void 0 === Hx || Hx.then(xx, (() => {}))
    }

    function go() {
      return performance.now() - Math.max(Ht, Ot) >= vc
    }

    function Co(xx) {
      const Hx = document.hidden || rt ? "all" : "budget";
      rt = !0;
      const Ox = Xo(xx, !1, Hx);
      var rx;
      Ox && (no(xx), null === (rx = MJ) || void 0 === rx || rx.afterFrame());
      return Ox
    }

    function ko(xx) {
      xx.isStopped || 0 === xx.rings.net.cursor || go() && !Co(xx) || xx.rings.net.cursor > 0 && performance.now() - Ot >= vc / 2 && function(xx) {
        Kt ??= setTimeout((() => {
          Kt = null, ko(xx)
        }), vc)
      }(xx)
    }

    function yo(xx, Hx) {
      return async function(xx, Hx, Ox) {
        let {
          stop: rx,
          stillWanted: Kx,
          beforeReload: hx
        } = Ox;
        const cx = await (0, sK.h)(xx, {
          stillWanted: Kx,
          beforeReload: async () => {
            rx(), await Promise.all([(0, or.flushCrashReports)(oH.b), null === hx || void 0 === hx ? void 0 : hx()])
          },
          reload: oH.e
        });
        return cx || Hx(), cx
      }(xx, Hx, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Mo
      })
    }
    let vo = !1;

    function xi() {
      return vo = !0, async function(xx, Hx, rx) {
        const {
          gamePackSource: Kx
        } = await Ox.e(127).then((() => Ox(43636)));
        await Ho.packStep(xx, ((Ox, hx) => Ox.packForGame(xx, Kx(Hx), hx, rx)), rx)
      }(...arguments)
    }

    function Hi(xx) {
      ! function(xx, Hx) {
        xx((xx => {
          null === xx || void 0 === xx || xx.subscribe((xx => {
            let {
              pack: Ox,
              gameSource: rx
            } = xx;
            Hx(null === rx || null === Ox ? null : {
              pack: Ox,
              source: "" === rx ? null : rx
            })
          }))
        }))
      }(yD, xx)
    }
    let Oi = !1,
      ri = null,
      Ki = !1,
      ci = !1;

    function Ji() {
      var xx;
      Oi || (Oi = !0, uH = (xx, Hx) => (0, AH.z)(fH.f.get().getCurrentLanguageCode(), xx, Hx), pS("play", SH), (0, ix.o)(new Ti), Jx.gameBridge.attach(vx), Xi().catch((() => {})), (0, Vx.u)((xx => {
        PH(xx.setTextHost)
      })), xx = Di, Rt.add(xx), function(xx) {
        for (const Hx of ZJ) xx(Hx);
        gJ.add(xx)
      }((xx => {
        Si(ti[xx])
      })))
    }
    const ti = {
      booted: hx.k.INITIALISE_NOA,
      texturesIn: hx.k.REGISTRATION,
      modelsIn: hx.k.SETUP_LIFEFORMS
    };

    function Si(xx) {
      tx.j.ao("matchmakeAndPlayStepCompleted", {
        step: xx,
        totalSubSteps: 1
      })
    }

    function Di(xx) {
      if (!Ki) return;
      const {
        gameNameWithVariation: Hx,
        lobbyName: Ox
      } = (0, ix.c)();
      if (xx.code === rx.e.serverUpdating.code) return (new Ti).leaveLive(), void ii(Hx, Ox);
      px.b.leftGame(Hx, xx.code), tx.j.ao("unwantedLeftGame", {
        reason: oi(xx),
        requiresRefresh: xx.requiresRefresh,
        canReconnect: null !== xx.reconnect,
        automaticallyReconnect: xx.reconnecting,
        canPlayAgain: xx.canPlayAgain,
        gameNameWithVariation: Hx,
        lobbyName: Ox
      }), (new Ti).leaveLive()
    }

    function oi(xx) {
      return null !== xx.reasonKey ? {
        translationKey: xx.reasonKey
      } : "gameOrPluginKick" === xx.name ? (0, bH.d)(xx.reason) : `You have disconnected from the server.\n${xx.reason}`
    }

    function ii(xx, Hx) {
      var rx;
      rx = (0, Sx.z)(xx, Hx), Promise.resolve().then((() => Ox(1844))).then((xx => {
        let {
          navigatePreserveSearch: Hx
        } = xx;
        Hx(rx)
      })).catch((xx => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", xx), (0, oH.d)(rx)
      }))
    }

    function Xi() {
      return ri ??= Promise.all([Ox.e(86), Ox.e(90), Ox.e(87), Ox.e(88), Ox.e(89), Ox.e(106), Ox.e(103), Ox.e(313), Ox.e(216), Ox.e(287), Ox.e(252), Ox.e(235), Ox.e(56)]).then((() => Ox(43602))).then((xx => {
        try {
          xx.attachPlayGameSources()
        } catch (Hx) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Hx),
            function(xx) {
              TJ.then((Hx => {
                null === Hx || Hx.isStopped || MS ? console.warn(`${ec} the play sources threw as they attached, after the client stopped`, xx) : Qo({
                  site: Uc,
                  error: xx,
                  header: null
                }, jJ)
              }))
            }(Hx), Hx
        }
      }), (xx => {
        throw ri = null, new Vx.c(xx)
      })), ri
    }
    async function Ii(xx, Hx) {
      Ji(), vo = !0, Ki = !0;
      let Ox = {
          place: xx.place,
          matchedAt: xx.matchedAt
        },
        cx = xx.place.gameNameWithVariation;
      const Jx = (0, ox.e)();
      let tx = null;
      const Sx = await qS({
        matchmake: async () => {
          let Hx = Ox;
          if (Ox = null, null === Hx) {
            const Ox = await xx.rematch();
            if (Ox.isError()) throw tx = Ox.asError().forward(), new Error(Ox.asError().message);
            Hx = {
              place: Ox.getValue(),
              matchedAt: performance.now()
            }
          }
          cx = Hx.place.gameNameWithVariation, await (0, jx.e)();
          return {
            target: await (0, rH.g)(xx.userContext, Hx.place, vD(), Jx),
            matchedAt: Hx.matchedAt,
            freshMs: rH.d
          }
        },
        pageReady: Xi,
        onFailure: (xx, Hx) => {
          null === tx && function(xx, Hx) {
            (0, or.reportPageJoinFailure)(xx, jJ, Hx)
          }(xx, {
            sinceJoinStartMs: Hx,
            game: cx
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => xx.userContext.invalidateTrafficCode(),
        signal: Hx
      });
      switch (Sx.kind) {
        case "joined":
          if (Jx) {
            setTimeout((() => {
              sx.ready()
            }), 0);
            const {
              game: xx
            } = Sx;
            (0, ox.p)((() => {
              xx.endJoinAd() && ((0, Ix.v)(), sx.adEnded())
            }))
          }
          return ci || (ci = !0, (0, lx.d)()), Ki ? (Si(hx.k.CONNECT_TO_GAME_SERVER), Si(hx.k.SHADER_PACK), function() {
            var xx, Hx;
            return null !== (xx = null === (Hx = BJ) || void 0 === Hx ? void 0 : Hx.runsInJoinedGame()) && void 0 !== xx && xx
          }() && (0, nx.i)(xx.userContext, cx).catch((xx => {
            console.error("Failed to report the shader pack session", xx)
          })), function() {
            const xx = function() {
              var xx, Hx;
              return null !== (xx = null === (Hx = BJ) || void 0 === Hx ? void 0 : Hx.couldntRunInJoinedGame()) && void 0 !== xx ? xx : null
            }();
            null !== xx && (0, nx.e)(xx)
          }(), Kx.e.value(void 0)) : fi("The server ended the game as it joined");
        case "failed":
          if (!Sx.reloading) {
            if (null !== tx) return tx;
            if ((Sx.error instanceof HH.m || Sx.error instanceof HH.d) && Sx.error.code === rx.e.serverUpdating.code) {
              if (Hx.aborted) return fi("Left the game while it loaded");
              const {
                gameNameWithVariation: xx,
                lobbyName: Ox
              } = (0, ix.c)();
              return ii(xx, Ox), fi("The server is updating")
            }
            return Sx.error instanceof DH.c ? Kx.e.errorWithCode(Sx.error.messageKey, hx.k.SHADER_PACK, {
              severity: "medium"
            }) : Kx.e.errorWithCode(function(xx) {
              if (xx instanceof HH.u || xx instanceof Ux.e) return xx.message;
              if (ji(xx)) return (0, xH.i)(xx.code, xx.serverText);
              return xH.c
            }(Sx.error), hx.k.CONNECT_TO_GAME_SERVER, {
              error: Ni(Sx.error) ? Sx.error : void 0,
              severity: Ai(Sx.error),
              gameServerUnreachable: (0, OH.c)(Sx.error),
              joinFailure: (0, OH.f)(Sx.error),
              rematch: (0, Ex.d)(Sx.error),
              gameRefused: (0, Rx.e)(Sx.error)
            })
          }
          return fi("Reloading into the new build");
        case "stopped":
          return fi("The game client stopped, and shows why");
        case "rH":
          return fi("Left the game while it loaded")
      }
    }

    function ji(xx) {
      return xx instanceof HH.m || xx instanceof HH.d && "attach" !== xx.stage
    }

    function Ni(xx) {
      return !(xx instanceof HH.u) && !ji(xx) && void 0 === (0, OH.c)(xx)
    }

    function Ai(xx) {
      return ji(xx) ? xx instanceof HH.d && (0, xH.e)(xx.code).requiresRefresh ? "medium" : "low" : Ni(xx) || xx instanceof HH.u ? "medium" : "low"
    }

    function fi(xx) {
      return Kx.e.errorWithCode(xx, hx.k.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        rH: !0
      })
    }
    class Ti {
      leave(xx) {
        if ((0, qx.b)()) {
          var Hx, Ox;
          if ((0, cx.b)()) return;
          (0, Xx.c)(!0 === (null === (Hx = (0, qx.h)()) || void 0 === Hx || null === (Ox = Hx.currentViewer) || void 0 === Ox ? void 0 : Ox.unsavedChanges), xx)
        } else this.leaveLive()
      }
      leaveLive() {
        var xx;
        vo && (null === (xx = vD()) || void 0 === xx || xx.endGamePack());
        if (!Ki) return;
        Ki = !1, (0, ex.h)();
        try {
          var Hx;
          null === (Hx = (0, Vx.q)()) || void 0 === Hx || Hx.clearWasmCameraScreen()
        } catch (rx) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", rx)
        }
        const {
          gameNameWithVariation: Ox
        } = (0, ix.c)();
        try {
          KD()
        } finally {
          (0, ix.p)({
            websocketUrl: null
          }), tx.j.ao("leaveGame", {
            gameNameWithVariation: Ox
          }), (0, Dx.N)()
        }
      }
      isReplay() {
        return (0, qx.b)()
      }
    }
  },
  43533: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      d: () => rx,
      e: () => Jx,
      h: () => cx
    });
    const rx = 12e4,
      Kx = 3e4,
      hx = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: xx => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", xx), () => {
          document.removeEventListener("visibilitychange", xx)
        })
      };

    function cx(xx) {
      return `it sent no start within ${Math.round(xx)} ms`
    }
    class Jx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hx;
        this.timeoutMs = xx, this.onTimeout = Hx, this.now = Ox, this.visibility = rx, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = rx.listen((() => {
          this.onVisibility()
        })), rx.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const xx = this.step;
        return null === xx ? 0 : Math.min(this.now() - xx.at, xx.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const xx = this.timeoutMs - this.counted;
        if (xx <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Hx = Math.min(xx, 5e3);
        this.step = {
          at: this.now(),
          ms: Hx
        }, this.arm(Hx, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(xx, Hx) {
        this.timer = setTimeout((() => {
          this.timer = null, Hx()
        }), xx)
      }
    }
  },
  42146: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx
    });
    var rx = Ox(409),
      Kx = Ox(1235);
    const hx = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      cx = new Set(["creativeFlat", "skyGrid"]);

    function Jx(xx) {
      const Hx = (0, rx.Yb)(xx);
      return "greenville" === Hx ? !(0, rx.Sb)(xx) : "classic" !== Hx ? hx.has(Hx) : !(0, Kx.l)(xx) && !cx.has((0, rx.Sb)(xx))
    }
  },
  40090: (xx, Hx, Ox) => {
    function rx(xx) {
      return "string" !== typeof xx || 2 !== xx.length && ":" !== xx[2] ? null : xx[0] + xx[1]
    }
    Ox.d(Hx, {
      B: () => Ax,
      b: () => Gx,
      d: () => fx,
      f: () => Yx,
      h: () => Wx,
      i: () => Fx,
      l: () => Jx,
      m: () => cx,
      o: () => hx,
      r: () => tx,
      u: () => Mx,
      y: () => Tx
    });
    const Kx = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function hx(xx) {
      if (function(xx) {
          for (let Hx = 0; Hx < Kx.length; Hx++)
            if (xx === Kx[Hx]) return !0;
          return !1
        }(xx)) return !1;
      const Hx = rx(xx);
      return "op" === Hx || "ep" === Hx || "wi" === Hx || "pp" === Hx || "fp:call" === xx || "fp:t" === xx
    }

    function cx(xx) {
      return "fp" === rx(xx) && !hx(xx)
    }

    function Jx(xx) {
      if ("string" !== typeof xx) return !1;
      return "o" === xx[0] && "p" === xx[1] && (2 === xx.length || ":" === xx[2]) || "fp:call" === xx || "2" === xx || "t" === xx || "a" === xx
    }

    function tx(xx, Hx) {
      return `~${function(xx){return xx.length<2?xx:":"===xx[1]?xx[0]:xx[0]+xx[1]}(Hx)}~${xx}`
    }
    const Sx = 200;

    function Dx(xx) {
      let Hx = xx.length - 1;
      for (let Ox = 0; Ox < 2; Ox++) {
        const Ox = Hx;
        for (; Hx >= 0 && xx[Hx] >= "0" && xx[Hx] <= "9";) Hx--;
        if (Hx < 0 || Hx === Ox || ":" !== xx[Hx]) return -1;
        Hx--
      }
      return Hx + 1
    }

    function ox(xx) {
      return "unknown" === xx || Dx(xx) >= 0
    }

    function ix(xx, Hx) {
      return xx[Hx] >= "\ud800" && xx[Hx] <= "\udbff" && Hx + 1 < xx.length && xx[Hx + 1] >= "\udc00" && xx[Hx + 1] <= "\udfff" ? 2 : 1
    }

    function Xx(xx, Hx, Ox) {
      return 2 === Ox ? 4 : xx[Hx] <= "\x7f" ? 1 : xx[Hx] <= "\u07ff" ? 2 : 3
    }

    function Ix(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      for (; rx < Hx;) {
        const Hx = ix(xx, rx),
          Kx = Xx(xx, rx, Hx);
        if (Kx > Ox) break;
        Ox -= Kx, rx += Hx
      }
      return rx
    }

    function jx(xx, Hx) {
      let Ox = Hx + 8;
      if (Hx < xx.length && "-" === xx[Hx]) Ox = Hx + 1;
      else
        for (let rx = Hx; rx < Ox; rx++)
          if (rx >= xx.length || !(xx[rx] >= "0" && xx[rx] <= "9" || xx[rx] >= "a" && xx[rx] <= "f")) return -1;
      return Ox < xx.length && " " === xx[Ox] ? Ox + 1 : -1
    }

    function Nx(xx, Hx) {
      const Ox = jx(xx, Hx),
        rx = Ox < 0 ? -1 : jx(xx, Ox);
      return rx < 0 ? null : {
        script: Ox,
        where: rx
      }
    }

    function Ax(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof xx) return "t";
      const Ox = Nx(xx, 0);
      if (null === Ox || xx.length - Ox.where > Sx) return "t";
      let rx = "";
      for (let Sx = Ox.where; Sx < xx.length; Sx++) rx += xx[Sx];
      if (!ox(rx)) return "t";
      let Kx = 2;
      for (let Sx = 0; Sx < xx.length;) {
        const Hx = ix(xx, Sx);
        Kx += Xx(xx, Sx, Hx), Sx += Hx
      }
      if (Kx <= Hx) return `t ${xx}`;
      const hx = Dx(xx),
        cx = Hx - 2 - (xx.length - hx);
      if (cx < Ox.where) return "t";
      const Jx = Ix(xx, hx, cx);
      let tx = "t ";
      for (let Sx = 0; Sx < Jx; Sx++) tx += xx[Sx];
      for (let Sx = hx; Sx < xx.length; Sx++) tx += xx[Sx];
      return tx
    }
    const fx = 62;

    function Tx(xx) {
      let Hx = "so:";
      const Ox = Ix(xx, xx.length, fx - Hx.length);
      for (let rx = 0; rx < Ox; rx++) Hx += xx[rx];
      return Hx
    }
    const ax = "BABYLON ",
      Px = "DECODE ",
      zx = "BABYLON@ ";

    function Wx(xx) {
      return Tx(ax + xx)
    }

    function Yx(xx, Hx) {
      return Tx(zx + xx + " " + Hx)
    }

    function Fx(xx) {
      return Tx(Px + xx)
    }
    const ux = "@",
      dx = 5,
      Gx = 2,
      bx = fx - 8;

    function Mx(xx, Hx, Ox) {
      if ("string" !== typeof Hx || 0 === Hx.length) return 0;
      let rx = 0;
      for (let hx = 0; hx < Hx.length && rx < dx; rx++) hx = Ix(Hx, Hx.length, bx, hx);
      let Kx = 0;
      for (let hx = 0; hx < rx; hx++) {
        const cx = Ix(Hx, Hx.length, bx, Kx);
        let Jx = `so:${ux}${xx}${hx}${rx} `;
        for (let xx = Kx; xx < cx; xx++) Jx += Hx[xx];
        Ox[hx] = Jx, Kx = cx
      }
      return rx
    }
  },
  43462: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    const rx = {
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
  41123: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(2671);
    const Kx = ["none", "idle", "now"];

    function hx() {
      const xx = () => (0, rx.B)();
      return {
        memoryBytes: () => (0, rx.t)().buffer.byteLength,
        reserveUpFront: Hx => xx().ES(Hx),
        reserveAhead: Hx => xx().PS(Hx),
        setCeiling: Hx => {
          xx().US(Hx)
        },
        lowWater: () => Kx[xx().AS()] ?? "none",
        stats: () => function(xx) {
          const Hx = new Uint32Array((0, rx.t)().buffer, xx, 17),
            Ox = xx => Hx[xx] ?? 0,
            Kx = xx => ({
              upFront: Ox(xx),
              ahead: Ox(xx + 1),
              onDemandInFrame: Ox(xx + 2),
              onDemand: Ox(xx + 3)
            });
          return {
            memoryBytes: Ox(0),
            initialBytes: Ox(1),
            liveBytes: Ox(2),
            peakLiveBytes: Ox(3),
            headroomBytes: Ox(4),
            unusedBytes: Ox(5),
            ceilingBytes: Ox(6),
            reservesRefused: Ox(7),
            grows: Kx(8),
            grownBytes: Kx(12),
            allocationsRefused: Ox(16)
          }
        }(xx().HD()),
        takeBallast: () => xx().FD(),
        takePressure: () => xx().Do()
      }
    }
  },
  6243: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => cx,
      j: () => rx,
      k: () => jx,
      l: () => ox,
      m: () => Kx,
      q: () => hx,
      s: () => Sx,
      t: () => Dx,
      u: () => ix
    });
    const rx = 5;

    function Kx(xx) {
      return xx === rx
    }

    function hx(xx) {
      return [...xx.features]
    }
    const cx = 262144,
      Jx = 256,
      tx = 256;

    function Sx(xx) {
      if ("object" !== typeof xx || null === xx || Array.isArray(xx)) return "The pack has no files.";
      const Hx = [];
      for (const [Ox, rx] of Object.entries(xx)) {
        if ("string" !== typeof rx) return `${Ox} isn't text.`;
        Hx.push({
          path: Ox,
          source: rx
        })
      }
      return Hx.sort(((xx, Hx) => ox(xx.path, Hx.path))),
        function(xx) {
          if (0 === xx.length) return "The pack has no .wgsl files.";
          if (xx.length > Jx) return `The pack has more than ${Jx} .wgsl files.`;
          const Hx = new Set;
          for (const {
              path: Ox
            }
            of xx) {
            const xx = Xx(Ox);
            if (null !== xx) return xx;
            if (Hx.has(Ox)) return `The pack has two files at ${Ox}.`;
            Hx.add(Ox)
          }
          return ix(xx) > cx ? `The pack's .wgsl files are over ${cx/1024} KB in total.` : null
        }(Hx) ?? Hx
    }

    function Dx(xx) {
      const Hx = {};
      for (const Ox of xx) Hx[Ox.path] = Ox.source;
      return Hx
    }

    function ox(xx, Hx) {
      return xx < Hx ? -1 : xx > Hx ? 1 : 0
    }

    function ix(xx) {
      const Hx = new TextEncoder;
      let Ox = 0;
      for (const {
          source: rx
        }
        of xx) Ox += Hx.encode(rx).byteLength;
      return Ox
    }

    function Xx(xx) {
      if (!xx.toLowerCase().endsWith(".wgsl")) return `${xx} isn't a .wgsl file.`;
      if (xx.length > tx) return `A file path is over ${tx} characters.`;
      if (xx.includes("\\") || /[\u0000-\u001f]/.test(xx)) return `${xx} isn't a valid file path.`;
      return xx.split("/").some((xx => "" === xx || "." === xx || ".." === xx)) ? `${xx} isn't a valid file path.` : null
    }
    const Ix = /^(.*)\[rot\[([1-4])$/;

    function jx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const rx = new Map;
      Hx.forEach(((xx, Hx) => {
        let {
          numAnimStates: Ox,
          animStartIdx: Kx
        } = xx;
        for (let hx = 1; hx < Ox; hx++) rx.set(Kx + hx - 1, Hx)
      }));
      const Kx = Object.entries(xx),
        hx = new Map;
      for (const [jx, Nx] of Kx) {
        const xx = Ix.exec(jx);
        "1" === xx?.[2] && hx.set(xx[1], Nx + 1)
      }
      const cx = xx => {
          const Hx = Ix.exec(xx);
          return Hx && hx.has(Hx[1]) ? {
            root: Hx[1],
            rotation: Number(Hx[2]) - 1
          } : null
        },
        Jx = new Set(Kx.map((xx => {
          let [Hx] = xx;
          return cx(Hx)?.root ?? Hx
        }))),
        tx = (xx, Ox) => {
          const rx = xx.replace(/_?0$/, "");
          return (Hx[Ox]?.numAnimStates ?? 0) > 1 && !Jx.has(rx) ? rx : xx
        },
        Sx = new Map;
      for (const [Ix, jx] of Kx) Sx.set(jx, tx(cx(Ix)?.root ?? Ix, jx));
      const Dx = Kx.reduce(((xx, Hx) => {
          let [, Ox] = Hx;
          return Math.max(xx, Ox + 1)
        }), 0),
        ox = Array.from({
          length: Dx
        }, ((xx, Hx) => ({
          id: Hx + 1,
          rotation: 0
        }))),
        ix = new Map,
        Xx = new Map;
      for (const [Ix, jx] of Kx) {
        const xx = cx(Ix),
          Hx = rx.get(jx);
        if (void 0 !== Hx) {
          const Ox = Sx.get(Hx);
          Xx.set(Ix, {
            name: Ix,
            texture: Ox,
            kind: "frame"
          }), xx && !Xx.has(xx.root) && Xx.set(xx.root, {
            name: xx.root,
            texture: Ox,
            kind: "frame"
          });
          continue
        }
        const Ox = Sx.get(jx),
          Kx = xx?.root ?? Ix;
        if (Ox !== Kx && Xx.set(Kx, {
            name: Kx,
            texture: Ox,
            kind: "frame"
          }), xx) {
          const Hx = hx.get(xx.root);
          ox[jx] = {
            id: Hx,
            rotation: xx.rotation
          }, ix.set(Ox, Hx), Xx.set(Ix, {
            name: Ix,
            texture: Ox,
            kind: "rotation"
          })
        } else ix.set(Ox, jx + 1)
      }
      for (const Ix of ix.keys()) Xx.delete(Ix);
      for (const [Ix, jx] of Ox) {
        const xx = ix.get(jx);
        void 0 === xx || ix.has(Ix) || (ix.set(Ix, xx), Xx.delete(Ix))
      }
      return {
        named: [...ix].sort(((xx, Hx) => {
          let [Ox] = xx, [rx] = Hx;
          return Ox < rx ? -1 : Ox > rx ? 1 : 0
        })).map((xx => {
          let [Hx, Ox] = xx;
          return {
            name: Hx,
            id: Ox
          }
        })),
        aliases: [...Xx.values()],
        layers: ox
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);