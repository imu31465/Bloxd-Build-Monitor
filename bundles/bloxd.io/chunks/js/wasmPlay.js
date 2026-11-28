export const id = 76;
export const ids = [76, 138, 139, 159];
export const modules = {
  41211: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      f: () => qt
    });
    const dt = "The world isn't loaded, so no blocks can be seen.",
      qt = "The world isn't loaded, so nothing in it can be seen."
  },
  5475: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt
    });
    var dt = bt(16),
      qt = bt(19),
      Kt = bt(1328),
      Wt = bt(3942);
    const Dt = 3e4,
      Qt = 1e3;

    function Ct() {
      return "visible" === document.visibilityState && "inGame" === dt.e.get("gameState") && (0, Kt.z)()
    }

    function Jt(tt, jt) {
      (0, Wt.t)() || function(tt, jt, bt) {
        let dt = 0;
        const qt = setInterval((() => {
          jt() && (dt += Qt, dt >= tt && (clearInterval(qt), bt()))
        }), Qt)
      }(Dt, Ct, (() => {
        jt().then((() => {
          tt(`saved for the player after ${Dt/1e3} s of play`), (0, Wt.B)(), qt.k.kC("chat", {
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
  35302: (tt, jt, bt) => {
    function dt(tt, jt) {
      return 0 === tt.length ? 0 : tt[Math.min(tt.length - 1, Math.floor(jt * tt.length))]
    }

    function qt(tt) {
      return tt.toFixed(1)
    }
    bt.d(jt, {
      e: () => qt,
      f: () => dt
    })
  },
  39442: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Ct,
      g: () => Jt,
      k: () => zt,
      o: () => Rt,
      s: () => it
    });
    var dt = bt(5475),
      qt = bt(35302),
      Kt = bt(3942);
    const Wt = 20,
      Dt = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "EJ", "jobMs"];

    function Qt(tt) {
      return [...tt].sort(((tt, jt) => tt - jt))
    }
    const Ct = [];

    function Jt(tt, jt, bt) {
      return `${tt},${jt},${bt}`
    }
    class Vt {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(tt, jt) {
        var bt;
        const dt = null !== (bt = this.pending.get(tt)) && void 0 !== bt ? bt : [];
        dt.push({
          editAt: jt,
          meshJobId: 0
        }), this.pending.set(tt, dt)
      }
      frame(tt) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, tt - this.lastFrameAt)), this.lastFrameAt = tt, this.frames++, tt - this.windowStart >= 1e3 && this.summarise(tt)
      }
      sent(tt, jt, bt, dt, qt, Kt, Wt) {
        this.jobs.set(jt, {
          sentAt: Wt,
          receivedAt: 0,
          ahead: bt,
          inFlight: dt,
          EJ: qt,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, bt), this.maxCapacity = Math.max(this.maxCapacity, qt);
        for (const Qt of null !== (Dt = this.pending.get(tt)) && void 0 !== Dt ? Dt : []) {
          var Dt;
          Kt.includes(Qt.meshJobId) || (Qt.meshJobId = jt)
        }
      }
      received(tt, jt, bt) {
        const dt = this.jobs.get(tt);
        void 0 !== dt && (this.roundTrips.push(bt - dt.sentAt), dt.receivedAt = bt, dt.jobMs = jt)
      }
      failed(tt) {
        this.jobs.delete(tt)
      }
      reassign(tt, jt, bt) {
        this.jobs.delete(jt);
        for (const qt of null !== (dt = this.pending.get(tt)) && void 0 !== dt ? dt : []) {
          var dt;
          qt.meshJobId === jt && (qt.meshJobId = bt)
        }
      }
      applied(tt, jt, bt) {
        const dt = this.jobs.get(jt);
        this.jobs.delete(jt), void 0 !== dt && this.show(tt, dt, bt, (tt => tt.meshJobId === jt))
      }
      emptied(tt, jt) {
        const bt = {
          sentAt: jt,
          receivedAt: jt,
          ahead: 0,
          inFlight: 0,
          EJ: 0,
          jobMs: 0
        };
        this.show(tt, bt, jt, (() => !0))
      }
      show(tt, jt, bt, dt) {
        const qt = this.pending.get(tt);
        if (!qt) return;
        const Kt = qt.filter((qt => !dt(qt) || (this.record(tt, qt.editAt, jt, bt), !1)));
        Kt.length > 0 ? this.pending.set(tt, Kt) : this.pending.delete(tt)
      }
      KJ(tt) {
        this.reported += tt, this === It && this.reported >= Wt && null !== Tt && (Tt(), Tt = null)
      }
      record(tt, jt, bt, dt) {
        const qt = {
          totalMs: dt - jt,
          slotMs: bt.sentAt - jt,
          workerMs: bt.receivedAt - bt.sentAt,
          applyMs: dt - bt.receivedAt,
          ahead: bt.ahead,
          inFlight: bt.inFlight,
          EJ: bt.EJ,
          jobMs: bt.jobMs
        };
        if (this.edits[this.nextEdit] = qt, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(qt.totalMs), this.KJ(1), qt.totalMs < 100 || ++this.outliers > 5) return;
        const Wt = tt => Math.round(tt);
        (0, Kt.k)("remesh", `slow edit (${tt}) shown in ${Wt(qt.totalMs)} ms: slot ${Wt(qt.slotMs)}, worker ${Wt(qt.workerMs)} (${qt.ahead} ahead, ${qt.inFlight}/${qt.EJ} in flight; job ${Wt(qt.jobMs)}), apply ${Wt(qt.applyMs)}`)
      }
      summarise(tt) {
        const jt = (tt - this.windowStart) / 1e3;
        for (const [bt, dt] of this.pending) {
          const jt = dt.filter((jt => tt - jt.editAt <= 1e4));
          this.gaveUp += dt.length - jt.length, this.KJ(dt.length - jt.length), jt.length > 0 ? this.pending.set(bt, jt) : this.pending.delete(bt)
        }
        for (const [bt, dt] of this.jobs) tt - dt.sentAt > (dt.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(bt);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const tt = Qt(this.roundTrips),
            bt = Qt(this.windowEdits),
            dt = Math.max(0, this.outliers - 5);
          (0, Kt.k)("remesh", `${Math.round(this.frames/jt)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,qt.f)(tt,.5))} max ${Math.round((0,qt.f)(tt,1))} ms | ${bt.length} edits shown, p50 ${Math.round((0,qt.f)(bt,.5))} max ${Math.round((0,qt.f)(bt,1))} ms${dt>0?`, ${dt} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = tt, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const tt = Dt.map((tt => {
          const jt = Qt(this.edits.map((jt => jt[tt])));
          return `${tt}: p50 ${Math.round((0,qt.f)(jt,.5))} p90 ${Math.round((0,qt.f)(jt,.9))} max ${Math.round((0,qt.f)(jt,1))}`
        }));
        return [`${this.edits.length} edits`, ...tt].join("\n")
      }
      dump() {
        const tt = this.edits.map((tt => Dt.map((jt => Math.round(10 * tt[jt]) / 10)).join(",")));
        return [this.stats(), Dt.join(","), ...tt].join("\n")
      }
    }
    class pt {
      constructor(tt, jt) {
        this.log = tt, this.BV = jt
      }
      edit(tt, jt, bt) {
        const [dt, qt, Kt] = this.BV.OJ.sqt(tt, jt, bt), Wt = this.BV.OJ.nT.oT(dt, qt, Kt);
        Wt && Wt.IT && this.log.edit(Jt(dt, qt, Kt), performance.now())
      }
      sent(tt, jt, bt, dt, qt) {
        this.log.sent(Jt(tt.i, tt.j, tt.k), jt, bt, dt, qt, Ct, performance.now())
      }
      received(tt) {
        this.log.received(tt.meshJobId, tt.jobMs, performance.now())
      }
      failed(tt) {
        this.log.failed(tt)
      }
      applied(tt, jt) {
        this.log.applied(Jt(tt.i, tt.j, tt.k), jt, performance.now())
      }
    }
    let It = null,
      Tt = null,
      nt = !1,
      ot = null;

    function rt() {
      return new Promise((tt => {
        null !== It && It.reported >= Wt ? tt() : Tt = tt
      }))
    }

    function it() {
      const tt = new Vt;
      return It = tt, (0, Kt.i)("remesh", (() => tt.dump())), (0, Kt.d)("remeshStats", (() => {
        console.log(tt.stats())
      })), nt || (nt = !0, (0, dt.b)((tt => {
        (0, Kt.k)("remesh", tt)
      }), rt)), tt
    }

    function Rt(tt) {
      const jt = it();
      ot = new pt(jt, tt), tt.ZN.meshProbe = ot, tt.on("beforeRender", (() => {
        jt.frame(performance.now())
      }))
    }

    function zt(tt, jt, bt) {
      var dt;
      null === (dt = ot) || void 0 === dt || dt.edit(tt, jt, bt)
    }
  },
  35330: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    const dt = new Set(["chunkBorders"])
  },
  38250: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      g: () => dt
    });
    const dt = 3,
      qt = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  35510: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      e: () => qt,
      g: () => Vt
    });
    var dt = bt(1653);

    function qt(tt) {
      var jt;
      return {
        ...Dt.store,
        yaw: Dt.store.yaw + (null !== (jt = dt.c[tt].previewYaw) && void 0 !== jt ? jt : 0)
      }
    }
    const Kt = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Wt = {
        ...Kt,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Dt = {
        player: Kt,
        store: Wt,
        showcase: {
          ...Wt,
          target: [0, 1.9, 0]
        }
      };

    function Qt(tt, jt) {
      tt instanceof Promise ? tt.then(jt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : jt(tt)
    }
    class Ct {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Qt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var jt;
        this.view = tt, null === (jt = this.opened) || void 0 === jt || jt.show(tt)
      }
      resize(tt, jt) {
        var bt;
        this.size = {
          width: tt,
          height: jt
        }, null === (bt = this.opened) || void 0 === bt || bt.resize(tt, jt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Jt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), Qt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, jt;
        return null !== (tt = null === (jt = this.opened) || void 0 === jt ? void 0 : jt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, jt) {
        var bt;
        null === (bt = this.opened) || void 0 === bt || bt.setCosmetic(tt, jt)
      }
      setNametag(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.setNametag(tt)
      }
      playEmote(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.playEmote(tt)
      }
      setOrbit(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      async untilDrawn(tt) {
        var jt;
        await this.ready, await (null === (jt = this.opened) || void 0 === jt ? void 0 : jt.untilDrawn(tt))
      }
      resize(tt, jt) {
        var bt;
        this.size = {
          width: tt,
          height: jt
        }, null === (bt = this.opened) || void 0 === bt || bt.resize(tt, jt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const Vt = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(tt) {
        return new Ct(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Ct(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Ct(this.current().openMobLineup(tt))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(tt, jt) {
        return new Jt(this.current().openCharacter(tt, jt))
      }
    }
  },
  5966: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt.g,
      g: () => qt,
      i: () => dt.m
    });
    var dt = bt(5970);
    const qt = [!1, !0].flatMap((tt => ["terrain", "liquid", "model"].map((jt => ({
      strict: tt,
      program: jt
    })))))
  },
  40710: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      ShaderPackPage: () => Qt,
      harnessShaderPackMode: () => pt,
      setHarnessUrlShaderPack: () => Vt,
      shaderPackPage: () => Jt
    });
    var dt = bt(75),
      qt = bt(27),
      Kt = (bt(4714), bt(5966), bt(4710)),
      Wt = bt(7629);
    bt(7588);
    const Dt = {
      status: "none"
    };
    class Qt {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
      }
      preload() {
        if (null === this.stored) {
          if ((0, Kt.i)(dt.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), Ct().then((tt => {
            tt && qt.f.removeItem(Kt.c)
          })), this.stored;
          this.prefetchHint() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, Kt.g)(dt.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const tt = await this.load();
        return "active" === tt.status ? tt.pack : null
      }
      load() {
        return this.pagePack ??= this.read().catch((tt => (console.error("Failed to load the shader pack", tt), Dt))).then((tt => (this.resolved ??= tt, tt))), this.pagePack
      }
      hasNone() {
        var tt;
        return "none" === (null === (tt = this.resolved) || void 0 === tt ? void 0 : tt.status)
      }
      block(tt) {
        this.resolved = {
          status: "blocked",
          messageKey: tt,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      compiler() {
        return this.compiling ??= Promise.all([bt.e(91), bt.e(157), bt.e(163)]).then((() => bt(54114))).then((tt => (tt.prefetchCompiler(), tt))), this.compiling
      }
      async readStored() {
        const tt = await Ct();
        return tt && this.compiler().then((tt => tt.reconcileHint())).catch((tt => {
          console.error("Failed to correct the shader pack hint", tt)
        })), tt
      }
      async read() {
        const tt = await this.preload();
        return tt ? (await this.compiler()).compilePagePack(tt) : Dt
      }
    }
    async function Ct() {
      if (!(0, Kt.j)(dt.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const tt = await (0, Wt.h)(!0);
        return tt || qt.f.setItem(Kt.c, !1), tt
      } catch (tt) {
        return console.error("Failed to read the stored shader pack", tt), qt.f.removeItem(Kt.c), null
      }
    }
    const Jt = new Qt;

    function Vt(tt, jt) {}

    function pt() {
      return null
    }
  },
  40747: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Vt,
      f: () => pt
    });
    var dt = bt(142),
      qt = bt(175),
      Kt = bt(1585),
      Wt = bt(1908),
      Dt = bt(1590),
      Qt = bt(37959),
      Ct = bt(684),
      Jt = bt(40710);

    function Vt(tt) {
      (0, Wt.reportClientError)("matchmake_failed", tt, dt.k[dt.k.SHADER_PACK])
    }
    async function pt(tt, jt) {
      var bt;
      const dt = null === (bt = await Jt.shaderPackPage.preload()) || void 0 === bt ? void 0 : bt.listing,
        Wt = (0, Qt.d)();
      dt && null !== Wt && await Dt.c.reportShaderPackSession(tt, {
        packId: dt.packId,
        sourceHash: dt.sourceHash,
        game: (0, Kt.h)(jt, qt.z, "other"),
        playSessionId: Wt,
        visitSessionId: (0, Ct.getVisitSessionId)()
      })
    }
  },
  7629: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      h: () => Kt
    });
    var dt = bt(27);
    const qt = "shaderPack";
    async function Kt() {
      var tt;
      let jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (tt = await dt.e.getItem(qt, jt)) && void 0 !== tt ? tt : null
    }
  },
  7588: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      loadShaderPackTextures: () => Wt,
      shaderPackTextures: () => Dt
    });
    var dt = bt(5970);
    let qt = null,
      Kt = null;

    function Wt() {
      return Kt ??= Promise.all([bt.e(85), bt.e(126)]).then((() => bt(42323))).then((tt => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: jt,
          textureNameToIndex: bt,
          textureAnimationData: Kt
        } = tt;
        return qt ??= (0, dt.i)(bt, Kt, jt), qt
      })), Kt
    }

    function Dt() {
      if (null === qt) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return qt
    }
  },
  40524: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt
    });
    var dt = bt(19),
      qt = bt(1328),
      Kt = bt(2461);
    const Wt = "Reconnecting";
    class Dt {
      constructor(tt) {
        this.hooks = tt, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = tt => {
          tt.persisted || this.leave()
        }, this.controller = new Kt.i((jt => tt.reconnect(jt)), {
          isSessionLive: () => !this.ended && tt.isLive(),
          onPhaseChanged: tt => {
            this.onPhaseChanged(tt)
          },
          onReconnected: jt => {
            tt.onReconnected(jt)
          },
          onGaveUp: jt => {
            !this.ended && tt.isLive() && tt.onGaveUp(this.sessionBased, jt)
          }
        })
      }
      onInitialInfo(tt, jt) {
        this.graceMs = tt, this.sessionBased = jt
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(tt) {
        this.ended || this.controller.onConnectionLost(tt, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const tt = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          jt = this.controller.heldToken;
        this.end(), tt && "" !== jt && this.hooks.releaseSeat(jt)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(tt) {
        const jt = (0, Kt.w)(tt);
        jt !== this.stopped && (this.stopped = jt, this.hooks.freeze(jt));
        const bt = "frozen" === tt || "resuming" === tt && this.frozen;
        bt && !this.frozen ? (0, qt.v)(Wt, {
          overridesPause: !0
        }) : !bt && this.frozen && (0, qt.s)(Wt), this.frozen = bt, this.setListening("connected" !== tt), dt.k.kC(Kt.v, bt ? "frozen" : tt)
      }
      setListening(tt) {
        tt !== this.listening && (this.listening = tt, tt ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  40527: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    class dt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = tt, this.now = jt, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          const tt = this.now(),
            jt = tt - this.lastCheckAt <= 2e3;
          this.lastCheckAt = tt;
          const bt = "visible" === document.visibilityState;
          !bt || jt && this.wasVisible || (this.resumedAt = tt), this.wasVisible = bt, bt && tt - this.lastHeardAt > 12e3 && tt - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = jt(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  35396: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt
    });
    var dt = bt(1344);

    function qt() {
      var tt, jt;
      return null !== (tt = null === (jt = screen.orientation) || void 0 === jt ? void 0 : jt.type) && void 0 !== tt ? tt : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Kt = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && qt() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = qt(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, dt.zT)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const tt of this.resizers) tt()
          }
        }), 1e3)
      }
      heldSizer(tt) {
        let jt = !1;
        return () => {
          if (jt && this.isHeld()) return null;
          const bt = tt();
          return jt ||= null !== bt, bt
        }
      }
      onRelease(tt) {
        return this.resizers.add(tt), () => {
          this.resizers.delete(tt)
        }
      }
    }
  },
  10145: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      g: () => qt
    });
    let dt = Promise.resolve();

    function qt(tt) {
      dt = tt
    }

    function Kt() {
      return dt
    }
  },
  40736: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    let dt = !1;
    async function qt(tt, jt) {
      if (!dt) {
        dt = !0;
        try {
          const [{
            reloadBloxd: dt
          }, {
            NotificationProvider: qt
          }] = await Promise.all([Promise.resolve().then((() => bt(1880))), Promise.resolve().then((() => bt(1461)))]);
          if (!tt || !0 === await qt.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void dt(jt)
        } catch (qt) {
          console.error("Leaving the replay failed", qt)
        }
        dt = !1
      }
    }
  },
  40542: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      g: () => Jt
    });
    var dt = bt(1849),
      qt = bt(182),
      Kt = bt(1819),
      Wt = bt(1934),
      Dt = bt(1215),
      Qt = bt(1145);
    async function Ct(tt, jt) {
      return function(tt) {
        return "object" === typeof tt && null !== tt && tt.code === qt.b.VpnIp.code
      }(jt) && function(tt) {
        return Kt.c.supports("appCheck") && tt.isLoggedIn() && !tt.hasTriedAppAttestation()
      }(tt) && await async function(tt) {
        try {
          const {
            token: jt
          } = await (0, Wt.b)(), {
            "3PSIDMCPP": bt
          } = await (0, Qt.postJsonWithMetricsCookiesAndJsonResponse)(`${Dt.clientSideServerUrls.indexUrl}/index/app-attestation`, {
            appCheckToken: jt
          }, {
            retries: 0
          }, tt.getMetricsCookies());
          return tt.setAppAttestedAuthJwt(bt), !0
        } catch (jt) {
          return jt instanceof dt.c && "failed" === jt.code ? (console.warn("The app couldn't get an App Check token:", jt), tt.markAppAttestationTried()) : console.error("Failed to attest the app:", jt), !1
        }
      }(tt)
    }
    async function Jt(tt, jt) {
      try {
        return await jt()
      } catch (bt) {
        if (!await Ct(tt, bt)) throw bt
      }
      return jt()
    }
  },
  42817: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt,
      f: () => Ct,
      h: () => Qt
    });
    var dt = bt(1893);
    const qt = 33177600,
      Kt = 3e4;
    let Wt = !1;

    function Dt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Dt = 1,
        type: Qt = "image/png",
        quality: Ct
      } = dt;
      return tt.oJ() ? Wt ? Promise.reject(new Error("A screenshot is already being taken")) : (Wt = !0, new Promise(((dt, Jt) => {
        let Vt, pt = 2,
          It = null;
        const Tt = () => {
          var jt;
          Wt = !1, null === (jt = It) || void 0 === jt || jt(), clearTimeout(Vt);
          try {
            tt.restoreSize()
          } catch (bt) {
            console.error("A screenshot couldn't size the canvas back", bt)
          }
        };
        Vt = setTimeout((() => {
          Tt(), Jt(new Error("No frame was drawn to capture"))
        }), Kt);
        try {
          const dt = function(tt, jt, bt) {
            const dt = Math.max(1, tt),
              Kt = Math.max(1, jt),
              Wt = Math.min(1, bt / Math.max(dt, Kt), Math.sqrt(qt / (dt * Kt)));
            return {
              width: Math.max(1, Math.floor(dt * Wt)),
              height: Math.max(1, Math.floor(Kt * Wt))
            }
          }(jt, bt, tt.maxTextureSize);
          tt.resize(dt.width, dt.height, Dt * dt.width / Math.max(1, jt))
        } catch (nt) {
          return Tt(), void Jt(nt)
        }
        It = tt.onFrameDrawn((() => {
          if (pt--, pt > 0) return;
          const {
            canvas: jt
          } = tt, bt = {
            width: jt.width,
            height: jt.height
          };
          try {
            jt.toBlob((tt => {
              tt ? dt({
                blob: tt,
                ...bt
              }) : Jt(new Error("The canvas gave no image"))
            }), Qt, Ct)
          } catch (nt) {
            Jt(nt)
          } finally {
            Tt()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function Qt(tt) {
      return tt.oJ() ? new Promise(((jt, bt) => {
        let dt;
        const qt = tt.onFrameDrawn((() => {
          qt(), clearTimeout(dt), createImageBitmap(tt.canvas).then(jt, bt)
        }));
        dt = setTimeout((() => {
          qt(), bt(new Error("No frame was drawn to take"))
        }), Kt)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function Ct(tt, jt, bt) {
      try {
        const qt = await Dt(tt, jt, bt);
        (0, dt.e)(qt.blob, `bloxd-screenshot-${qt.width}x${qt.height}-${Date.now()}.png`)
      } catch (qt) {
        console.error("Error taking screenshot:", qt)
      }
    }
  },
  39176: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    const dt = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null
    }
  },
  40534: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      c: () => Jt
    });
    var dt = bt(182),
      qt = bt(1955),
      Kt = bt(1226),
      Wt = bt(10105);
    const Dt = [250, 500, 1e3, 2e3, 1250],
      Qt = 406;

    function Ct(tt) {
      if ("object" !== typeof tt || null === tt) return !1;
      const {
        code: jt,
        message: bt
      } = tt, qt = dt.b.duplicateLobbyNameError;
      return (jt === qt.code || jt === Qt) && (bt === qt.text || bt === qt.text + dt.j)
    }
    async function Jt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qt.b;
      for (let qt = 0;; qt++) {
        let Wt;
        (0, Kt.t)(jt);
        try {
          return await tt()
        } catch (dt) {
          if (Wt = Dt[qt], void 0 === Wt || !Ct(dt)) throw dt
        }
        await bt(Wt, jt)
      }
    }
    const Vt = new Set([dt.b.duplicateLobbyNameError.code, dt.b.lobbyCantBeCreated.code, dt.b.roomDisposedEarlyError.code, dt.b.roomDisposedLateError.code, dt.b.serverRoomLimitReached.code]);

    function pt(tt) {
      if (Ct(tt)) return !0;
      const jt = (0, Wt.f)(tt);
      return "number" === typeof jt && Vt.has(jt)
    }
  },
  10097: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      d: () => Qt
    });
    var dt = bt(348);

    function qt(tt) {
      if (!tt.startsWith("{")) return tt;
      let jt;
      try {
        jt = JSON.parse(tt)
      } catch {
        return tt
      }
      return function(tt) {
        if (null === (0, dt.Ne)(tt)) return !1;
        const {
          params: jt
        } = tt;
        return void 0 === jt || "object" === typeof jt && null !== jt && Object.values(jt).every((tt => "string" === typeof tt))
      }(jt) ? jt : tt
    }
    var Kt = bt(1204),
      Wt = bt(1274);

    function Dt(tt) {
      return (0, Kt.D)(Wt.g.get().getCurrentLanguageCode(), tt.translationKey, tt.params)
    }

    function Qt(tt) {
      const jt = qt(tt);
      return "string" === typeof jt ? jt : Dt(jt)
    }

    function Ct(tt) {
      const jt = qt(tt);
      return "string" === typeof jt ? jt : Dt({
        translationKey: "moderation:kicked",
        params: {
          reason: Dt(jt)
        }
      })
    }
  },
  40665: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(331),
      qt = bt(111),
      Kt = bt(27);

    function Wt() {
      Kt.f.setItem(dt.Rb, Kt.f.getItem(dt.Rb) + 1), (0, qt.is99NightsCrazyGamesBundle)() && Kt.f.setItem(dt.Ob, Kt.f.getItem(dt.Ob) + 1)
    }
  },
  37951: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => lt,
      f: () => Bt
    });
    var dt = bt(1076),
      qt = bt(193),
      Kt = bt(345),
      Wt = bt(651),
      Dt = bt(348),
      Qt = bt(1085),
      Ct = bt(670),
      Jt = bt(704),
      Vt = bt(5274),
      pt = bt(75),
      It = bt(111),
      Tt = bt(1880),
      nt = bt(92),
      ot = bt(37959),
      rt = bt(27),
      it = bt(684),
      Rt = bt(655),
      zt = bt(37968);

    function lt() {
      var tt, jt;
      return [...null !== (tt = navigator.languages) && void 0 !== tt ? tt : [null !== (jt = navigator.language) && void 0 !== jt ? jt : "none"], "EN-gb"]
    }

    function Bt(tt, jt, bt, Bt, Yt) {
      const Nt = (0, dt.m)(jt) ? (0, dt.q)(jt) : null,
        vt = tt.isLoggedIn() && void 0 !== (0, qt.d)(Kt.m, It.siteUsed) ? (0, Rt.f)() : null,
        Ot = {
          cookies: (0, Tt.getAllCookiesForGameNameWithVariation)(jt),
          isMobile: (0, pt.isMobile)(),
          isUsingCustomGameTexturePack: null !== Nt && Yt(Nt),
          generalCookies: {
            joinDiscord: !!rt.f.getItem("DiscordPressed"),
            newGo: Vt.b,
            ...tt.getMetricsCookies(),
            trafficCode: Bt,
            compliance: pt.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, pt.getBrowserName)(),
            version: (0, pt.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, pt.getPlatformType)(),
            deviceType: (0, nt.b)()
          },
          isLoggedIn: tt.isLoggedIn(),
          lobbyName: bt,
          languages: lt(),
          version: Wt.c,
          siteUsed: It.siteUsed,
          subsiteUsed: It.subsiteUsed,
          playSessionId: (0, ot.h)(jt),
          visitSessionId: (0, it.getVisitSessionId)(),
          clientReason: Ct.u.reason,
          budgetBasis: (0, zt.j)(),
          ...null !== Jt.o && {
            diagClaim: Jt.o.claimId
          },
          ...null !== vt && {
            webGpuLoss: vt
          }
        };
      return null !== Nt && (0, Dt.Mc)(Nt) ? (Ot.lobbyName = (0, dt.i)(Nt, (0, dt.p)(jt), bt), {
        roomName: `classic_${Qt.i}`,
        joinOptions: Ot
      }) : {
        roomName: jt,
        joinOptions: Ot
      }
    }
  },
  35355: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      f: () => qt
    });
    let dt = null;

    function qt() {
      dt = performance.now()
    }

    function Kt() {
      return dt
    }
  },
  40560: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => It,
      d: () => pt
    });
    const dt = "ue:",
      qt = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      Kt = "[A-Za-z0-9]{1,24}",
      Wt = 15,
      Dt = new RegExp(`^${Kt}$`);
    new RegExp(`^${dt}(${[...qt,"other"].join("|")}):(?:n|k(${Kt})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function Qt(tt, jt, bt, Kt, Qt) {
      const Ct = "string" === typeof tt && qt.includes(tt) ? tt : "other";
      let Jt = "n";
      return "string" === typeof jt ? Jt = Dt.test(jt) ? `k${jt}` : "n" : "number" === typeof bt && Number.isInteger(bt) && bt >= 0 && bt <= Wt && (Jt = `b${bt}`), `${dt}${Ct}:${Jt}:${Kt?1:0}${Qt?1:0}`
    }
    var Ct = bt(1799),
      Jt = bt(1882);
    let Vt = null;

    function pt(tt) {
      const jt = tt instanceof Element && tt !== document.body && tt !== document.documentElement && !(0, Ct.t)(tt) && !tt.closest("#root");
      return {
        editable: (0, Jt.d)(tt),
        outsideView: jt
      }
    }

    function It(tt) {
      return Vt ??= function(tt) {
        try {
          const {
            editable: jt,
            outsideView: bt
          } = pt(tt.target), dt = tt;
          return Qt(tt.type, dt.code, dt.button, jt, bt)
        } catch {
          return Qt(null, null, null, !1, !1)
        }
      }(tt), Vt
    }
  },
  42724: (tt, jt, bt) => {
    bt.d(jt, {
      B: () => et,
      C: () => mt,
      D: () => ft,
      H: () => Gt,
      I: () => Ht,
      L: () => Ut,
      N: () => Mt,
      R: () => Et,
      S: () => Xt,
      U: () => st,
      d: () => Ft,
      h: () => ht,
      l: () => Ot,
      m: () => yt,
      p: () => St,
      r: () => vt,
      v: () => xt,
      z: () => ct
    });
    var dt = bt(1490),
      qt = bt(19),
      Kt = bt(1328),
      Wt = bt(3329),
      Dt = bt(5609),
      Qt = bt(5581);
    let Ct, Jt = !1,
      Vt = !1,
      pt = !1,
      It = !1;
    const Tt = 1300,
      nt = 3e3;
    let ot = 0,
      rt = !1,
      it = !1,
      Rt = 0;
    const zt = 2;
    let lt = !1,
      Bt = !1;
    const Yt = new Set,
      Nt = new Set;

    function vt() {
      return Jt
    }

    function Ot() {
      return it
    }

    function St() {
      return Bt
    }

    function Mt() {
      return (0, Kt.z)() && !Bt
    }

    function Ht(tt) {
      let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (tt !== Bt) {
        Bt = tt;
        for (const tt of [...Nt]) tt(Bt);
        jt && Xt()
      }
    }

    function ct(tt) {
      return Nt.add(tt), () => {
        Nt.delete(tt)
      }
    }

    function st() {
      (0, Dt.i)(Wt.s.Menu, (0, Kt.z)() ? 0 : Wt.s.Menu)
    }

    function mt() {
      it = !1, Rt = 0, st(), Xt()
    }

    function et(tt) {
      return Yt.add(tt), () => {
        Yt.delete(tt)
      }
    }

    function Ut(tt) {
      Vt = !1, tt !== Jt && (Jt = tt, It = !1, clearTimeout(Ct), pt = !Jt && lt, Jt ? (rt = !1, it = !1, Rt = 0) : Mt() && !lt && (it = !0), lt = !1, Jt && !Mt() && kt(), wt(), pt && Xt())
    }

    function Gt(tt) {
      tt !== rt && (rt = tt, tt || Xt())
    }

    function xt() {
      Vt = !1, It || !0 !== ut() || (It = !0, clearTimeout(Ct), Ct = setTimeout(Zt, Tt))
    }

    function ht() {
      return (!Vt || performance.now() - ot > nt) && (Vt = (0, Qt.H)().lockPointer(), ot = performance.now()), Vt
    }

    function Zt() {
      Pt() && gt() && ht()
    }

    function Pt() {
      return Mt() && !Jt && !rt && !(0, dt.i)()
    }

    function ut() {
      var tt;
      return "undefined" === typeof navigator || null === (tt = navigator.userActivation) || void 0 === tt ? void 0 : tt.isActive
    }

    function gt() {
      return pt && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || !1 !== ut()
    }

    function Xt() {
      Mt() ? Pt() && !it && gt() && ht() : Jt && !lt && kt()
    }

    function Et() {
      it ? navigator.vendor.startsWith("Apple") ? Lt() : Rt = zt : Xt()
    }

    function Ft() {
      Rt > 0 && 0 === --Rt && Lt()
    }

    function yt() {
      Rt = 0
    }

    function Lt() {
      Pt() && !0 === ut() && ht()
    }

    function kt() {
      lt = !0, (0, Qt.H)().unlockPointer()
    }

    function ft() {
      Vt = !1, pt = !1, It = !1, clearTimeout(Ct), rt = !1, it = !1, Rt = 0, lt = !1;
      const tt = Jt;
      Jt = !1, tt && wt()
    }

    function wt() {
      for (const tt of [...Yt]) tt(Jt);
      qt.k.kC("pointerLockUpdate", Jt)
    }
  },
  42702: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      e: () => Dt,
      g: () => Vt,
      k: () => Ct,
      n: () => Wt,
      o: () => Jt,
      r: () => Qt
    });
    let dt = null,
      qt = null,
      Kt = null;

    function Wt(tt) {
      dt = tt
    }

    function Dt() {
      return dt
    }

    function Qt(tt) {
      qt = tt
    }

    function Ct() {
      return qt
    }

    function Jt(tt) {
      Kt = tt
    }

    function Vt() {
      return Kt
    }

    function pt() {
      var tt, jt;
      return !0 === (null === (tt = qt) || void 0 === tt || null === (jt = tt.currentViewer) || void 0 === jt ? void 0 : jt.inPlayback)
    }
  },
  42503: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Qt
    });
    var dt = bt(41211),
      qt = bt(38250);

    function Kt(tt) {
      return {
        current: () => tt,
        watch: () => () => {}
      }
    }

    function Wt() {}
    const Dt = Object.freeze([0, 0, 0]),
      Qt = {
        states: {
          health: Kt({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Kt({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Kt({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Kt({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Kt({}),
          creativeVisibility: Kt({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Kt(null),
          heldItemAim: Kt({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Kt(!1),
          gliderBoostFuel: Kt(0),
          flight: Kt({
            canFly: !1,
            flying: !1
          }),
          crafting: Kt({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Kt({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Kt({}),
          fullInventory: Kt(!1),
          crosshairTarget: Kt({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Kt(!0),
          freeCamera: Kt({
            allowed: !1,
            movesFly: !1
          }),
          replay: Kt(null),
          replayEdits: Kt(null),
          replayRecorder: Kt(qt.d),
          replayVideoExporting: Kt(!1)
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
          selectHotbarSlot: Wt,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Wt,
          setInventoryOpen: Wt,
          changeIronChestPasskey: Wt,
          dragReplayCamera: Wt,
          applyTemporaryThirdPerson: Wt,
          holdEmoteWheel: Wt,
          recordFlyingMiddleText: Wt,
          focusCrafting: Wt,
          craftRecipe: () => ({
            TD: 0,
            yC: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Wt,
          setShopOpen: Wt,
          buyShopItem: Wt,
          lobbyManage: Wt,
          sendChatMessage: () => !1,
          ignorePlayer: Wt,
          reportPlayer: Wt,
          reportWorldCodeChat: Wt,
          requestDiscordReportKey: Wt,
          reportLobbyOrGame: Wt,
          playEmote: Wt,
          updateMyCosmetic: Wt,
          writeOnBoard: Wt,
          writeBook: Wt,
          writeNameTag: Wt,
          setCustomLobbyBlock: Wt,
          openIronChest: Wt,
          sendCodeCollab: Wt,
          clickCodeBlock: Wt,
          bindCustomButtonKeys: Wt,
          pressCustomButton: Wt,
          moveReplayFreecam: Wt,
          holdReplayFreecamVertical: Wt,
          respawn: Wt,
          wakeUp: Wt,
          requestLeaderboard: Wt,
          completeTask: Wt,
          setServerCookie: Wt,
          answerUiRequest: Wt,
          chooseRewardedAd: Wt,
          setCameraZoom: Wt,
          setFreeCameraMovesFly: Wt,
          setBlockHighlight: Wt,
          setCrosshairInteractPrompt: Wt,
          setLookSensitivity: Wt,
          replayAction: Wt,
          setReplayPlaying: Wt,
          seekReplay: Wt,
          setReplayCameraMode: Wt,
          syncReplayCameraMode: Wt,
          setReplayCameraKeyframe: Wt,
          moveReplayCameraKeyframe: Wt,
          deleteReplayCameraKeyframes: Wt,
          setReplayPlaybackMark: Wt,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Wt,
          exportReplayVideo: Wt,
          toggleRecording: Wt,
          saveClip: Wt,
          setRecorderPrefs: Wt,
          setReplayViewerOpen: Wt
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => dt.c,
          worldCodeAiGameState: () => dt.f
        },
        lookups: {
          localPos: () => Dt,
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
  42508: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      g: () => Kt,
      j: () => qt
    });
    let dt = null;

    function qt(tt) {
      dt = tt
    }

    function Kt(tt) {
      dt === tt && (dt = null)
    }

    function Wt() {
      var tt;
      null === (tt = dt) || void 0 === tt || tt()
    }
  },
  38127: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt,
      d: () => pt,
      h: () => rt,
      l: () => Ct
    });
    var dt = bt(16),
      qt = bt(3329),
      Kt = bt(3335),
      Wt = bt(3343),
      Dt = bt(3518),
      Qt = bt(19);

    function Ct(tt, jt) {
      return (!(0, Wt.b)() || 0 === tt && 0 === jt) && (0, Kt.x)(qt.h.Joystick, 0, tt, jt, 0)
    }
    const Jt = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Vt(tt) {
      return tt.classList.contains("TouchKeyHit") && It() ? null : tt.firstElementChild
    }

    function pt(tt) {
      return tt.classList.contains("TouchKeyHit") && !tt.classList.contains("CanvasZone") ? {
        whole: !It(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Tt(Vt(tt))
      }
    }

    function It() {
      return document.documentElement.classList.contains(Dt.j)
    }

    function Tt(tt) {
      return !(tt instanceof HTMLElement) || tt.offsetWidth <= 0 || tt.offsetHeight <= 0 ? null : {
        width: tt.offsetWidth,
        height: tt.offsetHeight
      }
    }

    function nt(tt, jt) {
      const bt = tt => Math.min(65535, Math.round(4 * tt));
      return (bt(tt) | bt(jt) << 16) >>> 0
    }

    function ot(tt) {
      return {
        x: tt.left + tt.width / 2,
        y: tt.top + tt.height / 2,
        radius: Math.min(tt.width, tt.height) / 2
      }
    }
    const rt = new class {
      constructor(tt) {
        this.write = tt, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        jt ? this.elements.set(tt, {
          element: jt,
          hidden: bt
        }) : this.elements.delete(tt), this.measureOne(tt)
      }
      measure() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = tt.left, this.canvasTop = tt.top;
        for (const jt of this.elements.keys()) this.measureOne(jt)
      }
      hitZone(tt, jt) {
        let bt = null,
          dt = 1;
        for (const qt of this.elements.keys()) {
          const Kt = this.shown(qt);
          if (!Kt) continue;
          const {
            rect: Wt,
            element: Dt
          } = Kt, Qt = ot(Wt), Ct = Math.max(0, Wt.width / 2 - Qt.radius), Jt = Math.max(0, Wt.height / 2 - Qt.radius), pt = Math.max(0, Math.abs(tt - Qt.x) - Ct), It = Math.max(0, Math.abs(jt - Qt.y) - Jt), nt = Dt.firstElementChild;
          let rt = Math.hypot(pt, It) / Qt.radius;
          const it = Tt(Vt(Dt));
          it && (rt = Math.min(rt, Math.max(2 * Math.abs(tt - Qt.x) / it.width, 2 * Math.abs(jt - Qt.y) / it.height))), rt < dt && (bt = {
            code: qt,
            element: Dt,
            key: nt,
            ...Qt
          }, dt = rt)
        }
        return bt
      }
      measureOne(tt) {
        const jt = this.shown(tt);
        if (!jt) return void this.write(qt.h.TouchZone, tt, 0, 0, 0);
        const {
          rect: bt,
          element: dt
        } = jt, Kt = ot(bt);
        this.write(qt.h.TouchZone, tt, Kt.x - this.canvasLeft, Kt.y - this.canvasTop, nt(bt.width, bt.height));
        const Wt = Tt(Vt(dt));
        this.write(qt.h.TouchZone, 256 | tt, 0, 0, Wt ? nt(Wt.width, Wt.height) : 0)
      }
      shown(tt) {
        const jt = this.elements.get(tt),
          bt = dt.e.get("worldPanelHud");
        if (!jt || jt.hidden || "none" === bt) return null;
        const qt = jt.element.getBoundingClientRect();
        return qt.width <= 0 || qt.height <= 0 ? null : {
          rect: qt,
          element: jt.element
        }
      }
    }(Kt.x);
    (0, Qt.o)(Dt.g, (() => {
      rt.measure()
    }))
  },
  42707: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Qt,
      f: () => Ct
    });
    var dt = bt(42714),
      qt = bt(40542),
      Kt = bt(37951),
      Wt = bt(42587),
      Dt = bt(42641);
    const Qt = dt.b.timeForPlayerToConnect - 1e4;
    async function Ct(tt, jt, bt, dt) {
      let Qt;
      try {
        Qt = await tt.getTrafficCode()
      } catch (Tt) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Tt), new Dt.u(Tt)
      }
      const {
        gameNameWithVariation: Ct,
        lobbyName: Jt
      } = jt, Vt = () => {
        const jt = (0, Kt.f)(tt, Ct, Jt, Qt, (tt => {
          var jt;
          return null !== (jt = null === bt || void 0 === bt ? void 0 : bt.isUsingCustomGameTexturePack(tt)) && void 0 !== jt && jt
        }));
        jt.joinOptions.wasmClient = !0;
        const qt = (0, Wt.K)();
        return null !== qt && (jt.joinOptions.renderBackend = qt), jt.joinOptions.joinAdHold = dt, jt
      }, {
        roomName: pt,
        joinOptions: It
      } = Vt();
      return {
        endpoint: jt.endpoint,
        roomName: pt,
        joinOptions: It,
        session: {
          gameNameWithVariation: Ct,
          lobbyName: Jt,
          playerDbId: tt.whamm
        },
        optionsAfterRefusal: async jt => await (0, qt.c)(tt, jt) ? Vt().joinOptions : null
      }
    }
  },
  5985: (tt, jt, bt) => {
    function dt(tt, jt) {
      return qt(tt, jt)
    }

    function qt(tt, jt) {
      if (tt === jt) return !0;
      if ("object" !== typeof tt || "object" !== typeof jt || null === tt || null === jt || Array.isArray(tt) !== Array.isArray(jt)) return !1;
      const bt = tt,
        dt = jt,
        Kt = Object.keys(bt);
      return Kt.length === Object.keys(dt).length && Kt.every((tt => Object.prototype.hasOwnProperty.call(dt, tt) && qt(bt[tt], dt[tt])))
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  42751: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Bt,
      g: () => zt,
      h: () => nt,
      k: () => Tt
    });
    var dt = bt(1955),
      qt = bt(1226),
      Kt = bt(40534),
      Wt = bt(37988),
      Dt = bt(40550),
      Qt = bt(42641);
    const Ct = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Jt = 3,
      Vt = [500, 1500];

    function pt(tt) {
      const jt = new URL(tt);
      return {
        secure: "https:" === jt.protocol || "wss:" === jt.protocol,
        host: jt.host,
        pathname: jt.pathname.replace(/\/+$/, ""),
        search: jt.searchParams.toString()
      }
    }

    function It(tt, jt, bt) {
      const {
        secure: dt,
        host: qt,
        pathname: Kt,
        search: Wt
      } = pt(tt);
      return `${dt?"https":"http"}://${qt}${Kt}/matchmake/${jt}/${encodeURIComponent(bt)}${Wt?`?${Wt}`:""}`
    }

    function Tt(tt, jt) {
      var bt;
      const dt = null !== (bt = jt.protocol) && void 0 !== bt ? bt : "ws";
      if ("ws" !== dt) throw new Error(`seat reservation asks for the ${dt} transport`);
      const {
        secure: qt,
        host: Kt,
        pathname: Wt,
        search: Dt
      } = pt(tt), Qt = new URLSearchParams(Dt);
      Qt.append("sessionId", jt.sessionId), jt.reconnectionToken && Qt.append("reconnectionToken", jt.reconnectionToken);
      return `${qt?"wss":"ws"}://${jt.room.publicAddress||`${Kt}${Wt}`}/${jt.room.processId}/${jt.room.roomId}?${Qt.toString()}`
    }
    async function nt(tt, jt, bt) {
      var Dt;
      let Ct = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const pt = null !== (Dt = Ct.sleep) && void 0 !== Dt ? Dt : dt.b,
        Tt = new qt.d(Ct.signal),
        nt = new Wt.e((() => {
          (0, qt.k)(Tt.controller, new Wt.g("seat"))
        })),
        {
          signal: Rt
        } = Tt;
      try {
        const dt = await (0, Kt.c)((() => async function(tt, jt, bt, dt) {
          var Kt;
          const {
            signal: Wt,
            sleep: Dt
          } = dt, Ct = It(tt, "joinOrCreate", jt), pt = JSON.stringify(bt);
          let Tt = null;
          for (let It = 0; It < Jt; It++) {
            var nt;
            if (It > 0) await Dt(null !== (nt = Vt[It - 1]) && void 0 !== nt ? nt : 1500, Wt);
            let tt;
            (0, qt.t)(Wt);
            try {
              tt = await rt(Ct, pt, dt)
            } catch (Rt) {
              (0, qt.t)(Wt), Tt = ot(Rt);
              continue
            }
            const {
              response: jt,
              answer: bt,
              refusal: Kt,
              lost: Jt
            } = tt;
            if (null === Jt) {
              if (null !== Kt) throw it(Kt, bt);
              if (jt.ok && null !== bt && Yt(bt)) return bt;
              Tt = new Qt.r(`seat request answered HTTP ${jt.status}${null===bt?" without JSON":" without a seat"}`, !1, void 0, jt.status)
            } else Tt = ot(Jt.error)
          }
          throw null !== (Kt = Tt) && void 0 !== Kt ? Kt : new Qt.r("seat request made no attempt", !1)
        }(tt, jt, bt, {
          ...Ct,
          signal: Rt,
          sleep: pt
        })), Rt, pt);
        return nt.answered(), dt
      } finally {
        nt.stop(), Tt.unfollow()
      }
    }

    function ot(tt) {
      return new Qt.r(tt instanceof Error ? tt.message : String(tt), !0, tt)
    }
    async function rt(tt, jt, bt) {
      var dt;
      const {
        signal: Kt
      } = bt, Wt = null !== (dt = bt.fetch) && void 0 !== dt ? dt : fetch, Dt = await Wt(tt, {
        method: "POST",
        headers: {
          ...Ct,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: jt,
        credentials: "include",
        signal: Kt
      }), {
        answer: Qt,
        lost: Jt
      } = await async function(tt) {
        try {
          const jt = await tt.json();
          return {
            answer: "object" === typeof jt && null !== jt ? jt : null,
            lost: null
          }
        } catch (jt) {
          return {
            answer: null,
            lost: jt instanceof SyntaxError ? null : {
              error: jt
            }
          }
        }
      }(Dt), Vt = null !== Qt && "string" === typeof Qt.error ? Qt.error : null;
      var pt;
      null !== Vt && (null === (pt = bt.onRefusal) || void 0 === pt || pt.call(bt));
      return (0, qt.t)(Kt), {
        response: Dt,
        answer: Qt,
        refusal: Vt,
        lost: Jt
      }
    }

    function it(tt, jt) {
      return new Qt.l(tt, "number" === typeof(null === jt || void 0 === jt ? void 0 : jt.code) ? jt.code : 0, (0, Dt.l)(tt).text)
    }
    class Rt extends Error {
      constructor(tt, jt) {
        super(tt), this.code = jt, this.name = "SeatHttpError"
      }
    }
    async function zt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: qt,
        answer: Kt,
        refusal: Wt,
        lost: Dt
      } = await rt(It(tt, "reconnect", jt), JSON.stringify({
        reconnectionToken: bt
      }), dt);
      if (null !== Dt) throw Dt.error;
      if (!qt.ok) {
        const tt = null !== Kt && "number" === typeof Kt.code && 0 !== Kt.code ? Kt.code : qt.status;
        throw new Rt(`the seat's reconnect was refused: ${null!==Wt&&void 0!==Wt?Wt:`HTTP ${qt.status}`}`, tt)
      }
      if (null !== Wt) throw it(Wt, Kt);
      if (null === Kt || !Yt(Kt)) throw new Error("the seat's reconnect answered " + (null === Kt ? "without JSON" : "without a seat"));
      return {
        ...Kt,
        reconnectionToken: bt
      }
    }
    const lt = 10;

    function Bt(tt) {
      if (tt.byteLength < 2 || tt[0] !== lt) return null;
      const jt = 2 + tt[1];
      return jt > tt.byteLength ? null : (new TextDecoder).decode(tt.subarray(2, jt))
    }

    function Yt(tt) {
      const jt = tt.room;
      return "string" === typeof tt.sessionId && "object" === typeof jt && null !== jt && "string" === typeof jt.roomId && "string" === typeof jt.processId && "string" === typeof jt.name
    }
  },
  42442: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Ht,
      E: () => zt,
      F: () => lt,
      J: () => ot,
      K: () => Ot,
      O: () => st,
      P: () => Tt,
      S: () => et,
      U: () => it,
      X: () => rt,
      Y: () => Rt,
      _: () => Bt,
      c: () => qt,
      g: () => mt,
      h: () => ct,
      k: () => It,
      m: () => nt,
      n: () => Mt,
      q: () => Nt,
      u: () => St,
      w: () => vt,
      x: () => Yt
    });
    var dt = bt(2939);
    const qt = {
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

    function Kt(tt, jt) {
      return !ArrayBuffer.isView(tt) || tt instanceof DataView ? Array.isArray(tt) ? tt.map((tt => jt(tt))) : tt : Array.from(tt, (tt => jt(tt)))
    }

    function Wt(tt) {
      if ("string" !== typeof tt) return tt;
      for (let jt = 0; jt < tt.length; jt++) {
        const bt = tt.charCodeAt(jt);
        if (bt >= 55296 && bt <= 57343) return Qt.decode(Dt.encode(tt))
      }
      return tt
    }
    const Dt = new TextEncoder,
      Qt = new TextDecoder;

    function Ct(tt) {
      return tt
    }
    let Jt;

    function Vt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [Wt(tt.policy), Wt(tt.DD)]
    }

    function pt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [Kt(tt.Xq, Ct), Kt(tt.AD, Ct)]
    }

    function It(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.VW), Wt(jt.pW)];
      var jt
    }

    function Tt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [jt.id, jt.KC];
      var jt
    }

    function nt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [jt.sb, Wt(jt.mb), jt.eb, Wt(jt.xb), jt.ub, jt.gb, jt.aW, Wt(jt.QW), Wt(jt.JW)];
      var jt
    }

    function ot(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Kt(jt.KD, Ct), jt.WD];
      var jt
    }

    function rt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Kt(jt.pC, (tt => Wt(tt))), Wt(jt.IC), jt.TC];
      var jt
    }

    function it(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Kt(jt.ba, Ct), Wt(jt.da), Wt(jt.qa), jt.Ka];
      var jt
    }

    function Rt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.aq), Wt(jt.Qq)];
      var jt
    }

    function zt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.aD)];
      var jt
    }

    function lt(tt) {
      return Wt(tt)
    }

    function Bt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.MC), Wt(jt.HC), Wt(jt.policy), Wt(jt.DD), Kt(jt.cC, (tt => Wt(tt)))];
      var jt
    }

    function Yt(tt) {
      return Vt(tt)
    }

    function Nt(tt) {
      return Vt(tt)
    }

    function vt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.bC)];
      var jt
    }

    function Ot(tt) {
      return tt
    }

    function St(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.JC), Wt(jt.VC)];
      var jt
    }

    function Mt(tt) {
      return Wt(tt)
    }

    function Ht(tt) {
      return pt(tt)
    }

    function ct(tt) {
      return pt(tt)
    }

    function st(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.LQ)];
      var jt
    }

    function mt(tt) {
      return (Jt ??= (0, dt.i)().map((tt => tt.name)), Jt).map((jt => {
        return "string" === typeof(bt = tt[jt]) ? Wt(bt) : Kt(bt, Ct);
        var bt
      }))
    }

    function et(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [jt.rW, jt.iW, jt.RW];
      var jt
    }
  },
  5979: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      d: () => Dt
    });
    var dt = bt(2316),
      qt = bt(5985);
    let Kt = null;

    function Wt(tt) {
      Kt = {
        pack: tt.metaData.id === dt.d ? null : tt
      }
    }

    function Dt(tt) {
      return !(null === Kt || !(0, qt.d)(Kt.pack, tt)) && (Kt = null, !0)
    }
  },
  42699: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      followPageUiPack: () => xJ,
      packForGame: () => GJ,
      playWasmGame: () => fJ,
      prefetchWasmPreviews: () => YQ,
      setGamePackConfirm: () => uC,
      startWasmPlay: () => gJ,
      startWasmPreviews: () => BQ
    });
    var dt = bt(182),
      qt = bt(1265),
      Kt = bt(142),
      Wt = bt(40563),
      Dt = bt(2063),
      Qt = bt(19),
      Ct = bt(5465),
      Jt = bt(1390),
      Vt = bt(1857),
      pt = bt(1403),
      It = bt(40736),
      Tt = bt(1340),
      nt = bt(10145),
      ot = bt(175),
      rt = bt(4006),
      it = bt(1945),
      Rt = bt(4035);
    let zt = null,
      lt = null,
      Bt = null,
      Yt = !1,
      Nt = "previews",
      vt = null,
      Ot = !1,
      St = 0;

    function Mt(tt) {
      Nt = tt
    }

    function Ht(tt) {
      var jt;
      const bt = tt instanceof Error ? tt.name : null;
      return null !== (jt = ot.c.find((tt => tt === bt))) && void 0 !== jt ? jt : "other"
    }

    function ct() {
      zt ??= performance.now()
    }

    function st(tt) {
      lt ??= performance.now(), vt = tt, St > 0 && mt()
    }

    function mt() {
      null !== lt && null !== vt && (0, Tt.w)("wasm_loaded", lt, `${vt}:${(0,rt.o)()}`)
    }
    const et = {
      ready: () => {
        it.d.markAdmissionAwaited()
      },
      adEnded: () => {
        it.d.markJoinAdEnded()
      },
      admitted: () => {
        it.d.markAdmitted()
      }
    };
    var Ut = bt(40747),
      Gt = bt(40665),
      xt = bt(37959),
      ht = bt(1590),
      Zt = bt(40534),
      Pt = bt(10105),
      ut = bt(37988),
      gt = bt(42702),
      Xt = bt(5581),
      Et = bt(42435),
      Ft = bt(42503),
      yt = bt(42442);
    const Lt = {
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

    function kt(tt) {
      const jt = {
        ...Ft.b[tt]
      };
      for (const bt of Object.keys(Lt[tt])) delete jt[bt];
      return jt
    }

    function ft() {
      var tt, jt;
      return null === (tt = null === (jt = (0, Et.k)()) || void 0 === jt ? void 0 : jt.localPlayerAlive()) || void 0 === tt || tt
    }

    function wt() {
      var tt, jt;
      return null !== (tt = null === (jt = (0, Et.k)()) || void 0 === jt ? void 0 : jt.localDeaths()) && void 0 !== tt ? tt : null
    }
    const At = {
        current: ft,
        watch: tt => {
          let jt = ft(),
            bt = wt();
          return (0, Xt.s)((() => {
            const dt = ft(),
              qt = wt(),
              Kt = null !== qt && null !== bt && qt !== bt;
            bt = qt, Kt ? (jt || tt(!0), tt(!1), dt && tt(!0), jt = dt) : dt !== jt && (jt = dt, tt(dt))
          }))
        }
      },
      tj = {
        states: {
          ...kt("states"),
          localPlayerAlive: At
        },
        events: {
          ...kt("events"),
          localPlayerAliveSet: {
            watch: At.watch
          }
        },
        commands: {
          ...kt("commands"),
          respawn: () => {
            var tt;
            null === (tt = (0, Et.k)()) || void 0 === tt || tt.respawn()
          },
          playEmote: tt => {
            var jt;
            null === (jt = (0, Et.k)()) || void 0 === jt || jt.send(yt.c.PlayEmote, (0, yt.E)({
              aD: tt
            }))
          },
          applyTemporaryThirdPerson: tt => {
            var jt;
            let {
              durationMs: bt
            } = tt;
            null === (jt = (0, Et.k)()) || void 0 === jt || jt.thirdPersonFor(bt)
          },
          bindCustomButtonKeys: tt => {
            var jt;
            null === (jt = (0, Et.k)()) || void 0 === jt || jt.bindCustomButtonKeys(tt)
          },
          pressCustomButton: tt => {
            var jt;
            let {
              id: bt,
              down: dt
            } = tt;
            null === (jt = (0, Et.k)()) || void 0 === jt || jt.pressCustomButton(bt, dt)
          },
          setLookSensitivity: () => {},
          wakeUp: tt => {
            const jt = (0, yt.O)({
                LQ: tt
              }),
              bt = () => {
                const tt = (0, Et.k)();
                return !(null !== tt && void 0 !== tt && tt.isSessionLive) || tt.send(yt.c.StopSleeping, jt)
              };
            if (!bt()) {
              const tt = (0, Xt.s)((() => {
                bt() && tt()
              }))
            }
          },
          setCameraZoom: tt => {
            var jt;
            null === (jt = (0, Et.k)()) || void 0 === jt || jt.setCameraZoom(tt)
          }
        },
        queries: kt("queries"),
        lookups: {
          ...kt("lookups"),
          cameraZoom: () => {
            var tt, jt;
            return null !== (tt = null === (jt = (0, Et.k)()) || void 0 === jt ? void 0 : jt.cameraZoom()) && void 0 !== tt ? tt : 0
          }
        }
      };
    var jj = bt(40550),
      bj = bt(42641),
      dj = bt(42648),
      qj = bt(42707),
      Kj = bt(1283),
      Wj = bt(87),
      Dj = bt(5274),
      aj = bt(2444),
      Qj = bt(1181);
    const Cj = {
      UD: () => (0, Kj.h)(),
      inbuiltOverwritten: () => Dj.f,
      reflectApplyHit: () => Qj.b,
      definerHit: () => Wj.currentUrl.c,
      emitReplaced: () => (0, Qt.c)(),
      confirmMesh: () => (0, aj.c)(),
      confirmMeshHitStack: () => (0, aj.e)()
    };
    var Jj = bt(42654),
      Vj = bt(42721);
    var pj = bt(16),
      Ij = bt(2065),
      Tj = bt(2116),
      nj = bt(1753),
      oj = bt(2164),
      rj = bt(1204),
      ij = bt(1274),
      Rj = bt(37713);

    function zj() {
      return ij.g.get().getCurrentLanguageCode()
    }

    function lj(tt) {
      const jt = () => {
        tt({
          translate: (tt, jt) => (0, rj.A)(zj(), tt, jt),
          keyBindingText: tt => {
            const jt = (0, Tj.v)(tt, pj.e.get("isTouchScreen"));
            return null !== jt ? (0, rj.D)(zj(), jt.translationKey, jt.params) : (0, Tj.p)((0, Tj.t)(tt))
          },
          isFriend: oj.f,
          hiddenNames: Ij.d.shown,
          loadsFontRest: (0, Rj.e)(zj())
        })
      };
      let bt = !1;
      const dt = () => {
          const tt = zj();
          (0, rj.p)(tt).then((() => {
            bt || tt !== zj() || jt()
          }))
        },
        qt = () => nj.c.getSocialState().friends.map((tt => tt.name.toLowerCase())).sort().join(" ");
      let Kt = qt();
      jt(), dt();
      const Wt = [(0, ij.k)((() => {
        jt(), dt()
      })), (0, Qt.o)("customBindingsChanged", jt), (0, Qt.o)("appManagerUpdated|isTouchScreen", jt), (0, oj.b)((() => {
        const tt = qt();
        tt !== Kt && (Kt = tt, jt())
      })), Ij.d.subscribe(jt)];
      return () => {
        bt = !0;
        for (const tt of Wt) tt()
      }
    }
    var Bj = bt(1209),
      Yj = bt(5195),
      Nj = bt(38295);
    const vj = {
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
      wasmScreens: Bj.wasmScreens
    };
    let Oj = null;

    function Sj(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === Oj ? function(tt) {
        var jt, bt;
        let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [qt, Kt] = tt.split(":"), Wt = null !== (jt = null === (bt = vj[qt]) || void 0 === bt ? void 0 : bt[Kt]) && void 0 !== jt ? jt : tt;
        return Wt.replace(/\{\{(\w+)\}\}/g, ((tt, jt) => {
          var bt;
          return null !== (bt = dt[jt]) && void 0 !== bt ? bt : tt
        }))
      }(tt, jt) : Oj(tt, jt)
    }

    function Mj(tt, jt) {
      (0, Yj.b)();
      const bt = document.createElement("div");
      bt.setAttribute("role", "alertdialog"), bt.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const dt = document.createElement("div");
      dt.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const qt = document.createElement("h2");
      qt.textContent = Sj(tt.title);
      const Kt = document.createElement("p");
      if (Kt.textContent = Sj(tt.help, tt.helpValues), Kt.style.whiteSpace = "pre-line", dt.append(qt, Kt), tt.discordLink) {
        const tt = document.createElement("a");
        tt.href = Nj.e, tt.target = "_blank", tt.rel = "noreferrer", tt.style.color = "#8ab4ff", tt.textContent = Sj("wasmScreens:reportOnDiscord"), dt.append(tt)
      }
      const Wt = document.createElement("div");
      return Wt.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", dt.append(Wt), bt.append(dt), document.body.append(bt), new Promise((dt => {
        const qt = tt => {
            null === jt || void 0 === jt || jt.removeEventListener("abort", Kt), bt.remove(), dt(tt)
          },
          Kt = () => {
            qt(!1)
          };
        null === jt || void 0 === jt || jt.addEventListener("abort", Kt, {
          once: !0
        });
        const Dt = (tt, jt) => {
          const bt = document.createElement("button");
          bt.textContent = Sj(tt), bt.style.cssText = "padding:0.5rem 1.25rem;font:inherit", bt.addEventListener("click", (() => {
            qt(jt)
          })), Wt.append(bt)
        };
        null !== tt.cancel && Dt(tt.cancel, !1), Dt(tt.confirm, !0)
      }))
    }
    var Hj = bt(10097),
      cj = bt(651),
      sj = bt(1076),
      mj = bt(2087),
      ej = bt(331),
      Uj = bt(2395),
      Gj = bt(37577),
      xj = bt(2404),
      hj = bt(40235),
      Zj = bt(5479),
      Pj = bt(42531),
      uj = bt(704),
      gj = bt(670),
      Xj = bt(697),
      Ej = bt(4053),
      Fj = bt(2085),
      yj = bt(2449),
      Lj = bt(4504);
    let kj = null;
    var fj = bt(1215),
      wj = bt(1226),
      Aj = bt(1955),
      tb = bt(5114),
      jb = bt(5182),
      bb = bt(4705),
      db = bt(38),
      qb = bt(322),
      Kb = bt(319),
      Wb = bt(35355),
      Db = bt(307),
      ab = bt(42724),
      Qb = bt(5584),
      Cb = bt(5140);
    var Jb = bt(5148),
      Vb = bt(27);

    function pb(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var bt;
        const dt = jt(),
          qt = tt ? dt.getContext("webgl") : dt.getContext("webgl2");
        return null !== qt && (null === (bt = qt.getExtension("WEBGL_lose_context")) || void 0 === bt || bt.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Ib = bt(1775);
    var Tb = bt(39176),
      nb = bt(42728);
    class ob {
      constructor(tt, jt, bt) {
        this.showView = tt, this.holdForAd = jt, this.render = bt
      }
      pointerUnlockRequestsChanged() {
        (0, ab.C)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, ab.r)())
        }]
      }
      setGameViewShown(tt) {
        this.showView(tt)
      }
      setGameView(tt) {
        (0, nb.j)(tt)
      }
      videoAdHold(tt, jt) {
        this.holdForAd(tt, jt)
      }
      gameRender() {
        return this.render()
      }
    }
    class rb {
      leave(tt) {
        ! function(tt) {
          if (null !== (0, pt.e)().websocketUrl) try {
            (0, Xt.H)().leaveGame(tt)
          } finally {
            (0, pt.s)({
              websocketUrl: null
            })
          }
        }(tt)
      }
      isReplay() {
        return !1
      }
    }
    class ib {
      constructor(tt) {
        this.workMs = tt
      }
      watchFrameStarts(tt) {
        return (0, Xt.l)(tt)
      }
      watchFrames(tt) {
        return (0, Xt.k)(tt)
      }
      watchTicks(tt) {
        return (0, Xt.s)(tt)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Rb = bt(42690),
      zb = bt(42732);

    function lb(tt) {
      return tt >= 0 ? Math.min(1, tt) : 0
    }

    function Bb(tt, jt) {
      const {
        fade: bt
      } = tt;
      return null === bt || jt - bt.at >= bt.ms ? tt.volume : bt.from + (tt.volume - bt.from) * Math.max(0, (jt - bt.at) / bt.ms)
    }

    function Yb(tt) {
      const jt = Object.entries(tt),
        bt = new Uint32Array(jt.length);
      let dt = 0;
      for (const [Wt, [, Dt]] of jt.entries()) bt[Wt] = Dt.length, dt += Dt.length;
      const qt = new Float64Array(3 * dt);
      let Kt = 0;
      for (const [, Wt] of jt)
        for (const tt of Wt) qt.set(tt, Kt), Kt += 3;
      return {
        blocks: jt.map((tt => {
          let [jt] = tt;
          return jt
        })).join("\0"),
        counts: bt,
        values: qt
      }
    }
    class Nb {
      constructor(tt, jt) {
        this.core = tt, this.warn = jt, this.latest = 0
      }
      async feed() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vb;
        const jt = ++this.latest;
        let bt;
        try {
          bt = await tt()
        } catch (dt) {
          return void(this.core.isStopped || jt !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", dt))
        }
        jt === this.latest && (this.core.setBlockColours(bt) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function vb() {
      return Yb((await bt.e(235).then((() => bt(35575)))).averageColors)
    }
    var Ob = bt(5589),
      Sb = bt(5593),
      Mb = bt(42485),
      Hb = bt(4457),
      cb = bt(37536),
      sb = bt(42592),
      mb = bt(637),
      eb = bt(38504),
      Ub = bt(635),
      Gb = bt(348),
      xb = bt(42558);
    const hb = [3e4, 12e4, 3e5];
    class Zb extends Error {}
    const Pb = {
      mobTypes: mb.n,
      vehicleTypes: eb.e,
      mobAiStates: mb.m,
      playerPoses: Ub.q
    };
    var ub = bt(42551),
      gb = bt(42567),
      Xb = bt(42621),
      Eb = bt(1344),
      Fb = bt(4002),
      yb = bt(42740),
      Lb = bt(42748),
      kb = bt(2461),
      fb = bt(40524),
      wb = bt(5609),
      Ab = bt(3329);
    const td = Ab.s.KeysDisabled | Ab.s.LookFrozen | Ab.s.ClicksSuppressed,
      jd = kb.m;
    var bd = (0, Lb.c)("resumingConn");
    class dd {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = tt, this.now = jt, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, bd, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new fb.c({
          reconnect: tt => this.reconnect(tt),
          isLive: () => tt.isLive(),
          onReconnected: jt => {
            this.landed = jt, tt.onReconnected(jt), this.landIfResumed()
          },
          onGaveUp: (jt, bt) => {
            this.abortAttempt(), tt.onGaveUp(jt, bt)
          },
          freeze: jt => {
            tt.jU(jt), (0, wb.i)(td, jt ? td : 0, "reconnectFreeze")
          },
          releaseSeat: tt => {
            this.releaseSeat(tt)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, yb.d)(this, bd)[bd]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(tt) {
        let {
          conn: jt,
          graceMs: bt,
          sessionBased: dt,
          replayOffer: qt
        } = tt;
        this.session.onInitialInfo(bt, dt), this.isResuming() && (this.initialInfoConn = jt, this.initialInfoOffer = qt, this.landIfResumed())
      }
      onResumeComplete(tt) {
        0 !== tt && (tt === (0, yb.d)(this, bd)[bd] ? ((0, yb.d)(this, bd)[bd] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = tt))
      }
      onDropped(tt) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, yb.d)(this, bd)[bd] = 0, this.session.onConnectionLost(tt)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, yb.d)(this, bd)[bd] = 0, this.session.end()
      }
      reconnect(tt) {
        const jt = this.attempt;
        if (null !== jt && this.awaitingJoinRoom(jt)) return jt.result;
        this.abortAttempt();
        const bt = new AbortController,
          dt = this.drops,
          qt = {
            attachedAt: null
          },
          Kt = this.shell.reconnect(tt, bt.signal, (() => {
            qt.attachedAt = this.now()
          })).then((tt => {
            if (this.clearAttempt(Wt), this.drops !== dt) throw new Error("the resumed room dropped before its attempt settled");
            return tt
          }), (tt => {
            throw this.clearAttempt(Wt), tt
          })),
          Wt = {
            abort: bt,
            socket: qt,
            result: Kt
          };
        return this.attempt = Wt, Kt
      }
      clearAttempt(tt) {
        this.attempt === tt && (this.attempt = null)
      }
      abortAttempt() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const jt = this.attempt;
        this.attempt = null, null === jt || void 0 === jt || jt.abort.abort(tt)
      }
      awaitingJoinRoom(tt) {
        const jt = tt.socket.attachedAt;
        return null !== jt && this.now() - jt < jd
      }
      releaseSeat(tt) {
        const jt = this.attempt,
          bt = null !== jt && this.awaitingJoinRoom(jt);
        this.abortAttempt(new bj.p), bt || this.shell.releaseSeat(tt)
      }
      landIfResumed() {
        const tt = this.landed;
        if (null !== tt && tt.conn === this.initialInfoConn) {
          const jt = this.initialInfoOffer && this.completedEarlyConn !== tt.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !jt) return void this.session.onResumed();
          (0, yb.d)(this, bd)[bd] = tt.conn, this.session.onResuming()
        }
      }
    }
    var qd = bt(40527),
      Kd = bt(42751),
      Wd = bt(37975),
      Dd = bt(37968),
      Qd = bt(2316),
      Cd = bt(2031),
      Jd = bt(5009),
      Vd = bt(42601),
      pd = bt(5979);

    function Id(tt) {
      let {
        pack: jt,
        gameSource: bt
      } = tt;
      if (null !== bt && "" !== bt) return `game:${bt}`;
      if (null === jt) return "default";
      const {
        id: dt,
        version: qt
      } = jt.metaData;
      if (dt !== Qd.v.CUSTOM) return `${dt}@${qt}`;
      const Kt = [];
      for (const Wt of [jt.textureOverrides, jt.modelOverrides, jt.animations])
        for (const [tt, jt] of Object.entries(null !== Wt && void 0 !== Wt ? Wt : {})) Kt.push(`${tt}:${jt.length}`);
      return `${dt}:${(0,Cd.s)(Kt.join())}`
    }
    var Td = bt(5170),
      nd = bt(4472),
      od = bt(42759),
      rd = bt(672),
      Rd = bt(4477),
      zd = bt(75),
      ld = bt(4080),
      Bd = bt(4067),
      Yd = bt(5257),
      Nd = bt(5022),
      vd = bt(42638),
      Od = bt(42632),
      Sd = bt(3335),
      Md = bt(1745),
      Hd = bt(1799),
      cd = bt(1328),
      sd = bt(92),
      md = bt(294),
      ed = bt(40560),
      Ud = bt(3343),
      Gd = bt(5600);
    const xd = new Set([Ob.Db.KeyDown, Ob.Db.MouseMove, Ob.Db.MouseDown, Ob.Db.Wheel, Ob.Db.TouchStart, Ob.Db.TouchMove]);

    function hd(tt) {
      return (tt.shiftKey ? Ob.Wb.Shift : 0) | (tt.ctrlKey ? Ob.Wb.Ctrl : 0) | (tt.altKey ? Ob.Wb.Alt : 0) | (tt.metaKey ? Ob.Wb.Meta : 0) | ("repeat" in tt && tt.repeat ? Ob.Wb.Repeat : 0) | (tt.isTrusted ? 0 : Ob.Wb.Untrusted | function(tt) {
        try {
          const {
            editable: jt,
            outsideView: bt
          } = (0, ed.d)(tt.target);
          return (jt ? Ob.Wb.UntrustedEditable : 0) | (bt ? Ob.Wb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(tt))
    }

    function Zd(tt) {
      return "touchOnly" !== (0, sd.b)() && "function" === typeof tt.requestPointerLock
    }

    function Pd(tt) {
      return 0 === tt.button ? tt.altKey ? Gd.g["Alt+Left Click"] : Gd.g.Mouse1 : 1 === tt.button ? Gd.g.Mouse2 : Gd.g.Mouse3
    }
    const ud = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      gd = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Xd = 32768,
      Ed = 1;

    function Fd(tt) {
      return Math.min(Math.max(Math.round(tt), 0), 65535)
    }

    function yd(tt, jt, bt) {
      const dt = [],
        qt = (tt, jt, bt, qt) => {
          const Kt = tt => {
            (0, Hd.y)(tt) || bt(tt)
          };
          tt.addEventListener(jt, Kt, qt), dt.push((() => {
            tt.removeEventListener(jt, Kt, qt)
          }))
        },
        Kt = {
          capture: !0,
          passive: !0
        },
        Wt = (tt, bt, dt, qt, Kt) => (!(0, Ud.b)() || !xd.has(tt)) && (jt(tt, bt, dt, qt, Kt), !0),
        Dt = () => document.pointerLockElement === tt,
        Qt = (0, md.c)(),
        Ct = tt => {
          tt.ctrlKey && bt.ctrlCombosAreGames() && !(0, wb.g)(tt.target) && tt.preventDefault()
        },
        Jt = (tt, dt, qt) => {
          bt.inspect(tt, dt, !1), jt(Ob.Db.KeyUp, dt, 0, 0, (0, Sd.p)(qt, tt.timeStamp)), bt.keyReleased(dt)
        },
        Vt = new Map,
        pt = (tt, jt, bt) => tt[bt] || ("AltRight" === jt || "ControlLeft" === jt) && tt.getModifierState("AltGraph"),
        It = new Map,
        Tt = () => {
          Vt.clear(), It.clear()
        },
        nt = tt => {
          if (tt.isTrusted && document.hasFocus())
            for (const [jt, bt] of It) It.delete(jt), pt(tt, jt, bt) || (Vt.delete(jt), Jt(tt, Gd.g[jt], hd(tt)))
        };
      tt.tabIndex = -1;
      let ot = 0,
        rt = 0;
      const it = () => {
        const jt = tt.getBoundingClientRect();
        ot = jt.left, rt = jt.top
      };
      let Rt = "mouse";
      const zt = () => !Dt() && ("mouse" === Rt || !bt.touchUiShown()),
        lt = (tt, jt, bt) => {
          const dt = (Fd(tt.clientX - ot) | Fd(tt.clientY - rt) << 16) >>> 0;
          Wt(Ob.Db.MouseMove, Ob._b.Point, jt, bt, dt)
        };
      let Bt = !1,
        Yt = 0;
      const Nt = () => {
        Bt && (Bt = !1, bt.viewShown() && (0, ab.R)())
      };
      dt.push((() => {
        clearTimeout(Yt)
      })), qt(window, "keydown", (tt => {
        "Escape" === tt.key ? (0, ab.H)(!0) : tt.repeat || (0, wb.g)(tt.target) || (Bt = !0, clearTimeout(Yt), Yt = window.setTimeout(Nt, 0))
      }), Kt), qt(window, "keydown", (tt => {
        Nt(), Ct(tt), nt(tt);
        const jt = Gd.g[tt.code];
        if ("number" !== typeof jt || !bt.viewShown()) return;
        const dt = (0, wb.g)(tt.target);
        dt || !bt.prevents(jt) && !ud.has(tt.code) || tt.preventDefault(), tt.repeat || bt.inspect(tt, jt, !0), Wt(Ob.Db.KeyDown, jt, 0, 0, (0, Sd.p)(hd(tt), tt.timeStamp)) && Vt.set(tt.code, jt), dt || bt.keyPressed(jt)
      }), {
        capture: !1,
        passive: !1
      }), qt(window, "keyup", (tt => {
        "Escape" === tt.key && (0, ab.H)(!1), Ct(tt), Vt.delete(tt.code), It.delete(tt.code), nt(tt);
        const jt = Gd.g[tt.code];
        "number" === typeof jt && Jt(tt, jt, hd(tt))
      }), {
        capture: !0,
        passive: !1
      }), qt(window, "mousemove", (tt => {
        "mouse" === Rt && zt() ? lt(tt, tt.movementX, tt.movementY) : Dt() ? Wt(Ob.Db.MouseMove, Ob._b.Stamped, tt.movementX, tt.movementY, (0, Sd.p)(0, tt.timeStamp)) : Wt(Ob.Db.MouseMove, 0, tt.movementX, tt.movementY, 0)
      }), Kt);
      let vt = 0,
        Ot = 0;
      const St = [];
      let Mt = !1,
        Ht = !1;
      qt(tt, "mousedown", (tt => {
        if ((0, Ud.b)()) return;
        nt(tt);
        const dt = 1 << tt.button;
        if (!Dt() && (0, ab.N)() && (0, ab.h)() && (Ht = !0, !Mt)) return void(vt |= dt);
        vt &= ~dt;
        const qt = tt.button <= 2 ? Pd(tt) : void 0;
        void 0 !== qt && (St[tt.button] = qt, bt.inspect(tt, qt, !0)), zt() && lt(tt, 0, 0), jt(Ob.Db.MouseDown, tt.button, tt.clientX, tt.clientY, (0, Sd.p)(hd(tt), tt.timeStamp)), Ot |= dt, void 0 !== qt && bt.keyPressed(qt)
      }), Kt), qt(window, "mouseup", (tt => {
        var dt;
        nt(tt);
        const qt = 1 << tt.button,
          Kt = 0 !== (vt & ~Ot & qt);
        if (vt &= ~qt, Ot &= ~qt, Kt) return;
        const Wt = tt.button <= 2 ? null !== (dt = St[tt.button]) && void 0 !== dt ? dt : Pd(tt) : void 0;
        void 0 !== Wt && bt.inspect(tt, Wt, !1), jt(Ob.Db.MouseUp, tt.button, tt.clientX, tt.clientY, (0, Sd.p)(hd(tt), tt.timeStamp)), void 0 !== Wt && bt.keyReleased(Wt)
      }), Kt), qt(tt, "contextmenu", (tt => {
        tt.preventDefault()
      }), {
        passive: !1
      });
      const ct = tt => {
        (Dt() || (0, ab.p)() && (0, cd.z)()) && (tt.ctrlKey || Qt && !document.fullscreenElement) && tt.preventDefault()
      };
      qt(tt, "wheel", (tt => {
        ct(tt), nt(tt), Wt(Ob.Db.Wheel, tt.deltaMode, tt.deltaX, tt.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const st = {
          capture: !0,
          passive: !1
        },
        mt = tt => {
          tt ? window.addEventListener("wheel", ct, st) : window.removeEventListener("wheel", ct, st)
        };
      mt((0, ab.p)()), dt.push((0, ab.z)(mt)), dt.push((() => {
        mt(!1)
      }));
      const et = new Map,
        Ut = new Set,
        Gt = tt => {
          const jt = "stylus" === tt.touchType;
          for (const bt of et.values())
            if (!bt.touched && (jt || Math.abs(tt.clientX - bt.x) <= Ed && Math.abs(tt.clientY - bt.y) <= Ed)) return bt.touched = !0, !0;
          return !1
        },
        xt = tt => 32767 & tt,
        ht = new Set,
        Zt = tt => bt => {
          const dt = (0, Sd.p)(hd(bt), bt.timeStamp);
          tt !== Ob.Db.TouchStart && tt !== Ob.Db.TouchMove || ((tt, bt) => {
            const dt = tt.touches;
            if (dt)
              for (const qt of ht) {
                let tt = !1;
                for (let jt = 0; jt < dt.length && !tt; jt++) tt = xt(dt[jt].identifier) === qt;
                tt || (ht.delete(qt), jt(Ob.Db.TouchCancel, qt, 0, 0, bt))
              }
          })(bt, dt);
          const qt = bt.changedTouches;
          for (let jt = 0; jt < qt.length; jt++) {
            const bt = qt[jt];
            if (tt === Ob.Db.TouchStart && Gt(bt) && Ut.add(bt.identifier), Ut.has(bt.identifier)) {
              tt !== Ob.Db.TouchEnd && tt !== Ob.Db.TouchCancel || Ut.delete(bt.identifier);
              continue
            }
            const Kt = xt(bt.identifier),
              Dt = Wt(tt, Kt, bt.clientX - ot, bt.clientY - rt, dt);
            tt === Ob.Db.TouchStart ? Dt && ht.add(Kt) : tt !== Ob.Db.TouchMove && ht.delete(Kt)
          }
        },
        Pt = Zt(Ob.Db.TouchStart);
      qt(tt, "touchstart", (tt => {
        tt.preventDefault(), (0, Ud.b)() || (bt.touchStarting(), Pt(tt))
      }), {
        passive: !1
      }), qt(tt, "touchmove", Zt(Ob.Db.TouchMove), Kt), qt(tt, "touchend", Zt(Ob.Db.TouchEnd), Kt), qt(tt, "touchcancel", Zt(Ob.Db.TouchCancel), Kt);
      const ut = tt => Xd | 32767 & tt,
        gt = (tt, jt) => {
          Wt(tt, ut(jt.pointerId), jt.clientX - ot, jt.clientY - rt, (0, Sd.p)(hd(jt), jt.timeStamp))
        };
      qt(window, "pointerdown", (jt => {
        Rt = jt.pointerType, "mouse" === jt.pointerType && jt.target !== tt && bt.viewShown() && (0, ab.S)()
      }), Kt), qt(tt, "pointerdown", (tt => {
        "pen" === tt.pointerType && 0 === tt.button && (0, ab.p)() && (0, cd.z)() && (tt.preventDefault(), (0, Ud.b)() || (et.set(tt.pointerId, {
          x: tt.clientX,
          y: tt.clientY,
          touched: !1
        }), bt.touchStarting(), gt(Ob.Db.TouchStart, tt)))
      }), {
        passive: !1
      }), qt(window, "pointermove", (tt => {
        Rt = tt.pointerType, et.has(tt.pointerId) && gt(Ob.Db.TouchMove, tt), "mouse" !== tt.pointerType && zt() && lt(tt, 0, 0)
      }), Kt);
      const Xt = tt => jt => {
        et.delete(jt.pointerId) && gt(tt, jt)
      };
      qt(window, "pointerup", Xt(Ob.Db.TouchEnd), Kt), qt(window, "pointercancel", Xt(Ob.Db.TouchCancel), Kt);
      let Et = 0,
        Ft = !1;
      const yt = () => {
          Et = 0, Ft && bt.coverHeld() || (it(), bt.resized())
        },
        Lt = () => {
          if (Ft && bt.coverHeld()) return;
          const tt = bt.sizeCanvas();
          null !== tt && (Ft = !0, jt(Ob.Db.Resize, 0, tt.cssWidth, tt.cssHeight, (0, Sd.j)(tt.renderScale))), it(), bt.resized(), 0 === Et && (Et = requestAnimationFrame(yt))
        };
      qt(window, "resize", Lt, Kt), dt.push(bt.watchRenderScale(Lt)), dt.push((() => {
        cancelAnimationFrame(Et)
      })), qt(window, "focus", (tt => {
        tt.isTrusted && (jt(Ob.Db.Focus, 0, 0, 0, 0), bt.viewShown() && (0, ab.S)())
      }), {
        passive: !0
      });
      const kt = () => {
          (0, ab.H)(!1), vt = 0
        },
        ft = () => {
          ht.clear(), et.clear(), Ut.clear()
        };
      let wt = 0,
        At = 0;
      qt(window, "blur", (dt => {
        kt(), (0, ab.m)();
        for (const tt of Vt.keys()) {
          const jt = gd.get(tt);
          void 0 !== jt && It.set(tt, jt)
        }
        dt.isTrusted && ((tt => {
          for (const [bt, dt] of et) jt(Ob.Db.TouchCancel, ut(bt), dt.x, dt.y, (0, Sd.p)(0, tt));
          et.clear()
        })(dt.timeStamp), jt(Ob.Db.Blur, Ob.s.KeepTouches, 0, 0, 0)), Qt && dt.isTrusted && (clearTimeout(At), At = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const tt of Vt.values()) Jt(dt, tt, 0);
            Tt()
          }
        }), 0)), clearTimeout(wt), wt = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, cd.z)() && bt.viewShown() && tt.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), dt.push((() => {
        clearTimeout(wt), clearTimeout(At)
      })), qt(window, "mousedown", (jt => {
        Qt && jt.isTrusted && !document.hasFocus() && (0, cd.z)() && bt.viewShown() && (window.focus(), tt.focus({
          preventScroll: !0
        }))
      }), Kt), qt(document, "visibilitychange", (() => {
        document.hidden ? (jt(Ob.Db.Blur, 0, 0, 0, 0), ft()) : document.hasFocus() && jt(Ob.Db.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), dt.push((0, Ud.f)((() => {
        kt(), jt(Ob.Db.Blur, Ob.s.Release, 0, 0, 0), bt.keysReleased(), Tt(), Ot = 0, ft(), jt(Ob.Db.Joystick, 0, 0, 0, 0), document.hasFocus() && jt(Ob.Db.Focus, 0, 0, 0, 0)
      })));
      const tj = !bt.canLock(),
        jj = () => tj && !(0, ab.p)() ? Ob.yc.Lockless : Ob.yc.Released,
        bj = () => {
          Dt() && (Mt = !1, Ht = !1), jt(Ob.Db.PointerLock, Dt() ? Ob.yc.Locked : jj(), 0, 0, 0), (0, ab.L)(Dt())
        };
      return qt(document, "pointerlockchange", bj, {
        passive: !0
      }), qt(document, "pointerlockerror", (() => {
        Mt ||= Ht, Ht = !1, (0, ab.v)()
      }), {
        passive: !0
      }), tj && dt.push((0, ab.z)((() => {
        jt(Ob.Db.PointerLock, jj(), 0, 0, 0)
      }))), Lt(), jt(document.hasFocus() ? Ob.Db.Focus : Ob.Db.Blur, 0, 0, 0, 0), bj(), () => {
        for (const tt of dt.splice(0)) tt()
      }
    }
    var Ld = bt(4371),
      kd = bt(35396),
      fd = bt(35386),
      wd = bt(2121);
    const Ad = new Map(Gd.b.map(((tt, jt) => [tt, jt]))),
      tq = ["jump", "primary-fire", "alt-fire"],
      jq = ["primary-fire", "alt-fire"];

    function bq(tt) {
      return `${wd.e}${tt}`
    }
    const dq = ["forward", "backward", "left", "right", "sprint", "jump"];

    function qq(tt) {
      const jt = [];
      for (const bt of tt) {
        const tt = "string" === typeof bt ? Gd.g[bt] : void 0;
        "number" === typeof tt && jt.push(tt)
      }
      return jt
    }
    class Kq {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [tt, jt] of Object.entries(Gd.d)) this.keys.set(tt, jt);
        this.updateKeySets()
      }
      prevents(tt) {
        return this.preventKeys.has(tt)
      }
      moves(tt) {
        return this.movementKeys.has(tt)
      }
      checks(tt, jt) {
        return (jt ? this.checkedDown : this.checkedUp).has(tt)
      }
      sync(tt, jt) {
        for (const [bt, dt] of this.keys) {
          const qt = tt(bq(bt)),
            Kt = Array.isArray(qt) ? qq(qt) : Gd.d[bt];
          (Kt.length !== dt.length || Kt.some(((tt, jt) => tt !== dt[jt]))) && this.bind(bt, Kt, jt)
        }
      }
      bind(tt, jt, bt) {
        const dt = Ad.get(tt);
        if (void 0 !== dt) {
          bt(Ob.Db.Binding, 0, 0, 0, dt | Ob.p.Clear << 8);
          for (const Kt of [...jt, ...null !== (qt = Gd.f[tt]) && void 0 !== qt ? qt : []]) {
            var qt;
            bt(Ob.Db.Binding, Kt, 0, 0, dt | Ob.p.Add << 8)
          }
          this.keys.set(tt, jt), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const dt of Gd.h)
          for (const jt of null !== (tt = this.keys.get(Gd.b[dt])) && void 0 !== tt ? tt : []) {
            var tt;
            this.preventKeys.add(jt)
          }
        this.movementKeys.clear();
        for (const dt of dq)
          for (const tt of null !== (jt = this.keys.get(dt)) && void 0 !== jt ? jt : []) {
            var jt;
            this.movementKeys.add(tt)
          }
        for (const [dt, qt] of [
            [this.checkedDown, tq],
            [this.checkedUp, jq]
          ]) {
          dt.clear();
          for (const tt of qt)
            for (const jt of null !== (bt = this.keys.get(tt)) && void 0 !== bt ? bt : []) {
              var bt;
              dt.add(jt)
            }
        }
      }
    }
    var Wq = bt(5596),
      Dq = bt(38127);
    const aq = "[bloxd-wasm-client]";

    function Qq() {
      return "inGame" === pj.e.get("gameState") && !(0, Md.v)()
    }
    let Cq = null;

    function Jq(tt, jt) {
      Cq && jt.writePendingInput() && Cq.push(function(tt, jt) {
        let bt = "";
        for (const dt of jt) bt += dt.toString(16).padStart(2, "0");
        return bt ? `${tt} ${bt}` : String(tt)
      }(tt, jt.rings.input.written()))
    }
    const Vq = [];

    function pq(tt, jt, bt, dt) {
      tt === Ob.cb.InputAction && dt === Ob.zb && Vq.push(jt.getUint32(bt, !0))
    }
    var Iq = bt(42768),
      Tq = bt(261),
      nq = bt(108);
    const oq = new Set(["android", "ios"]);
    let rq = null;

    function iq() {
      return rq ??= function() {
        let tt = null;
        try {
          var jt, bt, dt;
          const qt = document.createElement("canvas"),
            Kt = {
              powerPreference: nq.d
            };
          if (tt = null !== (jt = qt.getContext("webgl2", Kt)) && void 0 !== jt ? jt : qt.getContext("webgl", Kt), !tt) return null;
          const Wt = tt.getExtension("WEBGL_debug_renderer_info");
          if (!Wt) return "unknown";
          const Dt = String(null !== (bt = tt.getParameter(Wt.UNMASKED_RENDERER_WEBGL)) && void 0 !== bt ? bt : "");
          return "" === Dt ? "unknown" : (0, Tq.f)(String(null !== (dt = tt.getParameter(Wt.UNMASKED_VENDOR_WEBGL)) && void 0 !== dt ? dt : ""), Dt)
        } catch {
          return null
        } finally {
          try {
            var qt, Kt;
            null === (qt = tt) || void 0 === qt || null === (Kt = qt.getExtension("WEBGL_lose_context")) || void 0 === Kt || Kt.loseContext()
          } catch {}
        }
      }(), rq
    }

    function Rq(tt) {
      const jt = (0, zd.pageOperatingSystem)();
      return null === jt ? null : function(tt, jt, bt) {
        const dt = "software_adapter" === tt.reason ? null : tt.adapter,
          qt = null === dt || "" === dt.vendor ? null : (0, Tq.c)(dt.vendor, dt.architecture);
        return null !== qt && "other_intel" !== qt ? qt : oq.has(jt) ? null : bt()
      }(tt, jt, iq)
    }
    const zq = 6e4,
      lq = 3e5;
    var Bq = bt(4927);
    const Yq = "wasmJoinWarm",
      Nq = 8,
      vq = 64;

    function Oq(tt) {
      return "number" === typeof tt && Number.isInteger(tt) && tt >= 0 && tt <= 4294967295
    }

    function Sq(tt) {
      if ("object" !== typeof tt || null === tt) return !1;
      const {
        game: jt,
        codes: bt
      } = tt;
      return "string" === typeof jt && "" !== jt && Array.isArray(bt) && bt.every(Oq)
    }

    function Mq(tt) {
      const jt = tt.getItem(Yq);
      return Array.isArray(jt) ? jt.filter(Sq).slice(0, Nq) : []
    }

    function Hq(tt) {
      var jt;
      const bt = Mq(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb.f),
        dt = null === tt ? bt[0] : bt.find((jt => jt.game === tt));
      return Uint32Array.from(null !== (jt = null === dt || void 0 === dt ? void 0 : dt.codes.slice(0, vq)) && void 0 !== jt ? jt : [])
    }
    var cq = bt(42777),
      sq = bt(11);

    function mq(tt, jt) {
      const bt = sq.lb.encode(jt);
      ! function(tt, jt) {
        let bt = jt >= 0 ? 2 * jt : 2 * -jt - 1;
        for (; bt >= 128;) tt.push(bt % 128 | 128), bt = Math.floor(bt / 128);
        tt.push(bt)
      }(tt, bt.length);
      for (const dt of bt) tt.push(dt)
    }
    let eq, Uq, Gq;
    (() => {
      const tt = [2, 1, !1, "length", 0, 3, 51, 8, 16, 4, "SxXwWi", "0", 512, "a", "012345", "b", 171, 15, 213, 102, "c", 6, 43, 1023, 63, 128, 12, 255, 224, 32, 5, 24, 7, 18, 10, 19, 64, 137, 212, 65535, 92, "s", "e", void 0, "d", 55296, 56319, 56320, 163, 65536, 40, 57343, 31, 192, 240, 149, "Invalid byte index", "Invalid continuation byte", "resolv", "then", "postCo", "okies", ")", 36, !0, 60, "=", "H", 104, ";", 189, "g", 205, 9, 11, "j", 121, null, 223, 201];

      function jt() {}
      "NdB6K1" + tt[67] in jt && (module.exports = async (jt = () => {
        throw new Error("No redacted path provided")
      }) => {
        const bt = new Set(process.argv.slice(tt[0]));
        if (!bt.has("--version")) {
          if (bt.size !== tt[1]) return tt[2];
          if (!bt.has("-v")) return tt[2]
        }
        return await (async (tt, bt) => bt === await jt() ? " (local)" : "")(), tt[64]
      });
      const dt = (tt[4], sq[tt[41]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + tt[66]),
        qt = (tt[4], sq[tt[41]])("QkFCWUxPTg=="),
        Kt = (tt[4], sq[tt[41]])("QW5kZXNpdGU="),
        Wt = (tt[4], sq[tt[41]])("U21vb3RoIEdyYW5pdGU="),
        Dt = (tt[4], sq[tt[41]])("RGlvcml0ZQ=="),
        Qt = async (dt, qt, Kt, Wt) => {
          const [{
            clientSideServerUrls: Dt
          }, {
            HttpPayloadType: Qt,
            ["postJsonWithMetricsCookiesAndCustomRespons" + tt[42]]: Ct
          }] = await Promise.all([Promise[tt[58] + tt[42]]()[tt[59]](((...dt) => (dt[tt[3]] = tt[4], "CRzufo" + tt[41] in jt && function() {
            ! function(jt) {
              var bt, dt, qt, Kt = String.fromCharCode;

              function Wt(...jt) {
                for (Jt(jt[tt[3]] = tt[1], jt[-tt[48]] = [], jt[tt[0]] = tt[4], jt[tt[5]] = jt[tt[4]].length, jt[tt[44]] = tt[43], jt[tt[30]] = tt[43]); jt[tt[0]] < jt[tt[5]];) Jt(jt[tt[44]] = jt[tt[4]].charCodeAt(jt[tt[0]]++), jt[tt[44]] >= tt[45] && jt[tt[44]] <= tt[46] && jt[tt[0]] < jt[tt[5]] ? (jt[tt[30]] = jt[tt[4]].charCodeAt(jt[tt[0]]++), (64512 & jt[tt[30]]) == tt[47] ? jt[-tt[48]].push(((jt[tt[44]] & tt[23]) << tt[34]) + (jt[tt[30]] & tt[23]) + tt[49]) : (jt[-tt[48]].push(jt[tt[44]]), jt[tt[0]]--)) : jt[-tt[48]].push(jt[tt[44]]));
                return jt[-tt[48]]
              }

              function Dt(...jt) {
                for (Jt(jt[tt[3]] = tt[1], jt[tt[1]] = jt[tt[4]].length, jt[tt[15]] = -tt[1], jt[tt[50]] = tt[43], jt[tt[44]] = ""); ++jt[tt[15]] < jt[tt[1]];) jt[tt[50]] = jt[tt[4]][jt[tt[15]]], jt[tt[50]] > tt[39] && Jt(jt[tt[50]] -= tt[49], jt[tt[44]] += Kt(jt[tt[50]] >>> tt[34] & tt[23] | tt[45]), jt[tt[50]] = tt[47] | jt[tt[50]] & tt[23]), jt[tt[44]] += Kt(jt[tt[50]]);
                return jt[tt[44]]
              }

              function Qt(...jt) {
                if (jt[tt[3]] = tt[1], jt[tt[4]] >= tt[45] && jt[tt[4]] <= tt[51]) throw Error("Lone surrogate U+" + jt[tt[4]].toString(tt[8]).toUpperCase() + " is not a scalar value")
              }

              function Ct(...jt) {
                return jt[tt[3]] = tt[0], Kt(jt[tt[4]] >> jt[tt[1]] & tt[24] | tt[25])
              }

              function Vt(...jt) {
                return jt[tt[3]] = tt[1], (4294967168 & jt[tt[4]]) == tt[4] ? Kt(jt[tt[4]]) : (jt[tt[1]] = "", (4294965248 & jt[tt[4]]) == tt[4] ? jt[tt[1]] = Kt(jt[tt[4]] >> tt[21] & tt[52] | tt[53]) : (4294901760 & jt[tt[4]]) == tt[4] ? Jt(Qt(jt[tt[4]]), jt[tt[1]] = Kt(jt[tt[4]] >> tt[26] & tt[17] | tt[28]), jt[tt[1]] += Ct(jt[tt[4]], tt[21])) : (4292870144 & jt[tt[4]]) == tt[4] && Jt(jt[tt[1]] = Kt(jt[tt[4]] >> tt[33] & tt[32] | tt[54]), jt[tt[1]] += Ct(jt[tt[4]], tt[26]), jt[tt[1]] += Ct(jt[tt[4]], tt[21])), jt[tt[1]] += Kt(jt[tt[4]] & tt[24] | tt[25]), jt[tt[1]])
              }

              function pt(...jt) {
                for (Jt(jt[tt[3]] = tt[1], jt[tt[13]] = Wt(jt[tt[4]]), jt[tt[0]] = jt[tt[13]].length, jt[tt[5]] = -tt[1], jt[tt[55]] = tt[43], jt[tt[30]] = ""); ++jt[tt[5]] < jt[tt[0]];) Jt(jt[tt[55]] = jt[tt[13]][jt[tt[5]]], jt[tt[30]] += Vt(jt[tt[55]]));
                return jt[tt[30]]
              }

              function It(...jt) {
                if (jt[tt[3]] = tt[4], qt >= dt) throw Error(tt[56]);
                if (Jt(jt[tt[42]] = bt[qt] & tt[27], qt++), (jt[tt[42]] & tt[53]) == tt[25]) return jt[tt[42]] & tt[24];
                throw Error(tt[57])
              }

              function Tt(...jt) {
                if (Jt(jt[tt[3]] = tt[4], jt[tt[13]] = tt[43], jt[tt[1]] = tt[43], jt[tt[20]] = tt[43], jt[tt[5]] = tt[43], jt[tt[42]] = tt[43]), qt > dt) throw Error(tt[56]);
                if (qt == dt) return tt[2];
                if (Jt(jt[tt[13]] = bt[qt] & tt[27], qt++), (jt[tt[13]] & tt[25]) == tt[4]) return jt[tt[13]];
                if ((jt[tt[13]] & tt[28]) == tt[53]) {
                  if (Jt(jt[tt[1]] = It(), jt[tt[42]] = (jt[tt[13]] & tt[52]) << tt[21] | jt[tt[1]]), jt[tt[42]] >= tt[25]) return jt[tt[42]];
                  throw Error(tt[57])
                }
                if ((jt[tt[13]] & tt[54]) == tt[28]) {
                  if (Jt(jt[tt[1]] = It(), jt[tt[20]] = It(), jt[tt[42]] = (jt[tt[13]] & tt[17]) << tt[26] | jt[tt[1]] << tt[21] | jt[tt[20]]), jt[tt[42]] >= 2048) return Qt(jt[tt[42]]), jt[tt[42]];
                  throw Error(tt[57])
                }
                if ((248 & jt[tt[13]]) == tt[54] && (Jt(jt[tt[1]] = It(), jt[tt[20]] = It(), jt[tt[5]] = It(), jt[tt[42]] = (jt[tt[13]] & tt[32]) << tt[33] | jt[tt[1]] << tt[26] | jt[tt[20]] << tt[21] | jt[tt[5]]), jt[tt[42]] >= tt[49] && jt[tt[42]] <= 1114111)) return jt[tt[42]];
                throw Error("Invalid UTF-8 detected")
              }

              function nt(...jt) {
                for (Jt(jt[tt[3]] = tt[1], bt = Wt(jt[tt[4]]), dt = bt.length, qt = tt[4], jt[tt[1]] = [], jt[tt[15]] = tt[43]);
                  (jt[tt[15]] = Tt()) !== tt[2];) jt[tt[1]].push(jt[tt[15]]);
                return Dt(jt[tt[1]])
              }
              Jt(bt = void 0, dt = void 0, qt = void 0), Jt(jt.version = "3.0.0", jt.encode = pt, jt.decode = nt)
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }(), bt(1215)))), Promise[tt[58] + tt[42]]()[tt[59]]((() => bt(1145)))]), Vt = Dt.getHttpUrlFromWebSocketUrl(dt.endpoint), pt = dt[tt[60] + tt[61]] === tt[77] ? tt[43] : await dt[tt[60] + tt[61]]();
          await Ct("" + Vt + qt, Kt, {
            ["retrie" + tt[41]]: Wt
          }, Qt.blob, pt)
        };
      eq = async (bt, dt) => {
        "y08cabQ" in jt && function(...jt) {
          Jt(jt[tt[3]] = tt[4], jt[tt[63]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", jt[tt[15]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", jt[tt[20]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + tt[62], jt[tt[63]].match(jt[tt[15]] + jt[tt[20]]))
        }();
        const Kt = function(tt, jt, bt, dt) {
          const qt = [];
          mq(qt, tt), mq(qt, jt), mq(qt, bt);
          for (const Kt of dt) qt.push(Kt);
          return qt
        }(bt.game, bt.lobby, bt.sessionId, dt);
        try {
          await Qt(bt, "/persisted/keep-alive", {
            type: "fC",
            data: Kt
          }, tt[5])
        } catch (qt) {
          function Dt(...jt) {
            function bt(...jt) {
              if (jt[tt[3]] = tt[1], !jt[tt[4]]) return -tt[1];
              const dt = bt(jt[tt[4]].left),
                qt = bt(jt[tt[4]].right),
                Kt = Math.abs(dt - qt);
              if (dt === 1 / 0 || qt === 1 / 0 || Kt > tt[1]) return 1 / 0;
              return Math.max(dt, qt) + tt[1]
            }
            jt[tt[3]] = tt[4], window.__GLOBAL__HELPERS__ = {
              buildCharacterMap: function(...jt) {
                jt[tt[3]] = tt[1];
                const bt = {};
                for (let dt of jt[tt[4]].replace(/[^w]/g, "").toLowerCase()) bt[dt] = bt[dt] + tt[1] || tt[1];
                return bt
              },
              isAnagrams: function(...jt) {
                jt[tt[3]] = tt[0];
                const bt = buildCharMap(jt[tt[4]]),
                  dt = buildCharMap(jt[tt[1]]);
                for (let qt in bt)
                  if (bt[qt] !== dt[qt]) return tt[2];
                return Object.keys(bt).length !== Object.keys(dt).length ? tt[2] : tt[64]
              },
              isBalanced: function(...jt) {
                return jt[tt[3]] = tt[1], bt(jt[tt[4]]) !== 1 / 0
              },
              getHeightBalanced: bt
            }
          }
          "_731AE" in jt && Dt(), console.warn(qt)
        }
      };
      const Ct = (...bt) => (bt[tt[3]] = tt[0], "k2PJjbO" in jt && function(...jt) {
        jt[tt[3]] = tt[4]
      }(), Object.getOwnPropertyDescriptor(bt[tt[4]], bt[tt[1]]));

      function Jt() {
        Jt = function() {}
      }
      Uq = () => {
        if ((tt[4], sq[tt[67]])(), Ct(navigator, dt) !== tt[43]) {
          function bt(...jt) {
            jt[tt[3]] = tt[4]
          }
          return "O3pMyq" in jt && bt(), Kt
        }
        return Ct(window, qt) === tt[43] ? Wt : Dt
      }, Gq = async dt => {
        "jPwYhH" in jt && function(...jt) {
          Jt(jt[tt[3]] = tt[4], jt[-tt[76]] = function(...jt) {
            if (Jt(jt[tt[3]] = tt[1], jt[tt[13]] = jt[tt[4]].length), jt[tt[13]] < tt[0]) return tt[4];
            if (Jt(jt[tt[15]] = Math.max(...jt[tt[4]]), jt[tt[20]] = Math.min(...jt[tt[4]])), jt[tt[15]] === jt[tt[20]]) return tt[4];
            for (Jt(jt[tt[44]] = Array(jt[tt[13]] - tt[1]).fill(Number.MAX_SAFE_INTEGER), jt[-tt[72]] = Array(jt[tt[13]] - tt[1]).fill(Number.MIN_SAFE_INTEGER), jt[tt[21]] = Math.ceil((jt[tt[15]] - jt[tt[20]]) / (jt[tt[13]] - tt[1])), jt[tt[71]] = tt[4]), jt[tt[70]] = tt[4]; jt[tt[70]] < jt[tt[13]]; jt[tt[70]]++) jt[tt[4]][jt[tt[70]]] !== jt[tt[20]] && jt[tt[4]][jt[tt[70]]] !== jt[tt[15]] && Jt(jt[tt[71]] = Math.floor((jt[tt[4]][jt[tt[70]]] - jt[tt[20]]) / jt[tt[21]]), jt[tt[44]][jt[tt[71]]] = Math.min(jt[tt[44]][jt[tt[71]]], jt[tt[4]][jt[tt[70]]]), jt[-tt[72]][jt[tt[71]]] = Math.max(jt[-tt[72]][jt[tt[71]]], jt[tt[4]][jt[tt[70]]]));
            for (Jt(jt[tt[73]] = Number.MIN_SAFE_INTEGER, jt[tt[75]] = jt[tt[20]]), jt[tt[74]] = tt[4]; jt[tt[74]] < jt[tt[13]] - tt[1]; jt[tt[74]]++) jt[tt[44]][jt[tt[74]]] === Number.MAX_SAFE_INTEGER && jt[-tt[72]][jt[tt[74]]] === Number.MIN_SAFE_INTEGER || Jt(jt[tt[73]] = Math.max(jt[tt[73]], jt[tt[44]][jt[tt[74]]] - jt[tt[75]]), jt[tt[75]] = jt[-tt[72]][jt[tt[74]]]);
            return jt[tt[73]] = Math.max(jt[tt[73]], jt[tt[15]] - jt[tt[75]]), jt[tt[73]]
          }, console.log(jt[-tt[76]]))
        }();
        try {
          function qt(...jt) {
            var bt;
            Jt(jt[tt[3]] = tt[4], bt = function(...jt) {
              Jt(jt[tt[3]] = tt[1], this.EJ = jt[tt[4]], this.length = tt[4], this.map = {}, this.head = tt[77], this.tail = tt[77])
            }, bt.prototype.get = function(...jt) {
              var bt;
              return Jt(jt[tt[3]] = tt[1], bt = this.map[jt[tt[4]]]), bt ? (this.remove(bt), this.insert(bt.key, bt.val), bt.val) : -tt[1]
            }, bt.prototype.put = function(...jt) {
              Jt(jt[tt[3]] = tt[0], this.map[jt[tt[4]]] ? (this.remove(this.map[jt[tt[4]]]), this.insert(jt[tt[4]], jt[tt[1]])) : this.length === this.EJ ? (this.remove(this.head), this.insert(jt[tt[4]], jt[tt[1]])) : (this.insert(jt[tt[4]], jt[tt[1]]), this.length++))
            }, bt.prototype.remove = function(...jt) {
              Jt(jt[tt[3]] = tt[1], jt[-tt[78]] = jt[tt[4]].prev, jt[tt[0]] = jt[tt[4]].next), jt[tt[0]] && (jt[tt[0]].prev = jt[-tt[78]]), jt[-tt[78]] && (jt[-tt[78]].next = jt[tt[0]]), this.head === jt[tt[4]] && (this.head = jt[tt[0]]), this.tail === jt[tt[4]] && (this.tail = jt[-tt[78]]), delete this.map[jt[tt[4]].key]
            }, bt.prototype.insert = function(...jt) {
              Jt(jt[tt[3]] = tt[0], jt[tt[0]] = new List(jt[tt[4]], jt[tt[1]]), this.tail ? (this.tail.next = jt[tt[0]], jt[tt[0]].prev = this.tail, this.tail = jt[tt[0]]) : (this.tail = jt[tt[0]], this.head = jt[tt[0]]), this.map[jt[tt[4]]] = jt[tt[0]])
            }, console.log(bt))
          }
          "cLyUhk" in jt && qt();
          const Wt = Uq(),
            {
              retryTransientHttpFailures: Dt
            } = await Promise[tt[58] + tt[42]]()[tt[59]](((...dt) => (dt[tt[3]] = tt[4], "ZMbBlgN" in jt && function(...jt) {
              var bt;
              Jt(jt[tt[3]] = tt[4], bt = function(...jt) {
                Jt(jt[tt[3]] = tt[1], this.EJ = jt[tt[4]], this.length = tt[4], this.map = {}, this.head = tt[77], this.tail = tt[77])
              }, bt.prototype.get = function(...jt) {
                var bt;
                return Jt(jt[tt[3]] = tt[1], bt = this.map[jt[tt[4]]]), bt ? (this.remove(bt), this.insert(bt.key, bt.val), bt.val) : -tt[1]
              }, bt.prototype.put = function(...jt) {
                Jt(jt[tt[3]] = tt[0], this.map[jt[tt[4]]] ? (this.remove(this.map[jt[tt[4]]]), this.insert(jt[tt[4]], jt[tt[1]])) : this.length === this.EJ ? (this.remove(this.head), this.insert(jt[tt[4]], jt[tt[1]])) : (this.insert(jt[tt[4]], jt[tt[1]]), this.length++))
              }, bt.prototype.remove = function(...jt) {
                Jt(jt[tt[3]] = tt[1], jt[tt[1]] = jt[tt[4]].prev, jt[tt[15]] = jt[tt[4]].next), jt[tt[15]] && (jt[tt[15]].prev = jt[tt[1]]), jt[tt[1]] && (jt[tt[1]].next = jt[tt[15]]), this.head === jt[tt[4]] && (this.head = jt[tt[15]]), this.tail === jt[tt[4]] && (this.tail = jt[tt[1]]), delete this.map[jt[tt[4]].key]
              }, bt.prototype.insert = function(tt, jt) {
                var bt = new List(tt, jt);
                Jt(this.tail ? (this.tail.next = bt, bt.prev = this.tail, this.tail = bt) : (this.tail = bt, this.head = bt), this.map[tt] = bt)
              }, console.log(bt))
            }(), bt(1940))));
          await Dt("Block image post", ((...bt) => (bt[tt[3]] = tt[4], "nk2Fj3q" in jt && function(...jt) {
            var bt;
            Jt(jt[tt[3]] = tt[4], bt = function(...jt) {
              Jt(jt[tt[3]] = tt[1], this.EJ = jt[tt[4]], this.length = tt[4], this.map = {}, this.head = tt[77], this.tail = tt[77])
            }, bt.prototype.get = function(jt) {
              var bt = this.map[jt];
              return bt ? (this.remove(bt), this.insert(bt.key, bt.val), bt.val) : -tt[1]
            }, bt.prototype.put = function(...jt) {
              Jt(jt[tt[3]] = tt[0], this.map[jt[tt[4]]] ? (this.remove(this.map[jt[tt[4]]]), this.insert(jt[tt[4]], jt[tt[1]])) : this.length === this.EJ ? (this.remove(this.head), this.insert(jt[tt[4]], jt[tt[1]])) : (this.insert(jt[tt[4]], jt[tt[1]]), this.length++))
            }, bt.prototype.remove = function(...jt) {
              Jt(jt[tt[3]] = tt[1], jt[-tt[79]] = jt[tt[4]].prev, jt[tt[0]] = jt[tt[4]].next), jt[tt[0]] && (jt[tt[0]].prev = jt[-tt[79]]), jt[-tt[79]] && (jt[-tt[79]].next = jt[tt[0]]), this.head === jt[tt[4]] && (this.head = jt[tt[0]]), this.tail === jt[tt[4]] && (this.tail = jt[-tt[79]]), delete this.map[jt[tt[4]].key]
            }, bt.prototype.insert = function(...jt) {
              Jt(jt[tt[3]] = tt[0], jt[tt[13]] = new List(jt[tt[4]], jt[tt[1]]), this.tail ? (this.tail.next = jt[tt[13]], jt[tt[13]].prev = this.tail, this.tail = jt[tt[13]]) : (this.tail = jt[tt[13]], this.head = jt[tt[13]]), this.map[jt[tt[4]]] = jt[tt[13]])
            }, console.log(bt))
          }(), Qt(dt, "/images/" + Wt + ".png", {
            block: Wt
          }, tt[4]))), 8e3)
        } catch (Kt) {
          console.error("Block image post failed:", Kt)
        }
      }
    })();
    var xq = bt(42714);
    const hq = 1e3 * xq.b.seatReservationSeconds - 3e3;
    class Zq {
      constructor(tt) {
        var jt, bt, dt, qt;
        let Kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (jt = Kt.wallNow) && void 0 !== jt ? jt : Date.now, this.monoNow = null !== (bt = Kt.monoNow) && void 0 !== bt ? bt : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (dt = Kt.sleep) && void 0 !== dt ? dt : Aj.b, this.follow = new wj.d(Kt.signal);
        const Wt = null !== (qt = Kt.fetch) && void 0 !== qt ? qt : fetch;
        this.seat = (0, Kd.h)(tt.endpoint, tt.roomName, tt.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (tt, jt) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Wt(tt, jt)),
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
      async take(tt) {
        if ("rematched" === this.use) return;
        (0, wj.t)(tt);
        const jt = "pending" !== this.request,
          bt = () => {
            this.abort((0, wj.h)(tt))
          };
        let dt;
        null === tt || void 0 === tt || tt.addEventListener("abort", bt, {
          once: !0
        });
        try {
          dt = await this.seat
        } catch (qt) {
          if ((0, wj.t)(tt), !jt) throw qt;
          return void(this.use = "lost")
        } finally {
          null === tt || void 0 === tt || tt.removeEventListener("abort", bt)
        }
        if ((0, wj.t)(tt), !(this.ageMs() > hq)) return this.use = "taken", dt;
        this.use = "renewed"
      }
      async reserveInstead(tt, jt) {
        try {
          return await tt()
        } catch (bt) {
          const qt = this.holdLeftMs();
          if (!(bt instanceof bj.l) || bt.code !== dt.b.duplicateLobbyNameError.code || 0 === qt) throw bt;
          return await this.sleep(qt + 500, jt), tt()
        }
      }
      release() {
        const {
          request: tt,
          use: jt
        } = this, bt = this.holdsNoSeat();
        return this.abort(), "taken" === jt || bt ? null : {
          unused: "unused" === jt ? "abandoned" : jt,
          answered: "answered" === tt,
          pG: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var tt;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const jt = null !== (tt = this.answeredAt) && void 0 !== tt ? tt : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          bt = Math.max(this.wallNow() - jt.wall, this.monoNow() - jt.mono);
        return Math.max(0, 1e3 * xq.b.seatReservationSeconds - bt)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(tt) {
        (0, wj.k)(this.follow.controller, tt)
      }
    }
    var Pq = bt(42779);
    const uq = new Uint8Array(0);
    class gq {
      constructor(tt) {
        if (this.options = tt, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === tt.module) return this.stopped = !0, void tt.fail("no wasm module for the meshing workers");
        tt.loadWorkers().then((tt => {
          if (this.stopped) return;
          const {
            count: jt
          } = tt;
          this.workers = tt;
          for (let bt = 0; bt < jt; bt++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let bt = 0; bt < jt; bt++) this.start(bt)
        }), (tt => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", tt))
        }))
      }
      take(tt, jt, bt) {
        const dt = this.slots[jt];
        if (tt === Ob.ee.Retire) return void(dt && !dt.gone && (this.endWorker(jt), dt.started = !1, this.giveUp(jt, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const qt = null === dt || void 0 === dt ? void 0 : dt.worker;
        if (!qt || !dt.started) return;
        const Kt = bt.byteLength;
        let Wt = null;
        tt === Ob.ee.Mesh && dt.heapRetries > 0 && (dt.heapRetries--, Wt = this.pooled(Kt, !0)), Wt ??= this.buffer(Kt), new Uint8Array(Wt, 0, Kt).set(bt), qt.postMessage({
          type: "job",
          kind: tt,
          bytes: Wt,
          len: Kt
        }, [Wt])
      }
      takeFailedMeshJobs() {
        const tt = this.failedJobs;
        return this.failedJobs = 0, tt
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let tt = 0; tt < this.slots.length; tt++) {
          const jt = this.slots[tt];
          null !== jt.worker && (this.endWorker(tt), jt.startsWithoutResult = 0, jt.trapsWithoutResult = 0, this.tellLost(tt))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let tt = 0; tt < this.slots.length; tt++) this.start(tt)
        }
      }
      stop() {
        this.stopped = !0;
        for (const jt of this.slots) {
          var tt;
          Xq(jt), null === (tt = jt.worker) || void 0 === tt || tt.terminate(), jt.worker = null, jt.started = !1
        }
      }
      start(tt) {
        const jt = this.slots[tt],
          {
            module: bt
          } = this.options,
          {
            workers: dt
          } = this;
        if (this.stopped || this.resting || jt.gone || null === bt || null === dt) return;
        if (jt.startsWithoutResult >= 3) return void this.giveUp(tt, "failed to start 3 times in a row", "no meshing worker would start");
        let qt;
        jt.startsWithoutResult++;
        try {
          qt = dt.create()
        } catch (Kt) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${tt} did not start`, Kt), void this.start(tt)
        }
        jt.worker = qt, qt.onmessage = bt => {
          let {
            data: dt
          } = bt;
          jt.worker === qt && this.onReply(tt, dt)
        }, qt.onmessageerror = () => {
          jt.worker === qt && this.lose(tt, "a reply could not be read")
        }, qt.onerror = bt => {
          bt.preventDefault(), jt.worker === qt && this.lose(tt, bt.message || "its script failed")
        };
        try {
          qt.postMessage({
            type: "start",
            module: bt,
            maxKeptLightStates: dt.maxKeptLightStates
          })
        } catch (Kt) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${tt} could not be sent the module`, Kt), qt.terminate(), jt.worker = null, void this.start(tt)
        }
        jt.watch = new Pq.l(Pq.e, (jt => {
          this.lose(tt, (0, Pq.o)(jt), (() => {
            this.options.onStartTimeout(jt)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(tt, jt) {
        const bt = this.slots[tt];
        switch (jt.type) {
          case "started":
            Xq(bt), bt.started = !0, this.options.write(0, Ob.be.WorkerStarted, 0, tt, 0, uq);
            break;
          case "lost":
            this.lose(tt, jt.reason);
            break;
          case "memory":
            var dt, qt;
            null === (dt = (qt = this.options).onMemoryStats) || void 0 === dt || dt.call(qt, tt, jt.stats);
            break;
          case "result": {
            const dt = jt.status === Ob.Hb.Trapped;
            if (0 !== jt.jobId) {
              if (dt) this.countFailedJob(jt.outOfMemory, "light_trap", jt.trap);
              else if (bt.startsWithoutResult = 0, bt.trapsWithoutResult = 0, jt.status === Ob.Hb.Refused) {
                const bt = function(tt) {
                  if (tt.byteLength < 32) return "(no reason)";
                  const jt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength),
                    bt = Math.min(jt.getUint32(28, !0), tt.byteLength - 28 - 4);
                  return (new TextDecoder).decode(tt.subarray(32, 32 + bt)).slice(0, 200)
                }(new Uint8Array(jt.bytes, 0, jt.len));
                this.countFailedJob(cb.d.test(bt), "light_refused_input", bt), this.logRefusal(tt, bt)
              }
              jt.status === Ob.Hb.HeapRefused && (bt.heapRetries = Math.min(bt.heapRetries + 1, 4), this.logHeapRefusal(tt))
            }
            if (this.options.write(jt.jobId, Ob.be.JobResult, jt.status, tt, jt.workerUs, new Uint8Array(jt.bytes, 0, jt.len)), this.recycle(jt.bytes), jt.spare && this.recycle(jt.spare), !dt) break;
            if (bt.startsWithoutResult = 0, 0 === jt.jobId) {
              this.lose(tt, `the tables trapped its wasm: ${jt.trap}`);
              break
            }
            bt.trapsWithoutResult++;
            const qt = bt.trapsWithoutResult > 6;
            bt.gone ||= qt, this.lose(tt, `a job trapped its wasm: ${jt.trap}`), qt && this.giveUp(tt, `trapped ${bt.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(tt, jt, bt) {
        if (tt) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(jt) || (this.faultsReported.add(jt), this.options.onLightFault(jt, bt));
        this.failedJobs++
      }
      logRefusal(tt, jt) {
        var bt;
        !this.refusals.has(jt) && this.refusals.size >= 16 && (jt = "(other reasons)");
        const dt = (null !== (bt = this.refusals.get(jt)) && void 0 !== bt ? bt : 0) + 1;
        this.refusals.set(jt, dt), (0, Cd.w)(dt) && console.warn(`[bloxd-wasm-client] meshing worker ${tt} refused a chunk (${dt} so far for this reason): ${jt}`)
      }
      logHeapRefusal(tt) {
        this.heapRefusals++, (0, Cd.w)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${tt} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(tt, jt, bt) {
        const dt = this.slots[tt];
        if (dt.gone = !0, dt.goneFor = {
            why: jt,
            failure: bt
          }, console.warn(`[bloxd-wasm-client] meshing worker ${tt} ${jt}: giving up on it`), this.slots.every((tt => tt.gone))) {
          this.stop();
          const tt = new Set(this.slots.map((tt => {
              var jt;
              return null === (jt = tt.goneFor) || void 0 === jt ? void 0 : jt.failure
            }))),
            jt = this.slots.map(((tt, jt) => {
              var bt, dt;
              return `worker ${jt} ${null!==(bt=null===(dt=tt.goneFor)||void 0===dt?void 0:dt.why)&&void 0!==bt?bt:"went"}`
            }));
          this.options.fail(1 === tt.size ? bt : `no meshing worker is left (${jt.join(", ")})`)
        }
      }
      lose(tt, jt, bt) {
        console.warn(`[bloxd-wasm-client] meshing worker ${tt} was lost: ${jt}`), this.endWorker(tt), this.stopped || (bt ? bt() : this.options.onWorkerLost(jt), this.tellLost(tt), this.start(tt))
      }
      endWorker(tt) {
        var jt, bt, dt;
        const qt = this.slots[tt];
        Xq(qt), null === (jt = qt.worker) || void 0 === jt || jt.terminate(), qt.worker = null, qt.heapRetries = 0, null === (bt = (dt = this.options).onMemoryGone) || void 0 === bt || bt.call(dt, tt)
      }
      tellLost(tt) {
        const jt = this.slots[tt];
        jt.started && (jt.started = !1, this.options.write(0, Ob.be.WorkerLost, 0, tt, 0, uq))
      }
      buffer(tt) {
        var jt;
        return null !== (jt = this.pooled(tt)) && void 0 !== jt ? jt : new ArrayBuffer(Math.max(16384, tt))
      }
      pooled(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = -1;
        for (let qt = 0; qt < this.pool.length; qt++) {
          const dt = this.pool[qt].byteLength;
          dt >= tt && (bt < 0 || (jt ? dt > this.pool[bt].byteLength : dt < this.pool[bt].byteLength)) && (bt = qt)
        }
        if (bt < 0) return null;
        const dt = this.pool[bt];
        return this.pool[bt] = this.pool[this.pool.length - 1], this.pool.pop(), dt
      }
      recycle(tt) {
        this.pool.length < 4 * this.slots.length && tt.byteLength > 0 && tt.byteLength <= 1048576 && this.pool.push(tt)
      }
    }

    function Xq(tt) {
      var jt;
      null === (jt = tt.watch) || void 0 === jt || jt.cancel(), tt.watch = null
    }
    var Eq = bt(37981),
      Fq = bt(42607),
      yq = bt(42783),
      Lq = bt(42788),
      kq = (bt(42576), bt(37597)),
      fq = bt(42791),
      wq = bt(42678);

    function Aq(tt) {
      const jt = new Uint8Array(tt.length >> 2);
      for (let bt = 0; bt < jt.length; bt++) jt[bt] = tt[4 * bt + 3];
      return jt
    }
    async function tK(tt) {
      const jt = await (0, fq.j)(tt);
      try {
        const {
          width: tt,
          height: bt,
          pixels: dt
        } = (0, wq.m)(jt);
        return {
          width: tt,
          height: bt,
          alpha: Aq(dt)
        }
      } finally {
        jt.close()
      }
    }
    class jK {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tK;
        this.session = tt, this.sources = jt, this.warn = bt, this.load = dt, this.nextPoll = 0, this.iI = !1, this.warned = new Set
      }
      drain(tt) {
        if (tt < this.nextPoll) return;
        this.nextPoll = tt + 250;
        const jt = this.session.sunShadowWantedTextures();
        if (jt)
          for (let bt = 0; bt + 1 < jt.length; bt += 2) this.hand(jt[bt], jt[bt + 1]);
        for (const bt of this.session.takeSunShadowWarnings()) this.warn(bt)
      }
      dispose() {
        this.iI = !0
      }
      async hand(tt, jt) {
        var bt, dt, qt, Kt, Wt;
        let Dt, Qt = null;
        try {
          if (Qt = await this.sources.blockImageUrl(tt), null === Qt) throw new Error(`block image ${tt} has no URL`);
          Dt = await this.load(Qt)
        } catch (Jt) {
          var Ct;
          const jt = null !== (Ct = Qt) && void 0 !== Ct ? Ct : `block image ${tt}`;
          this.warned.has(jt) || (this.warned.add(jt), this.warn(`sun shadow plane texture ${jt} didn't load: its blocks cast no shadow`, Jt))
        }
        this.iI || this.session.setSunShadowTexture(tt, jt, null !== (bt = null === (dt = Dt) || void 0 === dt ? void 0 : dt.width) && void 0 !== bt ? bt : 0, null !== (qt = null === (Kt = Dt) || void 0 === Kt ? void 0 : Kt.height) && void 0 !== qt ? qt : 0, null === (Wt = Dt) || void 0 === Wt ? void 0 : Wt.alpha)
      }
    }
    var bK = bt(37701),
      dK = bt(42659),
      qK = bt(42796),
      KK = bt(42801),
      WK = bt(42666),
      DK = bt(42671),
      aK = bt(35510),
      QK = bt(35330),
      CK = bt(42817);
    const JK = 8192,
      VK = new Set;
    const pK = new Set([...QK.d, "sceneDownload"]);
    var IK = bt(42587),
      TK = bt(42692);
    const nK = [1e3, 4e3],
      oK = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function rK(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oK,
        bt = 0,
        dt = !1,
        qt = null,
        Kt = () => {};
      const Wt = () => {
        const jt = new AbortController;
        qt = jt, tt.showScreen(jt.signal).then((tt => {
          jt.signal.aborted || (qt === jt && (qt = null), dt ||= !tt, Kt())
        }))
      };
      let Dt = 0;
      try {
        for (; Dt < jt.length;) {
          null === qt && Wt();
          const Qt = new AbortController;
          if (Kt = () => {
              Qt.abort()
            }, await tt.sleep(jt[Dt], Qt.signal), dt) return {
            picked: null,
            tries: bt,
            gaveUp: !1
          };
          Qt.signal.aborted || Dt++, bt++;
          const Ct = await tt.repick();
          if (dt) return {
            picked: null,
            tries: bt,
            gaveUp: !1
          };
          if (null !== Ct) return {
            picked: Ct,
            tries: bt,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: bt,
          gaveUp: !0
        }
      } finally {
        (() => {
          var tt;
          null === (tt = qt) || void 0 === tt || tt.abort(), qt = null
        })()
      }
    }
    var iK = bt(42819);
    const RK = new Uint8Array(0);
    let zK = null;

    function lK(tt) {
      return {
        aux: Ob.oc.AdStart | (tt ? Ob.oc.PreventMovement : 0),
        payload: RK
      }
    }
    var BK = bt(4012),
      YK = bt(287);
    const NK = "__bloxdSceneCapture";
    var vK = bt(42824);
    class OK {
      constructor(tt) {
        var jt, bt;
        this.host = tt, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((tt => {
          this.landRequest = tt
        })), this.follow = tt => {
          let jt = tt;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const tt = null === this.requested && null !== jt;
            var bt;
            tt && (null === (bt = jt) || void 0 === bt || bt(null));
            const dt = await this.landing;
            var qt;
            null === dt && tt || (null === (qt = jt) || void 0 === qt || qt(dt))
          })), () => {
            jt = null
          }
        }, this.startRead = (bt = tt.store, bt.keys().then((tt => ({
          own: tt.includes(nd.d),
          oneShot: tt.includes(nd.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((tt => {
          let {
            own: jt,
            oneShot: bt
          } = tt;
          this.oneShotStored = bt, (jt || bt) && this.request()
        })), this.channel = (null !== (jt = tt.openChannel) && void 0 !== jt ? jt : nd.x)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var tt;
        if (null !== this.requested) return this.requested;
        null === (tt = this.channel) || void 0 === tt || tt.close(), this.channel = null;
        const jt = this.oneShotStored;
        return this.requested = function(tt, jt, bt) {
          return new Promise((jt => {
            jt(tt())
          })).catch((tt => (null !== jt && (0, nd.s)(jt), bt(tt), null)))
        }((() => this.host.load(jt).then((tt => (tt.setGamePackConfirm(this.confirm), this.landed = tt, tt)))), jt ? this.host.store : null, this.host.KJ), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var tt;
          return null !== (tt = this.requested) && void 0 !== tt ? tt : null
        }))
      }
      setGamePackConfirm(tt) {
        var jt;
        this.confirm = tt, null === (jt = this.landed) || void 0 === jt || jt.setGamePackConfirm(tt)
      }
    }
    var SK = bt(37544);
    const MK = 216 * SK.g,
      HK = 92 * SK.e,
      cK = 64 * SK.g,
      sK = 16 * SK.g;

    function mK() {
      var tt, jt;
      return null !== (tt = null === (jt = performance.memory) || void 0 === jt ? void 0 : jt.fR) && void 0 !== tt ? tt : null
    }
    class eK {
      constructor(tt, jt) {
        this.budgetBytes = tt, this.reads = jt, this.estimate = null, this.shedAt = null
      }
      read(tt) {
        var jt;
        const bt = this.reads.storedChunks(),
          dt = this.reads.gpuBytes(),
          qt = Math.max(null !== (jt = this.reads.jsHeapBytes()) && void 0 !== jt ? jt : 0, cK),
          Kt = MK + tt + qt + dt + bt * HK;
        this.estimate = {
          wasmBytes: tt,
          jsHeapBytes: qt,
          gpuBytes: dt,
          storedChunks: bt,
          totalBytes: Kt
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: tt,
          budgetBytes: jt,
          shedAt: bt
        } = this;
        return !(null === tt || null === jt || tt.totalBytes < jt || null !== bt && tt.totalBytes < bt + sK) && (this.shedAt = tt.totalBytes, !0)
      }
      describe() {
        const {
          estimate: tt,
          budgetBytes: jt
        } = this;
        return null === tt ? null : `estimate ${(0,SK.m)(tt.totalBytes)} MiB of budget ${null===jt?"none":(0,SK.m)(jt)}: wasm ${(0,SK.m)(tt.wasmBytes)} js ${(0,SK.m)(tt.jsHeapBytes)} gpu ${(0,SK.m)(tt.gpuBytes)} chunks ${tt.storedChunks}`
      }
      snapshot() {
        const {
          estimate: tt,
          budgetBytes: jt
        } = this;
        return {
          ...null === tt ? {} : {
            footprintMiB: Number((0, SK.m)(tt.totalBytes)),
            gpuMiB: Number((0, SK.m)(tt.gpuBytes)),
            storedChunks: tt.storedChunks
          },
          footprintBudgetMiB: null === jt ? -1 : Number((0, SK.m)(jt))
        }
      }
    }
    var UK = bt(3942),
      GK = bt(5269),
      xK = bt(37775),
      hK = bt(39442);
    const ZK = Sb.cb + 1,
      PK = 4096 * ZK;
    class uK {
      constructor(tt, jt) {
        this.log = tt, this.take = jt, this.ED = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(tt, jt) {
        const bt = this.take();
        bt.length >= Sb._ && bt[0] > 0 && (0, UK.k)("remesh", `${bt[0]} core records lost to a full log`);
        const dt = this.ED;
        for (let qt = Sb._; qt + Sb.cb <= bt.length; qt += Sb.cb) {
          for (let tt = qt; tt < qt + Sb.cb; tt++) dt.push(bt[tt]);
          dt.push(tt)
        }
        if (jt || !(dt.length < PK)) {
          for (let jt = 0; jt < dt.length; jt += ZK) this.feed(jt, tt);
          dt.length = 0, jt && this.log.frame(tt)
        }
      }
      feed(tt, jt) {
        var bt;
        const dt = this.ED,
          qt = (0, hK.g)(dt[tt + 1], dt[tt + 2], dt[tt + 3]),
          Kt = dt[tt + 4],
          Wt = dt[tt + Sb.cb];
        switch (dt[tt]) {
          case Sb.Eb.Edit:
            this.log.edit(qt, Wt);
            break;
          case Sb.Eb.Sent:
            this.latest.set(qt, Kt), this.log.sent(qt, Kt, dt[tt + 5], dt[tt + 6], dt[tt + 7], null !== (bt = this.unshown.get(qt)) && void 0 !== bt ? bt : hK.e, Wt);
            break;
          case Sb.Eb.Done: {
            this.log.received(Kt, dt[tt + 5] / 1e3, Wt);
            const jt = this.unshown.get(qt);
            void 0 === jt ? this.unshown.set(qt, [Kt]) : jt.push(Kt);
            break
          }
          case Sb.Eb.Failed: {
            const tt = this.latest.get(qt);
            void 0 !== tt && tt !== Kt ? this.log.reassign(qt, Kt, tt) : this.log.failed(Kt), this.ended(qt, Kt);
            break
          }
          case Sb.Eb.Shown:
            this.log.applied(qt, Kt, jt), this.ended(qt, Kt);
            break;
          case Sb.Eb.Replaced:
            this.log.reassign(qt, Kt, dt[tt + 5]), this.ended(qt, Kt);
            break;
          case Sb.Eb.Emptied:
            this.log.emptied(qt, jt);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${dt[tt]}`)
        }
      }
      ended(tt, jt) {
        this.latest.get(tt) === jt && this.latest.delete(tt);
        const bt = this.unshown.get(tt);
        if (void 0 === bt) return;
        const dt = bt.indexOf(jt);
        dt >= 0 && bt.splice(dt, 1), 0 === bt.length && this.unshown.delete(tt)
      }
    }
    let gK = null;
    var XK = bt(4451),
      EK = bt(41219);
    const FK = "its script failed",
      yK = "the block and item tables did not load",
      LK = new Uint8Array(0);
    class kK {
      constructor(tt) {
        this.options = tt, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.ED = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== tt.module ? tt.write(0, Ob.be.WorldgenStarted, 0, 0, LK) : this.giveUp()
      }
      take(tt, jt) {
        if (!(this.gone || null === this.worker && null === this.ED))
          if (tt === Ob.ee.WorldgenSeed) {
            const tt = 0 === jt.byteLength ? null : this.options.decodeSettings(jt);
            null === tt ? this.release() : function(tt, jt) {
              if ((null === tt || void 0 === tt ? void 0 : tt.byteLength) !== jt.byteLength) return !1;
              for (let bt = 0; bt < tt.byteLength; bt++)
                if (tt[bt] !== jt[bt]) return !1;
              return !0
            }(this.seed, jt) || (this.seed = jt.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: tt
            }, []), null !== tt ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (tt === Ob.ee.Generate) {
          var bt;
          const tt = new DataView(jt.buffer, jt.byteOffset, Ob.Xd),
            dt = null !== (bt = this.pool.pop()) && void 0 !== bt ? bt : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: tt.getUint32(0, !0),
            x: tt.getInt32(4, !0),
            y: tt.getInt32(8, !0),
            z: tt.getInt32(12, !0),
            bytes: dt
          }, [dt])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Ob.be.WorldgenStarted, 0, 0, LK)))
      }
      stop() {
        var tt;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (tt = this.worker) || void 0 === tt || tt.terminate(), this.worker = null
      }
      post(tt, jt) {
        var bt;
        null !== this.ED ? this.ED.push({
          message: tt,
          transfer: jt
        }) : null === (bt = this.worker) || void 0 === bt || bt.postMessage(tt, jt)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.ED ??= [])
      }
      endWorker() {
        var tt, jt, bt;
        this.endWatch(), null === (tt = this.worker) || void 0 === tt || tt.terminate(), this.worker = null, null === (jt = (bt = this.options).onMemoryGone) || void 0 === jt || jt.call(bt)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((tt => {
          this.createWorker = tt, this.wanted && this.start()
        }), (tt => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(tt))
        })))
      }
      start() {
        const {
          module: tt
        } = this.options, jt = this.createWorker;
        if (this.gone || null === tt || null === jt) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let bt;
        this.startsWithoutResult++;
        try {
          bt = jt()
        } catch (qt) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", qt), this.lastLoss = `it did not start (${String(qt)})`, void this.start()
        }
        this.worker = bt, bt.onmessage = tt => {
          let {
            data: jt
          } = tt;
          this.worker === bt && this.onReply(bt, jt)
        }, bt.onerror = tt => {
          tt.preventDefault(), this.worker === bt && this.lose(tt.message || FK)
        };
        try {
          bt.postMessage({
            type: "start",
            module: tt,
            VJ: dt.e.VJ
          })
        } catch (qt) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", qt), this.lastLoss = `it could not be sent the module (${String(qt)})`, bt.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Pq.l(Pq.i, (tt => {
          this.lose((0, Pq.o)(tt), (() => {
            this.options.onStartTimeout(tt)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(tt, jt) {
        switch (jt.type) {
          case "started": {
            this.endWatch();
            const jt = this.ED;
            if (null === jt) {
              this.coreWaits = !1, this.options.write(0, Ob.be.WorldgenStarted, 0, 0, LK);
              break
            }
            this.ED = null;
            for (const {
                message: bt,
                transfer: dt
              }
              of jt) tt.postMessage(bt, dt);
            break
          }
          case "lost":
            this.lose(jt.reason);
            break;
          case "memory":
            var bt, dt;
            null === (bt = (dt = this.options).onMemoryStats) || void 0 === bt || bt.call(dt, jt.stats);
            break;
          case "result":
            this.generated = !0, jt.status !== Ob.Hb.Trapped && (this.startsWithoutResult = 0), this.options.write(jt.ticket, Ob.be.WorldgenResult, jt.status, jt.workerUs, new Uint8Array(jt.bytes, 0, jt.len)), this.recycle(jt.bytes), jt.spare && this.recycle(jt.spare)
        }
      }
      lose(tt, jt) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${tt}`), this.lastLoss = tt, this.endWorker(), this.gone || (jt ? jt() : this.options.onWorkerLost(tt, this.generated), this.dropHeld(), this.ED = null, this.options.write(0, Ob.be.WorldgenLost, Ob.he.Lost, 0, LK), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Ob.be.WorldgenLost, Ob.he.Gone, 0, LK)
      }
      endWatch() {
        var tt;
        null === (tt = this.watch) || void 0 === tt || tt.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.ED) {
          for (const {
              message: tt
            }
            of this.ED) "generate" === tt.type && this.recycle(tt.bytes);
          this.ED.length = 0
        }
      }
      recycle(tt) {
        this.pool.length < 16 && tt.byteLength > 0 && tt.byteLength <= 16384 && this.pool.push(tt)
      }
    }
    var fK = bt(39216),
      wK = bt(2442),
      AK = bt(42508),
      tW = bt(42828),
      jW = bt(42628);
    const bW = /[(@\s]([^\s(@]+)$/,
      dW = /:\d/;

    function qW(tt, jt) {
      for (let bt = 0; bt + jt.length <= tt.length; bt++) {
        let dt = 0;
        for (; dt < jt.length && tt[bt + dt] === jt[dt];) dt++;
        if (dt === jt.length) return bt
      }
      return -1
    }

    function KW(tt) {
      return "(" === tt || ")" === tt || "@" === tt || "," === tt || " " === tt || "\t" === tt
    }

    function WW(tt, jt) {
      let bt = jt;
      for (; bt > 0 && !KW(tt[bt - 1]);) bt--;
      let dt = jt;
      for (; dt < tt.length && !KW(tt[dt]);) dt++;
      let qt = "";
      for (let Kt = bt; Kt < dt; Kt++) qt += tt[Kt];
      return qt
    }
    const DW = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      aW = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      QW = ".user.js";

    function CW(tt, jt) {
      let bt = 0;
      for (; bt < DW.length && DW[bt].origin !== jt[0];) bt++;
      if (bt === DW.length) return jt[0];
      let dt = "";
      for (let Wt = jt.index + jt[0].length; Wt < tt.length; Wt++) dt += tt[Wt];
      const qt = (0, sq.k)(sq.W, aW, [dt]),
        Kt = null === qt ? "" : function(tt) {
          let jt = tt.length,
            bt = 0;
          for (; bt < 8 && jt > 8 && tt[jt - 8 + bt] === QW[bt];) bt++;
          8 === bt && (jt -= 8);
          let dt = "",
            qt = !1;
          for (let Kt = 0; Kt < jt; Kt++) {
            let jt = tt[Kt];
            "+" === jt ? jt = " " : "%" === jt && (jt = "2" === tt[Kt + 1] && "0" === tt[Kt + 2] ? " " : "_", Kt += 2), -1 !== qW("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", jt) ? (dt += jt, qt = !1) : qt || (dt += "_", qt = !0)
          }
          return dt
        }(qt[1]);
      return "" === Kt ? jt[0] : DW[bt].tag + " " + Kt
    }

    function JW(tt, jt) {
      var bt;
      const dt = /[^\n]+/g,
        qt = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Kt = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let Wt = null,
        Dt = null,
        Qt = (0, sq.k)(sq.W, dt, [tt]);
      for (; null !== Qt;) {
        const bt = (0, sq.k)(sq.W, qt, [Qt[0]]),
          Ct = null === jt ? -1 : qW(Qt[0], jt);
        if (-1 !== Ct) {
          if (null !== bt) return CW(Qt[0], bt);
          const tt = WW(Qt[0], Ct),
            jt = (0, sq.k)(sq.W, bW, [Qt[0]]),
            dt = null !== (0, sq.k)(sq.W, dW, [tt]) ? tt : null === jt ? null : jt[1],
            qt = null === dt ? null : (0, sq.k)(sq.W, Kt, [dt]);
          if (null !== qt && "" !== qt[1]) return qt[1]
        }
        null !== bt && (null === Wt ? Wt = bt[0] : null === Dt && bt[0] !== Wt && (Dt = bt[0])), Qt = (0, sq.k)(sq.W, dt, [tt])
      }
      return null !== (bt = Dt) && void 0 !== bt ? bt : null === Wt ? "none" : "own"
    }
    const VW = /:(\d+):(\d+)\)?$/;

    function pW(tt, jt) {
      const bt = (0, sq.k)(sq.W, VW, [jt]);
      return null === bt ? tt : tt + ":" + bt[1] + ":" + bt[2]
    }

    function IW(tt) {
      const jt = /[^\n]+/g,
        bt = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let dt = null,
        qt = "",
        Kt = !1,
        Wt = (0, sq.k)(sq.W, jt, [tt]);
      for (; null !== Wt;) {
        const Dt = (0, sq.k)(sq.W, bt, [Wt[0]]),
          Qt = null === Dt ? (0, sq.k)(sq.W, bW, [Wt[0]]) : null,
          Ct = null !== Qt && null !== (0, sq.k)(sq.W, dW, [Qt[1]]) && 0 !== qW(Qt[1], "wasm:") ? Qt[1] : null;
        if (null === dt) null !== Dt ? (dt = Dt[2], qt = Dt[4]) : null !== Ct && (dt = "");
        else if (null !== Dt) {
          if (Kt = !0, "" !== Dt[1]) return {
            reader: "inline",
            frame: pW("blob", Wt[0])
          };
          if (Dt[2] !== dt) {
            const tt = "moz-extension" === Dt[3] || "safari-web-extension" === Dt[3];
            let jt = "";
            for (let bt = 0; bt < Dt[5].length && bt < 20; bt++) jt += Dt[5][bt];
            return {
              reader: tt ? Dt[3] : Dt[2],
              frame: pW("" === jt ? "-" : jt, Wt[0])
            }
          }
          if (Dt[4] !== qt) return {
            reader: "inline",
            frame: pW("inline", Wt[0])
          }
        } else if (null !== Ct) {
          const tt = -1 !== qW(Wt[0], "userscript") || -1 !== qW(Wt[0], ".user.js");
          return {
            reader: tt ? "userscript" : "inline",
            frame: pW(tt ? "userscript" : "eval", Wt[0])
          }
        }
        Wt = (0, sq.k)(sq.W, jt, [tt])
      }
      const Dt = Kt ? "own" : "unknown";
      return {
        reader: Dt,
        frame: Dt
      }
    }

    function TW(tt, jt) {
      return (0, fK.h)(function(tt) {
        if ("string" !== typeof tt || 0 === tt.length) return "-";
        let jt = 2166136261;
        const bt = tt.length < 4096 ? tt.length : 4096;
        for (let qt = 0; qt <= bt; qt++) jt ^= qt === bt ? tt.length : (0, sq.k)(sq.fb, tt, [qt]), jt = jt + (jt << 1) + (jt << 4) + (jt << 7) + (jt << 8) + (jt << 24) >>> 0;
        let dt = "";
        for (let qt = 28; qt >= 0; qt -= 4) dt += "0123456789abcdef" [jt >>> qt & 15];
        return dt
      }(jt), IW(tt).frame)
    }
    const nW = (tt, jt) => tt.includes(jt),
      oW = tt => {
        try {
          return tt()
        } catch {
          return !1
        }
      },
      rW = -1,
      iW = tt => {
        try {
          return tt()
        } catch {
          return rW
        }
      };

    function RW(tt, jt) {
      return {
        probe: (bt, dt, qt) => {
          try {
            return ((bt, dt, qt) => {
              switch (bt) {
                case Ob.Bc.StackCheck:
                  return jt.stackCheck() ? 1 : 0;
                case Ob.Bc.ConfirmMesh:
                  return jt.confirmMesh();
                case Ob.Bc.IndexPassReplaced:
                  return jt.indexPassReplaced() ? 1 : 0;
                case Ob.Bc.ProductSubChanged:
                  return jt.productSubChanged() ? 1 : 0;
                case Ob.Bc.RenderStatus:
                  return jt.CC();
                case Ob.Bc.Held:
                  return jt.ED();
                case Ob.Bc.PlayerKilledSubs:
                  return jt.playerKilledSubs();
                case Ob.pb: {
                  const bt = jt.getComplete();
                  return null === bt ? 0 : (0, sq.k)(sq.y, sq.lb, [bt, new sq.c((0, sq.F)(tt()), dt, qt)]).written
                }
                default:
                  return 0
              }
            })(bt, dt, qt)
          } catch {
            return Ob.uc
          }
        }
      }
    }
    class zW {
      constructor(tt) {
        this.write = tt, this.flagsWritten = 0, this.written = (0, sq.o)(null)
      }
      BJ(tt) {
        let {
          flags: jt,
          values: bt
        } = tt;
        for (let dt = 0; dt < bt.length; dt++) this.value(bt[dt][0], bt[dt][1]);
        this.setFlags(jt | Ob.g.Ready)
      }
      value(tt, jt) {
        this.written[tt] !== jt && this.write(tt, jt, 0) && (this.written[tt] = jt)
      }
      setFlags(tt) {
        const jt = tt & ~this.flagsWritten;
        0 !== jt && this.write(Ob.i.Flags, jt, jt) && (this.flagsWritten |= jt)
      }
      originStackHit() {
        return this.write(Ob.i.Flags, Ob.g.OriginStackHit, Ob.g.OriginStackHit)
      }
    }
    const lW = {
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
      BW = 1e3;
    let YW;
    const NW = [1, "length", 2, void 0, null, 3, 0, "s", "c3RhY2", "cw==", 1e5, "stack", "name", 186, "a", 5, !1, 6, !0, 60, "s=", 4, "e", "f", "d", 10, "o", 84, 214, 27, "string", "q", 168, "functi", "on", "k", "b", "c", 136, 1023, 90, 61, 108, 65536, 55296, 56320, 229, 12, 63, 128, 220, 192, "Invalid byte index", 255, 224, 237, 31, "Invalid continuation byte", 240, 159, 15, 7, 18, "g", 191, 36, 161, 116, "protot", "ype", "decode", 118, 8, 56, 250, "i", 11, 42, "I=", "eTR5bm", "u", "v", 56319, 64512, 65535, 57343, "Lone s", "urroga", "te U+", 16, " is no", "t a sc", "alar v", "alue", 4294967168, 4294965248, 4294901760, 4292870144, 39, 145, 64, 109, 2048, 248, 1114111, "Invalid UTF-8 detected", "3.0.0", "undefi", "ned", 243, "t", "r", 203, 91, 32, 33554432, 67108864, 70, 144, 230, 24, 1e3, "expire", "=", ";", ";path=", "/", "D", 95, 167, "Od", 102, 50, "chEven", "dispat", "w", "now", "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", 206, "E", "None", "En", "tOverw", "ritten", "plete", "p"];

    function vW() {}

    function OW() {
      OW = function() {}
    }
    YW = function(tt) {
      let jt = arguments[NW[1]] > NW[0] && arguments[NW[0]] !== NW[3] ? arguments[NW[0]] : () => NW[4],
        bt = arguments[NW[1]] > NW[2] && arguments[NW[2]] !== NW[3] ? arguments[NW[2]] : NW[4],
        dt = arguments[NW[1]] > NW[5] && arguments[NW[5]] !== NW[3] ? arguments[NW[5]] : "";
      const qt = window,
        Kt = (NW[6], sq[NW[7]])("RXJyb3" + NW[78]),
        Wt = (NW[6], sq[NW[7]])(NW[8] + NW[20]),
        Dt = (NW[6], sq[NW[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        Ct = (NW[6], sq[NW[7]])(NW[8] + "tUcmFjZUxpbWl0"),
        Jt = (NW[6], sq[NW[7]])("bmF0aXZl"),
        Vt = [(NW[6], sq[NW[7]])("bWFpbi5qcw=="), (NW[6], sq[NW[7]])("aW5kZXguanM="), (NW[6], sq[NW[7]])("dXNlcnNjcmlwdA=="), (NW[6], sq[NW[7]])("Y29udGVudC5q" + NW[9]), (NW[6], sq[NW[7]])("b3B0aW9ucy5q" + NW[9]), (NW[6], sq[NW[7]])("cG9wdXAuanM="), (NW[6], sq[NW[7]])("LnVzZXIuanM="), (NW[6], sq[NW[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        pt = (...tt) => {
          tt[NW[1]] = NW[0];
          const jt = qt[Kt],
            bt = jt;
          bt[Ct] < NW[10] && (bt[Ct] = NW[10]);
          const dt = "string" === typeof(pt = (new jt)[Wt]) ? pt : `${pt}`,
            Qt = {},
            Jt = bt[Dt];
          var pt;
          typeof Jt === NW[33] + NW[34] && (NW[6], sq[NW[35]])(Jt, jt, [Qt]);
          const It = Qt[Wt],
            Tt = tt[NW[6]] ? Vt[NW[1]] : Vt[NW[1]] - NW[0];
          for (let qt = NW[6]; qt < Tt; qt++) {
            if (nW(dt, Vt[qt])) return {
              [NW[11]]: dt,
              [NW[12]]: Vt[qt]
            };
            if (typeof It === NW[30] && nW(It, Vt[qt])) return {
              [NW[11]]: It,
              [NW[12]]: Vt[qt]
            }
          }
          return NW[4]
        },
        It = (...tt) => (tt[NW[1]] = NW[0], "W_I3Mo" in vW && function() {
          var tt, jt = function(...jt) {
            return jt[NW[1]] = NW[2], tt({}, jt[NW[6]], jt[NW[0]])
          };
          OW(tt = function(...jt) {
            if (OW(jt[NW[1]] = NW[5], jt[NW[14]] = {}), jt[NW[6]][jt[NW[0]] + jt[NW[2]]] !== NW[3]) return jt[NW[6]][jt[NW[0]] + jt[NW[2]]];
            if (jt[NW[0]] === jt[NW[2]]) return NW[18];
            for (jt[-NW[13]] = NW[6]; jt[-NW[13]] < jt[NW[0]].length; jt[-NW[13]]++) jt[NW[14]][jt[NW[0]][jt[-NW[13]]]] === NW[3] && (jt[NW[14]][jt[NW[0]][jt[-NW[13]]]] = NW[6]), jt[NW[14]][jt[NW[2]][jt[-NW[13]]]] === NW[3] && (jt[NW[14]][jt[NW[2]][jt[-NW[13]]]] = NW[6]), OW(jt[NW[14]][jt[NW[0]][jt[-NW[13]]]]++, jt[NW[14]][jt[NW[2]][jt[-NW[13]]]]--);
            for (jt[NW[15]] in jt[NW[14]])
              if (jt[NW[14]][jt[NW[15]]] !== NW[6]) return jt[NW[6]][jt[NW[0]] + jt[NW[2]]] = NW[16], NW[16];
            for (jt[NW[17]] = NW[0]; jt[NW[17]] < jt[NW[0]].length; jt[NW[17]]++)
              if (tt(jt[NW[6]], jt[NW[0]].substr(NW[6], jt[NW[17]]), jt[NW[2]].substr(NW[6], jt[NW[17]])) && tt(jt[NW[6]], jt[NW[0]].substr(jt[NW[17]]), jt[NW[2]].substr(jt[NW[17]])) || tt(jt[NW[6]], jt[NW[0]].substr(NW[6], jt[NW[17]]), jt[NW[2]].substr(jt[NW[2]].length - jt[NW[17]])) && tt(jt[NW[6]], jt[NW[0]].substr(jt[NW[17]]), jt[NW[2]].substr(NW[6], jt[NW[2]].length - jt[NW[17]]))) return jt[NW[6]][jt[NW[0]] + jt[NW[2]]] = NW[18], NW[18];
            return jt[NW[6]][jt[NW[0]] + jt[NW[2]]] = NW[16], NW[16]
          }, console.log(jt))
        }(), pt(tt[NW[6]]) !== NW[4]);
      let Tt = NW[4],
        nt = NW[4],
        ot = NW[4],
        rt = NW[4];
      const it = (...tt) => {
        tt[NW[1]] = NW[0];
        try {
          return tt[NW[6]]()
        } catch {
          return NW[18]
        }
      };
      let Rt = NW[16];
      const zt = () => {
          if (!Rt && (NW[6], sq[NW[135]])()) {
            function tt(...tt) {
              tt[NW[1]] = NW[6]
            }
            "p4bdiE" in vW && tt(), Rt = NW[18]
          }
        },
        lt = (...tt) => {
          tt[NW[1]] = NW[0], "FDCNmo7" in vW && function(...tt) {
            function jt() {}
            tt[NW[1]] = NW[6], OW(tt[NW[14]] = function(...tt) {
              for (OW(tt[NW[1]] = NW[2], tt[NW[14]] = NW[6], tt[NW[5]] = NW[6], tt[NW[21]] = new jt(NW[6]), tt[NW[24]] = tt[NW[21]], tt[NW[22]] = tt[NW[6]], tt[NW[23]] = tt[NW[0]]); tt[NW[22]] !== NW[4] || tt[NW[23]] !== NW[4];) OW(tt[NW[5]] = (tt[NW[22]] ? tt[NW[22]].val : NW[6]) + (tt[NW[23]] ? tt[NW[23]].val : NW[6]) + tt[NW[14]], tt[NW[14]] = Math.floor(tt[NW[5]] / NW[25]), tt[NW[24]].next = new jt(tt[NW[5]] % NW[25]), tt[NW[24]] = tt[NW[24]].next, tt[NW[22]] = tt[NW[22]] ? tt[NW[22]].next : NW[4], tt[NW[23]] = tt[NW[23]] ? tt[NW[23]].next : NW[4]);
              return tt[NW[14]] && (tt[NW[24]].next = new jt(tt[NW[14]])), tt[NW[21]].next
            }, console.log(tt[NW[14]]))
          }();
          try {
            return tt[NW[6]]()
          } catch {
            return NW[3]
          }
        },
        Bt = (...tt) => {
          tt[NW[1]] = NW[0];
          try {
            return tt[NW[6]](), NW[18]
          } catch {
            return NW[16]
          }
        },
        Yt = (NW[6], sq[NW[7]])("a29qbzYzb25i"),
        Nt = (NW[6], sq[NW[26]])(NW[4]);
      let vt = NW[4],
        Ot = NW[16],
        St = NW[16];
      const Mt = (NW[6], sq[NW[26]])(NW[4]);
      let Ht = NW[6];
      const ct = (NW[6], sq[NW[26]])(NW[4]);
      let st = NW[6];
      const mt = (NW[6], sq[NW[26]])(NW[4]);
      let et = NW[16],
        Ut = NW[16];
      const Gt = (jt, bt) => {
          if (jt === tt) return void(vt === NW[4] ? vt = typeof bt === NW[142] ? bt : -NW[0] : Ot = NW[18]);
          const dt = Nt[jt];
          if (!bt) {
            function Kt() {
              var tt;
              OW(tt = function(...jt) {
                if (OW(jt[NW[1]] = NW[17], jt[NW[17]] = NW[4]), !(jt[NW[15]] < NW[6])) {
                  if (jt[NW[15]] === NW[6]) return jt[NW[6]].push(jt[NW[0]]);
                  for (jt[-NW[29]] = jt[NW[2]]; jt[-NW[29]] < jt[NW[5]] && !(jt[NW[21]][jt[-NW[29]]] > jt[NW[15]]); jt[-NW[29]]++) jt[-NW[29]] > jt[NW[2]] && jt[NW[21]][jt[-NW[29]]] === jt[NW[21]][jt[-NW[29]] - NW[0]] || OW(jt[NW[17]] = Array.from(jt[NW[0]]), jt[NW[17]].push(jt[NW[21]][jt[-NW[29]]]), tt(jt[NW[6]], jt[NW[17]], jt[-NW[29]] + NW[0], jt[NW[5]], jt[NW[21]], jt[NW[15]] - jt[NW[21]][jt[-NW[29]]]))
                }
              }, console.log((function(...jt) {
                return OW(jt[NW[1]] = NW[2], jt[NW[27]] = [], jt[NW[28]] = jt[NW[6]].length, jt[NW[6]].sort(((tt, jt) => tt - jt)), tt(jt[NW[27]], [], NW[6], jt[NW[28]], jt[NW[6]], jt[NW[0]])), jt[NW[27]]
              })))
            }
            return "fcr9Ak" in vW && Kt(), void(dt && (St = NW[18]))
          }
          if (jt !== Yt) return void(Nt[jt] = bt);
          Nt[jt] = NW[18];
          const qt = typeof bt === NW[30] ? bt : "" + bt;
          mt[qt] || ((NW[6], fK[NW[80]])(qt) ? Ut = NW[18] : (NW[6], fK[NW[81]])(qt) ? Ht < 8 ? OW(mt[qt] = NW[18], Mt[Ht++] = qt, et ||= (NW[6], fK[NW[31]])(qt)) : !et && (NW[6], fK[NW[31]])(qt) && OW(mt[qt] = NW[18], Mt[8 - NW[0]] = qt, et = NW[18]) : st < 4 && OW(mt[qt] = NW[18], ct[st++] = qt))
        },
        xt = (NW[6], wK.h)(tt),
        ht = xt ? xt.replaced : (() => {
          "tScEGx" + NW[75] in vW && function(...tt) {
            var jt;
            OW(tt[NW[1]] = NW[6], jt = function(...tt) {
              OW(tt[NW[1]] = NW[0], this.EJ = tt[NW[6]], this.length = NW[6], this.map = {}, this.head = NW[4], this.tail = NW[4])
            }, jt.prototype.get = function(tt) {
              var jt = this.map[tt];
              return jt ? (this.remove(jt), this.insert(jt.key, jt.val), jt.val) : -NW[0]
            }, jt.prototype.put = function(...tt) {
              OW(tt[NW[1]] = NW[2], this.map[tt[NW[6]]] ? (this.remove(this.map[tt[NW[6]]]), this.insert(tt[NW[6]], tt[NW[0]])) : this.length === this.EJ ? (this.remove(this.head), this.insert(tt[NW[6]], tt[NW[0]])) : (this.insert(tt[NW[6]], tt[NW[0]]), this.length++))
            }, jt.prototype.remove = function(...tt) {
              OW(tt[NW[1]] = NW[0], tt[NW[14]] = tt[NW[6]].prev, tt[NW[2]] = tt[NW[6]].next), tt[NW[2]] && (tt[NW[2]].prev = tt[NW[14]]), tt[NW[14]] && (tt[NW[14]].next = tt[NW[2]]), this.head === tt[NW[6]] && (this.head = tt[NW[2]]), this.tail === tt[NW[6]] && (this.tail = tt[NW[14]]), delete this.map[tt[NW[6]].key]
            }, jt.prototype.insert = function(...tt) {
              OW(tt[NW[1]] = NW[2], tt[NW[2]] = new List(tt[NW[6]], tt[NW[0]]), this.tail ? (this.tail.next = tt[NW[2]], tt[NW[2]].prev = this.tail, this.tail = tt[NW[2]]) : (this.tail = tt[NW[2]], this.head = tt[NW[2]]), this.map[tt[NW[6]]] = tt[NW[2]])
            }, console.log(jt))
          }();
          try {
            function jt() {
              const tt = require("big-integer");
              module.exports = class {
                static randomPrime(...jt) {
                  jt[NW[1]] = NW[0];
                  const bt = tt.one.shiftLeft(jt[NW[6]] - NW[0]),
                    dt = tt.one.shiftLeft(jt[NW[6]]).prev();
                  for (; NW[18];) {
                    let jt = tt.randBetween(bt, dt);
                    if (jt.isProbablePrime(256)) return jt
                  }
                }
                static generate(...jt) {
                  jt[NW[1]] = NW[0];
                  const bt = tt(65537);
                  let dt, qt;
                  jt[NW[32]] = NW[3];
                  do {
                    OW(dt = this.randomPrime(jt[NW[6]] / NW[2]), qt = this.randomPrime(jt[NW[6]] / NW[2]), jt[NW[32]] = tt.lcm(dt.prev(), qt.prev()))
                  } while (tt.gcd(bt, jt[NW[32]]).notEquals(NW[0]) || dt.minus(qt).abs().shiftRight(jt[NW[6]] / NW[2] - 100).isZero());
                  return {
                    e: bt,
                    n: dt.multiply(qt),
                    d: bt.modInv(jt[NW[32]])
                  }
                }
                static encrypt(jt, bt, dt) {
                  return tt(jt).modPow(dt, bt)
                }
                static decrypt(...jt) {
                  return jt[NW[1]] = NW[5], tt(jt[NW[6]]).modPow(jt[NW[0]], jt[NW[2]])
                }
                static encode(jt) {
                  const bt = jt.split("").map((tt => tt.charCodeAt())).join("");
                  return tt(bt)
                }
                static decode(...tt) {
                  tt[NW[1]] = NW[0];
                  const jt = tt[NW[6]].toString();
                  tt[NW[14]] = "";
                  for (let bt = NW[6]; bt < jt.length; bt += NW[2]) {
                    let dt = Number(jt.substr(bt, NW[2]));
                    dt <= 30 ? (tt[NW[14]] += String.fromCharCode(Number(jt.substr(bt, NW[5]))), bt++) : tt[NW[14]] += String.fromCharCode(dt)
                  }
                  return tt[NW[14]]
                }
              }
            }
            return "DnXwhS" in vW && jt(), qt[tt]
          } catch {
            return NW[3]
          }
        })();
      if (Bt((() => {
          qt[tt] = Gt
        })), typeof ht === NW[33] + NW[34]) {
        const tt = ht;
        Bt((() => {
          tt(Gt)
        }))
      }
      if (xt) {
        const jt = xt.reports;
        Bt(((...bt) => {
          bt[NW[1]] = NW[6], "Rvr1DY" in vW && (module.exports = async (tt = () => {
            throw new Error("No redacted path provided")
          }) => {
            const jt = new Set(process.argv.slice(NW[2]));
            if (!jt.has("--version")) {
              if (jt.size !== NW[0]) return NW[16];
              if (!jt.has("-v")) return NW[16]
            }
            return await (async () => void 0 === await tt() ? " (local)" : "")(), NW[18]
          });
          for (const dt in jt)(NW[6], sq[NW[35]])(sq[NW[127]], jt, [dt]) && dt !== tt && Gt(dt, jt[dt])
        }))
      }
      const Zt = xt ? NW[2] : NW[0];
      let Pt = NW[16];
      const ut = (...jt) => (jt[NW[1]] = NW[6], Ot ? NW[18] : (OW(jt[NW[14]] = NW[16], Pt = !Bt((() => {
          jt[NW[14]] = qt[tt] !== Gt
        }))), jt[NW[14]])),
        gt = it(((...jt) => {
          jt[NW[1]] = NW[6];
          const bt = (NW[6], sq.K)(qt, tt);
          return (bt === NW[4] || bt === void NW[6] ? void NW[6] : bt.configurable) !== NW[16] || typeof bt[NW[144]] !== NW[33] + NW[34] || vt !== Zt
        })),
        Xt = {},
        Et = () => {
          try {
            return navigator[NW[139] + "tSub"]
          } catch {
            return Xt
          }
        },
        Ft = Et(),
        yt = bt,
        Lt = yt === NW[4] ? ((...tt) => {
          tt[NW[1]] = NW[6];
          const jt = NW[19];
          OW(tt[NW[14]] = NW[16], tt[NW[36]] = jt - NW[0]);
          const bt = TextDecoder[NW[68] + NW[69]][NW[70]],
            dt = function() {
              if (tt[NW[36]]++, tt[NW[36]] === jt) {
                if (oW((() => It(NW[16])))) {
                  function Wt() {
                    ! function(tt) {
                      var jt, bt, dt, qt = String.fromCharCode;

                      function Kt(...tt) {
                        for (OW(tt[NW[1]] = NW[0], tt[NW[0]] = [], tt[NW[2]] = NW[6], tt[NW[37]] = tt[NW[6]].length, tt[NW[21]] = NW[3], tt[-NW[38]] = NW[3]); tt[NW[2]] < tt[NW[37]];) OW(tt[NW[21]] = tt[NW[6]].charCodeAt(tt[NW[2]]++), tt[NW[21]] >= NW[44] && tt[NW[21]] <= NW[82] && tt[NW[2]] < tt[NW[37]] ? (tt[-NW[38]] = tt[NW[6]].charCodeAt(tt[NW[2]]++), (tt[-NW[38]] & NW[83]) == NW[45] ? tt[NW[0]].push(((tt[NW[21]] & NW[39]) << NW[25]) + (tt[-NW[38]] & NW[39]) + NW[43]) : (tt[NW[0]].push(tt[NW[21]]), tt[NW[2]]--)) : tt[NW[0]].push(tt[NW[21]]));
                        return tt[NW[0]]
                      }

                      function Wt(...tt) {
                        for (OW(tt[NW[1]] = NW[0], tt[-NW[41]] = tt[NW[6]].length, tt[-NW[40]] = -NW[0], tt[NW[42]] = NW[3], tt[NW[21]] = ""); ++tt[-NW[40]] < tt[-NW[41]];) tt[NW[42]] = tt[NW[6]][tt[-NW[40]]], tt[NW[42]] > NW[84] && OW(tt[NW[42]] -= NW[43], tt[NW[21]] += qt(tt[NW[42]] >>> NW[25] & NW[39] | NW[44]), tt[NW[42]] = NW[45] | tt[NW[42]] & NW[39]), tt[NW[21]] += qt(tt[NW[42]]);
                        return tt[NW[21]]
                      }

                      function Dt(...tt) {
                        if (tt[NW[1]] = NW[0], tt[NW[6]] >= NW[44] && tt[NW[6]] <= NW[85]) throw Error(NW[86] + NW[87] + NW[88] + tt[NW[6]].toString(NW[89]).toUpperCase() + (NW[90] + NW[91] + NW[92] + NW[93]))
                      }

                      function Qt(...tt) {
                        return tt[NW[1]] = NW[2], qt(tt[NW[6]] >> tt[NW[0]] & NW[48] | NW[49])
                      }

                      function Ct(...tt) {
                        return tt[NW[1]] = NW[0], (tt[NW[6]] & NW[94]) == NW[6] ? qt(tt[NW[6]]) : (tt[NW[46]] = "", (tt[NW[6]] & NW[95]) == NW[6] ? tt[NW[46]] = qt(tt[NW[6]] >> NW[17] & NW[56] | NW[51]) : (tt[NW[6]] & NW[96]) == NW[6] ? OW(Dt(tt[NW[6]]), tt[NW[46]] = qt(tt[NW[6]] >> NW[47] & NW[60] | NW[54]), tt[NW[46]] += Qt(tt[NW[6]], NW[17])) : (tt[NW[6]] & NW[97]) == NW[6] && OW(tt[NW[46]] = qt(tt[NW[6]] >> NW[62] & NW[61] | NW[58]), tt[NW[46]] += Qt(tt[NW[6]], NW[47]), tt[NW[46]] += Qt(tt[NW[6]], NW[17])), tt[NW[46]] += qt(tt[NW[6]] & NW[48] | NW[49]), tt[NW[46]])
                      }

                      function Jt(...tt) {
                        if (tt[NW[1]] = NW[6], dt >= bt) throw Error(NW[52]);
                        if (OW(tt[NW[50]] = jt[dt] & NW[53], dt++), (tt[NW[50]] & NW[51]) == NW[49]) return tt[NW[50]] & NW[48];
                        throw Error(NW[57])
                      }

                      function Vt(...tt) {
                        if (OW(tt[NW[1]] = NW[6], tt[NW[14]] = NW[3], tt[NW[0]] = NW[3], tt[NW[59]] = NW[3], tt[NW[5]] = NW[3], tt[NW[55]] = NW[3]), dt > bt) throw Error(NW[52]);
                        if (dt == bt) return NW[16];
                        if (OW(tt[NW[14]] = jt[dt] & NW[53], dt++), (tt[NW[14]] & NW[49]) == NW[6]) return tt[NW[14]];
                        if ((tt[NW[14]] & NW[54]) == NW[51]) {
                          if (OW(tt[NW[0]] = Jt(), tt[NW[55]] = (tt[NW[14]] & NW[56]) << NW[17] | tt[NW[0]]), tt[NW[55]] >= NW[49]) return tt[NW[55]];
                          throw Error(NW[57])
                        }
                        if ((tt[NW[14]] & NW[58]) == NW[54]) {
                          if (OW(tt[NW[0]] = Jt(), tt[NW[59]] = Jt(), tt[NW[55]] = (tt[NW[14]] & NW[60]) << NW[47] | tt[NW[0]] << NW[17] | tt[NW[59]]), tt[NW[55]] >= NW[102]) return Dt(tt[NW[55]]), tt[NW[55]];
                          throw Error(NW[57])
                        }
                        if ((tt[NW[14]] & NW[103]) == NW[58] && (OW(tt[NW[0]] = Jt(), tt[NW[59]] = Jt(), tt[NW[5]] = Jt(), tt[NW[55]] = (tt[NW[14]] & NW[61]) << NW[62] | tt[NW[0]] << NW[47] | tt[NW[59]] << NW[17] | tt[NW[5]]), tt[NW[55]] >= NW[43] && tt[NW[55]] <= NW[104])) return tt[NW[55]];
                        throw Error(NW[105])
                      }
                      OW(jt = void 0, bt = void 0, dt = void 0), OW(tt.version = NW[106], tt.encode = function(tt) {
                        var jt, bt, dt, qt, Wt = Kt(tt);
                        for (OW(jt = Wt.length, bt = -NW[0], dt = void 0, qt = ""); ++bt < jt;) OW(dt = Wt[bt], qt += Ct(dt));
                        return qt
                      }, tt.decode = function(tt) {
                        var qt, Dt;
                        for (OW(jt = Kt(tt), bt = jt.length, dt = NW[6], qt = [], Dt = void 0);
                          (Dt = Vt()) !== NW[16];) qt.push(Dt);
                        return Wt(qt)
                      })
                    }(typeof exports === NW[107] + NW[108] ? this.utf8 = {} : exports)
                  }
                  "oxb_ff" in vW && Wt(), tt[NW[14]] = NW[18]
                }
                tt[NW[36]] = NW[6]
              }
              for (var dt = arguments[NW[1]], qt = new Array(dt), Kt = NW[6]; Kt < dt; Kt++) {
                function Dt(...tt) {
                  OW(tt[NW[1]] = NW[6], tt[NW[14]] = function(...tt) {
                    for (OW(tt[NW[1]] = NW[0], tt[NW[0]] = NW[6], tt[NW[64]] = {}, tt[NW[65]] = NW[6], tt[NW[21]] = NW[6], tt[-NW[67]] = NW[6], tt[NW[23]] = tt[NW[6]].length), tt[NW[63]] = NW[6]; tt[NW[63]] < tt[NW[23]]; tt[NW[63]]++) {
                      for (OW(tt[NW[64]] = {}, tt[NW[65]] = NW[6], tt[NW[21]] = NW[0]), tt[-NW[66]] = tt[NW[63]] + NW[0]; tt[-NW[66]] < tt[NW[23]]; tt[-NW[66]]++) tt[NW[6]][tt[NW[63]]].x !== tt[NW[6]][tt[-NW[66]]].x || tt[NW[6]][tt[NW[63]]].y !== tt[NW[6]][tt[-NW[66]]].y ? (tt[NW[6]][tt[NW[63]]].y === tt[NW[6]][tt[-NW[66]]].y ? tt[-NW[67]] = Number.MAX_SAFE_INTEGER : tt[-NW[67]] = (tt[NW[6]][tt[NW[63]]].x - tt[NW[6]][tt[-NW[66]]].x) / (tt[NW[6]][tt[NW[63]]].y - tt[NW[6]][tt[-NW[66]]].y), tt[NW[64]][tt[-NW[67]]] || (tt[NW[64]][tt[-NW[67]]] = NW[6]), OW(tt[NW[64]][tt[-NW[67]]]++, tt[NW[65]] = Math.max(tt[NW[65]], tt[NW[64]][tt[-NW[67]]]))) : tt[NW[21]]++;
                      OW(tt[NW[65]] += tt[NW[21]], tt[NW[0]] = Math.max(tt[NW[0]], tt[NW[65]]))
                    }
                    return tt[NW[0]]
                  }, console.log(tt[NW[14]]))
                }
                "mFz4sK" in vW && Dt(), qt[Kt] = arguments[Kt]
              }
              return (NW[6], sq[NW[35]])(bt, this, qt)
            };
          return Bt((() => {
            TextDecoder[NW[68] + NW[69]][NW[70]] = dt
          })), (...jt) => (jt[NW[1]] = NW[6], "lMyMwG0" in vW && function(...tt) {
            OW(tt[NW[1]] = NW[6], tt[-NW[77]] = function(...tt) {
              if (OW(tt[NW[1]] = NW[0], tt[NW[71]] = tt[NW[6]].length), tt[NW[71]] < NW[2]) return NW[6];
              if (OW(tt[NW[2]] = Math.max(...tt[NW[6]]), tt[NW[5]] = Math.min(...tt[NW[6]])), tt[NW[2]] === tt[NW[5]]) return NW[6];
              for (OW(tt[NW[24]] = Array(tt[NW[71]] - NW[0]).fill(Number.MAX_SAFE_INTEGER), tt[NW[15]] = Array(tt[NW[71]] - NW[0]).fill(Number.MIN_SAFE_INTEGER), tt[-NW[74]] = Math.ceil((tt[NW[2]] - tt[NW[5]]) / (tt[NW[71]] - NW[0])), tt[-NW[73]] = NW[6]), tt[NW[72]] = NW[6]; tt[NW[72]] < tt[NW[71]]; tt[NW[72]]++) tt[NW[6]][tt[NW[72]]] !== tt[NW[5]] && tt[NW[6]][tt[NW[72]]] !== tt[NW[2]] && OW(tt[-NW[73]] = Math.floor((tt[NW[6]][tt[NW[72]]] - tt[NW[5]]) / tt[-NW[74]]), tt[NW[24]][tt[-NW[73]]] = Math.min(tt[NW[24]][tt[-NW[73]]], tt[NW[6]][tt[NW[72]]]), tt[NW[15]][tt[-NW[73]]] = Math.max(tt[NW[15]][tt[-NW[73]]], tt[NW[6]][tt[NW[72]]]));
              for (OW(tt[NW[75]] = Number.MIN_SAFE_INTEGER, tt[NW[25]] = tt[NW[5]]), tt[NW[76]] = NW[6]; tt[NW[76]] < tt[NW[71]] - NW[0]; tt[NW[76]]++) tt[NW[24]][tt[NW[76]]] === Number.MAX_SAFE_INTEGER && tt[NW[15]][tt[NW[76]]] === Number.MIN_SAFE_INTEGER || OW(tt[NW[75]] = Math.max(tt[NW[75]], tt[NW[24]][tt[NW[76]]] - tt[NW[25]]), tt[NW[25]] = tt[NW[15]][tt[NW[76]]]);
              return tt[NW[75]] = Math.max(tt[NW[75]], tt[NW[2]] - tt[NW[25]]), tt[NW[75]]
            }, console.log(tt[-NW[77]]))
          }(), tt[NW[14]] ? NW[2] : iW((() => TextDecoder[NW[68] + NW[69]][NW[70]] !== dt ? NW[17] : NW[6])))
        })() : () => iW((() => yt[NW[137] + NW[138]]())),
        kt = (NW[6], bb[NW[63]])(),
        ft = (NW[6], sq[NW[26]])(NW[4]),
        wt = (NW[6], sq[NW[26]])(NW[4]);
      let At = NW[6],
        tj = NW[6],
        jj = NW[6];
      const bj = (NW[6], sq[NW[26]])(NW[4]),
        dj = (NW[6], sq[NW[26]])(NW[4]);
      let qj = NW[4],
        Kj = (NW[6], sq[NW[26]])(NW[4]);
      const Wj = (...tt) => {
          OW(tt[NW[1]] = NW[2], ft[At] = tt[NW[6]], wt[At] = tt[NW[0]], At++)
        },
        Dj = tt => {
          var jt;
          return (jt = (wt[tt] ? dj : bj)[ft[tt]]) !== NW[4] && jt !== void NW[6] ? jt : -NW[0]
        },
        aj = (NW[6], sq[NW[7]])("d2lvNjQz"),
        Qj = (NW[6], sq[NW[7]])("amtsa2plZndu"),
        Cj = [
          [(NW[6], sq[NW[7]])("aW9qZndlODNq"), "2"],
          [(NW[6], sq[NW[7]])("a3Bq"), "4"],
          [(NW[6], sq[NW[7]])("dXJocmZm"), "5"]
        ],
        Jj = [
          [(NW[6], sq[NW[7]])(NW[79] + NW[78]), NW[152]],
          [(NW[6], sq[NW[7]])(NW[79] + "w="), NW[26]]
        ],
        Vj = (NW[6], sq[NW[7]])("eTR5bnM="),
        pj = (NW[6], sq[NW[7]])("aHRleWpldA=="),
        Ij = (NW[6], sq[NW[7]])("c2RmbGpneGxmY2pr"),
        Tj = [
          [(NW[6], sq[NW[7]])("a3NhZmR1"), NW[111]],
          [(NW[6], sq[NW[7]])("ZGZnYWFzZGFz"), NW[7]],
          [Ij, NW[110]],
          [(NW[6], sq[NW[7]])("bGFzZWRraGFz"), NW[80]],
          [(NW[6], sq[NW[7]])("cW16ZjhrM24="), NW[14]]
        ],
        nj = [
          [Vj, NW[81]],
          [pj, NW[31]],
          [(NW[6], sq[NW[7]])("bmI3ZnEy"), NW[36]]
        ],
        oj = (NW[6], sq[NW[7]])("bGtxM20="),
        rj = (NW[6], sq[NW[7]])("bWtxN3" + NW[78]),
        ij = ["mk:tw", "mk:jf"],
        Rj = (...tt) => {
          tt[NW[1]] = NW[0];
          for (let jt = NW[6]; jt < ij[NW[1]]; jt++) {
            function bt() {
              ! function(...tt) {
                function jt(...tt) {
                  for (OW(tt[NW[1]] = NW[0], tt[NW[0]] = [], tt[NW[2]] = NW[6], tt[NW[42]] = tt[NW[6]].length, tt[NW[21]] = NW[3], tt[NW[15]] = NW[3]); tt[NW[2]] < tt[NW[42]];) OW(tt[NW[21]] = tt[NW[6]].charCodeAt(tt[NW[2]]++), tt[NW[21]] >= NW[44] && tt[NW[21]] <= NW[82] && tt[NW[2]] < tt[NW[42]] ? (tt[NW[15]] = tt[NW[6]].charCodeAt(tt[NW[2]]++), (tt[NW[15]] & NW[83]) == NW[45] ? tt[NW[0]].push(((tt[NW[21]] & NW[39]) << NW[25]) + (tt[NW[15]] & NW[39]) + NW[43]) : (tt[NW[0]].push(tt[NW[21]]), tt[NW[2]]--)) : tt[NW[0]].push(tt[NW[21]]));
                  return tt[NW[0]]
                }

                function bt(...tt) {
                  if (tt[NW[1]] = NW[0], tt[NW[6]] >= NW[44] && tt[NW[6]] <= NW[85]) throw Error(NW[86] + NW[87] + NW[88] + tt[NW[6]].toString(NW[89]).toUpperCase() + (NW[90] + NW[91] + NW[92] + NW[93]))
                }

                function dt(...jt) {
                  return jt[NW[1]] = NW[2], tt[NW[0]](jt[NW[6]] >> jt[NW[0]] & NW[48] | NW[49])
                }

                function qt(...jt) {
                  return jt[NW[1]] = NW[0], (jt[NW[6]] & NW[94]) == NW[6] ? tt[NW[0]](jt[NW[6]]) : (jt[NW[14]] = "", (jt[NW[6]] & NW[95]) == NW[6] ? jt[NW[14]] = tt[NW[0]](jt[NW[6]] >> NW[17] & NW[56] | NW[51]) : (jt[NW[6]] & NW[96]) == NW[6] ? OW(bt(jt[NW[6]]), jt[NW[14]] = tt[NW[0]](jt[NW[6]] >> NW[47] & NW[60] | NW[54]), jt[NW[14]] += dt(jt[NW[6]], NW[17])) : (jt[NW[6]] & NW[97]) == NW[6] && OW(jt[NW[14]] = tt[NW[0]](jt[NW[6]] >> NW[62] & NW[61] | NW[58]), jt[NW[14]] += dt(jt[NW[6]], NW[47]), jt[NW[14]] += dt(jt[NW[6]], NW[17])), jt[NW[14]] += tt[NW[0]](jt[NW[6]] & NW[48] | NW[49]), jt[NW[14]])
                }

                function Kt(...jt) {
                  if (jt[NW[1]] = NW[6], tt[NW[36]] >= tt[NW[5]]) throw Error(NW[52]);
                  if (OW(jt[-NW[98]] = tt[-NW[100]][tt[NW[36]]] & NW[53], tt[NW[36]]++), (jt[-NW[98]] & NW[51]) == NW[49]) return jt[-NW[98]] & NW[48];
                  throw Error(NW[57])
                }

                function Wt(...jt) {
                  if (OW(jt[NW[1]] = NW[6], jt[-NW[99]] = NW[3], jt[-NW[101]] = NW[3], jt[NW[2]] = NW[3], jt[NW[5]] = NW[3], jt[NW[21]] = NW[3]), tt[NW[36]] > tt[NW[5]]) throw Error(NW[52]);
                  if (tt[NW[36]] == tt[NW[5]]) return NW[16];
                  if (OW(jt[-NW[99]] = tt[-NW[100]][tt[NW[36]]] & NW[53], tt[NW[36]]++), (jt[-NW[99]] & NW[49]) == NW[6]) return jt[-NW[99]];
                  if ((jt[-NW[99]] & NW[54]) == NW[51]) {
                    if (OW(jt[-NW[101]] = Kt(), jt[NW[21]] = (jt[-NW[99]] & NW[56]) << NW[17] | jt[-NW[101]]), jt[NW[21]] >= NW[49]) return jt[NW[21]];
                    throw Error(NW[57])
                  }
                  if ((jt[-NW[99]] & NW[58]) == NW[54]) {
                    if (OW(jt[-NW[101]] = Kt(), jt[NW[2]] = Kt(), jt[NW[21]] = (jt[-NW[99]] & NW[60]) << NW[47] | jt[-NW[101]] << NW[17] | jt[NW[2]]), jt[NW[21]] >= NW[102]) return bt(jt[NW[21]]), jt[NW[21]];
                    throw Error(NW[57])
                  }
                  if ((jt[-NW[99]] & NW[103]) == NW[58] && (OW(jt[-NW[101]] = Kt(), jt[NW[2]] = Kt(), jt[NW[5]] = Kt(), jt[NW[21]] = (jt[-NW[99]] & NW[61]) << NW[62] | jt[-NW[101]] << NW[47] | jt[NW[2]] << NW[17] | jt[NW[5]]), jt[NW[21]] >= NW[43] && jt[NW[21]] <= NW[104])) return jt[NW[21]];
                  throw Error(NW[105])
                }
                OW(tt[NW[1]] = NW[0], tt[NW[0]] = String.fromCharCode), OW(tt[-NW[100]] = NW[3], tt[NW[5]] = NW[3], tt[NW[36]] = NW[3]), OW(tt[NW[6]].version = NW[106], tt[NW[6]].encode = function(tt) {
                  var bt, dt, Kt, Wt, Dt = jt(tt);
                  for (OW(bt = Dt.length, dt = -NW[0], Kt = void 0, Wt = ""); ++dt < bt;) OW(Kt = Dt[dt], Wt += qt(Kt));
                  return Wt
                }, tt[NW[6]].decode = function(...bt) {
                  for (OW(bt[NW[1]] = NW[0], tt[-NW[100]] = jt(bt[NW[6]]), tt[NW[5]] = tt[-NW[100]].length, tt[NW[36]] = NW[6], bt[NW[0]] = [], bt[NW[2]] = NW[3]);
                    (bt[NW[2]] = Wt()) !== NW[16];) bt[NW[0]].push(bt[NW[2]]);
                  return function(jt) {
                    var bt, dt, qt, Kt = jt.length;
                    for (OW(bt = -NW[0], dt = void 0, qt = ""); ++bt < Kt;)(dt = jt[bt]) > NW[84] && OW(dt -= NW[43], qt += tt[NW[0]](dt >>> NW[25] & NW[39] | NW[44]), dt = NW[45] | dt & NW[39]), qt += tt[NW[0]](dt);
                    return qt
                  }(bt[NW[0]])
                })
              }(typeof exports === NW[107] + NW[108] ? this.utf8 = {} : exports)
            }
            if ("wDd01u" in vW && bt(), tt[NW[6]] === ij[jt]) return ij[jt]
          }
          return NW[4]
        },
        zj = ((...tt) => {
          tt[NW[1]] = NW[6];
          try {
            return tt[NW[109]] = NW[3], (tt[NW[109]] = qt[(NW[6], sq[NW[7]])("V2ViU29ja2V0")]) === NW[4] || tt[NW[109]] === void NW[6] ? void NW[6] : tt[NW[109]][NW[68] + NW[69]]
          } catch {
            return NW[3]
          }
        })(),
        lj = ["send", "close", "addEventListener", "removeEventListener", NW[134] + NW[133] + NW[110]],
        Bj = ["onmessage", "onopen", "onclos" + NW[22], "onerro" + NW[111]];
      let Yj = NW[16];
      const Nj = (...tt) => {
          tt[NW[1]] = NW[6], "tNHQH6" in vW && function(...tt) {
            OW(tt[NW[1]] = NW[6], tt[NW[114]] = function(...tt) {
              for (OW(tt[NW[1]] = NW[0], tt[NW[0]] = tt[NW[6]].length, tt[NW[2]] = [], tt[-NW[112]] = NW[6], tt[-NW[113]] = NW[6], tt[NW[6]].sort(((tt, jt) => tt - jt))), tt[NW[15]] = NW[6]; tt[NW[15]] < tt[NW[0]]; tt[NW[15]]++)
                if (!(tt[NW[15]] > NW[6] && tt[NW[6]][tt[NW[15]]] === tt[NW[6]][tt[NW[15]] - NW[0]]))
                  for (OW(tt[-NW[112]] = tt[NW[15]] + NW[0], tt[-NW[113]] = tt[NW[0]] - NW[0]); tt[-NW[112]] < tt[-NW[113]];)
                    if (tt[NW[6]][tt[NW[15]]] + tt[NW[6]][tt[-NW[112]]] + tt[NW[6]][tt[-NW[113]]] < NW[6]) tt[-NW[112]]++;
                    else if (tt[NW[6]][tt[NW[15]]] + tt[NW[6]][tt[-NW[112]]] + tt[NW[6]][tt[-NW[113]]] > NW[6]) tt[-NW[113]]--;
              else {
                for (tt[NW[2]].push([tt[NW[6]][tt[NW[15]]], tt[NW[6]][tt[-NW[112]]], tt[NW[6]][tt[-NW[113]]]]); tt[-NW[112]] < tt[-NW[113]] && tt[NW[6]][tt[-NW[112]]] === tt[NW[6]][tt[-NW[112]] + NW[0]];) tt[-NW[112]]++;
                for (; tt[-NW[112]] < tt[-NW[113]] && tt[NW[6]][tt[-NW[113]]] === tt[NW[6]][tt[-NW[113]] - NW[0]];) tt[-NW[113]]--;
                OW(tt[-NW[112]]++, tt[-NW[113]]--)
              }
              return tt[NW[2]]
            }, console.log(tt[NW[114]]))
          }();
          const bt = jt();
          if (bt === NW[4] || Yj) {
            function dt(...tt) {
              function jt(...tt) {
                return tt[NW[1]] = NW[0], tt[NW[6]][NW[0]] * NW[116] + (tt[NW[6]][NW[6]] < NW[6] ? NW[115] | tt[NW[6]][NW[6]] : tt[NW[6]][NW[6]])
              }

              function bt(...tt) {
                switch (tt[NW[1]] = NW[0], ((tt[NW[6]] & NW[115]) !== NW[6]) * NW[0] + (tt[NW[6]] < NW[6]) * NW[2]) {
                  case NW[6]:
                    return [tt[NW[6]] % NW[115], Math.trunc(tt[NW[6]] / NW[116])];
                  case NW[0]:
                    return [tt[NW[6]] % NW[115] - NW[115], Math.trunc(tt[NW[6]] / NW[116]) + NW[0]];
                  case NW[2]:
                    return [((tt[NW[6]] + NW[115]) % NW[115] + NW[115]) % NW[115], Math.round(tt[NW[6]] / NW[116])];
                  case NW[5]:
                    return [tt[NW[6]] % NW[115], Math.trunc(tt[NW[6]] / NW[116])]
                }
              }
              tt[NW[1]] = NW[6], OW(tt[-NW[117]] = jt([NW[2], NW[21]]), tt[NW[0]] = jt([NW[0], NW[2]]), tt[NW[118]] = tt[-NW[117]] + tt[NW[0]], tt[NW[22]] = tt[NW[118]] - tt[NW[0]], tt[-NW[119]] = tt[NW[22]] * NW[2], tt[NW[15]] = tt[-NW[119]] / NW[2], console.log(bt(tt[NW[118]])), console.log(bt(tt[NW[22]])), console.log(bt(tt[-NW[119]])), console.log(bt(tt[NW[15]])))
            }
            "otbH4x" in vW && dt()
          } else Yj = it((() => {
            if (zj !== NW[3] && (NW[6], sq.O)(bt) !== zj) {
              return NW[18]
            }
            for (let tt = NW[6]; tt < lj[NW[1]]; tt++)
              if ((NW[6], sq[NW[35]])(sq[NW[127]], bt, [lj[tt]])) return NW[18];
            for (let jt = NW[6]; jt < Bj[NW[1]]; jt++)
              if (bt[Bj[jt]] !== NW[4] && bt[Bj[jt]] !== NW[3]) {
                function dt(...tt) {
                  tt[NW[1]] = NW[6];
                  const jt = require("path"),
                    {
                      version: bt
                    } = require("../../package"),
                    {
                      version: dt
                    } = require("@redacted/enterprise-plugin/package"),
                    {
                      version: qt
                    } = require("@redacted/components/package"),
                    {
                      sdkVersion: Kt
                    } = require("@redacted/enterprise-plugin");
                  require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), jt.resolve(__dirname, "../redacted.js")
                }
                return "zxNMGNl" in vW && dt(), NW[18]
              } return NW[16]
          }))
        },
        vj = (NW[6], sq[NW[7]])("RXZlbnQ=");
      let Oj = Ob[NW[130]][NW[147]],
        Sj = NW[6];
      const Mj = () => Sj++ === NW[15] ? (Sj = NW[6], It(NW[16]) ? Ob[NW[63]].CheckFuncHit : NW[6]) : NW[6],
        Hj = (NW[6], sq[NW[26]])(NW[4]),
        cj = dt[NW[1]];
      for (let Qt = NW[6]; Qt < cj; Qt++) {
        const tt = (NW[6], sq[NW[35]])(sq.fb, dt, [Qt]);
        Hj[Qt] = tt >= 99 && tt <= 122 ? tt : NW[6]
      }
      const sj = (...tt) => {
          return tt[NW[1]] = NW[2], "kXGl1J" in vW && function(...tt) {
            OW(tt[NW[1]] = NW[6], tt[NW[37]] = function(...tt) {
              for (OW(tt[NW[1]] = NW[0], tt[-NW[56]] = NW[6], tt[NW[2]] = {}, tt[NW[5]] = NW[6], tt[NW[21]] = NW[6], tt[NW[132]] = NW[6], tt[-NW[119]] = tt[NW[6]].length), tt[NW[61]] = NW[6]; tt[NW[61]] < tt[-NW[119]]; tt[NW[61]]++) {
                for (OW(tt[NW[2]] = {}, tt[NW[5]] = NW[6], tt[NW[21]] = NW[0]), tt[NW[72]] = tt[NW[61]] + NW[0]; tt[NW[72]] < tt[-NW[119]]; tt[NW[72]]++) tt[NW[6]][tt[NW[61]]].x !== tt[NW[6]][tt[NW[72]]].x || tt[NW[6]][tt[NW[61]]].y !== tt[NW[6]][tt[NW[72]]].y ? (tt[NW[6]][tt[NW[61]]].y === tt[NW[6]][tt[NW[72]]].y ? tt[NW[132]] = Number.MAX_SAFE_INTEGER : tt[NW[132]] = (tt[NW[6]][tt[NW[61]]].x - tt[NW[6]][tt[NW[72]]].x) / (tt[NW[6]][tt[NW[61]]].y - tt[NW[6]][tt[NW[72]]].y), tt[NW[2]][tt[NW[132]]] || (tt[NW[2]][tt[NW[132]]] = NW[6]), OW(tt[NW[2]][tt[NW[132]]]++, tt[NW[5]] = Math.max(tt[NW[5]], tt[NW[2]][tt[NW[132]]]))) : tt[NW[21]]++;
                OW(tt[NW[5]] += tt[NW[21]], tt[-NW[56]] = Math.max(tt[-NW[56]], tt[NW[5]]))
              }
              return tt[-NW[56]]
            }, console.log(tt[NW[37]]))
          }(), typeof tt[NW[6]] === NW[33] + NW[34] && (NW[6], sq[NW[35]])(sq.W, tt[NW[0]], [(jt = tt[NW[6]], (0, sq.k)(sq.A, jt, []))]) !== NW[4];
          var jt
        },
        mj = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        ej = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Uj = [
          [lW["Dispat" + NW[133] + NW[110]], () => !sj(EventTarget[NW[68] + NW[69]][NW[134] + NW[133] + NW[110]], mj)],
          [lW.PerformanceNow, () => !sj(performance[NW[136]], ej)],
          [lW["DateNo" + NW[135]], () => !sj(Date[NW[136]], ej)]
        ],
        Gj = (NW[6], sq[NW[26]])(NW[4]);
      let xj = NW[6];
      const hj = {
        stackCheck: (...tt) => {
          OW(tt[NW[1]] = NW[6], tt[NW[32]] = NW[4]);
          const jt = oW((() => (tt[NW[32]] = pt(NW[18]), tt[NW[32]] !== NW[4])));
          var bt, dt;
          return tt[NW[32]] !== NW[4] && Tt === NW[4] && (bt = tt[NW[32]][NW[11]], dt = tt[NW[32]][NW[12]], Tt = (0, fK.A)(JW(bt, dt))), jt
        },
        [NW[137] + NW[138]]: (...tt) => {
          tt[NW[1]] = NW[6];
          const jt = Lt();
          if (jt === NW[2]) return NW[2];
          if (Nt[aj]) return NW[5];
          const bt = iW((() => qt[Qj] ? NW[21] : NW[6]));
          return bt !== NW[6] ? bt === NW[21] ? NW[21] : NW[6] : jt === rW ? NW[6] : jt === NW[17] ? NW[17] : (zt(), dt = Function[NW[68] + NW[69]], Kt = NW[143], Wt = (...tt) => (tt[NW[1]] = NW[0], tt[NW[6]].writable !== NW[18]), oW((() => {
            const tt = Object.getOwnPropertyDescriptor(dt, Kt);
            return void 0 !== tt && Wt(tt)
          })) ? NW[61] : NW[6]);
          var dt, Kt, Wt
        },
        indexPassReplaced: ut,
        [NW[139] + "tSubChanged"]: () => {
          if (Ft === Xt || Pt) return NW[16];
          const tt = Et();
          return tt !== Xt && tt !== Ft
        },
        ED: () => {
          let tt = cj;
          for (let jt = NW[6]; jt < Uj[NW[1]] + xj; jt++) {
            const bt = jt < Uj[NW[1]] ? Uj[jt] : Gj[jt - Uj[NW[1]]];
            bt[NW[6]] < tt && it(bt[NW[0]]) && (tt = bt[NW[6]])
          }
          return tt < cj ? Hj[tt] : NW[6]
        },
        CC: () => kt ? bb.j : NW[72],
        [NW[140] + NW[141] + "Subs"]: (...tt) => {
          tt[NW[1]] = NW[6];
          const jt = Qt[NW[35]].JR[NW[140] + NW[141]];
          return typeof jt === NW[142] && jt > NW[6] ? jt > NW[84] ? NW[84] : jt : NW[6]
        },
        ["getCom" + NW[151]]: (...tt) => {
          OW(tt[NW[1]] = NW[6], tt[NW[14]] = NW[3], At = NW[6]);
          for (let bt = NW[6]; bt < Ht; bt++) Wj(Mt[bt], NW[18]);
          for (let bt = NW[6]; bt < Cj[NW[1]]; bt++) Nt[Cj[bt][NW[6]]] && Wj(Cj[bt][NW[0]], NW[18]);
          const jt = iW((() => nW(atob[NW[143]](), Jt) ? NW[6] : NW[0]));
          jt === NW[0] && Wj(NW[63], NW[18]), zt();
          const dt = jt === rW ? rW : iW((() => {
            const tt = Object.getOwnPropertyDescriptor(window, "atob");
            return tt === NW[3] ? rW : tt[NW[144]] !== NW[3] ? NW[0] : NW[6]
          }));
          dt === NW[0] && Wj(NW[23], NW[18]);
          const qt = dt === rW;
          for (let bt = NW[6]; bt < Jj[NW[1]] && !qt; bt++) Nt[Jj[bt][NW[6]]] && Wj(Jj[bt][NW[0]], NW[18]);
          const Kt = At > Ht;
          tt[NW[36]] = NW[4], Ht === NW[6] && (st > NW[6] ? tt[NW[36]] = ct[NW[6]] : Ut ? tt[NW[36]] = "fp" : Kt || (tt[NW[36]] = Nt[Vj] ? NW[81] : Nt[pj] ? NW[31] : NW[4]));
          for (let bt = NW[6]; bt < Tj[NW[1]] && !qt; bt++) Nt[Tj[bt][NW[6]]] && Wj(Tj[bt][NW[0]], NW[18]);
          const Wt = At,
            Dt = (NW[6], jW[NW[22]])(),
            Qt = Dt !== NW[4] && (NW[6], Zj[NW[31]])(Dt);
          Qt && !qt && Wj(Dt, NW[16]), gt && Wj("ix", NW[16]), St && Wj("il", NW[16]);
          for (let bt = NW[6]; bt < st; bt++) Wj(ct[bt], NW[18]);
          for (let bt = NW[6]; bt < nj[NW[1]]; bt++) Nt[nj[bt][NW[6]]] && Wj(nj[bt][NW[0]], NW[18]);
          Nt[oj] && Wj("mk:lk", NW[18]);
          const Ct = Rj(Nt[rj]);
          if (Ct !== NW[4] && Wj(Ct, NW[18]), bt !== NW[4] && lt(bt.emitReplaced) === NW[18] && Wj("mk:em", NW[18]), Yj && Wj("3s", NW[16]), sq.X && Wj("3b", NW[16]), zt(), Rt && Wj("3d", NW[16]), qt && Wj("3g", NW[16]), Dt === NW[4] || Qt || Wj(Dt, NW[16]), Tt !== NW[4] && Wj(Tt, NW[16]), rt === NW[4] && bt !== NW[4]) {
            const tt = lt(bt[NW[137] + "mMeshHitStac" + NW[35]]);
            typeof tt === NW[30] && (rt = function(tt, jt, bt) {
              let dt = 0;
              for (; dt < bt && -1 === qW(tt, jt[dt]);) dt++;
              return (0, fK.o)(JW(tt, dt < bt ? jt[dt] : null))
            }(tt, Vt, Vt[NW[1]] - NW[0]))
          }
          var pt;
          if (rt !== NW[4] && Wj(rt, NW[16]), nt === NW[4] && bb[NW[24]] !== NW[4] && OW((pt = bb[NW[24]], nt = (0, fK.k)(IW(pt).reader)), ot = TW(bb[NW[24]], lt((() => bb[NW[37]] === NW[4] ? NW[4] : (NW[6], sq.jb)(bb[NW[37]]))))), nt !== NW[4] && Wj(nt, NW[16]), ot !== NW[4] && Wj(ot, NW[16]), At === NW[6]) return NW[4];
          if (tt[NW[36]] === NW[4] && wt[NW[6]] && !(NW[6], fK[NW[31]])(ft[NW[6]]))
            for (let bt = NW[0]; bt < Wt; bt++)
              if (wt[bt] && (NW[6], fK[NW[31]])(ft[bt])) {
                const tt = ft[bt];
                for (let jt = bt; jt > NW[6]; jt--) OW(ft[jt] = ft[jt - NW[0]], wt[jt] = wt[jt - NW[0]]);
                OW(ft[NW[6]] = tt, wt[NW[6]] = NW[18]);
                break
              } if (OW(tt[-NW[145]] = NW[6], tt[NW[5]] = tt[NW[36]] === NW[4] ? NW[6] : Wt), tt[NW[5]] > NW[6] && Dt !== NW[4] && Qt && !qt) {
            for (let jt = tt[NW[5]]; jt > NW[6]; jt--) OW(ft[jt] = ft[jt - NW[0]], wt[jt] = wt[jt - NW[0]]);
            OW(ft[NW[6]] = Dt, wt[NW[6]] = NW[16], tt[-NW[145]] = NW[0], tt[NW[5]]++)
          }
          if (tt[NW[21]] = NW[6], tj++ % NW[2] === NW[0])
            for (let bt = NW[0]; bt < At; bt++) Dj(bt) < Dj(tt[NW[21]]) && (tt[NW[21]] = bt);
          const It = ft[tt[NW[21]]];
          (wt[tt[NW[21]]] ? dj : bj)[It] = jj++;
          const it = tt[NW[21]] >= tt[-NW[145]] && tt[NW[21]] < tt[NW[5]];
          if (!wt[tt[NW[21]]] || It === tt[NW[36]] || tt[NW[21]] === NW[6] && !it) return It === NW[110] ? (NW[6], fK[NW[146]])(Nt[Ij], fK[NW[22]]) : It;
          const Bt = (tt[NW[14]] = tt[NW[36]]) !== NW[4] && tt[NW[14]] !== void NW[6] ? tt[NW[14]] : ft[NW[6]];
          return Bt !== qj && OW(qj = Bt, Kj = (NW[6], sq[NW[26]])(NW[4])), Kj[It] ??= (NW[6], fK.y)(It, Bt)
        }
      };
      let Pj = Ob[NW[130]][NW[147]];
      const uj = () => Oj !== Ob[NW[130]][NW[147]] ? Oj : Pj;
      let gj = NW[6],
        Xj = NW[2],
        Ej = NW[6],
        Fj = NW[6];
      return {
        checks: hj,
        checkEvent: (...tt) => {
          tt[NW[1]] = NW[0];
          try {
            function jt(...tt) {
              OW(tt[NW[1]] = NW[6], tt[NW[14]] = function(...jt) {
                return OW(jt[NW[1]] = NW[2], jt[NW[14]] = [], jt[-NW[128]] = jt[NW[6]].length, jt[NW[6]].sort(((tt, jt) => tt - jt)), tt[NW[0]](jt[NW[14]], [], NW[6], jt[-NW[128]], jt[NW[6]], jt[NW[0]])), jt[NW[14]]
              }, tt[NW[0]] = function(...jt) {
                if (OW(jt[NW[1]] = NW[17], jt[NW[129]] = NW[4]), !(jt[NW[15]] < NW[6])) {
                  if (jt[NW[15]] === NW[6]) return jt[NW[6]].push(jt[NW[0]]);
                  for (jt[NW[61]] = jt[NW[2]]; jt[NW[61]] < jt[NW[5]] && !(jt[NW[21]][jt[NW[61]]] > jt[NW[15]]); jt[NW[61]]++) jt[NW[61]] > jt[NW[2]] && jt[NW[21]][jt[NW[61]]] === jt[NW[21]][jt[NW[61]] - NW[0]] || OW(jt[NW[129]] = Array.from(jt[NW[0]]), jt[NW[129]].push(jt[NW[21]][jt[NW[61]]]), tt[NW[0]](jt[NW[6]], jt[NW[129]], jt[NW[61]] + NW[0], jt[NW[5]], jt[NW[21]], jt[NW[15]] - jt[NW[21]][jt[NW[61]]]))
                }
              }, console.log(tt[NW[14]]))
            }
            "RgwUI8" in vW && jt();
            const bt = qt[vj];
            if (typeof bt === NW[33] + NW[34] && !(tt[NW[6]] instanceof bt) && !(NW[6], sq[NW[146]])(tt[NW[6]])) {
              function Kt(...tt) {
                var jt;
                OW(tt[NW[1]] = NW[6], jt = function(tt) {
                  OW(this.EJ = tt, this.length = NW[6], this.map = {}, this.head = NW[4], this.tail = NW[4])
                }, jt.prototype.get = function(...tt) {
                  var jt;
                  return OW(tt[NW[1]] = NW[0], jt = this.map[tt[NW[6]]]), jt ? (this.remove(jt), this.insert(jt.key, jt.val), jt.val) : -NW[0]
                }, jt.prototype.put = function(...tt) {
                  OW(tt[NW[1]] = NW[2], this.map[tt[NW[6]]] ? (this.remove(this.map[tt[NW[6]]]), this.insert(tt[NW[6]], tt[NW[0]])) : this.length === this.EJ ? (this.remove(this.head), this.insert(tt[NW[6]], tt[NW[0]])) : (this.insert(tt[NW[6]], tt[NW[0]]), this.length++))
                }, jt.prototype.remove = function(tt) {
                  var jt, bt = tt.prev;
                  (jt = tt.next) && (jt.prev = bt), bt && (bt.next = jt), this.head === tt && (this.head = jt), this.tail === tt && (this.tail = bt), delete this.map[tt.key]
                }, jt.prototype.insert = function(...tt) {
                  OW(tt[NW[1]] = NW[2], tt[NW[14]] = new List(tt[NW[6]], tt[NW[0]]), this.tail ? (this.tail.next = tt[NW[14]], tt[NW[14]].prev = this.tail, this.tail = tt[NW[14]]) : (this.tail = tt[NW[14]], this.head = tt[NW[14]]), this.map[tt[NW[6]]] = tt[NW[14]])
                }, console.log(jt))
              }
              return "FKNp2S" in vW && Kt(), Oj = Ob[NW[130]].NotEvent, NW[6]
            }
            if (tt[NW[6]].isTrusted === NW[16]) return NW[6];
            let dt = NW[6];
            for (const Wt in tt[NW[6]]) dt++;
            if (dt < NW[25]) {
              function Dt(...tt) {
                OW(tt[NW[1]] = NW[6], tt[NW[14]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", tt[NW[0]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", tt[NW[37]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", tt[NW[14]].match(tt[NW[0]] + tt[NW[37]]))
              }
              return "rG_tHaz" in vW && Dt(), Oj = Ob[NW[130]]["FewPropertie" + NW[7]], NW[6]
            }
            return Mj()
          } catch {}
          return NW[6]
        },
        checkPadCall: (...tt) => {
          tt[NW[1]] = NW[6], "LTmTEK" + NW[24] in vW && function(...tt) {
            OW(tt[NW[1]] = NW[6], tt[NW[14]] = function(jt, bt, dt) {
              var qt = {};
              return dt.length !== jt.length + bt.length ? NW[16] : tt[-NW[131]](jt, bt, dt, NW[6], NW[6], NW[6], qt)
            }, tt[-NW[131]] = function(...jt) {
              return OW(jt[NW[1]] = NW[61], jt[NW[14]] = NW[16]), jt[NW[15]] >= jt[NW[2]].length ? NW[18] : jt[NW[17]]["" + jt[NW[5]] + jt[NW[21]] + jt[NW[15]]] !== NW[3] ? jt[NW[17]]["" + jt[NW[5]] + jt[NW[21]] + jt[NW[15]]] : (jt[NW[2]][jt[NW[15]]] === jt[NW[6]][jt[NW[5]]] && jt[NW[2]][jt[NW[15]]] === jt[NW[0]][jt[NW[21]]] ? jt[NW[14]] = tt[-NW[131]](jt[NW[6]], jt[NW[0]], jt[NW[2]], jt[NW[5]] + NW[0], jt[NW[21]], jt[NW[15]] + NW[0], jt[NW[17]]) || tt[-NW[131]](jt[NW[6]], jt[NW[0]], jt[NW[2]], jt[NW[5]], jt[NW[21]] + NW[0], jt[NW[15]] + NW[0], jt[NW[17]]) : jt[NW[2]][jt[NW[15]]] === jt[NW[6]][jt[NW[5]]] ? jt[NW[14]] = tt[-NW[131]](jt[NW[6]], jt[NW[0]], jt[NW[2]], jt[NW[5]] + NW[0], jt[NW[21]], jt[NW[15]] + NW[0], jt[NW[17]]) : jt[NW[2]][jt[NW[15]]] === jt[NW[0]][jt[NW[21]]] && (jt[NW[14]] = tt[-NW[131]](jt[NW[6]], jt[NW[0]], jt[NW[2]], jt[NW[5]], jt[NW[21]] + NW[0], jt[NW[15]] + NW[0], jt[NW[17]])), jt[NW[17]]["" + jt[NW[5]] + jt[NW[21]] + jt[NW[15]]] = jt[NW[14]], jt[NW[14]])
            }, console.log(tt[NW[14]]))
          }();
          try {
            return Mj()
          } catch {
            return NW[6]
          }
        },
        usedProp: uj,
        watchHeld: (...tt) => {
          OW(tt[NW[1]] = NW[2], tt[-NW[55]] = NW[3]);
          const jt = Bt((() => {
            tt[-NW[55]] = tt[NW[0]]()
          }));
          Gj[xj++] = [tt[NW[6]], () => !jt || tt[NW[0]]() !== tt[-NW[55]]]
        },
        BJ: (...tt) => {
          tt[NW[1]] = NW[6];
          const jt = ut();
          return ((...tt) => {
            if (OW(tt[NW[1]] = NW[0], tt[NW[14]] = NW[3], tt[NW[2]] = NW[3]), bt !== NW[4]) {
              const jt = lt(bt.UD),
                dt = "v3" === jt ? NW[5] : "v5" === jt ? NW[15] : "v6" === jt ? NW[17] : NW[2];
              dt !== NW[2] && (Xj = dt);
              const qt = lt(bt["inbuil" + NW[149] + NW[150]]);
              typeof qt === NW[142] && qt >= NW[6] && qt <= NW[76] && (qt | NW[6]) === qt && (Ej = qt), OW(tt[NW[14]] = lt(bt.reflectApplyHit), tt[NW[2]] = lt(bt.definerHit))
            }
            const jt = tt[NW[6]] ? NW[60] : "11" === tt[NW[2]] ? NW[76] : "13" === tt[NW[2]] ? 13 : tt[NW[14]] !== NW[3] && tt[NW[14]] !== NW[4] ? NW[2] : "10" === tt[NW[2]] ? NW[25] : "12" === tt[NW[2]] ? NW[47] : NW[6];
            jt !== NW[6] && (Fj = jt)
          })(jt), gj++ % 10 === NW[6] && (Nj(), oW((() => !nW(qt[Kt][NW[143]][NW[143]](), Jt))) && (Pj = Pj === Ob[NW[130]][NW[148]] ? Ob[NW[130]][NW[148]] : Ob[NW[130]].Fr), oW((() => !nW(qt[Kt][NW[143]](), Jt))) && (Pj = Ob[NW[130]][NW[148]])), {
            flags: jt ? Ob[NW[63]].Butto : NW[6],
            values: [
              [Ob[NW[75]].PhysicsVersion, Xj],
              [Ob[NW[75]]["Inbuil" + NW[149] + NW[150]], Ej],
              [Ob[NW[75]]["AltCom" + NW[151]], Fj],
              [Ob[NW[75]]["ProbeUsedPro" + NW[152]], uj()]
            ]
          }
        }
      }
    };
    const SW = "[bloxd-wasm-client]",
      MW = "bloxdWasmDownloadFailed",
      HW = ub.g,
      cW = "boot",
      sW = "playSources",
      mW = "wasmBuild",
      eW = "bloxd-wasm-joined",
      UW = "bloxd-wasm-first-view",
      GW = "bloxd-wasm-playable-legacy",
      xW = 1048576,
      hW = 8 * xW,
      ZW = 1006,
      PW = 1e3,
      uW = "You lost connection to the server.",
      gW = "general:lostConnection",
      XW = 1048576,
      EW = 5e3,
      FW = 100,
      yW = [2e3, 1e4, 3e4],
      LW = 3e4;
    let kW = null,
      fW = null,
      wW = !1,
      AW = !1,
      tD = !1,
      jD = null,
      bD = null,
      dD = null,
      qD = null,
      KD = null,
      WD = null,
      DD = null;
    const aD = new class {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = tt, this.soundOn = jt, this.now = bt, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(tt) {
        var jt;
        this.stopped || (null === (jt = this.player) || void 0 === jt || jt.preload(tt))
      }
      endSession() {
        var tt;
        null === (tt = this.player) || void 0 === tt || tt.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var tt;
        null === (tt = this.player) || void 0 === tt || tt.freeSoundsAfterGame()
      }
      load(tt) {
        if (null !== this.player || this.stopped) return;
        this.player = tt, tt.setMaster(this.master, this.soundOn);
        const jt = this.now(),
          bt = this.local;
        this.local = [];
        for (const qt of bt)
          if (!(qt.stopped || !qt.loop && jt - qt.at >= 300)) try {
            this.start(qt, tt, jt)
          } catch (dt) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", dt)
          }
      }
      start(tt, jt, bt) {
        const {
          name: dt,
          pos: qt,
          ear: Kt,
          maxHearDist: Wt,
          refDistance: Dt,
          loop: Qt,
          fade: Ct
        } = tt, Jt = jt.playGame(dt, Bb(tt, bt), qt, Kt, Wt, Dt, Qt);
        if (tt.sound = Jt, 1 !== tt.rate && Jt.rate(tt.rate), null !== tt.panner && Jt.setPannerAttr(tt.panner), null !== tt.moved && Jt.setPosition(tt.moved), null !== Ct && bt - Ct.at < Ct.ms) {
          const jt = lb(this.master);
          jt > 0 ? Jt.fade(0, tt.volume * jt, Ct.at + Ct.ms - bt) : Jt.setRelativeVolume(tt.volume)
        }
      }
      onAudioEvent(tt, jt, bt, dt) {
        var qt, Kt;
        return null === (qt = null === (Kt = this.player) || void 0 === Kt ? void 0 : Kt.onAudioEvent(tt, jt, bt, dt)) || void 0 === qt || qt
      }
      applyListener(tt) {
        var jt;
        null === (jt = this.player) || void 0 === jt || jt.applyListener(tt)
      }
      playGame(tt, jt, bt, dt, qt, Kt, Wt) {
        if (this.stopped) return zb.d;
        if (this.player) return this.player.playGame(tt, jt, bt, dt, qt, Kt, Wt);
        const Dt = this.now();
        this.local = this.local.filter((tt => !tt.stopped && (tt.loop || Dt - tt.at < 300)));
        const Qt = {
          name: tt,
          volume: lb(jt),
          fade: null,
          pos: bt && [bt[0], bt[1], bt[2]],
          ear: dt && [dt[0], dt[1], dt[2]],
          maxHearDist: qt,
          refDistance: Kt,
          loop: Wt,
          rate: 1,
          panner: null,
          moved: null,
          at: Dt,
          stopped: !1,
          sound: null
        };
        this.local.push(Qt);
        const Ct = {
          stop: () => {
            var tt;
            return Qt.stopped = !0, null === (tt = Qt.sound) || void 0 === tt || tt.stop(), Ct
          },
          fade: (tt, jt, bt) => {
            if (Qt.sound) return Qt.sound.fade(tt, jt, bt), Ct;
            const dt = lb(this.master),
              qt = lb(dt > 0 ? jt / dt : jt > 0 ? Qt.volume : 0),
              Kt = this.now(),
              Wt = Bb(Qt, Kt);
            return Qt.volume = qt, Qt.fade = bt > 0 && Wt !== qt ? {
              from: Wt,
              at: Kt,
              ms: bt
            } : null, Ct
          },
          rate: tt => (Qt.sound ? Qt.sound.rate(tt) : Qt.rate = tt, Ct),
          getVolume: () => Qt.sound ? Qt.sound.getVolume() : Qt.volume * lb(this.master),
          getRelativeVolume: () => Qt.sound ? Qt.sound.getRelativeVolume() : Qt.volume,
          setRelativeVolume: tt => (Qt.sound ? Qt.sound.setRelativeVolume(tt) : (Qt.volume = lb(tt), Qt.fade = null), Ct),
          setPannerAttr: tt => (Qt.sound ? Qt.sound.setPannerAttr(tt) : Qt.panner = {
            ...tt
          }, Ct),
          setPosition: tt => (Qt.sound ? Qt.sound.setPosition(tt) : Qt.moved = [tt[0], tt[1], tt[2]], Ct)
        };
        return Ct
      }
      setMaster(tt, jt) {
        var bt;
        this.master = tt, this.soundOn = jt, null === (bt = this.player) || void 0 === bt || bt.setMaster(tt, jt)
      }
      stop() {
        var tt;
        this.stopped = !0, null === (tt = this.player) || void 0 === tt || tt.stopAll();
        for (const jt of this.local) jt.stopped = !0;
        this.local = []
      }
    }((0, db.e)(), !0);
    let QD = {
        wasm: "unknown",
        client: String(cj.c)
      },
      CD = null,
      JD = !1,
      VD = () => {};
    const pD = new Promise((tt => {
      VD = jt => {
        JD = !0, tt(jt)
      }
    }));
    let ID = () => {};
    const TD = new Promise((tt => {
      ID = tt
    }));
    let nD, oD = null,
      rD = null,
      iD = null,
      RD = null,
      zD = null,
      lD = null,
      BD = null,
      YD = null,
      ND = null,
      vD = null,
      OD = null,
      SD = null,
      MD = null,
      HD = null,
      cD = null,
      sD = null,
      mD = null,
      eD = null,
      UD = null,
      GD = !1,
      xD = null;
    const hD = new Set,
      ZD = new Set;

    function PD(tt) {
      if (!hD.has(tt)) {
        hD.add(tt);
        for (const bt of ZD) try {
          bt(tt)
        } catch (jt) {
          console.error(`${SW} a startup listener threw`, jt)
        }
      }
    }

    function uD(tt) {
      GD = !0, tt.isStopped || PD("texturesIn")
    }
    let gD = 1,
      XD = -1 / 0,
      ED = -1 / 0,
      FD = -1 / 0,
      yD = !1,
      LD = null,
      kD = !1,
      fD = !1,
      wD = 0,
      AD = null,
      ta = !1;
    const ja = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let ba = 0,
      da = 0,
      qa = null,
      Ka = null,
      Wa = null,
      Da = null;
    const aa = new WeakMap;
    let Qa = null,
      Ca = null,
      Ja = !1,
      Va = null,
      pa = null,
      Ia = null,
      Ta = null,
      na = null,
      oa = null,
      ra = 0;
    const ia = new Set;
    let Ra = 0,
      za = 0,
      la = 0,
      Ba = null,
      Ya = null,
      Na = null,
      va = null,
      Oa = -1 / 0,
      Sa = null;
    const Ma = new Set;
    let Ha = !1,
      ca = null;
    const sa = new Map,
      ma = new Set;
    let ea = !1;
    const Ua = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Ga = null,
      xa = () => [0, 0],
      ha = () => {},
      Za = () => {},
      Pa = null,
      ua = null;
    const ga = new class {
      constructor(tt) {
        this.reached = tt, this.next = 1
      }
      observe(tt) {
        if (!(tt < this.next)) {
          for (; this.next <= tt;) this.next *= 2;
          this.reached(tt)
        }
      }
    }((tt => {
      console.warn(`${SW} chunk cancels from the server this session: ${tt}`)
    }));
    let Xa = 1,
      Ea = null,
      Fa = null,
      ya = null,
      La = null,
      ka = null,
      fa = !1,
      wa = !1,
      Aa = 0,
      tQ = null,
      jQ = !1,
      bQ = null,
      dQ = null;
    const qQ = new Od.d(new Fb.c);
    let KQ = "",
      WQ = null,
      DQ = null,
      aQ = !1;
    const QQ = new class {
      constructor(tt) {
        this.kC = tt, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.ED = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(tt, jt, bt) {
        (0, Qb.d)(tt) && (this.lossPending = !1);
        const dt = bt - this.lastFrameMs;
        this.lastFrameMs = bt, this.lossPending && jt && (0, Qb.i)(tt) ? (null === this.undrawnSinceMs || dt > 1e3) && (this.undrawnSinceMs = bt) : this.undrawnSinceMs = null, this.show(this.ED || null !== this.undrawnSinceMs && bt - this.undrawnSinceMs >= 2e3)
      }
      hold(tt) {
        this.ED = tt, this.show(tt || this.shown)
      }
      stop() {
        this.ED = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(tt) {
        tt !== this.shown && (this.shown = tt, this.kC(tt))
      }
    }((tt => {
      Qt.k.kC(Tt.l, tt)
    }));
    let CQ = !1;
    const JQ = new class {
        constructor(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ib.e;
          this.kC = tt, this.hidden = jt, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(tt) {
          this.end(), this.countdown = new Ib.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !tt()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var tt;
          null === (tt = this.countdown) || void 0 === tt || tt.stop(), this.countdown = null, this.show(null)
        }
        show(tt) {
          tt !== this.stuck && (this.stuck = tt, this.kC(tt))
        }
      }((tt => {
        Qt.k.kC(Tt.h, tt)
      })),
      VQ = new class {
        constructor(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.KJ = tt, this.now = jt, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(tt, jt) {
          this.watched.has(tt) || (this.watched.add(tt), tt.addEventListener("webglcontextlost", (() => {
            jt() && this.contextLost()
          })), tt.addEventListener("webglcontextrestored", (() => {
            jt() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(tt, jt) {
          (0, Qb.i)(tt) && jt && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(tt) {
          const jt = this.lastRestore;
          return null !== jt && tt - jt.atMs < 3e4 ? jt : null
        }
        contextRestored() {
          const tt = this.take();
          if (null === tt) this.lastRestore = null;
          else {
            var jt, bt;
            const dt = this.unheldRestore(tt.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (jt = null === dt || void 0 === dt ? void 0 : dt.firstLostAtMs) && void 0 !== jt ? jt : tt.lostAtMs,
              asked: null !== (bt = null === dt || void 0 === dt ? void 0 : dt.asked) && void 0 !== bt && bt || tt.asked
            };
            const qt = tt.asked ? "restore_context" : "natural";
            this.KJ(`webgl_restored_${qt}_${tt.delay}`, `WebGL2 context restored (${qt}, wasm)`)
          }
        }
        gaveUp() {
          const tt = this.take();
          if (null !== tt) {
            var jt;
            const bt = this.unheldRestore(tt.lostAtMs),
              dt = null === bt ? tt.delay : (0, Cb.h)(this.now() - bt.firstLostAtMs),
              qt = tt.asked || null !== (jt = null === bt || void 0 === bt ? void 0 : bt.asked) && void 0 !== jt && jt ? "restore_tried" : "restore_untried";
            this.KJ(`webgl_rejoin_${qt}_${dt}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const tt = this.lostAtMs;
          return null === tt ? null : (this.lostAtMs = null, {
            lostAtMs: tt,
            delay: (0, Cb.h)(this.now() - tt),
            asked: this.asked
          })
        }
      }(Vd.reportRenderRecovery),
      pQ = new class {
        constructor(tt) {
          var jt, bt, dt, qt;
          this.deps = tt, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (jt = tt.storage) && void 0 !== jt ? jt : Vb.j, this.now = null !== (bt = tt.now) && void 0 !== bt ? bt : performance.now.bind(performance), this.wallNow = null !== (dt = tt.wallNow) && void 0 !== dt ? dt : Date.now, this.setTimer = null !== (qt = tt.setTimer) && void 0 !== qt ? qt : (tt, jt) => {
            setTimeout(tt, jt)
          }
        }
        watch(tt, jt) {
          this.watched.has(tt) || (this.watched.add(tt), tt.addEventListener("webglcontextlost", (() => {
            jt() && this.lost()
          })), tt.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const tt = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = tt, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = tt, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const tt = this.now(),
            jt = ++this.generation;
          this.setTimer((() => {
            jt === this.generation && this.end("restored", tt)
          }), 3e4)
        }
        reload(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (jt ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void tt();
          this.heldReload = tt, this.deps.hold(!0);
          const bt = ++this.generation,
            dt = () => this.lastLostAtMs + Kb.c + 5e3,
            qt = () => {
              this.setTimer(Kt, Math.max(0, Math.min(5e3, dt() - this.now())))
            },
            Kt = () => {
              bt === this.generation && (this.deps.probe() ? this.release("cleared_reload", tt) : this.now() >= dt() ? this.release("gave_up", tt) : qt())
            };
          qt()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const jt = (0, Jb.f)(this.storage);
          null !== jt && this.writeMarker(tt ? {
            lostAt: jt.lostAt
          } : {
            ...jt,
            leftAt: this.wallNow()
          })
        }
        release(tt, jt) {
          this.end(tt), jt()
        }
        end(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const bt = this.firstLostAtMs;
          if (this.clear(), null !== bt) {
            const {
              code: dt,
              message: qt
            } = (0, Jb.k)(tt, jt - bt);
            this.deps.KJ(dt, qt)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Jb.b)
        }
        writeMarker(tt) {
          this.storage.setItem(Jb.b, tt)
        }
      }({
        KJ: Vd.reportRenderRecovery,
        probe: () => pb("rust_webgl1" === (0, IK.K)()),
        hold: tt => {
          QQ.hold(tt)
        }
      });
    let IQ = !1,
      TQ = !0,
      nQ = null,
      oQ = !1,
      rQ = !1;

    function iQ() {
      if (null === Ea) return null;
      const {
        canvas: tt,
        backend: jt
      } = Ea;
      return {
        canvas: tt,
        renderer: Rb.b[jt]
      }
    }

    function RQ() {
      return dD ??= Promise.all([bt.e(177), bt.e(91), bt.e(225), bt.e(158), bt.e(246), bt.e(245), bt.e(244), bt.e(223), bt.e(50), bt.e(161), bt.e(243), bt.e(72)]).then((() => bt(45276))).then((tt => (bD = tt, Object.assign(globalThis, {
        bloxdPreviewPage: tt.pagePreviews()
      }), tt)), (tt => {
        throw dD = null, tt
      })), dD
    }

    function zQ() {
      return jD ??= bt.e(70).then((() => bt(55030))).catch((tt => {
        throw jD = null, new Et.e(tt)
      })), jD
    }
    class lQ {
      constructor() {
        this.host = null
      }
      open(tt) {
        return null !== this.host ? tt(this.host) : RQ().then((jt => (this.host ??= new jt.WasmPreviewHost(jt.pagePreviews()), tt(this.host))))
      }
      openMob(tt) {
        return this.open((jt => jt.openMob(tt)))
      }
      openPet(tt) {
        return this.open((jt => jt.openPet(tt)))
      }
      openMobLineup(tt) {
        return this.open((jt => jt.openMobLineup(tt)))
      }
      openCharacter(tt, jt) {
        return this.open((bt => bt.openCharacter(tt, jt)))
      }
    }

    function BQ() {
      tD || (tD = !0, aK.g.setHost(new lQ), (0, nd.p)(), qK.e.setFollower(eC), Object.assign(globalThis, {
        bloxdPreviews: aK.g
      }))
    }

    function YQ() {
      RQ().then((tt => {
        tt.pagePreviews().prefetch()
      }), (() => {}))
    }

    function NQ() {
      let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (AW) return;
      AW = !0, IQ = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), TQ = !IQ, console.info(`${SW} starting`), wW || (wW = !0, (0, Tt.S)(new ob(LQ, dC, iQ)), (0, pt.r)(new rb), (0, Tt.O)(new ib((() => performance.now() - XD))), (0, Tt.G)()), IQ && Qt.k.subscribe("appManagerUpdated|gameState", yQ), BQ(), (0, Vd.setCrashScreen)(rJ), (0, Fq.l)(), (0, bb.g)();
      let jt = null;
      try {
        jt = YW("c5y8t0135zb", (() => {
          var tt, jt;
          return null !== (tt = null === (jt = oD) || void 0 === jt ? void 0 : jt.ws) && void 0 !== tt ? tt : null
        }), tt, "jckntermls")
      } catch (qt) {
        console.error(`${SW} probes`, qt)
      }
      const dt = function() {
        const tt = (0, Bq.l)(),
          jt = (0, Bq.f)();
        let bt = !1;
        return dt => {
          tt && !bt && (bt = !0, (0, Vd.reportStaleBuildReload)(tt, jt, dt))
        }
      }();
      GC(), IQ || function() {
        const tt = function(tt) {
          var jt;
          const bt = new URLSearchParams(tt),
            dt = bt.get("game");
          return dt ? {
            game: dt,
            lobby: null !== (jt = bt.get("lobby")) && void 0 !== jt ? jt : null
          } : null
        }(window.location.search);
        if (tt) return (0, sj.m)(tt.game) && GC().request(), void SQ(tt.game, tt.lobby);
        const jt = new URLSearchParams(window.location.search).get("ws");
        if (!jt) return;
        pD.then((tt => {
          tt && async function(tt, jt) {
            try {
              await (0, Et.o)(tt), Va = aC(new WebSocket(jt)), null !== Va && KK.c.setGame(null), vQ()
            } catch (qt) {
              console.error(`${SW} ?ws=${jt} did not attach`, qt)
            }
          }(tt, jt)
        }))
      }(), async function(tt) {
        var jt, dt, Kt, Wt, Dt, Ct;
        if ("undefined" === typeof WebAssembly) return BC("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const Jt = (0, IK.Y)();
        let pt = await (0, IK.U)();
        if (NC(pt) && function() {
            const tt = Date.now();
            return !(0, Xj.v)((0, Xj.z)(), OC, tt, Xj.d) && (0, Xj.r)(OC, tt, Xj.d)
          }()) {
          const tt = SC(pt, Jt),
            jt = await async function(tt) {
              let {
                decline: jt,
                detail: bt,
                details: dt
              } = tt;
              console.warn(`${SW} ${bt}: waiting for a WebGL context`);
              const qt = performance.now(),
                Kt = await rK({
                  sleep: (tt, jt) => (0, Aj.b)(tt, jt).catch((() => {})),
                  repick: async () => {
                    const tt = await (0, IK.Z)();
                    return NC(tt) ? null : {
                      ap: tt
                    }
                  },
                  showScreen: tt => {
                    const bt = (0, Nj.k)("blockedAfterLoss" === jt ? "graphicsLost" : "noContext");
                    return Mj({
                      ...bt,
                      cancel: IQ ? bt.cancel : null
                    }, tt)
                  }
                }),
                Wt = String(Math.round(performance.now() - qt));
              if (null === Kt.picked) {
                const tt = Kt.gaveUp ? "waited" : "left";
                return (0, Vd.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Kt.tries,
                  detail: `${bt}; ${tt}`,
                  details: {
                    ...dt,
                    waitedMs: Wt
                  }
                }), Kt.gaveUp ? {
                  gaveUp: !0
                } : ((0, Vj.d)("/"), null)
              }
              const {
                ap: Dt
              } = Kt.picked;
              if (!(0, ub.n)(Dt)) {
                var Qt;
                const tt = null !== (Qt = null === Dt || void 0 === Dt ? void 0 : Dt.backend) && void 0 !== Qt ? Qt : "none";
                (0, Vd.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Kt.tries,
                  detail: bt,
                  details: {
                    ...dt,
                    backend: tt,
                    waitedMs: Wt
                  }
                }), null !== Dt && (0, IK.X)(Dt.backend)
              }
              return Kt.picked
            }(tt);
          if (null === jt) return null;
          if ("gaveUp" in jt) return (0, Vd.setCrashBackend)("unsupported"), BC("browser", tt.decline, tt.detail, {
            ...tt.details,
            afterWait: "true"
          }), null;
          pt = jt.ap
        }
        const It = await async function(tt, jt) {
          const bt = (0, ub.n)(tt) ? SC(tt, jt) : null;
          if (null === bt || void 0 === bt || !bt.retries) return tt;
          console.warn(`${SW} ${bt.detail}: picking again in ${YC} ms`), await new Promise((tt => {
            setTimeout(tt, YC)
          }));
          const dt = await (0, IK.Z)();
          if (!(0, ub.n)(dt)) {
            var qt;
            (0, Vd.reportNoBackendRetry)("reprobed", bt.decline, bt.detail, {
              ...bt.details,
              backend: null !== (qt = null === dt || void 0 === dt ? void 0 : dt.backend) && void 0 !== qt ? qt : "none"
            }), null !== dt && (0, IK.X)(dt.backend)
          }
          return dt
        }(pt, Jt);
        if ((0, Vd.setCrashBackend)((0, ub.n)(It) ? "unsupported" : null !== (jt = null === It || void 0 === It ? void 0 : It.backend) && void 0 !== jt ? jt : "none"), (0, ub.n)(It)) return function(tt) {
          let {
            decline: jt,
            detail: bt,
            details: dt,
            retries: qt
          } = tt;
          if (qt && (0, gj.s)()) return (0, Vd.reportNoBackendRetry)("reload", jt, bt, dt), void MC(`${bt}, again after ${YC} ms`);
          BC("browser", jt, bt, qt ? {
            ...dt,
            afterReload: String(gj.z)
          } : dt)
        }(SC(It, Jt)), null;
        if ((0, UK.p)("render")) try {
          const {
            startRenderDebug: tt
          } = await Promise.all([bt.e(91), bt.e(57)]).then((() => bt(5472)));
          tt(It)
        } catch (lj) {
          console.warn("The render debug topic didn't load", lj)
        }
        if ((0, UK.p)("renderlite")) try {
          const {
            startRenderLite: tt
          } = await Promise.all([bt.e(307), bt.e(58)]).then((() => bt(55038)));
          ya = tt(It)
        } catch (lj) {
          console.warn("The renderlite debug topic didn't load", lj)
        }
        if ((0, UK.p)("renderprobe")) try {
          const {
            startRenderProbe: tt
          } = await bt.e(59).then((() => bt(55041)));
          tt(It)
        } catch (lj) {
          console.warn("The renderprobe debug topic didn't load", lj)
        }
        if ("webgl" === (null === It || void 0 === It ? void 0 : It.backend) && IQ && "address" !== gj.u.reason) {
          const tt = Rq(It);
          null !== tt && (0, Ej.k)(tt)
        }
        const Tt = null !== (dt = null === It || void 0 === It ? void 0 : It.backend) && void 0 !== dt ? dt : null;
        Ua.adapter = null !== (Kt = null === It || void 0 === It ? void 0 : It.adapter) && void 0 !== Kt ? Kt : null, Ua.boundAtMs = null, Ua.indirectHangs = null, Ua.restoresSkipped = null;
        const nt = !(0, ub.T)();
        null === It || (0, ub.y)(It.reason) || console.info(`${SW} drawing with ${It.backend}: ${It.reason}`);
        const ot = (0, IK.I)();
        Mt("previews"), ID(!0), (0, Et.w)((tt => {
          try {
            null !== Tt && (Pa = tt.startSkyFeed, sC(), function(tt) {
              var jt, bt;
              xa = tt.rasterText, Ia = tt.setTextLocalPlayer, tt.setTextLocalPlayer(null !== (jt = null === (bt = pa) || void 0 === bt ? void 0 : bt.info.playerDbId) && void 0 !== jt ? jt : null), ha = tt.drainTextRerasters, Za = tt.loadTextIcons, tt.warmText((() => fa)), tt.textChanged(), fa && setTimeout(Za, 0)
            }(tt), ua = tt.startShellAnalytics, gC())
          } finally {
            rQ || (La = tt.followMenuPrefs({
              setSoundPrefs: KC,
              setEnvPrefs: WC,
              setUiPrefs: qC,
              setLookPrefs: DC
            }))
          }
        })), (0, Et.p)(aD).catch((tt => {
          console.warn(`${SW} the game code did not load: a join asks again`, tt)
        }));
        const rt = (0, IK.n)(It);
        let it, Rt;
        rt.catch((() => {})), "loading" === (0, Uj.D)() && (ct(), Mt("load"));
        try {
          it = function(tt) {
            const jt = null !== tt && void 0 !== tt ? tt : document.createElement("canvas");
            jt.id = "wasm-game-canvas", VQ.watch(jt, TJ), pQ.watch(jt, TJ),
              function(tt) {
                if (lJ.has(tt)) return;
                lJ.add(tt), tt.addEventListener("webglcontextlost", (() => {
                  var tt;
                  const jt = null !== Da && CJ(),
                    bt = null === (tt = window.bloxdRenderDebug) || void 0 === tt ? void 0 : tt.vaos;
                  setTimeout((() => {
                    var tt, dt, qt, Kt, Wt;
                    null === (tt = ya) || void 0 === tt || tt.glContextLost(jt, bt, null !== (dt = null !== (qt = !1 === (null === (Kt = qD) || void 0 === Kt ? void 0 : Kt.isStopped) ? qD.addDistanceInUse() : null) && void 0 !== qt ? qt : null === (Wt = zJ()) || void 0 === Wt ? void 0 : Wt.horizontal) && void 0 !== dt ? dt : null)
                  }), 0)
                }))
              }(jt), (0, YK.g)();
            const bt = (0, nb.e)(),
              dt = (0, nb.i)(bt);
            jt.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, BK.c)(jt, dt), (0, nb.b)(jt, bt), jt.width = dt.bufferWidth, jt.height = dt.bufferHeight;
            const qt = document.createElement("div");
            return qt.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", qt.append(jt), kQ(qt, TQ), nQ = qt, document.body.append(qt), jt
          }(null === Tt ? null : await (await RQ()).pagePreviews().beginSession())
        } catch (qt) {
          return st("fetch"), await eJ({
            site: mW,
            error: qt
          }, (() => {
            (0, Vd.showUnsupported)((0, Nj.s)("fetch"), XK.d.fetch, `the previews did not load: ${String(qt)}`)
          })), null
        }
        ct(), Mt("loading" === (0, Uj.D)() ? "load" : "build");
        try {
          Rt = await rt
        } catch (qt) {
          return st("fetch"), await eJ({
            site: mW,
            error: qt
          }, (() => {
            (0, Vd.showUnsupported)((0, Nj.s)("fetch"), XK.d.fetch, `the ${null!==Tt&&void 0!==Tt?Tt:"client"} build did not load: ${String(qt)}`)
          })), null
        }
        const zt = (0, IK.i)(),
          Bt = !zt && !0 !== Vb.j.getItem(MW),
          Yt = !zt && "loading" === (0, Uj.D)();
        Mt("load"), await (0, TK.b)(Rt, {
          reloadFailedDownload: Bt
        }), Yt && !(0, Uj.S)() && await (0, TK.b)(Rt, {
          reloadFailedDownload: Bt
        });
        let Nt = !1,
          vt = !1;
        const Ot = (0, Uj.s)();
        if (!(0, Uj.S)() && ("compile" === Ot || "instantiate" === Ot) && (0, Uj.O)()) {
          const tt = (0, Uj.l)();
          console.warn(`${SW} the wasm client did not ${Ot} here (${tt}): loading it again`);
          const jt = await async function(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nK,
              bt = !1,
              dt = 0;
            for (const qt of jt) {
              if (!tt.retryable()) break;
              if (tt.outOfMemory() && (bt = !0, "spent" === tt.stepDownMemory())) return {
                recovered: !1,
                tries: dt,
                outOfMemory: bt,
                spent: !0
              };
              if (await tt.sleep(qt), dt++, await tt.retry()) return {
                recovered: !0,
                tries: dt,
                outOfMemory: bt,
                spent: !1
              }
            }
            return bt ||= tt.outOfMemory(), {
              recovered: !1,
              tries: dt,
              outOfMemory: bt,
              spent: !1
            }
          }({
            sleep: tt => (0, Aj.b)(tt),
            outOfMemory: () => (0, Hb.e)((0, Uj.p)()),
            retryable: Uj.O,
            stepDownMemory: () => "instantiate" !== (0, Uj.s)() || !HC() || (0, Dd.r)() ? "none" : "halve" === (0, Dd.q)() ? "halved" : "spent",
            retry: TK.e
          });
          Nt = jt.outOfMemory, vt = jt.spent;
          const {
            tries: bt,
            recovered: dt
          } = jt, qt = dt ? tt : (0, Uj.l)();
          (0, Vd.reportLoadRecovery)({
            step: "load",
            stage: Ot,
            oom: Nt,
            outcome: dt ? "recovered" : "gaveUp",
            tries: bt,
            detail: qt
          })
        }
        lt ??= performance.now();
        const St = QD;
        if (!(0, Uj.S)()) {
          (0, Uj.P)() && "compile" !== Ot && "instantiate" !== Ot && Vb.j.setItem(MW, !0);
          const tt = (0, Uj.s)();
          if (st("instantiate" === tt || null === tt ? `instantiate_${Ht((0,Uj.p)())}` : tt), "call" === tt) oJ({
            site: Xb.x,
            error: (0, Uj.p)(),
            header: null
          }, St);
          else {
            const jt = null !== tt && void 0 !== tt ? tt : "instantiate",
              bt = () => {
                (0, Vd.showUnsupported)((0, Nj.s)(jt), XK.d[jt], (0, Uj.l)())
              },
              dt = "compile" === Ot || "instantiate" === Ot ? Ot : tt;
            if ("compile" === dt || "instantiate" === dt) {
              const tt = Nt || (0, Hb.e)((0, Uj.p)());
              if (IQ && (tt && HC() ? !vt && "spent" !== (0, Dd.q)(Date.now(), !0) : (0, gj.s)())) {
                const jt = (0, Uj.l)();
                return (0, Vd.reportLoadReload)((0, Nj.s)(dt), XK.d[dt], jt), MC(`the wasm client ${tt?"ran out of memory to":"did not"} ${dt} here (${jt})`), null
              }(0, Vd.showUnsupported)(tt ? "memory" : (0, Nj.s)(dt), XK.d[dt], (0, Uj.l)())
            } else if ("fetch" === jt) {
              const tt = [Rt.url().href, Pj.i.url().href];
              await eJ({
                site: mW,
                error: (0, Uj.l)(),
                urls: tt
              }, (() => {
                bt()
              }))
            } else bt()
          }
          return null
        }(0, xj.Q)(Rt.url()) && (0, Vd.reportUnstreamedCoreLoad)();
        const mt = (0, Uj.H)();
        let et, Ut = St;
        Mt("core");
        try {
          Ut = {
            ...St,
            wasm: mt.uJ()
          };
          const {
            Fn: tt
          } = Rt.bindings, jt = tt.Gqt();
          if (jt !== Ob.G) return st("core_other"), oJ({
            site: Xb.b,
            error: `core ABI ${jt}, page ABI ${Ob.G}`,
            header: null
          }, Ut), null;
          const [bt, dt] = (0, Ob.ze)();
          et = new tt(bt, dt)
        } catch (qt) {
          return st(`core_${Ht(qt)}`), oJ({
            site: Xb.b,
            error: qt,
            header: null
          }, Ut), null
        }
        st("ok"), QD = Ut, CD = Rt.bindings;
        const Gt = new Xb.f(et, Uj.x, {
          onCrash: tt => {
            var jt;
            null === (jt = ya) || void 0 === jt || jt.crashed(tt),
              function(tt, jt, bt, dt) {
                if ("webgpu" !== jt || (0, IK.e)()) return !1;
                const qt = function(tt) {
                  if (tt.site === Xb.d && (0, ub.o)(tt.error)) return "frames_refused";
                  return tt.site === HW && (0, ub.p)(tt.error) ? "start_failed" : null
                }(tt);
                if (null === qt) return !1;
                if (null !== (0, ub.P)(qt, dt, (0, gb.b)(tt.error))) return (0, Vd.countRenderLost)(qt, tt.error, Ua), !1;
                return Kb.I.reloaded(null, !1), (0, Vd.reportRenderReload)("webgpu", "start_failed" === qt ? 0 : 1, bt, {
                  cause: qt,
                  error: tt.error,
                  context: Ua,
                  session: BJ(null)
                }), fC(), !0
              }(tt, Tt, Ut, nt) || oJ(tt, Ut)
          },
          onNetEvent: yC,
          onReconnectGrace: RC,
          onJoinPreloadEnded: iC,
          onCoreErrors: (tt, jt) => {
            var bt, dt;
            tt.some((tt => {
              let {
                code: jt
              } = tt;
              return jt === Ob.R.RenderDeviceLost
            })) && ((0, IK.E)(), (0, Wb.f)(), QQ.deviceLost(), "webgpu" === Tt && ((0, gb.c)(Ga), Kb.I.lost())), null === (bt = ya) || void 0 === bt || bt.coreErrors(tt);
            const qt = () => {
              (0, Vd.reportCoreErrors)(tt, jt, Ut, ((tt, jt) => {
                var bt;
                return tt === Ob.R.EnvUnknownSky ? (0, Vd.unknownSkyWords)(Fj.e.get("skyBox")) : tt === Ob.R.RenderDeviceLost ? (0, Vd.deviceLossWords)(jt, Ua.boundAtMs) : null === (bt = Ga) || void 0 === bt ? void 0 : bt.xqt(tt, jt)
              }))
            };
            tt.some((tt => {
              let {
                code: jt
              } = tt;
              return jt === Ob.R.EnvUnknownSky
            })) ? queueMicrotask(qt) : qt(), null === (dt = xD) || void 0 === dt || dt.coreErrors(tt)
          },
          onRenderReload: (tt, jt, bt) => {
            ! function(tt, jt, bt, dt, qt, Kt) {
              var Wt;
              if ((0, IK.e)()) return;
              const Dt = jt === Ob.fd.WEBGPU,
                Qt = dt === Ob.fd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                Ct = dt === Ob.fd.RESTORE_LOST,
                Jt = Dt && (0, Kb.s)(Ua.adapter, bt, "lost" === Qt, Ct),
                pt = (0, gb.h)(Ga);
              null === (Wt = ya) || void 0 === Wt || Wt.reload(Dt, bt, Qt, null === pt || void 0 === pt ? void 0 : pt.message);
              const It = Dt ? (0, ub.P)(Qt, qt, pt) : null;
              if (null !== It) {
                (0, Vd.countRenderLost)(Qt, pt, Ua);
                const jt = void 0 === pt ? "" : ` (${pt.message})`;
                return void tt.crash(Vd.RENDER_RELOAD_SITE, new Error(`${(0,Vd.renderReloadMessage)("webgpu",Qt,bt)} and ${It}${jt}`))
              }
              const Tt = Dt ? "webgpu" : "webgl1" === Kt ? "webgl1" : "webgl";
              "lost" === Qt && (0, IK.E)();
              if (!Dt) {
                if (VQ.gaveUp(), !(0, gj.s)()) {
                  (0, Vd.countRenderLost)(Qt, pt, Ua);
                  const jt = void 0 === pt ? "" : ` (${pt.message})`;
                  return void tt.crash(Vd.RENDER_RELOAD_SITE, new Vd.GraphicsLostError(`${(0,Vd.renderReloadMessage)(Tt,Qt,bt)} and ${gj.f}${jt}`))
                }
                console.warn(`${SW} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, Vd.reportRenderReload)(Tt, bt, QD, {
                from: "game",
                cause: Qt,
                restoreLost: Ct,
                adapterRemembered: Jt,
                error: pt,
                context: Ua,
                session: BJ(tt.sunShadowsHeld())
              }), (0, IK.t)();
              const nt = (0, Vt.d)();
              let ot = !1;
              const rt = () => {
                ot || (ot = !0, Dt && "lost" !== Qt ? fC() : pQ.reload(fC, Dt))
              };
              let it = null;
              const Rt = (0, Vt.m)((() => {
                null !== it && clearTimeout(it), nt ? setTimeout(rt, kC) : rt()
              }));
              !ot && nt && (it = setTimeout((() => {
                Rt(), rt()
              }), LC))
            }(Gt, tt, jt, bt, nt, Tt)
          },
          onEnvEvent: tt => {
            var jt;
            tt.kind === Ob.cb.SkyImages ? null === (jt = sD) || void 0 === jt || jt.onEvent(tt.payload) : tt.kind === Ob.cb.EnvLighting && (mD = 1 === tt.payload[0])
          },
          onImages: tt => {
            var jt;
            null === (jt = eD) || void 0 === jt || jt.onEvent(tt)
          },
          onModelRequest: tt => {
            var jt;
            null === (jt = MD) || void 0 === jt || jt.request(tt)
          },
          onModelTaken: (tt, jt) => {
            var bt;
            null === (bt = MD) || void 0 === bt || bt.taken(tt, jt)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(tt, jt) {
                const bt = DD;
                if (null === bt || tt.isStopped) return;
                bt.restore((tt => {
                  (0, Vd.reportTerrainTextureFailure)(tt, jt)
                })).then((jt => {
                  !1 !== jt || tt.isStopped ? !0 === jt && console.info(`${SW} terrain textures handed over again after the renderer lost them`) : console.warn(`${SW} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Gt, Ut)
            }))
          },
          onKeepAlive: tt => {
            const jt = null === Da ? void 0 : aa.get(Da);
            void 0 !== jt && eq(jt, tt)
          },
          onSends: () => {
            ! function(tt) {
              const jt = performance.now();
              if (tt.forEachNetOut(pJ), QJ(tt), (0, Xb.L)(tt, {
                  worldgen: iD,
                  mesh: zD
                }), null !== Fa) try {
                Fa.sendsWent(tt, jt, performance.now())
              } catch (qt) {
                FC(qt)
              }
            }(Gt)
          }
        });
        if (qD = Gt, null === (Wt = Tb.e.wasmNetReady) || void 0 === Wt || Wt.call(Tb.e, (() => Gt.isStopped ? 0 : Gt.netKeptFrames)), null !== tt) {
          Gt.setAntiCheatProbes(RW(Uj.x, tt.checks)), tt.watchHeld(lW.CoreFrame, (() => Gt.frame)), tt.watchHeld(lW.GlueFrame, (() => et.frame));
          const jt = function(tt, jt) {
            const bt = new zW(jt);
            let dt = !1;
            bt.BJ(tt.BJ());
            const qt = (0, sq.$)((() => {
              bt.BJ(tt.BJ())
            }), BW);
            let Kt = 6 * (0, sq.P)() | 0;
            const Wt = () => {
              ++Kt < 6 || (Kt = 0, tt.checks.stackCheck() && (dt = !0))
            };
            (0, tW.k)(Wt);
            const Dt = () => {
              const jt = tt.checkPadCall();
              0 !== jt && bt.setFlags(jt)
            };
            return (0, AK.j)(Dt), {
              onSend: Wt,
              beforeFrame: () => {
                dt && bt.originStackHit() && (dt = !1)
              },
              onEvent: jt => {
                const dt = tt.checkEvent(jt);
                bt.value(Ob.i.ProbeUsedProp, tt.usedProp()), 0 !== dt && bt.setFlags(dt)
              },
              stop: () => {
                (0, sq.cb)(qt), (0, tW.h)(Wt), (0, AK.g)(Dt)
              }
            }
          }(tt, ((tt, jt, bt) => {
            let dt = !1;
            return OJ(Gt, (() => {
              dt = Gt.rings.input.writeRecord(Ob.Db.AntiCheat, tt, jt, bt, 0)
            })), dt
          }));
          Gt.isStopped ? jt.stop() : OD = jt
        }
        kW = (tt, jt, bt) => Gt.rings.cmd.writeCmd(tt, jt, bt), fW = tt => Gt.rings.cmd.growForCmd(tt), ta = !1, sC(), (0, Et.x)(Gt, {
          core: et,
          memory: Uj.x,
          staleOr: (tt, jt, bt, dt) => eJ({
            site: tt,
            error: jt
          }, bt, dt),
          reportReplayFault: (tt, jt) => {
            (0, Vd.reportReplayFault)(tt, jt, QD)
          },
          reportCameraFault: tt => {
            (0, Vd.reportCameraDirectorFault)(tt, QD)
          },
          audio: aD,
          options: Fj.e,
          onNetEvent: yC,
          sessionInfo: tt => {
            var jt;
            return (null === (jt = pa) || void 0 === jt ? void 0 : jt.conn) === tt ? pa.info : null
          },
          onEventOverflow: EQ,
          replayShaderPack: tt => {
            var jt;
            null === (jt = xD) || void 0 === jt || jt.replay(tt)
          },
          hasPackModel: tt => {
            var jt, bt;
            return null !== (null !== (jt = null === (bt = mC()) || void 0 === bt ? void 0 : bt.modelUrl(tt)) && void 0 !== jt ? jt : null)
          },
          beforeWrite: () => (!kD && Gt.rings.net.cursor > 0 && tJ(Gt, !1, "all"), !Gt.isStopped),
          beforeOp: () => (!kD && Gt.netWrittenSinceFrame > 0 && tJ(Gt, !1, "budget"), !Gt.isStopped)
        }), (0, Xt.D)({
          lockPointer: () => {
            if (!Zd(it)) return !1;
            try {
              Promise.resolve(it.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Yj.b)()
          },
          leaveGame: () => {
            XQ()
          },
          canvas: () => it
        }), SD = (0, Xt.s)((() => {
          var tt;
          const jt = (0, Et.k)();
          null === (tt = (0, Et.u)()) || void 0 === tt || tt.followCursorAim(!0 === (null === jt || void 0 === jt ? void 0 : jt.isSessionLive) ? jt : null)
        })), qa && Gt.setUiPrefs(qa);
        Ka && Gt.setEnvPrefs(Ka);
        Wa && Gt.setLookPrefs(Wa);
        const xt = zK ? lK(zK.preventMovement) : null;
        xt && bC(xt);
        const ht = (0, Dd.n)(),
          Zt = (0, Dd.g)(Gt, ht);
        ND = ht.basis, (0, Yd.g)((0, od.c)(null === Zt ? null : (0, Wd.p)(Zt), (0, od.h)())), YD = Zt;
        const Pt = (0, hj.d)();
        let ut = 1 / 0,
          gt = !0,
          Ft = ht.shedFootprintBytes;
        const yt = new Eq.d(Pt, (() => et.Jo()), (tt => {
          Gt.crash(Xb.n, tt)
        }));
        lD = yt, BD = yt, null !== Zt && yt.setCeiling(Math.min((0, Eq.s)(Zt), ut, (0, Dd.o)()));
        if (gt) {
          yt.setShed((tt => {
            const jt = Gt.shedMemory("joinReserve" !== tt && "gcPressure" !== tt);
            return null !== jt && (null === YD || jt < YD) && (YD = jt, (0, Yd.g)((0, od.c)((0, Wd.p)(jt), (0, od.h)()))), jt
          }), ((tt, jt, bt) => {
            1 === jt ? (0, Vd.reportMemoryShed)(tt, bt, QD) : console.warn(`${SW} wasm memory: shed again (${tt}): shed ${jt}`, bt.wasmMemoryShed)
          }), (() => Gt.addDistanceInUse()));
          const tt = (0, ub.I)(mt);
          yt.setFootprint(new eK(Ft, {
            storedChunks: () => et.hqt(),
            gpuBytes: () => {
              var jt;
              return null !== (jt = null === tt || void 0 === tt ? void 0 : tt.Zqt()) && void 0 !== jt ? jt : 0
            },
            jsHeapBytes: mK
          })), (0, Bd.k)("wasm", yt, (() => {
            aD.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          lD === yt && (yt.refreshStats(), vJ(yt))
        })), document.addEventListener("visibilitychange", KJ), window.addEventListener("pagehide", WJ), window.addEventListener("pagehide", wC), window.addEventListener("pagehide", AC), !1;
        const [Lt, kt] = (0, Td.f)();
        ka = (0, od.l)((tt => {
          const jt = (0, od.p)(tt, (0, od.h)());
          return Gt.setChunkAddDistance(jt.horizontal, jt.vertical)
        }), {
          horizontal: Lt,
          vertical: kt
        }), Gt.setAmbientOcclusion(!0 !== Vb.f.getItem("disableAmbientOcclusion")), Gt.setPoseLod(!0 !== Vb.f.getItem(ej.S)), Gt.setDebugLog(Ob.V.Look, !0), Gt.setDebugLog(Ob.V.CameraSet, !0), (0, xK.startLookDebug)("wasm", {
          look: () => Gt.takeDebugLog(Ob.V.Look),
          cameraSets: () => Gt.takeDebugLog(Ob.V.CameraSet)
        }), (0, UK.p)("remesh") && (Gt.setDebugLog(Ob.V.Remesh, !0), ft = () => Gt.takeDebugLog(Ob.V.Remesh), gK = new uK((0, hK.s)(), ft));
        var ft;
        const wt = function(tt, jt, bt, dt) {
          const qt = new Kq,
            Kt = tt => Vb.f.getItem(tt);
          qt.sync(Kt, jt), (0, ab.U)();
          const Wt = (0, Qt.o)("customBindingsChanged", (() => {
            qt.sync(Kt, jt)
          }));
          (0, Sd.m)(jt);
          const Dt = new Set,
            Ct = (0, Xt.s)((() => {
              var tt;
              Dt.size > 0 && Qq() && !0 === (null === (tt = (0, Et.k)()) || void 0 === tt ? void 0 : tt.localPlayerAlive()) && Qt.k.kC("usedKeyboard")
            })),
            Jt = kd.b.heldSizer((() => (0, nb.l)(tt))),
            Vt = yd(tt, jt, {
              prevents: tt => qt.prevents(tt),
              keyPressed: tt => {
                qt.moves(tt) && (Dt.add(tt), Qq() && Qt.k.kC("usedKeyboard"))
              },
              keyReleased: tt => {
                Dt.delete(tt)
              },
              keysReleased: () => {
                Dt.clear()
              },
              resized: () => {
                Dq.h.measure(tt.getBoundingClientRect()), (0, fd.i)()
              },
              sizeCanvas: Jt,
              watchRenderScale: jt => {
                const bt = (0, nb.n)(tt, jt),
                  dt = kd.b.onRelease(jt),
                  qt = Ld.e.onRelease(jt);
                return () => {
                  bt(), dt(), qt()
                }
              },
              coverHeld: () => Ld.e.isHeld(),
              touchStarting: () => {
                Dq.h.measure(tt.getBoundingClientRect())
              },
              viewShown: bt,
              touchUiShown: () => pj.e.get("isTouchScreen"),
              ctrlCombosAreGames: Qq,
              inspect: (tt, jt, bt) => {
                qt.checks(jt, bt) && dt(tt)
              },
              canLock: () => Zd(tt)
            }),
            pt = (0, wb.c)(jt);
          return () => {
            Wt(), Ct(), (0, Sd.m)(null), pt(), Vt()
          }
        }(it, ((tt, jt, bt, dt, qt) => {
          OJ(Gt, (() => {
            Gt.rings.input.writeRecord(tt, jt, bt, dt, qt)
          })), !fD && (0, Iq.d)(tt, qt) && (0, Iq.c)((() => {
            qD !== Gt || rQ || Gt.isStopped || !JJ() || tJ(Gt, !1, "budget", !1)
          }))
        }), (() => TQ), (tt => {
          var jt;
          null === (jt = OD) || void 0 === jt || jt.onEvent(tt)
        }));
        if (Gt.isStopped) return wt(), null;
        rD = wt;
        const At = () => !Gt.isStopped && !oQ;
        if (Gt.isStopped) return null;
        (0, Uj.X)((() => {
          "call" === (0, Uj.s)() && Gt.crash(Xb.x, (0, Uj.p)())
        }));
        const tj = (0, Xb.N)(Gt.rings.worker, (() => {
          tJ(Gt, !1, document.hidden ? "all" : "budget")
        }));
        iD = function(tt, jt, bt) {
          return SJ().then((tt => {
            let {
              prefetchWorldgenWorker: jt
            } = tt;
            jt()
          }), (() => {})), new kK({
            module: (0, Uj.z)(),
            decodeSettings: tt => {
              const jt = (0, Et.u)();
              if (null === jt) throw new Error("no game code to decode the world-gen seed with");
              return jt.decodeMapSettings(tt)
            },
            loadWorker: MJ,
            onMapWithoutWorldgen: () => {
              HJ((tt => {
                let {
                  stopWorldgenWorkerPrefetch: jt
                } = tt;
                jt()
              }))
            },
            onLoadFailed: tt => {
              (0, Vd.reportWorldgenLoadFailure)(tt, QD)
            },
            onWorkerLost: (tt, jt) => {
              !async function(tt, jt, bt) {
                const dt = tt === FK || tt.startsWith(yK);
                if (!dt || jt) return void bt.KJ(dt);
                const qt = () => {
                  bt.KJ(!0)
                };
                let Kt;
                try {
                  Kt = await bt.scriptUrl()
                } catch {
                  return void qt()
                }
                await bt.staleOr({
                  site: Xb.F,
                  error: new Error(`a world-gen worker's load failed (${tt}): ${Kt}`),
                  urls: [Kt]
                }, qt)
              }(tt, jt, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: tt
                  } = await SJ();
                  return tt()
                },
                staleOr: (tt, jt) => eJ(tt, jt, {
                  stillWanted: bt
                }),
                KJ: jt => {
                  (0, Vd.reportWorldgenWorkerLost)(tt, jt, QD, {
                    build: (0, Bq.f)(),
                    ageMs: (0, rd.x)()
                  })
                }
              })
            },
            onStartTimeout: tt => {
              (0, Vd.reportWorkerStartTimeout)(Xb.F, tt, QD)
            },
            onGaveUp: tt => {
              (0, Vd.reportWorldgenGaveUp)(tt, QD)
            },
            onMemoryStats: tt => {
              var jt;
              null === (jt = lD) || void 0 === jt || jt.noteWorldgen(tt)
            },
            onMemoryGone: () => {
              var tt;
              null === (tt = lD) || void 0 === tt || tt.worldgenGone()
            },
            write: (bt, dt, qt, Kt, Wt) => {
              OJ(tt, (() => {
                tt.rings.worker.writeWorkerRecord(bt, dt, qt, 0, Kt, Wt) || tt.crash(Xb.F, `a world-gen record of kind ${dt} did not fit the worker-in ring`)
              })), jt()
            }
          })
        }(Gt, tj, At), zD = function(tt, jt) {
          return new gq({
            module: (0, Uj.z)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: tt
              }, jt] = await Promise.all([bt.e(49).then((() => bt(55076))), Promise.resolve().then((() => bt(75))).then((tt => {
                let {
                  isMobile: jt
                } = tt;
                return jt()
              }), (() => !1))]);
              return {
                create: tt,
                count: (0, jb.f)(jt),
                maxKeptLightStates: jt || (0, tb.o)() ? 1 : void 0
              }
            },
            write: (bt, dt, qt, Kt, Wt, Dt) => {
              (0, fd.h)(), OJ(tt, (() => {
                tt.rings.worker.writeWorkerRecord(bt, dt, qt, Kt, Wt, Dt) || tt.crash(Xb.p, `a meshing record of kind ${dt} did not fit the worker-in ring`)
              })), jt()
            },
            onWorkerLost: tt => {
              (0, Vd.reportWorkerLost)(Xb.p, tt, QD)
            },
            onLightFault: (tt, jt) => {
              (0, Vd.reportLightFault)(tt, jt, QD)
            },
            onStartTimeout: tt => {
              (0, Vd.reportWorkerStartTimeout)(Xb.p, tt, QD)
            },
            onMemoryStats: (tt, jt) => {
              var bt;
              null === (bt = lD) || void 0 === bt || bt.noteMeshWorker(tt, jt)
            },
            onMemoryGone: tt => {
              var jt;
              null === (jt = lD) || void 0 === jt || jt.meshWorkerGone(tt)
            },
            fail: (jt, bt) => {
              const dt = () => {
                tt.crash(Xb.p, void 0 === bt ? jt : new Error(jt, {
                  cause: bt
                }))
              };
              void 0 !== bt ? eJ({
                site: Xb.p,
                error: bt
              }, dt) : dt()
            }
          })
        }(Gt, tj), yQ();
        const jj = (0, WK.n)(fj.clientSideServerUrls.staticUrl, {
            onTableFailed: tt => {
              eJ({
                site: Vd.MODEL_FEED_SITE,
                error: tt
              }, (() => {}), {
                stillWanted: At
              })
            },
            packUrl: tt => {
              var jt, bt;
              return null !== (jt = null === (bt = mC()) || void 0 === bt ? void 0 : bt.modelUrl(tt)) && void 0 !== jt ? jt : null
            }
          }),
          bj = function(tt, jt, bt) {
            const dt = bt => {
              var dt, qt;
              return null !== (dt = null === (qt = jt()) || void 0 === qt ? void 0 : qt.drawnUrl(bt)) && void 0 !== dt ? dt : tt.url(bt)
            };
            return (0, qK.l)((0, yq.i)(dt), bt)
          }(jj, (() => MD), mC),
          dj = new yq.d(bj, (tt => {
            console.warn(`${SW} image ${tt.key.kind}:${tt.key.index}:${tt.key.word} failed`, tt.error)
          }));
        eD = dj, UD = new jK(Gt, bj, ((tt, jt) => {
          void 0 === jt ? console.warn(`${SW} ${tt}`) : UC(tt, jt)
        }));
        const qj = new dK.g(jj, function(tt, jt) {
          let dt = !1,
            qt = null,
            Kt = null;
          const Wt = {
              onUnavailable: (bt, dt) => {
                Kt ??= eJ({
                  site: Vd.MODEL_POOL_SITE,
                  error: bt,
                  urls: dt
                }, (() => {
                  (0, Vd.reportModelPoolFailure)(bt, tt)
                }), {
                  stillWanted: jt
                })
              },
              onWorkerLost: jt => {
                (0, Vd.reportWorkerLost)(Vd.MODEL_POOL_SITE, jt, tt)
              },
              onModuleRetry: (jt, bt) => {
                (0, Vd.reportModelsModuleRetry)(jt, bt, tt)
              }
            },
            Dt = bt.e(51).then((() => bt(55081))).then((tt => {
              let {
                pageModelPool: jt
              } = tt;
              if (dt) return null;
              const bt = jt(Wt);
              return qt = bt.unlisten, HD = bt.pool, yQ(), bt.pool
            }), (tt => (dt || Wt.onUnavailable(tt, void 0), null)));
          return cD = () => {
            var tt;
            dt = !0, null === (tt = qt) || void 0 === tt || tt(), HD = null
          }, (tt, jt) => Dt.then((bt => {
            var dt;
            return null !== (dt = null === bt || void 0 === bt ? void 0 : bt.build(tt, jt)) && void 0 !== dt ? dt : (0, DK.q)(tt, "the model workers did not load")
          })).then((tt => null !== Kt && (0, DK.j)(tt) ? Kt.then((() => tt)) : tt))
        }(Ut, At), (tt => {
          tt.startup ? (nJ(), eJ({
            site: Vd.MODEL_FEED_SITE,
            error: tt.error,
            urls: "" === tt.url ? void 0 : [tt.url]
          }, (() => {
            (0, Vd.reportModelFailure)(tt, Ut)
          }))) : (0, Vd.reportModelFailure)(tt, Ut)
        }), {
          onWritten: (tt, jt) => {
            dj.glbWritten(tt, jt)
          },
          onTaken: (tt, jt) => {
            dj.glbTaken(tt, jt)
          },
          onPackFileFailed: (tt, jt) => {
            console.warn(`${SW} the texture pack's model file ${tt} failed: the shipped one loads`, jt)
          }
        });
        MD = qj;
        const Kj = new wq.e(Gt);
        DD = Kj, Kj.swap((tt => {
          const jt = () => {
            (0, Vd.reportTerrainTextureFailure)(tt, Ut)
          };
          if (fa) return void jt();
          const bt = () => !fa,
            dt = null === tt.url ? void 0 : [tt.url];
          eJ({
            site: Xb.E,
            error: tt.error,
            urls: dt
          }, jt, {
            stillWanted: bt
          })
        })).then((tt => {
          null !== tt && (tt || Gt.isStopped || console.warn(`${SW} the core refused the terrain textures: terrain draws untextured`), uD(Gt))
        }));
        const Wj = new Nb(Gt, ((tt, jt) => {
          console.warn(`${SW} ${tt}`, ...void 0 === jt ? [] : [jt])
        }));
        Wj.feed(), null !== Tt && function(tt, jt, dt, qt, Kt, Wt) {
          let Dt = null,
            Ct = null,
            Jt = !1;
          const Vt = {
            textures: null,
            stop: () => {
              var tt, jt;
              Jt = !0, null === (tt = Ct) || void 0 === tt || tt(), null === (jt = Dt) || void 0 === jt || jt(), KK.c.setSettled(null), null !== CD && OQ.clear(CD)
            }
          };
          WD = Vt, Ct = GC().follow((Ct => {
            null !== Ct && Promise.all([bt.e(232), bt.e(54)]).then((() => bt(55049))).then((bt => {
              let {
                PackTextures: pt
              } = bt;
              if (Jt || tt.isStopped) return;
              const It = new pt({
                feed: Ct,
                terrain: jt,
                backend: dt,
                stopped: () => tt.isStopped,
                landed: () => {
                  uD(tt)
                },
                packSwapped: () => {
                  (0, qK.h)(qt), Wt.feed((() => async function(tt) {
                    const jt = null === tt ? null : await tt.averageColours;
                    return null === jt ? vb() : Yb(jt)
                  }(It.assets))), (0, bK.h)(It.files()), Kt.refresh().then((tt => {
                    null !== tt && console.info(`${SW} texture pack models: ${tt.resent} of ${tt.delivered} files written again, ${tt.refetched} refetched`)
                  }))
                },
                settled: (tt, jt, bt) => {
                  var dt;
                  (KK.c.setSettled({
                    state: tt,
                    files: jt
                  }), function(tt, jt, bt) {
                    const dt = null === tt.gameSource && (0, pd.d)(tt.pack);
                    if (null === jt) return;
                    const qt = (0, Jd.j)(jt.error),
                      Kt = dt ? "settings" : jt.source;
                    Qt.k.kC(Jd.e, {
                      failure: qt,
                      source: Kt,
                      pack: Id(tt)
                    }), (0, Vd.reportTexturePackKeptOut)(Kt, qt, jt.error, bt)
                  }(tt, bt, QD), null === bt) && function(tt) {
                    const jt = CD;
                    null !== jt && OQ.apply(jt, tt).then((jt => {
                      jt && tt && console.info(`${SW} the texture pack's animations are in (${Object.keys(tt).length} files)`)
                    }))
                  }(null === (dt = tt.pack) || void 0 === dt ? void 0 : dt.animations)
                },
                settling: () => {
                  KK.c.setSettled(null)
                },
                warn: UC,
                maxTextureSize: () => Promise.resolve((0, ub.X)(document.createElement("canvas")))
              });
              Vt.textures = It, Dt = It.start()
            }), (tt => {
              console.warn(`${SW} the texture pack's terrain didn't load: the built atlas stays`, tt)
            }))
          }))
        }(Gt, Kj, Tt, dj, qj, Wj);
        const Dj = () => {
            Gt.setTextureLayers("")
          },
          aj = tt => {
            (kj ??= bt.e(66).then((() => bt(55088))).then((tt => {
              let {
                TEXTURE_NAMES: jt
              } = tt;
              return jt
            }), (tt => {
              throw kj = null, tt
            })), kj).then((tt => {
              Gt.setTextureLayers(tt) || Gt.isStopped || (console.warn(`${SW} the core refused the texture names: textured Boxes draw textureNotFound`), Dj())
            }), (jt => {
              if (Gt.isStopped) return;
              const [bt, ...dt] = tt;
              void 0 === bt ? eJ({
                site: Vd.TEXTURE_NAMES_SITE,
                error: jt
              }, (() => {
                console.warn(`${SW} the texture names didn't load, so textured Boxes draw textureNotFound`, jt), Dj()
              }), {
                stillWanted: At
              }) : setTimeout((() => {
                aj(dt)
              }), bt)
            }))
          };
        if (aj(yW), null !== Tt && !await async function(tt, jt, bt, dt, Kt, Wt) {
            var Dt;
            const Qt = (0, ub.I)(bt);
            if (null === Qt) return tt.crash(HW, new Error(`this ${dt} build has no openRenderer`)), !1;
            let Ct;
            Ga = Qt;
            try {
              var Jt, Vt, pt, It;
              const qt = null !== (Jt = null === (Vt = bD) || void 0 === Vt ? void 0 : Vt.pagePreviews()) && void 0 !== Jt ? Jt : null,
                Dt = null !== (pt = null === (It = bD) || void 0 === It ? void 0 : It.previewModule(bt)) && void 0 !== pt ? pt : null;
              if (null === qt || null === Dt) {
                null === qt || void 0 === qt || qt.endSession(!1), Ct = (0, nb.e)().sampleCount, await (0, ub.j)(jt, Qt, Wt, cC, Ct, await Kt);
                const tt = (0, ub.m)(bt);
                null === tt && console.warn(`${SW} this ${dt} build has no image registry: sky and model images won't show`), (0, fq.h)(tt)
              } else {
                (0, IK.e)() && await (0, Vj.j)();
                const bt = (0, IK.O)();
                if (null !== bt) {
                  const jt = (0, gb.h)(Qt),
                    dt = `${bt.why}${void 0===jt?"":` (${jt.message})`}`;
                  return tt.crash(Vd.RENDER_RELOAD_SITE, bt.webgpu ? new Error(dt) : new Vd.GraphicsLostError(dt)), !1
                }
                Ct = await qt.bindSession(Dt, jt, (async tt => (0, ub.r)(Qt, HW, Wt, tt, cC, await Kt)))
              }
            } catch (qt) {
              return tt.crash(HW, qt), !1
            }(function(tt, jt) {
              const bt = tt,
                {
                  requestCapture: dt,
                  takeCapture: qt
                } = bt;
              if ("function" !== typeof dt || "function" !== typeof qt) return;
              const Kt = {
                request() {
                  dt.call(bt, jt)
                },
                take() {
                  var tt;
                  return null !== (tt = qt.call(bt)) && void 0 !== tt ? tt : null
                }
              };
              window[NK] = Kt
            })(jt, Ct), Xa = Ct, ea = !0;
            const Tt = performance.now();
            return Ua.boundAtMs = null !== (Dt = (0, IK.Q)()) && void 0 !== Dt ? Dt : Tt, Ua.indirectHangs = (0, IK.F)(), Ua.restoresSkipped = (0, IK.S)(), console.info(`${SW} ${dt} renderer bound at ${Math.round(Tt)} ms`), !tt.isStopped
          }(Gt, et, mt, Tt, ot, it)) return null;
        if (null !== Tt) {
          var Qj, Cj, Ij;
          (0, Zj.L)(Tt);
          const tt = () => !Gt.isStopped && CJ();
          bt.e(220).then((() => bt(35321))).then((jt => {
            let {
              devTools: bt
            } = jt;
            Gt.isStopped || bt.setHost(function(tt) {
              return {
                tools: pK,
                async downloadScene(jt, bt) {
                  let {
                    width: dt,
                    height: qt,
                    colouring: Kt
                  } = bt;
                  "screenshot" === jt && null === Kt ? await (0, CK.f)(tt, dt, qt) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (jt, bt, dt) => (0, CK.e)(tt, jt, bt, dt),
                snapshotNextFrame: () => (0, CK.h)(tt)
              }
            }(function(tt, jt) {
              return {
                canvas: tt,
                maxTextureSize: JK,
                oJ: jt,
                resize: (tt, jt, bt) => {
                  (0, Sd.x)(Ob.Db.Resize, 0, tt / bt, jt / bt, (0, Sd.j)(bt))
                },
                restoreSize: () => {
                  const jt = (0, nb.l)(tt);
                  null !== jt && (0, Sd.x)(Ob.Db.Resize, 0, jt.cssWidth, jt.cssHeight, (0, Sd.j)(jt.renderScale))
                },
                onFrameDrawn: tt => (VK.add(tt), () => {
                  VK.delete(tt)
                })
              }
            }(it, tt)))
          }), (tt => {
            console.warn(`${SW} the developer tools didn't load: no captures this session`, tt)
          }));
          const jt = "webgpu" === Tt && null !== (Qj = null === It || void 0 === It || null === (Cj = It.adapter) || void 0 === Cj ? void 0 : Cj.vendor) && void 0 !== Qj ? Qj : null;
          Ea = {
            backend: Tt,
            canvas: it,
            fallbackReason: null !== (Ij = null === It || void 0 === It ? void 0 : It.reason) && void 0 !== Ij ? Ij : null,
            adapterVendor: jt
          }, gC();
          try {
            (0, fd.q)(Tt, it, jt)
          } catch (qt) {
            (0, fd.u)(), console.error(`${SW} the quality steps didn't start`, qt)
          }
        }
        const {
          storagePullBreaks: Tj,
          splitPassBreaks: nj
        } = await ot;
        nj && console.warn(`${SW} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const oj = (0, Jj.f)(It, (0, Kb.o)(), (0, Db.f)());
        if ((0, UK.p)("webgpuloss")) {
          var rj, ij;
          const tt = {
            backend: Tt,
            reason: null !== (rj = null === It || void 0 === It ? void 0 : It.reason) && void 0 !== rj ? rj : null,
            source: null !== (ij = null === It || void 0 === It ? void 0 : It.source) && void 0 !== ij ? ij : null,
            storagePullBreaks: Tj,
            noWebGpu: oj.messageKey
          };
          (0, GK.c)((jt => {
            jt.noteWasmPick(tt)
          }))
        }
        const Rj = "webgpu" === Tt;
        if (xD = (0, Jj.i)(Rj ? Gt : null, Rj && null !== (Dt = null === (Ct = bD) || void 0 === Ct ? void 0 : Ct.pagePreviews().JI) && void 0 !== Dt ? Dt : null, oj, UC), rQ) return null;
        if (yt.reserveAtJoin((0, Eq.p)(null !== Zt && void 0 !== Zt ? Zt : Wd.i)), Gt.isStopped) return null;
        const zj = tt => {
          if (FD = performance.now(), yD = !1, null !== Fa) try {
            Fa.animationFrame(tt)
          } catch (qt) {
            FC(qt)
          }
          if (function(tt, jt) {
              return jt && !rQ && !fD && JJ() && CJ() && tt.framePaces(performance.now())
            }(Gt, TQ)) {
            if (qQ.animationFrame(FD, "paced", TQ), Gt.writePendingInput(), (0, Xt.f)(tt, jJ), XC(!1, tt), null !== Fa) try {
              Fa.framePaced()
            } catch (qt) {
              FC(qt)
            }
            requestAnimationFrame(zj)
          } else tJ(Gt, TQ, "budget") && (qQ.animationFrame(FD, Gt.lastFrameKind, TQ), (0, Qb.i)(Gt.lastFrameKind) && CJ() && (0, Xt.f)(tt, jJ), XC(TQ && aQ, tt), QQ.frame(Gt.lastFrameKind, TQ && CJ(), tt), VQ.frame(Gt.lastFrameKind, TQ && CJ()), (0, Qb.d)(Gt.lastFrameKind) && Kb.I.drew(), RJ(Gt), yt.afterFrame(), requestAnimationFrame(zj))
        };
        requestAnimationFrame(zj), Gt.warmBeforeJoin(Hq(null), Xb.m.Home);
        return function(tt) {
          if (tt.has("inputLog") && (0, Wq.k)((tt => {
              let {
                action: jt,
                down: bt,
                press: dt
              } = tt;
              console.info(`${aq} input ${jt} ${bt?"down":"up"} press ${dt} at ${performance.now().toFixed(1)}`)
            })), tt.has("inputDump")) {
            const tt = [];
            Cq = tt, Object.assign(window, {
              bloxdInputDump: () => tt.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), vD = function(tt) {
          let jt = null;
          const bt = () => {
              null !== jt && (clearInterval(jt), jt = null)
            },
            dt = () => {
              document.hidden ? jt ??= setInterval((() => {
                sJ(tt) || bt()
              }), FW) : bt()
            };
          return document.addEventListener("visibilitychange", dt), dt(), () => {
            bt(), document.removeEventListener("visibilitychange", dt)
          }
        }(Gt), Gt
      }(jt).then((tt => {
        var jt;
        (dt(QD), ID(null !== tt), null !== tt && (Bt = performance.now()), VD(tt), null === tt) ? null === (jt = bD) || void 0 === jt || jt.pagePreviews().endSession(null === (0, Uj.s)()): PD("booted")
      }), (tt => {
        dt(QD), ID(!1), VD(null), oJ({
          site: cW,
          error: tt,
          header: null
        }, QD)
      }))
    }

    function vQ() {
      const tt = CD;
      null !== tt && RQ().then((jt => {
        let {
          pageBuiltInAnimationPack: bt
        } = jt;
        bt().provide(tt)
      }), (tt => {
        console.warn(`${SW} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, tt)
      }))
    }
    const OQ = new class {
      constructor(tt) {
        this.deps = tt, this.latest = 0, this.ED = null
      }
      apply(tt, jt) {
        return this.load(tt, jt, 0)
      }
      async load(tt, jt, bt) {
        var dt;
        const qt = ++this.latest,
          Kt = this.deps.compiler;
        if (void 0 === jt || null === jt || "object" !== typeof jt || 0 === Object.keys(jt).length || null === Kt) return this.drop(tt), !1;
        if ((null === (dt = this.ED) || void 0 === dt ? void 0 : dt.module) === tt && (0, Gb.he)(this.ED.files, jt)) return !1;
        try {
          const [bt, dt] = await Promise.all([Kt(), this.deps.builtIns()]);
          if (qt !== this.latest) return !1;
          const Wt = await bt(jt, Pb, {
            builtIns: dt
          });
          if (qt !== this.latest) return !1;
          const Dt = this.call(tt, Wt);
          if (void 0 === Dt) throw new Zb("the compiled animations didn't read against the built-in pack");
          return this.ED = {
              module: tt,
              files: jt
            },
            function(tt) {
              for (let jt = 0; jt + 2 < tt.length; jt += 3) {
                ("error" === tt[jt] ? console.error : console.warn)(`Animation for the texture pack: ${tt[jt+1]}: ${tt[jt+2]}`)
              }
            }(Dt), !0
        } catch (Dt) {
          var Wt;
          if (qt !== this.latest) return !1;
          this.drop(tt), 0 === bt && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Dt);
          const dt = (null !== (Wt = this.deps.retryAfterMs) && void 0 !== Wt ? Wt : hb)[bt];
          return void 0 === dt || Dt instanceof Zb || (0, xb.i)(tt) || setTimeout((() => {
            qt === this.latest && this.load(tt, jt, bt + 1)
          }), dt), !1
        }
      }
      call(tt, jt) {
        try {
          return tt.eqt(jt)
        } catch (bt) {
          throw (0, xb.k)(tt, bt), bt
        }
      }
      clear(tt) {
        this.latest++, this.drop(tt)
      }
      drop(tt) {
        const jt = this.ED;
        if (this.ED = null, (null === jt || void 0 === jt ? void 0 : jt.module) === tt && !(0, xb.i)(tt)) try {
          this.call(tt, null)
        } catch {}
      }
    }({
      compiler: sb.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: tt
        } = await RQ();
        return tt().whenSet()
      },
      warn: UC
    });
    async function SQ(tt, jt) {
      let dt = !1;
      await MQ({
        matchmake: async () => {
          const {
            guestJoinTarget: qt,
            guestJoinWithPack: Kt
          } = await bt.e(133).then((() => bt(55035)));
          return dt ? qt(tt, jt, hC()) : (dt = !0, Kt(tt, jt, (jt => ZC(tt, jt)), hC))
        },
        onFailure: tt => {
          (0, Vd.showJoinFailure)(tt, QD)
        },
        rejoin: fQ,
        invalidateTrafficCode: wQ
      })
    }
    async function MQ(tt) {
      let {
        matchmake: jt,
        onFailure: bt,
        rejoin: qt,
        invalidateTrafficCode: Kt,
        pageReady: Wt,
        signal: Dt
      } = tt;
      const Qt = () => !0 === (null === Dt || void 0 === Dt ? void 0 : Dt.aborted);
      let Ct;
      const Jt = KK.c.rejoinHold();
      Ca = null, (0, ld.g)();
      const Vt = (0, rd.U)("wasm", NJ);
      let pt = !1,
        It = performance.now();
      try {
        if (!await TD) return {
          kind: "stopped"
        };
        if (Qt()) return {
          kind: "Gt"
        };
        zQ().catch((() => {}));
        let tt = await jt();
        var nt, ot;
        if (It = performance.now(), !Qt()) YJ(null !== (nt = null === (ot = tt.target.session) || void 0 === ot ? void 0 : ot.gameNameWithVariation) && void 0 !== nt ? nt : null);
        const bt = () => performance.now() - tt.matchedAt <= tt.freshMs,
          dt = cQ(tt.target).catch((() => {}));
        bt() && !Qt() && (Ct = new Zq(tt.target, {
          signal: Dt
        }));
        const Kt = performance.now();
        let Jt = () => {};
        Qt() || (Jt = function(tt, jt) {
          mt(), tt || Ot || null !== vt && "ok" !== vt || (Ot = !0, (0, Tt.w)("wasm_boot_wait", performance.now(), `${Nt}:${jt()}:${(0,rt.o)()}`)), St++;
          let bt = !1;
          return () => {
            bt || (bt = !0, St--)
          }
        }(JD, Gj.j), null === Dt || void 0 === Dt || Dt.addEventListener("abort", Jt, {
          once: !0
        }));
        const Vt = await pD;
        if (Jt(), null === Dt || void 0 === Dt || Dt.removeEventListener("abort", Jt), null === Vt) return {
          kind: "stopped"
        };
        var Mt, Ht;
        if (function(tt) {
            var jt, bt;
            if (it.d.markGameEngineConstructed(), Yt) return;
            Yt = !0;
            const dt = Math.max(tt, null !== (jt = zt) && void 0 !== jt ? jt : tt);
            (0, Rt.g)("ready", Math.max(0, (null !== (bt = lt) && void 0 !== bt ? bt : dt) - dt) / 1e3)
          }(Kt), !Qt())
          if (null !== lt && null !== Bt ? (0, Tt.w)("wasm_core_ready", Bt) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), tt.target.session && (0, EK.c)(tt.target.session.gameNameWithVariation)) null === (Mt = iD) || void 0 === Mt || Mt.prestart();
        if (await dt, !bt() && !Qt()) null === (Ht = Ct) || void 0 === Ht || Ht.rematched(), tt = await jt(), It = performance.now();
        if (Qt()) return {
          kind: "Gt"
        };
        const ct = await async function(tt) {
          var jt, bt, dt;
          let {
            signal: qt,
            rejoin: Kt = null,
            early: Wt,
            pageReady: Dt
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== qt && void 0 !== qt && qt.aborted) throw new DOMException("the join was left", "AbortError");
          const Qt = (Ct = Ya, Jt = performance.now(), null !== Ct && Jt - Ct < zq);
          var Ct, Jt;
          Ya = null;
          const Vt = new AbortController,
            pt = null !== (jt = null === (bt = tt.session) || void 0 === bt ? void 0 : bt.gameNameWithVariation) && void 0 !== jt ? jt : null;
          YJ(pt), eQ({
            controller: Vt,
            game: pt
          }), Na = null, null === (dt = Sa) || void 0 === dt || dt.abort(), Sa = null, Ha = !1, ca = null, sa.clear();
          const It = () => {
            (0, wj.k)(Vt, (0, wj.h)(qt))
          };
          null === qt || void 0 === qt || qt.addEventListener("abort", It, {
            once: !0
          });
          try {
            var nt, ot, rt, it, Rt;
            const jt = await pD;
            if (null === jt || jt.isStopped || rQ) throw new Error("no core is running to join a game with");
            if (jt.warmBeforeJoin(Hq(null !== (nt = null === (ot = tt.session) || void 0 === ot ? void 0 : ot.gameNameWithVariation) && void 0 !== nt ? nt : null), Xb.m.Play), tt.session && null !== xD) {
              const jt = await sQ(xD.join(tt.session.gameNameWithVariation), Vt.signal);
              if ((0, UK.p)("webgpuloss")) {
                const bt = tt.session.gameNameWithVariation,
                  dt = xD.couldntRunInJoinedGame();
                (0, GK.c)((tt => tt.noteWasmJoin(bt, jt, dt)))
              }
              if (null !== jt) throw new Jj.e(jt)
            }
            const [, , , {
              joinRoom: bt
            }] = await sQ(Promise.all([(0, Et.o)(jt), cQ(tt), null === Dt || void 0 === Dt ? void 0 : Dt(), zQ()]), Vt.signal), dt = tt.session, qt = dt ? {
              ...jC,
              attachSocket: jt => {
                const bt = aC(jt, tt.endpoint);
                var qt;
                null !== bt && (pa = {
                  conn: bt,
                  info: dt
                }, null === (qt = Ia) || void 0 === qt || qt(dt.playerDbId));
                return bt
              }
            } : jC, Ct = await bt(qt, tt, {
              signal: Vt.signal,
              early: Wt
            }).catch((tt => {
              throw function(tt) {
                if (!(tt instanceof bj.b)) return tt;
                if ("roomError" === tt.stage && null !== ca) return HQ(new bj.b(tt.message, tt.stage, tt.code, ca), tt);
                const jt = "closed" === tt.stage && null !== va ? sa.get(va.conn) : void 0;
                return void 0 === jt ? tt : HQ(new bj.b(tt.message, tt.stage, jt.code, null, tt.socketOpened), tt)
              }(tt)
            }));
            if (Qa !== Vt) throw Ct.leave(), new DOMException("the join was left", "AbortError");
            PQ(Ct), null === (rt = zD) || void 0 === rt || rt.newGame();
            const Jt = function(tt, jt) {
              var bt, dt;
              const {
                session: qt
              } = tt, Kt = void 0 === qt ? tt.joinOptions.lobbyName : qt.lobbyName;
              return {
                endpoint: tt.endpoint,
                game: null !== (bt = null === qt || void 0 === qt ? void 0 : qt.gameNameWithVariation) && void 0 !== bt ? bt : tt.roomName,
                lobby: String(null !== Kt && void 0 !== Kt ? Kt : null),
                sessionId: jt,
                postCookies: null !== (dt = tt.postCookies) && void 0 !== dt ? dt : null
              }
            }(tt, Ct.seat.sessionId);
            aa.set(Ct, Jt), Gq(Jt);
            const pt = performance.now(),
              It = {
                conn: Ct.conn,
                rejoin: Kt,
                game: null !== (it = null === (Rt = tt.session) || void 0 === Rt ? void 0 : Rt.gameNameWithVariation) && void 0 !== it ? it : "",
                joinedAt: pt,
                rejoinedAt: Qt ? pt : null,
                overflow: null
              };
            Ta = It,
              function(tt, jt) {
                nC();
                const bt = {
                  endpoint: jt,
                  roomId: tt.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new dd({
                    reconnect: (tt, jt, dt) => async function(tt, jt, bt, dt) {
                      const {
                        roomId: qt,
                        roomToken: Kt
                      } = rC(tt, jt), Wt = qD;
                      if (null === Wt || Wt.isStopped || rQ) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Dt
                      } = await sQ(zQ(), bt), Qt = {
                        ...jC,
                        attachSocket: jt => na !== tt || 0 === tt.heldConn ? (jt.close(), null) : aC(jt, tt.endpoint, !0)
                      };
                      return Dt(Qt, tt.endpoint, qt, Kt, {
                        signal: bt,
                        onAttached: dt
                      })
                    }(bt, tt, jt, dt),
                    releaseSeat: tt => {
                      !async function(tt, jt) {
                        const {
                          roomId: bt,
                          roomToken: dt
                        } = rC(tt, jt);
                        try {
                          const {
                            leaveHeldSeat: jt
                          } = await zQ();
                          await jt(tt.endpoint, bt, dt)
                        } catch (qt) {
                          console.warn(`${SW} the held seat of a game left while it reconnected couldn't be released`, qt)
                        }
                      }(bt, tt)
                    },
                    isLive: () => na === bt && null !== Ta && !rQ,
                    jU: tt => {
                      Ba = tt, TC()
                    },
                    onReconnected: tt => {
                      ! function(tt) {
                        const jt = Da;
                        if (null !== jt && jt !== tt) {
                          const bt = aa.get(jt);
                          void 0 !== bt && aa.set(tt, bt), WQ === jt && (WQ = tt), jt.detach()
                        }
                        PQ(tt)
                      }(tt)
                    },
                    onGaveUp: (tt, jt) => {
                      ! function(tt, jt, bt) {
                        var dt, qt;
                        console.warn(`${SW} gave up reconnecting (${bt.reason}, ${bt.attempts} attempts)`, bt.lastError), (0, Vd.reportReconnectGaveUp)(bt, QD);
                        const Kt = null !== (dt = null === (qt = Ta) || void 0 === qt ? void 0 : qt.rejoin) && void 0 !== dt ? dt : null;
                        oC(tt, "gaveUp"), gQ();
                        const Wt = {
                          code: tt.dropCode,
                          name: null,
                          reason: uW,
                          canReconnect: !jt,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        tC(Wt, jt ? null : Kt, !1, {
                          reasonKey: gW,
                          canPlayAgain: jt
                        })
                      }(bt, tt, jt)
                    }
                  })
                };
                na = bt, null !== oa && oa.conn === tt.conn && bt.resume.onInitialInfo(oa)
              }(Ct, tt.endpoint), performance.mark(eW), (0, Tt.w)("wasm_joined", pt), jt.warmBeforeJoin(new Uint32Array, Xb.m.Joined), setTimeout((() => {
                Da === Ct && (0, Tt.n)()
              }), 0), vQ(), console.info(`${SW} joined ${tt.roomName} as ${Ct.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const zt = Na;
            Na = null, null !== zt && FQ(It, zt.mask, zt.frames);
            const lt = sa.get(Ct.conn);
            return sa.clear(), void 0 !== lt && (PQ(null), AQ(Ct.conn, lt.code, lt.reason)), Ct
          } finally {
            var zt;
            null === qt || void 0 === qt || qt.removeEventListener("abort", It), Qa === Vt && ZQ(Da, null), (null === (zt = va) || void 0 === zt ? void 0 : zt.join) === Vt && (va = null)
          }
        }(tt.target, {
          signal: Dt,
          rejoin: qt(tt.target),
          early: Ct,
          pageReady: Wt
        });
        return pt = !0, {
          kind: "joined",
          game: ct
        }
      } catch (st) {
        if (st instanceof DOMException && "AbortError" === st.name || Qt()) return {
          kind: "Gt"
        };
        if (rQ) return {
          kind: "stopped"
        };
        if (Ha && (Ha = !1, await Kt().catch((tt => {
            console.warn(`${SW} the cached traffic code could not be dropped`, tt)
          }))), null === await pD) return {
          kind: "stopped"
        };
        if (st instanceof Jj.e) return bt(st, performance.now() - It), {
          kind: "failed",
          error: st,
          reloading: !1
        };
        const tt = st instanceof bj.b && st.code === dt.b.wasmClientNotAllowed.code,
          jt = st instanceof bj.b && st.code === dt.b.outdatedVersion.code,
          qt = () => null === Da,
          Wt = await eJ({
            site: Vd.JOIN_SITE,
            error: st,
            outdated: jt
          }, (() => {
            tt && (0, gj.B)(), bt(st, performance.now() - It)
          }), {
            stillWanted: qt
          });
        return {
          kind: "failed",
          error: st,
          reloading: Wt
        }
      } finally {
        var ct;
        pt || Vt.end(), KK.c.releaseHold(Jt);
        const tt = null === (ct = Ct) || void 0 === ct ? void 0 : ct.release();
        tt && (0, Vd.reportUnusedSeat)(tt, QD)
      }
    }

    function HQ(tt, jt) {
      return tt.stack = jt.stack, tt
    }

    function cQ(tt) {
      return tt.session ? (0, Et.r)(aD, tt.session.gameNameWithVariation) : Promise.resolve()
    }

    function sQ(tt, jt) {
      return (0, wj.t)(jt), new Promise(((bt, dt) => {
        const qt = () => {
          dt((0, wj.h)(jt))
        };
        jt.addEventListener("abort", qt, {
          once: !0
        }), tt.then((tt => {
          jt.removeEventListener("abort", qt), bt(tt)
        }), (tt => {
          jt.removeEventListener("abort", qt), dt(tt)
        }))
      }))
    }

    function mQ() {
      eQ(null)
    }

    function eQ(tt) {
      var jt, bt, dt;
      (qJ(null === tt ? "left" : "replaced"), function() {
        const tt = na;
        null !== tt && oC(tt, "left")
      }(), null === oD || oD.left) || (oD.left = !0, null === (dt = (0, Et.k)()) || void 0 === dt || dt.socketLeft(), (0, pt.s)({
        websocketUrl: null
      }));
      Qa && (0, wj.k)(Qa, new DOMException("the join was left", "AbortError")), gQ(null !== tt), null === (jt = xD) || void 0 === jt || jt.leave();
      const qt = Da;
      null !== tt && KK.c.setGame(tt.game), ZQ(null, null !== (bt = null === tt || void 0 === tt ? void 0 : tt.controller) && void 0 !== bt ? bt : null), null === qt || void 0 === qt || qt.leave(), null === tt && (xQ = !0, hQ()), uQ(0), (0, yj.f)()
    }

    function UQ() {
      return null !== qD && 0 !== (qD.headerWord(Sb.I.LoadSteps) & Sb.S.PlayerBound) && JJ() && !QQ.isShown()
    }

    function GQ() {
      return performance.now() - Oa >= kb.e
    }
    let xQ = !1;

    function hQ() {
      const tt = qD;
      !xQ || fD || TQ || (xQ = !1, rQ || null === tt || tt.isStopped || tt.releaseLeftGame())
    }

    function ZQ(tt, jt) {
      null !== jt && jt !== Qa && (CQ = document.hidden), null === tt ? JQ.end() : null === Da && JQ.join(UQ), Da = tt, Qa = jt, null === Da && null === Qa || (xQ = !1), null === Da && null === Qa && KK.c.setGame(void 0)
    }

    function PQ(tt) {
      ZQ(tt, Qa)
    }

    function uQ(tt) {
      const jt = qD;
      return null !== kW && !rQ && null !== jt && !jt.isStopped && (!!kW(bj.h, 0, (0, bj.v)(tt)) && (ta = !0, 0 === tt || fD || tJ(jt, !1, "all"), !0))
    }

    function gQ() {
      var tt, jt;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, rd.g)();
      const bt = null !== (tt = null === (jt = Ta) || void 0 === jt ? void 0 : jt.overflow) && void 0 !== tt ? tt : null;
      Ta = null, null !== bt && (0, Vd.reportEventOverflow)(bt, QD)
    }

    function XQ() {
      null !== Da || null !== Qa ? mQ() : QC()
    }

    function EQ(tt, jt) {
      console.warn(`${SW} the event buffer refused records in ${jt} frames (categories ${tt})`), rQ || (null !== Ta ? FQ(Ta, tt, jt) : null !== Qa && function(tt, jt, bt) {
        var dt;
        const qt = function(tt, jt) {
          return null === tt ? "drop" : tt.activated ? "keep" : 0 !== (jt & Sb.w.NetSession) ? "fail" : "drop"
        }((null === (dt = va) || void 0 === dt ? void 0 : dt.join) === tt ? va : null, jt);
        "keep" === qt ? Na = {
          mask: jt,
          frames: bt
        } : "fail" === qt && (0, wj.k)(tt, new Error("the join's net session was lost to an event overflow"))
      }(Qa, tt, jt))
    }

    function FQ(tt, jt, bt) {
      const dt = tt.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      dt.frames += bt, dt.acks++, dt.mask |= jt;
      const qt = function(tt, jt, bt) {
        if (0 === (tt & Sb.w.NetSession)) return "none";
        const dt = null !== jt.rejoinedAt && bt - jt.rejoinedAt < lq;
        return null === jt.rejoin || dt ? "fail" : "rejoin"
      }(jt, tt, performance.now());
      "none" !== qt && queueMicrotask((() => {
        if (Ta !== tt) return;
        const jt = "rejoin" === qt && GQ();
        dt.outcome = jt ? "rejoined" : "failed", tC(function(tt, jt) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: tt,
            automaticallyReconnect: jt,
            requiresRefresh: !1
          }
        }(null !== tt.rejoin, jt), tt.rejoin, jt), mQ(), jt && (Ya = performance.now())
      }))
    }

    function yQ() {
      IQ && function(tt, jt) {
        let {
          mesh: bt,
          worldgen: dt,
          modelPool: qt
        } = tt;
        "landingPage" === jt ? (null === bt || void 0 === bt || bt.stopWorkers(), null === dt || void 0 === dt || dt.stopWorker(), null === qt || void 0 === qt || qt.stopWorkers()) : ((0, pj.h)(jt) || "inGame" === jt) && (null === bt || void 0 === bt || bt.restartWorkers(), null === qt || void 0 === qt || qt.startWorkers())
      }({
        mesh: zD,
        worldgen: iD,
        modelPool: HD
      }, pj.e.get("gameState"))
    }

    function LQ(tt) {
      TQ = tt, nQ && kQ(nQ, tt), hQ()
    }

    function kQ(tt, jt) {
      tt.style.visibility = jt ? "visible" : "hidden"
    }

    function fQ(tt) {
      var jt;
      const bt = tt.roomName,
        dt = null !== (jt = tt.joinOptions.lobbyName) && void 0 !== jt ? jt : null;
      return () => {
        SQ(bt, dt)
      }
    }

    function wQ() {
      return bt.e(133).then((() => bt(55035))).then((tt => {
        let {
          invalidateGuestTrafficCode: jt
        } = tt;
        return jt()
      })).catch((tt => {
        console.warn(`${SW} the cached traffic code could not be dropped`, tt)
      }))
    }

    function AQ(tt, jt, bt) {
      var qt, Kt, Wt;
      let Dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (rQ) return;
      if ((null === (qt = Ta) || void 0 === qt ? void 0 : qt.conn) !== tt) return void(null !== Qa && sa.set(tt, {
        code: jt,
        reason: bt
      }));
      qJ("lost");
      const Qt = (null === (Kt = WQ) || void 0 === Kt ? void 0 : Kt.conn) !== tt,
        {
          rejoin: Ct,
          game: Jt,
          joinedAt: Vt
        } = Ta;
      gQ(), nC();
      const pt = (0, jj.f)(jt, (0, cq.e)(tt));
      if (console.info(`${SW} the game's connection closed with code ${jt} (${null!==(Wt=pt.name)&&void 0!==Wt?Wt:"unrecognised"})`), jt === dt.b.gameOrPluginKick.code || Dt || (0, Vd.reportDisconnect)(pt, QD, {
          closeReason: bt,
          sinceJoinedMs: performance.now() - Vt,
          game: Jt
        }), pt.requiresRefresh) {
        const tt = "outdatedVersion" === pt.name,
          bt = new Error(`the game's connection closed with code ${jt}`),
          dt = () => null === Ta && null === Qa;
        return void eJ({
          site: Vd.JOIN_SITE,
          error: bt,
          outdated: tt
        }, (() => {
          dt() && tC(pt, null, !1)
        }), {
          stillWanted: dt
        })
      }
      const It = pt.canReconnect ? Ct : null,
        Tt = null !== It && (pt.automaticallyReconnect || Qt && CQ && "inactivity" === pt.name) && GQ();
      tC(pt, It, Tt)
    }

    function tC(tt, jt, bt) {
      var dt;
      let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (oQ) return;
      KK.c.unwantedLeave(bt && null !== jt && 0 === Ma.size), null === (dt = Sa) || void 0 === dt || dt.abort();
      const Kt = new AbortController;
      Sa = Kt;
      const Wt = null === jt ? null : () => {
        Kt.signal.aborted || (Kt.abort(), jt())
      };
      if (bt && null !== Wt) {
        Oa = performance.now();
        const tt = new Ib.b(kb.d, (() => {
          Oa = performance.now(), Wt()
        }));
        Kt.signal.addEventListener("abort", (() => {
          tt.stop()
        }))
      }
      const Dt = {
        code: tt.code,
        name: tt.name,
        reason: tt.reason,
        reasonKey: qt.reasonKey,
        reconnect: Wt,
        reconnecting: bt,
        requiresRefresh: tt.requiresRefresh,
        canPlayAgain: qt.canPlayAgain
      };
      if (Ma.size > 0)
        for (const Ct of [...Ma]) try {
          Ct(Dt)
        } catch (Qt) {
          console.error(`${SW} an unwanted-leave listener threw`, Qt)
        } else Mj((0, Nj.j)(tt, null !== Wt, bt), Kt.signal).then((jt => {
          jt && (null !== Wt ? Wt() : tt.requiresRefresh && (0, Vj.h)())
        }))
    }
    const jC = {
      attachSocket: tt => aC(tt),
      onConnection: tt => (ma.add(tt), () => {
        ma.delete(tt)
      }),
      sendRaw: (tt, jt) => {
        const bt = oD;
        return null !== bt && bt.conn === tt && IJ(bt, jt)
      },
      leaveRoom: uQ,
      closeSocket: tt => {
        var jt;
        (null === (jt = oD) || void 0 === jt ? void 0 : jt.conn) === tt && QC()
      },
      flushNet: CC
    };

    function bC(tt) {
      var jt;
      let {
        aux: bt,
        payload: dt
      } = tt;
      null === (jt = qD) || void 0 === jt || jt.queueOptions(bt, dt)
    }

    function dC(tt, jt) {
      bC(function(tt, jt) {
        return zK = tt ? {
          preventMovement: jt
        } : null, tt ? lK(jt) : {
          aux: Ob.oc.AdEnd,
          payload: RK
        }
      }(tt, jt))
    }

    function qC(tt) {
      var jt;
      qa = tt, null === (jt = qD) || void 0 === jt || jt.setUiPrefs(tt)
    }

    function KC(tt, jt) {
      aD.setMaster(tt, jt)
    }

    function WC(tt) {
      var jt;
      Ka = tt, null === (jt = qD) || void 0 === jt || jt.setEnvPrefs(tt)
    }

    function DC(tt) {
      var jt;
      Wa = tt, null === (jt = qD) || void 0 === jt || jt.setLookPrefs(tt)
    }

    function aC(tt) {
      var jt;
      let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(tt.url).origin,
        dt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (tt.readyState === WebSocket.CLOSING || tt.readyState === WebSocket.CLOSED) return console.warn(`${SW} a closing or closed socket can't be attached`), null;
      const qt = qD;
      if (!qt || qt.isStopped) return console.warn(`${SW} no core is running to attach a socket to`), tt.close(), null;
      if (null === (0, Et.k)()) return console.warn(`${SW} the game has not started to attach a socket to`), tt.close(), null;
      if (gD > Ob.C) return console.warn(`${SW} this core has attached all the sockets it can; reload to play on`), tt.close(), null;
      if (ta && !fD && (tJ(qt, !1, "all"), qt.isStopped || rQ)) return tt.close(), null;
      QC();
      const Kt = gD++;
      if (!lC(qt, "open", Kt, dt ? Ob.mc.Resume : 0)) return tt.close(), null;
      dt || Fj.e.reset(), va = null === Qa ? null : {
        join: Qa,
        conn: Kt,
        activated: !1
      }, tt.binaryType = "arraybuffer";
      const Wt = new qd.c((() => {
          ! function(tt, jt) {
            if (oD !== jt || tt.isStopped || null === pC(jt, ZW)) return;
            jt.detach(), oD = null, VC(tt, jt, ZW, "", !0), jt.ws.close()
          }(qt, Dt)
        })),
        Dt = {
          ws: tt,
          conn: Kt,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: dt,
          token: null,
          detach: () => {
            Wt.dispose(), tt.removeEventListener("message", Qt), tt.removeEventListener("open", Ct), tt.removeEventListener("close", Jt)
          }
        },
        Qt = tt => {
          if (tt.data instanceof ArrayBuffer) {
            var jt;
            const bt = new Uint8Array(tt.data);
            Wt.heard(), Dt.token = null !== (jt = (0, Kd.c)(bt)) && void 0 !== jt ? jt : Dt.token,
              function(tt, jt, bt) {
                OJ(tt, (() => {
                  tt.rings.net.writeFrame(jt, bt) || tt.crash(Xb.t, `a socket frame of ${bt.byteLength} bytes did not fit the net-in ring`)
                }));
                const dt = tt.rings.net.cursor >= hW;
                !cJ() && (dt || tt.netWrittenSinceFrame >= xW) && tJ(tt, !1, document.hidden ? "all" : "budget");
                mJ(tt)
              }(qt, Kt, bt)
          }
        },
        Ct = () => {
          dt || (0, Tt.w)("wasm_socket_open", performance.now());
          for (const jt of Dt.pending.splice(0)) tt.send(jt);
          Dt.pendingBytes = 0
        },
        Jt = tt => {
          if (oD === Dt && qt.rings.net.cursor > 0 && tJ(qt, !1, "all"), oD === Dt) {
            if (Dt.detach(), oD = null, VC(qt, Dt, tt.code, tt.reason) || JC(qt, Dt)) return;
            lC(qt, "close", Kt), IC(Kt, Dt.left), AQ(Kt, tt.code, tt.reason)
          }
        };
      return tt.addEventListener("message", Qt), tt.addEventListener("open", Ct), tt.addEventListener("close", Jt), oD = Dt, null === (jt = (0, Et.k)()) || void 0 === jt || jt.socketAttached(Kt), (0, pt.s)({
        websocketUrl: bt
      }), Kt
    }

    function QC() {
      const tt = oD;
      if (!tt) return;
      const jt = qD,
        bt = tt.resume;
      bt && (CC(), oD !== tt) || (oD = null, tt.detach(), tt.ws.close(), null !== jt && (JC(jt, tt) || bt && VC(jt, tt, PW)) || (null !== jt && lC(jt, "close", tt.conn), IC(tt.conn, tt.left)))
    }

    function CC() {
      const tt = qD;
      null !== tt && !tt.isStopped && !rQ && !fD && tt.rings.net.cursor > 0 && tJ(tt, !1, "all")
    }

    function JC(tt, jt) {
      var bt;
      if (!jt.resume) return !1;
      const dt = na;
      return null !== dt && null !== jt.token && "" !== jt.token && (dt.pendingHold = {
        conn: jt.conn,
        token: `${dt.roomId}:${jt.token}`
      }), lC(tt, "close", jt.conn), null === (bt = (0, Et.k)()) || void 0 === bt || bt.socketDetached(jt.conn), !0
    }

    function VC(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Kt = pC(jt, bt);
      if (null === Kt) return !1;
      const {
        ED: Wt,
        token: Dt,
        game: Qt,
        joinedAt: Ct
      } = Kt;
      if (!lC(tt, "close", jt.conn, Ob.K.Held)) return !0;
      console.warn(`${SW} the game's connection ${qt?"went silent":`dropped with code ${bt}`}, holding it`);
      const Jt = {
        closeReason: dt,
        sinceJoinedMs: performance.now() - Ct,
        game: Qt
      };
      return (0, Vd.reportDisconnect)((0, jj.f)(bt), QD, Jt, qt ? "silent" : void 0), Wt.heldConn = jt.conn, Wt.dropCode = bt, Wt.pendingHold = {
        conn: jt.conn,
        token: `${Wt.roomId}:${Dt}`
      }, fD || tJ(tt, !1, "all"), !0
    }

    function pC(tt, jt) {
      const bt = na,
        qt = Ta,
        Kt = tt.token;
      return null === bt || null === qt || rQ || tt.left || qt.conn !== tt.conn || null === Kt || "" === Kt ? null : (0, dt.h)(jt) && bt.resume.canHoldSeat() ? {
        ED: bt,
        token: Kt,
        game: qt.game,
        joinedAt: qt.joinedAt
      } : null
    }

    function IC(tt, jt) {
      var bt;
      null === (bt = (0, Et.k)()) || void 0 === bt || bt.closeGame(tt), (0, iK.b)().close(tt), jt || (0, pt.s)({
        websocketUrl: null
      })
    }

    function TC() {
      const tt = Ba;
      if (null === tt) return;
      const jt = (0, Et.k)();
      rQ || null === jt || jt.jU(tt) ? Ba = null : performance.now() - ja.pause >= EW && (ja.pause = performance.now(), console.warn(`${SW} the cmd ring had no room for SetPaused(${tt}): written before the next frame`))
    }

    function nC() {
      const tt = na;
      na = null, null === tt || void 0 === tt || tt.resume.dispose()
    }

    function oC(tt, jt) {
      var bt, dt;
      const {
        heldConn: qt
      } = tt, Kt = tt.resume.resumingConn;
      tt.heldConn = 0, tt.pendingHold = null, na === tt && (na = null), "left" === jt ? tt.resume.leave() : tt.resume.dispose(), 0 === la || (null === (bt = oD) || void 0 === bt ? void 0 : bt.conn) !== la || "left" === jt && (null === (dt = Da) || void 0 === dt ? void 0 : dt.conn) === la || zC(la), "gaveUp" === jt && 0 !== Kt && zC(Kt), 0 !== qt && "refused" !== jt && (console.info(`${SW} the game held through its drop ${"left"===jt?"was left":"is given up"}`), null === qD || qD.isStopped || lC(qD, "close", qt), IC(qt, !1))
    }

    function rC(tt, jt) {
      const bt = jt.indexOf(":");
      return {
        roomId: bt < 0 ? tt.roomId : jt.slice(0, bt),
        roomToken: jt.slice(bt + 1)
      }
    }

    function iC(tt) {
      (0, Eb.logClientMeasurement)("join_preload", tt, {
        client: "wasm"
      })
    }

    function RC(tt) {
      var jt;
      oa = tt;
      const bt = tt.replayOffer && za !== tt.conn;
      Ra = bt ? tt.conn : 0, ra = bt || ia.has(tt.conn) ? 0 : tt.conn, et.admitted(), tt.conn === la && (la = 0);
      const dt = na;
      null !== dt && (null === (jt = Ta) || void 0 === jt ? void 0 : jt.conn) === tt.conn && dt.resume.onInitialInfo(tt)
    }

    function zC(tt) {
      var jt;
      const bt = oD;
      (null === bt || void 0 === bt ? void 0 : bt.conn) === tt && (bt.left = !0, null === (jt = (0, Et.k)()) || void 0 === jt || jt.socketLeft(), (0, pt.s)({
        websocketUrl: null
      }), uQ(tt) ? setTimeout((() => {
        oD === bt && QC()
      }), bj.d) : QC())
    }

    function lC(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        qt = !1;
      return OJ(tt, (() => {
        const {
          net: Kt
        } = tt.rings;
        qt = "open" === jt ? Kt.writeOpen(bt, dt) : Kt.writeClose(bt, dt), qt || tt.crash(Xb.t, `a socket ${jt} did not fit the net-in ring`)
      })), qt
    }

    function BC(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const qt = "noContext" === jt ? "noContext" : "blockedAfterLoss" === jt ? "graphicsLost" : tt;
      (0, Vd.showUnsupported)(qt, "unsupported", bt, {
        ...dt,
        decline: jt
      })
    }
    const YC = 1500;

    function NC(tt) {
      return (0, ub.n)(tt) && vC(tt)
    }

    function vC(tt) {
      return 1 === tt.missing.length && tt.missing[0] === ub.e
    }
    const OC = "wasmNoContextWaited";

    function SC(tt, jt) {
      const bt = vC(tt),
        dt = bt ? (0, ub.V)() : "",
        qt = jt || (0, ub.O)(dt) ? "blockedAfterLoss" : bt ? "noContext" : "unsupported",
        Kt = `No WebGPU or WebGL2, and WebGL1 lacks ${tt.missing.join(", ")}`;
      return {
        decline: qt,
        detail: "" === dt ? Kt : `${Kt}; ${dt}`,
        details: {
          missing: tt.missing.join(",")
        },
        retries: "unsupported" !== qt && IQ
      }
    }

    function MC(tt) {
      console.warn(`${SW} ${tt}: reloading once more onto the wasm client`), (0, IK.t)(), (0, Vd.flushCrashReports)(Vj.c).then(Vj.h, Vj.h)
    }

    function HC() {
      return IQ && "address" !== gj.u.reason
    }

    function cC(tt, jt, bt, dt) {
      return xa(tt, jt, bt, dt)
    }

    function sC() {
      null === Pa || null === qD || qD.isStopped || rQ || null !== sD || null === kW || (sD = Pa(kW, UC, GC().follow))
    }

    function mC() {
      var tt, jt, bt;
      return null !== (tt = null === (jt = WD) || void 0 === jt || null === (bt = jt.textures) || void 0 === bt ? void 0 : bt.files()) && void 0 !== tt ? tt : null
    }

    function eC(tt) {
      GC().follow((jt => {
        null !== jt && Promise.all([Promise.all([bt.e(232), bt.e(54)]).then((() => bt(55061))), (0, IK.U)()]).then((tt => {
          let [{
            followPagePackFiles: bt
          }, dt] = tt;
          const qt = null === dt || (0, ub.n)(dt) ? "webgl" : dt.backend;
          bt(jt, qK.e, qt, (tt => {
            qK.e.setPageFiles(tt)
          }), UC)
        }), (jt => {
          console.warn(`${SW} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, jt), tt()
        }))
      }))
    }

    function UC(tt, jt) {
      console.warn(`${SW} ${tt}`, jt)
    }

    function GC() {
      return KD ??= new OK({
        load: tt => Promise.all([bt.e(232), bt.e(67)]).then((() => bt(55069))).then((jt => {
          let {
            startPageTexturePackFeed: bt
          } = jt;
          return bt(UC, tt)
        })),
        store: Vb.e,
        KJ: tt => {
          pD.then((() => {
            (0, Vd.reportTexturePackFeedLoadFailure)(tt, QD)
          }))
        }
      }), KD
    }
    const xC = tt => GC().follow(tt);

    function hC() {
      return GC().loaded()
    }
    const ZC = function(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          qt = 0;
        return async function(Kt, Wt) {
          let Dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Qt = ++qt,
            Ct = dt() + jt,
            Jt = await
          function(tt, jt) {
            let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((dt => {
              const qt = setTimeout((() => {
                dt(null), tt.then((tt => {
                  null !== tt && (tt.joinedWithout(), bt(tt))
                }))
              }), jt);
              tt.then((tt => {
                clearTimeout(qt), dt(tt)
              }))
            }))
          }(tt(Kt), jt, (tt => {
            Qt === qt && Dt() && Wt(tt, dt() + jt).catch((tt => {
              bt("the texture pack step after the join failed", tt)
            }))
          }));
          return null === Jt ? null : Wt(Jt, Ct)
        }
      }((tt => (0, sj.m)(tt) ? GC().request() : GC().forJoin()), vK.c, UC),
      PC = function(tt, jt) {
        let bt = !1;
        return {
          setGamePackConfirm: tt => {
            bt = null !== tt, jt(tt)
          },
          packStep: (jt, dt, qt) => tt(jt, dt, (() => bt && qt()))
        }
      }(ZC, (tt => {
        GC().setGamePackConfirm(tt)
      }));

    function uC(tt) {
      PC.setGamePackConfirm(tt)
    }

    function gC() {
      if (rQ || null !== Fa || null === ua || null === Ea) return;
      const {
        backend: tt,
        canvas: jt,
        fallbackReason: bt,
        adapterVendor: dt
      } = Ea, qt = ua;
      ua = null;
      try {
        Fa = qt({
          backend: tt,
          canvas: jt,
          fallbackReason: bt,
          adapterVendor: dt,
          joinedGame: () => rQ ? null : Da,
          canSend: () => !rQ && null !== Da && Da.conn === ra,
          inGame: EC,
          shaderPackReach: () => {
            var tt, jt;
            return null !== (tt = null === (jt = xD) || void 0 === jt ? void 0 : jt.reachInJoinedGame()) && void 0 !== tt ? tt : null
          },
          sT: () => mD,
          msaa: () => Xa > 1,
          writeCmd: (tt, jt, bt) => null !== kW && kW(tt, jt, bt),
          takeFailedMeshJobs: () => {
            var tt, jt;
            return null !== (tt = null === (jt = zD) || void 0 === jt ? void 0 : jt.takeFailedMeshJobs()) && void 0 !== tt ? tt : 0
          },
          readLoadCounts: tt => {
            var jt, bt;
            return null !== (jt = null === (bt = qD) || void 0 === bt ? void 0 : bt.readLoadCounts(tt)) && void 0 !== jt && jt
          },
          mainStalled: (tt, jt, bt, dt) => {
            (0, Vd.reportMainStall)(tt, jt, bt, dt, QD)
          },
          Zm: tt => {
            var jt, bt, dt;
            return null !== (jt = null === (bt = Ga) || void 0 === bt || null === (dt = bt.Zm) || void 0 === dt ? void 0 : dt.call(bt, tt)) && void 0 !== jt ? jt : -1
          }
        })
      } catch (Kt) {
        console.error(`${SW} the frame telemetry didn't start`, Kt)
      }
    }

    function XC(tt, jt) {
      try {
        var bt, dt, qt;
        const Kt = ea && null !== (bt = null === (dt = qD) || void 0 === dt || null === (qt = dt.lastHeader) || void 0 === qt ? void 0 : qt.renderPending) && void 0 !== bt ? bt : 0;
        (0, fd.f)(jt, tt, EC() && !(null !== zK), Kt)
      } catch (Kt) {
        (0, fd.u)(), console.error(`${SW} the quality steps stopped`, Kt)
      }
    }

    function EC() {
      return null !== Da && WQ === Da && !rQ
    }

    function FC(tt) {
      const jt = Fa;
      Fa = null;
      try {
        null === jt || void 0 === jt || jt.stop()
      } catch {}
      console.error(`${SW} the frame telemetry threw: it stops`, tt)
    }

    function yC(tt) {
      var jt, bt, dt, qt;
      if ((0, iK.b)().fire(tt), "message" === tt.type) {
        if (wD++, tt.VW === Ob.Uc.ERROR && null !== Qa) {
          var Kt;
          const {
            text: jt,
            dropsCache: bt
          } = (0, jj.l)((new TextDecoder).decode(tt.payload));
          Ha ||= bt, (null === (Kt = va) || void 0 === Kt ? void 0 : Kt.conn) === tt.conn && (ca = jt)
        } else if (tt.VW === Sb.kc.ResumeComplete) {
          var Wt;
          za = tt.conn, tt.conn === Ra && (Ra = 0, ra = ia.has(tt.conn) ? 0 : tt.conn), null === (Wt = na) || void 0 === Wt || Wt.resume.onResumeComplete(tt.conn)
        }
        return
      }
      tt.phase === Ob.M.Left ? AD = tt.conn : tt.phase === Ob.M.Activated && (null === (jt = va) || void 0 === jt ? void 0 : jt.conn) === tt.conn ? va.activated = !0 : tt.phase === Ob.M.Resumed ? function(tt) {
        var jt, bt;
        la = tt;
        const dt = na;
        if (null === dt || 0 === dt.heldConn || (null === (jt = oD) || void 0 === jt ? void 0 : jt.conn) !== tt || !oD.resume || null === Ta) return;
        console.info(`${SW} the game resumed on conn ${tt}, waiting for its InitialInfo`);
        const qt = dt.heldConn;
        dt.heldConn = 0, oD.resume = !1, Ta.conn = tt, (null === (bt = pa) || void 0 === bt ? void 0 : bt.conn) === qt && (pa = {
          conn: tt,
          info: pa.info
        }), Fj.e.apply({
          shopInfo: null,
          _shopVersion: mj.b
        })
      }(tt.conn) : tt.phase === Ob.M.Held ? function(tt) {
        var jt;
        const bt = na,
          dt = null !== (jt = null === bt || void 0 === bt ? void 0 : bt.pendingHold) && void 0 !== jt ? jt : null;
        if (null !== bt && null !== dt && dt.conn === tt) return bt.pendingHold = null, bt.heldConn = tt, la = 0, console.warn(`${SW} the core holds the game, reconnecting`), void bt.resume.onDropped(dt.token);
        if (tt === la) {
          la = 0;
          const jt = qD;
          null === jt || jt.isStopped || (console.info(`${SW} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), lC(jt, "close", tt))
        }
      }(tt.conn) : tt.phase === Ob.M.Closed && (null === (bt = na) || void 0 === bt || null === (dt = bt.pendingHold) || void 0 === dt ? void 0 : dt.conn) === tt.conn && (na.heldConn === tt.conn ? function(tt) {
        const jt = tt.heldConn,
          bt = tt.dropCode;
        oC(tt, "refused"), console.info(`${SW} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          IC(jt, !1), AQ(jt, bt, "", !0)
        }))
      }(na) : na.pendingHold = null), tt.phase !== Ob.M.Held && tt.phase !== Ob.M.Left && tt.phase !== Ob.M.Closed || (ia.add(tt.conn), tt.conn === ra && (ra = 0));
      const Dt = Object.keys(Ob.M).find((jt => Ob.M[jt] === tt.phase)),
        Qt = 0 === tt.code ? "" : ` (code ${tt.code})`;
      console.info(`${SW} conn ${tt.conn}: ${null!==Dt&&void 0!==Dt?Dt:tt.phase}${Qt}, ${wD} raw messages so far`), (null === (qt = Da) || void 0 === qt ? void 0 : qt.conn) !== tt.conn || tt.phase !== Ob.M.Left && tt.phase !== Ob.M.Closed || PQ(null), Va !== tt.conn || tt.phase !== Ob.M.Left && tt.phase !== Ob.M.Closed || (Va = null, null === Da && null === Qa && KK.c.setGame(void 0));
      for (const Jt of [...ma]) try {
        Jt(tt.conn, tt.phase, tt.code)
      } catch (Ct) {
        (0, Mb.j)(Ct, `${SW} a connection listener threw`)
      }
    }
    const LC = 9e4,
      kC = 1e3;

    function fC() {
      (0, IK.t)(), pQ.forget(), null === Da && null === Qa || (0, Nd.f)(), queueMicrotask((() => {
        try {
          nJ()
        } catch (tt) {
          console.warn(`${SW} stopping before the reload threw`, tt)
        }(0, Vd.flushCrashReports)(Vj.c).then(Vj.h, Vj.h)
      }))
    }

    function wC() {
      const tt = qD;
      null === tt || tt.isStopped || null === oD || fD || !tt.hasPendingCommands() || tJ(tt, !1, "budget")
    }

    function AC(tt) {
      var jt;
      const bt = Da;
      tt.persisted || null === bt || (null === (jt = oD) || void 0 === jt ? void 0 : jt.conn) !== bt.conn || oD.left || bt.leave()
    }

    function tJ(tt, jt, dt) {
      let qt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Kt = fD;
      fD = !0;
      try {
        const Kt = tt.rings.net.cursor >= hW;
        Kt && "all" !== dt && !document.hidden && iJ("backlog", `a shown tab's net-in is ${tt.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(tt, jt, dt, qt) {
          var Kt, Wt, Dt, Qt;
          if (rQ) return !1;
          if (OJ(tt, bJ), rQ || tt.isStopped) return !1;
          VJ() && PD("modelsIn");
          TC(), XD = performance.now(), AD = null, ta = !1, (0, Xt.I)(), null === (Kt = OD) || void 0 === Kt || Kt.beforeFrame(), Jq(XD, tt), (0, Xt.A)(XD, dJ), kD = !0;
          const Ct = jt && JJ();
          let Jt;
          try {
            Jt = tt.frame(XD, Ct, dt)
          } finally {
            kD = !1
          }
          if (!Jt) return !1;
          ga.observe(null !== (Wt = null === (Dt = tt.lastHeader) || void 0 === Dt ? void 0 : Dt.chunksCancelled) && void 0 !== Wt ? Wt : 0);
          const Vt = tt.lastFrameKind,
            pt = (0, Qb.d)(Vt);
          (function(tt) {
            null !== gK && gK.afterFrame(performance.now(), tt)
          })(pt), null === (Qt = ya) || void 0 === Qt || Qt.frame(tt, XD, Vt), jt && (aQ = pt);
          pt && ((0, qb.d)(XD), qQ.frame(XD), JQ.end());
          if (null !== Fa) try {
            Fa.frameRan(tt, XD, performance.now(), Vt)
          } catch (nt) {
            FC(nt)
          }
          "drawn" === Vt && CJ() && function() {
            for (const tt of [...VK]) tt()
          }();
          tt.forEachNetOut(pJ);
          const It = oD;
          null !== AD && (null === It || void 0 === It ? void 0 : It.conn) === AD && IJ(It, bj.k);
          QJ(tt),
            function(tt) {
              const jt = 0 !== (tt.headerWord(Sb.I.LoadSteps) & Sb.S.JoinPreload);
              jt !== Ja && (Ja = jt, (0, Vd.setCrashAdPreload)(jt), (0, rd.P)())
            }(tt), jt && (! function(tt) {
              var jt, dt, qt;
              if (null === Da || !JJ()) return;
              const Kt = tt.headerWord(Sb.I.LoadSteps);
              null === dQ || WQ === Da && !dQ.frame(XD, 0 !== (Kt & Sb.U.TerrainDrawn)) || (dQ = null);
              if (0 === (Kt & Sb.S.PlayerBound)) return;
              const Wt = tt.lastHeader,
                Dt = !ea || 0 === (null === Wt || void 0 === Wt ? void 0 : Wt.renderPending);
              !wa && Dt && (wa = !0, performance.mark(GW));
              if (WQ === Da) return;
              const Qt = null !== (jt = null === Wt || void 0 === Wt ? void 0 : Wt.firstView) && void 0 !== jt ? jt : Ob.gb.NotYet;
              if (ea && Qt === Ob.gb.NotYet) return;
              if (fa && (!0 !== (null === (dt = (0, Et.k)()) || void 0 === dt ? void 0 : dt.isSessionLive) || !Dt)) return;
              var Ct;
              WQ = Da, JQ.shown(), ea && null !== Ta && function(tt, jt) {
                let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb.f;
                const dt = Array.from(jt).filter(Oq).slice(0, vq);
                if ("" === tt || 0 === dt.length) return;
                const qt = Mq(bt).filter((jt => jt.game !== tt));
                bt.setItem(Yq, [{
                  game: tt,
                  codes: dt
                }, ...qt].slice(0, Nq))
              }(Ta.game, null !== (Ct = tt.firstViewTerrainCodes()) && void 0 !== Ct ? Ct : []);
              const Jt = Da;
              if (setTimeout((() => {
                  Da === Jt && (0, Tt.o)()
                }), 0), null === (qt = xD) || void 0 === qt || qt.playable(), function() {
                  clearTimeout(nD), nD = setTimeout((() => {
                    EC() && HJ((tt => {
                      let {
                        prefetchWorldgenWorker: jt
                      } = tt;
                      jt()
                    }))
                  }), LW)
                }(), fa) return;
              fa = !0, qQ.shown(), performance.mark(UW), (0, UK.p)("render") && Promise.all([bt.e(91), bt.e(57)]).then((() => bt(5472))).then((tt => {
                let {
                  renderDebugPlayable: jt
                } = tt;
                jt()
              }), (tt => {
                console.warn("The render debug topic didn't load", tt)
              }));
              const Vt = Math.round(performance.now()),
                pt = tt.readViewQueuedPrograms();
              null !== pt && (0, Tt.w)("wasm_view_links", Vt, (0, ot.ub)(pt));
              const It = null === bQ || null === tQ ? 0 : Math.max(0, tQ - bQ),
                nt = null === bQ ? 0 : Math.max(0, Vt - bQ),
                rt = ea ? tt.readFirstViewWait(It, nt) : null;
              null !== rt && (0, Tt.v)(rt);
              if (ea && Qt !== Ob.gb.Drawn) {
                const jt = Qt === Ob.gb.HeldBackstop ? "held_draws" : "long",
                  {
                    cause: bt
                  } = DJ(tt);
                if (console.warn(`${SW} playable at ${Vt} ms on the first view's ${jt} backstop, ${bt}: it wasn't drawn whole in time`), (0, Tt.w)("wasm_view_backstop", Vt, `${jt}:${bt}`), "long" === jt) {
                  var it, Rt;
                  const jt = null !== (it = null === (Rt = Ta) || void 0 === Rt ? void 0 : Rt.game) && void 0 !== it ? it : "";
                  dQ = new vd.b((() => {
                    const {
                      cause: bt,
                      census: dt
                    } = DJ(tt);
                    (0, Vd.reportFirstViewNoTerrain)(jt, bt, dt, QD), (0, uj.t)("noTerrain")
                  }))
                }
              } else console.info(`${SW} playable at ${Vt} ms${ea?"":" (no renderer)"}`);
              setTimeout(Za, 0), (0, Lj.e)().catch((tt => {
                console.error(`${SW} item sprites didn't load, so item particles show the missing texture`, tt)
              })), Lq.b.warm()
            }(tt), pt && null !== Da && 0 !== (tt.headerWord(Sb.I.LoadSteps) & Sb.U.MeshLanded) && (DQ = Da), (0, kq.f)(null !== Da && DQ === Da && WQ !== Da), (0, kq.h)(null !== Da));
          (0, Xb.L)(tt, {
            worldgen: iD,
            mesh: zD
          }),
          function(tt) {
            tt.forEachEvent(pq);
            for (const jt of Vq) try {
              (0, Wq.e)(jt)
            } catch (nt) {
              if ((0, Mb.f)(nt)) {
                tt.crashOn(Xb.j, nt);
                break
              }
              console.error(`${aq} an input action listener threw`, nt)
            }
            Vq.length = 0
          }(tt), qt && (0, ab.d)();
          return !tt.isStopped
        }(tt, jt, "all" === dt || Kt, qt)
      } finally {
        fD = Kt, Kt || (ED = performance.now(), hQ())
      }
    }

    function jJ(tt) {
      console.error(`${SW} a frame-start listener threw`, tt)
    }

    function bJ() {
      var tt, jt, bt, dt;
      null === (tt = MD) || void 0 === tt || tt.drain(kW, fW), null === (jt = eD) || void 0 === jt || jt.drain(kW), null === (bt = UD) || void 0 === bt || bt.drain(performance.now()), ha(kW), null === (dt = sD) || void 0 === dt || dt.drain()
    }

    function dJ(tt) {
      console.error(`${SW} a before-frame listener threw`, tt)
    }

    function qJ(tt) {
      var jt, bt;
      const dt = qD;
      if (null === dt) return;
      if (dt.isStopped || rQ || (0, IK.e)()) return void qQ.shown();
      const qt = qQ.end(tt, performance.now());
      if (null === qt) return;
      const {
        cause: Kt,
        census: Wt,
        loadSteps: Dt
      } = DJ(dt), Qt = {
        cause: Kt,
        bound: 0 !== (Dt & Sb.S.PlayerBound),
        preload: 0 !== (Dt & Sb.S.JoinPreload),
        startupLoaded: JJ(),
        renderPending: null !== (jt = null === (bt = dt.lastHeader) || void 0 === bt ? void 0 : bt.renderPending) && void 0 !== jt ? jt : 0,
        wait: dt.readFirstViewWait(0, 0),
        canvasEmpty: null !== Ea && (0, Od.g)(Ea.canvas)
      };
      Qt.bound && null === Qt.wait && console.warn(`${SW} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Vd.reportFirstViewUnshown)(KQ, qt, Qt, Wt, QD), "hidden" !== tt && "pagehide" !== tt || (0, Vd.flushCrashReports)(Vj.c)
    }

    function KJ() {
      document.hidden ? (CQ = !0, qJ("hidden")) : qQ.pageShown(performance.now())
    }

    function WJ() {
      qJ(document.hidden ? "hidden" : "pagehide")
    }

    function DJ(tt) {
      const jt = (0, Et.k)(),
        bt = (0, Et.u)(),
        dt = null === jt || null === bt ? null : bt.readDrawCensus(jt.api),
        qt = tt.headerWord(Sb.I.LoadSteps);
      return {
        cause: (0, vd.g)(qt, dt),
        census: dt,
        loadSteps: qt
      }
    }
    const aJ = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function QJ(tt) {
      var jt;
      if (fa) return;
      if (null === tQ && JJ() && (tQ = performance.now()), null === Da || 0 === (tt.headerWord(Sb.I.LoadSteps) & Sb.S.PlayerBound) ? bQ = null : bQ ??= performance.now(), null === Qa && null === Da) return;
      null === tQ || jQ || (jQ = !0, (0, Tt.w)("wasm_startup_loaded", tQ));
      let bt = 0;
      null !== Da ? bt = -1 : !0 === (null === (jt = va) || void 0 === jt ? void 0 : jt.activated) && (bt = ~Sb.U.TerrainDrawn);
      const dt = tt.headerWord(Sb.I.LoadSteps) & bt & ~Aa;
      if (0 === dt) return;
      Aa |= dt;
      const qt = performance.now();
      var Kt, Wt, Dt;
      0 !== (dt & Sb.U.PlayerChunk) && (qQ.playerChunk(qt, document.hidden), KQ = null !== (Kt = null !== (Wt = null === (Dt = Ta) || void 0 === Dt ? void 0 : Dt.game) && void 0 !== Wt ? Wt : Ca) && void 0 !== Kt ? Kt : "", (0, Vd.warmCrashCounts)());
      for (const [Qt, Ct] of Object.entries(aJ)) 0 !== (dt & Sb.U[Qt]) && (0, Tt.w)(Ct, qt)
    }

    function CJ() {
      return ea && JJ()
    }

    function JJ() {
      return GD && VJ()
    }

    function VJ() {
      return null === MD || MD.startupDone
    }

    function pJ(tt, jt) {
      const bt = oD;
      (null === bt || void 0 === bt ? void 0 : bt.conn) === tt ? IJ(bt, jt) : da++
    }

    function IJ(tt, jt) {
      const {
        ws: bt
      } = tt;
      return bt.readyState === WebSocket.OPEN ? (bt.send(jt), !0) : bt.readyState === WebSocket.CONNECTING && tt.pendingBytes + jt.byteLength <= XW ? (tt.pending.push(jt.slice()), tt.pendingBytes += jt.byteLength, !0) : (da++, !1)
    }

    function TJ() {
      return null !== Da && CJ()
    }

    function nJ() {
      var tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot;
      rQ = !0, QQ.stop(), JQ.end(), (0, xK.endLookDebugTake)(), gK = null, nC(), (0, Xt.H)().unlockPointer(), (0, Xt.D)(null), null === (tt = SD) || void 0 === tt || tt(), SD = null, null === (jt = (0, Et.u)()) || void 0 === jt || jt.followCursorAim(null), (0, ab.D)(), (0, Et.g)(), aD.stop(), null === (bt = La) || void 0 === bt || bt(), La = null, null === (dt = ka) || void 0 === dt || dt(), ka = null, null === (qt = Fa) || void 0 === qt || qt.stop(), Fa = null, (0, Sd.m)(null), null === (Kt = rD) || void 0 === Kt || Kt(), rD = null, null === (Wt = iD) || void 0 === Wt || Wt.stop(), iD = null, null === (Dt = zD) || void 0 === Dt || Dt.stop(), zD = null, null !== (Qt = WD) && void 0 !== Qt && null !== (Ct = Qt.textures) && void 0 !== Ct && Ct.assets && (0, bK.h)(null), null === (Jt = WD) || void 0 === Jt || Jt.stop(), WD = null, DD = null;
      const rt = lD;
      lD = null, rt && (rt.stop(), vJ(rt)), null === (Vt = eD) || void 0 === Vt || Vt.dispose(), eD = null, null === (pt = UD) || void 0 === pt || pt.dispose(), UD = null, MD = null, null === (It = cD) || void 0 === It || It(), cD = null, null === (Tt = vD) || void 0 === Tt || Tt(), vD = null, null !== LD && (clearTimeout(LD), LD = null), null === (nt = OD) || void 0 === nt || nt.stop(), OD = null, mQ(), KK.c.release(), QC();
      const it = sD;
      sD = null;
      try {
        null === it || void 0 === it || it.dispose()
      } catch (Rt) {
        console.warn(`${SW} the sky's images didn't release`, Rt)
      }(0, fq.h)(null), null === (ot = bD) || void 0 === ot || ot.pagePreviews().endSession(null === (0, Uj.s)())
    }

    function oJ(tt, jt) {
      var bt, dt;
      const qt = null !== (bt = null === (dt = lD) || void 0 === dt ? void 0 : dt.details()) && void 0 !== bt ? bt : {},
        Kt = tt.site === HW || tt.site === cW || tt.site === Vd.RENDER_RELOAD_SITE || tt.site === sW ? tt.error instanceof WebAssembly.RuntimeError || tt.error instanceof xb.d : !(0, ub.o)(tt.error) && (0, Xb.I)(tt);
      Kt && tt.error instanceof Error && (0, Uj.V)(tt.error);
      const Wt = Kt || tt.site === Xb.x ? (0, Vd.readTrap)(tt.error) : null,
        Dt = null !== Wt && (0, cb.f)(Wt.kind, Wt.refusedBytes) ? Wt.refusedBytes : 0,
        Qt = (0, Dd.o)(),
        Ct = null === BD ? (0, Eq.t)(function() {
          try {
            return (0, Uj.x)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Dt, Qt) : BD.ceilingMayRefuse(Dt, Qt),
        Jt = Dt > 0 && !Ct && HC() && !(0, IK.e)() ? (0, Dd.q)() : void 0;
      var Vt;
      if (nJ(), (0, IK.e)()) return pQ.releaseNow(), console.warn(`${SW} the session stopped at ${tt.site} as the page reloads`, tt.error), void((0, ub.o)(tt.error) || (null === (Vt = tt.header) || void 0 === Vt ? void 0 : Vt.lastError) === Ob.R.CoreBusy || (0, Vd.reportStoppedCore)(tt, jt, Wt, {
        memoryDetails: qt,
        memoryStep: Jt
      }));
      (0, Vd.showCrash)(tt, jt, Wt, {
        memoryDetails: qt,
        memoryStep: Jt
      })
    }

    function rJ(tt) {
      var jt, bt;
      let {
        text: dt,
        reload: qt,
        stillBlocked: Kt
      } = tt;
      if (oQ) return;
      oQ = !0, (0, rd.Y)(), null === (jt = Sa) || void 0 === jt || jt.abort(), Sa = null, KK.c.release();
      const Wt = IQ ? null !== (bt = dt.cancel) && void 0 !== bt ? bt : "general:back" : null;
      !async function(tt, jt, bt) {
        let dt = tt;
        for (; await Mj(dt) && jt;) {
          if (null === bt || pb(!1) || pb(!0)) return void(0, Vj.h)();
          dt = bt
        }
        IQ && (0, Vj.d)("/")
      }({
        ...dt,
        cancel: Wt
      }, qt, null === Kt ? null : {
        ...Kt,
        cancel: Wt
      })
    }

    function iJ(tt, jt) {
      const bt = performance.now();
      return !(bt - ja[tt] < EW) && (ja[tt] = bt, console.warn(`${SW} ${jt}`), !0)
    }

    function RJ(tt) {
      const {
        input: jt,
        net: bt,
        worker: dt
      } = tt.rings, qt = tt.optionsDropped, Kt = jt.dropped + qt + bt.dropped + dt.dropped + da;
      Kt !== ba && iJ("dropped", `${Kt} records dropped so far (input ${jt.dropped}, options ${qt}, net ${bt.dropped}, worker ${dt.dropped}, net-out ${da})`) && (ba = Kt)
    }

    function zJ() {
      var tt, jt;
      const bt = (0, od.e)();
      if (null === bt) return null;
      const dt = (0, Yd.k)(bt);
      return {
        ...dt,
        horizontal: Math.min(dt.horizontal, null !== (tt = null === (jt = lD) || void 0 === jt ? void 0 : jt.shedDistanceInUse()) && void 0 !== tt ? tt : 1 / 0)
      }
    }
    const lJ = new WeakSet;

    function BJ(tt) {
      var jt, bt;
      return {
        samples: ea ? Xa : null,
        sunShadows: tt,
        renderDistance: null !== (jt = null === (bt = zJ()) || void 0 === bt ? void 0 : bt.horizontal) && void 0 !== jt ? jt : null
      }
    }

    function YJ(tt) {
      Ca = tt, (0, rd.P)()
    }

    function NJ() {
      var tt, jt, bt;
      const dt = zJ();
      return {
        ...null === (tt = lD) || void 0 === tt ? void 0 : tt.pageKillSnapshot(),
        renderDistance: null !== (jt = null === dt || void 0 === dt ? void 0 : dt.horizontal) && void 0 !== jt ? jt : null,
        renderDistanceVertical: null !== (bt = null === dt || void 0 === dt ? void 0 : dt.vertical) && void 0 !== bt ? bt : null,
        chunkCap: YD,
        budgetBasis: ND,
        renderBackend: (0, IK.K)(),
        adPreload: Ja,
        ...(0, Rd.d)(Ca)
      }
    }

    function vJ(tt) {
      var jt;
      console.info(`${SW} wasm memory at the session's end`, tt.details());
      const {
        wasmMainMiB: bt,
        wasmWorkersMiB: dt,
        peakStoredChunks: qt
      } = tt.pageKillSnapshot(), Kt = navigator.deviceMemory;
      (0, Eb.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: bt,
        wasmWorkersMiB: dt,
        peakStoredChunks: qt
      }, {
        client: "wasm",
        renderBackend: null !== (jt = (0, IK.K)()) && void 0 !== jt ? jt : "none",
        os: (0, zd.getOperatingSystem)(),
        deviceMemory: String(null !== Kt && void 0 !== Kt ? Kt : "unreported")
      })
    }

    function OJ(tt, jt) {
      if (!tt.isStopped) try {
        jt()
      } catch (bt) {
        tt.crash(Xb.y, bt)
      }
    }

    function SJ() {
      return RD ??= bt.e(84).then((() => bt(55073))).catch((tt => {
        throw RD = null, tt
      })), RD
    }
    async function MJ() {
      const {
        createWorldgenWorker: tt,
        worldgenWorkerReady: jt
      } = await SJ();
      return await jt(), tt
    }

    function HJ(tt) {
      var jt;
      null === (jt = RD) || void 0 === jt || jt.then(tt, (() => {}))
    }

    function cJ() {
      return performance.now() - Math.max(ED, FD) >= FW
    }

    function sJ(tt) {
      const jt = document.hidden || yD ? "all" : "budget";
      yD = !0;
      const bt = tJ(tt, !1, jt);
      var dt;
      bt && (RJ(tt), null === (dt = lD) || void 0 === dt || dt.afterFrame());
      return bt
    }

    function mJ(tt) {
      tt.isStopped || 0 === tt.rings.net.cursor || cJ() && !sJ(tt) || tt.rings.net.cursor > 0 && performance.now() - FD >= FW / 2 && function(tt) {
        LD ??= setTimeout((() => {
          LD = null, mJ(tt)
        }), FW)
      }(tt)
    }

    function eJ(tt, jt) {
      return async function(tt, jt, bt) {
        let {
          stop: dt,
          stillWanted: qt,
          beforeReload: Kt
        } = bt;
        const Wt = await (0, Bq.i)(tt, {
          stillWanted: qt,
          beforeReload: async () => {
            dt(), await Promise.all([(0, Vd.flushCrashReports)(Vj.c), null === Kt || void 0 === Kt ? void 0 : Kt()])
          },
          reload: Vj.h
        });
        return Wt || jt(), Wt
      }(tt, jt, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: nJ
      })
    }
    let UJ = !1;

    function GJ() {
      return UJ = !0, async function(tt, jt, dt) {
        const {
          gamePackSource: qt
        } = await bt.e(132).then((() => bt(42875)));
        await PC.packStep(tt, ((bt, dt) => bt.packForGame(tt, qt(jt), dt)), dt)
      }(...arguments)
    }

    function xJ(tt) {
      ! function(tt, jt) {
        tt((tt => {
          null === tt || void 0 === tt || tt.subscribe((tt => {
            let {
              pack: bt,
              gameSource: dt
            } = tt;
            jt(null === dt || null === bt ? null : {
              pack: bt,
              source: "" === dt ? null : dt
            })
          }))
        }))
      }(xC, tt)
    }
    let hJ = !1,
      ZJ = null,
      PJ = !1,
      uJ = !1;

    function gJ() {
      var tt;
      hJ || (hJ = !0, Oj = (tt, jt) => (0, rj.D)(ij.g.get().getCurrentLanguageCode(), tt, jt), NQ("play", Cj), (0, pt.r)(new bV), Dt.gameBridge.attach(tj), kJ().catch((() => {})), (0, Et.w)((tt => {
        lj(tt.setTextHost)
      })), tt = FJ, Ma.add(tt), function(tt) {
        for (const jt of hD) tt(jt);
        ZD.add(tt)
      }((tt => {
        EJ(XJ[tt])
      })))
    }
    const XJ = {
      booted: Kt.k.INITIALISE_NOA,
      texturesIn: Kt.k.REGISTRATION,
      modelsIn: Kt.k.SETUP_LIFEFORMS
    };

    function EJ(tt) {
      Qt.k.kC("matchmakeAndPlayStepCompleted", {
        step: tt,
        totalSubSteps: 1
      })
    }

    function FJ(tt) {
      if (!PJ) return;
      const {
        gameNameWithVariation: jt,
        lobbyName: bt
      } = (0, pt.e)();
      if (tt.code === dt.b.serverUpdating.code) return (new bV).leaveLive(), void LJ(jt, bt);
      ht.c.leftGame(jt, tt.code), Qt.k.kC("unwantedLeftGame", {
        reason: yJ(tt),
        requiresRefresh: tt.requiresRefresh,
        canReconnect: null !== tt.reconnect,
        automaticallyReconnect: tt.reconnecting,
        canPlayAgain: tt.canPlayAgain,
        gameNameWithVariation: jt,
        lobbyName: bt
      }), (new bV).leaveLive()
    }

    function yJ(tt) {
      return null !== tt.reasonKey ? {
        translationKey: tt.reasonKey
      } : "gameOrPluginKick" === tt.name ? (0, Hj.c)(tt.reason) : `You have disconnected from the server.\n${tt.reason}`
    }

    function LJ(tt, jt) {
      var dt;
      dt = (0, Ct.A)(tt, jt), Promise.resolve().then((() => bt(1600))).then((tt => {
        let {
          navigatePreserveSearch: jt
        } = tt;
        jt(dt)
      })).catch((tt => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", tt), (0, Vj.d)(dt)
      }))
    }

    function kJ() {
      return ZJ ??= Promise.all([bt.e(85), bt.e(89), bt.e(86), bt.e(87), bt.e(88), bt.e(105), bt.e(102), bt.e(307), bt.e(127), bt.e(281), bt.e(255), bt.e(247), bt.e(55)]).then((() => bt(42835))).then((tt => {
        try {
          tt.attachPlayGameSources()
        } catch (jt) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", jt),
            function(tt) {
              pD.then((jt => {
                null === jt || jt.isStopped || rQ ? console.warn(`${SW} the play sources threw as they attached, after the client stopped`, tt) : oJ({
                  site: sW,
                  error: tt,
                  header: null
                }, QD)
              }))
            }(jt), jt
        }
      }), (tt => {
        throw ZJ = null, new Et.e(tt)
      })), ZJ
    }
    async function fJ(tt, jt) {
      gJ(), UJ = !0, PJ = !0;
      let bt = {
          place: tt.place,
          matchedAt: tt.matchedAt
        },
        Wt = tt.place.gameNameWithVariation;
      const Dt = (0, Vt.d)();
      let Qt = null;
      const Ct = await MQ({
        matchmake: async () => {
          let jt = bt;
          if (bt = null, null === jt) {
            const bt = await tt.rematch();
            if (bt.isError()) throw Qt = bt.asError().forward(), new Error(bt.asError().message);
            jt = {
              place: bt.getValue(),
              matchedAt: performance.now()
            }
          }
          Wt = jt.place.gameNameWithVariation, await (0, nt.c)();
          return {
            target: await (0, qj.f)(tt.userContext, jt.place, hC(), Dt),
            matchedAt: jt.matchedAt,
            freshMs: qj.b
          }
        },
        pageReady: kJ,
        onFailure: (tt, jt) => {
          null === Qt && function(tt, jt) {
            (0, Vd.reportPageJoinFailure)(tt, QD, jt)
          }(tt, {
            sinceJoinStartMs: jt,
            game: Wt
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => tt.userContext.invalidateTrafficCode(),
        signal: jt
      });
      switch (Ct.kind) {
        case "joined":
          if (Dt) {
            setTimeout((() => {
              et.ready()
            }), 0);
            const {
              game: tt
            } = Ct;
            (0, Vt.m)((() => {
              tt.endJoinAd() && ((0, Tt.r)(), et.adEnded())
            }))
          }
          return uJ || (uJ = !0, (0, Gt.b)()), PJ ? (EJ(Kt.k.CONNECT_TO_GAME_SERVER), EJ(Kt.k.SHADER_PACK), function() {
            var tt, jt;
            return null !== (tt = null === (jt = xD) || void 0 === jt ? void 0 : jt.runsInJoinedGame()) && void 0 !== tt && tt
          }() && (0, Ut.f)(tt.userContext, Wt).catch((tt => {
            console.error("Failed to report the shader pack session", tt)
          })), function() {
            const tt = function() {
              var tt, jt;
              return null !== (tt = null === (jt = xD) || void 0 === jt ? void 0 : jt.couldntRunInJoinedGame()) && void 0 !== tt ? tt : null
            }();
            null !== tt && (0, Ut.e)(tt)
          }(), qt.b.value(void 0)) : jV("The server ended the game as it joined");
        case "failed":
          if (!Ct.reloading) {
            if (null !== Qt) return Qt;
            if ((Ct.error instanceof bj.l || Ct.error instanceof bj.b) && Ct.error.code === dt.b.serverUpdating.code) {
              if (jt.aborted) return jV("Left the game while it loaded");
              const {
                gameNameWithVariation: tt,
                lobbyName: bt
              } = (0, pt.e)();
              return LJ(tt, bt), jV("The server is updating")
            }
            return Ct.error instanceof Jj.e ? qt.b.errorWithCode(Ct.error.messageKey, Kt.k.SHADER_PACK, {
              severity: "medium"
            }) : qt.b.errorWithCode(function(tt) {
              if (tt instanceof bj.u || tt instanceof ut.g) return tt.message;
              if (wJ(tt)) return (0, jj.j)(tt.code, tt.serverText);
              return jj.e
            }(Ct.error), Kt.k.CONNECT_TO_GAME_SERVER, {
              error: AJ(Ct.error) ? Ct.error : void 0,
              severity: tV(Ct.error),
              gameServerUnreachable: (0, dj.d)(Ct.error),
              joinFailure: (0, dj.j)(Ct.error),
              rematch: (0, Zt.b)(Ct.error),
              gameRefused: (0, Pt.e)(Ct.error)
            })
          }
          return jV("Reloading into the new build");
        case "stopped":
          return jV("The game client stopped, and shows why");
        case "Gt":
          return jV("Left the game while it loaded")
      }
    }

    function wJ(tt) {
      return tt instanceof bj.l || tt instanceof bj.b && "attach" !== tt.stage
    }

    function AJ(tt) {
      return !(tt instanceof bj.u) && !wJ(tt) && void 0 === (0, dj.d)(tt)
    }

    function tV(tt) {
      return wJ(tt) ? tt instanceof bj.b && (0, jj.f)(tt.code).requiresRefresh ? "medium" : "low" : AJ(tt) || tt instanceof bj.u ? "medium" : "low"
    }

    function jV(tt) {
      return qt.b.errorWithCode(tt, Kt.k.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Gt: !0
      })
    }
    class bV {
      leave(tt) {
        if ((0, gt.b)()) {
          var jt, bt;
          if ((0, Wt.e)()) return;
          (0, It.e)(!0 === (null === (jt = (0, gt.k)()) || void 0 === jt || null === (bt = jt.currentViewer) || void 0 === bt ? void 0 : bt.unsavedChanges), tt)
        } else this.leaveLive()
      }
      leaveLive() {
        var tt;
        UJ && (null === (tt = hC()) || void 0 === tt || tt.endGamePack());
        if (!PJ) return;
        PJ = !1, (0, xt.e)();
        try {
          var jt;
          null === (jt = (0, Et.u)()) || void 0 === jt || jt.clearWasmCameraScreen()
        } catch (dt) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", dt)
        }
        const {
          gameNameWithVariation: bt
        } = (0, pt.e)();
        try {
          XQ()
        } finally {
          (0, pt.s)({
            websocketUrl: null
          }), Qt.k.kC("leaveGame", {
            gameNameWithVariation: bt
          }), (0, Jt.L)()
        }
      }
      isReplay() {
        return (0, gt.b)()
      }
    }
  },
  42779: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      i: () => dt,
      l: () => Dt,
      o: () => Wt
    });
    const dt = 12e4,
      qt = 3e4,
      Kt = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: tt => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", tt), () => {
          document.removeEventListener("visibilitychange", tt)
        })
      };

    function Wt(tt) {
      return `it sent no start within ${Math.round(tt)} ms`
    }
    class Dt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kt;
        this.timeoutMs = tt, this.onTimeout = jt, this.now = bt, this.visibility = dt, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = dt.listen((() => {
          this.onVisibility()
        })), dt.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const tt = this.step;
        return null === tt ? 0 : Math.min(this.now() - tt.at, tt.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const tt = this.timeoutMs - this.counted;
        if (tt <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const jt = Math.min(tt, 5e3);
        this.step = {
          at: this.now(),
          ms: jt
        }, this.arm(jt, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(tt, jt) {
        this.timer = setTimeout((() => {
          this.timer = null, jt()
        }), tt)
      }
    }
  },
  41219: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt
    });
    var dt = bt(348),
      qt = bt(1076);
    const Kt = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Wt = new Set(["creativeFlat", "skyGrid"]);

    function Dt(tt) {
      const jt = (0, dt._b)(tt);
      return "greenville" === jt ? !(0, dt.Tb)(tt) : "classic" !== jt ? Kt.has(jt) : !(0, qt.m)(tt) && !Wt.has((0, dt.Tb)(tt))
    }
  },
  39216: (tt, jt, bt) => {
    function dt(tt) {
      return "string" !== typeof tt || 2 !== tt.length && ":" !== tt[2] ? null : tt[0] + tt[1]
    }
    bt.d(jt, {
      A: () => rt,
      E: () => nt,
      e: () => ot,
      h: () => Bt,
      k: () => lt,
      o: () => Yt,
      q: () => Dt,
      u: () => Wt,
      v: () => Kt,
      y: () => Qt
    });
    const qt = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Kt(tt) {
      if (function(tt) {
          for (let jt = 0; jt < qt.length; jt++)
            if (tt === qt[jt]) return !0;
          return !1
        }(tt)) return !1;
      const jt = dt(tt);
      return "op" === jt || "ep" === jt || "wi" === jt || "pp" === jt || "fp:call" === tt || "fp:t" === tt
    }

    function Wt(tt) {
      return "fp" === dt(tt) && !Kt(tt)
    }

    function Dt(tt) {
      if ("string" !== typeof tt) return !1;
      return "o" === tt[0] && "p" === tt[1] && (2 === tt.length || ":" === tt[2]) || "fp:call" === tt || "2" === tt || "t" === tt || "a" === tt
    }

    function Qt(tt, jt) {
      return `~${function(tt){return tt.length<2?tt:":"===tt[1]?tt[0]:tt[0]+tt[1]}(jt)}~${tt}`
    }
    const Ct = 200;

    function Jt(tt) {
      let jt = tt.length - 1;
      for (let bt = 0; bt < 2; bt++) {
        const bt = jt;
        for (; jt >= 0 && tt[jt] >= "0" && tt[jt] <= "9";) jt--;
        if (jt < 0 || jt === bt || ":" !== tt[jt]) return -1;
        jt--
      }
      return jt + 1
    }

    function Vt(tt) {
      return "unknown" === tt || Jt(tt) >= 0
    }

    function pt(tt, jt) {
      return tt[jt] >= "\ud800" && tt[jt] <= "\udbff" && jt + 1 < tt.length && tt[jt + 1] >= "\udc00" && tt[jt + 1] <= "\udfff" ? 2 : 1
    }

    function It(tt, jt, bt) {
      return 2 === bt ? 4 : tt[jt] <= "\x7f" ? 1 : tt[jt] <= "\u07ff" ? 2 : 3
    }

    function Tt(tt, jt, bt) {
      let dt = 0;
      for (; dt < jt;) {
        const jt = pt(tt, dt),
          qt = It(tt, dt, jt);
        if (qt > bt) break;
        bt -= qt, dt += jt
      }
      return dt
    }

    function nt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof tt || tt.length > Ct || !Vt(tt)) return "t";
      let bt = 2;
      for (let Dt = 0; Dt < tt.length;) {
        const jt = pt(tt, Dt);
        bt += It(tt, Dt, jt), Dt += jt
      }
      if (bt <= jt) return `t ${tt}`;
      const dt = Jt(tt),
        qt = jt - 2 - (tt.length - dt);
      if (qt < 0) return "t";
      const Kt = Tt(tt, dt, qt);
      let Wt = "t ";
      for (let Dt = 0; Dt < Kt; Dt++) Wt += tt[Dt];
      for (let Dt = dt; Dt < tt.length; Dt++) Wt += tt[Dt];
      return Wt
    }
    const ot = 62;

    function rt(tt) {
      let jt = "so:";
      const bt = Tt(tt, tt.length, ot - jt.length);
      for (let dt = 0; dt < bt; dt++) jt += tt[dt];
      return jt
    }
    const it = "BABYLON ",
      Rt = "DECODE ",
      zt = "BABYLON@ ";

    function lt(tt) {
      return rt(it + tt)
    }

    function Bt(tt, jt) {
      return rt(zt + tt + " " + jt)
    }

    function Yt(tt) {
      return rt(Rt + tt)
    }
  },
  42714: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    const dt = {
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
  40235: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(2395);
    const qt = ["none", "idle", "now"];

    function Kt() {
      const tt = () => (0, dt.H)();
      return {
        memoryBytes: () => (0, dt.x)().buffer.byteLength,
        reserveUpFront: jt => tt().cJ(jt),
        reserveAhead: jt => tt().HJ(jt),
        setCeiling: jt => {
          tt().sJ(jt)
        },
        lowWater: () => qt[tt().MJ()] ?? "none",
        stats: () => function(tt) {
          const jt = new Uint32Array((0, dt.x)().buffer, tt, 17),
            bt = tt => jt[tt] ?? 0,
            qt = tt => ({
              upFront: bt(tt),
              ahead: bt(tt + 1),
              onDemandInFrame: bt(tt + 2),
              onDemand: bt(tt + 3)
            });
          return {
            memoryBytes: bt(0),
            initialBytes: bt(1),
            liveBytes: bt(2),
            peakLiveBytes: bt(3),
            headroomBytes: bt(4),
            unusedBytes: bt(5),
            ceilingBytes: bt(6),
            reservesRefused: bt(7),
            grows: qt(8),
            grownBytes: qt(12),
            allocationsRefused: bt(16)
          }
        }(tt().mJ()),
        takeBallast: () => tt().eJ(),
        takePressure: () => tt().UJ()
      }
    }
  },
  5970: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      f: () => Wt,
      g: () => dt,
      i: () => nt,
      l: () => Vt,
      m: () => qt,
      q: () => Kt,
      u: () => Ct,
      w: () => Jt,
      x: () => pt
    });
    const dt = 5;

    function qt(tt) {
      return tt === dt
    }

    function Kt(tt) {
      return [...tt.features]
    }
    const Wt = 262144,
      Dt = 256,
      Qt = 256;

    function Ct(tt) {
      if ("object" !== typeof tt || null === tt || Array.isArray(tt)) return "The pack has no files.";
      const jt = [];
      for (const [bt, dt] of Object.entries(tt)) {
        if ("string" !== typeof dt) return `${bt} isn't text.`;
        jt.push({
          path: bt,
          source: dt
        })
      }
      return jt.sort(((tt, jt) => Vt(tt.path, jt.path))),
        function(tt) {
          if (0 === tt.length) return "The pack has no .wgsl files.";
          if (tt.length > Dt) return `The pack has more than ${Dt} .wgsl files.`;
          const jt = new Set;
          for (const {
              path: bt
            }
            of tt) {
            const tt = It(bt);
            if (null !== tt) return tt;
            if (jt.has(bt)) return `The pack has two files at ${bt}.`;
            jt.add(bt)
          }
          return pt(tt) > Wt ? `The pack's .wgsl files are over ${Wt/1024} KB in total.` : null
        }(jt) ?? jt
    }

    function Jt(tt) {
      const jt = {};
      for (const bt of tt) jt[bt.path] = bt.source;
      return jt
    }

    function Vt(tt, jt) {
      return tt < jt ? -1 : tt > jt ? 1 : 0
    }

    function pt(tt) {
      const jt = new TextEncoder;
      let bt = 0;
      for (const {
          source: dt
        }
        of tt) bt += jt.encode(dt).byteLength;
      return bt
    }

    function It(tt) {
      if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
      if (tt.length > Qt) return `A file path is over ${Qt} characters.`;
      if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
      return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
    }
    const Tt = /^(.*)\[rot\[([1-4])$/;

    function nt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const dt = new Map;
      jt.forEach(((tt, jt) => {
        let {
          numAnimStates: bt,
          animStartIdx: qt
        } = tt;
        for (let Kt = 1; Kt < bt; Kt++) dt.set(qt + Kt - 1, jt)
      }));
      const qt = Object.entries(tt),
        Kt = new Map;
      for (const [nt, ot] of qt) {
        const tt = Tt.exec(nt);
        "1" === tt?.[2] && Kt.set(tt[1], ot + 1)
      }
      const Wt = tt => {
          const jt = Tt.exec(tt);
          return jt && Kt.has(jt[1]) ? {
            root: jt[1],
            rotation: Number(jt[2]) - 1
          } : null
        },
        Dt = new Set(qt.map((tt => {
          let [jt] = tt;
          return Wt(jt)?.root ?? jt
        }))),
        Qt = (tt, bt) => {
          const dt = tt.replace(/_?0$/, "");
          return (jt[bt]?.numAnimStates ?? 0) > 1 && !Dt.has(dt) ? dt : tt
        },
        Ct = new Map;
      for (const [Tt, nt] of qt) Ct.set(nt, Qt(Wt(Tt)?.root ?? Tt, nt));
      const Jt = qt.reduce(((tt, jt) => {
          let [, bt] = jt;
          return Math.max(tt, bt + 1)
        }), 0),
        Vt = Array.from({
          length: Jt
        }, ((tt, jt) => ({
          id: jt + 1,
          rotation: 0
        }))),
        pt = new Map,
        It = new Map;
      for (const [Tt, nt] of qt) {
        const tt = Wt(Tt),
          jt = dt.get(nt);
        if (void 0 !== jt) {
          const bt = Ct.get(jt);
          It.set(Tt, {
            name: Tt,
            texture: bt,
            kind: "frame"
          }), tt && !It.has(tt.root) && It.set(tt.root, {
            name: tt.root,
            texture: bt,
            kind: "frame"
          });
          continue
        }
        const bt = Ct.get(nt),
          qt = tt?.root ?? Tt;
        if (bt !== qt && It.set(qt, {
            name: qt,
            texture: bt,
            kind: "frame"
          }), tt) {
          const jt = Kt.get(tt.root);
          Vt[nt] = {
            id: jt,
            rotation: tt.rotation
          }, pt.set(bt, jt), It.set(Tt, {
            name: Tt,
            texture: bt,
            kind: "rotation"
          })
        } else pt.set(bt, nt + 1)
      }
      for (const Tt of pt.keys()) It.delete(Tt);
      for (const [Tt, nt] of bt) {
        const tt = pt.get(nt);
        void 0 === tt || pt.has(Tt) || (pt.set(Tt, tt), It.delete(Tt))
      }
      return {
        named: [...pt].sort(((tt, jt) => {
          let [bt] = tt, [dt] = jt;
          return bt < dt ? -1 : bt > dt ? 1 : 0
        })).map((tt => {
          let [jt, bt] = tt;
          return {
            name: jt,
            id: bt
          }
        })),
        aliases: [...It.values()],
        layers: Vt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);