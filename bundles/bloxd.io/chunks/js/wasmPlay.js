export const id = 77;
export const ids = [77, 133, 134, 155];
export const modules = {
  41799: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      g: () => ws
    });
    const Ts = "The world isn't loaded, so no blocks can be seen.",
      ws = "The world isn't loaded, so nothing in it can be seen."
  },
  5795: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us
    });
    var Ts = fs(20),
      ws = fs(28),
      Ds = fs(1369),
      Ks = fs(4071);
    const ls = 3e4,
      Fs = 1e3;

    function vs() {
      return "visible" === document.visibilityState && "inGame" === Ts.d.get("gameState") && (0, Ds.q)()
    }

    function Us(ss, Qs) {
      (0, Ks.p)() || function(ss, Qs, fs) {
        let Ts = 0;
        const ws = setInterval((() => {
          Qs() && (Ts += Fs, Ts >= ss && (clearInterval(ws), fs()))
        }), Fs)
      }(ls, vs, (() => {
        Qs().then((() => {
          ss(`saved for the player after ${ls/1e3} s of play`), (0, Ks.B)(), ws.k.oU("chat", {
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
  35558: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(Qs * ss.length))]
    }

    function ws(ss) {
      return ss.toFixed(1)
    }
    fs.d(Qs, {
      d: () => ws,
      h: () => Ts
    })
  },
  39950: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      f: () => Us,
      h: () => Ns,
      k: () => ns,
      m: () => es
    });
    var Ts = fs(5795),
      ws = fs(35558),
      Ds = fs(4071);
    const Ks = 20,
      ls = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "gH", "jobMs"];

    function Fs(ss) {
      return [...ss].sort(((ss, Qs) => ss - Qs))
    }
    const vs = [];

    function Us(ss, Qs, fs) {
      return `${ss},${Qs},${fs}`
    }
    class Hs {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ss, Qs) {
        var fs;
        const Ts = null !== (fs = this.pending.get(ss)) && void 0 !== fs ? fs : [];
        Ts.push({
          editAt: Qs,
          meshJobId: 0
        }), this.pending.set(ss, Ts)
      }
      frame(ss) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ss - this.lastFrameAt)), this.lastFrameAt = ss, this.frames++, ss - this.windowStart >= 1e3 && this.summarise(ss)
      }
      sent(ss, Qs, fs, Ts, ws, Ds, Ks) {
        this.jobs.set(Qs, {
          sentAt: Ks,
          receivedAt: 0,
          ahead: fs,
          inFlight: Ts,
          gH: ws,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, fs), this.maxCapacity = Math.max(this.maxCapacity, ws);
        for (const Fs of null !== (ls = this.pending.get(ss)) && void 0 !== ls ? ls : []) {
          var ls;
          Ds.includes(Fs.meshJobId) || (Fs.meshJobId = Qs)
        }
      }
      received(ss, Qs, fs) {
        const Ts = this.jobs.get(ss);
        void 0 !== Ts && (this.roundTrips.push(fs - Ts.sentAt), Ts.receivedAt = fs, Ts.jobMs = Qs)
      }
      failed(ss) {
        this.jobs.delete(ss)
      }
      reassign(ss, Qs, fs) {
        this.jobs.delete(Qs);
        for (const ws of null !== (Ts = this.pending.get(ss)) && void 0 !== Ts ? Ts : []) {
          var Ts;
          ws.meshJobId === Qs && (ws.meshJobId = fs)
        }
      }
      applied(ss, Qs, fs) {
        const Ts = this.jobs.get(Qs);
        this.jobs.delete(Qs), void 0 !== Ts && this.show(ss, Ts, fs, (ss => ss.meshJobId === Qs))
      }
      emptied(ss, Qs) {
        const fs = {
          sentAt: Qs,
          receivedAt: Qs,
          ahead: 0,
          inFlight: 0,
          gH: 0,
          jobMs: 0
        };
        this.show(ss, fs, Qs, (() => !0))
      }
      show(ss, Qs, fs, Ts) {
        const ws = this.pending.get(ss);
        if (!ws) return;
        const Ds = ws.filter((ws => !Ts(ws) || (this.record(ss, ws.editAt, Qs, fs), !1)));
        Ds.length > 0 ? this.pending.set(ss, Ds) : this.pending.delete(ss)
      }
      KH(ss) {
        this.reported += ss, this === Bs && this.reported >= Ks && null !== Os && (Os(), Os = null)
      }
      record(ss, Qs, fs, Ts) {
        const ws = {
          totalMs: Ts - Qs,
          slotMs: fs.sentAt - Qs,
          workerMs: fs.receivedAt - fs.sentAt,
          applyMs: Ts - fs.receivedAt,
          ahead: fs.ahead,
          inFlight: fs.inFlight,
          gH: fs.gH,
          jobMs: fs.jobMs
        };
        if (this.edits[this.nextEdit] = ws, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(ws.totalMs), this.KH(1), ws.totalMs < 100 || ++this.outliers > 5) return;
        const Ks = ss => Math.round(ss);
        (0, Ds.j)("remesh", `slow edit (${ss}) shown in ${Ks(ws.totalMs)} ms: slot ${Ks(ws.slotMs)}, worker ${Ks(ws.workerMs)} (${ws.ahead} ahead, ${ws.inFlight}/${ws.gH} in flight; job ${Ks(ws.jobMs)}), apply ${Ks(ws.applyMs)}`)
      }
      summarise(ss) {
        const Qs = (ss - this.windowStart) / 1e3;
        for (const [fs, Ts] of this.pending) {
          const Qs = Ts.filter((Qs => ss - Qs.editAt <= 1e4));
          this.gaveUp += Ts.length - Qs.length, this.KH(Ts.length - Qs.length), Qs.length > 0 ? this.pending.set(fs, Qs) : this.pending.delete(fs)
        }
        for (const [fs, Ts] of this.jobs) ss - Ts.sentAt > (Ts.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(fs);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const ss = Fs(this.roundTrips),
            fs = Fs(this.windowEdits),
            Ts = Math.max(0, this.outliers - 5);
          (0, Ds.j)("remesh", `${Math.round(this.frames/Qs)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,ws.h)(ss,.5))} max ${Math.round((0,ws.h)(ss,1))} ms | ${fs.length} edits shown, p50 ${Math.round((0,ws.h)(fs,.5))} max ${Math.round((0,ws.h)(fs,1))} ms${Ts>0?`, ${Ts} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = ss, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ss = ls.map((ss => {
          const Qs = Fs(this.edits.map((Qs => Qs[ss])));
          return `${ss}: p50 ${Math.round((0,ws.h)(Qs,.5))} p90 ${Math.round((0,ws.h)(Qs,.9))} max ${Math.round((0,ws.h)(Qs,1))}`
        }));
        return [`${this.edits.length} edits`, ...ss].join("\n")
      }
      dump() {
        const ss = this.edits.map((ss => ls.map((Qs => Math.round(10 * ss[Qs]) / 10)).join(",")));
        return [this.stats(), ls.join(","), ...ss].join("\n")
      }
    }
    class as {
      constructor(ss, Qs) {
        this.log = ss, this.Ca = Qs
      }
      edit(ss, Qs, fs) {
        const [Ts, ws, Ds] = this.Ca.tH.QDs(ss, Qs, fs), Ks = this.Ca.tH.AA.MA(Ts, ws, Ds);
        Ks && Ks.BA && this.log.edit(Us(Ts, ws, Ds), performance.now())
      }
      sent(ss, Qs, fs, Ts, ws) {
        this.log.sent(Us(ss.i, ss.j, ss.k), Qs, fs, Ts, ws, vs, performance.now())
      }
      received(ss) {
        this.log.received(ss.meshJobId, ss.jobMs, performance.now())
      }
      failed(ss) {
        this.log.failed(ss)
      }
      applied(ss, Qs) {
        this.log.applied(Us(ss.i, ss.j, ss.k), Qs, performance.now())
      }
    }
    let Bs = null,
      Os = null,
      As = !1,
      Ms = null;

    function ys() {
      return new Promise((ss => {
        null !== Bs && Bs.reported >= Ks ? ss() : Os = ss
      }))
    }

    function es() {
      const ss = new Hs;
      return Bs = ss, (0, Ds.h)("remesh", (() => ss.dump())), (0, Ds.b)("remeshStats", (() => {
        console.log(ss.stats())
      })), As || (As = !0, (0, Ts.b)((ss => {
        (0, Ds.j)("remesh", ss)
      }), ys)), ss
    }

    function ns(ss) {
      const Qs = es();
      Ms = new as(Qs, ss), ss.Dk.meshProbe = Ms, ss.on("beforeRender", (() => {
        Qs.frame(performance.now())
      }))
    }

    function Ns(ss, Qs, fs) {
      var Ts;
      null === (Ts = Ms) || void 0 === Ts || Ts.edit(ss, Qs, fs)
    }
  },
  35594: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    const Ts = new Set(["chunkBorders"])
  },
  38786: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      f: () => Ts
    });
    const Ts = 3,
      ws = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  35797: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      h: () => ws,
      i: () => Hs
    });
    var Ts = fs(1721);

    function ws(ss) {
      var Qs;
      return {
        ...ls.store,
        yaw: ls.store.yaw + (null !== (Qs = Ts.e[ss].previewYaw) && void 0 !== Qs ? Qs : 0)
      }
    }
    const Ds = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Ks = {
        ...Ds,
        radius: 33,
        target: [0, 3.9, 0]
      },
      ls = {
        player: Ds,
        store: Ks,
        showcase: {
          ...Ks,
          target: [0, 1.9, 0]
        }
      };

    function Fs(ss, Qs) {
      ss instanceof Promise ? ss.then(Qs).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Qs(ss)
    }
    class vs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Fs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Qs;
        this.view = ss, null === (Qs = this.opened) || void 0 === Qs || Qs.show(ss)
      }
      resize(ss, Qs) {
        var fs;
        this.size = {
          width: ss,
          height: Qs
        }, null === (fs = this.opened) || void 0 === fs || fs.resize(ss, Qs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class Us {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Fs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.opened) || void 0 === Qs ? void 0 : Qs.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Qs) {
        var fs;
        null === (fs = this.opened) || void 0 === fs || fs.setCosmetic(ss, Qs)
      }
      setNametag(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.setNametag(ss)
      }
      playEmote(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.playEmote(ss)
      }
      setOrbit(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Qs;
        await this.ready, await (null === (Qs = this.opened) || void 0 === Qs ? void 0 : Qs.untilDrawn(ss))
      }
      resize() {
        for (var ss, Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        this.size = fs, null === (ss = this.opened) || void 0 === ss || ss.resize(...fs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Hs = new class {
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
        return new vs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new vs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new vs(this.current().openMobLineup(ss))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Qs) {
        return new Us(this.current().openCharacter(ss, Qs))
      }
    }
  },
  6171: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts.l,
      e: () => ws,
      h: () => Ts.r
    });
    var Ts = fs(6175);
    const ws = [!1, !0].flatMap((ss => ["terrain", "liquid", "model"].map((Qs => ({
      strict: ss,
      program: Qs
    })))))
  },
  41284: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      ShaderPackPage: () => Fs,
      harnessShaderPackMode: () => as,
      setHarnessUrlShaderPack: () => Hs,
      shaderPackPage: () => Us
    });
    var Ts = fs(101),
      ws = fs(34),
      Ds = (fs(4961), fs(6171), fs(4952)),
      Ks = fs(7827);
    fs(7797);
    const ls = {
      status: "none"
    };
    class Fs {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
      }
      preload() {
        if (null === this.stored) {
          if ((0, Ds.h)(Ts.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), vs().then((ss => {
            ss && ws.k.removeItem(Ds.d)
          })), this.stored;
          this.prefetchHint() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, Ds.g)(Ts.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const ss = await this.load();
        return "active" === ss.status ? ss.pack : null
      }
      load() {
        return this.pagePack ??= this.read().catch((ss => (console.error("Failed to load the shader pack", ss), ls))).then((ss => (this.resolved ??= ss, ss))), this.pagePack
      }
      hasNone() {
        var ss;
        return "none" === (null === (ss = this.resolved) || void 0 === ss ? void 0 : ss.status)
      }
      block(ss) {
        this.resolved = {
          status: "blocked",
          messageKey: ss,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      compiler() {
        return this.compiling ??= Promise.all([fs.e(92), fs.e(153), fs.e(159)]).then((() => fs(54591))).then((ss => (ss.prefetchCompiler(), ss))), this.compiling
      }
      async readStored() {
        const ss = await vs();
        return ss && this.compiler().then((ss => ss.reconcileHint())).catch((ss => {
          console.error("Failed to correct the shader pack hint", ss)
        })), ss
      }
      async read() {
        const ss = await this.preload();
        return ss ? (await this.compiler()).compilePagePack(ss) : ls
      }
    }
    async function vs() {
      if (!(0, Ds.k)(Ts.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const ss = await (0, Ks.e)(!0);
        return ss || ws.k.setItem(Ds.d, !1), ss
      } catch (ss) {
        return console.error("Failed to read the stored shader pack", ss), ws.k.removeItem(Ds.d), null
      }
    }
    const Us = new Fs;

    function Hs(ss, Qs) {}

    function as() {
      return null
    }
  },
  41322: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Hs,
      g: () => as
    });
    var Ts = fs(155),
      ws = fs(179),
      Ds = fs(1644),
      Ks = fs(1949),
      ls = fs(1653),
      Fs = fs(38565),
      vs = fs(701),
      Us = fs(41284);

    function Hs(ss) {
      (0, Ks.reportClientError)("matchmake_failed", ss, Ts.h[Ts.h.SHADER_PACK])
    }
    async function as(ss, Qs) {
      var fs;
      const Ts = null === (fs = await Us.shaderPackPage.preload()) || void 0 === fs ? void 0 : fs.listing,
        Ks = (0, Fs.d)();
      Ts && null !== Ks && await ls.c.reportShaderPackSession(ss, {
        packId: Ts.packId,
        sourceHash: Ts.sourceHash,
        game: (0, Ds.c)(Qs, ws.A, "other"),
        playSessionId: Ks,
        visitSessionId: (0, vs.getVisitSessionId)()
      })
    }
  },
  7827: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      e: () => Ds
    });
    var Ts = fs(34);
    const ws = "shaderPack";
    async function Ds() {
      var ss;
      let Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ss = await Ts.g.getItem(ws, Qs)) && void 0 !== ss ? ss : null
    }
  },
  7797: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      loadShaderPackTextures: () => Ks,
      shaderPackTextures: () => ls
    });
    var Ts = fs(6175);
    let ws = null,
      Ds = null;

    function Ks() {
      return Ds ??= Promise.all([fs.e(86), fs.e(215)]).then((() => fs(42886))).then((ss => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Qs,
          textureNameToIndex: fs,
          textureAnimationData: Ds
        } = ss;
        return ws ??= (0, Ts.m)(fs, Ds, Qs), ws
      })), Ds
    }

    function ls() {
      if (null === ws) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return ws
    }
  },
  35648: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(1384);

    function ws() {
      var ss, Qs;
      return null !== (ss = null === (Qs = screen.orientation) || void 0 === Qs ? void 0 : Qs.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ds = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && ws() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = ws(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Ts.NA)(new Error("Game view size held for 60 s"))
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
        let Qs = !1;
        return () => {
          if (Qs && this.isHeld()) return null;
          const fs = ss();
          return Qs ||= null !== fs, fs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  10391: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      i: () => ws
    });
    let Ts = Promise.resolve();

    function ws(ss) {
      Ts = ss
    }

    function Ds() {
      return Ts
    }
  },
  43218: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      f: () => vs,
      j: () => Fs
    });
    var Ts = fs(1932);
    const ws = 33177600,
      Ds = 3e4;
    let Ks = !1;

    function ls(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: ls = 1,
        type: Fs = "image/png",
        quality: vs
      } = Ts;
      return ss.nH() ? Ks ? Promise.reject(new Error("A screenshot is already being taken")) : (Ks = !0, new Promise(((Ts, Us) => {
        let Hs, as = 2,
          Bs = null;
        const Os = () => {
          var Qs;
          Ks = !1, null === (Qs = Bs) || void 0 === Qs || Qs(), clearTimeout(Hs);
          try {
            ss.restoreSize()
          } catch (fs) {
            console.error("A screenshot couldn't size the canvas back", fs)
          }
        };
        Hs = setTimeout((() => {
          Os(), Us(new Error("No frame was drawn to capture"))
        }), Ds);
        try {
          const Ts = function(ss, Qs, fs) {
            const Ts = Math.max(1, ss),
              Ds = Math.max(1, Qs),
              Ks = Math.min(1, fs / Math.max(Ts, Ds), Math.sqrt(ws / (Ts * Ds)));
            return {
              width: Math.max(1, Math.floor(Ts * Ks)),
              height: Math.max(1, Math.floor(Ds * Ks))
            }
          }(Qs, fs, ss.maxTextureSize);
          ss.resize(Ts.width, Ts.height, ls * Ts.width / Math.max(1, Qs))
        } catch (As) {
          return Os(), void Us(As)
        }
        Bs = ss.onFrameDrawn((() => {
          if (as--, as > 0) return;
          const {
            canvas: Qs
          } = ss, fs = {
            width: Qs.width,
            height: Qs.height
          };
          try {
            "toBlob" in Qs ? Qs.toBlob((ss => {
              ss ? Ts({
                blob: ss,
                ...fs
              }) : Us(new Error("The canvas gave no image"))
            }), Fs, vs) : Qs.convertToBlob({
              type: Fs,
              quality: vs
            }).then((ss => {
              Ts({
                blob: ss,
                ...fs
              })
            }), Us)
          } catch (As) {
            Us(As)
          } finally {
            Os()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function Fs(ss) {
      return ss.nH() ? new Promise(((Qs, fs) => {
        let Ts;
        const ws = ss.onFrameDrawn((() => {
          ws(), clearTimeout(Ts), createImageBitmap(ss.canvas).then(Qs, fs)
        }));
        Ts = setTimeout((() => {
          ws(), fs(new Error("No frame was drawn to take"))
        }), Ds)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function vs(ss, Qs, fs) {
      try {
        const ws = await ls(ss, Qs, fs);
        (0, Ts.c)(ws.blob, `bloxd-screenshot-${ws.width}x${ws.height}-${Date.now()}.png`)
      } catch (ws) {
        console.error("Error taking screenshot:", ws)
      }
    }
  },
  39702: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    const Ts = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  41244: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(340),
      ws = fs(128),
      Ds = fs(34);

    function Ks() {
      Ds.k.setItem(Ts.Yb, Ds.k.getItem(Ts.Yb) + 1), (0, ws.is99NightsCrazyGamesBundle)() && Ds.k.setItem(Ts.Wb, Ds.k.getItem(Ts.Wb) + 1)
    }
  },
  35618: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      g: () => ws
    });
    let Ts = null;

    function ws() {
      Ts = performance.now()
    }

    function Ds() {
      return Ts
    }
  },
  43123: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => ms,
      F: () => rs,
      G: () => qs,
      J: () => ts,
      K: () => bs,
      M: () => gs,
      P: () => Is,
      b: () => Ws,
      e: () => Vs,
      f: () => Ls,
      g: () => Xs,
      k: () => ds,
      m: () => Zs,
      o: () => is,
      r: () => us,
      u: () => xs,
      v: () => ps,
      z: () => os
    });
    var Ts = fs(1544),
      ws = fs(28),
      Ds = fs(1369),
      Ks = fs(3480),
      ls = fs(5950),
      Fs = fs(5913),
      vs = fs(4935);
    let Us, Hs = !1,
      as = !1,
      Bs = !1,
      Os = !1;
    const As = 1300,
      Ms = 3e3;
    let ys = 0,
      es = !1,
      ns = !1,
      Ns = 0;
    const cs = 2;
    let Gs = !1,
      Cs = !1;
    const ks = new Set,
      hs = new Set;

    function Zs() {
      return Hs
    }

    function Ls() {
      return ns
    }

    function ds() {
      return Cs
    }

    function ts() {
      return (0, Ds.q)() && !Cs
    }

    function rs(ss) {
      let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss !== Cs) {
        Cs = ss;
        for (const ss of [...hs]) ss(Cs);
        Qs && gs()
      }
    }

    function us(ss) {
      return hs.add(ss), () => {
        hs.delete(ss)
      }
    }

    function Is() {
      (0, ls.h)(Ks.A.Menu, (0, Ds.q)() ? 0 : Ks.A.Menu)
    }

    function ps() {
      ns = !1, Ns = 0, Is(), gs()
    }

    function xs(ss) {
      return ks.add(ss), () => {
        ks.delete(ss)
      }
    }

    function qs(ss) {
      as = !1, ss !== Hs && (Hs = ss, Os = !1, clearTimeout(Us), Bs = !Hs && Gs, Hs ? (es = !1, ns = !1, Ns = 0) : ts() && !Gs && (ns = !0), Gs = !1, Hs && !ts() && Ps(), Ss(), Bs && gs())
    }

    function ms(ss) {
      ss !== es && (es = ss, ss || gs())
    }

    function is() {
      as = !1, Os || !0 !== (0, vs.i)() || (Os = !0, clearTimeout(Us), Us = setTimeout(Es, As))
    }

    function Vs() {
      return (!as || performance.now() - ys > Ms) && (as = (0, Fs.G)().lockPointer(), ys = performance.now()), as
    }

    function Es() {
      zs() && Ys() && Vs()
    }

    function zs() {
      return ts() && !Hs && !es && !(0, Ts.i)()
    }

    function Ys() {
      return Bs && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, vs.b)()
    }

    function gs() {
      ts() ? zs() && !ns && Ys() && Vs() : Hs && !Gs && Ps()
    }

    function bs() {
      ns ? (0, vs.e)() ? Rs() : Ns = cs : gs()
    }

    function Ws() {
      Ns > 0 && 0 === --Ns && Rs()
    }

    function Xs() {
      Ns = 0
    }

    function Rs() {
      zs() && !0 === (0, vs.i)() && Vs()
    }

    function Ps() {
      Gs = !0, (0, Fs.G)().unlockPointer()
    }

    function os() {
      as = !1, Bs = !1, Os = !1, clearTimeout(Us), es = !1, ns = !1, Ns = 0, Gs = !1;
      const ss = Hs;
      Hs = !1, ss && Ss()
    }

    function Ss() {
      for (const ss of [...ks]) ss(Hs);
      ws.k.oU("pointerLockUpdate", Hs)
    }
  },
  43104: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => as,
      f: () => ls,
      j: () => Hs,
      k: () => vs,
      o: () => Ks,
      q: () => Us,
      s: () => Fs
    });
    let Ts = null,
      ws = null,
      Ds = null;

    function Ks(ss) {
      Ts = ss
    }

    function ls() {
      return Ts
    }

    function Fs(ss) {
      ws = ss
    }

    function vs() {
      return ws
    }

    function Us(ss) {
      Ds = ss
    }

    function Hs() {
      return Ds
    }

    function as() {
      var ss, Qs;
      return !0 === (null === (ss = ws) || void 0 === ss || null === (Qs = ss.currentViewer) || void 0 === Qs ? void 0 : Qs.inPlayback)
    }
  },
  43044: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Fs
    });
    var Ts = fs(41799),
      ws = fs(38786);

    function Ds(ss) {
      return {
        current: () => ss,
        watch: () => () => {}
      }
    }

    function Ks() {}
    const ls = Object.freeze([0, 0, 0]),
      Fs = {
        states: {
          health: Ds({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Ds({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Ds({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Ds({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Ds({}),
          creativeVisibility: Ds({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Ds(null),
          heldItemAim: Ds({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Ds(!1),
          gliderBoostFuel: Ds(0),
          flight: Ds({
            canFly: !1,
            flying: !1
          }),
          crafting: Ds({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Ds({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Ds({}),
          fullInventory: Ds(!1),
          crosshairTarget: Ds({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Ds(!0),
          freeCamera: Ds({
            allowed: !1,
            movesFly: !1
          }),
          replay: Ds(null),
          replayEdits: Ds(null),
          replayRecorder: Ds(ws.d),
          replayVideoExporting: Ds(!1)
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
          selectHotbarSlot: Ks,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Ks,
          setInventoryOpen: Ks,
          changeIronChestPasskey: Ks,
          dragReplayCamera: Ks,
          applyTemporaryThirdPerson: Ks,
          holdEmoteWheel: Ks,
          recordFlyingMiddleText: Ks,
          focusCrafting: Ks,
          craftRecipe: () => ({
            tl: 0,
            aF: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Ks,
          setShopOpen: Ks,
          buyShopItem: Ks,
          lobbyManage: Ks,
          sendChatMessage: () => !1,
          ignorePlayer: Ks,
          reportPlayer: Ks,
          reportWorldCodeChat: Ks,
          requestDiscordReportKey: Ks,
          reportLobbyOrGame: Ks,
          playEmote: Ks,
          updateMyCosmetic: Ks,
          writeOnBoard: Ks,
          writeBook: Ks,
          writeNameTag: Ks,
          setCustomLobbyBlock: Ks,
          openIronChest: Ks,
          sendCodeCollab: Ks,
          clickCodeBlock: Ks,
          bindCustomButtonKeys: Ks,
          pressCustomButton: Ks,
          moveReplayFreecam: Ks,
          holdReplayFreecamVertical: Ks,
          respawn: Ks,
          wakeUp: Ks,
          requestLeaderboard: Ks,
          completeTask: Ks,
          setServerCookie: Ks,
          answerUiRequest: Ks,
          chooseRewardedAd: Ks,
          setCameraZoom: Ks,
          setFreeCameraMovesFly: Ks,
          setBlockHighlight: Ks,
          setCrosshairInteractPrompt: Ks,
          setLookSensitivity: Ks,
          replayAction: Ks,
          setReplayPlaying: Ks,
          seekReplay: Ks,
          setReplayCameraMode: Ks,
          syncReplayCameraMode: Ks,
          setReplayCameraKeyframe: Ks,
          moveReplayCameraKeyframe: Ks,
          deleteReplayCameraKeyframes: Ks,
          setReplayPlaybackMark: Ks,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Ks,
          exportReplayVideo: Ks,
          toggleRecording: Ks,
          saveClip: Ks,
          setRecorderPrefs: Ks,
          setReplayViewerOpen: Ks
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Ts.e,
          worldCodeAiGameState: () => Ts.g
        },
        lookups: {
          localPos: () => ls,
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
  43053: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;

    function ws(ss) {
      Ts = ss
    }

    function Ds(ss) {
      Ts === ss && (Ts = null)
    }

    function Ks() {
      var ss;
      null === (ss = Ts) || void 0 === ss || ss()
    }
  },
  38678: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Us,
      d: () => as,
      e: () => ys,
      g: () => vs
    });
    var Ts = fs(20),
      ws = fs(3480),
      Ds = fs(3487),
      Ks = fs(3496),
      ls = fs(3648),
      Fs = fs(28);

    function vs(ss, Qs) {
      return (!(0, Ks.e)() || 0 === ss && 0 === Qs) && (0, Ds.x)(ws.g.Joystick, 0, ss, Qs, 0)
    }
    const Us = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Hs(ss) {
      return ss.classList.contains("TouchKeyHit") && Bs() ? null : ss.firstElementChild
    }

    function as(ss) {
      return ss.classList.contains("TouchKeyHit") && !ss.classList.contains("CanvasZone") ? {
        whole: !Bs(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Os(Hs(ss))
      }
    }

    function Bs() {
      return document.documentElement.classList.contains(ls.j)
    }

    function Os(ss) {
      return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
        width: ss.offsetWidth,
        height: ss.offsetHeight
      }
    }

    function As(ss, Qs) {
      const fs = ss => Math.min(65535, Math.round(4 * ss));
      return (fs(ss) | fs(Qs) << 16) >>> 0
    }

    function Ms(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2,
        radius: Math.min(ss.width, ss.height) / 2
      }
    }
    const ys = new class {
      constructor(ss) {
        this.write = ss, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Qs ? this.elements.set(ss, {
          element: Qs,
          hidden: fs
        }) : this.elements.delete(ss), this.measureOne(ss)
      }
      measure() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ss.left, this.canvasTop = ss.top;
        for (const Qs of this.elements.keys()) this.measureOne(Qs)
      }
      hitZone(ss, Qs) {
        let fs = null,
          Ts = 1;
        for (const ws of this.elements.keys()) {
          const Ds = this.shown(ws);
          if (!Ds) continue;
          const {
            rect: Ks,
            element: ls
          } = Ds, Fs = Ms(Ks), vs = Math.max(0, Ks.width / 2 - Fs.radius), Us = Math.max(0, Ks.height / 2 - Fs.radius), as = Math.max(0, Math.abs(ss - Fs.x) - vs), Bs = Math.max(0, Math.abs(Qs - Fs.y) - Us), As = ls.firstElementChild;
          let ys = Math.hypot(as, Bs) / Fs.radius;
          const es = Os(Hs(ls));
          es && (ys = Math.min(ys, Math.max(2 * Math.abs(ss - Fs.x) / es.width, 2 * Math.abs(Qs - Fs.y) / es.height))), ys < Ts && (fs = {
            code: ws,
            element: ls,
            key: As,
            ...Fs
          }, Ts = ys)
        }
        return fs
      }
      measureOne(ss) {
        const Qs = this.shown(ss);
        if (!Qs) return void this.write(ws.g.TouchZone, ss, 0, 0, 0);
        const {
          rect: fs,
          element: Ts
        } = Qs, Ds = Ms(fs);
        this.write(ws.g.TouchZone, ss, Ds.x - this.canvasLeft, Ds.y - this.canvasTop, As(fs.width, fs.height));
        const Ks = Os(Hs(Ts));
        this.write(ws.g.TouchZone, 256 | ss, 0, 0, Ks ? As(Ks.width, Ks.height) : 0)
      }
      shown(ss) {
        const Qs = this.elements.get(ss),
          fs = Ts.d.get("worldPanelHud");
        if (!Qs || Qs.hidden || "none" === fs) return null;
        const ws = Qs.element.getBoundingClientRect();
        return ws.width <= 0 || ws.height <= 0 ? null : {
          rect: ws,
          element: Qs.element
        }
      }
    }(Ds.x);
    (0, Fs.m)(ls.f, (() => {
      ys.measure()
    }))
  },
  43106: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Fs,
      d: () => vs
    });
    var Ts = fs(43110),
      ws = fs(41133),
      Ds = fs(38562),
      Ks = fs(38130),
      ls = fs(38270);
    const Fs = Ts.c.timeForPlayerToConnect - 1e4;
    async function vs(ss, Qs, fs, Ts) {
      let Fs;
      try {
        Fs = await ss.getTrafficCode()
      } catch (Os) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Os), new ls.r(Os)
      }
      const {
        gameNameWithVariation: vs,
        lobbyName: Us
      } = Qs, Hs = () => {
        const Qs = (0, Ds.g)(ss, vs, Us, Fs, (ss => {
          var Qs;
          return null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.isUsingCustomGameTexturePack(ss)) && void 0 !== Qs && Qs
        }));
        Qs.joinOptions.wasmClient = !0;
        const ws = (0, Ks.H)();
        return null !== ws && (Qs.joinOptions.renderBackend = ws), Qs.joinOptions.joinAdHold = Ts, Qs
      }, {
        roomName: as,
        joinOptions: Bs
      } = Hs();
      return {
        endpoint: Qs.endpoint,
        roomName: as,
        joinOptions: Bs,
        session: {
          gameNameWithVariation: vs,
          lobbyName: Us,
          playerDbId: ss.whamm
        },
        optionsAfterRefusal: async Qs => await (0, ws.c)(ss, Qs) ? Hs().joinOptions : null
      }
    }
  },
  6181: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return ws(ss, Qs)
    }

    function ws(ss, Qs) {
      if (ss === Qs) return !0;
      if ("object" !== typeof ss || "object" !== typeof Qs || null === ss || null === Qs || Array.isArray(ss) !== Array.isArray(Qs)) return !1;
      const fs = ss,
        Ts = Qs,
        Ds = Object.keys(fs);
      return Ds.length === Object.keys(Ts).length && Ds.every((ss => Object.prototype.hasOwnProperty.call(Ts, ss) && ws(fs[ss], Ts[ss])))
    }
    fs.d(Qs, {
      d: () => Ts
    })
  },
  43150: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Gs,
      f: () => Ns,
      i: () => As,
      m: () => Os
    });
    var Ts = fs(2021),
      ws = fs(1284),
      Ds = fs(41125),
      Ks = fs(38223),
      ls = fs(38287),
      Fs = fs(38270);
    const vs = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Us = 3,
      Hs = [500, 1500];

    function as(ss) {
      const Qs = new URL(ss);
      return {
        secure: "https:" === Qs.protocol || "wss:" === Qs.protocol,
        host: Qs.host,
        pathname: Qs.pathname.replace(/\/+$/, ""),
        search: Qs.searchParams.toString()
      }
    }

    function Bs(ss, Qs, fs) {
      const {
        secure: Ts,
        host: ws,
        pathname: Ds,
        search: Ks
      } = as(ss);
      return `${Ts?"https":"http"}://${ws}${Ds}/matchmake/${Qs}/${encodeURIComponent(fs)}${Ks?`?${Ks}`:""}`
    }

    function Os(ss, Qs) {
      var fs;
      const Ts = null !== (fs = Qs.protocol) && void 0 !== fs ? fs : "ws";
      if ("ws" !== Ts) throw new Error(`seat reservation asks for the ${Ts} transport`);
      const {
        secure: ws,
        host: Ds,
        pathname: Ks,
        search: ls
      } = as(ss), Fs = new URLSearchParams(ls);
      Fs.append("sessionId", Qs.sessionId), Qs.reconnectionToken && Fs.append("reconnectionToken", Qs.reconnectionToken);
      return `${ws?"wss":"ws"}://${Qs.room.publicAddress||`${Ds}${Ks}`}/${Qs.room.processId}/${Qs.room.roomId}?${Fs.toString()}`
    }
    async function As(ss, Qs, fs) {
      var ls;
      let vs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const as = null !== (ls = vs.sleep) && void 0 !== ls ? ls : Ts.d,
        Os = new ws.c(vs.signal),
        As = new Ks.d((() => {
          (0, ws.g)(Os.controller, new Ks.g("seat"))
        })),
        {
          signal: ns
        } = Os;
      try {
        const Ts = await (0, Ds.g)((() => async function(ss, Qs, fs, Ts) {
          var Ds;
          const {
            signal: Ks,
            sleep: ls
          } = Ts, vs = Bs(ss, "joinOrCreate", Qs), as = JSON.stringify(fs);
          let Os = null;
          for (let Bs = 0; Bs < Us; Bs++) {
            var As;
            if (Bs > 0) await ls(null !== (As = Hs[Bs - 1]) && void 0 !== As ? As : 1500, Ks);
            let ss;
            (0, ws.p)(Ks);
            try {
              ss = await ys(vs, as, Ts)
            } catch (ns) {
              (0, ws.p)(Ks), Os = Ms(ns);
              continue
            }
            const {
              response: Qs,
              answer: fs,
              refusal: Ds,
              lost: Us
            } = ss;
            if (null === Us) {
              if (null !== Ds) throw es(Ds, fs);
              if (Qs.ok && null !== fs && Cs(fs)) return fs;
              Os = new Fs.o(`seat request answered HTTP ${Qs.status}${null===fs?" without JSON":" without a seat"}`, !1, void 0, Qs.status)
            } else Os = Ms(Us.error)
          }
          throw null !== (Ds = Os) && void 0 !== Ds ? Ds : new Fs.o("seat request made no attempt", !1)
        }(ss, Qs, fs, {
          ...vs,
          signal: ns,
          sleep: as
        })), ns, as);
        return As.answered(), Ts
      } finally {
        As.stop(), Os.unfollow()
      }
    }

    function Ms(ss) {
      return new Fs.o(ss instanceof Error ? ss.message : String(ss), !0, ss)
    }
    async function ys(ss, Qs, fs) {
      var Ts;
      const {
        signal: Ds
      } = fs, Ks = null !== (Ts = fs.fetch) && void 0 !== Ts ? Ts : fetch, ls = await Ks(ss, {
        method: "POST",
        headers: {
          ...vs,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Qs,
        credentials: "include",
        signal: Ds
      }), {
        answer: Fs,
        lost: Us
      } = await async function(ss) {
        try {
          const Qs = await ss.json();
          return {
            answer: "object" === typeof Qs && null !== Qs ? Qs : null,
            lost: null
          }
        } catch (Qs) {
          return {
            answer: null,
            lost: Qs instanceof SyntaxError ? null : {
              error: Qs
            }
          }
        }
      }(ls), Hs = null !== Fs && "string" === typeof Fs.error ? Fs.error : null;
      var as;
      null !== Hs && (null === (as = fs.onRefusal) || void 0 === as || as.call(fs));
      return (0, ws.p)(Ds), {
        response: ls,
        answer: Fs,
        refusal: Hs,
        lost: Us
      }
    }

    function es(ss, Qs) {
      return new Fs.j(ss, "number" === typeof(null === Qs || void 0 === Qs ? void 0 : Qs.code) ? Qs.code : 0, (0, ls.h)(ss).text)
    }
    class ns extends Error {
      constructor(ss, Qs) {
        super(ss), this.code = Qs, this.name = "SeatHttpError"
      }
    }
    async function Ns(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: ws,
        answer: Ds,
        refusal: Ks,
        lost: ls
      } = await ys(Bs(ss, "reconnect", Qs), JSON.stringify({
        reconnectionToken: fs
      }), Ts);
      if (null !== ls) throw ls.error;
      if (!ws.ok) {
        const ss = null !== Ds && "number" === typeof Ds.code && 0 !== Ds.code ? Ds.code : ws.status;
        throw new ns(`the seat's reconnect was refused: ${null!==Ks&&void 0!==Ks?Ks:`HTTP ${ws.status}`}`, ss)
      }
      if (null !== Ks) throw es(Ks, Ds);
      if (null === Ds || !Cs(Ds)) throw new Error("the seat's reconnect answered " + (null === Ds ? "without JSON" : "without a seat"));
      return {
        ...Ds,
        reconnectionToken: fs
      }
    }
    const cs = 10;

    function Gs(ss) {
      if (ss.byteLength < 2 || ss[0] !== cs) return null;
      const Qs = 2 + ss[1];
      return Qs > ss.byteLength ? null : (new TextDecoder).decode(ss.subarray(2, Qs))
    }

    function Cs(ss) {
      const Qs = ss.room;
      return "string" === typeof ss.sessionId && "object" === typeof Qs && null !== Qs && "string" === typeof Qs.roomId && "string" === typeof Qs.processId && "string" === typeof Qs.name
    }
  },
  42981: (ss, Qs, fs) => {
    fs.d(Qs, {
      A: () => Cs,
      D: () => ts,
      H: () => Ns,
      I: () => cs,
      K: () => Ms,
      N: () => Zs,
      P: () => us,
      T: () => Os,
      W: () => ps,
      Y: () => es,
      Z: () => ys,
      ab: () => ns,
      c: () => ws,
      eb: () => Gs,
      g: () => Is,
      k: () => rs,
      l: () => Bs,
      o: () => As,
      p: () => ds,
      t: () => ks,
      x: () => Ls,
      y: () => hs
    });
    var Ts = fs(3025);
    const ws = {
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

    function Ds(ss, Qs) {
      return !ArrayBuffer.isView(ss) || ss instanceof DataView ? Array.isArray(ss) ? ss.map((ss => Qs(ss))) : ss : Array.from(ss, (ss => Qs(ss)))
    }

    function Ks(ss) {
      if ("string" !== typeof ss) return ss;
      for (let Qs = 0; Qs < ss.length; Qs++) {
        const fs = ss.charCodeAt(Qs);
        if (fs >= 55296 && fs <= 57343) return Fs.decode(ls.encode(ss))
      }
      return ss
    }
    const ls = new TextEncoder,
      Fs = new TextDecoder;

    function vs(ss) {
      return ss
    }
    let Us;

    function Hs(ss) {
      return null === ss || "object" !== typeof ss ? ss : [Ks(ss.policy), Ks(ss.eK)]
    }

    function as(ss) {
      return null === ss || "object" !== typeof ss ? ss : [Ds(ss.cs, vs), Ds(ss.EK, vs)]
    }

    function Bs(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.iK), Ks(Qs.VK)];
      var Qs
    }

    function Os(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Qs.id, Qs.vF];
      var Qs
    }

    function As(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Qs.DQ, Ks(Qs.KQ), Qs.lQ, Ks(Qs.UQ), Qs.AQ, Qs.MQ, Qs.Jl, Ks(Qs.rl), Ks(Qs.ul)];
      var Qs
    }

    function Ms(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ds(Qs.kl, vs), Qs.hl];
      var Qs
    }

    function ys(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ds(Qs.jK, (ss => Ks(ss))), Ks(Qs.CK), Qs.kK];
      var Qs
    }

    function es(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ds(Qs.Al, vs), Ks(Qs.Ml), Ks(Qs.yl), Qs.el];
      var Qs
    }

    function ns(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.IQ), Ks(Qs.pQ)];
      var Qs
    }

    function Ns(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.MK)];
      var Qs
    }

    function cs(ss) {
      return Ks(ss)
    }

    function Gs(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.ZF), Ks(Qs.LF), Ks(Qs.policy), Ks(Qs.eK), Ds(Qs.dF, (ss => Ks(ss)))];
      var Qs
    }

    function Cs(ss) {
      return Hs(ss)
    }

    function ks(ss) {
      return Hs(ss)
    }

    function hs(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.Zl)];
      var Qs
    }

    function Zs(ss) {
      return ss
    }

    function Ls(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.bK), Ks(Qs.WK)];
      var Qs
    }

    function ds(ss) {
      return Ks(ss)
    }

    function ts(ss) {
      return as(ss)
    }

    function rs(ss) {
      return as(ss)
    }

    function us(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.Xl)];
      var Qs
    }

    function Is(ss) {
      return (Us ??= (0, Ts.f)().map((ss => ss.name)), Us).map((Qs => {
        return "string" === typeof(fs = ss[Qs]) ? Ks(fs) : Ds(fs, vs);
        var fs
      }))
    }

    function ps(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Qs.GF, Qs.jF, Qs.CF];
      var Qs
    }
  },
  6179: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks,
      g: () => ls
    });
    var Ts = fs(2385),
      ws = fs(6181);
    let Ds = null;

    function Ks(ss) {
      Ds = {
        pack: ss.metaData.id === Ts.b ? null : ss
      }
    }

    function ls(ss) {
      return !(null === Ds || !(0, ws.d)(Ds.pack, ss)) && (Ds = null, !0)
    }
  },
  35562: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      i: () => Ts
    });
    const Ts = "bloxd-wasm-joined",
      ws = "bloxd-wasm-first-view"
  },
  43095: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      followPageUiPack: () => wa,
      loadGameAheadOfCode: () => Pv,
      packForGame: () => Ta,
      playWasmGame: () => Ma,
      prefetchWasmPreviews: () => Ev,
      setGamePackConfirm: () => lH,
      startWasmPlay: () => va,
      startWasmPreviews: () => Vv
    });
    var Ts = fs(192),
      ws = fs(1324),
      Ds = fs(155),
      Ks = fs(41151),
      ls = fs(2147),
      Fs = fs(28),
      vs = fs(5785),
      Us = fs(1452),
      Hs = fs(1896),
      as = fs(1461),
      Bs = fs(35840),
      Os = fs(1380),
      As = fs(10391),
      Ms = fs(179),
      ys = fs(4160),
      es = fs(2010),
      ns = fs(4195);
    let Ns = null,
      cs = null,
      Gs = null,
      Cs = !1,
      ks = "previews",
      hs = null,
      Zs = !1,
      Ls = 0;

    function ds(ss) {
      ks = ss
    }

    function ts(ss) {
      var Qs;
      const fs = ss instanceof Error ? ss.name : null;
      return null !== (Qs = Ms.e.find((ss => ss === fs))) && void 0 !== Qs ? Qs : "other"
    }

    function rs() {
      Ns ??= performance.now()
    }

    function us(ss) {
      cs ??= performance.now(), hs = ss, Ls > 0 && Is()
    }

    function Is() {
      null !== cs && null !== hs && (0, Os.G)("wasm_loaded", cs, `${hs}:${(0,ys.n)()}`)
    }
    const ps = {
      ready: () => {
        es.c.markAdmissionAwaited()
      },
      adEnded: () => {
        es.c.markJoinAdEnded()
      },
      admitted: () => {
        es.c.markAdmitted()
      }
    };
    var xs = fs(41322),
      qs = fs(41244),
      ms = fs(38565),
      is = fs(1653),
      Vs = fs(41125),
      Es = fs(10348),
      zs = fs(38223),
      Ys = fs(43104),
      gs = fs(5913),
      bs = fs(38266),
      Ws = fs(43044),
      Xs = fs(42981);
    const Rs = {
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

    function Ps(ss) {
      const Qs = {
        ...Ws.e[ss]
      };
      for (const fs of Object.keys(Rs[ss])) delete Qs[fs];
      return Qs
    }

    function os() {
      var ss, Qs;
      return null === (ss = null === (Qs = (0, bs.i)()) || void 0 === Qs ? void 0 : Qs.localPlayerAlive()) || void 0 === ss || ss
    }

    function Ss() {
      var ss, Qs;
      return null !== (ss = null === (Qs = (0, bs.i)()) || void 0 === Qs ? void 0 : Qs.localDeaths()) && void 0 !== ss ? ss : null
    }
    const sQ = {
        current: os,
        watch: ss => {
          let Qs = os(),
            fs = Ss();
          return (0, gs.v)((() => {
            const Ts = os(),
              ws = Ss(),
              Ds = null !== ws && null !== fs && ws !== fs;
            fs = ws, Ds ? (Qs || ss(!0), ss(!1), Ts && ss(!0), Qs = Ts) : Ts !== Qs && (Qs = Ts, ss(Ts))
          }))
        }
      },
      QQ = {
        states: {
          ...Ps("states"),
          localPlayerAlive: sQ
        },
        events: {
          ...Ps("events"),
          localPlayerAliveSet: {
            watch: sQ.watch
          }
        },
        commands: {
          ...Ps("commands"),
          respawn: () => {
            var ss;
            null === (ss = (0, bs.i)()) || void 0 === ss || ss.respawn()
          },
          playEmote: ss => {
            var Qs;
            null === (Qs = (0, bs.i)()) || void 0 === Qs || Qs.send(Xs.c.PlayEmote, (0, Xs.H)({
              MK: ss
            }))
          },
          applyTemporaryThirdPerson: ss => {
            var Qs;
            let {
              durationMs: fs
            } = ss;
            null === (Qs = (0, bs.i)()) || void 0 === Qs || Qs.thirdPersonFor(fs)
          },
          bindCustomButtonKeys: ss => {
            var Qs;
            null === (Qs = (0, bs.i)()) || void 0 === Qs || Qs.bindCustomButtonKeys(ss)
          },
          pressCustomButton: ss => {
            var Qs;
            let {
              id: fs,
              down: Ts
            } = ss;
            null === (Qs = (0, bs.i)()) || void 0 === Qs || Qs.pressCustomButton(fs, Ts)
          },
          setLookSensitivity: () => {},
          wakeUp: ss => {
            const Qs = (0, Xs.P)({
                Xl: ss
              }),
              fs = () => {
                const ss = (0, bs.i)();
                return !(null !== ss && void 0 !== ss && ss.isSessionLive) || ss.send(Xs.c.StopSleeping, Qs)
              };
            if (!fs()) {
              const ss = (0, gs.v)((() => {
                fs() && ss()
              }))
            }
          },
          setCameraZoom: ss => {
            var Qs;
            null === (Qs = (0, bs.i)()) || void 0 === Qs || Qs.setCameraZoom(ss)
          }
        },
        queries: Ps("queries"),
        lookups: {
          ...Ps("lookups"),
          cameraZoom: () => {
            var ss, Qs;
            return null !== (ss = null === (Qs = (0, bs.i)()) || void 0 === Qs ? void 0 : Qs.cameraZoom()) && void 0 !== ss ? ss : 0
          }
        }
      };
    var fQ = fs(38287),
      TQ = fs(38270),
      wQ = fs(38276),
      DQ = fs(43106),
      KQ = fs(1328),
      lQ = fs(106),
      FQ = fs(5577),
      vQ = fs(2496),
      UQ = fs(1226);
    const HQ = {
      gU: () => (0, KQ.g)(),
      inbuiltOverwritten: () => FQ.g,
      reflectApplyHit: () => UQ.b,
      definerHit: () => lQ.currentUrl.c,
      emitReplaced: () => (0, Fs.d)(),
      confirmMesh: () => (0, vQ.d)(),
      confirmMeshHitStack: () => (0, vQ.e)()
    };
    var aQ = fs(38294),
      BQ = fs(43115);
    var OQ = fs(20),
      AQ = fs(2153),
      MQ = fs(2207),
      yQ = fs(1796),
      eQ = fs(2256),
      nQ = fs(1260),
      NQ = fs(1326),
      cQ = fs(38112);

    function GQ() {
      return NQ.e.get().getCurrentLanguageCode()
    }

    function jQ(ss) {
      const Qs = () => {
        ss({
          translate: (ss, Qs) => (0, nQ.z)(GQ(), ss, Qs),
          keyBindingText: ss => {
            const Qs = (0, MQ.o)(ss, OQ.d.get("isTouchScreen"));
            return null !== Qs ? (0, nQ.A)(GQ(), Qs.translationKey, Qs.params) : (0, MQ.l)((0, MQ.m)(ss))
          },
          isFriend: eQ.f,
          hiddenNames: AQ.d.shown,
          loadsFontRest: (0, cQ.c)(GQ())
        })
      };
      let fs = !1;
      const Ts = () => {
          const ss = GQ();
          (0, nQ.n)(ss).then((() => {
            fs || ss !== GQ() || Qs()
          }))
        },
        ws = () => yQ.d.getSocialState().friends.map((ss => ss.name.toLowerCase())).sort().join(" ");
      let Ds = ws();
      Qs(), Ts();
      const Ks = [(0, NQ.i)((() => {
        Qs(), Ts()
      })), (0, Fs.m)("customBindingsChanged", Qs), (0, Fs.m)("appManagerUpdated|isTouchScreen", Qs), (0, eQ.c)((() => {
        const ss = ws();
        ss !== Ds && (Ds = ss, Qs())
      })), AQ.d.subscribe(Qs)];
      return () => {
        fs = !0;
        for (const ss of Ks) ss()
      }
    }
    var CQ = fs(1266),
      kQ = fs(5491),
      hQ = fs(38332);
    const ZQ = {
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
      wasmScreens: CQ.wasmScreens
    };
    let LQ = null;

    function dQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === LQ ? function(ss) {
        var Qs, fs;
        let Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [ws, Ds] = ss.split(":"), Ks = null !== (Qs = null === (fs = ZQ[ws]) || void 0 === fs ? void 0 : fs[Ds]) && void 0 !== Qs ? Qs : ss;
        return Ks.replace(/\{\{(\w+)\}\}/g, ((ss, Qs) => {
          var fs;
          return null !== (fs = Ts[Qs]) && void 0 !== fs ? fs : ss
        }))
      }(ss, Qs) : LQ(ss, Qs)
    }

    function tQ(ss, Qs) {
      (0, kQ.d)();
      const fs = document.createElement("div");
      fs.setAttribute("role", "alertdialog"), fs.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const Ts = document.createElement("div");
      Ts.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const ws = document.createElement("h2");
      ws.textContent = dQ(ss.title);
      const Ds = document.createElement("p");
      if (Ds.textContent = dQ(ss.help, ss.helpValues), Ds.style.whiteSpace = "pre-line", Ts.append(ws, Ds), ss.discordLink) {
        const ss = document.createElement("a");
        ss.href = hQ.e, ss.target = "_blank", ss.rel = "noreferrer", ss.style.color = "#8ab4ff", ss.textContent = dQ("wasmScreens:reportOnDiscord"), Ts.append(ss)
      }
      const Ks = document.createElement("div");
      return Ks.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", Ts.append(Ks), fs.append(Ts), document.body.append(fs), new Promise((Ts => {
        const ws = ss => {
            null === Qs || void 0 === Qs || Qs.removeEventListener("abort", Ds), fs.remove(), Ts(ss)
          },
          Ds = () => {
            ws(!1)
          };
        null === Qs || void 0 === Qs || Qs.addEventListener("abort", Ds, {
          once: !0
        });
        const ls = (ss, Qs) => {
          const fs = document.createElement("button");
          fs.textContent = dQ(ss), fs.style.cssText = "padding:0.5rem 1.25rem;font:inherit", fs.addEventListener("click", (() => {
            ws(Qs)
          })), Ks.append(fs)
        };
        null !== ss.cancel && ls(ss.cancel, !1), ls(ss.confirm, !0)
      }))
    }
    var JQ = fs(10333),
      rQ = fs(649),
      uQ = fs(1132),
      IQ = fs(2178),
      pQ = fs(340),
      xQ = fs(2454),
      qQ = fs(37948),
      mQ = fs(2457),
      iQ = fs(40808),
      VQ = fs(5802),
      EQ = fs(43078),
      zQ = fs(722),
      YQ = fs(676),
      gQ = fs(720),
      bQ = fs(4215),
      WQ = fs(2169),
      XQ = fs(2504),
      RQ = fs(4736);
    let PQ = null;
    var oQ = fs(1272),
      SQ = fs(1284),
      sf = fs(2021),
      Qf = fs(5409),
      ff = fs(5473),
      Tf = fs(4944),
      wf = fs(51),
      Df = fs(338),
      Kf = fs(329),
      lf = fs(35618),
      Ff = fs(322),
      vf = fs(43123),
      Uf = fs(5918),
      Hf = fs(5436);
    var af = fs(5441),
      Bf = fs(34);

    function Of(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var fs;
        const Ts = Qs(),
          ws = ss ? Ts.getContext("webgl") : Ts.getContext("webgl2");
        return null !== ws && (null === (fs = ws.getExtension("WEBGL_lose_context")) || void 0 === fs || fs.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Af = fs(1814);
    var Mf = fs(39702),
      yf = fs(43131);
    class ef {
      constructor(ss, Qs, fs) {
        this.showView = ss, this.holdForAd = Qs, this.render = fs
      }
      pointerUnlockRequestsChanged() {
        (0, vf.v)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, vf.m)())
        }]
      }
      setGameViewShown(ss) {
        this.showView(ss)
      }
      setGameView(ss) {
        (0, yf.l)(ss)
      }
      videoAdHold(ss, Qs) {
        this.holdForAd(ss, Qs)
      }
      gameRender() {
        return this.render()
      }
    }
    class nf {
      leave(ss) {
        ! function(ss) {
          if (null !== (0, as.e)().websocketUrl) try {
            (0, gs.G)().leaveGame(ss)
          } finally {
            (0, as.m)({
              websocketUrl: null
            })
          }
        }(ss)
      }
      isReplay() {
        return !1
      }
    }
    class Nf {
      constructor(ss) {
        this.workMs = ss
      }
      watchFrameStarts(ss) {
        return (0, gs.r)(ss)
      }
      watchFrames(ss) {
        return (0, gs.o)(ss)
      }
      watchTicks(ss) {
        return (0, gs.v)(ss)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Gf = fs(38334),
      jf = fs(1467),
      Cf = fs(43135);

    function kf(ss) {
      return ss >= 0 ? Math.min(1, ss) : 0
    }

    function hf(ss, Qs) {
      const {
        fade: fs
      } = ss;
      return null === fs || Qs - fs.at >= fs.ms ? ss.volume : fs.from + (ss.volume - fs.from) * Math.max(0, (Qs - fs.at) / fs.ms)
    }

    function Zf(ss) {
      const Qs = Object.entries(ss),
        fs = new Uint32Array(Qs.length);
      let Ts = 0;
      for (const [Ks, [, ls]] of Qs.entries()) fs[Ks] = ls.length, Ts += ls.length;
      const ws = new Float64Array(3 * Ts);
      let Ds = 0;
      for (const [, Ks] of Qs)
        for (const ss of Ks) ws.set(ss, Ds), Ds += 3;
      return {
        blocks: Qs.map((ss => {
          let [Qs] = ss;
          return Qs
        })).join("\0"),
        counts: fs,
        values: ws
      }
    }
    class Lf {
      constructor(ss, Qs) {
        this.core = ss, this.warn = Qs, this.latest = 0
      }
      async feed() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : df;
        const Qs = ++this.latest;
        let fs;
        try {
          fs = await ss()
        } catch (Ts) {
          return void(this.core.isStopped || Qs !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Ts))
        }
        Qs === this.latest && (this.core.setBlockColours(fs) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function df() {
      return Zf((await fs.e(239).then((() => fs(35896)))).averageColors)
    }
    var tf = fs(5926),
      Jf = fs(5932),
      rf = fs(38240),
      uf = fs(4696),
      If = fs(37898),
      pf = fs(38194),
      xf = fs(636),
      qf = fs(39013),
      mf = fs(632),
      Vf = fs(351),
      Ef = fs(38139);
    const zf = [3e4, 12e4, 3e5];
    class Yf extends Error {}
    const gf = {
      mobTypes: xf.l,
      vehicleTypes: qf.c,
      mobAiStates: xf.k,
      playerPoses: mf.o
    };
    var bf = fs(38133),
      Wf = fs(38160),
      Xf = fs(38232),
      Rf = fs(1384),
      Pf = fs(4154),
      of = fs(43141),
      Sf = fs(43148),
      sT = fs(2526),
      QT = fs(41116),
      fT = fs(5950),
      TT = fs(3480);
    const wT = TT.A.KeysDisabled | TT.A.LookFrozen | TT.A.ClicksSuppressed,
      DT = sT.m;
    var KT = (0, Sf.b)("resumingConn");
    class lT {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ss, this.now = Qs, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, KT, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new QT.c({
          reconnect: ss => this.reconnect(ss),
          isLive: () => ss.isLive(),
          onReconnected: Qs => {
            this.landed = Qs, ss.onReconnected(Qs), this.landIfResumed()
          },
          onGaveUp: (Qs, fs) => {
            this.abortAttempt(), ss.onGaveUp(Qs, fs)
          },
          freeze: Qs => {
            ss.xI(Qs), (0, fT.h)(wT, Qs ? wT : 0, "reconnectFreeze")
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
        return (0, of.e)(this, KT)[KT]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ss) {
        let {
          conn: Qs,
          graceMs: fs,
          sessionBased: Ts,
          replayOffer: ws
        } = ss;
        this.session.onInitialInfo(fs, Ts), this.isResuming() && (this.initialInfoConn = Qs, this.initialInfoOffer = ws, this.landIfResumed())
      }
      onResumeComplete(ss) {
        0 !== ss && (ss === (0, of.e)(this, KT)[KT] ? ((0, of.e)(this, KT)[KT] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ss))
      }
      onDropped(ss) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, of.e)(this, KT)[KT] = 0, this.session.onConnectionLost(ss)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, of.e)(this, KT)[KT] = 0, this.session.end()
      }
      reconnect(ss) {
        const Qs = this.attempt;
        if (null !== Qs && this.awaitingJoinRoom(Qs)) return Qs.result;
        this.abortAttempt();
        const fs = new AbortController,
          Ts = this.drops,
          ws = {
            attachedAt: null
          },
          Ds = this.shell.reconnect(ss, fs.signal, (() => {
            ws.attachedAt = this.now()
          })).then((ss => {
            if (this.clearAttempt(Ks), this.drops !== Ts) throw new Error("the resumed room dropped before its attempt settled");
            return ss
          }), (ss => {
            throw this.clearAttempt(Ks), ss
          })),
          Ks = {
            abort: fs,
            socket: ws,
            result: Ds
          };
        return this.attempt = Ks, Ds
      }
      clearAttempt(ss) {
        this.attempt === ss && (this.attempt = null)
      }
      abortAttempt() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Qs = this.attempt;
        this.attempt = null, null === Qs || void 0 === Qs || Qs.abort.abort(ss)
      }
      awaitingJoinRoom(ss) {
        const Qs = ss.socket.attachedAt;
        return null !== Qs && this.now() - Qs < DT
      }
      releaseSeat(ss) {
        const Qs = this.attempt,
          fs = null !== Qs && this.awaitingJoinRoom(Qs);
        this.abortAttempt(new TQ.m), fs || this.shell.releaseSeat(ss)
      }
      landIfResumed() {
        const ss = this.landed;
        if (null !== ss && ss.conn === this.initialInfoConn) {
          const Qs = this.initialInfoOffer && this.completedEarlyConn !== ss.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Qs) return void this.session.onResumed();
          (0, of.e)(this, KT)[KT] = ss.conn, this.session.onResuming()
        }
      }
    }
    var FT = fs(41118),
      vT = fs(43150),
      UT = fs(38173),
      HT = fs(38164),
      aT = fs(2385),
      BT = fs(2110),
      OT = fs(5289),
      AT = fs(38202),
      MT = fs(6179);

    function yT(ss) {
      let {
        pack: Qs,
        gameSource: fs
      } = ss;
      if (null !== fs && "" !== fs) return `game:${fs}`;
      if (null === Qs) return "default";
      const {
        id: Ts,
        version: ws
      } = Qs.metaData;
      if (Ts !== aT.p.CUSTOM) return `${Ts}@${ws}`;
      const Ds = [];
      for (const Ks of [Qs.textureOverrides, Qs.modelOverrides, Qs.animations])
        for (const [ss, Qs] of Object.entries(null !== Ks && void 0 !== Ks ? Ks : {})) Ds.push(`${ss}:${Qs.length}`);
      return `${Ts}:${(0,BT.m)(Ds.join())}`
    }
    var eT = fs(5459),
      nT = fs(4712),
      NT = fs(43153),
      cT = fs(685),
      GT = fs(4720),
      jT = fs(101),
      CT = fs(4258),
      kT = fs(4229),
      hT = fs(4248),
      ZT = fs(4234),
      LT = fs(5546),
      dT = fs(5296),
      tT = fs(38262),
      JT = fs(38256);
    var rT = fs(4931),
      uT = fs(3487),
      IT = fs(1794),
      pT = fs(1826),
      xT = fs(1369),
      qT = fs(742),
      mT = fs(109),
      iT = fs(298),
      VT = fs(41144),
      ET = fs(3496),
      zT = fs(5945),
      YT = fs(4071),
      gT = fs(43155);
    const bT = 1e3 / 72,
      WT = 1e3,
      XT = {
        look: 1 / 0,
        press: 1 / 0
      };
    let RT = null,
      PT = !1;

    function oT(ss, Qs) {
      if (!PT) return;
      null !== RT && RT[Qs ? "lookStamps" : "pressStamps"]++;
      const fs = Qs ? "look" : "press";
      ss < XT[fs] && (XT[fs] = ss)
    }

    function ST(ss, Qs, fs, Ts) {
      if ("mid_frames" !== Qs) return ss;
      const {
        parts: ws,
        overridden: Ds
      } = (0, ZT.h)();
      if (!ws.has("transfer")) return console.info(`[mid frames] parts ${[...ws].join(",")||"none"}: no transfer`), ss;
      Ds && console.info(`[mid frames] parts ${[...ws].join(",")}`);
      const Ks = fs ? Ts ? function() {
        var ss;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Qs = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Qs || void 0 === Qs || null === (ss = Qs.getExtension("WEBGL_lose_context")) || void 0 === ss || ss.loseContext(), null !== Qs
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Ks ? (console.info(`[mid frames] none this session: ${Ks}`), ss) : ss.transferControlToOffscreen()
    }
    class sw {
      constructor() {
        this.element = null
      }
      set(ss) {
        if (ss === (null !== this.element)) return;
        var Qs;
        if (!ss) return null === (Qs = this.element) || void 0 === Qs || Qs.remove(), void(this.element = null);
        const fs = document.createElement("div");
        fs.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(fs), fs.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = fs
      }
    }
    class Qw {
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
    class fw {
      constructor(ss, Qs, fs) {
        var Ts, ws;
        this.arm = ss, this.offscreen = Qs, this.host = fs, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new sw, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, YT.o)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Qw(null === (Ts = this.lagSamples) || void 0 === Ts ? void 0 : Ts.raf), this.lagMid = new Qw(null === (ws = this.lagSamples) || void 0 === ws ? void 0 : ws.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: Ds,
          overridden: Ks
        } = (0, ZT.h)();
        this.parts = Ds, this.partsOverridden = Ks, this.since = performance.now(), PT = !0, XT.look = 1 / 0, XT.press = 1 / 0, null !== this.lagSamples && (RT = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ss, Qs, fs, Ts) {
          window.__bloxdMidFrameLag = () => ({
            arm: ss,
            offscreen: Qs,
            raf: Tw(fs.raf),
            mid: Tw(fs.mid),
            counts: {
              ...Ts
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, RT))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(ss, Qs) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && ss && !(0, gT.h)(WT, Qs)
      }
      animationFrame(ss) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ss - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ss
      }
      afterAnimationFrame(ss, Qs, fs) {
        const Ts = performance.now();
        "drawn" === Qs && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, Ts, !0));
        const ws = this.host.inGame();
        if (this.hold.set(this.holds(ws, Ts)), Ts - this.since >= 6e4 && this.KH(Ts), !this.drawsMids) return;
        const Ds = this.intervalMs(),
          Ks = this.skipWhy(ws, Ds, Qs, Ts - fs, Ts);
        null === Ks ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ss + Ds / 2 - Ts))) : this.skip(Ks)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), PT = !1, this.KH(performance.now())
      }
      skipWhy(ss, Qs, fs, Ts, ws) {
        return ss ? document.hidden ? "hidden" : (0, gT.h)(WT, ws) ? "projected" : Qs >= bT && Qs <= 20 ? "paced" === fs ? "gpu_paced" : Math.max(Ts, this.midCostMs) > Qs / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, gT.h)(WT, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ss = performance.now(),
          Qs = this.host.runMid(ss);
        switch (this.midCostMs = performance.now() - ss, Qs) {
          case tf.Pb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case tf.Pb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case tf.Pb.NotDrawn:
            this.skip("not_drawn");
            break;
          case tf.Pb.Refused:
            this.skip("refused"), this.countRefusal(ss)
        }
      }
      intervalMs() {
        var ss;
        const Qs = [...this.intervals].sort(((ss, Qs) => ss - Qs));
        return 0 === Qs.length ? Number.NaN : null !== (ss = Qs[Qs.length >> 1]) && void 0 !== ss ? ss : Number.NaN
      }
      skip(ss) {
        var Qs;
        this.skips.set(ss, (null !== (Qs = this.skips.get(ss)) && void 0 !== Qs ? Qs : 0) + 1), null !== this.lagSamples && this.count(`skip_${ss}`)
      }
      countRefusal(ss) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Qs = this.host.midRefusal(ss);
        0 === Qs && this.count("refused_unexplained");
        for (let fs = 0; fs < 32; fs++) Qs & 1 << fs && this.count(`refused_bit_${fs}`)
      }
      count(ss) {
        var Qs;
        null !== this.lagSamples && null !== RT && (RT[ss] = (null !== (Qs = RT[ss]) && void 0 !== Qs ? Qs : 0) + 1)
      }
      drew(ss, Qs, fs) {
        const Ts = fs ? Math.min(XT.look, XT.press) : XT.look;
        Ts !== 1 / 0 && ss.add(Qs - Ts), XT.look = 1 / 0, fs && (XT.press = 1 / 0)
      }
      KH(ss) {
        var Qs, fs;
        const Ts = (ss - this.since) / 1e3;
        if (0 === this.rafDrawn || Ts <= 0) return void(this.since = ss);
        const ws = this.intervalMs(),
          Ds = {
            seconds: Math.round(Ts),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Ts * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(ws) ? Math.round(10 * ws) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [Ks, ls] of this.skips) Ds[`skip_${Ks}`] = ls;
        (0, Rf.logClientMeasurement)("mid_frames", Ds, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = ss, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Qw(null === (Qs = this.lagSamples) || void 0 === Qs ? void 0 : Qs.raf), this.lagMid = new Qw(null === (fs = this.lagSamples) || void 0 === fs ? void 0 : fs.mid)
      }
    }

    function Tw(ss) {
      const Qs = [...ss].sort(((ss, Qs) => ss - Qs)),
        fs = ss => {
          var fs;
          return 0 === Qs.length ? null : null !== (fs = Qs[Math.min(Qs.length - 1, Math.ceil(ss * Qs.length) - 1)]) && void 0 !== fs ? fs : null
        };
      return {
        n: Qs.length,
        p50: fs(.5),
        p90: fs(.9),
        p99: fs(.99)
      }
    }
    const ww = new Set([tf.sb.KeyDown, tf.sb.MouseMove, tf.sb.MouseDown, tf.sb.Wheel, tf.sb.TouchStart, tf.sb.TouchMove]);

    function Dw(ss) {
      return (ss.shiftKey ? tf.Rb.Shift : 0) | (ss.ctrlKey ? tf.Rb.Ctrl : 0) | (ss.altKey ? tf.Rb.Alt : 0) | (ss.metaKey ? tf.Rb.Meta : 0) | ("repeat" in ss && ss.repeat ? tf.Rb.Repeat : 0) | (ss.isTrusted ? 0 : tf.Rb.Untrusted | function(ss) {
        try {
          const {
            editable: Qs,
            outsideView: fs
          } = (0, VT.d)(ss.target);
          return (Qs ? tf.Rb.UntrustedEditable : 0) | (fs ? tf.Rb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ss))
    }

    function Kw(ss) {
      return "touchOnly" !== (0, mT.d)() && "function" === typeof ss.requestPointerLock && !(0, qT.c)(navigator.userAgent)
    }

    function lw(ss) {
      return 0 === ss.button ? ss.altKey ? zT.o["Alt+Left Click"] : zT.o.Mouse1 : 1 === ss.button ? zT.o.Mouse2 : zT.o.Mouse3
    }
    const Fw = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      vw = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Uw = 32768,
      Hw = 1;

    function aw(ss) {
      return Math.min(Math.max(Math.round(ss), 0), 65535)
    }

    function Bw(ss, Qs, fs) {
      const Ts = [],
        ws = (ss, Qs, fs, ws) => {
          const Ds = ss => {
            (0, pT.s)(ss) || fs(ss)
          };
          ss.addEventListener(Qs, Ds, ws), Ts.push((() => {
            ss.removeEventListener(Qs, Ds, ws)
          }))
        },
        Ds = {
          capture: !0,
          passive: !0
        },
        Ks = (ss, fs, Ts, ws, Ds) => (!(0, ET.e)() || !ww.has(ss)) && (Qs(ss, fs, Ts, ws, Ds), !0),
        ls = () => document.pointerLockElement === ss,
        Fs = (0, iT.e)(),
        vs = ss => {
          ss.ctrlKey && fs.ctrlCombosAreGames() && !(0, fT.d)(ss.target) && ss.preventDefault()
        },
        Us = (ss, Ts, ws) => {
          fs.inspect(ss, Ts, !1), Qs(tf.sb.KeyUp, Ts, 0, 0, (0, uT.u)(ws, ss.timeStamp)), fs.keyReleased(Ts)
        },
        Hs = new Map,
        as = (ss, Qs, fs) => ss[fs] || ("AltRight" === Qs || "ControlLeft" === Qs) && ss.getModifierState("AltGraph"),
        Bs = new Map,
        Os = () => {
          Hs.clear(), Bs.clear()
        },
        As = ss => {
          if (ss.isTrusted && document.hasFocus())
            for (const [Qs, fs] of Bs) Bs.delete(Qs), as(ss, Qs, fs) || (Hs.delete(Qs), Us(ss, zT.o[Qs], Dw(ss)))
        };
      ss.tabIndex = -1;
      let Ms = 0,
        ys = 0;
      const es = () => {
        const Qs = ss.getBoundingClientRect();
        Ms = Qs.left, ys = Qs.top
      };
      let ns = "mouse";
      const Ns = () => !ls() && ("mouse" === ns || !fs.touchUiShown()),
        cs = (ss, Qs, fs) => {
          const Ts = (aw(ss.clientX - Ms) | aw(ss.clientY - ys) << 16) >>> 0;
          Ks(tf.sb.MouseMove, tf.Ub.Point, Qs, fs, Ts)
        };
      let Gs = !1,
        Cs = 0;
      const ks = () => {
        Gs && (Gs = !1, fs.viewShown() && (0, vf.K)())
      };
      Ts.push((() => {
        clearTimeout(Cs)
      })), ws(window, "keydown", (ss => {
        "Escape" === ss.key ? (0, vf.B)(!0) : ss.repeat || (0, fT.d)(ss.target) || (Gs = !0, clearTimeout(Cs), Cs = window.setTimeout(ks, 0))
      }), Ds), ws(window, "keydown", (ss => {
        ks(), vs(ss), As(ss);
        const Qs = zT.o[ss.code];
        if ("number" !== typeof Qs || !fs.viewShown()) return;
        const Ts = (0, fT.d)(ss.target);
        Ts || !fs.prevents(Qs) && !Fw.has(ss.code) || ss.preventDefault(), ss.repeat || fs.inspect(ss, Qs, !0), Ks(tf.sb.KeyDown, Qs, 0, 0, (0, uT.u)(Dw(ss), ss.timeStamp)) && Hs.set(ss.code, Qs), Ts || fs.keyPressed(Qs)
      }), {
        capture: !1,
        passive: !1
      }), ws(window, "keyup", (ss => {
        "Escape" === ss.key && (0, vf.B)(!1), vs(ss), Hs.delete(ss.code), Bs.delete(ss.code), As(ss);
        const Qs = zT.o[ss.code];
        "number" === typeof Qs && Us(ss, Qs, Dw(ss))
      }), {
        capture: !0,
        passive: !1
      }), ws(window, "mousemove", (ss => {
        "mouse" === ns && Ns() ? cs(ss, ss.movementX, ss.movementY) : ls() ? (oT(ss.timeStamp, !0), Ks(tf.sb.MouseMove, tf.Ub.Stamped, ss.movementX, ss.movementY, (0, uT.u)(0, ss.timeStamp))) : Ks(tf.sb.MouseMove, 0, ss.movementX, ss.movementY, 0)
      }), Ds);
      let hs = 0,
        Zs = 0;
      const Ls = [];
      let ds = !1,
        ts = !1;
      ws(ss, "mousedown", (ss => {
        if ((0, ET.e)()) return;
        As(ss);
        const Ts = 1 << ss.button;
        if (!ls() && (0, vf.J)() && (0, vf.e)() && (ts = !0, !ds)) return void(hs |= Ts);
        hs &= ~Ts;
        const ws = ss.button <= 2 ? lw(ss) : void 0;
        void 0 !== ws && (Ls[ss.button] = ws, fs.inspect(ss, ws, !0)), Ns() && cs(ss, 0, 0), Qs(tf.sb.MouseDown, ss.button, ss.clientX, ss.clientY, (0, uT.u)(Dw(ss), ss.timeStamp)), Zs |= Ts, void 0 !== ws && fs.keyPressed(ws)
      }), Ds), ws(window, "mouseup", (ss => {
        var Ts;
        As(ss);
        const ws = 1 << ss.button,
          Ds = 0 !== (hs & ~Zs & ws);
        if (hs &= ~ws, Zs &= ~ws, Ds) return;
        const Ks = ss.button <= 2 ? null !== (Ts = Ls[ss.button]) && void 0 !== Ts ? Ts : lw(ss) : void 0;
        void 0 !== Ks && fs.inspect(ss, Ks, !1), Qs(tf.sb.MouseUp, ss.button, ss.clientX, ss.clientY, (0, uT.u)(Dw(ss), ss.timeStamp)), void 0 !== Ks && fs.keyReleased(Ks)
      }), Ds), ws(ss, "contextmenu", (ss => {
        ss.preventDefault()
      }), {
        passive: !1
      });
      const rs = ss => {
        (ls() || (0, vf.k)() && (0, xT.q)()) && (ss.ctrlKey || Fs && !document.fullscreenElement) && ss.preventDefault()
      };
      ws(ss, "wheel", (ss => {
        rs(ss), As(ss), Ks(tf.sb.Wheel, ss.deltaMode, ss.deltaX, ss.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const us = {
          capture: !0,
          passive: !1
        },
        Is = ss => {
          ss ? window.addEventListener("wheel", rs, us) : window.removeEventListener("wheel", rs, us)
        };
      Is((0, vf.k)()), Ts.push((0, vf.r)(Is)), Ts.push((() => {
        Is(!1)
      }));
      const ps = new Map,
        xs = new Set,
        qs = ss => {
          const Qs = "stylus" === ss.touchType;
          for (const fs of ps.values())
            if (!fs.touched && (Qs || Math.abs(ss.clientX - fs.x) <= Hw && Math.abs(ss.clientY - fs.y) <= Hw)) return fs.touched = !0, !0;
          return !1
        },
        ms = ss => 32767 & ss,
        is = new Set,
        Vs = ss => fs => {
          oT(fs.timeStamp, ss === tf.sb.TouchMove);
          const Ts = (0, uT.u)(Dw(fs), fs.timeStamp);
          ss !== tf.sb.TouchStart && ss !== tf.sb.TouchMove || ((ss, fs) => {
            const Ts = ss.touches;
            if (Ts)
              for (const ws of is) {
                let ss = !1;
                for (let Qs = 0; Qs < Ts.length && !ss; Qs++) ss = ms(Ts[Qs].identifier) === ws;
                ss || (is.delete(ws), Qs(tf.sb.TouchCancel, ws, 0, 0, fs))
              }
          })(fs, Ts);
          const ws = fs.changedTouches;
          for (let Qs = 0; Qs < ws.length; Qs++) {
            const fs = ws[Qs];
            if (ss === tf.sb.TouchStart && qs(fs) && xs.add(fs.identifier), xs.has(fs.identifier)) {
              ss !== tf.sb.TouchEnd && ss !== tf.sb.TouchCancel || xs.delete(fs.identifier);
              continue
            }
            const Ds = ms(fs.identifier),
              ls = Ks(ss, Ds, fs.clientX - Ms, fs.clientY - ys, Ts);
            ss === tf.sb.TouchStart ? ls && is.add(Ds) : ss !== tf.sb.TouchMove && is.delete(Ds)
          }
        },
        Es = Vs(tf.sb.TouchStart);
      ws(ss, "touchstart", (ss => {
        ss.preventDefault(), (0, ET.e)() || (fs.touchStarting(), Es(ss))
      }), {
        passive: !1
      }), ws(ss, "touchmove", Vs(tf.sb.TouchMove), Ds), ws(ss, "touchend", Vs(tf.sb.TouchEnd), Ds), ws(ss, "touchcancel", Vs(tf.sb.TouchCancel), Ds);
      const zs = ss => Uw | 32767 & ss,
        Ys = (ss, Qs) => {
          Ks(ss, zs(Qs.pointerId), Qs.clientX - Ms, Qs.clientY - ys, (0, uT.u)(Dw(Qs), Qs.timeStamp))
        };
      ws(window, "pointerdown", (Qs => {
        ns = Qs.pointerType, "mouse" === Qs.pointerType && Qs.target !== ss && fs.viewShown() && (0, vf.M)()
      }), Ds), ws(ss, "pointerdown", (ss => {
        "pen" === ss.pointerType && 0 === ss.button && (0, vf.k)() && (0, xT.q)() && (ss.preventDefault(), (0, ET.e)() || (ps.set(ss.pointerId, {
          x: ss.clientX,
          y: ss.clientY,
          touched: !1
        }), fs.touchStarting(), Ys(tf.sb.TouchStart, ss)))
      }), {
        passive: !1
      }), ws(window, "pointermove", (ss => {
        ns = ss.pointerType, ps.has(ss.pointerId) && Ys(tf.sb.TouchMove, ss), "mouse" !== ss.pointerType && Ns() && cs(ss, 0, 0)
      }), Ds);
      const gs = ss => Qs => {
        ps.delete(Qs.pointerId) && Ys(ss, Qs)
      };
      ws(window, "pointerup", gs(tf.sb.TouchEnd), Ds), ws(window, "pointercancel", gs(tf.sb.TouchCancel), Ds);
      let bs = 0,
        Ws = !1;
      const Xs = () => {
          bs = 0, Ws && fs.coverHeld() || (es(), fs.resized())
        },
        Rs = () => {
          if (Ws && fs.coverHeld()) return;
          const ss = fs.sizeCanvas();
          null !== ss && (Ws = !0, Qs(tf.sb.Resize, 0, ss.cssWidth, ss.cssHeight, (0, uT.m)(ss.renderScale))), es(), fs.resized(), 0 === bs && (bs = requestAnimationFrame(Xs))
        };
      ws(window, "resize", Rs, Ds), Ts.push(fs.watchRenderScale(Rs)), Ts.push((() => {
        cancelAnimationFrame(bs)
      })), ws(window, "focus", (ss => {
        ss.isTrusted && (Qs(tf.sb.Focus, 0, 0, 0, 0), fs.viewShown() && (0, vf.M)())
      }), {
        passive: !0
      });
      const Ps = () => {
          (0, vf.B)(!1), hs = 0
        },
        os = () => {
          is.clear(), ps.clear(), xs.clear()
        };
      let Ss = 0,
        sQ = 0;
      ws(window, "blur", (Ts => {
        Ps(), (0, vf.g)();
        for (const ss of Hs.keys()) {
          const Qs = vw.get(ss);
          void 0 !== Qs && Bs.set(ss, Qs)
        }
        Ts.isTrusted && ((ss => {
          for (const [fs, Ts] of ps) Qs(tf.sb.TouchCancel, zs(fs), Ts.x, Ts.y, (0, uT.u)(0, ss));
          ps.clear()
        })(Ts.timeStamp), Qs(tf.sb.Blur, tf.l.KeepTouches, 0, 0, 0)), Fs && Ts.isTrusted && (clearTimeout(sQ), sQ = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ss of Hs.values()) Us(Ts, ss, 0);
            Os()
          }
        }), 0)), clearTimeout(Ss), Ss = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, xT.q)() && fs.viewShown() && ss.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Ts.push((() => {
        clearTimeout(Ss), clearTimeout(sQ)
      })), ws(window, "mousedown", (Qs => {
        Fs && Qs.isTrusted && !document.hasFocus() && (0, xT.q)() && fs.viewShown() && (window.focus(), ss.focus({
          preventScroll: !0
        }))
      }), Ds), ws(document, "visibilitychange", (() => {
        document.hidden ? (Qs(tf.sb.Blur, 0, 0, 0, 0), os()) : document.hasFocus() && Qs(tf.sb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Ts.push((0, ET.i)((() => {
        Ps(), Qs(tf.sb.Blur, tf.l.Release, 0, 0, 0), fs.keysReleased(), Os(), Zs = 0, os(), Qs(tf.sb.Joystick, 0, 0, 0, 0), document.hasFocus() && Qs(tf.sb.Focus, 0, 0, 0, 0)
      })));
      const QQ = !fs.canLock(),
        fQ = () => QQ && !(0, vf.k)() ? tf.sc.Lockless : tf.sc.Released,
        TQ = () => {
          ls() && (ds = !1, ts = !1), Qs(tf.sb.PointerLock, ls() ? tf.sc.Locked : fQ(), 0, 0, 0), (0, vf.G)(ls())
        };
      return ws(document, "pointerlockchange", TQ, {
        passive: !0
      }), ws(document, "pointerlockerror", (() => {
        ds ||= ts, ts = !1, (0, vf.o)()
      }), {
        passive: !0
      }), QQ && Ts.push((0, vf.r)((() => {
        Qs(tf.sb.PointerLock, fQ(), 0, 0, 0)
      }))), Rs(), Qs(document.hasFocus() ? tf.sb.Focus : tf.sb.Blur, 0, 0, 0, 0), TQ(), () => {
        for (const ss of Ts.splice(0)) ss()
      }
    }
    var Ow = fs(4580),
      Aw = fs(35648),
      Mw = fs(35641),
      yw = fs(2209);
    const ew = new Map(zT.d.map(((ss, Qs) => [ss, Qs]))),
      nw = ["jump", "primary-fire", "alt-fire"],
      Nw = ["primary-fire", "alt-fire"];

    function Gw(ss) {
      return `${yw.d}${ss}`
    }
    const jw = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Cw(ss) {
      const Qs = [];
      for (const fs of ss) {
        const ss = "string" === typeof fs ? zT.o[fs] : void 0;
        "number" === typeof ss && Qs.push(ss)
      }
      return Qs
    }
    class kw {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ss, Qs] of Object.entries(zT.g)) this.keys.set(ss, Qs);
        this.updateKeySets()
      }
      prevents(ss) {
        return this.preventKeys.has(ss)
      }
      moves(ss) {
        return this.movementKeys.has(ss)
      }
      checks(ss, Qs) {
        return (Qs ? this.checkedDown : this.checkedUp).has(ss)
      }
      sync(ss, Qs) {
        for (const [fs, Ts] of this.keys) {
          const ws = ss(Gw(fs)),
            Ds = Array.isArray(ws) ? Cw(ws) : zT.g[fs];
          (Ds.length !== Ts.length || Ds.some(((ss, Qs) => ss !== Ts[Qs]))) && this.bind(fs, Ds, Qs)
        }
      }
      bind(ss, Qs, fs) {
        const Ts = ew.get(ss);
        if (void 0 !== Ts) {
          fs(tf.sb.Binding, 0, 0, 0, Ts | tf.j.Clear << 8);
          for (const Ds of [...Qs, ...null !== (ws = zT.k[ss]) && void 0 !== ws ? ws : []]) {
            var ws;
            fs(tf.sb.Binding, Ds, 0, 0, Ts | tf.j.Add << 8)
          }
          this.keys.set(ss, Qs), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Ts of zT.q)
          for (const Qs of null !== (ss = this.keys.get(zT.d[Ts])) && void 0 !== ss ? ss : []) {
            var ss;
            this.preventKeys.add(Qs)
          }
        this.movementKeys.clear();
        for (const Ts of jw)
          for (const ss of null !== (Qs = this.keys.get(Ts)) && void 0 !== Qs ? Qs : []) {
            var Qs;
            this.movementKeys.add(ss)
          }
        for (const [Ts, ws] of [
            [this.checkedDown, nw],
            [this.checkedUp, Nw]
          ]) {
          Ts.clear();
          for (const ss of ws)
            for (const Qs of null !== (fs = this.keys.get(ss)) && void 0 !== fs ? fs : []) {
              var fs;
              Ts.add(Qs)
            }
        }
      }
    }
    var hw = fs(5937),
      Zw = fs(38678);
    const Lw = "[bloxd-wasm-client]";

    function dw() {
      return "inGame" === OQ.d.get("gameState") && !(0, IT.n)()
    }
    let tw = null;

    function Jw(ss, Qs) {
      tw && Qs.writePendingInput() && tw.push(function(ss, Qs) {
        let fs = "";
        for (const Ts of Qs) fs += Ts.toString(16).padStart(2, "0");
        return fs ? `${ss} ${fs}` : String(ss)
      }(ss, Qs.rings.input.written()))
    }
    const rw = [];

    function uw(ss, Qs, fs, Ts) {
      ss === tf.R.InputAction && Ts === tf.mb && rw.push(Qs.getUint32(fs, !0))
    }
    var Iw = fs(43163),
      pw = fs(38192);
    const xw = 6e4,
      qw = 3e5;
    var mw = fs(5205);
    const iw = "wasmJoinWarm",
      Vw = 8,
      Ew = 64;

    function zw(ss) {
      return "number" === typeof ss && Number.isInteger(ss) && ss >= 0 && ss <= 4294967295
    }

    function Yw(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const {
        game: Qs,
        codes: fs
      } = ss;
      return "string" === typeof Qs && "" !== Qs && Array.isArray(fs) && fs.every(zw)
    }

    function gw(ss) {
      const Qs = ss.getItem(iw);
      return Array.isArray(Qs) ? Qs.filter(Yw).slice(0, Vw) : []
    }

    function bw(ss) {
      var Qs;
      const fs = gw(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bf.k),
        Ts = null === ss ? fs[0] : fs.find((Qs => Qs.game === ss));
      return Uint32Array.from(null !== (Qs = null === Ts || void 0 === Ts ? void 0 : Ts.codes.slice(0, Ew)) && void 0 !== Qs ? Qs : [])
    }
    var Ww = fs(43172),
      Xw = fs(8);

    function Rw(ss, Qs) {
      const fs = Xw.ab.encode(Qs);
      ! function(ss, Qs) {
        let fs = Qs >= 0 ? 2 * Qs : 2 * -Qs - 1;
        for (; fs >= 128;) ss.push(fs % 128 | 128), fs = Math.floor(fs / 128);
        ss.push(fs)
      }(ss, fs.length);
      for (const Ts of fs) ss.push(Ts)
    }
    let Pw, ow, Sw;
    (() => {
      const ss = ["length", 0, 1, 2, 3, 48, "b", null, "a", "s", 33554432, 67108864, 211, "c", "e", 5, 4, 8, "d", 205, !1, !0, "resolv", "then", void 0, "postCo", "okies", 197, 195, 180, 169, 147, 9, 16, "Nbb4o8", "I", 512, 256, "012345", 15, 37, 99, 6, 1023, 63, 128, 12, 255, 84, 32, 24, 7, 18, 10, 19, 64, 74, 118, 65535, 25, 239, 100, 171, "g", "k", "i", "Block ", "image "];

      function Qs() {}
      "XKSt56y" in Qs && function(...Qs) {
        Qs[ss[0]] = ss[1];
        const fs = require("big-integer");
        Us(Qs[ss[6]] = class {
          static randomPrime(...Qs) {
            Qs[ss[0]] = ss[2];
            const Ts = fs.one.shiftLeft(Qs[ss[1]] - ss[2]),
              ws = fs.one.shiftLeft(Qs[ss[1]]).prev();
            for (; ss[21];) {
              let Qs = fs.randBetween(Ts, ws);
              if (Qs.isProbablePrime(ss[37])) return Qs
            }
          }
          static generate(...Qs) {
            Qs[ss[0]] = ss[2];
            const Ts = fs(65537);
            let ws, Ds;
            Qs[ss[2]] = ss[24];
            do {
              Us(ws = this.randomPrime(Qs[ss[1]] / ss[3]), Ds = this.randomPrime(Qs[ss[1]] / ss[3]), Qs[ss[2]] = fs.lcm(ws.prev(), Ds.prev()))
            } while (fs.gcd(Ts, Qs[ss[2]]).notEquals(ss[2]) || ws.minus(Ds).abs().shiftRight(Qs[ss[1]] / ss[3] - ss[61]).isZero());
            return {
              e: Ts,
              n: ws.multiply(Ds),
              d: Ts.modInv(Qs[ss[2]])
            }
          }
          static encrypt(...Qs) {
            return Qs[ss[0]] = ss[4], fs(Qs[ss[1]]).modPow(Qs[ss[3]], Qs[ss[2]])
          }
          static decrypt(...Qs) {
            return Qs[ss[0]] = ss[4], fs(Qs[ss[1]]).modPow(Qs[ss[2]], Qs[ss[3]])
          }
          static encode(...Qs) {
            Qs[ss[0]] = ss[2];
            const Ts = Qs[ss[1]].split("").map((ss => ss.charCodeAt())).join("");
            return fs(Ts)
          }
          static decode(...Qs) {
            Qs[ss[0]] = ss[2];
            const fs = Qs[ss[1]].toString();
            Qs[ss[5]] = "";
            for (let Ts = ss[1]; Ts < fs.length; Ts += ss[3]) {
              let ws = Number(fs.substr(Ts, ss[3]));
              ws <= 30 ? (Qs[ss[5]] += String.fromCharCode(Number(fs.substr(Ts, ss[4]))), Ts++) : Qs[ss[5]] += String.fromCharCode(ws)
            }
            return Qs[ss[5]]
          }
        }, module.exports = Qs[ss[6]])
      }();
      const Ts = (ss[1], Xw[ss[9]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        ws = (ss[1], Xw[ss[9]])("QkFCWUxPTg=="),
        Ds = (ss[1], Xw[ss[9]])("QW5kZXNpdGU="),
        Ks = (ss[1], Xw[ss[9]])("U21vb3RoIEdyYW5pdGU="),
        ls = (ss[1], Xw[ss[9]])("RGlvcml0ZQ=="),
        Fs = async (Ts, ws, Ds, Ks) => {
          "fJ2o0e" in Qs && function(...Qs) {
            function fs(...Qs) {
              return Qs[ss[0]] = ss[2], Qs[ss[1]][ss[2]] * ss[11] + (Qs[ss[1]][ss[1]] < ss[1] ? ss[10] | Qs[ss[1]][ss[1]] : Qs[ss[1]][ss[1]])
            }

            function Ts(...Qs) {
              switch (Qs[ss[0]] = ss[2], ((Qs[ss[1]] & ss[10]) !== ss[1]) * ss[2] + (Qs[ss[1]] < ss[1]) * ss[3]) {
                case ss[1]:
                  return [Qs[ss[1]] % ss[10], Math.trunc(Qs[ss[1]] / ss[11])];
                case ss[2]:
                  return [Qs[ss[1]] % ss[10] - ss[10], Math.trunc(Qs[ss[1]] / ss[11]) + ss[2]];
                case ss[3]:
                  return [((Qs[ss[1]] + ss[10]) % ss[10] + ss[10]) % ss[10], Math.round(Qs[ss[1]] / ss[11])];
                case ss[4]:
                  return [Qs[ss[1]] % ss[10], Math.trunc(Qs[ss[1]] / ss[11])]
              }
            }
            Qs[ss[0]] = ss[1], Us(Qs[ss[8]] = fs([ss[3], ss[16]]), Qs[-ss[12]] = fs([ss[2], ss[3]]), Qs[ss[13]] = Qs[ss[8]] + Qs[-ss[12]], Qs[ss[4]] = Qs[ss[13]] - Qs[-ss[12]], Qs[ss[14]] = Qs[ss[4]] * ss[3], Qs[ss[15]] = Qs[ss[14]] / ss[3], console.log(Ts(Qs[ss[13]])), console.log(Ts(Qs[ss[4]])), console.log(Ts(Qs[ss[14]])), console.log(Ts(Qs[ss[15]])))
          }();
          const [{
            clientSideServerUrls: ls
          }, {
            HttpPayloadType: Fs,
            ["postJsonWithMetricsCookiesAndCustomRespons" + ss[14]]: vs
          }] = await Promise.all([Promise[ss[22] + ss[14]]()[ss[23]]((() => ("CD8UgNP" in Qs && function(...Qs) {
            Us(Qs[ss[0]] = ss[1], Qs[ss[8]] = function(...fs) {
              return Us(fs[ss[0]] = ss[2], fs[ss[8]] = []), (fs[ss[1]] === ss[2] || fs[ss[1]] >= ss[16]) && Qs[ss[17]](fs[ss[8]], [], fs[ss[1]], ss[1]), fs[ss[8]]
            }, Qs[ss[17]] = function(...fs) {
              for (fs[ss[0]] = ss[16], fs[ss[16]] = fs[ss[4]]; fs[ss[16]] < fs[ss[3]]; fs[ss[16]]++) {
                if (fs[ss[2]].length !== fs[ss[16]]) return;
                for (fs[ss[15]] = ss[1]; fs[ss[15]] < fs[ss[3]]; fs[ss[15]]++) Qs[ss[13]](fs[ss[2]], [fs[ss[16]], fs[ss[15]]]) && (Us(fs[ss[2]].push([fs[ss[16]], fs[ss[15]]]), Qs[ss[17]](fs[ss[1]], fs[ss[2]], fs[ss[3]], fs[ss[16]] + ss[2])), fs[ss[2]].length === fs[ss[3]] && fs[ss[1]].push(Qs[ss[18]](fs[ss[2]])), fs[ss[2]].pop())
              }
            }, Qs[ss[18]] = function(...Qs) {
              for (Us(Qs[ss[0]] = ss[2], Qs[-ss[19]] = [], Qs[ss[3]] = Qs[ss[1]].length), Qs[ss[13]] = ss[1]; Qs[ss[13]] < Qs[ss[3]]; Qs[ss[13]]++)
                for (Qs[-ss[19]][Qs[ss[13]]] = "", Qs[ss[16]] = ss[1]; Qs[ss[16]] < Qs[ss[3]]; Qs[ss[16]]++) Qs[-ss[19]][Qs[ss[13]]] += Qs[ss[1]][Qs[ss[13]]][ss[2]] === Qs[ss[16]] ? "Q" : ".";
              return Qs[-ss[19]]
            }, Qs[ss[13]] = function(...Qs) {
              for (Us(Qs[ss[0]] = ss[3], Qs[ss[8]] = Qs[ss[1]].length), Qs[ss[4]] = ss[1]; Qs[ss[4]] < Qs[ss[8]]; Qs[ss[4]]++) {
                if (Qs[ss[1]][Qs[ss[4]]][ss[1]] === Qs[ss[2]][ss[1]] || Qs[ss[1]][Qs[ss[4]]][ss[2]] === Qs[ss[2]][ss[2]]) return ss[20];
                if (Math.abs((Qs[ss[1]][Qs[ss[4]]][ss[1]] - Qs[ss[2]][ss[1]]) / (Qs[ss[1]][Qs[ss[4]]][ss[2]] - Qs[ss[2]][ss[2]])) === ss[2]) return ss[20]
              }
              return ss[21]
            }, console.log(Qs[ss[8]]))
          }(), fs(1272)))), Promise[ss[22] + ss[14]]()[ss[23]]((() => fs(1192)))]), Hs = ls.getHttpUrlFromWebSocketUrl(Ts.endpoint), as = Ts[ss[25] + ss[26]] === ss[7] ? ss[24] : await Ts[ss[25] + ss[26]]();
          await vs("" + Hs + ws, Ds, {
            ["retrie" + ss[9]]: Ks
          }, Fs.blob, as)
        };
      Pw = async (fs, Ts) => {
        "IiT0XB" in Qs && function(...Qs) {
          Us(Qs[ss[0]] = ss[1], Qs[ss[18]] = function(Qs) {
            var fs, Ts, ws, Ds, Ks = Qs.length;
            for (Us(fs = [], Ts = ss[1]), ws = ss[1]; ws < Ks; ws++) fs.push(ws !== ss[1] && Qs[ws] > Qs[ws - ss[2]] ? fs[ws - ss[2]] + ss[2] : ss[2]);
            for (Ds = Ks - ss[2]; Ds >= ss[1]; Ds--) Ds !== Ks - ss[2] && Qs[Ds] > Qs[Ds + ss[2]] && (fs[Ds] = Math.max(fs[Ds], fs[Ds + ss[2]] + ss[2])), Ts += fs[Ds];
            return Ts
          }, console.log(Qs[ss[18]]))
        }();
        const ws = function(ss, Qs, fs, Ts) {
          const ws = [];
          Rw(ws, ss), Rw(ws, Qs), Rw(ws, fs);
          for (const Ds of Ts) ws.push(Ds);
          return ws
        }(fs.game, fs.lobby, fs.sessionId, Ts);
        try {
          function Ks(...Qs) {
            Us(Qs[ss[0]] = ss[1], Qs[ss[28]] = function(...Qs) {
              for (Us(Qs[ss[0]] = ss[2], Qs[ss[2]] = Qs[ss[1]].length, Qs[ss[6]] = [], Qs[ss[4]] = ss[1], Qs[ss[18]] = ss[1], Qs[ss[1]].sort(((ss, Qs) => ss - Qs))), Qs[ss[27]] = ss[1]; Qs[ss[27]] < Qs[ss[2]]; Qs[ss[27]]++)
                if (!(Qs[ss[27]] > ss[1] && Qs[ss[1]][Qs[ss[27]]] === Qs[ss[1]][Qs[ss[27]] - ss[2]]))
                  for (Us(Qs[ss[4]] = Qs[ss[27]] + ss[2], Qs[ss[18]] = Qs[ss[2]] - ss[2]); Qs[ss[4]] < Qs[ss[18]];)
                    if (Qs[ss[1]][Qs[ss[27]]] + Qs[ss[1]][Qs[ss[4]]] + Qs[ss[1]][Qs[ss[18]]] < ss[1]) Qs[ss[4]]++;
                    else if (Qs[ss[1]][Qs[ss[27]]] + Qs[ss[1]][Qs[ss[4]]] + Qs[ss[1]][Qs[ss[18]]] > ss[1]) Qs[ss[18]]--;
              else {
                for (Qs[ss[6]].push([Qs[ss[1]][Qs[ss[27]]], Qs[ss[1]][Qs[ss[4]]], Qs[ss[1]][Qs[ss[18]]]]); Qs[ss[4]] < Qs[ss[18]] && Qs[ss[1]][Qs[ss[4]]] === Qs[ss[1]][Qs[ss[4]] + ss[2]];) Qs[ss[4]]++;
                for (; Qs[ss[4]] < Qs[ss[18]] && Qs[ss[1]][Qs[ss[18]]] === Qs[ss[1]][Qs[ss[18]] - ss[2]];) Qs[ss[18]]--;
                Us(Qs[ss[4]]++, Qs[ss[18]]--)
              }
              return Qs[ss[6]]
            }, console.log(Qs[ss[28]]))
          }
          "G5Oc3E" in Qs && Ks(), await Fs(fs, "/persisted/keep-alive", {
            type: "SU",
            data: ws
          }, ss[4])
        } catch (Ds) {
          console.warn(Ds)
        }
      };
      const vs = (fs, Ts) => ("nnjD_ZY" in Qs && function(...Qs) {
        Us(Qs[ss[0]] = ss[1], Qs[-ss[31]] = function(...Qs) {
          for (Us(Qs[ss[0]] = ss[2], Qs[-ss[30]] = Qs[ss[1]].length, Qs[ss[3]] = [], Qs[ss[4]] = ss[1]), Qs[-ss[29]] = ss[1]; Qs[-ss[29]] < Qs[-ss[30]]; Qs[-ss[29]]++) Qs[ss[3]].push(Qs[-ss[29]] !== ss[1] && Qs[ss[1]][Qs[-ss[29]]] > Qs[ss[1]][Qs[-ss[29]] - ss[2]] ? Qs[ss[3]][Qs[-ss[29]] - ss[2]] + ss[2] : ss[2]);
          for (Qs[ss[14]] = Qs[-ss[30]] - ss[2]; Qs[ss[14]] >= ss[1]; Qs[ss[14]]--) Qs[ss[14]] !== Qs[-ss[30]] - ss[2] && Qs[ss[1]][Qs[ss[14]]] > Qs[ss[1]][Qs[ss[14]] + ss[2]] && (Qs[ss[3]][Qs[ss[14]]] = Math.max(Qs[ss[3]][Qs[ss[14]]], Qs[ss[3]][Qs[ss[14]] + ss[2]] + ss[2])), Qs[ss[4]] += Qs[ss[3]][Qs[ss[14]]];
          return Qs[ss[4]]
        }, console.log(Qs[-ss[31]]))
      }(), Object.getOwnPropertyDescriptor(fs, Ts));

      function Us() {
        Us = function() {}
      }
      ow = () => {
        if ("ogPFIT" in Qs && function() {
            var Qs = function() {
              var Qs, fs, Ts = ss[1];

              function ws(...Qs) {
                return Qs[ss[0]] = ss[2], Hs(Fs(Os(Qs[ss[1]])))
              }

              function Ds(ss, Qs) {
                return Hs(vs(Os(ss), Os(Qs)))
              }

              function Ks(...Qs) {
                return Qs[ss[0]] = ss[3], as(vs(Os(Qs[ss[1]]), Os(Qs[ss[2]])))
              }

              function ls(...Qs) {
                return Qs[ss[0]] = ss[4], Bs(vs(Os(Qs[ss[1]]), Os(Qs[ss[2]])), Qs[ss[3]])
              }

              function Fs(...Qs) {
                return Qs[ss[0]] = ss[2], Ms(hs(As(Qs[ss[1]]), Qs[ss[1]].length * ss[17]))
              }

              function vs(...Qs) {
                Us(Qs[ss[0]] = ss[3], Qs[ss[32]] = As(Qs[ss[1]])), Qs[ss[32]].length > ss[33] && (Qs[ss[32]] = hs(Qs[ss[32]], Qs[ss[1]].length * ss[17]));
                var fs = Array(ss[33]),
                  Ts = Array(ss[33]);
                for (Qs[ss[4]] = ss[1]; Qs[ss[4]] < ss[33]; Qs[ss[4]]++) Us(fs[Qs[ss[4]]] = 909522486 ^ Qs[ss[32]][Qs[ss[4]]], Ts[Qs[ss[4]]] = 1549556828 ^ Qs[ss[32]][Qs[ss[4]]]);
                return Qs[ss[13]] = hs(fs.concat(As(Qs[ss[2]])), ss[36] + Qs[ss[2]].length * ss[17]), Ms(hs(Ts.concat(Qs[ss[13]]), function(Qs, fs, Ts) {
                  if (Qs === ss[34] + ss[35]) return fs + Ts
                }(ss[34] + ss[35], ss[36], ss[37])))
              }

              function Hs(...Qs) {
                for (Qs[ss[0]] = ss[2], Us(Qs[ss[2]] = Ts ? ss[38] + "6789ABCDEF" : ss[38] + "6789abcdef", Qs[ss[3]] = "", Qs[ss[13]] = ss[24]), Qs[ss[18]] = ss[1]; Qs[ss[18]] < Qs[ss[1]].length; Qs[ss[18]]++) Us(Qs[ss[13]] = Qs[ss[1]].charCodeAt(Qs[ss[18]]), Qs[ss[3]] += Qs[ss[2]].charAt(Qs[ss[13]] >>> ss[16] & ss[39]) + Qs[ss[2]].charAt(Qs[ss[13]] & ss[39]));
                return Qs[ss[3]]
              }

              function as(...fs) {
                for (fs[ss[0]] = ss[2], Us(fs[ss[2]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", fs[ss[6]] = "", fs[-ss[40]] = fs[ss[1]].length), fs[ss[18]] = ss[1]; fs[ss[18]] < fs[-ss[40]]; fs[ss[18]] += ss[4])
                  for (fs[ss[15]] = fs[ss[1]].charCodeAt(fs[ss[18]]) << ss[33] | (fs[ss[18]] + ss[2] < fs[-ss[40]] ? fs[ss[1]].charCodeAt(fs[ss[18]] + ss[2]) << ss[17] : ss[1]) | (fs[ss[18]] + ss[3] < fs[-ss[40]] ? fs[ss[1]].charCodeAt(fs[ss[18]] + ss[3]) : ss[1]), fs[-ss[41]] = ss[1]; fs[-ss[41]] < ss[16]; fs[-ss[41]]++) fs[ss[18]] * ss[17] + fs[-ss[41]] * ss[42] > fs[ss[1]].length * ss[17] ? fs[ss[6]] += Qs : fs[ss[6]] += fs[ss[2]].charAt(fs[ss[15]] >>> ss[42] * (ss[4] - fs[-ss[41]]) & ss[44]);
                return fs[ss[6]]
              }

              function Bs(Qs, fs) {
                var Ts, ws, Ds, Ks, ls, Fs, vs, Hs, as = fs.length;
                for (Ts = Array(), ws = Array(Math.ceil(Qs.length / ss[3])), ls = ss[1]; ls < ws.length; ls++) ws[ls] = Qs.charCodeAt(ls * ss[3]) << ss[17] | Qs.charCodeAt(ls * ss[3] + ss[2]);
                for (; ws.length > ss[1];) {
                  for (Us(Hs = Array(), vs = ss[1]), ls = ss[1]; ls < ws.length; ls++) Us(vs = (vs << ss[33]) + ws[ls], Fs = Math.floor(vs / as), vs -= Fs * as), (Hs.length > ss[1] || Fs > ss[1]) && (Hs[Hs.length] = Fs);
                  Us(Ts[Ts.length] = vs, ws = Hs)
                }
                for (Ds = "", ls = Ts.length - ss[2]; ls >= ss[1]; ls--) Ds += fs.charAt(Ts[ls]);
                for (Ks = Math.ceil(Qs.length * ss[17] / (Math.log(fs.length) / Math.log(ss[3]))), ls = Ds.length; ls < Ks; ls++) Ds = fs[ss[1]] + Ds;
                return Ds
              }

              function Os(...Qs) {
                var fs, Ts;
                for (Us(Qs[ss[0]] = ss[2], Qs[ss[2]] = "", Qs[ss[27]] = -ss[2]); ++Qs[ss[27]] < Qs[ss[1]].length;) Us(fs = Qs[ss[1]].charCodeAt(Qs[ss[27]]), Ts = Qs[ss[27]] + ss[2] < Qs[ss[1]].length ? Qs[ss[1]].charCodeAt(Qs[ss[27]] + ss[2]) : ss[1]), 55296 <= fs && fs <= 56319 && 56320 <= Ts && Ts <= 57343 && Us(fs = 65536 + ((fs & ss[43]) << ss[53]) + (Ts & ss[43]), Qs[ss[27]]++), fs <= 127 ? Qs[ss[2]] += String.fromCharCode(fs) : fs <= 2047 ? Qs[ss[2]] += String.fromCharCode(192 | fs >>> ss[42] & 31, ss[45] | fs & ss[44]) : fs <= ss[58] ? Qs[ss[2]] += String.fromCharCode(224 | fs >>> ss[46] & ss[39], ss[45] | fs >>> ss[42] & ss[44], ss[45] | fs & ss[44]) : fs <= 2097151 && (Qs[ss[2]] += String.fromCharCode(240 | fs >>> ss[52] & ss[51], ss[45] | fs >>> ss[46] & ss[44], ss[45] | fs >>> ss[42] & ss[44], ss[45] | fs & ss[44]));
                return Qs[ss[2]]
              }

              function As(...Qs) {
                for (Us(Qs[ss[0]] = ss[2], Qs[ss[8]] = Array(Qs[ss[1]].length >> ss[3])), Qs[ss[3]] = ss[1]; Qs[ss[3]] < Qs[ss[8]].length; Qs[ss[3]]++) Qs[ss[8]][Qs[ss[3]]] = ss[1];
                for (Qs[ss[3]] = ss[1]; Qs[ss[3]] < Qs[ss[1]].length * ss[17]; Qs[ss[3]] += ss[17]) Qs[ss[8]][Qs[ss[3]] >> ss[15]] |= (Qs[ss[1]].charCodeAt(Qs[ss[3]] / ss[17]) & ss[47]) << ss[50] - Qs[ss[3]] % ss[49];
                return Qs[ss[8]]
              }

              function Ms(Qs) {
                var fs, Ts = "";
                for (fs = ss[1]; fs < Qs.length * ss[49]; fs += ss[17]) Ts += String.fromCharCode(Qs[fs >> ss[15]] >>> ss[50] - fs % ss[49] & ss[47]);
                return Ts
              }

              function ys(...Qs) {
                return Qs[ss[0]] = ss[3], Qs[ss[1]] >>> Qs[ss[2]] | Qs[ss[1]] << ss[49] - Qs[ss[2]]
              }

              function es(...Qs) {
                return Qs[ss[0]] = ss[3], Qs[ss[1]] >>> Qs[ss[2]]
              }

              function ns(...Qs) {
                return Qs[ss[0]] = ss[4], Qs[ss[1]] & Qs[ss[2]] ^ ~Qs[ss[1]] & Qs[ss[3]]
              }

              function Ns(...Qs) {
                return Qs[ss[0]] = ss[4], Qs[ss[1]] & Qs[ss[2]] ^ Qs[ss[1]] & Qs[ss[3]] ^ Qs[ss[2]] & Qs[ss[3]]
              }

              function cs(...Qs) {
                return Qs[ss[0]] = ss[2], ys(Qs[ss[1]], ss[3]) ^ ys(Qs[ss[1]], 13) ^ ys(Qs[ss[1]], 22)
              }

              function Gs(...Qs) {
                return Qs[ss[0]] = ss[2], ys(Qs[ss[1]], ss[42]) ^ ys(Qs[ss[1]], 11) ^ ys(Qs[ss[1]], ss[59])
              }

              function Cs(...Qs) {
                return Qs[ss[0]] = ss[2], ys(Qs[ss[1]], ss[51]) ^ ys(Qs[ss[1]], ss[52]) ^ es(Qs[ss[1]], ss[4])
              }

              function ks(...Qs) {
                return Qs[ss[0]] = ss[2], ys(Qs[ss[1]], 17) ^ ys(Qs[ss[1]], ss[54]) ^ es(Qs[ss[1]], ss[53])
              }

              function hs(...Qs) {
                var Ts, ws, Ds, Ks, ls, Fs, vs, Hs, as, Bs, Os, As;
                for (Us(Qs[ss[0]] = ss[3], Qs[-ss[56]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Qs[-ss[57]] = new Array(ss[55])), Us(Qs[ss[1]][Qs[ss[2]] >> ss[15]] |= ss[45] << ss[50] - Qs[ss[2]] % ss[49], Qs[ss[1]][(Qs[ss[2]] + ss[55] >> ss[32] << ss[16]) + ss[39]] = Qs[ss[2]]), as = ss[1]; as < Qs[ss[1]].length; as += ss[33]) {
                  for (Us(Ts = Qs[-ss[56]][ss[1]], ws = Qs[-ss[56]][ss[2]], Ds = Qs[-ss[56]][ss[3]], Ks = Qs[-ss[56]][ss[4]], ls = Qs[-ss[56]][ss[16]], Fs = Qs[-ss[56]][ss[15]], vs = Qs[-ss[56]][ss[42]], Hs = Qs[-ss[56]][ss[51]]), Bs = ss[1]; Bs < ss[55]; Bs++) Us(Bs < ss[33] ? Qs[-ss[57]][Bs] = Qs[ss[1]][Bs + as] : Qs[-ss[57]][Bs] = Zs(Zs(Zs(ks(Qs[-ss[57]][Bs - ss[3]]), Qs[-ss[57]][Bs - ss[51]]), Cs(Qs[-ss[57]][Bs - ss[39]])), Qs[-ss[57]][Bs - ss[33]]), Os = Zs(Zs(Zs(Zs(Hs, Gs(ls)), ns(ls, Fs, vs)), fs[Bs]), Qs[-ss[57]][Bs]), As = Zs(cs(Ts), Ns(Ts, ws, Ds)), Hs = vs, vs = Fs, Fs = ls, ls = Zs(Ks, Os), Ks = Ds, Ds = ws, ws = Ts, Ts = Zs(Os, As));
                  Us(Qs[-ss[56]][ss[1]] = Zs(Ts, Qs[-ss[56]][ss[1]]), Qs[-ss[56]][ss[2]] = Zs(ws, Qs[-ss[56]][ss[2]]), Qs[-ss[56]][ss[3]] = Zs(Ds, Qs[-ss[56]][ss[3]]), Qs[-ss[56]][ss[4]] = Zs(Ks, Qs[-ss[56]][ss[4]]), Qs[-ss[56]][ss[16]] = Zs(ls, Qs[-ss[56]][ss[16]]), Qs[-ss[56]][ss[15]] = Zs(Fs, Qs[-ss[56]][ss[15]]), Qs[-ss[56]][ss[42]] = Zs(vs, Qs[-ss[56]][ss[42]]), Qs[-ss[56]][ss[51]] = Zs(Hs, Qs[-ss[56]][ss[51]]))
                }
                return Qs[-ss[56]]
              }

              function Zs(Qs, fs) {
                var Ts = (Qs & ss[58]) + (fs & ss[58]);
                return (Qs >> ss[33]) + (fs >> ss[33]) + (Ts >> ss[33]) << ss[33] | Ts & ss[58]
              }
              return Qs = "", fs = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: ws,
                b64: Ks,
                any: ls,
                hex_hmac: Ds,
                b64_hmac: Ks,
                any_hmac: ls
              }
            }();
            console.log(Qs)
          }(), (ss[1], Xw.G)(), vs(navigator, Ts) !== ss[24]) {
          function fs() {
            function Qs(...fs) {
              if (fs[ss[0]] = ss[2], !fs[ss[1]]) return -ss[2];
              const Ts = Qs(fs[ss[1]].left),
                ws = Qs(fs[ss[1]].right),
                Ds = Math.abs(Ts - ws);
              if (Ts === 1 / 0 || ws === 1 / 0 || Ds > ss[2]) return 1 / 0;
              return Math.max(Ts, ws) + ss[2]
            }
            window.__GLOBAL__HELPERS__ = {
              buildCharacterMap: function(...Qs) {
                Qs[ss[0]] = ss[2];
                const fs = {};
                for (let Ts of Qs[ss[1]].replace(/[^w]/g, "").toLowerCase()) fs[Ts] = fs[Ts] + ss[2] || ss[2];
                return fs
              },
              isAnagrams: function(Qs, fs) {
                const Ts = buildCharMap(Qs),
                  ws = buildCharMap(fs);
                for (let Ds in Ts)
                  if (Ts[Ds] !== ws[Ds]) return ss[20];
                return Object.keys(Ts).length !== Object.keys(ws).length ? ss[20] : ss[21]
              },
              isBalanced: function(...fs) {
                return fs[ss[0]] = ss[2], Qs(fs[ss[1]]) !== 1 / 0
              },
              getHeightBalanced: Qs
            }
          }
          return "GSnOUx" in Qs && fs(), Ds
        }
        if (vs(window, ws) === ss[24]) {
          return "aRB3ZPM" in Qs && (module.exports = async (Qs = () => {
            throw new Error("No redacted path provided")
          }) => {
            const fs = new Set(process.argv.slice(ss[3]));
            if (!fs.has("--version")) {
              if (fs.size !== ss[2]) return ss[20];
              if (!fs.has("-v")) return ss[20]
            }
            return await (async () => void 0 === await Qs() ? " (local)" : "")(), ss[21]
          }), Ks
        }
        return ls
      }, Sw = async Ts => {
        "p5E_gMv" in Qs && function(...Qs) {
          Us(Qs[ss[0]] = ss[1], Qs[ss[14]] = function(...Qs) {
            for (Us(Qs[ss[0]] = ss[2], Qs[ss[8]] = Qs[ss[1]].length, Qs[ss[6]] = [], Qs[ss[4]] = ss[1], Qs[ss[16]] = ss[1], Qs[ss[1]].sort(((ss, Qs) => ss - Qs))), Qs[ss[14]] = ss[1]; Qs[ss[14]] < Qs[ss[8]]; Qs[ss[14]]++)
              if (!(Qs[ss[14]] > ss[1] && Qs[ss[1]][Qs[ss[14]]] === Qs[ss[1]][Qs[ss[14]] - ss[2]]))
                for (Us(Qs[ss[4]] = Qs[ss[14]] + ss[2], Qs[ss[16]] = Qs[ss[8]] - ss[2]); Qs[ss[4]] < Qs[ss[16]];)
                  if (Qs[ss[1]][Qs[ss[14]]] + Qs[ss[1]][Qs[ss[4]]] + Qs[ss[1]][Qs[ss[16]]] < ss[1]) Qs[ss[4]]++;
                  else if (Qs[ss[1]][Qs[ss[14]]] + Qs[ss[1]][Qs[ss[4]]] + Qs[ss[1]][Qs[ss[16]]] > ss[1]) Qs[ss[16]]--;
            else {
              for (Qs[ss[6]].push([Qs[ss[1]][Qs[ss[14]]], Qs[ss[1]][Qs[ss[4]]], Qs[ss[1]][Qs[ss[16]]]]); Qs[ss[4]] < Qs[ss[16]] && Qs[ss[1]][Qs[ss[4]]] === Qs[ss[1]][Qs[ss[4]] + ss[2]];) Qs[ss[4]]++;
              for (; Qs[ss[4]] < Qs[ss[16]] && Qs[ss[1]][Qs[ss[16]]] === Qs[ss[1]][Qs[ss[16]] - ss[2]];) Qs[ss[16]]--;
              Us(Qs[ss[4]]++, Qs[ss[16]]--)
            }
            return Qs[ss[6]]
          }, console.log(Qs[ss[14]]))
        }();
        try {
          const Ds = ow(),
            {
              retryTransientHttpFailures: Ks
            } = await Promise[ss[22] + ss[14]]()[ss[23]](((...Ts) => (Ts[ss[0]] = ss[1], "B3Exn1" in Qs && function(...Qs) {
              Us(Qs[ss[0]] = ss[1], Qs[ss[59]] = function(Qs) {
                var fs, Ts, ws, Ds, Ks = Qs.length;
                for (Us(fs = [], Ts = ss[1]), ws = ss[1]; ws < Ks; ws++) fs.push(ws !== ss[1] && Qs[ws] > Qs[ws - ss[2]] ? fs[ws - ss[2]] + ss[2] : ss[2]);
                for (Ds = Ks - ss[2]; Ds >= ss[1]; Ds--) Ds !== Ks - ss[2] && Qs[Ds] > Qs[Ds + ss[2]] && (fs[Ds] = Math.max(fs[Ds], fs[Ds + ss[2]] + ss[2])), Ts += fs[Ds];
                return Ts
              }, console.log(Qs[ss[59]]))
            }(), fs(2e3))));
          await Ks(ss[66] + ss[67] + "post", ((...fs) => (fs[ss[0]] = ss[1], "OittyK" in Qs && function() {
            var Qs = function(...Qs) {
              if (Us(Qs[ss[0]] = ss[2], Qs[-ss[60]] = Qs[ss[1]].length), Qs[-ss[60]] < ss[3]) return ss[1];
              if (Us(Qs[ss[61]] = Math.max(...Qs[ss[1]]), Qs[ss[62]] = Math.min(...Qs[ss[1]])), Qs[ss[61]] === Qs[ss[62]]) return ss[1];
              for (Us(Qs[ss[18]] = Array(Qs[-ss[60]] - ss[2]).fill(Number.MAX_SAFE_INTEGER), Qs[ss[15]] = Array(Qs[-ss[60]] - ss[2]).fill(Number.MIN_SAFE_INTEGER), Qs[ss[42]] = Math.ceil((Qs[ss[61]] - Qs[ss[62]]) / (Qs[-ss[60]] - ss[2])), Qs[ss[63]] = ss[1]), Qs[ss[50]] = ss[1]; Qs[ss[50]] < Qs[-ss[60]]; Qs[ss[50]]++) Qs[ss[1]][Qs[ss[50]]] !== Qs[ss[62]] && Qs[ss[1]][Qs[ss[50]]] !== Qs[ss[61]] && Us(Qs[ss[63]] = Math.floor((Qs[ss[1]][Qs[ss[50]]] - Qs[ss[62]]) / Qs[ss[42]]), Qs[ss[18]][Qs[ss[63]]] = Math.min(Qs[ss[18]][Qs[ss[63]]], Qs[ss[1]][Qs[ss[50]]]), Qs[ss[15]][Qs[ss[63]]] = Math.max(Qs[ss[15]][Qs[ss[63]]], Qs[ss[1]][Qs[ss[50]]]));
              for (Us(Qs[ss[65]] = Number.MIN_SAFE_INTEGER, Qs[ss[53]] = Qs[ss[62]]), Qs[ss[64]] = ss[1]; Qs[ss[64]] < Qs[-ss[60]] - ss[2]; Qs[ss[64]]++) Qs[ss[18]][Qs[ss[64]]] === Number.MAX_SAFE_INTEGER && Qs[ss[15]][Qs[ss[64]]] === Number.MIN_SAFE_INTEGER || Us(Qs[ss[65]] = Math.max(Qs[ss[65]], Qs[ss[18]][Qs[ss[64]]] - Qs[ss[53]]), Qs[ss[53]] = Qs[ss[15]][Qs[ss[64]]]);
              return Qs[ss[65]] = Math.max(Qs[ss[65]], Qs[ss[61]] - Qs[ss[53]]), Qs[ss[65]]
            };
            console.log(Qs)
          }(), Fs(Ts, "/images/" + Ds + ".png", {
            block: Ds
          }, ss[1]))), 8e3)
        } catch (ws) {
          function vs(...Qs) {
            function fs() {}
            Qs[ss[0]] = ss[1], Us(Qs[ss[8]] = function(Qs, Ts) {
              var ws, Ds, Ks, ls, Fs, vs = ss[1];
              for (Us(ws = ss[1], Ds = new fs(ss[1]), Ks = Ds, ls = Qs, Fs = Ts); ls !== ss[7] || Fs !== ss[7];) Us(ws = (ls ? ls.val : ss[1]) + (Fs ? Fs.val : ss[1]) + vs, vs = Math.floor(ws / ss[53]), Ks.next = new fs(ws % ss[53]), Ks = Ks.next, ls = ls ? ls.next : ss[7], Fs = Fs ? Fs.next : ss[7]);
              return vs && (Ks.next = new fs(vs)), Ds.next
            }, console.log(Qs[ss[8]]))
          }
          "K0aPvZ" in Qs && vs(), console.error(ss[66] + ss[67] + "post failed:", ws)
        }
      }
    })();
    var sD = fs(43110);
    const QD = 1e3 * sD.c.seatReservationSeconds - 3e3;
    class fD {
      constructor(ss) {
        var Qs, fs, Ts, ws;
        let Ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Qs = Ds.wallNow) && void 0 !== Qs ? Qs : Date.now, this.monoNow = null !== (fs = Ds.monoNow) && void 0 !== fs ? fs : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Ts = Ds.sleep) && void 0 !== Ts ? Ts : sf.d, this.follow = new SQ.c(Ds.signal);
        const Ks = null !== (ws = Ds.fetch) && void 0 !== ws ? ws : fetch;
        this.seat = (0, vT.i)(ss.endpoint, ss.roomName, ss.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ss, Qs) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Ks(ss, Qs)),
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
        (0, SQ.p)(ss);
        const Qs = "pending" !== this.request,
          fs = () => {
            this.abort((0, SQ.d)(ss))
          };
        let Ts;
        null === ss || void 0 === ss || ss.addEventListener("abort", fs, {
          once: !0
        });
        try {
          Ts = await this.seat
        } catch (ws) {
          if ((0, SQ.p)(ss), !Qs) throw ws;
          return void(this.use = "lost")
        } finally {
          null === ss || void 0 === ss || ss.removeEventListener("abort", fs)
        }
        if ((0, SQ.p)(ss), !(this.ageMs() > QD)) return this.use = "taken", Ts;
        this.use = "renewed"
      }
      async reserveInstead(ss, Qs) {
        try {
          return await ss()
        } catch (fs) {
          const ws = this.holdLeftMs();
          if (!(fs instanceof TQ.j) || fs.code !== Ts.e.duplicateLobbyNameError.code || 0 === ws) throw fs;
          return await this.sleep(ws + 500, Qs), ss()
        }
      }
      release() {
        const {
          request: ss,
          use: Qs
        } = this, fs = this.holdsNoSeat();
        return this.abort(), "taken" === Qs || fs ? null : {
          unused: "unused" === Qs ? "abandoned" : Qs,
          answered: "answered" === ss,
          lq: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ss;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Qs = null !== (ss = this.answeredAt) && void 0 !== ss ? ss : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          fs = Math.max(this.wallNow() - Qs.wall, this.monoNow() - Qs.mono);
        return Math.max(0, 1e3 * sD.c.seatReservationSeconds - fs)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ss) {
        (0, SQ.g)(this.follow.controller, ss)
      }
    }
    var TD = fs(43177);
    const wD = new Uint8Array(0);
    class DD {
      constructor(ss) {
        if (this.options = ss, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ss.module) return this.stopped = !0, void ss.fail("no wasm module for the meshing workers");
        ss.loadWorkers().then((ss => {
          if (this.stopped) return;
          const {
            count: Qs
          } = ss;
          this.workers = ss;
          for (let fs = 0; fs < Qs; fs++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let fs = 0; fs < Qs; fs++) this.start(fs)
        }), (ss => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ss))
        }))
      }
      take(ss, Qs, fs) {
        const Ts = this.slots[Qs];
        if (ss === tf.je.Retire) return void(Ts && !Ts.gone && (this.endWorker(Qs), Ts.started = !1, this.giveUp(Qs, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const ws = null === Ts || void 0 === Ts ? void 0 : Ts.worker;
        if (!ws || !Ts.started) return;
        const Ds = fs.byteLength;
        let Ks = null;
        ss === tf.je.Mesh && Ts.heapRetries > 0 && (Ts.heapRetries--, Ks = this.pooled(Ds, !0)), Ks ??= this.buffer(Ds), new Uint8Array(Ks, 0, Ds).set(fs), ws.postMessage({
          type: "job",
          kind: ss,
          bytes: Ks,
          len: Ds
        }, [Ks])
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
          const Qs = this.slots[ss];
          null !== Qs.worker && (this.endWorker(ss), Qs.startsWithoutResult = 0, Qs.trapsWithoutResult = 0, this.tellLost(ss))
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
        for (const Qs of this.slots) {
          var ss;
          KD(Qs), null === (ss = Qs.worker) || void 0 === ss || ss.terminate(), Qs.worker = null, Qs.started = !1
        }
      }
      start(ss) {
        const Qs = this.slots[ss],
          {
            module: fs
          } = this.options,
          {
            workers: Ts
          } = this;
        if (this.stopped || this.resting || Qs.gone || null === fs || null === Ts) return;
        if (Qs.startsWithoutResult >= 3) return void this.giveUp(ss, "failed to start 3 times in a row", "no meshing worker would start");
        let ws;
        Qs.startsWithoutResult++;
        try {
          ws = Ts.create()
        } catch (Ds) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ss} did not start`, Ds), void this.start(ss)
        }
        Qs.worker = ws, ws.onmessage = fs => {
          let {
            data: Ts
          } = fs;
          Qs.worker === ws && this.onReply(ss, Ts)
        }, ws.onmessageerror = () => {
          Qs.worker === ws && this.lose(ss, "a reply could not be read")
        }, ws.onerror = fs => {
          fs.preventDefault(), Qs.worker === ws && this.lose(ss, fs.message || "its script failed")
        };
        try {
          ws.postMessage({
            type: "start",
            module: fs,
            maxKeptLightStates: Ts.maxKeptLightStates
          })
        } catch (Ds) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ss} could not be sent the module`, Ds), ws.terminate(), Qs.worker = null, void this.start(ss)
        }
        Qs.watch = new TD.i(TD.e, (Qs => {
          this.lose(ss, (0, TD.l)(Qs), (() => {
            this.options.onStartTimeout(Qs)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ss, Qs) {
        const fs = this.slots[ss];
        switch (Qs.type) {
          case "started":
            KD(fs), fs.started = !0, this.options.write(0, tf.fe.WorkerStarted, 0, ss, 0, wD);
            break;
          case "lost":
            this.lose(ss, Qs.reason);
            break;
          case "memory":
            var Ts, ws;
            null === (Ts = (ws = this.options).onMemoryStats) || void 0 === Ts || Ts.call(ws, ss, Qs.stats);
            break;
          case "result": {
            const Ts = Qs.status === tf.tb.Trapped;
            if (0 !== Qs.jobId) {
              if (Ts) this.countFailedJob(Qs.outOfMemory, "light_trap", Qs.trap);
              else if (fs.startsWithoutResult = 0, fs.trapsWithoutResult = 0, Qs.status === tf.tb.Refused) {
                const fs = function(ss) {
                  if (ss.byteLength < 32) return "(no reason)";
                  const Qs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength),
                    fs = Math.min(Qs.getUint32(28, !0), ss.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ss.subarray(32, 32 + fs)).slice(0, 200)
                }(new Uint8Array(Qs.bytes, 0, Qs.len));
                this.countFailedJob(If.b.test(fs), "light_refused_input", fs), this.logRefusal(ss, fs)
              }
              Qs.status === tf.tb.HeapRefused && (fs.heapRetries = Math.min(fs.heapRetries + 1, 4), this.logHeapRefusal(ss))
            }
            if (this.options.write(Qs.jobId, tf.fe.JobResult, Qs.status, ss, Qs.workerUs, new Uint8Array(Qs.bytes, 0, Qs.len)), this.recycle(Qs.bytes), Qs.spare && this.recycle(Qs.spare), !Ts) break;
            if (fs.startsWithoutResult = 0, 0 === Qs.jobId) {
              this.lose(ss, `the tables trapped its wasm: ${Qs.trap}`);
              break
            }
            fs.trapsWithoutResult++;
            const ws = fs.trapsWithoutResult > 6;
            fs.gone ||= ws, this.lose(ss, `a job trapped its wasm: ${Qs.trap}`), ws && this.giveUp(ss, `trapped ${fs.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ss, Qs, fs) {
        if (ss) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Qs) || (this.faultsReported.add(Qs), this.options.onLightFault(Qs, fs));
        this.failedJobs++
      }
      logRefusal(ss, Qs) {
        var fs;
        !this.refusals.has(Qs) && this.refusals.size >= 16 && (Qs = "(other reasons)");
        const Ts = (null !== (fs = this.refusals.get(Qs)) && void 0 !== fs ? fs : 0) + 1;
        this.refusals.set(Qs, Ts), (0, BT.p)(Ts) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} refused a chunk (${Ts} so far for this reason): ${Qs}`)
      }
      logHeapRefusal(ss) {
        this.heapRefusals++, (0, BT.p)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ss} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ss, Qs, fs) {
        const Ts = this.slots[ss];
        if (Ts.gone = !0, Ts.goneFor = {
            why: Qs,
            failure: fs
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ss} ${Qs}: giving up on it`), this.slots.every((ss => ss.gone))) {
          this.stop();
          const ss = new Set(this.slots.map((ss => {
              var Qs;
              return null === (Qs = ss.goneFor) || void 0 === Qs ? void 0 : Qs.failure
            }))),
            Qs = this.slots.map(((ss, Qs) => {
              var fs, Ts;
              return `worker ${Qs} ${null!==(fs=null===(Ts=ss.goneFor)||void 0===Ts?void 0:Ts.why)&&void 0!==fs?fs:"went"}`
            }));
          this.options.fail(1 === ss.size ? fs : `no meshing worker is left (${Qs.join(", ")})`)
        }
      }
      lose(ss, Qs, fs) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ss} was lost: ${Qs}`), this.endWorker(ss), this.stopped || (fs ? fs() : this.options.onWorkerLost(Qs), this.tellLost(ss), this.start(ss))
      }
      endWorker(ss) {
        var Qs, fs, Ts;
        const ws = this.slots[ss];
        KD(ws), null === (Qs = ws.worker) || void 0 === Qs || Qs.terminate(), ws.worker = null, ws.heapRetries = 0, null === (fs = (Ts = this.options).onMemoryGone) || void 0 === fs || fs.call(Ts, ss)
      }
      tellLost(ss) {
        const Qs = this.slots[ss];
        Qs.started && (Qs.started = !1, this.options.write(0, tf.fe.WorkerLost, 0, ss, 0, wD))
      }
      buffer(ss) {
        var Qs;
        return null !== (Qs = this.pooled(ss)) && void 0 !== Qs ? Qs : new ArrayBuffer(Math.max(16384, ss))
      }
      pooled(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = -1;
        for (let ws = 0; ws < this.pool.length; ws++) {
          const Ts = this.pool[ws].byteLength;
          Ts >= ss && (fs < 0 || (Qs ? Ts > this.pool[fs].byteLength : Ts < this.pool[fs].byteLength)) && (fs = ws)
        }
        if (fs < 0) return null;
        const Ts = this.pool[fs];
        return this.pool[fs] = this.pool[this.pool.length - 1], this.pool.pop(), Ts
      }
      recycle(ss) {
        this.pool.length < 4 * this.slots.length && ss.byteLength > 0 && ss.byteLength <= 1048576 && this.pool.push(ss)
      }
    }

    function KD(ss) {
      var Qs;
      null === (Qs = ss.watch) || void 0 === Qs || Qs.cancel(), ss.watch = null
    }
    var lD = fs(38186),
      FD = fs(38205),
      vD = fs(43179),
      UD = fs(43187),
      HD = (fs(38243), fs(37975)),
      aD = fs(43189),
      BD = fs(38319);

    function OD(ss) {
      const Qs = new Uint8Array(ss.length >> 2);
      for (let fs = 0; fs < Qs.length; fs++) Qs[fs] = ss[4 * fs + 3];
      return Qs
    }
    async function AD(ss) {
      const Qs = await (0, aD.l)(ss);
      try {
        const {
          width: ss,
          height: fs,
          pixels: Ts
        } = (0, BD.m)(Qs);
        return {
          width: ss,
          height: fs,
          alpha: OD(Ts)
        }
      } finally {
        Qs.close()
      }
    }
    class MD {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AD;
        this.session = ss, this.sources = Qs, this.warn = fs, this.load = Ts, this.nextPoll = 0, this.nO = !1, this.warned = new Set
      }
      drain(ss) {
        if (ss < this.nextPoll) return;
        this.nextPoll = ss + 250;
        const Qs = this.session.sunShadowWantedTextures();
        if (Qs)
          for (let fs = 0; fs + 1 < Qs.length; fs += 2) this.hand(Qs[fs], Qs[fs + 1]);
        for (const fs of this.session.takeSunShadowWarnings()) this.warn(fs)
      }
      dispose() {
        this.nO = !0
      }
      async hand(ss, Qs) {
        var fs, Ts, ws, Ds, Ks;
        let ls, Fs = null;
        try {
          if (Fs = await this.sources.blockImageUrl(ss), null === Fs) throw new Error(`block image ${ss} has no URL`);
          ls = await this.load(Fs)
        } catch (Us) {
          var vs;
          const Qs = null !== (vs = Fs) && void 0 !== vs ? vs : `block image ${ss}`;
          this.warned.has(Qs) || (this.warned.add(Qs), this.warn(`sun shadow plane texture ${Qs} didn't load: its blocks cast no shadow`, Us))
        }
        this.nO || this.session.setSunShadowTexture(ss, Qs, null !== (fs = null === (Ts = ls) || void 0 === Ts ? void 0 : Ts.width) && void 0 !== fs ? fs : 0, null !== (ws = null === (Ds = ls) || void 0 === Ds ? void 0 : Ds.height) && void 0 !== ws ? ws : 0, null === (Ks = ls) || void 0 === Ks ? void 0 : Ks.alpha)
      }
    }
    var yD = fs(38090),
      eD = fs(38303),
      nD = fs(43198),
      ND = fs(43205),
      cD = fs(38307),
      GD = fs(38312),
      jD = fs(35797),
      CD = fs(35594),
      kD = fs(43218);
    const hD = 8192,
      ZD = new Set;
    const LD = new Set([...CD.d, "sceneDownload"]);
    var dD = fs(38130),
      tD = fs(43086);
    const JD = [1e3, 4e3],
      rD = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function uD(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rD,
        fs = 0,
        Ts = !1,
        ws = null,
        Ds = () => {};
      const Ks = () => {
        const Qs = new AbortController;
        ws = Qs, ss.showScreen(Qs.signal).then((ss => {
          Qs.signal.aborted || (ws === Qs && (ws = null), Ts ||= !ss, Ds())
        }))
      };
      let ls = 0;
      try {
        for (; ls < Qs.length;) {
          null === ws && Ks();
          const Fs = new AbortController;
          if (Ds = () => {
              Fs.abort()
            }, await ss.sleep(Qs[ls], Fs.signal), Ts) return {
            picked: null,
            tries: fs,
            gaveUp: !1
          };
          Fs.signal.aborted || ls++, fs++;
          const vs = await ss.repick();
          if (Ts) return {
            picked: null,
            tries: fs,
            gaveUp: !1
          };
          if (null !== vs) return {
            picked: vs,
            tries: fs,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: fs,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ss;
          null === (ss = ws) || void 0 === ss || ss.abort(), ws = null
        })()
      }
    }
    var ID = fs(43222);
    const pD = new Uint8Array(0);
    let xD = null;

    function qD(ss) {
      return {
        aux: tf.jc.AdStart | (ss ? tf.jc.PreventMovement : 0),
        payload: pD
      }
    }
    var mD = fs(35562),
      iD = fs(4169),
      VD = fs(295);
    const ED = "__bloxdSceneCapture";
    var zD = fs(43228);
    class YD {
      constructor(ss) {
        var Qs, fs;
        this.host = ss, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ss => {
          this.landRequest = ss
        })), this.follow = ss => {
          let Qs = ss;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ss = null === this.requested && null !== Qs;
            var fs;
            ss && (null === (fs = Qs) || void 0 === fs || fs(null));
            const Ts = await this.landing;
            var ws;
            null === Ts && ss || (null === (ws = Qs) || void 0 === ws || ws(Ts))
          })), () => {
            Qs = null
          }
        }, this.startRead = (fs = ss.store, fs.keys().then((ss => ({
          own: ss.includes(nT.e),
          oneShot: ss.includes(nT.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ss => {
          let {
            own: Qs,
            oneShot: fs
          } = ss;
          this.oneShotStored = fs, (Qs || fs) && this.request()
        })), this.channel = (null !== (Qs = ss.openChannel) && void 0 !== Qs ? Qs : nT.x)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ss;
        if (null !== this.requested) return this.requested;
        null === (ss = this.channel) || void 0 === ss || ss.close(), this.channel = null;
        const Qs = this.oneShotStored;
        return this.requested = function(ss, Qs, fs) {
          return new Promise((Qs => {
            Qs(ss())
          })).catch((ss => (null !== Qs && (0, nT.r)(Qs), fs(ss), null)))
        }((() => this.host.load(Qs).then((ss => (ss.setGamePackConfirm(this.confirm), this.landed = ss, ss)))), Qs ? this.host.store : null, this.host.KH), this.landRequest(this.requested), this.requested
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
        var Qs;
        this.confirm = ss, null === (Qs = this.landed) || void 0 === Qs || Qs.setGamePackConfirm(ss)
      }
    }
    var gD = fs(38180),
      bD = fs(5572),
      WD = fs(38397),
      XD = fs(39950);
    const RD = Jf.jb + 1,
      PD = 4096 * RD;
    class oD {
      constructor(ss, Qs) {
        this.log = ss, this.take = Qs, this.Vl = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ss, Qs) {
        const fs = this.take();
        fs.length >= Jf.ib && fs[0] > 0 && (0, YT.j)("remesh", `${fs[0]} core records lost to a full log`);
        const Ts = this.Vl;
        for (let ws = Jf.ib; ws + Jf.jb <= fs.length; ws += Jf.jb) {
          for (let ss = ws; ss < ws + Jf.jb; ss++) Ts.push(fs[ss]);
          Ts.push(ss)
        }
        if (Qs || !(Ts.length < PD)) {
          for (let Qs = 0; Qs < Ts.length; Qs += RD) this.feed(Qs, ss);
          Ts.length = 0, Qs && this.log.frame(ss)
        }
      }
      feed(ss, Qs) {
        var fs;
        const Ts = this.Vl,
          ws = (0, XD.f)(Ts[ss + 1], Ts[ss + 2], Ts[ss + 3]),
          Ds = Ts[ss + 4],
          Ks = Ts[ss + Jf.jb];
        switch (Ts[ss]) {
          case Jf.Jb.Edit:
            this.log.edit(ws, Ks);
            break;
          case Jf.Jb.Sent:
            this.latest.set(ws, Ds), this.log.sent(ws, Ds, Ts[ss + 5], Ts[ss + 6], Ts[ss + 7], null !== (fs = this.unshown.get(ws)) && void 0 !== fs ? fs : XD.d, Ks);
            break;
          case Jf.Jb.Done: {
            this.log.received(Ds, Ts[ss + 5] / 1e3, Ks);
            const Qs = this.unshown.get(ws);
            void 0 === Qs ? this.unshown.set(ws, [Ds]) : Qs.push(Ds);
            break
          }
          case Jf.Jb.Failed: {
            const ss = this.latest.get(ws);
            void 0 !== ss && ss !== Ds ? this.log.reassign(ws, Ds, ss) : this.log.failed(Ds), this.ended(ws, Ds);
            break
          }
          case Jf.Jb.Shown:
            this.log.applied(ws, Ds, Qs), this.ended(ws, Ds);
            break;
          case Jf.Jb.Replaced:
            this.log.reassign(ws, Ds, Ts[ss + 5]), this.ended(ws, Ds);
            break;
          case Jf.Jb.Emptied:
            this.log.emptied(ws, Qs);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Ts[ss]}`)
        }
      }
      ended(ss, Qs) {
        this.latest.get(ss) === Qs && this.latest.delete(ss);
        const fs = this.unshown.get(ss);
        if (void 0 === fs) return;
        const Ts = fs.indexOf(Qs);
        Ts >= 0 && fs.splice(Ts, 1), 0 === fs.length && this.unshown.delete(ss)
      }
    }
    let SD = null;
    var sK = fs(4689),
      QK = fs(41804);
    const fK = "its script failed",
      TK = "the block and item tables did not load",
      wK = new Uint8Array(0);
    class DK {
      constructor(ss) {
        this.options = ss, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.Vl = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== ss.module ? ss.write(0, tf.fe.WorldgenStarted, 0, 0, wK) : this.giveUp()
      }
      take(ss, Qs) {
        if (!(this.gone || null === this.worker && null === this.Vl))
          if (ss === tf.je.WorldgenSeed) {
            const ss = 0 === Qs.byteLength ? null : this.options.decodeSettings(Qs);
            null === ss ? this.release() : function(ss, Qs) {
              if ((null === ss || void 0 === ss ? void 0 : ss.byteLength) !== Qs.byteLength) return !1;
              for (let fs = 0; fs < ss.byteLength; fs++)
                if (ss[fs] !== Qs[fs]) return !1;
              return !0
            }(this.seed, Qs) || (this.seed = Qs.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ss
            }, []), null !== ss ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ss === tf.je.Generate) {
          var fs;
          const ss = new DataView(Qs.buffer, Qs.byteOffset, tf.be),
            Ts = null !== (fs = this.pool.pop()) && void 0 !== fs ? fs : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ss.getUint32(0, !0),
            x: ss.getInt32(4, !0),
            y: ss.getInt32(8, !0),
            z: ss.getInt32(12, !0),
            bytes: Ts
          }, [Ts])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, tf.fe.WorldgenStarted, 0, 0, wK)))
      }
      stop() {
        var ss;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ss = this.worker) || void 0 === ss || ss.terminate(), this.worker = null
      }
      post(ss, Qs) {
        var fs;
        null !== this.Vl ? this.Vl.push({
          message: ss,
          transfer: Qs
        }) : null === (fs = this.worker) || void 0 === fs || fs.postMessage(ss, Qs)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.Vl ??= [])
      }
      endWorker() {
        var ss, Qs, fs;
        this.endWatch(), null === (ss = this.worker) || void 0 === ss || ss.terminate(), this.worker = null, null === (Qs = (fs = this.options).onMemoryGone) || void 0 === Qs || Qs.call(fs)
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
        } = this.options, Qs = this.createWorker;
        if (this.gone || null === ss || null === Qs) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let fs;
        this.startsWithoutResult++;
        try {
          fs = Qs()
        } catch (ws) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", ws), this.lastLoss = `it did not start (${String(ws)})`, void this.start()
        }
        this.worker = fs, fs.onmessage = ss => {
          let {
            data: Qs
          } = ss;
          this.worker === fs && this.onReply(fs, Qs)
        }, fs.onerror = ss => {
          ss.preventDefault(), this.worker === fs && this.lose(ss.message || fK)
        };
        try {
          fs.postMessage({
            type: "start",
            module: ss,
            BH: Ts.i.BH
          })
        } catch (ws) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", ws), this.lastLoss = `it could not be sent the module (${String(ws)})`, fs.terminate(), this.worker = null, void this.start()
        }
        this.watch = new TD.i(TD.g, (ss => {
          this.lose((0, TD.l)(ss), (() => {
            this.options.onStartTimeout(ss)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ss, Qs) {
        switch (Qs.type) {
          case "started": {
            this.endWatch();
            const Qs = this.Vl;
            if (null === Qs) {
              this.coreWaits = !1, this.options.write(0, tf.fe.WorldgenStarted, 0, 0, wK);
              break
            }
            this.Vl = null;
            for (const {
                message: fs,
                transfer: Ts
              }
              of Qs) ss.postMessage(fs, Ts);
            break
          }
          case "lost":
            this.lose(Qs.reason);
            break;
          case "memory":
            var fs, Ts;
            null === (fs = (Ts = this.options).onMemoryStats) || void 0 === fs || fs.call(Ts, Qs.stats);
            break;
          case "result":
            this.generated = !0, Qs.status !== tf.tb.Trapped && (this.startsWithoutResult = 0), this.options.write(Qs.ticket, tf.fe.WorldgenResult, Qs.status, Qs.workerUs, new Uint8Array(Qs.bytes, 0, Qs.len)), this.recycle(Qs.bytes), Qs.spare && this.recycle(Qs.spare)
        }
      }
      lose(ss, Qs) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ss}`), this.lastLoss = ss, this.endWorker(), this.gone || (Qs ? Qs() : this.options.onWorkerLost(ss, this.generated), this.dropHeld(), this.Vl = null, this.options.write(0, tf.fe.WorldgenLost, tf.ne.Lost, 0, wK), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, tf.fe.WorldgenLost, tf.ne.Gone, 0, wK)
      }
      endWatch() {
        var ss;
        null === (ss = this.watch) || void 0 === ss || ss.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.Vl) {
          for (const {
              message: ss
            }
            of this.Vl) "generate" === ss.type && this.recycle(ss.bytes);
          this.Vl.length = 0
        }
      }
      recycle(ss) {
        this.pool.length < 16 && ss.byteLength > 0 && ss.byteLength <= 16384 && this.pool.push(ss)
      }
    }
    var KK = fs(39746),
      lK = fs(45),
      FK = fs(2487),
      vK = fs(43053),
      UK = fs(43232),
      HK = fs(38251);
    const aK = /[(@\s]([^\s(@]+)$/,
      BK = /:\d/;

    function OK(ss, Qs) {
      for (let fs = 0; fs + Qs.length <= ss.length; fs++) {
        let Ts = 0;
        for (; Ts < Qs.length && ss[fs + Ts] === Qs[Ts];) Ts++;
        if (Ts === Qs.length) return fs
      }
      return -1
    }

    function AK(ss) {
      return "(" === ss || ")" === ss || "@" === ss || "," === ss || " " === ss || "\t" === ss
    }

    function MK(ss, Qs) {
      let fs = Qs;
      for (; fs > 0 && !AK(ss[fs - 1]);) fs--;
      let Ts = Qs;
      for (; Ts < ss.length && !AK(ss[Ts]);) Ts++;
      let ws = "";
      for (let Ds = fs; Ds < Ts; Ds++) ws += ss[Ds];
      return ws
    }
    const yK = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      eK = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      nK = ".user.js";
    const NK = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function cK(ss, Qs) {
      let fs = "";
      for (let Ts = Qs.index + Qs[0].length; Ts < ss.length; Ts++) fs += ss[Ts];
      return fs
    }

    function GK(ss, Qs) {
      if (function(ss, Qs) {
          const fs = "blob:",
            Ts = Qs.index - 5;
          let ws = 0;
          for (; Ts >= 0 && ws < 5 && ss[Ts + ws] === fs[ws];) ws++;
          return 5 === ws
        }(ss, Qs)) return "blob:" + lK.e;
      const fs = (0, Xw.n)(Xw.R, NK, [cK(ss, Qs)]);
      return lK.e + (null === fs ? "" : fs[1])
    }

    function jK(ss, Qs) {
      if (0 === OK(Qs[0], lK.e)) return GK(ss, Qs);
      let fs = 0;
      for (; fs < yK.length && yK[fs].origin !== Qs[0];) fs++;
      if (fs === yK.length) return Qs[0];
      const Ts = (0, Xw.n)(Xw.R, eK, [cK(ss, Qs)]),
        ws = null === Ts ? "" : function(ss) {
          let Qs = ss.length,
            fs = 0;
          for (; fs < 8 && Qs > 8 && ss[Qs - 8 + fs] === nK[fs];) fs++;
          8 === fs && (Qs -= 8);
          let Ts = "",
            ws = !1;
          for (let Ds = 0; Ds < Qs; Ds++) {
            let Qs = ss[Ds];
            "+" === Qs ? Qs = " " : "%" === Qs && (Qs = "2" === ss[Ds + 1] && "0" === ss[Ds + 2] ? " " : "_", Ds += 2), -1 !== OK("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", Qs) ? (Ts += Qs, ws = !1) : ws || (Ts += "_", ws = !0)
          }
          return Ts
        }(Ts[1]);
      return "" === ws ? Qs[0] : yK[fs].tag + " " + ws
    }

    function CK(ss, Qs) {
      var fs;
      const Ts = /[^\n]+/g,
        ws = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Ds = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let Ks = null,
        ls = null,
        Fs = (0, Xw.n)(Xw.R, Ts, [ss]);
      for (; null !== Fs;) {
        const fs = (0, Xw.n)(Xw.R, ws, [Fs[0]]),
          vs = null === Qs ? -1 : OK(Fs[0], Qs);
        if (-1 !== vs) {
          if (null !== fs) return jK(Fs[0], fs);
          const ss = MK(Fs[0], vs),
            Qs = (0, Xw.n)(Xw.R, aK, [Fs[0]]),
            Ts = null !== (0, Xw.n)(Xw.R, BK, [ss]) ? ss : null === Qs ? null : Qs[1],
            ws = null === Ts ? null : (0, Xw.n)(Xw.R, Ds, [Ts]);
          if (null !== ws && "" !== ws[1]) return ws[1]
        }
        null !== fs && (null === Ks ? Ks = fs[0] : null === ls && fs[0] !== Ks && (ls = 0 === OK(fs[0], lK.e) ? GK(Fs[0], fs) : fs[0])), Fs = (0, Xw.n)(Xw.R, Ts, [ss])
      }
      return null !== (fs = ls) && void 0 !== fs ? fs : null === Ks ? "none" : "own"
    }
    const kK = /:(\d+):(\d+)\)?$/;

    function hK(ss, Qs) {
      const fs = (0, Xw.n)(Xw.R, kK, [Qs]);
      return null === fs ? ss : ss + ":" + fs[1] + ":" + fs[2]
    }

    function ZK(ss) {
      const Qs = /[^\n]+/g,
        fs = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Ts = null,
        ws = "",
        Ds = !1,
        Ks = (0, Xw.n)(Xw.R, Qs, [ss]);
      for (; null !== Ks;) {
        const ls = (0, Xw.n)(Xw.R, fs, [Ks[0]]),
          Fs = null === ls ? (0, Xw.n)(Xw.R, aK, [Ks[0]]) : null,
          vs = null !== Fs && null !== (0, Xw.n)(Xw.R, BK, [Fs[1]]) && 0 !== OK(Fs[1], "wasm:") ? Fs[1] : null;
        if (null === Ts) null !== ls ? (Ts = ls[2], ws = ls[4]) : null !== vs && (Ts = "");
        else if (null !== ls) {
          if (Ds = !0, "" !== ls[1]) return {
            reader: "inline",
            frame: hK("blob", Ks[0])
          };
          if (ls[2] !== Ts) {
            const ss = "moz-extension" === ls[3] || "safari-web-extension" === ls[3];
            let Qs = "";
            for (let fs = 0; fs < ls[5].length && fs < 20; fs++) Qs += ls[5][fs];
            return {
              reader: ss ? ls[3] : ls[2],
              frame: hK("" === Qs ? "-" : Qs, Ks[0])
            }
          }
          if (ls[4] !== ws) return {
            reader: "inline",
            frame: hK("inline", Ks[0])
          }
        } else if (null !== vs) {
          const ss = -1 !== OK(Ks[0], "userscript") || -1 !== OK(Ks[0], ".user.js");
          return {
            reader: ss ? "userscript" : "inline",
            frame: hK(ss ? "userscript" : "eval", Ks[0])
          }
        }
        Ks = (0, Xw.n)(Xw.R, Qs, [ss])
      }
      const ls = Ds ? "own" : "unknown";
      return {
        reader: ls,
        frame: ls
      }
    }

    function LK(ss, Qs) {
      return (0, KK.h)(function(ss) {
        if ("string" !== typeof ss || 0 === ss.length) return "-";
        let Qs = 2166136261;
        const fs = ss.length < 4096 ? ss.length : 4096;
        for (let ws = 0; ws <= fs; ws++) Qs ^= ws === fs ? ss.length : (0, Xw.n)(Xw._, ss, [ws]), Qs = Qs + (Qs << 1) + (Qs << 4) + (Qs << 7) + (Qs << 8) + (Qs << 24) >>> 0;
        let Ts = "";
        for (let ws = 28; ws >= 0; ws -= 4) Ts += "0123456789abcdef" [Qs >>> ws & 15];
        return Ts
      }(Qs), ZK(ss).frame)
    }
    const dK = (ss, Qs) => ss.includes(Qs),
      tK = ss => {
        try {
          return ss()
        } catch {
          return !1
        }
      },
      JK = -1,
      rK = ss => {
        try {
          return ss()
        } catch {
          return JK
        }
      };

    function uK(ss, Qs) {
      return {
        probe: (fs, Ts, ws) => {
          try {
            return ((fs, Ts, ws) => {
              switch (fs) {
                case tf.vc.StackCheck:
                  return Qs.stackCheck() ? 1 : 0;
                case tf.vc.ConfirmMesh:
                  return Qs.confirmMesh();
                case tf.vc.IndexPassReplaced:
                  return Qs.indexPassReplaced() ? 1 : 0;
                case tf.vc.ProductSubChanged:
                  return Qs.productSubChanged() ? 1 : 0;
                case tf.vc.RenderStatus:
                  return Qs.wl();
                case tf.vc.Held:
                  return Qs.Vl();
                case tf.vc.PlayerKilledSubs:
                  return Qs.playerKilledSubs();
                case tf.Z: {
                  const fs = Qs.getComplete();
                  return null === fs ? 0 : (0, Xw.n)(Xw.u, Xw.ab, [fs, new Xw.e((0, Xw.D)(ss()), Ts, ws)]).written
                }
                default:
                  return 0
              }
            })(fs, Ts, ws)
          } catch {
            return tf.oc
          }
        }
      }
    }
    class IK {
      constructor(ss) {
        this.write = ss, this.flagsWritten = 0, this.written = (0, Xw.r)(null)
      }
      kH(ss) {
        let {
          flags: Qs,
          values: fs
        } = ss;
        for (let Ts = 0; Ts < fs.length; Ts++) this.value(fs[Ts][0], fs[Ts][1]);
        this.setFlags(Qs | tf.e.Ready)
      }
      value(ss, Qs) {
        this.written[ss] !== Qs && this.write(ss, Qs, 0) && (this.written[ss] = Qs)
      }
      setFlags(ss) {
        const Qs = ss & ~this.flagsWritten;
        0 !== Qs && this.write(tf.h.Flags, Qs, Qs) && (this.flagsWritten |= Qs)
      }
      originStackHit() {
        return this.write(tf.h.Flags, tf.e.OriginStackHit, tf.e.OriginStackHit)
      }
    }
    const pK = {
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
      xK = 1e3;
    let qK;
    const mK = ["length", 0, 1, 238, "b", 4, 108, 91, 2, 214, "c", 89, "d", 3, !1, 59, 60, void 0, null, "s", "s=", "cw==", 118, 73, 143, 16, "Q", ".", "a", !0, 1e5, 222, 114, 176, "h", 8, "j7lS_N", 512, "012345", 15, 198, "f", 187, 5, 6, 1023, 63, 224, 128, 12, 255, 170, 26, 24, 32, 7, 18, 10, 19, 64, 65535, 66, "string", "stack", "name", 200, 9, "k", 237, 55296, 56319, 56320, 65536, 140, 57343, "e", 31, 192, 240, 68, "Invalid byte index", 42, 116, "Invalid continuation byte", 53, 174, 213, "r", 256, 201, 179, 33554432, 67108864, 153, "m", "g", 227, 205, "j", 101, "functi", "on", "n", "H", "protot", "ype", "decode", "I=", "p", "eTR5bm", "o", "t", "My", "check", "codes", "count", "y", "Od", "_", "chEven", "dispat", "now", "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "v", "q", "S", "u", 81, 149, "None", 11, 13, 107, "En", "tOverw", "ritten", "plete"];

    function iK(ss, Qs, fs) {
      if (ss === mK[36]) return Qs + fs
    }

    function VK() {}

    function EK() {
      EK = function() {}
    }
    qK = function(ss) {
      let Qs = arguments[mK[0]] > mK[2] && arguments[mK[2]] !== mK[17] ? arguments[mK[2]] : () => ("pysRd5" in VK && function(...ss) {
          ss[mK[0]] = mK[1]
        }(), mK[18]),
        fs = arguments[mK[0]] > mK[8] && arguments[mK[8]] !== mK[17] ? arguments[mK[8]] : mK[18],
        Ts = arguments[mK[0]] > mK[13] && arguments[mK[13]] !== mK[17] ? arguments[mK[13]] : "";
      const ws = window,
        Ds = (0, Xw[mK[19]])("RXJyb3" + mK[107]),
        Ks = (0, Xw[mK[19]])("c3RhY2" + mK[20]),
        ls = (0, Xw[mK[19]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        vs = (0, Xw[mK[19]])("c3RhY2tUcmFjZUxpbWl0"),
        Us = (0, Xw[mK[19]])("bmF0aXZl"),
        Hs = [(0, Xw[mK[19]])("bWFpbi5qcw=="), (0, Xw[mK[19]])("aW5kZXguanM="), (0, Xw[mK[19]])("dXNlcnNjcmlwdA=="), (0, Xw[mK[19]])("Y29udGVudC5q" + mK[21]), (0, Xw[mK[19]])("b3B0aW9ucy5q" + mK[21]), (0, Xw[mK[19]])("cG9wdXAuanM="), (0, Xw[mK[19]])("LnVzZXIuanM="), (0, Xw[mK[19]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        as = function(ss) {
          "l6AKYN" + mK[103] in VK && function(...ss) {
            EK(ss[mK[0]] = mK[1], ss[mK[28]] = function(...Qs) {
              return EK(Qs[mK[0]] = mK[2], Qs[-mK[22]] = []), (Qs[mK[1]] === mK[2] || Qs[mK[1]] >= mK[5]) && ss[-mK[23]](Qs[-mK[22]], [], Qs[mK[1]], mK[1]), Qs[-mK[22]]
            }, ss[-mK[23]] = function(Qs, fs, Ts, ws) {
              var Ds;
              for (Ds = ws; Ds < Ts; Ds++) {
                var Ks;
                if (fs.length !== Ds) return;
                for (Ks = mK[1]; Ks < Ts; Ks++) ss[mK[8]](fs, [Ds, Ks]) && (EK(fs.push([Ds, Ks]), ss[-mK[23]](Qs, fs, Ts, Ds + mK[2])), fs.length === Ts && Qs.push(ss[mK[13]](fs)), fs.pop())
              }
            }, ss[mK[13]] = function(...ss) {
              for (EK(ss[mK[0]] = mK[2], ss[mK[25]] = [], ss[-mK[24]] = ss[mK[1]].length), ss[mK[13]] = mK[1]; ss[mK[13]] < ss[-mK[24]]; ss[mK[13]]++)
                for (ss[mK[25]][ss[mK[13]]] = "", ss[mK[12]] = mK[1]; ss[mK[12]] < ss[-mK[24]]; ss[mK[12]]++) ss[mK[25]][ss[mK[13]]] += ss[mK[1]][ss[mK[13]]][mK[2]] === ss[mK[12]] ? mK[26] : mK[27];
              return ss[mK[25]]
            }, ss[mK[8]] = function(...ss) {
              for (EK(ss[mK[0]] = mK[8], ss[mK[28]] = ss[mK[1]].length), ss[mK[4]] = mK[1]; ss[mK[4]] < ss[mK[28]]; ss[mK[4]]++) {
                if (ss[mK[1]][ss[mK[4]]][mK[1]] === ss[mK[2]][mK[1]] || ss[mK[1]][ss[mK[4]]][mK[2]] === ss[mK[2]][mK[2]]) return mK[14];
                if (Math.abs((ss[mK[1]][ss[mK[4]]][mK[1]] - ss[mK[2]][mK[1]]) / (ss[mK[1]][ss[mK[4]]][mK[2]] - ss[mK[2]][mK[2]])) === mK[2]) return mK[14]
              }
              return mK[29]
            }, console.log(ss[mK[28]]))
          }();
          let Qs = arguments[mK[0]] > mK[2] && arguments[mK[2]] !== mK[17] ? arguments[mK[2]] : mK[14];
          const fs = ws[Ds],
            Ts = fs;
          Ts[vs] < mK[30] && (Ts[vs] = mK[30]);
          let Fs = "string" === typeof(Us = (new fs)[Ks]) ? Us : `${Us}`;
          var Us;
          const as = {},
            Bs = Ts[ls];
          if (typeof Bs === mK[100] + mK[101]) {
            function Ms(...ss) {
              ss[mK[0]] = mK[1]
            }
            "nAIPQY" in VK && Ms(), (0, Xw[mK[102]])(Bs, fs, [as])
          }
          let Os = as[Ks];
          if (Qs) {
            function ys(...ss) {
              EK(ss[mK[0]] = mK[1], ss[mK[33]] = function(...ss) {
                for (EK(ss[mK[0]] = mK[2], ss[mK[2]] = ss[mK[1]].length, ss[-mK[11]] = [], ss[mK[10]] = mK[1]), ss[mK[5]] = mK[1]; ss[mK[5]] < ss[mK[2]]; ss[mK[5]]++) ss[-mK[11]].push(ss[mK[5]] !== mK[1] && ss[mK[1]][ss[mK[5]]] > ss[mK[1]][ss[mK[5]] - mK[2]] ? ss[-mK[11]][ss[mK[5]] - mK[2]] + mK[2] : mK[2]);
                for (ss[-mK[32]] = ss[mK[2]] - mK[2]; ss[-mK[32]] >= mK[1]; ss[-mK[32]]--) ss[-mK[32]] !== ss[mK[2]] - mK[2] && ss[mK[1]][ss[-mK[32]]] > ss[mK[1]][ss[-mK[32]] + mK[2]] && (ss[-mK[11]][ss[-mK[32]]] = Math.max(ss[-mK[11]][ss[-mK[32]]], ss[-mK[11]][ss[-mK[32]] + mK[2]] + mK[2])), ss[mK[10]] += ss[-mK[11]][ss[-mK[32]]];
                return ss[mK[10]]
              }, console.log(ss[mK[33]]))
            }
            "EjcQuv" + mK[75] in VK && ys(), Fs = (0, lK[mK[34]])(Fs), typeof Os === mK[62] && (Os = (0, lK[mK[34]])(Os))
          }
          const As = ss ? Hs[mK[0]] : Hs[mK[0]] - mK[2];
          for (let es = mK[1]; es < As; es++) {
            function ns(...ss) {
              EK(ss[mK[0]] = mK[1], ss[mK[47]] = function(...ss) {
                function fs(ss, Qs) {
                  return Ks(ws(ls(ss), ls(Qs)))
                }

                function Ts(...ss) {
                  return ss[mK[0]] = mK[13],
                    function(ss, Qs) {
                      var fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us = Qs.length;
                      for (fs = Array(), Ts = Array(Math.ceil(ss.length / mK[8])), Ks = mK[1]; Ks < Ts.length; Ks++) Ts[Ks] = ss.charCodeAt(Ks * mK[8]) << mK[35] | ss.charCodeAt(Ks * mK[8] + mK[2]);
                      for (; Ts.length > mK[1];) {
                        for (EK(vs = Array(), Fs = mK[1]), Ks = mK[1]; Ks < Ts.length; Ks++) EK(Fs = (Fs << mK[25]) + Ts[Ks], ls = Math.floor(Fs / Us), Fs -= ls * Us), (vs.length > mK[1] || ls > mK[1]) && (vs[vs.length] = ls);
                        EK(fs[fs.length] = Fs, Ts = vs)
                      }
                      for (ws = "", Ks = fs.length - mK[2]; Ks >= mK[1]; Ks--) ws += Qs.charAt(fs[Ks]);
                      for (Ds = Math.ceil(ss.length * mK[35] / (Math.log(Qs.length) / Math.log(mK[8]))), Ks = ws.length; Ks < Ds; Ks++) ws = Qs[mK[1]] + ws;
                      return ws
                    }(ws(ls(ss[mK[1]]), ls(ss[mK[2]])), ss[mK[8]])
                }

                function ws(...ss) {
                  EK(ss[mK[0]] = mK[8], ss[mK[28]] = Fs(ss[mK[1]])), ss[mK[28]].length > mK[25] && (ss[mK[28]] = es(ss[mK[28]], ss[mK[1]].length * mK[35]));
                  var Qs = Array(mK[25]),
                    fs = Array(mK[25]);
                  for (ss[mK[4]] = mK[1]; ss[mK[4]] < mK[25]; ss[mK[4]]++) EK(Qs[ss[mK[4]]] = 909522486 ^ ss[mK[28]][ss[mK[4]]], fs[ss[mK[4]]] = 1549556828 ^ ss[mK[28]][ss[mK[4]]]);
                  return ss[mK[10]] = es(Qs.concat(Fs(ss[mK[2]])), mK[37] + ss[mK[2]].length * mK[35]), vs(es(fs.concat(ss[mK[10]]), iK(mK[36], mK[37], mK[88])))
                }

                function Ds(...fs) {
                  fs[mK[0]] = mK[2];
                  try {
                    ss[mK[28]]
                  } catch (Qs) {
                    ss[mK[28]] = mK[1]
                  }
                  for (EK(fs[mK[2]] = ss[mK[28]] ? mK[38] + "6789ABCDEF" : mK[38] + "6789abcdef", fs[mK[8]] = "", fs[mK[13]] = mK[17]), fs[mK[12]] = mK[1]; fs[mK[12]] < fs[mK[1]].length; fs[mK[12]]++) EK(fs[mK[13]] = fs[mK[1]].charCodeAt(fs[mK[12]]), fs[mK[8]] += fs[mK[2]].charAt(fs[mK[13]] >>> mK[5] & mK[39]) + fs[mK[2]].charAt(fs[mK[13]] & mK[39]));
                  return fs[mK[8]]
                }

                function Ks(...fs) {
                  fs[mK[0]] = mK[2];
                  try {
                    ss[mK[4]]
                  } catch (Qs) {
                    ss[mK[4]] = ""
                  }
                  for (EK(fs[mK[2]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", fs[mK[42]] = "", fs[mK[13]] = fs[mK[1]].length), fs[mK[40]] = mK[1]; fs[mK[40]] < fs[mK[13]]; fs[mK[40]] += mK[13])
                    for (fs[mK[43]] = fs[mK[1]].charCodeAt(fs[mK[40]]) << mK[25] | (fs[mK[40]] + mK[2] < fs[mK[13]] ? fs[mK[1]].charCodeAt(fs[mK[40]] + mK[2]) << mK[35] : mK[1]) | (fs[mK[40]] + mK[8] < fs[mK[13]] ? fs[mK[1]].charCodeAt(fs[mK[40]] + mK[8]) : mK[1]), fs[mK[41]] = mK[1]; fs[mK[41]] < mK[5]; fs[mK[41]]++) fs[mK[40]] * mK[35] + fs[mK[41]] * mK[44] > fs[mK[1]].length * mK[35] ? fs[mK[42]] += ss[mK[4]] : fs[mK[42]] += fs[mK[2]].charAt(fs[mK[43]] >>> mK[44] * (mK[13] - fs[mK[41]]) & mK[46]);
                  return fs[mK[42]]
                }

                function ls(...ss) {
                  var Qs, fs;
                  for (EK(ss[mK[0]] = mK[2], ss[mK[2]] = "", ss[mK[4]] = -mK[2]); ++ss[mK[4]] < ss[mK[1]].length;) EK(Qs = ss[mK[1]].charCodeAt(ss[mK[4]]), fs = ss[mK[4]] + mK[2] < ss[mK[1]].length ? ss[mK[1]].charCodeAt(ss[mK[4]] + mK[2]) : mK[1]), mK[69] <= Qs && Qs <= mK[70] && mK[71] <= fs && fs <= mK[74] && EK(Qs = mK[72] + ((Qs & mK[45]) << mK[57]) + (fs & mK[45]), ss[mK[4]]++), Qs <= 127 ? ss[mK[2]] += String.fromCharCode(Qs) : Qs <= 2047 ? ss[mK[2]] += String.fromCharCode(mK[77] | Qs >>> mK[44] & mK[76], mK[48] | Qs & mK[46]) : Qs <= mK[60] ? ss[mK[2]] += String.fromCharCode(mK[47] | Qs >>> mK[49] & mK[39], mK[48] | Qs >>> mK[44] & mK[46], mK[48] | Qs & mK[46]) : Qs <= 2097151 && (ss[mK[2]] += String.fromCharCode(mK[78] | Qs >>> mK[56] & mK[55], mK[48] | Qs >>> mK[49] & mK[46], mK[48] | Qs >>> mK[44] & mK[46], mK[48] | Qs & mK[46]));
                  return ss[mK[2]]
                }

                function Fs(...ss) {
                  for (EK(ss[mK[0]] = mK[2], ss[mK[52]] = Array(ss[mK[1]].length >> mK[8])), ss[mK[4]] = mK[1]; ss[mK[4]] < ss[mK[52]].length; ss[mK[4]]++) ss[mK[52]][ss[mK[4]]] = mK[1];
                  for (ss[mK[4]] = mK[1]; ss[mK[4]] < ss[mK[1]].length * mK[35]; ss[mK[4]] += mK[35]) ss[mK[52]][ss[mK[4]] >> mK[43]] |= (ss[mK[1]].charCodeAt(ss[mK[4]] / mK[35]) & mK[50]) << mK[53] - ss[mK[4]] % mK[54];
                  return ss[mK[52]]
                }

                function vs(...ss) {
                  for (EK(ss[mK[0]] = mK[2], ss[mK[2]] = ""), ss[mK[8]] = mK[1]; ss[mK[8]] < ss[mK[1]].length * mK[54]; ss[mK[8]] += mK[35]) ss[mK[2]] += String.fromCharCode(ss[mK[1]][ss[mK[8]] >> mK[43]] >>> mK[53] - ss[mK[8]] % mK[54] & mK[50]);
                  return ss[mK[2]]
                }

                function Us(...ss) {
                  return ss[mK[0]] = mK[8], ss[mK[1]] >>> ss[mK[2]] | ss[mK[1]] << mK[54] - ss[mK[2]]
                }

                function Hs(...ss) {
                  return ss[mK[0]] = mK[8], ss[mK[1]] >>> ss[mK[2]]
                }

                function as(ss, Qs, fs) {
                  return ss & Qs ^ ~ss & fs
                }

                function Bs(...ss) {
                  return ss[mK[0]] = mK[13], ss[mK[1]] & ss[mK[2]] ^ ss[mK[1]] & ss[mK[8]] ^ ss[mK[2]] & ss[mK[8]]
                }

                function Os(...ss) {
                  return ss[mK[0]] = mK[2], Us(ss[mK[1]], mK[8]) ^ Us(ss[mK[1]], mK[138]) ^ Us(ss[mK[1]], 22)
                }

                function As(...ss) {
                  return ss[mK[0]] = mK[2], Us(ss[mK[1]], mK[44]) ^ Us(ss[mK[1]], mK[137]) ^ Us(ss[mK[1]], 25)
                }

                function Ms(ss) {
                  return Us(ss, mK[55]) ^ Us(ss, mK[56]) ^ Hs(ss, mK[13])
                }

                function ys(...ss) {
                  return ss[mK[0]] = mK[2], Us(ss[mK[1]], 17) ^ Us(ss[mK[1]], mK[58]) ^ Hs(ss[mK[1]], mK[57])
                }

                function es(...Qs) {
                  var fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, es, Ns;
                  for (EK(Qs[mK[0]] = mK[8], Qs[mK[8]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Qs[mK[47]] = new Array(mK[59])), EK(Qs[mK[1]][Qs[mK[2]] >> mK[43]] |= mK[48] << mK[53] - Qs[mK[2]] % mK[54], Qs[mK[1]][(Qs[mK[2]] + mK[59] >> mK[66] << mK[5]) + mK[39]] = Qs[mK[2]]), Us = mK[1]; Us < Qs[mK[1]].length; Us += mK[25]) {
                    for (EK(fs = Qs[mK[8]][mK[1]], Ts = Qs[mK[8]][mK[2]], ws = Qs[mK[8]][mK[8]], Ds = Qs[mK[8]][mK[13]], Ks = Qs[mK[8]][mK[5]], ls = Qs[mK[8]][mK[43]], Fs = Qs[mK[8]][mK[44]], vs = Qs[mK[8]][mK[55]]), Hs = mK[1]; Hs < mK[59]; Hs++) EK(Qs[mK[47]][Hs] = Hs < mK[25] ? Qs[mK[1]][Hs + Us] : ns(ns(ns(ys(Qs[mK[47]][Hs - mK[8]]), Qs[mK[47]][Hs - mK[55]]), Ms(Qs[mK[47]][Hs - mK[39]])), Qs[mK[47]][Hs - mK[25]]), es = ns(ns(ns(ns(vs, As(Ks)), as(Ks, ls, Fs)), ss[mK[8]][Hs]), Qs[mK[47]][Hs]), Ns = ns(Os(fs), Bs(fs, Ts, ws)), vs = Fs, Fs = ls, ls = Ks, Ks = ns(Ds, es), Ds = ws, ws = Ts, Ts = fs, fs = ns(es, Ns));
                    EK(Qs[mK[8]][mK[1]] = ns(fs, Qs[mK[8]][mK[1]]), Qs[mK[8]][mK[2]] = ns(Ts, Qs[mK[8]][mK[2]]), Qs[mK[8]][mK[8]] = ns(ws, Qs[mK[8]][mK[8]]), Qs[mK[8]][mK[13]] = ns(Ds, Qs[mK[8]][mK[13]]), Qs[mK[8]][mK[5]] = ns(Ks, Qs[mK[8]][mK[5]]), Qs[mK[8]][mK[43]] = ns(ls, Qs[mK[8]][mK[43]]), Qs[mK[8]][mK[44]] = ns(Fs, Qs[mK[8]][mK[44]]), Qs[mK[8]][mK[55]] = ns(vs, Qs[mK[8]][mK[55]]))
                  }
                  return Qs[mK[8]]
                }

                function ns(...ss) {
                  return EK(ss[mK[0]] = mK[8], ss[mK[61]] = (ss[mK[1]] & mK[60]) + (ss[mK[2]] & mK[60]), ss[mK[13]] = (ss[mK[1]] >> mK[25]) + (ss[mK[2]] >> mK[25]) + (ss[mK[61]] >> mK[25])), ss[mK[13]] << mK[25] | ss[mK[61]] & mK[60]
                }
                return EK(ss[mK[0]] = mK[1], ss[mK[28]] = mK[1], ss[mK[4]] = ""), ss[mK[8]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: function(...ss) {
                    return ss[mK[0]] = mK[2], Ds(function(...ss) {
                      return ss[mK[0]] = mK[2], vs(es(Fs(ss[mK[1]]), ss[mK[1]].length * mK[35]))
                    }(ls(ss[mK[1]])))
                  },
                  b64: fs,
                  any: Ts,
                  hex_hmac: function(ss, Qs) {
                    return Ds(ws(ls(ss), ls(Qs)))
                  },
                  b64_hmac: fs,
                  any_hmac: Ts
                }
              }(), console.log(ss[mK[47]]))
            }
            if ("lI6u09" in VK && ns(), dK(Fs, Hs[es])) return {
              [mK[63]]: Fs,
              [mK[64]]: Hs[es]
            };
            if (typeof Os === mK[62] && dK(Os, Hs[es])) {
              function Ns() {
                function ss(...Qs) {
                  if (Qs[mK[0]] = mK[2], !Qs[mK[1]]) return -mK[2];
                  const fs = ss(Qs[mK[1]].left),
                    Ts = ss(Qs[mK[1]].right),
                    ws = Math.abs(fs - Ts);
                  if (fs === 1 / 0 || Ts === 1 / 0 || ws > mK[2]) return 1 / 0;
                  return Math.max(fs, Ts) + mK[2]
                }
                window["__GLOBAL__HELPERS_" + mK[118]] = {
                  buildCharacterMap: function(...ss) {
                    ss[mK[0]] = mK[2];
                    const Qs = {};
                    for (let fs of ss[mK[1]].replace(/[^w]/g, "").toLowerCase()) Qs[fs] = Qs[fs] + mK[2] || mK[2];
                    return Qs
                  },
                  isAnagrams: function(...ss) {
                    ss[mK[0]] = mK[8];
                    const Qs = buildCharMap(ss[mK[1]]),
                      fs = buildCharMap(ss[mK[2]]);
                    for (let Ts in Qs)
                      if (Qs[Ts] !== fs[Ts]) return mK[14];
                    return Object.keys(Qs).length !== Object.keys(fs).length ? mK[14] : mK[29]
                  },
                  isBalanced: function(...Qs) {
                    return Qs[mK[0]] = mK[2], ss(Qs[mK[1]]) !== 1 / 0
                  },
                  getHeightBalanced: ss
                }
              }
              return "A6NrL0" in VK && Ns(), {
                [mK[63]]: Os,
                [mK[64]]: Hs[es]
              }
            }
          }
          return mK[18]
        },
        Bs = function(ss) {
          return as(ss, arguments[mK[0]] > mK[2] && arguments[mK[2]] !== mK[17] ? arguments[mK[2]] : mK[14]) !== mK[18]
        };
      let Os = mK[18],
        As = mK[18],
        Ms = mK[18],
        ys = mK[18];
      const es = (...ss) => {
        ss[mK[0]] = mK[2];
        try {
          function Qs(...ss) {
            var Qs;
            EK(ss[mK[0]] = mK[1], Qs = function(ss) {
              EK(this.gH = ss, this.length = mK[1], this.map = {}, this.head = mK[18], this.tail = mK[18])
            }, Qs.prototype.get = function(...ss) {
              var Qs;
              return EK(ss[mK[0]] = mK[2], Qs = this.map[ss[mK[1]]]), Qs ? (this.remove(Qs), this.insert(Qs.key, Qs.val), Qs.val) : -mK[2]
            }, Qs.prototype.put = function(...ss) {
              EK(ss[mK[0]] = mK[8], this.map[ss[mK[1]]] ? (this.remove(this.map[ss[mK[1]]]), this.insert(ss[mK[1]], ss[mK[2]])) : this.length === this.gH ? (this.remove(this.head), this.insert(ss[mK[1]], ss[mK[2]])) : (this.insert(ss[mK[1]], ss[mK[2]]), this.length++))
            }, Qs.prototype.remove = function(ss) {
              var Qs, fs = ss.prev;
              (Qs = ss.next) && (Qs.prev = fs), fs && (fs.next = Qs), this.head === ss && (this.head = Qs), this.tail === ss && (this.tail = fs), delete this.map[ss.key]
            }, Qs.prototype.insert = function(...ss) {
              EK(ss[mK[0]] = mK[8], ss[mK[32]] = new List(ss[mK[1]], ss[mK[2]]), this.tail ? (this.tail.next = ss[mK[32]], ss[mK[32]].prev = this.tail, this.tail = ss[mK[32]]) : (this.tail = ss[mK[32]], this.head = ss[mK[32]]), this.map[ss[mK[1]]] = ss[mK[32]])
            }, console.log(Qs))
          }
          return "dB6sJ3" in VK && Qs(), ss[mK[1]]()
        } catch {
          function fs() {
            console.log((function(...ss) {
              if (EK(ss[mK[0]] = mK[2], ss[mK[28]] = ss[mK[1]].length), ss[mK[28]] < mK[8]) return mK[1];
              if (EK(ss[mK[4]] = Math.max(...ss[mK[1]]), ss[mK[51]] = Math.min(...ss[mK[1]])), ss[mK[4]] === ss[mK[51]]) return mK[1];
              for (EK(ss[mK[12]] = Array(ss[mK[28]] - mK[2]).fill(Number.MAX_SAFE_INTEGER), ss[mK[43]] = Array(ss[mK[28]] - mK[2]).fill(Number.MIN_SAFE_INTEGER), ss[mK[41]] = Math.ceil((ss[mK[4]] - ss[mK[51]]) / (ss[mK[28]] - mK[2])), ss[-mK[65]] = mK[1]), ss[mK[35]] = mK[1]; ss[mK[35]] < ss[mK[28]]; ss[mK[35]]++) ss[mK[1]][ss[mK[35]]] !== ss[mK[51]] && ss[mK[1]][ss[mK[35]]] !== ss[mK[4]] && EK(ss[-mK[65]] = Math.floor((ss[mK[1]][ss[mK[35]]] - ss[mK[51]]) / ss[mK[41]]), ss[mK[12]][ss[-mK[65]]] = Math.min(ss[mK[12]][ss[-mK[65]]], ss[mK[1]][ss[mK[35]]]), ss[mK[43]][ss[-mK[65]]] = Math.max(ss[mK[43]][ss[-mK[65]]], ss[mK[1]][ss[mK[35]]]));
              for (EK(ss[mK[66]] = Number.MIN_SAFE_INTEGER, ss[mK[68]] = ss[mK[51]]), ss[mK[67]] = mK[1]; ss[mK[67]] < ss[mK[28]] - mK[2]; ss[mK[67]]++) ss[mK[12]][ss[mK[67]]] === Number.MAX_SAFE_INTEGER && ss[mK[43]][ss[mK[67]]] === Number.MIN_SAFE_INTEGER || EK(ss[mK[66]] = Math.max(ss[mK[66]], ss[mK[12]][ss[mK[67]]] - ss[mK[68]]), ss[mK[68]] = ss[mK[43]][ss[mK[67]]]);
              return ss[mK[66]] = Math.max(ss[mK[66]], ss[mK[4]] - ss[mK[68]]), ss[mK[66]]
            }))
          }
          return "Hx4Gd1" in VK && fs(), mK[29]
        }
      };
      let ns = mK[14];
      const Ns = (...ss) => {
          if (ss[mK[0]] = mK[1], "QcTzP9" in VK && function(...ss) {
              ss[mK[0]] = mK[1]
            }(), !ns && (0, Xw[mK[111]])()) {
            function Qs(...ss) {
              ss[mK[0]] = mK[1]
            }
            "cNRny4" in VK && Qs(), ns = mK[29]
          }
        },
        cs = ss => {
          "QCLuJG" in VK && function() {
            ! function(...ss) {
              function Qs(ss) {
                var Qs, fs, Ts, ws, Ds = [];
                for (EK(Qs = mK[1], fs = ss.length, Ts = void 0, ws = void 0); Qs < fs;) EK(Ts = ss.charCodeAt(Qs++), Ts >= mK[69] && Ts <= mK[70] && Qs < fs ? (64512 & (ws = ss.charCodeAt(Qs++))) == mK[71] ? Ds.push(((Ts & mK[45]) << mK[57]) + (ws & mK[45]) + mK[72]) : (Ds.push(Ts), Qs--) : Ds.push(Ts));
                return Ds
              }

              function fs(...Qs) {
                for (EK(Qs[mK[0]] = mK[2], Qs[mK[28]] = Qs[mK[1]].length, Qs[mK[8]] = -mK[2], Qs[-mK[73]] = mK[17], Qs[mK[12]] = ""); ++Qs[mK[8]] < Qs[mK[28]];) Qs[-mK[73]] = Qs[mK[1]][Qs[mK[8]]], Qs[-mK[73]] > mK[60] && EK(Qs[-mK[73]] -= mK[72], Qs[mK[12]] += ss[mK[2]](Qs[-mK[73]] >>> mK[57] & mK[45] | mK[69]), Qs[-mK[73]] = mK[71] | Qs[-mK[73]] & mK[45]), Qs[mK[12]] += ss[mK[2]](Qs[-mK[73]]);
                return Qs[mK[12]]
              }

              function Ts(...ss) {
                if (ss[mK[0]] = mK[2], ss[mK[1]] >= mK[69] && ss[mK[1]] <= mK[74]) throw Error("Lone surrogate U+" + ss[mK[1]].toString(mK[25]).toUpperCase() + " is not a scalar valu" + mK[75])
              }

              function ws(...Qs) {
                return Qs[mK[0]] = mK[8], ss[mK[2]](Qs[mK[1]] >> Qs[mK[2]] & mK[46] | mK[48])
              }

              function Ds(Qs) {
                var fs;
                return (4294967168 & Qs) == mK[1] ? ss[mK[2]](Qs) : (fs = "", (4294965248 & Qs) == mK[1] ? fs = ss[mK[2]](Qs >> mK[44] & mK[76] | mK[77]) : (4294901760 & Qs) == mK[1] ? EK(Ts(Qs), fs = ss[mK[2]](Qs >> mK[49] & mK[39] | mK[47]), fs += ws(Qs, mK[44])) : (4292870144 & Qs) == mK[1] && EK(fs = ss[mK[2]](Qs >> mK[56] & mK[55] | mK[78]), fs += ws(Qs, mK[49]), fs += ws(Qs, mK[44])), fs += ss[mK[2]](Qs & mK[46] | mK[48]))
              }

              function Ks(...ss) {
                for (EK(ss[mK[0]] = mK[2], ss[mK[28]] = Qs(ss[mK[1]]), ss[mK[8]] = ss[mK[28]].length, ss[mK[13]] = -mK[2], ss[-mK[79]] = mK[17], ss[mK[43]] = ""); ++ss[mK[13]] < ss[mK[8]];) EK(ss[-mK[79]] = ss[mK[28]][ss[mK[13]]], ss[mK[43]] += Ds(ss[-mK[79]]));
                return ss[mK[43]]
              }

              function ls() {
                var Qs;
                if (ss[mK[4]] >= ss[mK[10]]) throw Error(mK[80]);
                if (EK(Qs = ss[mK[12]][ss[mK[4]]] & mK[50], ss[mK[4]]++), (Qs & mK[77]) == mK[48]) return Qs & mK[46];
                throw Error(mK[83])
              }

              function Fs(...Qs) {
                if (EK(Qs[mK[0]] = mK[1], Qs[mK[40]] = mK[17], Qs[mK[81]] = mK[17], Qs[mK[10]] = mK[17], Qs[mK[12]] = mK[17], Qs[mK[82]] = mK[17]), ss[mK[4]] > ss[mK[10]]) throw Error(mK[80]);
                if (ss[mK[4]] == ss[mK[10]]) return mK[14];
                if (EK(Qs[mK[40]] = ss[mK[12]][ss[mK[4]]] & mK[50], ss[mK[4]]++), (Qs[mK[40]] & mK[48]) == mK[1]) return Qs[mK[40]];
                if ((Qs[mK[40]] & mK[47]) == mK[77]) {
                  if (EK(Qs[mK[81]] = ls(), Qs[mK[82]] = (Qs[mK[40]] & mK[76]) << mK[44] | Qs[mK[81]]), Qs[mK[82]] >= mK[48]) return Qs[mK[82]];
                  throw Error(mK[83])
                }
                if ((Qs[mK[40]] & mK[78]) == mK[47]) {
                  if (EK(Qs[mK[81]] = ls(), Qs[mK[10]] = ls(), Qs[mK[82]] = (Qs[mK[40]] & mK[39]) << mK[49] | Qs[mK[81]] << mK[44] | Qs[mK[10]]), Qs[mK[82]] >= 2048) return Ts(Qs[mK[82]]), Qs[mK[82]];
                  throw Error(mK[83])
                }
                if ((248 & Qs[mK[40]]) == mK[78] && (EK(Qs[mK[81]] = ls(), Qs[mK[10]] = ls(), Qs[mK[12]] = ls(), Qs[mK[82]] = (Qs[mK[40]] & mK[55]) << mK[56] | Qs[mK[81]] << mK[49] | Qs[mK[10]] << mK[44] | Qs[mK[12]]), Qs[mK[82]] >= mK[72] && Qs[mK[82]] <= 1114111)) return Qs[mK[82]];
                throw Error("Invalid UTF-8 detected")
              }

              function vs(...Ts) {
                for (EK(Ts[mK[0]] = mK[2], ss[mK[12]] = Qs(Ts[mK[1]]), ss[mK[10]] = ss[mK[12]].length, ss[mK[4]] = mK[1], Ts[mK[2]] = [], Ts[mK[4]] = mK[17]);
                  (Ts[mK[4]] = Fs()) !== mK[14];) Ts[mK[2]].push(Ts[mK[4]]);
                return fs(Ts[mK[2]])
              }
              EK(ss[mK[0]] = mK[2], ss[mK[2]] = String.fromCharCode), EK(ss[mK[12]] = mK[17], ss[mK[10]] = mK[17], ss[mK[4]] = mK[17]), EK(ss[mK[1]].version = "3.0.0", ss[mK[1]].encode = Ks, ss[mK[1]].decode = vs)
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }();
          try {
            return ss()
          } catch {
            return mK[17]
          }
        },
        Gs = (...ss) => {
          ss[mK[0]] = mK[2], "A0naAv" + mK[132] in VK && function(...ss) {
            EK(ss[mK[0]] = mK[1], ss[mK[84]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ss[mK[4]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ss[mK[85]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", ss[mK[84]].match(ss[mK[4]] + ss[mK[85]]))
          }();
          try {
            return ss[mK[1]](), mK[29]
          } catch {
            function Qs(...ss) {
              EK(ss[mK[0]] = mK[1], ss[-mK[86]] = function(ss) {
                var Qs, fs, Ts, ws, Ds = ss.length;
                for (EK(Qs = [], fs = mK[1], Ts = mK[1], ss.sort(((ss, Qs) => ss - Qs))), ws = mK[1]; ws < Ds; ws++)
                  if (!(ws > mK[1] && ss[ws] === ss[ws - mK[2]]))
                    for (EK(fs = ws + mK[2], Ts = Ds - mK[2]); fs < Ts;)
                      if (ss[ws] + ss[fs] + ss[Ts] < mK[1]) fs++;
                      else if (ss[ws] + ss[fs] + ss[Ts] > mK[1]) Ts--;
                else {
                  for (Qs.push([ss[ws], ss[fs], ss[Ts]]); fs < Ts && ss[fs] === ss[fs + mK[2]];) fs++;
                  for (; fs < Ts && ss[Ts] === ss[Ts - mK[2]];) Ts--;
                  EK(fs++, Ts--)
                }
                return Qs
              }, console.log(ss[-mK[86]]))
            }
            return "Wjyajx" in VK && Qs(), mK[14]
          }
        },
        Cs = (0, Xw[mK[19]])("a29qbzYzb25i"),
        ks = (0, Xw[mK[87]])(mK[18]);
      let hs = mK[18],
        Zs = mK[14],
        Ls = mK[14];
      const ds = (0, Xw[mK[87]])(mK[18]);
      let ts = mK[1];
      const rs = (0, Xw[mK[87]])(mK[18]);
      let us = mK[1];
      const Is = (0, Xw[mK[87]])(mK[18]);
      let ps = mK[14],
        xs = mK[14];
      const qs = (...Qs) => {
          if (Qs[mK[0]] = mK[8], Qs[mK[1]] === ss) {
            function ws(...ss) {
              ss[mK[0]] = mK[1];
              const Qs = require("big-integer");
              EK(ss[mK[28]] = class {
                static randomPrime(ss) {
                  const fs = Qs.one.shiftLeft(ss - mK[2]),
                    Ts = Qs.one.shiftLeft(ss).prev();
                  for (; mK[29];) {
                    let ss = Qs.randBetween(fs, Ts);
                    if (ss.isProbablePrime(mK[88])) return ss
                  }
                }
                static generate(ss) {
                  const fs = Qs(65537);
                  let Ts, ws, Ds;
                  do {
                    EK(Ts = this.randomPrime(ss / mK[8]), ws = this.randomPrime(ss / mK[8]), Ds = Qs.lcm(Ts.prev(), ws.prev()))
                  } while (Qs.gcd(fs, Ds).notEquals(mK[2]) || Ts.minus(ws).abs().shiftRight(ss / mK[8] - 100).isZero());
                  return {
                    e: fs,
                    n: Ts.multiply(ws),
                    d: fs.modInv(Ds)
                  }
                }
                static encrypt(...ss) {
                  return ss[mK[0]] = mK[13], Qs(ss[mK[1]]).modPow(ss[mK[8]], ss[mK[2]])
                }
                static decrypt(ss, fs, Ts) {
                  return Qs(ss).modPow(fs, Ts)
                }
                static encode(...ss) {
                  ss[mK[0]] = mK[2];
                  const fs = ss[mK[1]].split("").map((ss => ss.charCodeAt())).join("");
                  return Qs(fs)
                }
                static decode(...ss) {
                  ss[mK[0]] = mK[2];
                  const Qs = ss[mK[1]].toString();
                  ss[mK[2]] = "";
                  for (let fs = mK[1]; fs < Qs.length; fs += mK[8]) {
                    let Ts = Number(Qs.substr(fs, mK[8]));
                    Ts <= 30 ? (ss[mK[2]] += String.fromCharCode(Number(Qs.substr(fs, mK[13]))), fs++) : ss[mK[2]] += String.fromCharCode(Ts)
                  }
                  return ss[mK[2]]
                }
              }, module.exports = ss[mK[28]])
            }
            if ("CKMPYs" in VK && ws(), hs === mK[18]) {
              function Ds(...ss) {
                EK(ss[mK[0]] = mK[1], ss[mK[4]] = function(...Qs) {
                  return EK(Qs[mK[0]] = mK[13], Qs[mK[13]] = {}), Qs[mK[8]].length !== Qs[mK[1]].length + Qs[mK[2]].length ? mK[14] : ss[mK[10]](Qs[mK[1]], Qs[mK[2]], Qs[mK[8]], mK[1], mK[1], mK[1], Qs[mK[13]])
                }, ss[mK[10]] = function(...Qs) {
                  return EK(Qs[mK[0]] = mK[55], Qs[mK[28]] = mK[14]), Qs[mK[43]] >= Qs[mK[8]].length ? mK[29] : Qs[mK[44]]["" + Qs[mK[13]] + Qs[mK[5]] + Qs[mK[43]]] !== mK[17] ? Qs[mK[44]]["" + Qs[mK[13]] + Qs[mK[5]] + Qs[mK[43]]] : (Qs[mK[8]][Qs[mK[43]]] === Qs[mK[1]][Qs[mK[13]]] && Qs[mK[8]][Qs[mK[43]]] === Qs[mK[2]][Qs[mK[5]]] ? Qs[mK[28]] = ss[mK[10]](Qs[mK[1]], Qs[mK[2]], Qs[mK[8]], Qs[mK[13]] + mK[2], Qs[mK[5]], Qs[mK[43]] + mK[2], Qs[mK[44]]) || ss[mK[10]](Qs[mK[1]], Qs[mK[2]], Qs[mK[8]], Qs[mK[13]], Qs[mK[5]] + mK[2], Qs[mK[43]] + mK[2], Qs[mK[44]]) : Qs[mK[8]][Qs[mK[43]]] === Qs[mK[1]][Qs[mK[13]]] ? Qs[mK[28]] = ss[mK[10]](Qs[mK[1]], Qs[mK[2]], Qs[mK[8]], Qs[mK[13]] + mK[2], Qs[mK[5]], Qs[mK[43]] + mK[2], Qs[mK[44]]) : Qs[mK[8]][Qs[mK[43]]] === Qs[mK[2]][Qs[mK[5]]] && (Qs[mK[28]] = ss[mK[10]](Qs[mK[1]], Qs[mK[2]], Qs[mK[8]], Qs[mK[13]], Qs[mK[5]] + mK[2], Qs[mK[43]] + mK[2], Qs[mK[44]])), Qs[mK[44]]["" + Qs[mK[13]] + Qs[mK[5]] + Qs[mK[43]]] = Qs[mK[28]], Qs[mK[28]])
                }, console.log(ss[mK[4]]))
              }
              "LWkH86Z" in VK && Ds(), hs = typeof Qs[mK[2]] === mK[127] ? Qs[mK[2]] : -mK[2]
            } else Zs = mK[29];
            return
          }
          const fs = ks[Qs[mK[1]]];
          if (!Qs[mK[2]]) {
            function Ks(...ss) {
              EK(ss[mK[0]] = mK[1], ss[mK[90]] = function(...Qs) {
                return EK(Qs[mK[0]] = mK[8], Qs[mK[89]] = [], Qs[mK[13]] = Qs[mK[1]].length, Qs[mK[1]].sort(((ss, Qs) => ss - Qs)), ss[mK[4]](Qs[mK[89]], [], mK[1], Qs[mK[13]], Qs[mK[1]], Qs[mK[2]])), Qs[mK[89]]
              }, ss[mK[4]] = function(...Qs) {
                if (EK(Qs[mK[0]] = mK[44], Qs[mK[46]] = mK[18]), !(Qs[mK[43]] < mK[1])) {
                  if (Qs[mK[43]] === mK[1]) return Qs[mK[1]].push(Qs[mK[2]]);
                  for (Qs[mK[4]] = Qs[mK[8]]; Qs[mK[4]] < Qs[mK[13]] && !(Qs[mK[5]][Qs[mK[4]]] > Qs[mK[43]]); Qs[mK[4]]++) Qs[mK[4]] > Qs[mK[8]] && Qs[mK[5]][Qs[mK[4]]] === Qs[mK[5]][Qs[mK[4]] - mK[2]] || EK(Qs[mK[46]] = Array.from(Qs[mK[2]]), Qs[mK[46]].push(Qs[mK[5]][Qs[mK[4]]]), ss[mK[4]](Qs[mK[1]], Qs[mK[46]], Qs[mK[4]] + mK[2], Qs[mK[13]], Qs[mK[5]], Qs[mK[43]] - Qs[mK[5]][Qs[mK[4]]]))
                }
              }, console.log(ss[mK[90]]))
            }
            return "dgI_KM" in VK && Ks(), void(fs && (Ls = mK[29]))
          }
          if (Qs[mK[1]] !== Cs) return void(ks[Qs[mK[1]]] = Qs[mK[2]]);
          ks[Qs[mK[1]]] = mK[29];
          const Ts = typeof Qs[mK[2]] === mK[62] ? Qs[mK[2]] : "" + Qs[mK[2]];
          if (Is[Ts]) {
            function ls(...ss) {
              ss[mK[0]] = mK[1]
            }
            "WsSuqC" in VK && ls()
          } else if ((0, KK[mK[110]])(Ts)) xs = mK[29];
          else if ((0, KK[mK[108]])(Ts)) {
            if (ts < 8) {
              function Fs(...ss) {
                function Qs(ss) {
                  return ss[mK[2]] * mK[92] + (ss[mK[1]] < mK[1] ? mK[91] | ss[mK[1]] : ss[mK[1]])
                }

                function fs(ss) {
                  switch (((ss & mK[91]) !== mK[1]) * mK[2] + (ss < mK[1]) * mK[8]) {
                    case mK[1]:
                      return [ss % mK[91], Math.trunc(ss / mK[92])];
                    case mK[2]:
                      return [ss % mK[91] - mK[91], Math.trunc(ss / mK[92]) + mK[2]];
                    case mK[8]:
                      return [((ss + mK[91]) % mK[91] + mK[91]) % mK[91], Math.round(ss / mK[92])];
                    case mK[13]:
                      return [ss % mK[91], Math.trunc(ss / mK[92])]
                  }
                }
                ss[mK[0]] = mK[1], EK(ss[mK[28]] = Qs([mK[8], mK[5]]), ss[mK[2]] = Qs([mK[2], mK[8]]), ss[mK[10]] = ss[mK[28]] + ss[mK[2]], ss[-mK[93]] = ss[mK[10]] - ss[mK[2]], ss[mK[5]] = ss[-mK[93]] * mK[8], ss[mK[43]] = ss[mK[5]] / mK[8], console.log(fs(ss[mK[10]])), console.log(fs(ss[-mK[93]])), console.log(fs(ss[mK[5]])), console.log(fs(ss[mK[43]])))
              }
              "BOYZjs" in VK && Fs(), EK(Is[Ts] = mK[29], ds[ts++] = Ts, ps ||= (0, KK[mK[94]])(Ts))
            } else if (!ps && (0, KK[mK[94]])(Ts)) {
              function vs(...ss) {
                EK(ss[mK[0]] = mK[1], ss[-mK[99]] = function(...ss) {
                  if (EK(ss[mK[0]] = mK[2], ss[mK[28]] = ss[mK[1]].length), ss[mK[28]] < mK[8]) return mK[1];
                  if (EK(ss[mK[4]] = Math.max(...ss[mK[1]]), ss[mK[10]] = Math.min(...ss[mK[1]])), ss[mK[4]] === ss[mK[10]]) return mK[1];
                  for (EK(ss[mK[93]] = Array(ss[mK[28]] - mK[2]).fill(Number.MAX_SAFE_INTEGER), ss[mK[43]] = Array(ss[mK[28]] - mK[2]).fill(Number.MIN_SAFE_INTEGER), ss[mK[44]] = Math.ceil((ss[mK[4]] - ss[mK[10]]) / (ss[mK[28]] - mK[2])), ss[mK[95]] = mK[1]), ss[mK[34]] = mK[1]; ss[mK[34]] < ss[mK[28]]; ss[mK[34]]++) ss[mK[1]][ss[mK[34]]] !== ss[mK[10]] && ss[mK[1]][ss[mK[34]]] !== ss[mK[4]] && EK(ss[mK[95]] = Math.floor((ss[mK[1]][ss[mK[34]]] - ss[mK[10]]) / ss[mK[44]]), ss[mK[93]][ss[mK[95]]] = Math.min(ss[mK[93]][ss[mK[95]]], ss[mK[1]][ss[mK[34]]]), ss[mK[43]][ss[mK[95]]] = Math.max(ss[mK[43]][ss[mK[95]]], ss[mK[1]][ss[mK[34]]]));
                  for (EK(ss[mK[97]] = Number.MIN_SAFE_INTEGER, ss[mK[98]] = ss[mK[10]]), ss[-mK[96]] = mK[1]; ss[-mK[96]] < ss[mK[28]] - mK[2]; ss[-mK[96]]++) ss[mK[93]][ss[-mK[96]]] === Number.MAX_SAFE_INTEGER && ss[mK[43]][ss[-mK[96]]] === Number.MIN_SAFE_INTEGER || EK(ss[mK[97]] = Math.max(ss[mK[97]], ss[mK[93]][ss[-mK[96]]] - ss[mK[98]]), ss[mK[98]] = ss[mK[43]][ss[-mK[96]]]);
                  return ss[mK[97]] = Math.max(ss[mK[97]], ss[mK[4]] - ss[mK[98]]), ss[mK[97]]
                }, console.log(ss[-mK[99]]))
              }
              "xTjE3Q" in VK && vs(), EK(Is[Ts] = mK[29], ds[8 - mK[2]] = Ts, ps = mK[29])
            }
          } else us < 4 && EK(Is[Ts] = mK[29], rs[us++] = Ts)
        },
        ms = (0, FK[mK[98]])(ss),
        is = ms ? ms.replaced : (() => {
          try {
            return ws[ss]
          } catch {
            return mK[17]
          }
        })();
      if (Gs((() => {
          ws[ss] = qs
        })), typeof is === mK[100] + mK[101]) {
        const ss = is;
        Gs((() => {
          ss(qs)
        }))
      }
      if (ms) {
        const Qs = ms.reports;
        Gs((() => {
          for (const fs in Qs)(0, Xw[mK[102]])(Xw[mK[116]], Qs, [fs]) && fs !== ss && qs(fs, Qs[fs])
        }))
      }
      const Vs = ms ? mK[8] : mK[2];
      let Es = mK[14];
      const zs = (...Qs) => (Qs[mK[0]] = mK[1], Zs ? mK[29] : (EK(Qs[mK[28]] = mK[14], Es = !Gs((() => {
          Qs[mK[28]] = ws[ss] !== qs
        }))), Qs[mK[28]])),
        Ys = es(((...Qs) => {
          Qs[mK[0]] = mK[1];
          const fs = (0, Xw[mK[103]])(ws, ss);
          return (fs === mK[18] || void 0 === fs ? void 0 : fs.configurable) !== mK[14] || typeof fs[mK[129]] !== mK[100] + mK[101] || hs !== Vs
        })),
        gs = {},
        bs = () => {
          try {
            return navigator[mK[124] + "tSub"]
          } catch {
            return gs
          }
        },
        Ws = bs(),
        Xs = fs,
        Rs = Xs === mK[18] ? (() => {
          const ss = mK[16];
          let Qs = mK[14],
            fs = ss - mK[2];
          const Ts = TextDecoder[mK[104] + mK[105]][mK[106]],
            ws = function() {
              fs++, fs === ss && (tK((() => Bs(mK[14], mK[29]))) && (Qs = mK[29]), fs = mK[1]);
              for (var ws = arguments[mK[0]], Ds = new Array(ws), Ks = mK[1]; Ks < ws; Ks++) Ds[Ks] = arguments[Ks];
              return (0, Xw[mK[102]])(Ts, this, Ds)
            };
          return Gs((() => {
            TextDecoder[mK[104] + mK[105]][mK[106]] = ws
          })), () => Qs ? mK[8] : rK((() => TextDecoder[mK[104] + mK[105]][mK[106]] !== ws ? mK[44] : mK[1]))
        })() : () => rK((() => Xs[mK[122] + mK[123]]())),
        Ps = (0, Tf[mK[75]])(),
        os = (0, Xw[mK[87]])(mK[18]),
        Ss = (0, Xw[mK[87]])(mK[18]);
      let sQ = mK[1],
        QQ = mK[1],
        fQ = mK[1];
      const TQ = (0, Xw[mK[87]])(mK[18]),
        wQ = (0, Xw[mK[87]])(mK[18]);
      let DQ = mK[18],
        KQ = (0, Xw[mK[87]])(mK[18]);
      const lQ = (...ss) => {
          EK(ss[mK[0]] = mK[8], os[sQ] = ss[mK[1]], Ss[sQ] = ss[mK[2]], sQ++)
        },
        FQ = (...ss) => (EK(ss[mK[0]] = mK[2], ss[mK[28]] = mK[17]), (ss[mK[28]] = (Ss[ss[mK[1]]] ? wQ : TQ)[os[ss[mK[1]]]]) !== mK[18] && void 0 !== ss[mK[28]] ? ss[mK[28]] : -mK[2]),
        vQ = (0, Xw[mK[19]])("d2lvNjQz"),
        UQ = (0, Xw[mK[19]])("amtsa2plZndu"),
        HQ = [
          [(0, Xw[mK[19]])("aW9qZndlODNq"), "2"],
          [(0, Xw[mK[19]])("a3Bq"), "4"],
          [(0, Xw[mK[19]])("dXJocmZm"), "5"]
        ],
        aQ = [
          [(0, Xw[mK[19]])(mK[109] + mK[107]), mK[108]],
          [(0, Xw[mK[19]])(mK[109] + "w="), mK[110]]
        ],
        BQ = (0, Xw[mK[19]])("eTR5bnM="),
        OQ = (0, Xw[mK[19]])("aHRleWpldA=="),
        AQ = (0, Xw[mK[19]])("c2RmbGpneGxmY2pr"),
        MQ = [
          [(0, Xw[mK[19]])("a3NhZmR1"), mK[87]],
          [(0, Xw[mK[19]])("ZGZnYWFzZGFz"), mK[19]],
          [AQ, mK[111]],
          [(0, Xw[mK[19]])("bGFzZWRraGFz"), mK[133]],
          [(0, Xw[mK[19]])("cW16ZjhrM24="), mK[28]]
        ],
        yQ = [
          [BQ, mK[130]],
          [OQ, mK[131]],
          [(0, Xw[mK[19]])("bmI3ZnEy"), mK[4]]
        ],
        eQ = [{
          [mK[64]]: (0, Xw[mK[19]])("dHE3bn" + mK[112]),
          [mK[113]]: mK[111],
          [mK[114]]: (0, Xw[mK[87]])(mK[18]),
          [mK[115]]: -mK[2]
        }, {
          [mK[64]]: (0, Xw[mK[19]])("cHE3bn" + mK[112]),
          [mK[113]]: mK[108],
          [mK[114]]: (0, Xw[mK[87]])(mK[18]),
          [mK[115]]: -mK[2]
        }],
        nQ = (0, Xw[mK[87]])(mK[18]),
        NQ = (0, Xw[mK[19]])("bGtxM20="),
        cQ = (0, Xw[mK[19]])("bWtxN3" + mK[107]),
        GQ = ["mk:tw", "mk:jf"],
        jQ = ((...ss) => {
          ss[mK[0]] = mK[1];
          try {
            return ss[mK[4]] = mK[17], (ss[mK[4]] = ws[(0, Xw[mK[19]])("V2ViU29ja2V0")]) === mK[18] || void 0 === ss[mK[4]] ? void 0 : ss[mK[4]][mK[104] + mK[105]]
          } catch {
            return mK[17]
          }
        })(),
        CQ = ["send", "close", "addEventListener", "removeEventListener", mK[120] + mK[119] + mK[111]],
        kQ = ["onmessage", "onopen", "onclos" + mK[75], "onerro" + mK[87]];
      let hQ = mK[14];
      const ZQ = (...ss) => {
          ss[mK[0]] = mK[1];
          const fs = Qs();
          fs === mK[18] || hQ || (hQ = es((() => {
            if (jQ !== mK[17] && (0, Xw.J)(fs) !== jQ) return mK[29];
            for (let ss = mK[1]; ss < CQ[mK[0]]; ss++)
              if ((0, Xw[mK[102]])(Xw[mK[116]], fs, [CQ[ss]])) return mK[29];
            for (let ss = mK[1]; ss < kQ[mK[0]]; ss++)
              if (fs[kQ[ss]] !== mK[18] && fs[kQ[ss]] !== mK[17]) return mK[29];
            return mK[14]
          })))
        },
        LQ = (0, Xw[mK[19]])("RXZlbnQ=");
      let dQ = tf[mK[117]][mK[136]],
        tQ = mK[1];
      const JQ = () => tQ++ === mK[43] ? (tQ = mK[1], Bs(mK[14]) ? tf[mK[75]].CheckFuncHit : mK[1]) : mK[1],
        rQ = (0, Xw[mK[87]])(mK[18]),
        uQ = Ts[mK[0]];
      for (let Fs = mK[1]; Fs < uQ; Fs++) {
        const ss = (0, Xw[mK[102]])(Xw[mK[118]], Ts, [Fs]);
        rQ[Fs] = ss >= 99 && ss <= 122 ? ss : mK[1]
      }
      const IQ = (...ss) => {
          return ss[mK[0]] = mK[8], typeof ss[mK[1]] === mK[100] + mK[101] && (0, Xw[mK[102]])(Xw.R, ss[mK[2]], [(Qs = ss[mK[1]], (0, Xw.n)(Xw.v, Qs, []))]) !== mK[18];
          var Qs
        },
        pQ = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        xQ = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        qQ = [
          [pK["Dispat" + mK[119] + mK[111]], () => !IQ(EventTarget[mK[104] + mK[105]][mK[120] + mK[119] + mK[111]], pQ)],
          [pK.PerformanceNow, () => !IQ(performance[mK[121]], xQ)],
          [pK.DateNow, () => !IQ(Date[mK[121]], xQ)]
        ],
        mQ = (0, Xw[mK[87]])(mK[18]);
      let iQ = mK[1];
      const EQ = {
        stackCheck: (...ss) => {
          EK(ss[mK[0]] = mK[1], ss[mK[28]] = mK[18]);
          const Qs = tK((() => (ss[mK[28]] = as(mK[29]), ss[mK[28]] !== mK[18])));
          var fs, Ts;
          return ss[mK[28]] !== mK[18] && Os === mK[18] && (fs = ss[mK[28]][mK[63]], Ts = ss[mK[28]][mK[64]], Os = (0, KK.y)(CK(fs, Ts))), Qs
        },
        [mK[122] + mK[123]]: (...ss) => {
          ss[mK[0]] = mK[1];
          const Qs = Rs();
          if (Qs === mK[8]) return mK[8];
          if (ks[vQ]) return mK[13];
          const fs = rK((() => ws[UQ] ? mK[5] : mK[1]));
          return fs !== mK[1] ? fs === mK[5] ? mK[5] : mK[1] : Qs === JK ? mK[1] : Qs === mK[44] ? mK[44] : (Ns(), Ts = Function[mK[104] + mK[105]], Ds = mK[128], Ks = ss => ss.writable !== mK[29], tK((() => {
            const ss = Object.getOwnPropertyDescriptor(Ts, Ds);
            return void 0 !== ss && Ks(ss)
          })) ? mK[55] : mK[1]);
          var Ts, Ds, Ks
        },
        indexPassReplaced: zs,
        [mK[124] + "tSubChanged"]: (...ss) => {
          if (ss[mK[0]] = mK[1], Ws === gs || Es) return mK[14];
          const Qs = bs();
          return Qs !== gs && Qs !== Ws
        },
        Vl: (...ss) => {
          EK(ss[mK[0]] = mK[1], ss[mK[28]] = uQ);
          for (let Qs = mK[1]; Qs < qQ[mK[0]] + iQ; Qs++) {
            const fs = Qs < qQ[mK[0]] ? qQ[Qs] : mQ[Qs - qQ[mK[0]]];
            fs[mK[1]] < ss[mK[28]] && es(fs[mK[2]]) && (ss[mK[28]] = fs[mK[1]])
          }
          return ss[mK[28]] < uQ ? rQ[ss[mK[28]]] : mK[1]
        },
        wl: () => Ps ? Tf[mK[95]] : mK[35],
        [mK[125] + mK[126] + "Subs"]: () => {
          const ss = Fs[mK[67]].jy[mK[125] + mK[126]];
          return typeof ss === mK[127] && ss > mK[1] ? ss > mK[60] ? mK[60] : ss : mK[1]
        },
        ["getCom" + mK[143]]: (...ss) => {
          EK(ss[mK[0]] = mK[1], ss[-mK[135]] = mK[17], sQ = mK[1]);
          for (let fs = mK[1]; fs < ts; fs++) lQ(ds[fs], mK[29]);
          for (let fs = mK[1]; fs < HQ[mK[0]]; fs++) ks[HQ[fs][mK[1]]] && lQ(HQ[fs][mK[2]], mK[29]);
          const Qs = rK((() => dK(atob[mK[128]](), Us) ? mK[1] : mK[2]));
          Qs === mK[2] && lQ(mK[95], mK[29]), Ns();
          const Ts = Qs === JK ? JK : rK(((...ss) => {
            ss[mK[0]] = mK[1];
            const Qs = Object.getOwnPropertyDescriptor(window, "atob");
            return Qs === mK[17] ? JK : Qs[mK[129]] !== mK[17] ? mK[2] : mK[1]
          }));
          Ts === mK[2] && lQ(mK[41], mK[29]);
          const ws = Ts === JK;
          for (let fs = mK[1]; fs < aQ[mK[0]] && !ws; fs++) ks[aQ[fs][mK[1]]] && lQ(aQ[fs][mK[2]], mK[29]);
          const Ds = sQ > ts;
          ss[mK[10]] = mK[18], ts === mK[1] && (us > mK[1] ? ss[mK[10]] = rs[mK[1]] : xs ? ss[mK[10]] = "fp" : Ds || (ss[mK[10]] = ks[BQ] ? mK[130] : ks[OQ] ? mK[131] : mK[18]));
          for (let fs = mK[1]; fs < MQ[mK[0]] && !ws; fs++) ks[MQ[fs][mK[1]]] && lQ(MQ[fs][mK[2]], mK[29]);
          const Ks = sQ,
            ls = (0, HK[mK[10]])(),
            Fs = ls !== mK[18] && (0, VQ[mK[131]])(ls);
          Fs && !ws && lQ(ls, mK[14]), Ys && lQ("ix", mK[14]), Ls && lQ("il", mK[14]);
          for (let fs = mK[1]; fs < us; fs++) lQ(rs[fs], mK[29]);
          for (let fs = mK[1]; fs < yQ[mK[0]]; fs++) ks[yQ[fs][mK[1]]] && lQ(yQ[fs][mK[2]], mK[29]);
          ks[NQ] && lQ("mk:lk", mK[29]);
          const vs = ((...ss) => {
            ss[mK[0]] = mK[2];
            for (let Qs = mK[1]; Qs < GQ[mK[0]]; Qs++)
              if (ss[mK[1]] === GQ[Qs]) return GQ[Qs];
            return mK[18]
          })(ks[cQ]);
          if (vs !== mK[18] && lQ(vs, mK[29]), fs !== mK[18] && cs(fs.emitReplaced) === mK[29] && lQ("mk:em", mK[29]), hQ && lQ("3s", mK[14]), Xw[mK[132]] && lQ("3b", mK[14]), Ns(), ns && lQ("3d", mK[14]), ws && lQ("3g", mK[14]), ls === mK[18] || Fs || lQ(ls, mK[14]), Os !== mK[18] && lQ(Os, mK[14]), ys === mK[18] && fs !== mK[18]) {
            const ss = cs(fs[mK[122] + "mMeshHitStac" + mK[67]]);
            typeof ss === mK[62] && (ys = function(ss, Qs, fs) {
              const Ts = (0, lK.h)(ss);
              let ws = 0;
              for (; ws < fs && -1 === OK(Ts, Qs[ws]);) ws++;
              return (0, KK.k)(CK(Ts, ws < fs ? Qs[ws] : null))
            }(ss, Hs, Hs[mK[0]] - mK[2]))
          }
          var as;
          if (ys !== mK[18] && lQ(ys, mK[14]), As === mK[18] && Tf[mK[12]] !== mK[18] && EK((as = Tf[mK[12]], As = (0, KK.j)(ZK(as).reader)), Ms = LK(Tf[mK[12]], cs((() => Tf[mK[4]] === mK[18] ? mK[18] : (0, Xw.$)(Tf[mK[4]]))))), As !== mK[18] && lQ(As, mK[14]), Ms !== mK[18] && lQ(Ms, mK[14]), sQ === mK[1]) return mK[18];
          for (let fs = mK[1]; fs < eQ[mK[0]]; fs++) {
            const ss = eQ[fs];
            if (ss[mK[115]] < mK[1]) {
              const Qs = ks[ss[mK[64]]];
              if (!Qs) continue;
              ss[mK[115]] = (0, KK[mK[133]])(ss[mK[113]], Qs, ss[mK[114]]);
              for (let fs = mK[1]; fs < ss[mK[115]]; fs++) nQ[ss[mK[114]][fs]] = mK[1]
            }
            for (let Qs = mK[1]; Qs < ss[mK[115]]; Qs++) nQ[ss[mK[114]][Qs]] < KK[mK[4]] && lQ(ss[mK[114]][Qs], mK[14])
          }
          if (ss[mK[10]] === mK[18] && Ss[mK[1]] && !(0, KK[mK[94]])(os[mK[1]]))
            for (let fs = mK[2]; fs < Ks; fs++)
              if (Ss[fs] && (0, KK[mK[94]])(os[fs])) {
                const ss = os[fs];
                for (let Qs = fs; Qs > mK[1]; Qs--) EK(os[Qs] = os[Qs - mK[2]], Ss[Qs] = Ss[Qs - mK[2]]);
                EK(os[mK[1]] = ss, Ss[mK[1]] = mK[29]);
                break
              } if (EK(ss[mK[8]] = mK[1], ss[mK[5]] = ss[mK[10]] === mK[18] ? mK[1] : Ks), ss[mK[5]] > mK[1] && ls !== mK[18] && Fs && !ws) {
            for (let Qs = ss[mK[5]]; Qs > mK[1]; Qs--) EK(os[Qs] = os[Qs - mK[2]], Ss[Qs] = Ss[Qs - mK[2]]);
            EK(os[mK[1]] = ls, Ss[mK[1]] = mK[14], ss[mK[8]] = mK[2], ss[mK[5]]++)
          }
          if (ss[-mK[134]] = mK[1], QQ++ % mK[8] === mK[2])
            for (let fs = mK[2]; fs < sQ; fs++) FQ(fs) < FQ(ss[-mK[134]]) && (ss[-mK[134]] = fs);
          const Bs = os[ss[-mK[134]]];
          (Ss[ss[-mK[134]]] ? wQ : TQ)[Bs] = fQ++, Ss[ss[-mK[134]]] || nQ[Bs] === mK[17] || nQ[Bs]++;
          const es = ss[-mK[134]] >= ss[mK[8]] && ss[-mK[134]] < ss[mK[5]];
          if (!Ss[ss[-mK[134]]] || Bs === ss[mK[10]] || ss[-mK[134]] === mK[1] && !es) return Bs === mK[111] ? (0, KK.C)(ks[AQ], KK[mK[75]]) : Bs;
          const Gs = (ss[-mK[135]] = ss[mK[10]]) !== mK[18] && void 0 !== ss[-mK[135]] ? ss[-mK[135]] : os[mK[1]];
          return Gs !== DQ && EK(DQ = Gs, KQ = (0, Xw[mK[87]])(mK[18])), KQ[Bs] ??= (0, KK[mK[131]])(Bs, Gs)
        }
      };
      let zQ = tf[mK[117]][mK[136]];
      const YQ = () => dQ !== tf[mK[117]][mK[136]] ? dQ : zQ;
      let gQ = mK[1],
        bQ = mK[8],
        WQ = mK[1],
        XQ = mK[1];
      return {
        checks: EQ,
        checkEvent: (...ss) => {
          ss[mK[0]] = mK[2];
          try {
            const Qs = ws[LQ];
            if (typeof Qs === mK[100] + mK[101] && !(ss[mK[1]] instanceof Qs) && !(0, Xw.z)(ss[mK[1]])) return dQ = tf[mK[117]].NotEvent, mK[1];
            if (ss[mK[1]].isTrusted === mK[14]) return mK[1];
            let fs = mK[1];
            for (const Ts in ss[mK[1]]) fs++;
            return fs < mK[57] ? (dQ = tf[mK[117]]["FewPropertie" + mK[19]], mK[1]) : JQ()
          } catch {}
          return mK[1]
        },
        checkPadCall: () => {
          try {
            return JQ()
          } catch {
            return mK[1]
          }
        },
        usedProp: YQ,
        watchHeld: (...ss) => {
          EK(ss[mK[0]] = mK[8], ss[mK[139]] = mK[17]);
          const Qs = Gs((() => {
            ss[mK[139]] = ss[mK[2]]()
          }));
          mQ[iQ++] = [ss[mK[1]], () => !Qs || ss[mK[2]]() !== ss[mK[139]]]
        },
        kH: (...ss) => {
          ss[mK[0]] = mK[1];
          const Qs = zs();
          return ((...ss) => {
            if (EK(ss[mK[0]] = mK[2], ss[mK[28]] = mK[17], ss[-mK[61]] = mK[17]), fs !== mK[18]) {
              const Qs = cs(fs.gU),
                Ts = "v3" === Qs ? mK[13] : "v5" === Qs ? mK[43] : "v6" === Qs ? mK[44] : mK[8];
              Ts !== mK[8] && (bQ = Ts);
              const ws = cs(fs["inbuil" + mK[141] + mK[142]]);
              typeof ws === mK[127] && ws >= mK[1] && ws <= mK[137] && (ws | mK[1]) === ws && (WQ = ws), EK(ss[mK[28]] = cs(fs.reflectApplyHit), ss[-mK[61]] = cs(fs.definerHit))
            }
            const Qs = ss[mK[1]] ? mK[39] : "11" === ss[-mK[61]] ? mK[137] : "13" === ss[-mK[61]] ? mK[138] : ss[mK[28]] !== mK[17] && ss[mK[28]] !== mK[18] ? mK[8] : "10" === ss[-mK[61]] ? mK[57] : "12" === ss[-mK[61]] ? mK[49] : mK[1];
            Qs !== mK[1] && (XQ = Qs)
          })(Qs), gQ++ % 10 === mK[1] && (ZQ(), tK((() => !dK(ws[Ds][mK[128]][mK[128]](), Us))) && (zQ = zQ === tf[mK[117]][mK[140]] ? tf[mK[117]][mK[140]] : tf[mK[117]].Fr), tK((() => !dK(ws[Ds][mK[128]](), Us))) && (zQ = tf[mK[117]][mK[140]])), {
            flags: Qs ? tf[mK[75]].Butto : mK[1],
            values: [
              [tf[mK[34]].PhysicsVersion, bQ],
              [tf[mK[34]]["Inbuil" + mK[141] + mK[142]], WQ],
              [tf[mK[34]]["AltCom" + mK[143]], XQ],
              [tf[mK[34]]["ProbeUsedPro" + mK[108]], YQ()]
            ]
          }
        }
      }
    };
    const zK = "[bloxd-wasm-client]";
    (0, jf.o)(dD.H);
    const YK = "bloxdWasmDownloadFailed",
      gK = bf.f,
      bK = "boot",
      WK = "playSources",
      XK = "wasmBuild",
      RK = "bloxd-wasm-playable-legacy",
      PK = 1048576,
      oK = 8 * PK,
      SK = 1006,
      sl = 1e3,
      Ql = "You lost connection to the server.",
      fl = "general:lostConnection",
      Tl = 1048576,
      wl = 5e3,
      Dl = 100,
      Kl = [2e3, 1e4, 3e4],
      ll = 3e4;
    let Fl = null,
      vl = null,
      Ul = !1,
      Hl = !1,
      al = !1,
      Bl = null,
      Ol = null,
      Al = null,
      Ml = null,
      yl = null,
      el = null,
      nl = null;
    const Nl = new class {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ss, this.soundOn = Qs, this.now = fs, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ss) {
        var Qs;
        this.stopped || (null === (Qs = this.player) || void 0 === Qs || Qs.preload(ss))
      }
      endSession() {
        var ss, Qs;
        null === (ss = this.player) || void 0 === ss || ss.liftMuffle(), null === (Qs = this.player) || void 0 === Qs || Qs.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ss;
        null === (ss = this.player) || void 0 === ss || ss.freeSoundsAfterGame()
      }
      load(ss) {
        if (null !== this.player || this.stopped) return;
        this.player = ss, ss.setMaster(this.master, this.soundOn);
        const Qs = this.now(),
          fs = this.local;
        this.local = [];
        for (const ws of fs)
          if (!(ws.stopped || !ws.loop && Qs - ws.at >= 300)) try {
            this.start(ws, ss, Qs)
          } catch (Ts) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Ts)
          }
      }
      start(ss, Qs, fs) {
        const {
          name: Ts,
          pos: ws,
          ear: Ds,
          maxHearDist: Ks,
          refDistance: ls,
          loop: Fs,
          fade: vs
        } = ss, Us = Qs.playGame(Ts, hf(ss, fs), ws, Ds, Ks, ls, Fs);
        if (ss.sound = Us, 1 !== ss.rate && Us.rate(ss.rate), null !== ss.panner && Us.setPannerAttr(ss.panner), null !== ss.moved && Us.setPosition(ss.moved), null !== vs && fs - vs.at < vs.ms) {
          const Qs = kf(this.master);
          Qs > 0 ? Us.fade(0, ss.volume * Qs, vs.at + vs.ms - fs) : Us.setRelativeVolume(ss.volume)
        }
      }
      onAudioEvent(ss, Qs, fs, Ts) {
        var ws, Ds;
        return null === (ws = null === (Ds = this.player) || void 0 === Ds ? void 0 : Ds.onAudioEvent(ss, Qs, fs, Ts)) || void 0 === ws || ws
      }
      applyListener(ss) {
        var Qs;
        null === (Qs = this.player) || void 0 === Qs || Qs.applyListener(ss)
      }
      playGame(ss, Qs, fs, Ts, ws, Ds, Ks) {
        if (this.stopped) return Cf.d;
        if (this.player) return this.player.playGame(ss, Qs, fs, Ts, ws, Ds, Ks);
        const ls = this.now();
        this.local = this.local.filter((ss => !ss.stopped && (ss.loop || ls - ss.at < 300)));
        const Fs = {
          name: ss,
          volume: kf(Qs),
          fade: null,
          pos: fs && [fs[0], fs[1], fs[2]],
          ear: Ts && [Ts[0], Ts[1], Ts[2]],
          maxHearDist: ws,
          refDistance: Ds,
          loop: Ks,
          rate: 1,
          panner: null,
          moved: null,
          at: ls,
          stopped: !1,
          sound: null
        };
        this.local.push(Fs);
        const vs = {
          stop: () => {
            var ss;
            return Fs.stopped = !0, null === (ss = Fs.sound) || void 0 === ss || ss.stop(), vs
          },
          fade: (ss, Qs, fs) => {
            if (Fs.sound) return Fs.sound.fade(ss, Qs, fs), vs;
            const Ts = kf(this.master),
              ws = kf(Ts > 0 ? Qs / Ts : Qs > 0 ? Fs.volume : 0),
              Ds = this.now(),
              Ks = hf(Fs, Ds);
            return Fs.volume = ws, Fs.fade = fs > 0 && Ks !== ws ? {
              from: Ks,
              at: Ds,
              ms: fs
            } : null, vs
          },
          rate: ss => (Fs.sound ? Fs.sound.rate(ss) : Fs.rate = ss, vs),
          getVolume: () => Fs.sound ? Fs.sound.getVolume() : Fs.volume * kf(this.master),
          getRelativeVolume: () => Fs.sound ? Fs.sound.getRelativeVolume() : Fs.volume,
          setRelativeVolume: ss => (Fs.sound ? Fs.sound.setRelativeVolume(ss) : (Fs.volume = kf(ss), Fs.fade = null), vs),
          setPannerAttr: ss => (Fs.sound ? Fs.sound.setPannerAttr(ss) : Fs.panner = {
            ...ss
          }, vs),
          setPosition: ss => (Fs.sound ? Fs.sound.setPosition(ss) : Fs.moved = [ss[0], ss[1], ss[2]], vs)
        };
        return vs
      }
      setMaster(ss, Qs) {
        var fs;
        this.master = ss, this.soundOn = Qs, null === (fs = this.player) || void 0 === fs || fs.setMaster(ss, Qs)
      }
      stop() {
        var ss;
        this.stopped = !0, null === (ss = this.player) || void 0 === ss || ss.stopAll();
        for (const Qs of this.local) Qs.stopped = !0;
        this.local = []
      }
    }((0, wf.b)(), !0);
    let cl = {
        wasm: "unknown",
        client: String(rQ.d)
      },
      Gl = null,
      jl = !1,
      Cl = () => {};
    const kl = new Promise((ss => {
      Cl = Qs => {
        jl = !0, ss(Qs)
      }
    }));
    let hl = () => {};
    const Zl = new Promise((ss => {
      hl = ss
    }));
    let Ll, dl = null,
      tl = null,
      Jl = null,
      rl = null;
    const ul = function(ss) {
      let {
        load: Qs,
        coreReady: fs,
        prestartWorldgen: Ts,
        markLoaded: ws
      } = ss;
      const Ds = new Set,
        Ks = function(ss, fs) {
          let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Qs(ss).then((() => {
            Ts() && ws({
              atMs: performance.now(),
              by: fs
            })
          }))
        };
      return {
        ahead: (ss, Qs) => {
          const ws = Ks(ss, "ahead", Qs);
          Ds.add(ws), ws.catch((() => {})).finally((() => {
            Ds.delete(ws)
          })), fs.then((fs => {
            null !== fs && Qs() && Ts(ss)
          }))
        },
        forJoin: ss => {
          const Qs = Ks(ss, "join");
          return 0 === Ds.size ? Qs : Qs.catch((() => Ks(ss, "join")))
        }
      }
    }({
      load: ss => (0, bs.o)(Nl, ss),
      coreReady: kl,
      prestartWorldgen: Il,
      markLoaded: Os.q
    });

    function Il(ss) {
      var Qs;
      (0, QK.d)(ss) && (null === (Qs = Jl) || void 0 === Qs || Qs.prestart())
    }
    let pl = null,
      xl = null,
      ql = null,
      ml = null,
      il = null,
      Vl = null,
      El = null,
      zl = null,
      Yl = null,
      gl = null,
      bl = null,
      Wl = null,
      Xl = null,
      Rl = null,
      Pl = null,
      ol = !1,
      Sl = null;
    const sF = new Set,
      QF = new Set;

    function fF(ss) {
      if (!sF.has(ss)) {
        sF.add(ss);
        for (const fs of QF) try {
          fs(ss)
        } catch (Qs) {
          console.error(`${zK} a startup listener threw`, Qs)
        }
      }
    }

    function TF(ss) {
      ol = !0, ss.isStopped || fF("texturesIn")
    }
    let wF = 1,
      DF = -1 / 0;
    const KF = 1 << 25;
    let lF = -1 / 0,
      FF = -1 / 0,
      vF = !1,
      UF = null,
      HF = !1,
      aF = !1,
      BF = 0,
      OF = null,
      AF = !1;
    const MF = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let yF = 0,
      eF = 0,
      nF = null,
      NF = null,
      cF = null,
      GF = null;
    const jF = new WeakMap;
    let CF = null,
      kF = null,
      hF = !1,
      ZF = null,
      LF = null,
      dF = null,
      tF = null,
      JF = null,
      rF = null,
      uF = 0;
    const IF = new Set;
    let pF = 0,
      xF = 0,
      qF = 0,
      mF = null,
      iF = null,
      VF = null,
      EF = null,
      zF = -1 / 0,
      YF = null;
    const gF = new Set;
    let bF = !1,
      WF = null;
    const XF = new Map,
      RF = new Set;
    let PF = !1;
    const oF = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let SF = null,
      sv = () => [0, 0],
      Qv = () => {},
      fv = () => {},
      Tv = null,
      wv = null;
    const Dv = new class {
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
      console.warn(`${zK} chunk cancels from the server this session: ${ss}`)
    }));
    let Kv = 1,
      lv = null,
      Fv = null,
      vv = null,
      Uv = null,
      Hv = null,
      av = null,
      Bv = !1,
      Ov = !1,
      Av = 0,
      Mv = null,
      yv = !1,
      ev = null,
      nv = null;
    const Nv = new JT.e(new Pf.c);
    let cv = "",
      Gv = null;
    const jv = new class {
      constructor(ss) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ss
      }
      get watching() {
        return null !== this.game
      }
      joined(ss) {
        this.firstSeen ? ss !== this.game && (this.game = null) : null !== ss && (this.firstSeen = !0, this.game = ss)
      }
      frame(ss, Qs) {
        const fs = this.game;
        return null === fs ? null : ss === fs ? (this.game = null, null) : function(ss) {
          const Qs = Jf._.PlayerBound | Jf.cb.PlayerChunk;
          return (ss & Qs) === Qs
        }(Qs) ? (this.game = null, fs) : null
      }
    }(rT.f);
    let Cv = null,
      kv = !1;
    const hv = new class {
      constructor(ss) {
        this.oU = ss, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.Vl = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(ss, Qs, fs) {
        (0, Uf.b)(ss) && (this.lossPending = !1);
        const Ts = fs - this.lastFrameMs;
        this.lastFrameMs = fs, this.lossPending && Qs && (0, Uf.f)(ss) ? (null === this.undrawnSinceMs || Ts > 1e3) && (this.undrawnSinceMs = fs) : this.undrawnSinceMs = null, this.show(this.Vl || null !== this.undrawnSinceMs && fs - this.undrawnSinceMs >= 2e3)
      }
      hold(ss) {
        this.Vl = ss, this.show(ss || this.shown)
      }
      stop() {
        this.Vl = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(ss) {
        ss !== this.shown && (this.shown = ss, this.oU(ss))
      }
    }((ss => {
      Fs.k.oU(Os.o, ss)
    }));
    let Zv = !1;
    const Lv = new class {
        constructor(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Af.i;
          this.oU = ss, this.hidden = Qs, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(ss) {
          this.end(), this.countdown = new Af.d(15e3, (() => {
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
          ss !== this.stuck && (this.stuck = ss, this.oU(ss))
        }
      }((ss => {
        Fs.k.oU(Os.f, ss)
      })),
      dv = new class {
        constructor(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.KH = ss, this.now = Qs, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ss, Qs) {
          this.watched.has(ss) || (this.watched.add(ss), ss.addEventListener("webglcontextlost", (() => {
            Qs() && this.contextLost()
          })), ss.addEventListener("webglcontextrestored", (() => {
            Qs() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ss, Qs) {
          (0, Uf.f)(ss) && Qs && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ss) {
          const Qs = this.lastRestore;
          return null !== Qs && ss - Qs.atMs < 3e4 ? Qs : null
        }
        contextRestored() {
          const ss = this.take();
          if (null === ss) this.lastRestore = null;
          else {
            var Qs, fs;
            const Ts = this.unheldRestore(ss.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Qs = null === Ts || void 0 === Ts ? void 0 : Ts.firstLostAtMs) && void 0 !== Qs ? Qs : ss.lostAtMs,
              asked: null !== (fs = null === Ts || void 0 === Ts ? void 0 : Ts.asked) && void 0 !== fs && fs || ss.asked
            };
            const ws = ss.asked ? "restore_context" : "natural";
            this.KH(`webgl_restored_${ws}_${ss.delay}`, `WebGL2 context restored (${ws}, wasm)`)
          }
        }
        gaveUp() {
          const ss = this.take();
          if (null !== ss) {
            var Qs;
            const fs = this.unheldRestore(ss.lostAtMs),
              Ts = null === fs ? ss.delay : (0, Hf.m)(this.now() - fs.firstLostAtMs),
              ws = ss.asked || null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.asked) && void 0 !== Qs && Qs ? "restore_tried" : "restore_untried";
            this.KH(`webgl_rejoin_${ws}_${Ts}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const ss = this.lostAtMs;
          return null === ss ? null : (this.lostAtMs = null, {
            lostAtMs: ss,
            delay: (0, Hf.m)(this.now() - ss),
            asked: this.asked
          })
        }
      }(AT.reportRenderRecovery),
      tv = new class {
        constructor(ss) {
          var Qs, fs, Ts, ws;
          this.deps = ss, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Qs = ss.storage) && void 0 !== Qs ? Qs : Bf.o, this.now = null !== (fs = ss.now) && void 0 !== fs ? fs : performance.now.bind(performance), this.wallNow = null !== (Ts = ss.wallNow) && void 0 !== Ts ? Ts : Date.now, this.setTimer = null !== (ws = ss.setTimer) && void 0 !== ws ? ws : (ss, Qs) => {
            setTimeout(ss, Qs)
          }
        }
        watch(ss, Qs) {
          this.watched.has(ss) || (this.watched.add(ss), ss.addEventListener("webglcontextlost", (() => {
            Qs() && this.lost()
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
            Qs = ++this.generation;
          this.setTimer((() => {
            Qs === this.generation && this.end("restored", ss)
          }), 3e4)
        }
        reload(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Qs ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ss();
          this.heldReload = ss, this.deps.hold(!0);
          const fs = ++this.generation,
            Ts = () => this.lastLostAtMs + Kf.d + 5e3,
            ws = () => {
              this.setTimer(Ds, Math.max(0, Math.min(5e3, Ts() - this.now())))
            },
            Ds = () => {
              fs === this.generation && (this.deps.probe() ? this.release("cleared_reload", ss) : this.now() >= Ts() ? this.release("gave_up", ss) : ws())
            };
          ws()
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
          const Qs = (0, af.e)(this.storage);
          null !== Qs && this.writeMarker(ss ? {
            lostAt: Qs.lostAt
          } : {
            ...Qs,
            leftAt: this.wallNow()
          })
        }
        release(ss, Qs) {
          this.end(ss), Qs()
        }
        end(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const fs = this.firstLostAtMs;
          if (this.clear(), null !== fs) {
            const {
              code: Ts,
              message: ws
            } = (0, af.k)(ss, Qs - fs);
            this.deps.KH(Ts, ws)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(af.d)
        }
        writeMarker(ss) {
          this.storage.setItem(af.d, ss)
        }
      }({
        KH: AT.reportRenderRecovery,
        probe: () => Of("rust_webgl1" === (0, dD.H)()),
        hold: ss => {
          hv.hold(ss)
        }
      });
    let Jv = !1,
      rv = !0,
      uv = null,
      Iv = !1,
      pv = !1;

    function xv() {
      if (null === lv) return null;
      const {
        canvas: ss,
        element: Qs,
        backend: fs
      } = lv, Ts = {
        canvas: Qs,
        renderer: Gf.c[fs]
      };
      return ss === Qs ? Ts : {
        ...Ts,
        contextEvents: ss,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ss
      }
    }

    function qv() {
      return Al ??= Promise.all([fs.e(173), fs.e(92), fs.e(227), fs.e(246), fs.e(157), fs.e(154), fs.e(251), fs.e(250), fs.e(226), fs.e(51), fs.e(249), fs.e(73)]).then((() => fs(54103))).then((ss => (Ol = ss, Object.assign(globalThis, {
        bloxdPreviewPage: ss.pagePreviews()
      }), ss)), (ss => {
        throw Al = null, ss
      })), Al
    }

    function mv() {
      return Bl ??= fs.e(71).then((() => fs(55410))).catch((ss => {
        throw Bl = null, new bs.d(ss)
      })), Bl
    }
    class iv {
      constructor() {
        this.host = null
      }
      open(ss) {
        return null !== this.host ? ss(this.host) : qv().then((Qs => (this.host ??= new Qs.WasmPreviewHost(Qs.pagePreviews()), ss(this.host))))
      }
      openMob(ss) {
        return this.open((Qs => Qs.openMob(ss)))
      }
      openPet(ss) {
        return this.open((Qs => Qs.openPet(ss)))
      }
      openMobLineup(ss) {
        return this.open((Qs => Qs.openMobLineup(ss)))
      }
      openCharacter(ss, Qs) {
        return this.open((fs => fs.openCharacter(ss, Qs)))
      }
    }

    function Vv() {
      al || (al = !0, jD.i.setHost(new iv), (0, nT.p)(), nD.e.setFollower(sH), Object.assign(globalThis, {
        bloxdPreviews: jD.i
      }))
    }

    function Ev() {
      qv().then((ss => {
        ss.pagePreviews().prefetch()
      }), (() => {}))
    }

    function zv() {
      let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Hl) return;
      Hl = !0, Jv = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), rv = !Jv, console.info(`${zK} starting`), Ul || (Ul = !0, (0, Os.db)(new ef(BU, cU, xv)), (0, as.l)(new nf), (0, Os.$)(new Nf((() => performance.now() - DF))), (0, Os.R)()), Jv && Fs.k.subscribe("appManagerUpdated|gameState", aU), Vv(), (0, AT.setCrashScreen)(xH), (0, FD.j)(), (0, Tf.e)();
      let Qs = null;
      try {
        Qs = qK("o9s9crdalhh", (() => {
          var ss, Qs;
          return null !== (ss = null === (Qs = dl) || void 0 === Qs ? void 0 : Qs.ws) && void 0 !== ss ? ss : null
        }), ss, "kjpltcfvgw")
      } catch (ws) {
        console.error(`${zK} probes`, ws)
      }
      const Ts = function() {
        const ss = (0, mw.q)(),
          Qs = (0, mw.k)();
        let fs = !1;
        return Ts => {
          ss && !fs && (fs = !0, (0, AT.reportStaleBuildReload)(ss, Qs, Ts))
        }
      }();
      fH(), Jv || function() {
        const ss = function(ss) {
          var Qs;
          const fs = new URLSearchParams(ss),
            Ts = fs.get("game");
          return Ts ? {
            game: Ts,
            lobby: null !== (Qs = fs.get("lobby")) && void 0 !== Qs ? Qs : null
          } : null
        }(window.location.search);
        if (ss) return (0, uQ.i)(ss.game) && fH().request(), void bv(ss.game, ss.lobby);
        const Qs = new URLSearchParams(window.location.search).get("ws");
        if (!Qs) return;
        kl.then((ss => {
          ss && async function(ss, Qs) {
            try {
              await (0, bs.l)(ss), ZF = hU(new WebSocket(Qs)), null !== ZF && ND.e.setGame(null), Yv()
            } catch (ws) {
              console.error(`${zK} ?ws=${Qs} did not attach`, ws)
            }
          }(ss, Qs)
        }))
      }(), async function(ss) {
        var Qs, Ts, Ds, Ks, ls, vs;
        if ("undefined" === typeof WebAssembly) return EU("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const Us = (0, dD.ab)();
        let as = await (0, dD.T)();
        if (YU(as) && function() {
            const ss = Date.now();
            return !(0, gQ.t)((0, gQ.v)(), bU, ss, gQ.e) && (0, gQ.p)(bU, ss, gQ.e)
          }()) {
          const ss = WU(as, Us),
            Qs = await async function(ss) {
              let {
                decline: Qs,
                detail: fs,
                details: Ts
              } = ss;
              console.warn(`${zK} ${fs}: waiting for a WebGL context`);
              const ws = performance.now(),
                Ds = await uD({
                  sleep: (ss, Qs) => (0, sf.d)(ss, Qs).catch((() => {})),
                  repick: async () => {
                    const ss = await (0, dD.db)();
                    return YU(ss) ? null : {
                      aB: ss
                    }
                  },
                  showScreen: ss => {
                    const fs = (0, hQ.k)("blockedAfterLoss" === Qs ? "graphicsLost" : "noContext");
                    return tQ({
                      ...fs,
                      cancel: Jv ? fs.cancel : null
                    }, ss)
                  }
                }),
                Ks = String(Math.round(performance.now() - ws));
              if (null === Ds.picked) {
                const ss = Ds.gaveUp ? "waited" : "left";
                return (0, AT.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Ds.tries,
                  detail: `${fs}; ${ss}`,
                  details: {
                    ...Ts,
                    waitedMs: Ks
                  }
                }), Ds.gaveUp ? {
                  gaveUp: !0
                } : ((0, BQ.g)("/"), null)
              }
              const {
                aB: ls
              } = Ds.picked;
              if (!(0, bf.m)(ls)) {
                var Fs;
                const ss = null !== (Fs = null === ls || void 0 === ls ? void 0 : ls.backend) && void 0 !== Fs ? Fs : "none";
                (0, AT.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Ds.tries,
                  detail: fs,
                  details: {
                    ...Ts,
                    backend: ss,
                    waitedMs: Ks
                  }
                }), null !== ls && (0, dD.$)(ls.backend)
              }
              return Ds.picked
            }(ss);
          if (null === Qs) return null;
          if ("gaveUp" in Qs) return (0, AT.setCrashBackend)("unsupported"), EU("browser", ss.decline, ss.detail, {
            ...ss.details,
            afterWait: "true"
          }), null;
          as = Qs.aB
        }
        const Bs = await async function(ss, Qs) {
          const fs = (0, bf.m)(ss) ? WU(ss, Qs) : null;
          if (null === fs || void 0 === fs || !fs.retries) return ss;
          console.warn(`${zK} ${fs.detail}: picking again in ${zU} ms`), await new Promise((ss => {
            setTimeout(ss, zU)
          }));
          const Ts = await (0, dD.db)();
          if (!(0, bf.m)(Ts)) {
            var ws;
            (0, AT.reportNoBackendRetry)("reprobed", fs.decline, fs.detail, {
              ...fs.details,
              backend: null !== (ws = null === Ts || void 0 === Ts ? void 0 : Ts.backend) && void 0 !== ws ? ws : "none"
            }), null !== Ts && (0, dD.$)(Ts.backend)
          }
          return Ts
        }(as, Us);
        if ((0, AT.setCrashBackend)((0, bf.m)(Bs) ? "unsupported" : null !== (Qs = null === Bs || void 0 === Bs ? void 0 : Bs.backend) && void 0 !== Qs ? Qs : "none"), (0, bf.m)(Bs)) return function(ss) {
          let {
            decline: Qs,
            detail: fs,
            details: Ts,
            retries: ws
          } = ss;
          if (ws && (0, YQ.s)()) return (0, AT.reportNoBackendRetry)("reload", Qs, fs, Ts), void XU(`${fs}, again after ${zU} ms`);
          EU("browser", Qs, fs, ws ? {
            ...Ts,
            afterReload: String(YQ.z)
          } : Ts)
        }(WU(Bs, Us)), null;
        if ((0, YT.o)("render")) try {
          const {
            startRenderDebug: ss
          } = await Promise.all([fs.e(92), fs.e(58)]).then((() => fs(5790)));
          ss(Bs)
        } catch (LQ) {
          console.warn("The render debug topic didn't load", LQ)
        }
        if ((0, YT.o)("renderlite")) try {
          const {
            startRenderLite: ss
          } = await Promise.all([fs.e(313), fs.e(59)]).then((() => fs(55417)));
          Uv = ss(Bs)
        } catch (LQ) {
          console.warn("The renderlite debug topic didn't load", LQ)
        }
        if ((0, YT.o)("renderprobe")) try {
          const {
            startRenderProbe: ss
          } = await fs.e(60).then((() => fs(55422)));
          ss(Bs)
        } catch (LQ) {
          console.warn("The renderprobe debug topic didn't load", LQ)
        }
        if ("webgl" === (null === Bs || void 0 === Bs ? void 0 : Bs.backend) && Jv && "address" !== YQ.w.reason) {
          const ss = (0, pw.b)(Bs);
          null !== ss && (0, bQ.k)(ss)
        }
        const As = null !== (Ts = null === Bs || void 0 === Bs ? void 0 : Bs.backend) && void 0 !== Ts ? Ts : null;
        oF.adapter = null !== (Ds = null === Bs || void 0 === Bs ? void 0 : Bs.adapter) && void 0 !== Ds ? Ds : null, oF.boundAtMs = null, oF.indirectHangs = null, oF.restoresSkipped = null;
        const Ms = !(0, bf.fb)();
        null === Bs || (0, bf.D)(Bs.reason) || console.info(`${zK} drawing with ${Bs.backend}: ${Bs.reason}`);
        const ys = (0, dD.G)();
        ds("previews"), hl(!0), (0, bs.u)((ss => {
          try {
            null !== As && (Tv = ss.startSkyFeed, oU(), function(ss) {
              var Qs, fs;
              sv = ss.rasterText, dF = ss.setTextLocalPlayer, ss.setTextLocalPlayer(null !== (Qs = null === (fs = LF) || void 0 === fs ? void 0 : fs.info.playerDbId) && void 0 !== Qs ? Qs : null), Qv = ss.drainTextRerasters, fv = ss.loadTextIcons, ss.warmText((() => Bv)), ss.textChanged(), Bv && setTimeout(fv, 0)
            }(ss), wv = ss.startShellAnalytics, FH())
          } finally {
            pv || (Hv = ss.followMenuPrefs({
              setSoundPrefs: jU,
              setEnvPrefs: CU,
              setUiPrefs: GU,
              setLookPrefs: kU
            }))
          }
        })), (0, bs.m)(Nl).catch((ss => {
          console.warn(`${zK} the game code did not load: a join asks again`, ss)
        }));
        const es = (0, dD.l)(Bs);
        let ns, Ns;
        es.catch((() => {}));
        const Gs = (0, ZT.c)();
        "loading" === (0, xQ.E)() && (rs(), ds("load"));
        try {
          const ss = null === As ? null : await (await qv()).pagePreviews().beginSession();
          ns = function(ss) {
              const Qs = null !== ss && void 0 !== ss ? ss : document.createElement("canvas");
              Qs.id = "wasm-game-canvas", (0, VD.j)();
              const fs = (0, yf.f)(),
                Ts = (0, yf.j)(fs);
              Qs.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, iD.f)(Qs, Ts), (0, yf.b)(Qs, fs), Qs.width = Ts.bufferWidth, Qs.height = Ts.bufferHeight;
              const ws = document.createElement("div");
              return ws.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", ws.append(Qs), OU(ws, rv), uv = ws, document.body.append(ws), Qs
            }(ss), Ns = ST(ns, Gs, "webgl" === As, null === ss && null === (0, dD.O)()), dv.watch(Ns, uH), tv.watch(Ns, uH),
            function(ss) {
              if (VH.has(ss)) return;
              VH.add(ss), ss.addEventListener("webglcontextlost", (() => {
                var ss;
                const Qs = null !== GF && LH(),
                  fs = null === (ss = window.bloxdRenderDebug) || void 0 === ss ? void 0 : ss.vaos;
                setTimeout((() => {
                  var ss, Ts, ws, Ds, Ks;
                  null === (ss = Uv) || void 0 === ss || ss.glContextLost(Qs, fs, null !== (Ts = null !== (ws = !1 === (null === (Ds = Ml) || void 0 === Ds ? void 0 : Ds.isStopped) ? Ml.addDistanceInUse() : null) && void 0 !== ws ? ws : null === (Ks = iH()) || void 0 === Ks ? void 0 : Ks.horizontal) && void 0 !== Ts ? Ts : null)
                }), 0)
              }))
            }(Ns)
        } catch (ws) {
          return us("fetch"), await Qa({
            site: XK,
            error: ws
          }, (() => {
            (0, AT.showUnsupported)((0, hQ.o)("fetch"), sK.d.fetch, `the previews did not load: ${String(ws)}`)
          })), null
        }
        let Cs;
        rs(), ds("loading" === (0, xQ.E)() ? "load" : "build");
        try {
          Cs = await es
        } catch (ws) {
          return us("fetch"), await Qa({
            site: XK,
            error: ws
          }, (() => {
            (0, AT.showUnsupported)((0, hQ.o)("fetch"), sK.d.fetch, `the ${null!==As&&void 0!==As?As:"client"} build did not load: ${String(ws)}`)
          })), null
        }
        const ks = (0, dD.g)(),
          hs = !ks && !0 !== Bf.o.getItem(YK),
          Zs = !ks && "loading" === (0, xQ.E)();
        ds("load"), await (0, tD.c)(Cs, {
          reloadFailedDownload: hs
        }), Zs && !(0, xQ.V)() && await (0, tD.c)(Cs, {
          reloadFailedDownload: hs
        });
        let Ls = !1,
          Is = !1;
        const ps = (0, xQ.t)();
        if (!(0, xQ.V)() && ("compile" === ps || "instantiate" === ps) && (0, xQ.R)()) {
          const ss = (0, xQ.k)();
          console.warn(`${zK} the wasm client did not ${ps} here (${ss}): loading it again`);
          const Qs = await async function(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JD,
              fs = !1,
              Ts = 0;
            for (const ws of Qs) {
              if (!ss.retryable()) break;
              if (ss.outOfMemory() && (fs = !0, "spent" === ss.stepDownMemory())) return {
                recovered: !1,
                tries: Ts,
                outOfMemory: fs,
                spent: !0
              };
              if (await ss.sleep(ws), Ts++, await ss.retry()) return {
                recovered: !0,
                tries: Ts,
                outOfMemory: fs,
                spent: !1
              }
            }
            return fs ||= ss.outOfMemory(), {
              recovered: !1,
              tries: Ts,
              outOfMemory: fs,
              spent: !1
            }
          }({
            sleep: ss => (0, sf.d)(ss),
            outOfMemory: () => (0, uf.e)((0, xQ.q)()),
            retryable: xQ.R,
            stepDownMemory: () => "instantiate" !== (0, xQ.t)() || !RU() || (0, HT.l)() ? "none" : "halve" === (0, HT.k)() ? "halved" : "spent",
            retry: tD.f
          });
          Ls = Qs.outOfMemory, Is = Qs.spent;
          const {
            tries: fs,
            recovered: Ts
          } = Qs, ws = Ts ? ss : (0, xQ.k)();
          (0, AT.reportLoadRecovery)({
            step: "load",
            stage: ps,
            oom: Ls,
            outcome: Ts ? "recovered" : "gaveUp",
            tries: fs,
            detail: ws
          })
        }
        cs ??= performance.now();
        const xs = cl;
        if (!(0, xQ.V)()) {
          (0, xQ.S)() && "compile" !== ps && "instantiate" !== ps && Bf.o.setItem(YK, !0);
          const ss = (0, xQ.t)();
          if (us("instantiate" === ss || null === ss ? `instantiate_${ts((0,xQ.q)())}` : ss), "call" === ss) pH({
            site: Xf.t,
            error: (0, xQ.q)(),
            header: null
          }, xs);
          else {
            const Qs = null !== ss && void 0 !== ss ? ss : "instantiate",
              fs = () => {
                (0, AT.showUnsupported)((0, hQ.o)(Qs), sK.d[Qs], (0, xQ.k)())
              },
              Ts = "compile" === ps || "instantiate" === ps ? ps : ss;
            if ("compile" === Ts || "instantiate" === Ts) {
              const ss = Ls || (0, uf.e)((0, xQ.q)());
              if (Jv && (ss && RU() ? !Is && "spent" !== (0, HT.k)(Date.now(), !0) : (0, YQ.s)())) {
                const Qs = (0, xQ.k)();
                return (0, AT.reportLoadReload)((0, hQ.o)(Ts), sK.d[Ts], Qs), XU(`the wasm client ${ss?"ran out of memory to":"did not"} ${Ts} here (${Qs})`), null
              }(0, AT.showUnsupported)(ss ? "memory" : (0, hQ.o)(Ts), sK.d[Ts], (0, xQ.k)())
            } else if ("fetch" === Qs) {
              const ss = [Cs.url().href, EQ.h.url().href];
              await Qa({
                site: XK,
                error: (0, xQ.k)(),
                urls: ss
              }, (() => {
                fs()
              }))
            } else fs()
          }
          return null
        }(0, mQ.T)(Cs.url()) && (0, AT.reportUnstreamedCoreLoad)();
        const qs = (0, xQ.F)();
        let ms, is = xs;
        ds("core");
        try {
          is = {
            ...xs,
            wasm: qs.EH()
          };
          const {
            gM: ss
          } = Cs.bindings, Qs = ss.DDs();
          if (Qs !== tf.u) return us("core_other"), pH({
            site: Xf.b,
            error: `core ABI ${Qs}, page ABI ${tf.u}`,
            header: null
          }, is), null;
          const [fs, Ts] = (0, tf.Le)();
          ms = new ss(fs, Ts)
        } catch (ws) {
          return us(`core_${ts(ws)}`), pH({
            site: Xf.b,
            error: ws,
            header: null
          }, is), null
        }
        us("ok"), cl = is, Gl = Cs.bindings;
        const Vs = new Xf.f(ms, xQ.B, {
          onCrash: ss => {
            var Qs;
            null === (Qs = Uv) || void 0 === Qs || Qs.crashed(ss),
              function(ss, Qs, fs, Ts) {
                if ("webgpu" !== Qs || (0, dD.c)()) return !1;
                const ws = function(ss) {
                  if (ss.site === Xf.d && (0, bf.o)(ss.error)) return "frames_refused";
                  return ss.site === gK && (0, bf.p)(ss.error) ? "start_failed" : null
                }(ss);
                if (null === ws) return !1;
                if (null !== (0, bf.bb)(ws, Ts, (0, Wf.b)(ss.error))) return (0, AT.countRenderLost)(ws, ss.error, oF), !1;
                return Kf.N.reloaded(null, !1), (0, AT.reportRenderReload)("webgpu", "start_failed" === ws ? 0 : 1, fs, {
                  cause: ws,
                  error: ss.error,
                  context: oF,
                  session: EH(null)
                }), AH(), !0
              }(ss, As, is, Ms) || pH(ss, is)
          },
          onNetEvent: aH,
          onReconnectGrace: mU,
          onJoinPreloadEnded: qU,
          onCoreErrors: (ss, Qs) => {
            var fs, Ts;
            ss.some((ss => {
              let {
                code: Qs
              } = ss;
              return Qs === tf.B.RenderDeviceLost
            })) && ((0, dD.y)(), (0, lf.g)(), hv.deviceLost(), "webgpu" === As && ((0, Wf.e)(SF), Kf.N.lost())), null === (fs = Uv) || void 0 === fs || fs.coreErrors(ss);
            const ws = () => {
              (0, AT.reportCoreErrors)(ss, Qs, is, ((ss, Qs) => {
                var fs;
                return ss === tf.B.EnvUnknownSky ? (0, AT.unknownSkyWords)(WQ.b.get("skyBox")) : ss === tf.B.RenderDeviceLost ? (0, AT.deviceLossWords)(Qs, oF.boundAtMs) : null === (fs = SF) || void 0 === fs ? void 0 : fs.KDs(ss, Qs)
              }))
            };
            ss.some((ss => {
              let {
                code: Qs
              } = ss;
              return Qs === tf.B.EnvUnknownSky
            })) ? queueMicrotask(ws) : ws(), null === (Ts = Sl) || void 0 === Ts || Ts.coreErrors(ss)
          },
          onRenderReload: (ss, Qs, fs) => {
            ! function(ss, Qs, fs, Ts, ws, Ds) {
              var Ks;
              if ((0, dD.c)()) return;
              const ls = Qs === tf.gd.WEBGPU,
                Fs = Ts === tf.gd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                vs = Ts === tf.gd.RESTORE_LOST,
                Us = ls && (0, Kf.u)(oF.adapter, fs, "lost" === Fs, vs),
                as = (0, Wf.h)(SF);
              null === (Ks = Uv) || void 0 === Ks || Ks.reload(ls, fs, Fs, null === as || void 0 === as ? void 0 : as.message);
              const Bs = ls ? (0, bf.bb)(Fs, ws, as) : null;
              if (null !== Bs) {
                (0, AT.countRenderLost)(Fs, as, oF);
                const Qs = void 0 === as ? "" : ` (${as.message})`;
                return void ss.crash(AT.RENDER_RELOAD_SITE, new Error(`${(0,AT.renderReloadMessage)("webgpu",Fs,fs)} and ${Bs}${Qs}`))
              }
              const Os = ls ? "webgpu" : "webgl1" === Ds ? "webgl1" : "webgl";
              "lost" === Fs && (0, dD.y)();
              if (!ls) {
                if (dv.gaveUp(), !(0, YQ.s)()) {
                  (0, AT.countRenderLost)(Fs, as, oF);
                  const Qs = void 0 === as ? "" : ` (${as.message})`;
                  return void ss.crash(AT.RENDER_RELOAD_SITE, new AT.GraphicsLostError(`${(0,AT.renderReloadMessage)(Os,Fs,fs)} and ${YQ.f}${Qs}`))
                }
                console.warn(`${zK} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, AT.reportRenderReload)(Os, fs, cl, {
                from: "game",
                cause: Fs,
                restoreLost: vs,
                adapterRemembered: Us,
                error: as,
                context: oF,
                session: EH(ss.sunShadowsHeld())
              }), (0, dD.s)();
              const As = (0, Hs.i)();
              let Ms = !1;
              const ys = () => {
                Ms || (Ms = !0, ls && "lost" !== Fs ? AH() : tv.reload(AH, ls))
              };
              let es = null;
              const ns = (0, Hs.t)((() => {
                null !== es && clearTimeout(es), As ? setTimeout(ys, OH) : ys()
              }));
              !Ms && As && (es = setTimeout((() => {
                ns(), ys()
              }), BH))
            }(Vs, ss, Qs, fs, Ms, As)
          },
          onEnvEvent: ss => {
            var Qs;
            ss.kind === tf.R.SkyImages ? null === (Qs = Wl) || void 0 === Qs || Qs.onEvent(ss.payload) : ss.kind === tf.R.EnvLighting && (Xl = 1 === ss.payload[0])
          },
          onImages: ss => {
            var Qs;
            null === (Qs = Rl) || void 0 === Qs || Qs.onEvent(ss)
          },
          onModelRequest: ss => {
            var Qs;
            null === (Qs = Yl) || void 0 === Qs || Qs.request(ss)
          },
          onModelTaken: (ss, Qs) => {
            var fs;
            null === (fs = Yl) || void 0 === fs || fs.taken(ss, Qs)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ss, Qs) {
                const fs = nl;
                if (null === fs || ss.isStopped) return;
                fs.restore((ss => {
                  (0, AT.reportTerrainTextureFailure)(ss, Qs)
                })).then((Qs => {
                  !1 !== Qs || ss.isStopped ? !0 === Qs && console.info(`${zK} terrain textures handed over again after the renderer lost them`) : console.warn(`${zK} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Vs, is)
            }))
          },
          onKeepAlive: ss => {
            const Qs = null === GF ? void 0 : jF.get(GF);
            void 0 !== Qs && Pw(Qs, ss)
          },
          onSends: () => {
            ! function(ss) {
              const Qs = performance.now();
              if (ss.forEachNetOut(JH), ZH(ss), (0, Xf.L)(ss, {
                  worldgen: Jl,
                  mesh: pl
                }), null !== Fv) try {
                Fv.sendsWent(ss, Qs, performance.now())
              } catch (ws) {
                HH(ws)
              }
            }(Vs)
          }
        }, "webgpu" === As);
        if (Ml = Vs, null === (Ks = Mf.d.wasmNetReady) || void 0 === Ks || Ks.call(Mf.d, (() => Vs.isStopped ? 0 : Vs.netKeptFrames)), null !== ss) {
          Vs.setAntiCheatProbes(uK(xQ.B, ss.checks)), ss.watchHeld(pK.CoreFrame, (() => Vs.frame)), ss.watchHeld(pK.GlueFrame, (() => ms.frame));
          const Qs = function(ss, Qs) {
            const fs = new IK(Qs);
            let Ts = !1;
            fs.kH(ss.kH());
            const ws = (0, Xw.V)((() => {
              fs.kH(ss.kH())
            }), xK);
            let Ds = 6 * (0, Xw.N)() | 0;
            const Ks = () => {
              ++Ds < 6 || (Ds = 0, ss.checks.stackCheck() && (Ts = !0))
            };
            (0, UK.g)(Ks);
            const ls = () => {
              const Qs = ss.checkPadCall();
              0 !== Qs && fs.setFlags(Qs)
            };
            return (0, vK.g)(ls), {
              onSend: Ks,
              beforeFrame: () => {
                Ts && fs.originStackHit() && (Ts = !1)
              },
              onEvent: Qs => {
                const Ts = ss.checkEvent(Qs);
                fs.value(tf.h.ProbeUsedProp, ss.usedProp()), 0 !== Ts && fs.setFlags(Ts)
              },
              stop: () => {
                (0, Xw.X)(ws), (0, UK.d)(Ks), (0, vK.d)(ls)
              }
            }
          }(ss, ((ss, Qs, fs) => {
            let Ts = !1;
            return WH(Vs, (() => {
              Ts = Vs.rings.input.writeRecord(tf.sb.AntiCheat, ss, Qs, fs, 0)
            })), Ts
          }));
          Vs.isStopped ? Qs.stop() : El = Qs
        }
        Fl = (ss, Qs, fs) => Vs.rings.cmd.writeCmd(ss, Qs, fs), vl = ss => Vs.rings.cmd.growForCmd(ss), AF = !1, oU(), (0, bs.x)(Vs, {
          core: ms,
          memory: xQ.B,
          staleOr: (ss, Qs, fs, Ts) => Qa({
            site: ss,
            error: Qs
          }, fs, Ts),
          reportReplayFault: (ss, Qs) => {
            (0, AT.reportReplayFault)(ss, Qs, cl)
          },
          reportCameraFault: ss => {
            (0, AT.reportCameraDirectorFault)(ss, cl)
          },
          audio: Nl,
          options: WQ.b,
          onNetEvent: aH,
          sessionInfo: ss => {
            var Qs;
            return (null === (Qs = LF) || void 0 === Qs ? void 0 : Qs.conn) === ss ? LF.info : null
          },
          onEventOverflow: UU,
          replayShaderPack: ss => {
            var Qs;
            null === (Qs = Sl) || void 0 === Qs || Qs.replay(ss)
          },
          hasPackModel: ss => {
            var Qs, fs;
            return null !== (null !== (Qs = null === (fs = SU()) || void 0 === fs ? void 0 : fs.modelUrl(ss)) && void 0 !== Qs ? Qs : null)
          },
          beforeWrite: () => (!HF && Vs.rings.net.cursor > 0 && eH(Vs, !1, "all"), !Vs.isStopped),
          beforeOp: () => (!HF && Vs.netWrittenSinceFrame > 0 && eH(Vs, !1, "budget"), !Vs.isStopped)
        }), (0, gs.F)({
          lockPointer: () => {
            if (!Kw(ns)) return !1;
            try {
              Promise.resolve(ns.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, kQ.d)()
          },
          leaveGame: () => {
            vU()
          },
          canvas: () => ns
        }), zl = (0, gs.v)((() => {
          var ss;
          const Qs = (0, bs.i)();
          null === (ss = (0, bs.s)()) || void 0 === ss || ss.followCursorAim(!0 === (null === Qs || void 0 === Qs ? void 0 : Qs.isSessionLive) ? Qs : null)
        })), nF && Vs.setUiPrefs(nF);
        NF && Vs.setEnvPrefs(NF);
        cF && Vs.setLookPrefs(cF);
        const Es = xD ? qD(xD.preventMovement) : null;
        Es && NU(Es);
        const zs = (0, HT.h)(),
          Ys = (0, HT.e)(Vs, zs);
        il = zs.basis, (0, LT.k)((0, NT.b)(null === Ys ? null : (0, UT.s)(Ys), (0, NT.d)())), ml = Ys;
        const Ws = (0, iQ.e)();
        let Xs = 1 / 0,
          Rs = !0,
          Ps = zs.shedFootprintBytes;
        const os = new lD.b(Ws, (() => ms.Fy()), (ss => {
          Vs.crash(Xf.m, ss)
        }));
        xl = os, ql = os, (0, GT.p)(gH), null !== Ys && os.setCeiling(Math.min((0, lD.l)(Ys), Xs, (0, HT.j)()));
        if (Rs) {
          os.setShed((ss => {
            const Qs = Vs.shedMemory("joinReserve" !== ss && "gcPressure" !== ss);
            return null !== Qs && (null === ml || Qs < ml) && (ml = Qs, (0, LT.k)((0, NT.b)((0, UT.s)(Qs), (0, NT.d)()))), Qs
          }), ((ss, Qs, fs) => {
            1 === Qs ? (0, AT.reportMemoryShed)(ss, fs, cl) : console.warn(`${zK} wasm memory: shed again (${ss}): shed ${Qs}`, fs.wasmMemoryShed)
          }), (() => Vs.addDistanceInUse()));
          const ss = (0, bf.P)(qs);
          os.setFootprint(new gD.d(Ps, {
            storedChunks: () => ms.lDs(),
            gpuBytes: () => {
              var Qs;
              return null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.FDs()) && void 0 !== Qs ? Qs : 0
            },
            jsHeapBytes: gD.k,
            jsHeapFloorBytes: (0, gD.j)((0, kT.d)())
          })), (0, hT.m)("wasm", os, (() => {
            Nl.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          xl === os && (os.refreshStats(), bH(os))
        })), document.addEventListener("visibilitychange", jH), window.addEventListener("pagehide", CH), window.addEventListener("pagehide", MH), window.addEventListener("pagehide", yH), !1;
        const [Ss, sQ] = (0, eT.f)();
        av = (0, NT.e)((ss => {
          const Qs = (0, NT.g)(ss, (0, NT.d)());
          return Vs.setChunkAddDistance(Qs.horizontal, Qs.vertical)
        }), {
          horizontal: Ss,
          vertical: sQ
        }), Vs.setAmbientOcclusion(!0 !== Bf.k.getItem("disableAmbientOcclusion")), Vs.setPoseLod(!0 !== Bf.k.getItem(pQ.db)), Vs.setDebugLog(tf.F.Look, !0), Vs.setDebugLog(tf.F.CameraSet, !0), (0, WD.startLookDebug)("wasm", {
          look: () => Vs.takeDebugLog(tf.F.Look),
          cameraSets: () => Vs.takeDebugLog(tf.F.CameraSet)
        }), (0, YT.o)("remesh") && (Vs.setDebugLog(tf.F.Remesh, !0), QQ = () => Vs.takeDebugLog(tf.F.Remesh), SD = new oD((0, XD.m)(), QQ));
        var QQ;
        const fQ = function(ss, Qs, fs, Ts) {
          const ws = new kw,
            Ds = ss => Bf.k.getItem(ss);
          ws.sync(Ds, Qs), (0, vf.P)();
          const Ks = (0, Fs.m)("customBindingsChanged", (() => {
            ws.sync(Ds, Qs)
          }));
          (0, uT.r)(Qs);
          const ls = new Set,
            vs = (0, gs.v)((() => {
              var ss;
              ls.size > 0 && dw() && !0 === (null === (ss = (0, bs.i)()) || void 0 === ss ? void 0 : ss.localPlayerAlive()) && Fs.k.oU("usedKeyboard")
            })),
            Us = Aw.e.heldSizer((() => (0, yf.n)(ss))),
            Hs = Bw(ss, Qs, {
              prevents: ss => ws.prevents(ss) && !(0, IT.u)(),
              keyPressed: ss => {
                ws.moves(ss) && (ls.add(ss), dw() ? Fs.k.oU("usedKeyboard") : rT.f && (0, OQ.j)(OQ.d.get("gameState")) && !(0, IT.n)() && Fs.k.oU(Os.I))
              },
              keyReleased: ss => {
                ls.delete(ss)
              },
              keysReleased: () => {
                ls.clear()
              },
              resized: () => {
                Zw.e.measure(ss.getBoundingClientRect()), (0, Mw.m)()
              },
              sizeCanvas: Us,
              watchRenderScale: Qs => {
                const fs = (0, yf.q)(ss, Qs),
                  Ts = Aw.e.onRelease(Qs),
                  ws = Ow.d.onRelease(Qs);
                return () => {
                  fs(), Ts(), ws()
                }
              },
              coverHeld: () => Ow.d.isHeld(),
              touchStarting: () => {
                Zw.e.measure(ss.getBoundingClientRect())
              },
              viewShown: fs,
              touchUiShown: () => OQ.d.get("isTouchScreen"),
              ctrlCombosAreGames: dw,
              inspect: (ss, Qs, fs) => {
                ws.checks(Qs, fs) && Ts(ss)
              },
              canLock: () => Kw(ss)
            }),
            as = (0, fT.b)(Qs);
          return () => {
            Ks(), vs(), (0, uT.r)(null), as(), Hs()
          }
        }(ns, ((ss, Qs, fs, Ts, ws) => {
          WH(Vs, (() => {
            Vs.rings.input.writeRecord(ss, Qs, fs, Ts, ws)
          })), !aF && (0, Iw.d)(ss, ws) && (0, Iw.b)((() => {
            Ml !== Vs || pv || Vs.isStopped || !dH() || eH(Vs, !1, "budget", !1)
          }))
        }), (() => rv), (ss => {
          var Qs;
          null === (Qs = El) || void 0 === Qs || Qs.onEvent(ss)
        }));
        if (Vs.isStopped) return fQ(), null;
        tl = fQ;
        const TQ = () => !Vs.isStopped && !Iv;
        if (Vs.isStopped) return null;
        (0, xQ.$)((() => {
          "call" === (0, xQ.t)() && Vs.crash(Xf.t, (0, xQ.q)())
        }));
        const wQ = (0, Xf.N)(Vs.rings.worker, (() => {
          eH(Vs, !1, document.hidden ? "all" : "budget")
        }));
        Jl = function(ss, Qs, fs) {
          return XH().then((ss => {
            let {
              prefetchWorldgenWorker: Qs
            } = ss;
            Qs()
          }), (() => {})), new DK({
            module: (0, xQ.D)(),
            decodeSettings: ss => {
              const Qs = (0, bs.s)();
              if (null === Qs) throw new Error("no game code to decode the world-gen seed with");
              return Qs.decodeMapSettings(ss)
            },
            loadWorker: RH,
            onMapWithoutWorldgen: () => {
              PH((ss => {
                let {
                  stopWorldgenWorkerPrefetch: Qs
                } = ss;
                Qs()
              }))
            },
            onLoadFailed: ss => {
              (0, AT.reportWorldgenLoadFailure)(ss, cl)
            },
            onWorkerLost: (ss, Qs) => {
              !async function(ss, Qs, fs) {
                const Ts = ss === fK || ss.startsWith(TK);
                if (!Ts || Qs) return void fs.KH(Ts);
                const ws = () => {
                  fs.KH(!0)
                };
                let Ds;
                try {
                  Ds = await fs.scriptUrl()
                } catch {
                  return void ws()
                }
                await fs.staleOr({
                  site: Xf.D,
                  error: new Error(`a world-gen worker's load failed (${ss}): ${Ds}`),
                  urls: [Ds]
                }, ws)
              }(ss, Qs, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ss
                  } = await XH();
                  return ss()
                },
                staleOr: (ss, Qs) => Qa(ss, Qs, {
                  stillWanted: fs
                }),
                KH: Qs => {
                  (0, AT.reportWorldgenWorkerLost)(ss, Qs, cl, {
                    build: (0, mw.k)(),
                    ageMs: (0, cT.v)()
                  })
                }
              })
            },
            onStartTimeout: ss => {
              (0, AT.reportWorkerStartTimeout)(Xf.D, ss, cl)
            },
            onGaveUp: ss => {
              (0, AT.reportWorldgenGaveUp)(ss, cl)
            },
            onMemoryStats: ss => {
              var Qs;
              null === (Qs = xl) || void 0 === Qs || Qs.noteWorldgen(ss)
            },
            onMemoryGone: () => {
              var ss;
              null === (ss = xl) || void 0 === ss || ss.worldgenGone()
            },
            write: (fs, Ts, ws, Ds, Ks) => {
              WH(ss, (() => {
                ss.rings.worker.writeWorkerRecord(fs, Ts, ws, 0, Ds, Ks) || ss.crash(Xf.D, `a world-gen record of kind ${Ts} did not fit the worker-in ring`)
              })), Qs()
            }
          })
        }(Vs, wQ, TQ), pl = function(ss, Qs) {
          return new DD({
            module: (0, xQ.D)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ss
              }, Qs] = await Promise.all([fs.e(50).then((() => fs(55470))), Promise.resolve().then((() => fs(101))).then((ss => {
                let {
                  isMobile: Qs
                } = ss;
                return Qs()
              }), (() => !1))]);
              return {
                create: ss,
                count: (0, ff.f)(Qs),
                maxKeptLightStates: Qs || (0, Qf.k)() ? 1 : void 0
              }
            },
            write: (fs, Ts, ws, Ds, Ks, ls) => {
              (0, Mw.k)(), WH(ss, (() => {
                ss.rings.worker.writeWorkerRecord(fs, Ts, ws, Ds, Ks, ls) || ss.crash(Xf.p, `a meshing record of kind ${Ts} did not fit the worker-in ring`)
              })), Qs()
            },
            onWorkerLost: ss => {
              (0, AT.reportWorkerLost)(Xf.p, ss, cl)
            },
            onLightFault: (ss, Qs) => {
              (0, AT.reportLightFault)(ss, Qs, cl)
            },
            onStartTimeout: ss => {
              (0, AT.reportWorkerStartTimeout)(Xf.p, ss, cl)
            },
            onMemoryStats: (ss, Qs) => {
              var fs;
              null === (fs = xl) || void 0 === fs || fs.noteMeshWorker(ss, Qs)
            },
            onMemoryGone: ss => {
              var Qs;
              null === (Qs = xl) || void 0 === Qs || Qs.meshWorkerGone(ss)
            },
            fail: (Qs, fs) => {
              const Ts = () => {
                ss.crash(Xf.p, void 0 === fs ? Qs : new Error(Qs, {
                  cause: fs
                }))
              };
              void 0 !== fs ? Qa({
                site: Xf.p,
                error: fs
              }, Ts) : Ts()
            }
          })
        }(Vs, wQ), aU();
        const DQ = (0, cD.p)(oQ.clientSideServerUrls.staticUrl, {
            onTableFailed: ss => {
              Qa({
                site: AT.MODEL_FEED_SITE,
                error: ss
              }, (() => {}), {
                stillWanted: TQ
              })
            },
            packUrl: ss => {
              var Qs, fs;
              return null !== (Qs = null === (fs = SU()) || void 0 === fs ? void 0 : fs.modelUrl(ss)) && void 0 !== Qs ? Qs : null
            }
          }),
          KQ = function(ss, Qs, fs) {
            const Ts = fs => {
              var Ts, ws;
              return null !== (Ts = null === (ws = Qs()) || void 0 === ws ? void 0 : ws.drawnUrl(fs)) && void 0 !== Ts ? Ts : ss.url(fs)
            };
            return (0, nD.h)((0, vD.g)(Ts), fs)
          }(DQ, (() => Yl), SU),
          lQ = new vD.c(KQ, (ss => {
            console.warn(`${zK} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
          }));
        Rl = lQ, Pl = new MD(Vs, KQ, ((ss, Qs) => {
          void 0 === Qs ? console.warn(`${zK} ${ss}`) : QH(ss, Qs)
        }));
        const FQ = new eD.h(DQ, function(ss, Qs) {
          let Ts = !1,
            ws = null,
            Ds = null;
          const Ks = {
              onUnavailable: (fs, Ts) => {
                Ds ??= Qa({
                  site: AT.MODEL_POOL_SITE,
                  error: fs,
                  urls: Ts
                }, (() => {
                  (0, AT.reportModelPoolFailure)(fs, ss)
                }), {
                  stillWanted: Qs
                })
              },
              onWorkerLost: Qs => {
                (0, AT.reportWorkerLost)(AT.MODEL_POOL_SITE, Qs, ss)
              },
              onModuleRetry: (Qs, fs) => {
                (0, AT.reportModelsModuleRetry)(Qs, fs, ss)
              }
            },
            ls = fs.e(52).then((() => fs(55472))).then((ss => {
              let {
                pageModelPool: Qs
              } = ss;
              if (Ts) return null;
              const fs = Qs(Ks);
              return ws = fs.unlisten, gl = fs.pool, aU(), fs.pool
            }), (ss => (Ts || Ks.onUnavailable(ss, void 0), null)));
          return bl = () => {
            var ss;
            Ts = !0, null === (ss = ws) || void 0 === ss || ss(), gl = null
          }, (ss, Qs) => ls.then((fs => {
            var Ts;
            return null !== (Ts = null === fs || void 0 === fs ? void 0 : fs.build(ss, Qs)) && void 0 !== Ts ? Ts : (0, GD.l)(ss, "the model workers did not load")
          })).then((ss => null !== Ds && (0, GD.f)(ss) ? Ds.then((() => ss)) : ss))
        }(is, TQ), (ss => {
          ss.startup ? (IH(), Qa({
            site: AT.MODEL_FEED_SITE,
            error: ss.error,
            urls: "" === ss.url ? void 0 : [ss.url]
          }, (() => {
            (0, AT.reportModelFailure)(ss, is)
          }))) : (0, AT.reportModelFailure)(ss, is)
        }), {
          onWritten: (ss, Qs) => {
            lQ.glbWritten(ss, Qs)
          },
          onTaken: (ss, Qs) => {
            lQ.glbTaken(ss, Qs)
          },
          onPackFileFailed: (ss, Qs) => {
            console.warn(`${zK} the texture pack's model file ${ss} failed: the shipped one loads`, Qs)
          }
        });
        Yl = FQ;
        const vQ = new BD.c(Vs);
        nl = vQ, vQ.swap((ss => {
          const Qs = () => {
            (0, AT.reportTerrainTextureFailure)(ss, is)
          };
          if (Bv) return void Qs();
          const fs = () => !Bv,
            Ts = null === ss.url ? void 0 : [ss.url];
          Qa({
            site: Xf.C,
            error: ss.error,
            urls: Ts
          }, Qs, {
            stillWanted: fs
          })
        })).then((ss => {
          null !== ss && (ss || Vs.isStopped || console.warn(`${zK} the core refused the terrain textures: terrain draws untextured`), TF(Vs))
        }));
        const UQ = new Lf(Vs, ((ss, Qs) => {
          console.warn(`${zK} ${ss}`, ...void 0 === Qs ? [] : [Qs])
        }));
        UQ.feed(), null !== As && function(ss, Qs, Ts, ws, Ds, Ks) {
          let ls = null,
            vs = null,
            Us = !1;
          const Hs = {
            textures: null,
            stop: () => {
              var ss, Qs;
              Us = !0, null === (ss = vs) || void 0 === ss || ss(), null === (Qs = ls) || void 0 === Qs || Qs(), ND.e.setSettled(null), null !== Gl && gv.clear(Gl)
            }
          };
          el = Hs, vs = fH().follow((vs => {
            null !== vs && Promise.all([fs.e(236), fs.e(55)]).then((() => fs(55428))).then((fs => {
              let {
                PackTextures: as
              } = fs;
              if (Us || ss.isStopped) return;
              const Bs = new as({
                feed: vs,
                terrain: Qs,
                backend: Ts,
                stopped: () => ss.isStopped,
                landed: () => {
                  TF(ss)
                },
                packSwapped: () => {
                  (0, nD.g)(ws), Ks.feed((() => async function(ss) {
                    const Qs = null === ss ? null : await ss.averageColours;
                    return null === Qs ? df() : Zf(Qs)
                  }(Bs.assets))), (0, yD.l)(Bs.files()), Ds.refresh().then((ss => {
                    null !== ss && console.info(`${zK} texture pack models: ${ss.resent} of ${ss.delivered} files written again, ${ss.refetched} refetched`)
                  }))
                },
                settled: (ss, Qs, fs) => {
                  var Ts;
                  (ND.e.setSettled({
                    state: ss,
                    files: Qs
                  }), function(ss, Qs, fs) {
                    const Ts = null === ss.gameSource && (0, MT.g)(ss.pack);
                    if (null === Qs) return;
                    const ws = (0, OT.f)(Qs.error),
                      Ds = Ts ? "settings" : Qs.source;
                    Fs.k.oU(OT.c, {
                      failure: ws,
                      source: Ds,
                      pack: yT(ss)
                    }), (0, AT.reportTexturePackKeptOut)(Ds, ws, Qs.error, fs)
                  }(ss, fs, cl), null === fs) && function(ss) {
                    const Qs = Gl;
                    null !== Qs && gv.apply(Qs, ss).then((Qs => {
                      Qs && ss && console.info(`${zK} the texture pack's animations are in (${Object.keys(ss).length} files)`)
                    }))
                  }(null === (Ts = ss.pack) || void 0 === Ts ? void 0 : Ts.animations)
                },
                settling: () => {
                  ND.e.setSettled(null)
                },
                warn: QH,
                maxTextureSize: () => Promise.resolve((0, bf.lb)(document.createElement("canvas")))
              });
              Hs.textures = Bs, ls = Bs.start()
            }), (ss => {
              console.warn(`${zK} the texture pack's terrain didn't load: the built atlas stays`, ss)
            }))
          }))
        }(Vs, vQ, As, lQ, FQ, UQ);
        const HQ = () => {
            Vs.setTextureLayers("")
          },
          AQ = ss => {
            (PQ ??= fs.e(67).then((() => fs(55477))).then((ss => {
              let {
                TEXTURE_NAMES: Qs
              } = ss;
              return Qs
            }), (ss => {
              throw PQ = null, ss
            })), PQ).then((ss => {
              Vs.setTextureLayers(ss) || Vs.isStopped || (console.warn(`${zK} the core refused the texture names: textured Boxes draw textureNotFound`), HQ())
            }), (Qs => {
              if (Vs.isStopped) return;
              const [fs, ...Ts] = ss;
              void 0 === fs ? Qa({
                site: AT.TEXTURE_NAMES_SITE,
                error: Qs
              }, (() => {
                console.warn(`${zK} the texture names didn't load, so textured Boxes draw textureNotFound`, Qs), HQ()
              }), {
                stillWanted: TQ
              }) : setTimeout((() => {
                AQ(Ts)
              }), fs)
            }))
          };
        if (AQ(Kl), null !== As && !await async function(ss, Qs, fs, Ts, Ds, Ks) {
            var ls;
            const Fs = (0, bf.P)(fs);
            if (null === Fs) return ss.crash(gK, new Error(`this ${Ts} build has no openRenderer`)), !1;
            let vs;
            SF = Fs;
            try {
              var Us, Hs, as, Bs;
              const ws = null !== (Us = null === (Hs = Ol) || void 0 === Hs ? void 0 : Hs.pagePreviews()) && void 0 !== Us ? Us : null,
                ls = null !== (as = null === (Bs = Ol) || void 0 === Bs ? void 0 : Bs.previewModule(fs)) && void 0 !== as ? as : null;
              if (null === ws || null === ls) {
                null === ws || void 0 === ws || ws.endSession(!1), vs = (0, yf.f)().sampleCount, await (0, bf.g)(Qs, Fs, Ks, PU, vs, await Ds);
                const ss = (0, bf.k)(fs);
                null === ss && console.warn(`${zK} this ${Ts} build has no image registry: sky and model images won't show`), (0, aD.i)(ss)
              } else {
                (0, dD.c)() && await (0, BQ.j)();
                const fs = (0, dD.K)();
                if (null !== fs) {
                  const Qs = (0, Wf.h)(Fs),
                    Ts = `${fs.why}${void 0===Qs?"":` (${Qs.message})`}`;
                  return ss.crash(AT.RENDER_RELOAD_SITE, fs.webgpu ? new Error(Ts) : new AT.GraphicsLostError(Ts)), !1
                }
                vs = await ws.bindSession(ls, Qs, (async ss => (0, bf.t)(Fs, gK, Ks, ss, PU, await Ds)))
              }
            } catch (ws) {
              return ss.crash(gK, ws), !1
            }(function(ss, Qs) {
              const fs = ss,
                {
                  requestCapture: Ts,
                  takeCapture: ws
                } = fs;
              if ("function" !== typeof Ts || "function" !== typeof ws) return;
              const Ds = {
                request() {
                  Ts.call(fs, Qs)
                },
                take() {
                  var ss;
                  return null !== (ss = ws.call(fs)) && void 0 !== ss ? ss : null
                }
              };
              window[ED] = Ds
            })(Qs, vs), Kv = vs, PF = !0;
            const Os = performance.now();
            return oF.boundAtMs = null !== (ls = (0, dD.O)()) && void 0 !== ls ? ls : Os, oF.indirectHangs = (0, dD.C)(), oF.restoresSkipped = (0, dD.R)(), console.info(`${zK} ${Ts} renderer bound at ${Math.round(Os)} ms`), !ss.isStopped
          }(Vs, ms, qs, As, ys, Ns)) return null;
        null !== As && null !== Gs && (vv = new fw(Gs, Ns !== ns, {
          runMid: ss => pv || aF ? tf.Pb.Refused : Vs.renderMid(ss),
          midRefusal: ss => pv || aF ? KF : Vs.midRefusal(ss),
          inGame: () => rv && LH() && UH()
        }));
        if (null !== As) {
          var MQ, yQ, eQ;
          (0, VQ.G)(As);
          const ss = () => !Vs.isStopped && LH();
          fs.e(223).then((() => fs(35590))).then((Qs => {
            let {
              devTools: fs
            } = Qs;
            Vs.isStopped || fs.setHost(function(ss) {
              return {
                tools: LD,
                async downloadScene(Qs, fs) {
                  let {
                    width: Ts,
                    height: ws,
                    colouring: Ds
                  } = fs;
                  "screenshot" === Qs && null === Ds ? await (0, kD.f)(ss, Ts, ws) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (Qs, fs, Ts) => (0, kD.c)(ss, Qs, fs, Ts),
                snapshotNextFrame: () => (0, kD.j)(ss)
              }
            }(function(ss, Qs, fs) {
              return {
                canvas: Qs,
                maxTextureSize: hD,
                nH: fs,
                resize: (ss, Qs, fs) => {
                  (0, uT.x)(tf.sb.Resize, 0, ss / fs, Qs / fs, (0, uT.m)(fs))
                },
                restoreSize: () => {
                  const Qs = (0, yf.n)(ss);
                  null !== Qs && (0, uT.x)(tf.sb.Resize, 0, Qs.cssWidth, Qs.cssHeight, (0, uT.m)(Qs.renderScale))
                },
                onFrameDrawn: ss => (ZD.add(ss), () => {
                  ZD.delete(ss)
                })
              }
            }(ns, Ns, ss)))
          }), (ss => {
            console.warn(`${zK} the developer tools didn't load: no captures this session`, ss)
          }));
          const Qs = "webgpu" === As && null !== (MQ = null === Bs || void 0 === Bs || null === (yQ = Bs.adapter) || void 0 === yQ ? void 0 : yQ.vendor) && void 0 !== MQ ? MQ : null;
          lv = {
            backend: As,
            canvas: Ns,
            element: ns,
            fallbackReason: null !== (eQ = null === Bs || void 0 === Bs ? void 0 : Bs.reason) && void 0 !== eQ ? eQ : null,
            adapterVendor: Qs
          }, FH();
          try {
            (0, Mw.v)(As, Ns, Qs)
          } catch (ws) {
            (0, Mw.z)(), console.error(`${zK} the quality steps didn't start`, ws)
          }
        }
        const {
          storagePullBreaks: nQ,
          splitPassBreaks: NQ
        } = await ys;
        NQ && console.warn(`${zK} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const cQ = (0, aQ.h)(Bs, (0, Kf.m)(), (0, Ff.f)());
        if ((0, YT.o)("webgpuloss")) {
          var GQ, jQ;
          const ss = {
            backend: As,
            reason: null !== (GQ = null === Bs || void 0 === Bs ? void 0 : Bs.reason) && void 0 !== GQ ? GQ : null,
            source: null !== (jQ = null === Bs || void 0 === Bs ? void 0 : Bs.source) && void 0 !== jQ ? jQ : null,
            storagePullBreaks: nQ,
            noWebGpu: cQ.messageKey
          };
          (0, bD.c)((Qs => {
            Qs.noteWasmPick(ss)
          }))
        }
        const CQ = "webgpu" === As;
        if (Sl = (0, aQ.k)(CQ ? Vs : null, CQ && null !== (ls = null === (vs = Ol) || void 0 === vs ? void 0 : vs.pagePreviews().UO) && void 0 !== ls ? ls : null, cQ, QH), pv) return null;
        if (os.reserveAtJoin((0, lD.j)(null !== Ys && void 0 !== Ys ? Ys : UT.j)), Vs.isStopped) return null;
        const ZQ = ss => {
          var Qs, fs;
          if (FF = performance.now(), null === (Qs = vv) || void 0 === Qs || Qs.animationFrame(ss), vF = !1, null !== Fv) try {
            Fv.animationFrame(ss)
          } catch (ws) {
            HH(ws)
          }
          if (function(ss, Qs) {
              return Qs && !pv && !aF && dH() && LH() && ss.framePaces(performance.now())
            }(Vs, rv)) {
            var Ts;
            if (Nv.animationFrame(FF, "paced", rv), Vs.writePendingInput(), (0, gs.f)(ss, nH), vH(!1, ss), null !== Fv) try {
              Fv.framePaced()
            } catch (ws) {
              HH(ws)
            }
            return null === (Ts = vv) || void 0 === Ts || Ts.afterAnimationFrame(ss, "paced", FF), void requestAnimationFrame(ZQ)
          }
          eH(Vs, rv, "budget") && (Nv.animationFrame(FF, Vs.lastFrameKind, rv), (0, Uf.f)(Vs.lastFrameKind) && LH() && (0, gs.f)(ss, nH), vH(rv && kv, ss), hv.frame(Vs.lastFrameKind, rv && LH(), ss), dv.frame(Vs.lastFrameKind, rv && LH()), (0, Uf.b)(Vs.lastFrameKind) && Kf.N.drew(), mH(Vs), os.afterFrame(), null === (fs = vv) || void 0 === fs || fs.afterAnimationFrame(ss, Vs.lastFrameKind, FF), requestAnimationFrame(ZQ))
        };
        requestAnimationFrame(ZQ), Vs.warmBeforeJoin(bw(null), Xf.i.Home);
        return function(ss) {
          if (ss.has("inputLog") && (0, hw.i)((ss => {
              let {
                action: Qs,
                down: fs,
                press: Ts
              } = ss;
              console.info(`${Lw} input ${Qs} ${fs?"down":"up"} press ${Ts} at ${performance.now().toFixed(1)}`)
            })), ss.has("inputDump")) {
            const ss = [];
            tw = ss, Object.assign(window, {
              bloxdInputDump: () => ss.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), Vl = function(ss) {
          let Qs = null;
          const fs = () => {
              null !== Qs && (clearInterval(Qs), Qs = null)
            },
            Ts = () => {
              document.hidden ? Qs ??= setInterval((() => {
                SH(ss) || fs()
              }), Dl) : fs()
            };
          return document.addEventListener("visibilitychange", Ts), Ts(), () => {
            fs(), document.removeEventListener("visibilitychange", Ts)
          }
        }(Vs), Vs
      }(Qs).then((ss => {
        var Qs;
        (Ts(cl), hl(null !== ss), null !== ss && (Gs = performance.now()), Cl(ss), null === ss) ? null === (Qs = Ol) || void 0 === Qs || Qs.pagePreviews().endSession(null === (0, xQ.t)()): fF("booted")
      }), (ss => {
        Ts(cl), hl(!1), Cl(null), pH({
          site: bK,
          error: ss,
          header: null
        }, cl)
      }))
    }

    function Yv() {
      const ss = Gl;
      null !== ss && qv().then((Qs => {
        let {
          pageBuiltInAnimationPack: fs
        } = Qs;
        fs().provide(ss)
      }), (ss => {
        console.warn(`${zK} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ss)
      }))
    }
    const gv = new class {
      constructor(ss) {
        this.deps = ss, this.latest = 0, this.Vl = null
      }
      apply(ss, Qs) {
        return this.load(ss, Qs, 0)
      }
      async load(ss, Qs, fs) {
        var Ts;
        const ws = ++this.latest,
          Ds = this.deps.compiler;
        if (void 0 === Qs || null === Qs || "object" !== typeof Qs || 0 === Object.keys(Qs).length || null === Ds) return this.drop(ss), !1;
        if ((null === (Ts = this.Vl) || void 0 === Ts ? void 0 : Ts.module) === ss && (0, Vf.me)(this.Vl.files, Qs)) return !1;
        try {
          const [fs, Ts] = await Promise.all([Ds(), this.deps.builtIns()]);
          if (ws !== this.latest) return !1;
          const Ks = await fs(Qs, gf, {
            builtIns: Ts
          });
          if (ws !== this.latest) return !1;
          const ls = this.call(ss, Ks);
          if (void 0 === ls) throw new Yf("the compiled animations didn't read against the built-in pack");
          return this.Vl = {
              module: ss,
              files: Qs
            },
            function(ss) {
              for (let Qs = 0; Qs + 2 < ss.length; Qs += 3) {
                ("error" === ss[Qs] ? console.error : console.warn)(`Animation for the texture pack: ${ss[Qs+1]}: ${ss[Qs+2]}`)
              }
            }(ls), !0
        } catch (ls) {
          var Ks;
          if (ws !== this.latest) return !1;
          this.drop(ss), 0 === fs && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", ls);
          const Ts = (null !== (Ks = this.deps.retryAfterMs) && void 0 !== Ks ? Ks : zf)[fs];
          return void 0 === Ts || ls instanceof Yf || (0, Ef.j)(ss) || setTimeout((() => {
            ws === this.latest && this.load(ss, Qs, fs + 1)
          }), Ts), !1
        }
      }
      call(ss, Qs) {
        try {
          return ss.TDs(Qs)
        } catch (fs) {
          throw (0, Ef.l)(ss, fs), fs
        }
      }
      clear(ss) {
        this.latest++, this.drop(ss)
      }
      drop(ss) {
        const Qs = this.Vl;
        if (this.Vl = null, (null === Qs || void 0 === Qs ? void 0 : Qs.module) === ss && !(0, Ef.j)(ss)) try {
          this.call(ss, null)
        } catch {}
      }
    }({
      compiler: pf.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ss
        } = await qv();
        return ss().whenSet()
      },
      warn: QH
    });
    async function bv(ss, Qs) {
      let Ts = !1;
      await Wv({
        matchmake: async () => {
          const {
            guestJoinTarget: ws,
            guestJoinWithPack: Ds
          } = await fs.e(128).then((() => fs(55412)));
          return Ts ? ws(ss, Qs, wH()) : (Ts = !0, Ds(ss, Qs, (Qs => DH(ss, Qs)), wH))
        },
        onFailure: ss => {
          (0, AT.showJoinFailure)(ss, cl)
        },
        rejoin: AU,
        invalidateTrafficCode: MU
      })
    }
    async function Wv(ss) {
      let {
        matchmake: Qs,
        onFailure: fs,
        rejoin: ws,
        invalidateTrafficCode: Ds,
        pageReady: Ks,
        signal: ls
      } = ss;
      const Fs = () => !0 === (null === ls || void 0 === ls ? void 0 : ls.aborted);
      let vs;
      const Us = ND.e.rejoinHold();
      kF = null, (0, CT.h)();
      const Hs = (0, cT.V)("wasm", YH);
      let as = !1,
        Bs = performance.now();
      try {
        if (!await Zl) return {
          kind: "stopped"
        };
        if (Fs()) return {
          kind: "wQ"
        };
        mv().catch((() => {}));
        let ss = await Qs();
        var As, Ms;
        if (Bs = performance.now(), !Fs()) zH(null !== (As = null === (Ms = ss.target.session) || void 0 === Ms ? void 0 : Ms.gameNameWithVariation) && void 0 !== As ? As : null);
        const fs = () => performance.now() - ss.matchedAt <= ss.freshMs,
          Ts = Rv(ss.target).catch((() => {}));
        fs() && !Fs() && (vs = new fD(ss.target, {
          signal: ls
        }));
        const Ds = performance.now();
        let Us = () => {};
        Fs() || (Us = function(ss, Qs) {
          Is(), ss || Zs || null !== hs && "ok" !== hs || (Zs = !0, (0, Os.G)("wasm_boot_wait", performance.now(), `${ks}:${Qs()}:${(0,ys.n)()}`)), Ls++;
          let fs = !1;
          return () => {
            fs || (fs = !0, Ls--)
          }
        }(jl, qQ.j), null === ls || void 0 === ls || ls.addEventListener("abort", Us, {
          once: !0
        }));
        const Hs = await kl;
        if (Us(), null === ls || void 0 === ls || ls.removeEventListener("abort", Us), null === Hs) return {
          kind: "stopped"
        };
        var ds;
        if (function(ss) {
            var Qs, fs;
            if (es.c.markGameEngineConstructed(), Cs) return;
            Cs = !0;
            const Ts = Math.max(ss, null !== (Qs = Ns) && void 0 !== Qs ? Qs : ss);
            (0, ns.k)("ready", Math.max(0, (null !== (fs = cs) && void 0 !== fs ? fs : Ts) - Ts) / 1e3)
          }(Ds), Fs() || (null !== cs && null !== Gs ? (0, Os.G)("wasm_core_ready", Gs) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ss.target.session && Il(ss.target.session.gameNameWithVariation)), await Ts, !fs() && !Fs()) null === (ds = vs) || void 0 === ds || ds.rematched(), ss = await Qs(), Bs = performance.now();
        if (Fs()) return {
          kind: "wQ"
        };
        const ts = await async function(ss) {
          var Qs, fs, Ts;
          let {
            signal: ws,
            rejoin: Ds = null,
            early: Ks,
            pageReady: ls
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== ws && void 0 !== ws && ws.aborted) throw new DOMException("the join was left", "AbortError");
          const Fs = (vs = iF, Us = performance.now(), null !== vs && Us - vs < xw);
          var vs, Us;
          iF = null;
          const Hs = new AbortController,
            as = null !== (Qs = null === (fs = ss.session) || void 0 === fs ? void 0 : fs.gameNameWithVariation) && void 0 !== Qs ? Qs : null;
          zH(as), sU({
            controller: Hs,
            game: as
          }), VF = null, null === (Ts = YF) || void 0 === Ts || Ts.abort(), YF = null, bF = !1, WF = null, XF.clear();
          const Bs = () => {
            (0, SQ.g)(Hs, (0, SQ.d)(ws))
          };
          null === ws || void 0 === ws || ws.addEventListener("abort", Bs, {
            once: !0
          });
          try {
            var As, Ms, ys, es, ns;
            const Qs = await kl;
            if (null === Qs || Qs.isStopped || pv) throw new Error("no core is running to join a game with");
            if (Qs.warmBeforeJoin(bw(null !== (As = null === (Ms = ss.session) || void 0 === Ms ? void 0 : Ms.gameNameWithVariation) && void 0 !== As ? As : null), Xf.i.Play), ss.session && null !== Sl) {
              const Qs = await ov(Sl.join(ss.session.gameNameWithVariation), Hs.signal);
              if ((0, YT.o)("webgpuloss")) {
                const fs = ss.session.gameNameWithVariation,
                  Ts = Sl.couldntRunInJoinedGame();
                (0, bD.c)((ss => ss.noteWasmJoin(fs, Qs, Ts)))
              }
              if (null !== Qs) throw new aQ.d(Qs)
            }
            const [, , , {
              joinRoom: fs
            }] = await ov(Promise.all([(0, bs.l)(Qs), Rv(ss), null === ls || void 0 === ls ? void 0 : ls(), mv()]), Hs.signal), Ts = ss.session, ws = Ts ? {
              ...nU,
              attachSocket: Qs => {
                const fs = hU(Qs, ss.endpoint);
                var ws;
                null !== fs && (LF = {
                  conn: fs,
                  info: Ts
                }, null === (ws = dF) || void 0 === ws || ws(Ts.playerDbId));
                return fs
              }
            } : nU, vs = await fs(ws, ss, {
              signal: Hs.signal,
              early: Ks
            }).catch((ss => {
              throw function(ss) {
                if (!(ss instanceof TQ.d)) return ss;
                if ("roomError" === ss.stage && null !== WF) return Xv(new TQ.d(ss.message, ss.stage, ss.code, WF), ss);
                const Qs = "closed" === ss.stage && null !== EF ? XF.get(EF.conn) : void 0;
                return void 0 === Qs ? ss : Xv(new TQ.d(ss.message, ss.stage, Qs.code, null, ss.socketOpened), ss)
              }(ss)
            }));
            if (CF !== Hs) throw vs.leave(), new DOMException("the join was left", "AbortError");
            KU(vs), null === (ys = pl) || void 0 === ys || ys.newGame();
            const Us = function(ss, Qs) {
              var fs, Ts;
              const {
                session: ws
              } = ss, Ds = void 0 === ws ? ss.joinOptions.lobbyName : ws.lobbyName;
              return {
                endpoint: ss.endpoint,
                game: null !== (fs = null === ws || void 0 === ws ? void 0 : ws.gameNameWithVariation) && void 0 !== fs ? fs : ss.roomName,
                lobby: String(null !== Ds && void 0 !== Ds ? Ds : null),
                sessionId: Qs,
                postCookies: null !== (Ts = ss.postCookies) && void 0 !== Ts ? Ts : null
              }
            }(ss, vs.seat.sessionId);
            jF.set(vs, Us), Sw(Us);
            const as = performance.now(),
              Bs = {
                conn: vs.conn,
                rejoin: Ds,
                game: null !== (es = null === (ns = ss.session) || void 0 === ns ? void 0 : ns.gameNameWithVariation) && void 0 !== es ? es : "",
                joinedAt: as,
                rejoinedAt: Fs ? as : null,
                overflow: null
              };
            tF = Bs,
              function(ss, Qs) {
                IU();
                const fs = {
                  endpoint: Qs,
                  roomId: ss.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new lT({
                    reconnect: (ss, Qs, Ts) => async function(ss, Qs, fs, Ts) {
                      const {
                        roomId: ws,
                        roomToken: Ds
                      } = xU(ss, Qs), Ks = Ml;
                      if (null === Ks || Ks.isStopped || pv) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: ls
                      } = await ov(mv(), fs), Fs = {
                        ...nU,
                        attachSocket: Qs => JF !== ss || 0 === ss.heldConn ? (Qs.close(), null) : hU(Qs, ss.endpoint, !0)
                      };
                      return ls(Fs, ss.endpoint, ws, Ds, {
                        signal: fs,
                        onAttached: Ts
                      })
                    }(fs, ss, Qs, Ts),
                    releaseSeat: ss => {
                      !async function(ss, Qs) {
                        const {
                          roomId: fs,
                          roomToken: Ts
                        } = xU(ss, Qs);
                        try {
                          const {
                            leaveHeldSeat: Qs
                          } = await mv();
                          await Qs(ss.endpoint, fs, Ts)
                        } catch (ws) {
                          console.warn(`${zK} the held seat of a game left while it reconnected couldn't be released`, ws)
                        }
                      }(fs, ss)
                    },
                    isLive: () => JF === fs && null !== tF && !pv,
                    xI: ss => {
                      mF = ss, uU()
                    },
                    onReconnected: ss => {
                      ! function(ss) {
                        const Qs = GF;
                        if (null !== Qs && Qs !== ss) {
                          const fs = jF.get(Qs);
                          void 0 !== fs && jF.set(ss, fs), Gv === Qs && (Gv = ss), Qs.detach()
                        }
                        KU(ss)
                      }(ss)
                    },
                    onGaveUp: (ss, Qs) => {
                      ! function(ss, Qs, fs) {
                        var Ts, ws;
                        console.warn(`${zK} gave up reconnecting (${fs.reason}, ${fs.attempts} attempts)`, fs.lastError), (0, AT.reportReconnectGaveUp)(fs, cl);
                        const Ds = null !== (Ts = null === (ws = tF) || void 0 === ws ? void 0 : ws.rejoin) && void 0 !== Ts ? Ts : null;
                        pU(ss, "gaveUp"), FU();
                        const Ks = {
                          code: ss.dropCode,
                          name: null,
                          reason: Ql,
                          canReconnect: !Qs,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        eU(Ks, Qs ? null : Ds, !1, {
                          reasonKey: fl,
                          canPlayAgain: Qs
                        })
                      }(fs, ss, Qs)
                    }
                  })
                };
                JF = fs, null !== rF && rF.conn === ss.conn && fs.resume.onInitialInfo(rF)
              }(vs, ss.endpoint), performance.mark(mD.i), (0, Os.G)("wasm_joined", as), Qs.warmBeforeJoin(new Uint32Array, Xf.i.Joined), setTimeout((() => {
                GF === vs && (0, Os.t)()
              }), 0), Yv(), console.info(`${zK} joined ${ss.roomName} as ${vs.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Ns = VF;
            VF = null, null !== Ns && HU(Bs, Ns.mask, Ns.frames);
            const cs = XF.get(vs.conn);
            return XF.clear(), void 0 !== cs && (KU(null), yU(vs.conn, cs.code, cs.reason)), vs
          } finally {
            var Ns;
            null === ws || void 0 === ws || ws.removeEventListener("abort", Bs), CF === Hs && DU(GF, null), (null === (Ns = EF) || void 0 === Ns ? void 0 : Ns.join) === Hs && (EF = null)
          }
        }(ss.target, {
          signal: ls,
          rejoin: ws(ss.target),
          early: vs,
          pageReady: Ks
        });
        return as = !0, {
          kind: "joined",
          game: ts
        }
      } catch (rs) {
        if (rs instanceof DOMException && "AbortError" === rs.name || Fs()) return {
          kind: "wQ"
        };
        if (pv) return {
          kind: "stopped"
        };
        if (bF && (bF = !1, await Ds().catch((ss => {
            console.warn(`${zK} the cached traffic code could not be dropped`, ss)
          }))), null === await kl) return {
          kind: "stopped"
        };
        if (rs instanceof aQ.d) return fs(rs, performance.now() - Bs), {
          kind: "failed",
          error: rs,
          reloading: !1
        };
        const ss = rs instanceof TQ.d && rs.code === Ts.e.wasmClientNotAllowed.code,
          Qs = rs instanceof TQ.d && rs.code === Ts.e.outdatedVersion.code,
          ws = () => null === GF,
          Ks = await Qa({
            site: AT.JOIN_SITE,
            error: rs,
            outdated: Qs
          }, (() => {
            ss && (0, YQ.D)(), fs(rs, performance.now() - Bs)
          }), {
            stillWanted: ws
          });
        return {
          kind: "failed",
          error: rs,
          reloading: Ks
        }
      } finally {
        var ts;
        as || Hs.end(), ND.e.releaseHold(Us);
        const ss = null === (ts = vs) || void 0 === ts ? void 0 : ts.release();
        ss && (0, AT.reportUnusedSeat)(ss, cl)
      }
    }

    function Xv(ss, Qs) {
      return ss.stack = Qs.stack, ss
    }

    function Rv(ss) {
      return ss.session ? ul.forJoin(ss.session.gameNameWithVariation) : Promise.resolve()
    }

    function Pv(ss, Qs) {
      ul.ahead(ss, Qs)
    }

    function ov(ss, Qs) {
      return (0, SQ.p)(Qs), new Promise(((fs, Ts) => {
        const ws = () => {
          Ts((0, SQ.d)(Qs))
        };
        Qs.addEventListener("abort", ws, {
          once: !0
        }), ss.then((ss => {
          Qs.removeEventListener("abort", ws), fs(ss)
        }), (ss => {
          Qs.removeEventListener("abort", ws), Ts(ss)
        }))
      }))
    }

    function Sv() {
      sU(null)
    }

    function sU(ss) {
      var Qs, fs, Ts;
      (GH(null === ss ? "left" : "replaced"), function() {
        const ss = JF;
        null !== ss && pU(ss, "left")
      }(), null === dl || dl.left) || (dl.left = !0, null === (Ts = (0, bs.i)()) || void 0 === Ts || Ts.socketLeft(), (0, as.m)({
        websocketUrl: null
      }));
      CF && (0, SQ.g)(CF, new DOMException("the join was left", "AbortError")), FU(null !== ss), null === (Qs = Sl) || void 0 === Qs || Qs.leave();
      const ws = GF;
      null !== ss && ND.e.setGame(ss.game), DU(null, null !== (fs = null === ss || void 0 === ss ? void 0 : ss.controller) && void 0 !== fs ? fs : null), null === ws || void 0 === ws || ws.leave(), null === ss && (TU = !0, wU()), lU(0), (0, XQ.f)()
    }

    function QU() {
      return null !== Ml && 0 !== (Ml.headerWord(Jf.N.LoadSteps) & Jf._.PlayerBound) && dH() && !hv.isShown()
    }

    function fU() {
      return performance.now() - zF >= sT.f
    }
    let TU = !1;

    function wU() {
      const ss = Ml;
      !TU || aF || rv || (TU = !1, pv || null === ss || ss.isStopped || ss.releaseLeftGame())
    }

    function DU(ss, Qs) {
      null !== Qs && Qs !== CF && (Zv = document.hidden), null === ss ? Lv.end() : null === GF && Lv.join(QU), GF = ss, CF = Qs, jv.joined(ss), null === GF && null === CF || (TU = !1), null === GF && null === CF && ND.e.setGame(void 0)
    }

    function KU(ss) {
      DU(ss, CF)
    }

    function lU(ss) {
      const Qs = Ml;
      return null !== Fl && !pv && null !== Qs && !Qs.isStopped && (!!Fl(TQ.h, 0, (0, TQ.u)(ss)) && (AF = !0, 0 === ss || aF || eH(Qs, !1, "all"), !0))
    }

    function FU() {
      var ss, Qs;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, cT.e)();
      const fs = null !== (ss = null === (Qs = tF) || void 0 === Qs ? void 0 : Qs.overflow) && void 0 !== ss ? ss : null;
      tF = null, null !== fs && (0, AT.reportEventOverflow)(fs, cl)
    }

    function vU() {
      null !== GF || null !== CF ? Sv() : ZU()
    }

    function UU(ss, Qs) {
      console.warn(`${zK} the event buffer refused records in ${Qs} frames (categories ${ss})`), pv || (null !== tF ? HU(tF, ss, Qs) : null !== CF && function(ss, Qs, fs) {
        var Ts;
        const ws = function(ss, Qs) {
          return null === ss ? "drop" : ss.activated ? "keep" : 0 !== (Qs & Jf.B.NetSession) ? "fail" : "drop"
        }((null === (Ts = EF) || void 0 === Ts ? void 0 : Ts.join) === ss ? EF : null, Qs);
        "keep" === ws ? VF = {
          mask: Qs,
          frames: fs
        } : "fail" === ws && (0, SQ.g)(ss, new Error("the join's net session was lost to an event overflow"))
      }(CF, ss, Qs))
    }

    function HU(ss, Qs, fs) {
      const Ts = ss.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Ts.frames += fs, Ts.acks++, Ts.mask |= Qs;
      const ws = function(ss, Qs, fs) {
        if (0 === (ss & Jf.B.NetSession)) return "none";
        const Ts = null !== Qs.rejoinedAt && fs - Qs.rejoinedAt < qw;
        return null === Qs.rejoin || Ts ? "fail" : "rejoin"
      }(Qs, ss, performance.now());
      "none" !== ws && queueMicrotask((() => {
        if (tF !== ss) return;
        const Qs = "rejoin" === ws && fU();
        Ts.outcome = Qs ? "rejoined" : "failed", eU(function(ss, Qs) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ss,
            automaticallyReconnect: Qs,
            requiresRefresh: !1
          }
        }(null !== ss.rejoin, Qs), ss.rejoin, Qs), Sv(), Qs && (iF = performance.now())
      }))
    }

    function aU() {
      Jv && function(ss, Qs) {
        let {
          mesh: fs,
          worldgen: Ts,
          modelPool: ws
        } = ss;
        "landingPage" === Qs ? (null === fs || void 0 === fs || fs.stopWorkers(), null === Ts || void 0 === Ts || Ts.stopWorker(), null === ws || void 0 === ws || ws.stopWorkers()) : ((0, OQ.j)(Qs) || "inGame" === Qs) && (null === fs || void 0 === fs || fs.restartWorkers(), null === ws || void 0 === ws || ws.startWorkers())
      }({
        mesh: pl,
        worldgen: Jl,
        modelPool: gl
      }, OQ.d.get("gameState"))
    }

    function BU(ss) {
      rv = ss, uv && OU(uv, ss), wU()
    }

    function OU(ss, Qs) {
      ss.style.visibility = Qs ? "visible" : "hidden"
    }

    function AU(ss) {
      var Qs;
      const fs = ss.roomName,
        Ts = null !== (Qs = ss.joinOptions.lobbyName) && void 0 !== Qs ? Qs : null;
      return () => {
        bv(fs, Ts)
      }
    }

    function MU() {
      return fs.e(128).then((() => fs(55412))).then((ss => {
        let {
          invalidateGuestTrafficCode: Qs
        } = ss;
        return Qs()
      })).catch((ss => {
        console.warn(`${zK} the cached traffic code could not be dropped`, ss)
      }))
    }

    function yU(ss, Qs, fs) {
      var ws, Ds, Ks;
      let ls = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (pv) return;
      if ((null === (ws = tF) || void 0 === ws ? void 0 : ws.conn) !== ss) return void(null !== CF && XF.set(ss, {
        code: Qs,
        reason: fs
      }));
      GH("lost");
      const Fs = (null === (Ds = Gv) || void 0 === Ds ? void 0 : Ds.conn) !== ss,
        {
          rejoin: vs,
          game: Us,
          joinedAt: Hs
        } = tF;
      FU(), IU();
      const as = (0, fQ.e)(Qs, (0, Ww.h)(ss));
      if (console.info(`${zK} the game's connection closed with code ${Qs} (${null!==(Ks=as.name)&&void 0!==Ks?Ks:"unrecognised"})`), Qs === Ts.e.gameOrPluginKick.code || ls || (0, AT.reportDisconnect)(as, cl, {
          closeReason: fs,
          sinceJoinedMs: performance.now() - Hs,
          game: Us
        }), as.requiresRefresh) {
        const ss = "outdatedVersion" === as.name,
          fs = new Error(`the game's connection closed with code ${Qs}`),
          Ts = () => null === tF && null === CF;
        return void Qa({
          site: AT.JOIN_SITE,
          error: fs,
          outdated: ss
        }, (() => {
          Ts() && eU(as, null, !1)
        }), {
          stillWanted: Ts
        })
      }
      const Bs = as.canReconnect ? vs : null,
        Os = null !== Bs && (as.automaticallyReconnect || Fs && Zv && "inactivity" === as.name) && fU();
      eU(as, Bs, Os)
    }

    function eU(ss, Qs, fs) {
      var Ts;
      let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Iv) return;
      ND.e.unwantedLeave(fs && null !== Qs && 0 === gF.size), null === (Ts = YF) || void 0 === Ts || Ts.abort();
      const Ds = new AbortController;
      YF = Ds;
      const Ks = null === Qs ? null : () => {
        Ds.signal.aborted || (Ds.abort(), Qs())
      };
      if (fs && null !== Ks) {
        zF = performance.now();
        const ss = new Af.d(sT.b, (() => {
          zF = performance.now(), Ks()
        }));
        Ds.signal.addEventListener("abort", (() => {
          ss.stop()
        }))
      }
      const ls = {
        code: ss.code,
        name: ss.name,
        reason: ss.reason,
        reasonKey: ws.reasonKey,
        reconnect: Ks,
        reconnecting: fs,
        requiresRefresh: ss.requiresRefresh,
        canPlayAgain: ws.canPlayAgain
      };
      if (gF.size > 0)
        for (const vs of [...gF]) try {
          vs(ls)
        } catch (Fs) {
          console.error(`${zK} an unwanted-leave listener threw`, Fs)
        } else tQ((0, hQ.j)(ss, null !== Ks, fs), Ds.signal).then((Qs => {
          Qs && (null !== Ks ? Ks() : ss.requiresRefresh && (0, BQ.h)())
        }))
    }
    const nU = {
      attachSocket: ss => hU(ss),
      onConnection: ss => (RF.add(ss), () => {
        RF.delete(ss)
      }),
      sendRaw: (ss, Qs) => {
        const fs = dl;
        return null !== fs && fs.conn === ss && rH(fs, Qs)
      },
      leaveRoom: lU,
      closeSocket: ss => {
        var Qs;
        (null === (Qs = dl) || void 0 === Qs ? void 0 : Qs.conn) === ss && ZU()
      },
      flushNet: LU
    };

    function NU(ss) {
      var Qs;
      let {
        aux: fs,
        payload: Ts
      } = ss;
      null === (Qs = Ml) || void 0 === Qs || Qs.queueOptions(fs, Ts)
    }

    function cU(ss, Qs) {
      NU(function(ss, Qs) {
        return xD = ss ? {
          preventMovement: Qs
        } : null, ss ? qD(Qs) : {
          aux: tf.jc.AdEnd,
          payload: pD
        }
      }(ss, Qs))
    }

    function GU(ss) {
      var Qs;
      nF = ss, null === (Qs = Ml) || void 0 === Qs || Qs.setUiPrefs(ss)
    }

    function jU(ss, Qs) {
      Nl.setMaster(ss, Qs)
    }

    function CU(ss) {
      var Qs;
      NF = ss, null === (Qs = Ml) || void 0 === Qs || Qs.setEnvPrefs(ss)
    }

    function kU(ss) {
      var Qs;
      cF = ss, null === (Qs = Ml) || void 0 === Qs || Qs.setLookPrefs(ss)
    }

    function hU(ss) {
      var Qs;
      let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ss.url).origin,
        Ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ss.readyState === WebSocket.CLOSING || ss.readyState === WebSocket.CLOSED) return console.warn(`${zK} a closing or closed socket can't be attached`), null;
      const ws = Ml;
      if (!ws || ws.isStopped) return console.warn(`${zK} no core is running to attach a socket to`), ss.close(), null;
      if (null === (0, bs.i)()) return console.warn(`${zK} the game has not started to attach a socket to`), ss.close(), null;
      if (wF > tf.r) return console.warn(`${zK} this core has attached all the sockets it can; reload to play on`), ss.close(), null;
      if (AF && !aF && (eH(ws, !1, "all"), ws.isStopped || pv)) return ss.close(), null;
      ZU();
      const Ds = wF++;
      if (!VU(ws, "open", Ds, Ts ? tf.hc.Resume : 0)) return ss.close(), null;
      Ts || WQ.b.reset(), EF = null === CF ? null : {
        join: CF,
        conn: Ds,
        activated: !1
      }, ss.binaryType = "arraybuffer";
      const Ks = new FT.b((() => {
          ! function(ss, Qs) {
            if (dl !== Qs || ss.isStopped || null === JU(Qs, SK)) return;
            Qs.detach(), dl = null, tU(ss, Qs, SK, "", !0), Qs.ws.close()
          }(ws, ls)
        })),
        ls = {
          ws: ss,
          conn: Ds,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Ts,
          token: null,
          detach: () => {
            Ks.dispose(), ss.removeEventListener("message", Fs), ss.removeEventListener("open", vs), ss.removeEventListener("close", Us)
          }
        },
        Fs = ss => {
          if (ss.data instanceof ArrayBuffer) {
            var Qs;
            const fs = new Uint8Array(ss.data);
            Ks.heard(), ls.token = null !== (Qs = (0, vT.d)(fs)) && void 0 !== Qs ? Qs : ls.token,
              function(ss, Qs, fs) {
                WH(ss, (() => {
                  ss.rings.net.writeFrame(Qs, fs) || ss.crash(Xf.q, `a socket frame of ${fs.byteLength} bytes did not fit the net-in ring`)
                }));
                const Ts = ss.rings.net.cursor >= oK;
                !oH() && (Ts || ss.netWrittenSinceFrame >= PK) && eH(ss, !1, document.hidden ? "all" : "budget");
                sa(ss)
              }(ws, Ds, fs)
          }
        },
        vs = () => {
          Ts || (0, Os.G)("wasm_socket_open", performance.now());
          for (const Qs of ls.pending.splice(0)) ss.send(Qs);
          ls.pendingBytes = 0
        },
        Us = ss => {
          if (dl === ls && ws.rings.net.cursor > 0 && eH(ws, !1, "all"), dl === ls) {
            if (ls.detach(), dl = null, tU(ws, ls, ss.code, ss.reason) || dU(ws, ls)) return;
            VU(ws, "close", Ds), rU(Ds, ls.left), yU(Ds, ss.code, ss.reason)
          }
        };
      return ss.addEventListener("message", Fs), ss.addEventListener("open", vs), ss.addEventListener("close", Us), dl = ls, null === (Qs = (0, bs.i)()) || void 0 === Qs || Qs.socketAttached(Ds), (0, as.m)({
        websocketUrl: fs
      }), Ds
    }

    function ZU() {
      const ss = dl;
      if (!ss) return;
      const Qs = Ml,
        fs = ss.resume;
      fs && (LU(), dl !== ss) || (dl = null, ss.detach(), ss.ws.close(), null !== Qs && (dU(Qs, ss) || fs && tU(Qs, ss, sl)) || (null !== Qs && VU(Qs, "close", ss.conn), rU(ss.conn, ss.left)))
    }

    function LU() {
      const ss = Ml;
      null !== ss && !ss.isStopped && !pv && !aF && ss.rings.net.cursor > 0 && eH(ss, !1, "all")
    }

    function dU(ss, Qs) {
      var fs;
      if (!Qs.resume) return !1;
      const Ts = JF;
      return null !== Ts && null !== Qs.token && "" !== Qs.token && (Ts.pendingHold = {
        conn: Qs.conn,
        token: `${Ts.roomId}:${Qs.token}`
      }), VU(ss, "close", Qs.conn), null === (fs = (0, bs.i)()) || void 0 === fs || fs.socketDetached(Qs.conn), !0
    }

    function tU(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Ds = JU(Qs, fs);
      if (null === Ds) return !1;
      const {
        Vl: Ks,
        token: ls,
        game: Fs,
        joinedAt: vs
      } = Ds;
      if (!VU(ss, "close", Qs.conn, tf.v.Held)) return !0;
      console.warn(`${zK} the game's connection ${ws?"went silent":`dropped with code ${fs}`}, holding it`);
      const Us = {
        closeReason: Ts,
        sinceJoinedMs: performance.now() - vs,
        game: Fs
      };
      return (0, AT.reportDisconnect)((0, fQ.e)(fs), cl, Us, ws ? "silent" : void 0), Ks.heldConn = Qs.conn, Ks.dropCode = fs, Ks.pendingHold = {
        conn: Qs.conn,
        token: `${Ks.roomId}:${ls}`
      }, aF || eH(ss, !1, "all"), !0
    }

    function JU(ss, Qs) {
      const fs = JF,
        ws = tF,
        Ds = ss.token;
      return null === fs || null === ws || pv || ss.left || ws.conn !== ss.conn || null === Ds || "" === Ds ? null : (0, Ts.l)(Qs) && fs.resume.canHoldSeat() ? {
        Vl: fs,
        token: Ds,
        game: ws.game,
        joinedAt: ws.joinedAt
      } : null
    }

    function rU(ss, Qs) {
      var fs;
      null === (fs = (0, bs.i)()) || void 0 === fs || fs.closeGame(ss), (0, ID.c)().close(ss), Qs || (0, as.m)({
        websocketUrl: null
      })
    }

    function uU() {
      const ss = mF;
      if (null === ss) return;
      const Qs = (0, bs.i)();
      pv || null === Qs || Qs.xI(ss) ? mF = null : performance.now() - MF.pause >= wl && (MF.pause = performance.now(), console.warn(`${zK} the cmd ring had no room for SetPaused(${ss}): written before the next frame`))
    }

    function IU() {
      const ss = JF;
      JF = null, null === ss || void 0 === ss || ss.resume.dispose()
    }

    function pU(ss, Qs) {
      var fs, Ts;
      const {
        heldConn: ws
      } = ss, Ds = ss.resume.resumingConn;
      ss.heldConn = 0, ss.pendingHold = null, JF === ss && (JF = null), "left" === Qs ? ss.resume.leave() : ss.resume.dispose(), 0 === qF || (null === (fs = dl) || void 0 === fs ? void 0 : fs.conn) !== qF || "left" === Qs && (null === (Ts = GF) || void 0 === Ts ? void 0 : Ts.conn) === qF || iU(qF), "gaveUp" === Qs && 0 !== Ds && iU(Ds), 0 !== ws && "refused" !== Qs && (console.info(`${zK} the game held through its drop ${"left"===Qs?"was left":"is given up"}`), null === Ml || Ml.isStopped || VU(Ml, "close", ws), rU(ws, !1))
    }

    function xU(ss, Qs) {
      const fs = Qs.indexOf(":");
      return {
        roomId: fs < 0 ? ss.roomId : Qs.slice(0, fs),
        roomToken: Qs.slice(fs + 1)
      }
    }

    function qU(ss) {
      (0, Rf.logClientMeasurement)("join_preload", ss, {
        client: "wasm"
      })
    }

    function mU(ss) {
      var Qs;
      rF = ss;
      const fs = ss.replayOffer && xF !== ss.conn;
      pF = fs ? ss.conn : 0, uF = fs || IF.has(ss.conn) ? 0 : ss.conn, ps.admitted(), ss.conn === qF && (qF = 0);
      const Ts = JF;
      null !== Ts && (null === (Qs = tF) || void 0 === Qs ? void 0 : Qs.conn) === ss.conn && Ts.resume.onInitialInfo(ss)
    }

    function iU(ss) {
      var Qs;
      const fs = dl;
      (null === fs || void 0 === fs ? void 0 : fs.conn) === ss && (fs.left = !0, null === (Qs = (0, bs.i)()) || void 0 === Qs || Qs.socketLeft(), (0, as.m)({
        websocketUrl: null
      }), lU(ss) ? setTimeout((() => {
        dl === fs && ZU()
      }), TQ.e) : ZU())
    }

    function VU(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ws = !1;
      return WH(ss, (() => {
        const {
          net: Ds
        } = ss.rings;
        ws = "open" === Qs ? Ds.writeOpen(fs, Ts) : Ds.writeClose(fs, Ts), ws || ss.crash(Xf.q, `a socket ${Qs} did not fit the net-in ring`)
      })), ws
    }

    function EU(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ws = "noContext" === Qs ? "noContext" : "blockedAfterLoss" === Qs ? "graphicsLost" : ss;
      (0, AT.showUnsupported)(ws, "unsupported", fs, {
        ...Ts,
        decline: Qs
      })
    }
    const zU = 1500;

    function YU(ss) {
      return (0, bf.m)(ss) && gU(ss)
    }

    function gU(ss) {
      return 1 === ss.missing.length && ss.missing[0] === bf.c
    }
    const bU = "wasmNoContextWaited";

    function WU(ss, Qs) {
      const fs = gU(ss),
        Ts = fs ? (0, bf.ib)() : "",
        ws = Qs || (0, bf.$)(Ts) ? "blockedAfterLoss" : fs ? "noContext" : "unsupported",
        Ds = `No WebGPU or WebGL2, and WebGL1 lacks ${ss.missing.join(", ")}`;
      return {
        decline: ws,
        detail: "" === Ts ? Ds : `${Ds}; ${Ts}`,
        details: {
          missing: ss.missing.join(",")
        },
        retries: "unsupported" !== ws && Jv
      }
    }

    function XU(ss) {
      console.warn(`${zK} ${ss}: reloading once more onto the wasm client`), (0, dD.s)(), (0, AT.flushCrashReports)(BQ.e).then(BQ.h, BQ.h)
    }

    function RU() {
      return Jv && "address" !== YQ.w.reason
    }

    function PU(ss, Qs, fs, Ts) {
      return sv(ss, Qs, fs, Ts)
    }

    function oU() {
      null === Tv || null === Ml || Ml.isStopped || pv || null !== Wl || null === Fl || (Wl = Tv(Fl, QH, fH().follow))
    }

    function SU() {
      var ss, Qs, fs;
      return null !== (ss = null === (Qs = el) || void 0 === Qs || null === (fs = Qs.textures) || void 0 === fs ? void 0 : fs.files()) && void 0 !== ss ? ss : null
    }

    function sH(ss) {
      fH().follow((Qs => {
        null !== Qs && Promise.all([Promise.all([fs.e(236), fs.e(55)]).then((() => fs(55450))), (0, dD.T)()]).then((ss => {
          let [{
            followPagePackFiles: fs
          }, Ts] = ss;
          const ws = null === Ts || (0, bf.m)(Ts) ? "webgl" : Ts.backend;
          fs(Qs, nD.e, ws, (ss => {
            nD.e.setPageFiles(ss)
          }), QH)
        }), (Qs => {
          console.warn(`${zK} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Qs), ss()
        }))
      }))
    }

    function QH(ss, Qs) {
      console.warn(`${zK} ${ss}`, Qs)
    }

    function fH() {
      return yl ??= new YD({
        load: ss => Promise.all([fs.e(236), fs.e(68)]).then((() => fs(55459))).then((Qs => {
          let {
            startPageTexturePackFeed: fs
          } = Qs;
          return fs(QH, ss)
        })),
        store: Bf.g,
        KH: ss => {
          kl.then((() => {
            (0, AT.reportTexturePackFeedLoadFailure)(ss, cl)
          }))
        }
      }), yl
    }
    const TH = ss => fH().follow(ss);

    function wH() {
      return fH().loaded()
    }
    const DH = function(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          ws = 0;
        return async function(Ds, Ks) {
          let ls = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Fs = ++ws,
            vs = Ts() + Qs,
            Us = await
          function(ss, Qs) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Ts => {
              const ws = setTimeout((() => {
                Ts(null), ss.then((ss => {
                  null !== ss && (ss.joinedWithout(), fs(ss))
                }))
              }), Qs);
              ss.then((ss => {
                clearTimeout(ws), Ts(ss)
              }))
            }))
          }(ss(Ds), Qs, (ss => {
            Fs === ws && ls() && Ks(ss, Ts() + Qs).catch((ss => {
              fs("the texture pack step after the join failed", ss)
            }))
          }));
          return null === Us ? null : Ks(Us, vs)
        }
      }((ss => (0, uQ.i)(ss) ? fH().request() : fH().forJoin()), zD.c, QH),
      KH = function(ss, Qs) {
        let fs = !1;
        return {
          setGamePackConfirm: ss => {
            fs = null !== ss, Qs(ss)
          },
          packStep: (Qs, Ts, ws) => ss(Qs, Ts, (() => fs && ws()))
        }
      }(DH, (ss => {
        fH().setGamePackConfirm(ss)
      }));

    function lH(ss) {
      KH.setGamePackConfirm(ss)
    }

    function FH() {
      if (pv || null !== Fv || null === wv || null === lv) return;
      const {
        backend: ss,
        canvas: Qs,
        fallbackReason: fs,
        adapterVendor: Ts
      } = lv, ws = wv;
      wv = null;
      try {
        Fv = ws({
          backend: ss,
          canvas: Qs,
          fallbackReason: fs,
          adapterVendor: Ts,
          joinedGame: () => pv ? null : GF,
          canSend: () => !pv && null !== GF && GF.conn === uF,
          inGame: UH,
          shaderPackReach: () => {
            var ss, Qs;
            return null !== (ss = null === (Qs = Sl) || void 0 === Qs ? void 0 : Qs.reachInJoinedGame()) && void 0 !== ss ? ss : null
          },
          rA: () => Xl,
          msaa: () => Kv > 1,
          writeCmd: (ss, Qs, fs) => null !== Fl && Fl(ss, Qs, fs),
          takeFailedMeshJobs: () => {
            var ss, Qs;
            return null !== (ss = null === (Qs = pl) || void 0 === Qs ? void 0 : Qs.takeFailedMeshJobs()) && void 0 !== ss ? ss : 0
          },
          readLoadCounts: ss => {
            var Qs, fs;
            return null !== (Qs = null === (fs = Ml) || void 0 === fs ? void 0 : fs.readLoadCounts(ss)) && void 0 !== Qs && Qs
          },
          mainStalled: (ss, Qs, fs, Ts) => {
            (0, AT.reportMainStall)(ss, Qs, fs, Ts, cl)
          },
          JI: ss => {
            var Qs, fs, Ts;
            return null !== (Qs = null === (fs = SF) || void 0 === fs || null === (Ts = fs.JI) || void 0 === Ts ? void 0 : Ts.call(fs, ss)) && void 0 !== Qs ? Qs : -1
          }
        })
      } catch (Ds) {
        console.error(`${zK} the frame telemetry didn't start`, Ds)
      }
    }

    function vH(ss, Qs) {
      try {
        var fs, Ts, ws;
        const Ds = PF && null !== (fs = null === (Ts = Ml) || void 0 === Ts || null === (ws = Ts.lastHeader) || void 0 === ws ? void 0 : ws.renderPending) && void 0 !== fs ? fs : 0;
        (0, Mw.h)(Qs, ss, UH() && !(null !== xD), Ds)
      } catch (Ds) {
        (0, Mw.z)(), console.error(`${zK} the quality steps stopped`, Ds)
      }
    }

    function UH() {
      return null !== GF && Gv === GF && !pv
    }

    function HH(ss) {
      const Qs = Fv;
      Fv = null;
      try {
        null === Qs || void 0 === Qs || Qs.stop()
      } catch {}
      console.error(`${zK} the frame telemetry threw: it stops`, ss)
    }

    function aH(ss) {
      var Qs, fs, Ts, ws;
      if ((0, ID.c)().fire(ss), "message" === ss.type) {
        if (BF++, ss.iK === tf.Xc.ERROR && null !== CF) {
          var Ds;
          const {
            text: Qs,
            dropsCache: fs
          } = (0, fQ.h)((new TextDecoder).decode(ss.payload));
          bF ||= fs, (null === (Ds = EF) || void 0 === Ds ? void 0 : Ds.conn) === ss.conn && (WF = Qs)
        } else if (ss.iK === Jf.oc.ResumeComplete) {
          var Ks;
          xF = ss.conn, ss.conn === pF && (pF = 0, uF = IF.has(ss.conn) ? 0 : ss.conn), null === (Ks = JF) || void 0 === Ks || Ks.resume.onResumeComplete(ss.conn)
        }
        return
      }
      ss.phase === tf.y.Left ? OF = ss.conn : ss.phase === tf.y.Activated && (null === (Qs = EF) || void 0 === Qs ? void 0 : Qs.conn) === ss.conn ? EF.activated = !0 : ss.phase === tf.y.Resumed ? function(ss) {
        var Qs, fs;
        qF = ss;
        const Ts = JF;
        if (null === Ts || 0 === Ts.heldConn || (null === (Qs = dl) || void 0 === Qs ? void 0 : Qs.conn) !== ss || !dl.resume || null === tF) return;
        console.info(`${zK} the game resumed on conn ${ss}, waiting for its InitialInfo`);
        const ws = Ts.heldConn;
        Ts.heldConn = 0, dl.resume = !1, tF.conn = ss, (null === (fs = LF) || void 0 === fs ? void 0 : fs.conn) === ws && (LF = {
          conn: ss,
          info: LF.info
        }), WQ.b.apply({
          shopInfo: null,
          _shopVersion: IQ.e
        })
      }(ss.conn) : ss.phase === tf.y.Held ? function(ss) {
        var Qs;
        const fs = JF,
          Ts = null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.pendingHold) && void 0 !== Qs ? Qs : null;
        if (null !== fs && null !== Ts && Ts.conn === ss) return fs.pendingHold = null, fs.heldConn = ss, qF = 0, console.warn(`${zK} the core holds the game, reconnecting`), void fs.resume.onDropped(Ts.token);
        if (ss === qF) {
          qF = 0;
          const Qs = Ml;
          null === Qs || Qs.isStopped || (console.info(`${zK} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), VU(Qs, "close", ss))
        }
      }(ss.conn) : ss.phase === tf.y.Closed && (null === (fs = JF) || void 0 === fs || null === (Ts = fs.pendingHold) || void 0 === Ts ? void 0 : Ts.conn) === ss.conn && (JF.heldConn === ss.conn ? function(ss) {
        const Qs = ss.heldConn,
          fs = ss.dropCode;
        pU(ss, "refused"), console.info(`${zK} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          rU(Qs, !1), yU(Qs, fs, "", !0)
        }))
      }(JF) : JF.pendingHold = null), ss.phase !== tf.y.Held && ss.phase !== tf.y.Left && ss.phase !== tf.y.Closed || (IF.add(ss.conn), ss.conn === uF && (uF = 0));
      const ls = Object.keys(tf.y).find((Qs => tf.y[Qs] === ss.phase)),
        Fs = 0 === ss.code ? "" : ` (code ${ss.code})`;
      console.info(`${zK} conn ${ss.conn}: ${null!==ls&&void 0!==ls?ls:ss.phase}${Fs}, ${BF} raw messages so far`), (null === (ws = GF) || void 0 === ws ? void 0 : ws.conn) !== ss.conn || ss.phase !== tf.y.Left && ss.phase !== tf.y.Closed || KU(null), ZF !== ss.conn || ss.phase !== tf.y.Left && ss.phase !== tf.y.Closed || (ZF = null, null === GF && null === CF && ND.e.setGame(void 0));
      for (const Us of [...RF]) try {
        Us(ss.conn, ss.phase, ss.code)
      } catch (vs) {
        (0, rf.p)(vs, `${zK} a connection listener threw`)
      }
    }
    const BH = 9e4,
      OH = 1e3;

    function AH() {
      (0, dD.s)(), tv.forget(), null === GF && null === CF || (0, dT.g)(), queueMicrotask((() => {
        try {
          IH()
        } catch (ss) {
          console.warn(`${zK} stopping before the reload threw`, ss)
        }(0, AT.flushCrashReports)(BQ.e).then(BQ.h, BQ.h)
      }))
    }

    function MH() {
      const ss = Ml;
      null === ss || ss.isStopped || null === dl || aF || !ss.hasPendingCommands() || eH(ss, !1, "budget")
    }

    function yH(ss) {
      var Qs;
      const fs = GF;
      ss.persisted || null === fs || (null === (Qs = dl) || void 0 === Qs ? void 0 : Qs.conn) !== fs.conn || dl.left || fs.leave()
    }

    function eH(ss, Qs, Ts) {
      let ws = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Ds = aF;
      aF = !0;
      try {
        const Ds = ss.rings.net.cursor >= oK;
        Ds && "all" !== Ts && !document.hidden && qH("backlog", `a shown tab's net-in is ${ss.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ss, Qs, Ts, ws) {
          var Ds, Ks, ls, Fs;
          if (pv) return !1;
          if (WH(ss, NH), pv || ss.isStopped) return !1;
          tH() && fF("modelsIn");
          uU(), DF = performance.now(), OF = null, AF = !1, (0, gs.J)(), null === (Ds = El) || void 0 === Ds || Ds.beforeFrame(), Jw(DF, ss), (0, gs.D)(DF, cH), HF = !0;
          const vs = Qs && dH();
          let Us;
          try {
            Us = ss.frame(DF, vs, Ts)
          } finally {
            HF = !1
          }
          if (!Us) return !1;
          Dv.observe(null !== (Ks = null === (ls = ss.lastHeader) || void 0 === ls ? void 0 : ls.chunksCancelled) && void 0 !== Ks ? Ks : 0);
          const Hs = ss.lastFrameKind,
            as = (0, Uf.b)(Hs);
          (function(ss) {
            null !== SD && SD.afterFrame(performance.now(), ss)
          })(as), null === (Fs = Uv) || void 0 === Fs || Fs.frame(ss, DF, Hs), Qs && (kv = as);
          as && ((0, Df.d)(DF), Nv.frame(DF), Lv.end());
          if (null !== Fv) try {
            Fv.frameRan(ss, DF, performance.now(), Hs)
          } catch (As) {
            HH(As)
          }
          "drawn" === Hs && LH() && function() {
            for (const ss of [...ZD]) ss()
          }();
          ss.forEachNetOut(JH);
          const Bs = dl;
          null !== OF && (null === Bs || void 0 === Bs ? void 0 : Bs.conn) === OF && rH(Bs, TQ.i);
          ZH(ss), jv.watching && function(ss) {
            const Qs = jv.frame(Gv, ss.headerWord(Jf.N.LoadSteps));
            if (null === Qs) return;
            setTimeout((() => {
              GF === Qs && Gv !== Qs && (0, Os.z)()
            }), 0)
          }(ss);
          (function(ss) {
            const Qs = 0 !== (ss.headerWord(Jf.N.LoadSteps) & Jf._.JoinPreload);
            Qs !== hF && (hF = Qs, (0, AT.setCrashAdPreload)(Qs), (0, cT.J)())
          })(ss), Qs && (! function(ss) {
            var Qs, Ts, ws;
            if (null === GF || !dH()) return;
            const Ds = ss.headerWord(Jf.N.LoadSteps);
            null === nv || Gv === GF && !nv.frame(DF, 0 !== (Ds & Jf.cb.TerrainDrawn)) || (nv = null);
            if (0 === (Ds & Jf._.PlayerBound)) return;
            const Ks = ss.lastHeader,
              ls = !PF || 0 === (null === Ks || void 0 === Ks ? void 0 : Ks.renderPending);
            !Ov && ls && (Ov = !0, performance.mark(RK));
            if (Gv === GF) return;
            const Fs = null !== (Qs = null === Ks || void 0 === Ks ? void 0 : Ks.firstView) && void 0 !== Qs ? Qs : tf.U.NotYet;
            if (PF && Fs === tf.U.NotYet) return;
            if (Bv && (!0 !== (null === (Ts = (0, bs.i)()) || void 0 === Ts ? void 0 : Ts.isSessionLive) || !ls)) return;
            var vs;
            Gv = GF, Lv.shown(), PF && null !== tF && function(ss, Qs) {
              let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bf.k;
              const Ts = Array.from(Qs).filter(zw).slice(0, Ew);
              if ("" === ss || 0 === Ts.length) return;
              const ws = gw(fs).filter((Qs => Qs.game !== ss));
              fs.setItem(iw, [{
                game: ss,
                codes: Ts
              }, ...ws].slice(0, Vw))
            }(tF.game, null !== (vs = ss.firstViewTerrainCodes()) && void 0 !== vs ? vs : []);
            const Us = GF;
            if (setTimeout((() => {
                GF === Us && (0, Os.v)()
              }), 0), null === (ws = Sl) || void 0 === ws || ws.playable(), function() {
                clearTimeout(Ll), Ll = setTimeout((() => {
                  UH() && PH((ss => {
                    let {
                      prefetchWorldgenWorker: Qs
                    } = ss;
                    Qs()
                  }))
                }), ll)
              }(), Bv) return;
            Bv = !0, Nv.shown(), performance.mark(mD.e), (0, YT.o)("render") && Promise.all([fs.e(92), fs.e(58)]).then((() => fs(5790))).then((ss => {
              let {
                renderDebugPlayable: Qs
              } = ss;
              Qs()
            }), (ss => {
              console.warn("The render debug topic didn't load", ss)
            }));
            const Hs = Math.round(performance.now()),
              as = ss.readViewQueuedPrograms();
            null !== as && (0, Os.G)("wasm_view_links", Hs, (0, Ms.Kb)(as));
            const Bs = null === ev || null === Mv ? 0 : Math.max(0, Mv - ev),
              As = null === ev ? 0 : Math.max(0, Hs - ev),
              ys = PF ? ss.readFirstViewWait(Bs, As) : null;
            null !== ys && (0, Os.D)(ys);
            if (PF && Fs !== tf.U.Drawn) {
              const Qs = Fs === tf.U.HeldBackstop ? "held_draws" : "long",
                {
                  cause: fs
                } = kH(ss);
              if (console.warn(`${zK} playable at ${Hs} ms on the first view's ${Qs} backstop, ${fs}: it wasn't drawn whole in time`), (0, Os.G)("wasm_view_backstop", Hs, `${Qs}:${fs}`), "long" === Qs) {
                var es, ns;
                const Qs = null !== (es = null === (ns = tF) || void 0 === ns ? void 0 : ns.game) && void 0 !== es ? es : "";
                nv = new tT.e((() => {
                  const {
                    cause: fs,
                    census: Ts
                  } = kH(ss);
                  (0, AT.reportFirstViewNoTerrain)(Qs, fs, Ts, cl), (0, zQ.z)("noTerrain")
                }))
              }
            } else console.info(`${zK} playable at ${Hs} ms${PF?"":" (no renderer)"}`);
            setTimeout(fv, 0), (0, RQ.f)().catch((ss => {
              console.error(`${zK} item sprites didn't load, so item particles show the missing texture`, ss)
            })), UD.b.warm()
          }(ss), as && null !== GF && 0 !== (ss.headerWord(Jf.N.LoadSteps) & Jf.cb.MeshLanded) && (Cv = GF), (0, HD.i)(null !== GF && Cv === GF && Gv !== GF), (0, HD.j)(null !== GF));
          (0, Xf.L)(ss, {
            worldgen: Jl,
            mesh: pl
          }),
          function(ss) {
            ss.forEachEvent(uw);
            for (const Qs of rw) try {
              (0, hw.b)(Qs)
            } catch (As) {
              if ((0, rf.k)(As)) {
                ss.crashOn(Xf.g, As);
                break
              }
              console.error(`${Lw} an input action listener threw`, As)
            }
            rw.length = 0
          }(ss), ws && (0, vf.b)();
          return !ss.isStopped
        }(ss, Qs, "all" === Ts || Ds, ws)
      } finally {
        aF = Ds, Ds || (lF = performance.now(), wU())
      }
    }

    function nH(ss) {
      console.error(`${zK} a frame-start listener threw`, ss)
    }

    function NH() {
      var ss, Qs, fs, Ts;
      null === (ss = Yl) || void 0 === ss || ss.drain(Fl, vl), null === (Qs = Rl) || void 0 === Qs || Qs.drain(Fl), null === (fs = Pl) || void 0 === fs || fs.drain(performance.now()), Qv(Fl), null === (Ts = Wl) || void 0 === Ts || Ts.drain()
    }

    function cH(ss) {
      console.error(`${zK} a before-frame listener threw`, ss)
    }

    function GH(ss) {
      var Qs, fs;
      const Ts = Ml;
      if (null === Ts) return;
      if (Ts.isStopped || pv || (0, dD.c)()) return void Nv.shown();
      const ws = Nv.end(ss, performance.now());
      if (null === ws) return;
      const {
        cause: Ds,
        census: Ks,
        loadSteps: ls
      } = kH(Ts), Fs = {
        cause: Ds,
        bound: 0 !== (ls & Jf._.PlayerBound),
        preload: 0 !== (ls & Jf._.JoinPreload),
        startupLoaded: dH(),
        renderPending: null !== (Qs = null === (fs = Ts.lastHeader) || void 0 === fs ? void 0 : fs.renderPending) && void 0 !== Qs ? Qs : 0,
        wait: Ts.readFirstViewWait(0, 0),
        canvasEmpty: null !== lv && (0, JT.i)(lv.element, lv.canvas)
      };
      Fs.bound && null === Fs.wait && console.warn(`${zK} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, AT.reportFirstViewUnshown)(cv, ws, Fs, Ks, cl), "hidden" !== ss && "pagehide" !== ss || (0, AT.flushCrashReports)(BQ.e)
    }

    function jH() {
      document.hidden ? (Zv = !0, GH("hidden")) : Nv.pageShown(performance.now())
    }

    function CH() {
      GH(document.hidden ? "hidden" : "pagehide")
    }

    function kH(ss) {
      const Qs = (0, bs.i)(),
        fs = (0, bs.s)(),
        Ts = null === Qs || null === fs ? null : fs.readDrawCensus(Qs.api),
        ws = ss.headerWord(Jf.N.LoadSteps);
      return {
        cause: (0, tT.k)(ws, Ts),
        census: Ts,
        loadSteps: ws
      }
    }
    const hH = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function ZH(ss) {
      var Qs;
      if (Bv) return;
      if (null === Mv && dH() && (Mv = performance.now()), null === GF || 0 === (ss.headerWord(Jf.N.LoadSteps) & Jf._.PlayerBound) ? ev = null : ev ??= performance.now(), null === CF && null === GF) return;
      null === Mv || yv || (yv = !0, (0, Os.G)("wasm_startup_loaded", Mv));
      let fs = 0;
      null !== GF ? fs = -1 : !0 === (null === (Qs = EF) || void 0 === Qs ? void 0 : Qs.activated) && (fs = ~Jf.cb.TerrainDrawn);
      const Ts = ss.headerWord(Jf.N.LoadSteps) & fs & ~Av;
      if (0 === Ts) return;
      Av |= Ts;
      const ws = performance.now();
      var Ds, Ks, ls;
      0 !== (Ts & Jf.cb.PlayerChunk) && (Nv.playerChunk(ws, document.hidden), cv = null !== (Ds = null !== (Ks = null === (ls = tF) || void 0 === ls ? void 0 : ls.game) && void 0 !== Ks ? Ks : kF) && void 0 !== Ds ? Ds : "", (0, AT.warmCrashCounts)());
      for (const [Fs, vs] of Object.entries(hH)) 0 !== (Ts & Jf.cb[Fs]) && (0, Os.G)(vs, ws)
    }

    function LH() {
      return PF && dH()
    }

    function dH() {
      return ol && tH()
    }

    function tH() {
      return null === Yl || Yl.startupDone
    }

    function JH(ss, Qs) {
      const fs = dl;
      (null === fs || void 0 === fs ? void 0 : fs.conn) === ss ? rH(fs, Qs) : eF++
    }

    function rH(ss, Qs) {
      const {
        ws: fs
      } = ss;
      return fs.readyState === WebSocket.OPEN ? (fs.send(Qs), !0) : fs.readyState === WebSocket.CONNECTING && ss.pendingBytes + Qs.byteLength <= Tl ? (ss.pending.push(Qs.slice()), ss.pendingBytes += Qs.byteLength, !0) : (eF++, !1)
    }

    function uH() {
      return null !== GF && LH()
    }

    function IH() {
      var ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys;
      pv = !0, hv.stop(), Lv.end(), (0, WD.endLookDebugTake)(), SD = null, IU(), (0, gs.G)().unlockPointer(), (0, gs.F)(null), null === (ss = zl) || void 0 === ss || ss(), zl = null, null === (Qs = (0, bs.s)()) || void 0 === Qs || Qs.followCursorAim(null), (0, vf.z)(), (0, bs.e)(), Nl.stop(), null === (fs = Hv) || void 0 === fs || fs(), Hv = null, null === (Ts = av) || void 0 === Ts || Ts(), av = null, null === (ws = Fv) || void 0 === ws || ws.stop(), Fv = null, null === (Ds = vv) || void 0 === Ds || Ds.stop(), vv = null, (0, uT.r)(null), null === (Ks = tl) || void 0 === Ks || Ks(), tl = null, null === (ls = Jl) || void 0 === ls || ls.stop(), Jl = null, null === (Fs = pl) || void 0 === Fs || Fs.stop(), pl = null, null !== (vs = el) && void 0 !== vs && null !== (Us = vs.textures) && void 0 !== Us && Us.assets && (0, yD.l)(null), null === (Hs = el) || void 0 === Hs || Hs.stop(), el = null, nl = null;
      const es = xl;
      xl = null, es && (es.stop(), bH(es)), null === (as = Rl) || void 0 === as || as.dispose(), Rl = null, null === (Bs = Pl) || void 0 === Bs || Bs.dispose(), Pl = null, Yl = null, null === (Os = bl) || void 0 === Os || Os(), bl = null, null === (As = Vl) || void 0 === As || As(), Vl = null, null !== UF && (clearTimeout(UF), UF = null), null === (Ms = El) || void 0 === Ms || Ms.stop(), El = null, Sv(), ND.e.release(), ZU();
      const ns = Wl;
      Wl = null;
      try {
        null === ns || void 0 === ns || ns.dispose()
      } catch (Ns) {
        console.warn(`${zK} the sky's images didn't release`, Ns)
      }(0, aD.i)(null), null === (ys = Ol) || void 0 === ys || ys.pagePreviews().endSession(null === (0, xQ.t)())
    }

    function pH(ss, Qs) {
      var fs, Ts;
      const ws = null !== (fs = null === (Ts = xl) || void 0 === Ts ? void 0 : Ts.details()) && void 0 !== fs ? fs : {},
        Ds = ss.site === gK || ss.site === bK || ss.site === AT.RENDER_RELOAD_SITE || ss.site === WK ? ss.error instanceof WebAssembly.RuntimeError || ss.error instanceof Ef.e : !(0, bf.o)(ss.error) && (0, Xf.G)(ss);
      Ds && ss.error instanceof Error && (0, xQ.Y)(ss.error);
      const Ks = Ds || ss.site === Xf.t ? (0, AT.readTrap)(ss.error) : null,
        ls = null !== Ks && (0, If.f)(Ks.kind, Ks.refusedBytes) ? Ks.refusedBytes : 0,
        Fs = (0, HT.j)(),
        vs = null === ql ? (0, lD.n)(function() {
          try {
            return (0, xQ.B)().buffer.byteLength
          } catch {
            return 0
          }
        }(), ls, Fs) : ql.ceilingMayRefuse(ls, Fs),
        Us = ls > 0 && !vs && RU() && !(0, dD.c)() ? (0, HT.k)() : void 0;
      var Hs;
      if (IH(), (0, dD.c)()) return tv.releaseNow(), console.warn(`${zK} the session stopped at ${ss.site} as the page reloads`, ss.error), void((0, bf.o)(ss.error) || (null === (Hs = ss.header) || void 0 === Hs ? void 0 : Hs.lastError) === tf.B.CoreBusy || (0, AT.reportStoppedCore)(ss, Qs, Ks, {
        memoryDetails: ws,
        memoryStep: Us
      }));
      (0, AT.showCrash)(ss, Qs, Ks, {
        memoryDetails: ws,
        memoryStep: Us
      })
    }

    function xH(ss) {
      var Qs, fs;
      let {
        text: Ts,
        reload: ws,
        stillBlocked: Ds
      } = ss;
      if (Iv) return;
      Iv = !0, (0, cT.W)(), null === (Qs = YF) || void 0 === Qs || Qs.abort(), YF = null, ND.e.release();
      const Ks = Jv ? null !== (fs = Ts.cancel) && void 0 !== fs ? fs : "general:back" : null;
      !async function(ss, Qs, fs) {
        let Ts = ss;
        for (; await tQ(Ts) && Qs;) {
          if (null === fs || Of(!1) || Of(!0)) return void(0, BQ.h)();
          Ts = fs
        }
        Jv && (0, BQ.g)("/")
      }({
        ...Ts,
        cancel: Ks
      }, ws, null === Ds ? null : {
        ...Ds,
        cancel: Ks
      })
    }

    function qH(ss, Qs) {
      const fs = performance.now();
      return !(fs - MF[ss] < wl) && (MF[ss] = fs, console.warn(`${zK} ${Qs}`), !0)
    }

    function mH(ss) {
      const {
        input: Qs,
        net: fs,
        worker: Ts
      } = ss.rings, ws = ss.optionsDropped, Ds = Qs.dropped + ws + fs.dropped + Ts.dropped + eF;
      Ds !== yF && qH("dropped", `${Ds} records dropped so far (input ${Qs.dropped}, options ${ws}, net ${fs.dropped}, worker ${Ts.dropped}, net-out ${eF})`) && (yF = Ds)
    }

    function iH() {
      var ss, Qs;
      const fs = (0, NT.c)();
      if (null === fs) return null;
      const Ts = (0, LT.o)(fs);
      return {
        ...Ts,
        horizontal: Math.min(Ts.horizontal, null !== (ss = null === (Qs = xl) || void 0 === Qs ? void 0 : Qs.shedDistanceInUse()) && void 0 !== ss ? ss : 1 / 0)
      }
    }
    const VH = new WeakSet;

    function EH(ss) {
      var Qs, fs;
      return {
        samples: PF ? Kv : null,
        sunShadows: ss,
        renderDistance: null !== (Qs = null === (fs = iH()) || void 0 === fs ? void 0 : fs.horizontal) && void 0 !== Qs ? Qs : null
      }
    }

    function zH(ss) {
      kF = ss, (0, cT.J)()
    }

    function YH() {
      var ss, Qs, fs;
      const Ts = iH();
      return {
        ...null === (ss = xl) || void 0 === ss ? void 0 : ss.pageKillSnapshot(),
        renderDistance: null !== (Qs = null === Ts || void 0 === Ts ? void 0 : Ts.horizontal) && void 0 !== Qs ? Qs : null,
        renderDistanceVertical: null !== (fs = null === Ts || void 0 === Ts ? void 0 : Ts.vertical) && void 0 !== fs ? fs : null,
        chunkCap: ml,
        budgetBasis: il,
        renderBackend: (0, dD.H)(),
        adPreload: hF,
        ...(0, GT.e)(kF)
      }
    }

    function gH() {
      var ss, Qs, fs, Ts;
      if (null === xl) return {};
      const ws = null !== (ss = null === (Qs = lv) || void 0 === Qs ? void 0 : Qs.canvas) && void 0 !== ss ? ss : null;
      return {
        ...xl.pageKillSnapshot(),
        renderBackend: (0, dD.H)(),
        canvasW: null !== (fs = null === ws || void 0 === ws ? void 0 : ws.width) && void 0 !== fs ? fs : null,
        canvasH: null !== (Ts = null === ws || void 0 === ws ? void 0 : ws.height) && void 0 !== Ts ? Ts : null,
        canvasMP: null === ws ? null : Math.round(ws.width * ws.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === ws ? null : Kv
      }
    }

    function bH(ss) {
      var Qs;
      console.info(`${zK} wasm memory at the session's end`, ss.details());
      const {
        wasmMainMiB: fs,
        wasmWorkersMiB: Ts,
        peakStoredChunks: ws
      } = ss.pageKillSnapshot(), Ds = navigator.deviceMemory;
      (0, Rf.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: fs,
        wasmWorkersMiB: Ts,
        peakStoredChunks: ws
      }, {
        client: "wasm",
        renderBackend: null !== (Qs = (0, dD.H)()) && void 0 !== Qs ? Qs : "none",
        os: (0, jT.getOperatingSystem)(),
        deviceMemory: String(null !== Ds && void 0 !== Ds ? Ds : "unreported")
      })
    }

    function WH(ss, Qs) {
      if (!ss.isStopped) try {
        Qs()
      } catch (fs) {
        ss.crash(Xf.w, fs)
      }
    }

    function XH() {
      return rl ??= fs.e(85).then((() => fs(55464))).catch((ss => {
        throw rl = null, ss
      })), rl
    }
    async function RH() {
      const {
        createWorldgenWorker: ss,
        worldgenWorkerReady: Qs
      } = await XH();
      return await Qs(), ss
    }

    function PH(ss) {
      var Qs;
      null === (Qs = rl) || void 0 === Qs || Qs.then(ss, (() => {}))
    }

    function oH() {
      return performance.now() - Math.max(lF, FF) >= Dl
    }

    function SH(ss) {
      const Qs = document.hidden || vF ? "all" : "budget";
      vF = !0;
      const fs = eH(ss, !1, Qs);
      var Ts;
      fs && (mH(ss), null === (Ts = xl) || void 0 === Ts || Ts.afterFrame());
      return fs
    }

    function sa(ss) {
      ss.isStopped || 0 === ss.rings.net.cursor || oH() && !SH(ss) || ss.rings.net.cursor > 0 && performance.now() - FF >= Dl / 2 && function(ss) {
        UF ??= setTimeout((() => {
          UF = null, sa(ss)
        }), Dl)
      }(ss)
    }

    function Qa(ss, Qs) {
      return async function(ss, Qs, fs) {
        let {
          stop: Ts,
          stillWanted: ws,
          beforeReload: Ds
        } = fs;
        const Ks = await (0, mw.o)(ss, {
          stillWanted: ws,
          beforeReload: async () => {
            Ts(), await Promise.all([(0, AT.flushCrashReports)(BQ.e), null === Ds || void 0 === Ds ? void 0 : Ds()])
          },
          reload: BQ.h
        });
        return Ks || Qs(), Ks
      }(ss, Qs, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: IH
      })
    }
    let fa = !1;

    function Ta() {
      return fa = !0, async function(ss, Qs, Ts) {
        const {
          gamePackSource: ws
        } = await fs.e(127).then((() => fs(43269)));
        await KH.packStep(ss, ((fs, Ds) => fs.packForGame(ss, ws(Qs), Ds, Ts)), Ts)
      }(...arguments)
    }

    function wa(ss) {
      ! function(ss, Qs) {
        ss((ss => {
          null === ss || void 0 === ss || ss.subscribe((ss => {
            let {
              pack: fs,
              gameSource: Ts
            } = ss;
            Qs(null === Ts || null === fs ? null : {
              pack: fs,
              source: "" === Ts ? null : Ts
            })
          }))
        }))
      }(TH, ss)
    }
    let Da = !1,
      Ka = null,
      la = !1,
      Fa = !1;

    function va() {
      var ss;
      Da || (Da = !0, LQ = (ss, Qs) => (0, nQ.A)(NQ.e.get().getCurrentLanguageCode(), ss, Qs), zv("play", HQ), (0, as.l)(new ca), ls.gameBridge.attach(QQ), Aa().catch((() => {})), (0, bs.u)((ss => {
        jQ(ss.setTextHost)
      })), ss = aa, gF.add(ss), function(ss) {
        for (const Qs of sF) ss(Qs);
        QF.add(ss)
      }((ss => {
        Ha(Ua[ss])
      })))
    }
    const Ua = {
      booted: Ds.h.INITIALISE_NOA,
      texturesIn: Ds.h.REGISTRATION,
      modelsIn: Ds.h.SETUP_LIFEFORMS
    };

    function Ha(ss) {
      Fs.k.oU("matchmakeAndPlayStepCompleted", {
        step: ss,
        totalSubSteps: 1
      })
    }

    function aa(ss) {
      if (!la) return;
      const {
        gameNameWithVariation: Qs,
        lobbyName: fs
      } = (0, as.e)();
      if (ss.code === Ts.e.serverUpdating.code) return (new ca).leaveLive(), void Oa(Qs, fs);
      is.c.leftGame(Qs, ss.code), Fs.k.oU("unwantedLeftGame", {
        reason: Ba(ss),
        requiresRefresh: ss.requiresRefresh,
        canReconnect: null !== ss.reconnect,
        automaticallyReconnect: ss.reconnecting,
        canPlayAgain: ss.canPlayAgain,
        gameNameWithVariation: Qs,
        lobbyName: fs
      }), (new ca).leaveLive()
    }

    function Ba(ss) {
      return null !== ss.reasonKey ? {
        translationKey: ss.reasonKey
      } : "gameOrPluginKick" === ss.name ? (0, JQ.d)(ss.reason) : `You have disconnected from the server.\n${ss.reason}`
    }

    function Oa(ss, Qs) {
      var Ts;
      Ts = (0, vs.v)(ss, Qs), Promise.resolve().then((() => fs(1672))).then((ss => {
        let {
          navigatePreserveSearch: Qs
        } = ss;
        Qs(Ts)
      })).catch((ss => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ss), (0, BQ.g)(Ts)
      }))
    }

    function Aa() {
      return Ka ??= Promise.all([fs.e(86), fs.e(90), fs.e(87), fs.e(88), fs.e(89), fs.e(106), fs.e(103), fs.e(313), fs.e(216), fs.e(287), fs.e(252), fs.e(235), fs.e(56)]).then((() => fs(43237))).then((ss => {
        try {
          ss.attachPlayGameSources()
        } catch (Qs) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Qs),
            function(ss) {
              kl.then((Qs => {
                null === Qs || Qs.isStopped || pv ? console.warn(`${zK} the play sources threw as they attached, after the client stopped`, ss) : pH({
                  site: WK,
                  error: ss,
                  header: null
                }, cl)
              }))
            }(Qs), Qs
        }
      }), (ss => {
        throw Ka = null, new bs.d(ss)
      })), Ka
    }
    async function Ma(ss, Qs) {
      va(), fa = !0, la = !0;
      let fs = {
          place: ss.place,
          matchedAt: ss.matchedAt
        },
        Ks = ss.place.gameNameWithVariation;
      const ls = (0, Hs.i)();
      let Fs = null;
      const vs = await Wv({
        matchmake: async () => {
          let Qs = fs;
          if (fs = null, null === Qs) {
            const fs = await ss.rematch();
            if (fs.isError()) throw Fs = fs.asError().forward(), new Error(fs.asError().message);
            Qs = {
              place: fs.getValue(),
              matchedAt: performance.now()
            }
          }
          Ks = Qs.place.gameNameWithVariation, await (0, As.e)();
          return {
            target: await (0, DQ.d)(ss.userContext, Qs.place, wH(), ls),
            matchedAt: Qs.matchedAt,
            freshMs: DQ.b
          }
        },
        pageReady: Aa,
        onFailure: (ss, Qs) => {
          null === Fs && function(ss, Qs) {
            (0, AT.reportPageJoinFailure)(ss, cl, Qs)
          }(ss, {
            sinceJoinStartMs: Qs,
            game: Ks
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ss.userContext.invalidateTrafficCode(),
        signal: Qs
      });
      switch (vs.kind) {
        case "joined":
          if (ls) {
            setTimeout((() => {
              ps.ready()
            }), 0);
            const {
              game: ss
            } = vs;
            (0, Hs.t)((() => {
              ss.endJoinAd() && ((0, Os.C)(), ps.adEnded())
            }))
          }
          return Fa || (Fa = !0, (0, qs.b)()), la ? (Ha(Ds.h.CONNECT_TO_GAME_SERVER), Ha(Ds.h.SHADER_PACK), function() {
            var ss, Qs;
            return null !== (ss = null === (Qs = Sl) || void 0 === Qs ? void 0 : Qs.runsInJoinedGame()) && void 0 !== ss && ss
          }() && (0, xs.g)(ss.userContext, Ks).catch((ss => {
            console.error("Failed to report the shader pack session", ss)
          })), function() {
            const ss = function() {
              var ss, Qs;
              return null !== (ss = null === (Qs = Sl) || void 0 === Qs ? void 0 : Qs.couldntRunInJoinedGame()) && void 0 !== ss ? ss : null
            }();
            null !== ss && (0, xs.d)(ss)
          }(), ws.d.value(void 0)) : Na("The server ended the game as it joined");
        case "failed":
          if (!vs.reloading) {
            if (null !== Fs) return Fs;
            if ((vs.error instanceof TQ.j || vs.error instanceof TQ.d) && vs.error.code === Ts.e.serverUpdating.code) {
              if (Qs.aborted) return Na("Left the game while it loaded");
              const {
                gameNameWithVariation: ss,
                lobbyName: fs
              } = (0, as.e)();
              return Oa(ss, fs), Na("The server is updating")
            }
            return vs.error instanceof aQ.d ? ws.d.errorWithCode(vs.error.messageKey, Ds.h.SHADER_PACK, {
              severity: "medium"
            }) : ws.d.errorWithCode(function(ss) {
              if (ss instanceof TQ.r || ss instanceof zs.g) return ss.message;
              if (ya(ss)) return (0, fQ.g)(ss.code, ss.serverText);
              return fQ.b
            }(vs.error), Ds.h.CONNECT_TO_GAME_SERVER, {
              error: ea(vs.error) ? vs.error : void 0,
              severity: na(vs.error),
              gameServerUnreachable: (0, wQ.e)(vs.error),
              joinFailure: (0, wQ.i)(vs.error),
              rematch: (0, Vs.d)(vs.error),
              gameRefused: (0, Es.d)(vs.error)
            })
          }
          return Na("Reloading into the new build");
        case "stopped":
          return Na("The game client stopped, and shows why");
        case "wQ":
          return Na("Left the game while it loaded")
      }
    }

    function ya(ss) {
      return ss instanceof TQ.j || ss instanceof TQ.d && "attach" !== ss.stage
    }

    function ea(ss) {
      return !(ss instanceof TQ.r) && !ya(ss) && void 0 === (0, wQ.e)(ss)
    }

    function na(ss) {
      return ya(ss) ? ss instanceof TQ.d && (0, fQ.e)(ss.code).requiresRefresh ? "medium" : "low" : ea(ss) || ss instanceof TQ.r ? "medium" : "low"
    }

    function Na(ss) {
      return ws.d.errorWithCode(ss, Ds.h.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        wQ: !0
      })
    }
    class ca {
      leave(ss) {
        if ((0, Ys.b)()) {
          var Qs, fs;
          if ((0, Ks.b)()) return;
          (0, Bs.b)(!0 === (null === (Qs = (0, Ys.k)()) || void 0 === Qs || null === (fs = Qs.currentViewer) || void 0 === fs ? void 0 : fs.unsavedChanges), ss)
        } else this.leaveLive()
      }
      leaveLive() {
        var ss;
        fa && (null === (ss = wH()) || void 0 === ss || ss.endGamePack());
        if (!la) return;
        la = !1, (0, ms.f)();
        try {
          var Qs;
          null === (Qs = (0, bs.s)()) || void 0 === Qs || Qs.clearWasmCameraScreen()
        } catch (Ts) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Ts)
        }
        const {
          gameNameWithVariation: fs
        } = (0, as.e)();
        try {
          vU()
        } finally {
          (0, as.m)({
            websocketUrl: null
          }), Fs.k.oU("leaveGame", {
            gameNameWithVariation: fs
          }), (0, Us.N)()
        }
      }
      isReplay() {
        return (0, Ys.b)()
      }
    }
  },
  43177: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      g: () => Ts,
      i: () => ls,
      l: () => Ks
    });
    const Ts = 12e4,
      ws = 3e4,
      Ds = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ss => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ss), () => {
          document.removeEventListener("visibilitychange", ss)
        })
      };

    function Ks(ss) {
      return `it sent no start within ${Math.round(ss)} ms`
    }
    class ls {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ds;
        this.timeoutMs = ss, this.onTimeout = Qs, this.now = fs, this.visibility = Ts, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Ts.listen((() => {
          this.onVisibility()
        })), Ts.hidden() || this.next()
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
        const Qs = Math.min(ss, 5e3);
        this.step = {
          at: this.now(),
          ms: Qs
        }, this.arm(Qs, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ss, Qs) {
        this.timer = setTimeout((() => {
          this.timer = null, Qs()
        }), ss)
      }
    }
  },
  41804: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls
    });
    var Ts = fs(351),
      ws = fs(1132);
    const Ds = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Ks = new Set(["creativeFlat", "skyGrid"]);

    function ls(ss) {
      const Qs = (0, Ts.kc)(ss);
      return "greenville" === Qs ? !(0, Ts.ec)(ss) : "classic" !== Qs ? Ds.has(Qs) : !(0, ws.i)(ss) && !Ks.has((0, Ts.ec)(ss))
    }
  },
  39746: (ss, Qs, fs) => {
    function Ts(ss) {
      return "string" !== typeof ss || 2 !== ss.length && ":" !== ss[2] ? null : ss[0] + ss[1]
    }
    fs.d(Qs, {
      C: () => ys,
      b: () => ds,
      e: () => es,
      h: () => ks,
      j: () => Cs,
      k: () => hs,
      m: () => ls,
      o: () => Ks,
      p: () => Ds,
      q: () => Fs,
      u: () => rs,
      y: () => ns
    });
    const ws = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Ds(ss) {
      if (function(ss) {
          for (let Qs = 0; Qs < ws.length; Qs++)
            if (ss === ws[Qs]) return !0;
          return !1
        }(ss)) return !1;
      const Qs = Ts(ss);
      return "op" === Qs || "ep" === Qs || "wi" === Qs || "pp" === Qs || "fp:call" === ss || "fp:t" === ss
    }

    function Ks(ss) {
      return "fp" === Ts(ss) && !Ds(ss)
    }

    function ls(ss) {
      if ("string" !== typeof ss) return !1;
      return "o" === ss[0] && "p" === ss[1] && (2 === ss.length || ":" === ss[2]) || "fp:call" === ss || "2" === ss || "t" === ss || "a" === ss
    }

    function Fs(ss, Qs) {
      return `~${function(ss){return ss.length<2?ss:":"===ss[1]?ss[0]:ss[0]+ss[1]}(Qs)}~${ss}`
    }
    const vs = 200;

    function Us(ss) {
      let Qs = ss.length - 1;
      for (let fs = 0; fs < 2; fs++) {
        const fs = Qs;
        for (; Qs >= 0 && ss[Qs] >= "0" && ss[Qs] <= "9";) Qs--;
        if (Qs < 0 || Qs === fs || ":" !== ss[Qs]) return -1;
        Qs--
      }
      return Qs + 1
    }

    function Hs(ss) {
      return "unknown" === ss || Us(ss) >= 0
    }

    function as(ss, Qs) {
      return ss[Qs] >= "\ud800" && ss[Qs] <= "\udbff" && Qs + 1 < ss.length && ss[Qs + 1] >= "\udc00" && ss[Qs + 1] <= "\udfff" ? 2 : 1
    }

    function Bs(ss, Qs, fs) {
      return 2 === fs ? 4 : ss[Qs] <= "\x7f" ? 1 : ss[Qs] <= "\u07ff" ? 2 : 3
    }

    function Os(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      for (; Ts < Qs;) {
        const Qs = as(ss, Ts),
          ws = Bs(ss, Ts, Qs);
        if (ws > fs) break;
        fs -= ws, Ts += Qs
      }
      return Ts
    }

    function As(ss, Qs) {
      let fs = Qs + 8;
      if (Qs < ss.length && "-" === ss[Qs]) fs = Qs + 1;
      else
        for (let Ts = Qs; Ts < fs; Ts++)
          if (Ts >= ss.length || !(ss[Ts] >= "0" && ss[Ts] <= "9" || ss[Ts] >= "a" && ss[Ts] <= "f")) return -1;
      return fs < ss.length && " " === ss[fs] ? fs + 1 : -1
    }

    function Ms(ss, Qs) {
      const fs = As(ss, Qs),
        Ts = fs < 0 ? -1 : As(ss, fs);
      return Ts < 0 ? null : {
        script: fs,
        where: Ts
      }
    }

    function ys(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof ss) return "t";
      const fs = Ms(ss, 0);
      if (null === fs || ss.length - fs.where > vs) return "t";
      let Ts = "";
      for (let vs = fs.where; vs < ss.length; vs++) Ts += ss[vs];
      if (!Hs(Ts)) return "t";
      let ws = 2;
      for (let vs = 0; vs < ss.length;) {
        const Qs = as(ss, vs);
        ws += Bs(ss, vs, Qs), vs += Qs
      }
      if (ws <= Qs) return `t ${ss}`;
      const Ds = Us(ss),
        Ks = Qs - 2 - (ss.length - Ds);
      if (Ks < fs.where) return "t";
      const ls = Os(ss, Ds, Ks);
      let Fs = "t ";
      for (let vs = 0; vs < ls; vs++) Fs += ss[vs];
      for (let vs = Ds; vs < ss.length; vs++) Fs += ss[vs];
      return Fs
    }
    const es = 62;

    function ns(ss) {
      let Qs = "so:";
      const fs = Os(ss, ss.length, es - Qs.length);
      for (let Ts = 0; Ts < fs; Ts++) Qs += ss[Ts];
      return Qs
    }
    const Ns = "BABYLON ",
      cs = "DECODE ",
      Gs = "BABYLON@ ";

    function Cs(ss) {
      return ns(Ns + ss)
    }

    function ks(ss, Qs) {
      return ns(Gs + ss + " " + Qs)
    }

    function hs(ss) {
      return ns(cs + ss)
    }
    const Zs = "@",
      Ls = 5,
      ds = 2,
      ts = es - 8;

    function rs(ss, Qs, fs) {
      if ("string" !== typeof Qs || 0 === Qs.length) return 0;
      let Ts = 0;
      for (let Ds = 0; Ds < Qs.length && Ts < Ls; Ts++) Ds = Os(Qs, Qs.length, ts, Ds);
      let ws = 0;
      for (let Ds = 0; Ds < Ts; Ds++) {
        const Ks = Os(Qs, Qs.length, ts, ws);
        let ls = `so:${Zs}${ss}${Ds}${Ts} `;
        for (let ss = ws; ss < Ks; ss++) ls += Qs[ss];
        fs[Ds] = ls, ws = Ks
      }
      return Ts
    }
  },
  43110: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    const Ts = {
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
  40808: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(2454);
    const ws = ["none", "idle", "now"];

    function Ds() {
      const ss = () => (0, Ts.F)();
      return {
        memoryBytes: () => (0, Ts.B)().buffer.byteLength,
        reserveUpFront: Qs => ss().JH(Qs),
        reserveAhead: Qs => ss().LH(Qs),
        setCeiling: Qs => {
          ss().rH(Qs)
        },
        lowWater: () => ws[ss().MH()] ?? "none",
        stats: () => function(ss) {
          const Qs = new Uint32Array((0, Ts.B)().buffer, ss, 17),
            fs = ss => Qs[ss] ?? 0,
            ws = ss => ({
              upFront: fs(ss),
              ahead: fs(ss + 1),
              onDemandInFrame: fs(ss + 2),
              onDemand: fs(ss + 3)
            });
          return {
            memoryBytes: fs(0),
            initialBytes: fs(1),
            liveBytes: fs(2),
            peakLiveBytes: fs(3),
            headroomBytes: fs(4),
            unusedBytes: fs(5),
            ceilingBytes: fs(6),
            reservesRefused: fs(7),
            grows: ws(8),
            grownBytes: ws(12),
            allocationsRefused: fs(16)
          }
        }(ss().uH()),
        takeBallast: () => ss().IH(),
        takePressure: () => ss().pH()
      }
    }
  },
  6175: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      i: () => Ks,
      l: () => Ts,
      m: () => As,
      o: () => Hs,
      r: () => ws,
      u: () => Ds,
      v: () => vs,
      x: () => Us,
      y: () => as
    });
    const Ts = 5;

    function ws(ss) {
      return ss === Ts
    }

    function Ds(ss) {
      return [...ss.features]
    }
    const Ks = 262144,
      ls = 256,
      Fs = 256;

    function vs(ss) {
      if ("object" !== typeof ss || null === ss || Array.isArray(ss)) return "The pack has no files.";
      const Qs = [];
      for (const [fs, Ts] of Object.entries(ss)) {
        if ("string" !== typeof Ts) return `${fs} isn't text.`;
        Qs.push({
          path: fs,
          source: Ts
        })
      }
      return Qs.sort(((ss, Qs) => Hs(ss.path, Qs.path))),
        function(ss) {
          if (0 === ss.length) return "The pack has no .wgsl files.";
          if (ss.length > ls) return `The pack has more than ${ls} .wgsl files.`;
          const Qs = new Set;
          for (const {
              path: fs
            }
            of ss) {
            const ss = Bs(fs);
            if (null !== ss) return ss;
            if (Qs.has(fs)) return `The pack has two files at ${fs}.`;
            Qs.add(fs)
          }
          return as(ss) > Ks ? `The pack's .wgsl files are over ${Ks/1024} KB in total.` : null
        }(Qs) ?? Qs
    }

    function Us(ss) {
      const Qs = {};
      for (const fs of ss) Qs[fs.path] = fs.source;
      return Qs
    }

    function Hs(ss, Qs) {
      return ss < Qs ? -1 : ss > Qs ? 1 : 0
    }

    function as(ss) {
      const Qs = new TextEncoder;
      let fs = 0;
      for (const {
          source: Ts
        }
        of ss) fs += Qs.encode(Ts).byteLength;
      return fs
    }

    function Bs(ss) {
      if (!ss.toLowerCase().endsWith(".wgsl")) return `${ss} isn't a .wgsl file.`;
      if (ss.length > Fs) return `A file path is over ${Fs} characters.`;
      if (ss.includes("\\") || /[\u0000-\u001f]/.test(ss)) return `${ss} isn't a valid file path.`;
      return ss.split("/").some((ss => "" === ss || "." === ss || ".." === ss)) ? `${ss} isn't a valid file path.` : null
    }
    const Os = /^(.*)\[rot\[([1-4])$/;

    function As(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Ts = new Map;
      Qs.forEach(((ss, Qs) => {
        let {
          numAnimStates: fs,
          animStartIdx: ws
        } = ss;
        for (let Ds = 1; Ds < fs; Ds++) Ts.set(ws + Ds - 1, Qs)
      }));
      const ws = Object.entries(ss),
        Ds = new Map;
      for (const [As, Ms] of ws) {
        const ss = Os.exec(As);
        "1" === ss?.[2] && Ds.set(ss[1], Ms + 1)
      }
      const Ks = ss => {
          const Qs = Os.exec(ss);
          return Qs && Ds.has(Qs[1]) ? {
            root: Qs[1],
            rotation: Number(Qs[2]) - 1
          } : null
        },
        ls = new Set(ws.map((ss => {
          let [Qs] = ss;
          return Ks(Qs)?.root ?? Qs
        }))),
        Fs = (ss, fs) => {
          const Ts = ss.replace(/_?0$/, "");
          return (Qs[fs]?.numAnimStates ?? 0) > 1 && !ls.has(Ts) ? Ts : ss
        },
        vs = new Map;
      for (const [Os, As] of ws) vs.set(As, Fs(Ks(Os)?.root ?? Os, As));
      const Us = ws.reduce(((ss, Qs) => {
          let [, fs] = Qs;
          return Math.max(ss, fs + 1)
        }), 0),
        Hs = Array.from({
          length: Us
        }, ((ss, Qs) => ({
          id: Qs + 1,
          rotation: 0
        }))),
        as = new Map,
        Bs = new Map;
      for (const [Os, As] of ws) {
        const ss = Ks(Os),
          Qs = Ts.get(As);
        if (void 0 !== Qs) {
          const fs = vs.get(Qs);
          Bs.set(Os, {
            name: Os,
            texture: fs,
            kind: "frame"
          }), ss && !Bs.has(ss.root) && Bs.set(ss.root, {
            name: ss.root,
            texture: fs,
            kind: "frame"
          });
          continue
        }
        const fs = vs.get(As),
          ws = ss?.root ?? Os;
        if (fs !== ws && Bs.set(ws, {
            name: ws,
            texture: fs,
            kind: "frame"
          }), ss) {
          const Qs = Ds.get(ss.root);
          Hs[As] = {
            id: Qs,
            rotation: ss.rotation
          }, as.set(fs, Qs), Bs.set(Os, {
            name: Os,
            texture: fs,
            kind: "rotation"
          })
        } else as.set(fs, As + 1)
      }
      for (const Os of as.keys()) Bs.delete(Os);
      for (const [Os, As] of fs) {
        const ss = as.get(As);
        void 0 === ss || as.has(Os) || (as.set(Os, ss), Bs.delete(Os))
      }
      return {
        named: [...as].sort(((ss, Qs) => {
          let [fs] = ss, [Ts] = Qs;
          return fs < Ts ? -1 : fs > Ts ? 1 : 0
        })).map((ss => {
          let [Qs, fs] = ss;
          return {
            name: Qs,
            id: fs
          }
        })),
        aliases: [...Bs.values()],
        layers: Hs
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);