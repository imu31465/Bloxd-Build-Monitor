export const id = 76;
export const ids = [76, 138, 139, 159];
export const modules = {
  41400: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      f: () => aX
    });
    const fX = "The world isn't loaded, so no blocks can be seen.",
      aX = "The world isn't loaded, so nothing in it can be seen."
  },
  5429: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX
    });
    var fX = CX(23),
      aX = CX(27),
      nX = CX(1385),
      AX = CX(3947);
    const oX = 3e4,
      iX = 1e3;

    function LX() {
      return "visible" === document.visibilityState && "inGame" === fX.d.get("gameState") && (0, nX.r)()
    }

    function cX(XX, RX) {
      (0, AX.t)() || function(XX, RX, CX) {
        let fX = 0;
        const aX = setInterval((() => {
          RX() && (fX += iX, fX >= XX && (clearInterval(aX), CX()))
        }), iX)
      }(oX, LX, (() => {
        RX().then((() => {
          XX(`saved for the player after ${oX/1e3} s of play`), (0, AX.G)(), aX.j.ed("chat", {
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
  35349: (XX, RX, CX) => {
    function fX(XX, RX) {
      return 0 === XX.length ? 0 : XX[Math.min(XX.length - 1, Math.floor(RX * XX.length))]
    }

    function aX(XX) {
      return XX.toFixed(1)
    }
    CX.d(RX, {
      d: () => aX,
      g: () => fX
    })
  },
  39469: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => LX,
      e: () => cX,
      f: () => uX,
      h: () => TX,
      l: () => QX
    });
    var fX = CX(5429),
      aX = CX(35349),
      nX = CX(3947);
    const AX = 20,
      oX = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "dh", "jobMs"];

    function iX(XX) {
      return [...XX].sort(((XX, RX) => XX - RX))
    }
    const LX = [];

    function cX(XX, RX, CX) {
      return `${XX},${RX},${CX}`
    }
    class dX {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(XX, RX) {
        var CX;
        const fX = null !== (CX = this.pending.get(XX)) && void 0 !== CX ? CX : [];
        fX.push({
          editAt: RX,
          meshJobId: 0
        }), this.pending.set(XX, fX)
      }
      frame(XX) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, XX - this.lastFrameAt)), this.lastFrameAt = XX, this.frames++, XX - this.windowStart >= 1e3 && this.summarise(XX)
      }
      sent(XX, RX, CX, fX, aX, nX, AX) {
        this.jobs.set(RX, {
          sentAt: AX,
          receivedAt: 0,
          ahead: CX,
          inFlight: fX,
          dh: aX,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, CX), this.maxCapacity = Math.max(this.maxCapacity, aX);
        for (const iX of null !== (oX = this.pending.get(XX)) && void 0 !== oX ? oX : []) {
          var oX;
          nX.includes(iX.meshJobId) || (iX.meshJobId = RX)
        }
      }
      received(XX, RX, CX) {
        const fX = this.jobs.get(XX);
        void 0 !== fX && (this.roundTrips.push(CX - fX.sentAt), fX.receivedAt = CX, fX.jobMs = RX)
      }
      failed(XX) {
        this.jobs.delete(XX)
      }
      reassign(XX, RX, CX) {
        this.jobs.delete(RX);
        for (const aX of null !== (fX = this.pending.get(XX)) && void 0 !== fX ? fX : []) {
          var fX;
          aX.meshJobId === RX && (aX.meshJobId = CX)
        }
      }
      applied(XX, RX, CX) {
        const fX = this.jobs.get(RX);
        this.jobs.delete(RX), void 0 !== fX && this.show(XX, fX, CX, (XX => XX.meshJobId === RX))
      }
      emptied(XX, RX) {
        const CX = {
          sentAt: RX,
          receivedAt: RX,
          ahead: 0,
          inFlight: 0,
          dh: 0,
          jobMs: 0
        };
        this.show(XX, CX, RX, (() => !0))
      }
      show(XX, RX, CX, fX) {
        const aX = this.pending.get(XX);
        if (!aX) return;
        const nX = aX.filter((aX => !fX(aX) || (this.record(XX, aX.editAt, RX, CX), !1)));
        nX.length > 0 ? this.pending.set(XX, nX) : this.pending.delete(XX)
      }
      Wd(XX) {
        this.reported += XX, this === PX && this.reported >= AX && null !== GX && (GX(), GX = null)
      }
      record(XX, RX, CX, fX) {
        const aX = {
          totalMs: fX - RX,
          slotMs: CX.sentAt - RX,
          workerMs: CX.receivedAt - CX.sentAt,
          applyMs: fX - CX.receivedAt,
          ahead: CX.ahead,
          inFlight: CX.inFlight,
          dh: CX.dh,
          jobMs: CX.jobMs
        };
        if (this.edits[this.nextEdit] = aX, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(aX.totalMs), this.Wd(1), aX.totalMs < 100 || ++this.outliers > 5) return;
        const AX = XX => Math.round(XX);
        (0, nX.n)("remesh", `slow edit (${XX}) shown in ${AX(aX.totalMs)} ms: slot ${AX(aX.slotMs)}, worker ${AX(aX.workerMs)} (${aX.ahead} ahead, ${aX.inFlight}/${aX.dh} in flight; job ${AX(aX.jobMs)}), apply ${AX(aX.applyMs)}`)
      }
      summarise(XX) {
        const RX = (XX - this.windowStart) / 1e3;
        for (const [CX, fX] of this.pending) {
          const RX = fX.filter((RX => XX - RX.editAt <= 1e4));
          this.gaveUp += fX.length - RX.length, this.Wd(fX.length - RX.length), RX.length > 0 ? this.pending.set(CX, RX) : this.pending.delete(CX)
        }
        for (const [CX, fX] of this.jobs) XX - fX.sentAt > (fX.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(CX);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const XX = iX(this.roundTrips),
            CX = iX(this.windowEdits),
            fX = Math.max(0, this.outliers - 5);
          (0, nX.n)("remesh", `${Math.round(this.frames/RX)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,aX.g)(XX,.5))} max ${Math.round((0,aX.g)(XX,1))} ms | ${CX.length} edits shown, p50 ${Math.round((0,aX.g)(CX,.5))} max ${Math.round((0,aX.g)(CX,1))} ms${fX>0?`, ${fX} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = XX, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const XX = oX.map((XX => {
          const RX = iX(this.edits.map((RX => RX[XX])));
          return `${XX}: p50 ${Math.round((0,aX.g)(RX,.5))} p90 ${Math.round((0,aX.g)(RX,.9))} max ${Math.round((0,aX.g)(RX,1))}`
        }));
        return [`${this.edits.length} edits`, ...XX].join("\n")
      }
      dump() {
        const XX = this.edits.map((XX => oX.map((RX => Math.round(10 * XX[RX]) / 10)).join(",")));
        return [this.stats(), oX.join(","), ...XX].join("\n")
      }
    }
    class hX {
      constructor(XX, RX) {
        this.log = XX, this.Hh = RX
      }
      edit(XX, RX, CX) {
        const [fX, aX, nX] = this.Hh.Od.LfX(XX, RX, CX), AX = this.Hh.Od.xN.yN(fX, aX, nX);
        AX && AX.UN && this.log.edit(cX(fX, aX, nX), performance.now())
      }
      sent(XX, RX, CX, fX, aX) {
        this.log.sent(cX(XX.i, XX.j, XX.k), RX, CX, fX, aX, LX, performance.now())
      }
      received(XX) {
        this.log.received(XX.meshJobId, XX.jobMs, performance.now())
      }
      failed(XX) {
        this.log.failed(XX)
      }
      applied(XX, RX) {
        this.log.applied(cX(XX.i, XX.j, XX.k), RX, performance.now())
      }
    }
    let PX = null,
      GX = null,
      NX = !1,
      eX = null;

    function bX() {
      return new Promise((XX => {
        null !== PX && PX.reported >= AX ? XX() : GX = XX
      }))
    }

    function QX() {
      const XX = new dX;
      return PX = XX, (0, nX.j)("remesh", (() => XX.dump())), (0, nX.b)("remeshStats", (() => {
        console.log(XX.stats())
      })), NX || (NX = !0, (0, fX.e)((XX => {
        (0, nX.n)("remesh", XX)
      }), bX)), XX
    }

    function TX(XX) {
      const RX = QX();
      eX = new hX(RX, XX), XX.QJ.meshProbe = eX, XX.on("beforeRender", (() => {
        RX.frame(performance.now())
      }))
    }

    function uX(XX, RX, CX) {
      var fX;
      null === (fX = eX) || void 0 === fX || fX.edit(XX, RX, CX)
    }
  },
  35372: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    const fX = new Set(["chunkBorders"])
  },
  38262: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      e: () => fX
    });
    const fX = 3,
      aX = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  35543: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      c: () => aX,
      f: () => dX
    });
    var fX = CX(1717);

    function aX(XX) {
      var RX;
      return {
        ...oX.store,
        yaw: oX.store.yaw + (null !== (RX = fX.b[XX].previewYaw) && void 0 !== RX ? RX : 0)
      }
    }
    const nX = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      AX = {
        ...nX,
        radius: 33,
        target: [0, 3.9, 0]
      },
      oX = {
        player: nX,
        store: AX,
        showcase: {
          ...AX,
          target: [0, 1.9, 0]
        }
      };

    function iX(XX, RX) {
      XX instanceof Promise ? XX.then(RX).catch((XX => {
        console.error("Couldn't open the preview", XX)
      })) : RX(XX)
    }
    class LX {
      constructor(XX) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, iX(XX, (XX => {
          this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height), null !== this.view && XX.show(this.view))
        }))
      }
      show(XX) {
        var RX;
        this.view = XX, null === (RX = this.opened) || void 0 === RX || RX.show(XX)
      }
      resize(XX, RX) {
        var CX;
        this.size = {
          width: XX,
          height: RX
        }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
      }
      close() {
        var XX;
        this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
      }
    }
    class cX {
      constructor(XX) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(XX).then((XX => XX.ready)), iX(XX, (XX => {
          this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var XX, RX;
        return null !== (XX = null === (RX = this.opened) || void 0 === RX ? void 0 : RX.isReady()) && void 0 !== XX && XX
      }
      setCosmetic(XX, RX) {
        var CX;
        null === (CX = this.opened) || void 0 === CX || CX.setCosmetic(XX, RX)
      }
      setNametag(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.setNametag(XX)
      }
      playEmote(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.playEmote(XX)
      }
      setOrbit(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.setOrbit(XX)
      }
      resetCamera() {
        var XX;
        null === (XX = this.opened) || void 0 === XX || XX.resetCamera()
      }
      async untilDrawn(XX) {
        var RX;
        await this.ready, await (null === (RX = this.opened) || void 0 === RX ? void 0 : RX.untilDrawn(XX))
      }
      resize(XX, RX) {
        var CX;
        this.size = {
          width: XX,
          height: RX
        }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
      }
      close() {
        var XX;
        this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
      }
    }
    const dX = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(XX) {
        this.host = XX
      }
      setDefaultHost(XX) {
        this.makeDefault = XX
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(XX) {
        return new LX(this.current().openMob(XX))
      }
      openPet(XX) {
        return new LX(this.current().openPet(XX))
      }
      openMobLineup(XX) {
        return new LX(this.current().openMobLineup(XX))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(XX, RX) {
        return new cX(this.current().openCharacter(XX, RX))
      }
    }
  },
  5922: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX.g,
      d: () => aX,
      e: () => fX.n
    });
    var fX = CX(5929);
    const aX = [!1, !0].flatMap((XX => ["terrain", "liquid", "model"].map((RX => ({
      strict: XX,
      program: RX
    })))))
  },
  40862: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      ShaderPackPage: () => iX,
      harnessShaderPackMode: () => hX,
      setHarnessUrlShaderPack: () => dX,
      shaderPackPage: () => cX
    });
    var fX = CX(104),
      aX = CX(34),
      nX = (CX(4699), CX(5922), CX(4694)),
      AX = CX(7642);
    CX(7604);
    const oX = {
      status: "none"
    };
    class iX {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
      }
      preload() {
        if (null === this.stored) {
          if ((0, nX.j)(fX.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), LX().then((XX => {
            XX && aX.k.removeItem(nX.e)
          })), this.stored;
          this.prefetchHint() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, nX.h)(fX.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const XX = await this.load();
        return "active" === XX.status ? XX.pack : null
      }
      load() {
        return this.pagePack ??= this.read().catch((XX => (console.error("Failed to load the shader pack", XX), oX))).then((XX => (this.resolved ??= XX, XX))), this.pagePack
      }
      hasNone() {
        var XX;
        return "none" === (null === (XX = this.resolved) || void 0 === XX ? void 0 : XX.status)
      }
      block(XX) {
        this.resolved = {
          status: "blocked",
          messageKey: XX,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      compiler() {
        return this.compiling ??= Promise.all([CX.e(91), CX.e(157), CX.e(163)]).then((() => CX(54132))).then((XX => (XX.prefetchCompiler(), XX))), this.compiling
      }
      async readStored() {
        const XX = await LX();
        return XX && this.compiler().then((XX => XX.reconcileHint())).catch((XX => {
          console.error("Failed to correct the shader pack hint", XX)
        })), XX
      }
      async read() {
        const XX = await this.preload();
        return XX ? (await this.compiler()).compilePagePack(XX) : oX
      }
    }
    async function LX() {
      if (!(0, nX.n)(fX.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const XX = await (0, AX.f)(!0);
        return XX || aX.k.setItem(nX.e, !1), XX
      } catch (XX) {
        return console.error("Failed to read the stored shader pack", XX), aX.k.removeItem(nX.e), null
      }
    }
    const cX = new iX;

    function dX(XX, RX) {}

    function hX() {
      return null
    }
  },
  40908: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => dX,
      g: () => hX
    });
    var fX = CX(177),
      aX = CX(202),
      nX = CX(1637),
      AX = CX(1961),
      oX = CX(1649),
      iX = CX(37989),
      LX = CX(723),
      cX = CX(40862);

    function dX(XX) {
      (0, AX.reportClientError)("matchmake_failed", XX, fX.l[fX.l.SHADER_PACK])
    }
    async function hX(XX, RX) {
      var CX;
      const fX = null === (CX = await cX.shaderPackPage.preload()) || void 0 === CX ? void 0 : CX.listing,
        AX = (0, iX.c)();
      fX && null !== AX && await oX.b.reportShaderPackSession(XX, {
        packId: fX.packId,
        sourceHash: fX.sourceHash,
        game: (0, nX.e)(RX, aX.D, "other"),
        playSessionId: AX,
        visitSessionId: (0, LX.getVisitSessionId)()
      })
    }
  },
  7642: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => nX
    });
    var fX = CX(34);
    const aX = "shaderPack";
    async function nX() {
      var XX;
      let RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (XX = await fX.g.getItem(aX, RX)) && void 0 !== XX ? XX : null
    }
  },
  7604: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      loadShaderPackTextures: () => AX,
      shaderPackTextures: () => oX
    });
    var fX = CX(5929);
    let aX = null,
      nX = null;

    function AX() {
      return nX ??= Promise.all([CX.e(85), CX.e(126)]).then((() => CX(42469))).then((XX => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: RX,
          textureNameToIndex: CX,
          textureAnimationData: nX
        } = XX;
        return aX ??= (0, fX.i)(CX, nX, RX), aX
      })), nX
    }

    function oX() {
      if (null === aX) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aX
    }
  },
  40639: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX
    });
    var fX = CX(27),
      aX = CX(1385),
      nX = CX(2536);
    const AX = "Reconnecting";
    class oX {
      constructor(XX) {
        this.hooks = XX, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = XX => {
          XX.persisted || this.leave()
        }, this.controller = new nX.h((RX => XX.reconnect(RX)), {
          isSessionLive: () => !this.ended && XX.isLive(),
          onPhaseChanged: XX => {
            this.onPhaseChanged(XX)
          },
          onReconnected: RX => {
            XX.onReconnected(RX)
          },
          onGaveUp: RX => {
            !this.ended && XX.isLive() && XX.onGaveUp(this.sessionBased, RX)
          }
        })
      }
      onInitialInfo(XX, RX) {
        this.graceMs = XX, this.sessionBased = RX
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(XX) {
        this.ended || this.controller.onConnectionLost(XX, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const XX = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          RX = this.controller.heldToken;
        this.end(), XX && "" !== RX && this.hooks.releaseSeat(RX)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(XX) {
        const RX = (0, nX.y)(XX);
        RX !== this.stopped && (this.stopped = RX, this.hooks.freeze(RX));
        const CX = "frozen" === XX || "resuming" === XX && this.frozen;
        CX && !this.frozen ? (0, aX.q)(AX, {
          overridesPause: !0
        }) : !CX && this.frozen && (0, aX.o)(AX), this.frozen = CX, this.setListening("connected" !== XX), fX.j.ed(nX.v, CX ? "frozen" : XX)
      }
      setListening(XX) {
        XX !== this.listening && (this.listening = XX, XX ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  40647: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    class fX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = XX, this.now = RX, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          const XX = this.now(),
            RX = XX - this.lastCheckAt <= 2e3;
          this.lastCheckAt = XX;
          const CX = "visible" === document.visibilityState;
          !CX || RX && this.wasVisible || (this.resumedAt = XX), this.wasVisible = CX, CX && XX - this.lastHeardAt > 12e3 && XX - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = RX(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  35438: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(1406);

    function aX() {
      var XX, RX;
      return null !== (XX = null === (RX = screen.orientation) || void 0 === RX ? void 0 : RX.type) && void 0 !== XX ? XX : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const nX = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && aX() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = aX(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, fX.KN)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const XX of this.resizers) XX()
          }
        }), 1e3)
      }
      heldSizer(XX) {
        let RX = !1;
        return () => {
          if (RX && this.isHeld()) return null;
          const CX = XX();
          return RX ||= null !== CX, CX
        }
      }
      onRelease(XX) {
        return this.resizers.add(XX), () => {
          this.resizers.delete(XX)
        }
      }
    }
  },
  10182: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      g: () => aX
    });
    let fX = Promise.resolve();

    function aX(XX) {
      fX = XX
    }

    function nX() {
      return fX
    }
  },
  40896: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX
    });
    let fX = !1;
    async function aX(XX, RX) {
      if (!fX) {
        fX = !0;
        try {
          const [{
            reloadBloxd: fX
          }, {
            NotificationProvider: aX
          }] = await Promise.all([Promise.resolve().then((() => CX(1926))), Promise.resolve().then((() => CX(1503)))]);
          if (!XX || !0 === await aX.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void fX(RX)
        } catch (aX) {
          console.error("Leaving the replay failed", aX)
        }
        fX = !1
      }
    }
  },
  40659: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => LX,
      d: () => cX
    });
    var fX = CX(1897),
      aX = CX(210),
      nX = CX(1864),
      AX = CX(1989),
      oX = CX(1288),
      iX = CX(1216);
    async function LX(XX, RX) {
      return function(XX) {
        return "object" === typeof XX && null !== XX && XX.code === aX.c.VpnIp.code
      }(RX) && function(XX) {
        return nX.e.supports("appCheck") && XX.isLoggedIn() && !XX.hasTriedAppAttestation()
      }(XX) && await async function(XX) {
        try {
          const {
            token: RX
          } = await (0, AX.e)(), {
            "3PSIDMCPP": CX
          } = await (0, iX.postJsonWithMetricsCookiesAndJsonResponse)(`${oX.clientSideServerUrls.indexUrl}/index/app-attestation`, {
            appCheckToken: RX
          }, {
            retries: 0
          }, XX.getMetricsCookies());
          return XX.setAppAttestedAuthJwt(CX), !0
        } catch (RX) {
          return RX instanceof fX.c && "failed" === RX.code ? (console.warn("The app couldn't get an App Check token:", RX), XX.markAppAttestationTried()) : console.error("Failed to attest the app:", RX), !1
        }
      }(XX)
    }
    async function cX(XX, RX) {
      try {
        return await RX()
      } catch (CX) {
        if (!await LX(XX, CX)) throw CX
      }
      return RX()
    }
  },
  42995: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      h: () => LX,
      k: () => iX
    });
    var fX = CX(1939);
    const aX = 33177600,
      nX = 3e4;
    let AX = !1;

    function oX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: oX = 1,
        type: iX = "image/png",
        quality: LX
      } = fX;
      return XX.vd() ? AX ? Promise.reject(new Error("A screenshot is already being taken")) : (AX = !0, new Promise(((fX, cX) => {
        let dX, hX = 2,
          PX = null;
        const GX = () => {
          var RX;
          AX = !1, null === (RX = PX) || void 0 === RX || RX(), clearTimeout(dX);
          try {
            XX.restoreSize()
          } catch (CX) {
            console.error("A screenshot couldn't size the canvas back", CX)
          }
        };
        dX = setTimeout((() => {
          GX(), cX(new Error("No frame was drawn to capture"))
        }), nX);
        try {
          const fX = function(XX, RX, CX) {
            const fX = Math.max(1, XX),
              nX = Math.max(1, RX),
              AX = Math.min(1, CX / Math.max(fX, nX), Math.sqrt(aX / (fX * nX)));
            return {
              width: Math.max(1, Math.floor(fX * AX)),
              height: Math.max(1, Math.floor(nX * AX))
            }
          }(RX, CX, XX.maxTextureSize);
          XX.resize(fX.width, fX.height, oX * fX.width / Math.max(1, RX))
        } catch (NX) {
          return GX(), void cX(NX)
        }
        PX = XX.onFrameDrawn((() => {
          if (hX--, hX > 0) return;
          const {
            canvas: RX
          } = XX, CX = {
            width: RX.width,
            height: RX.height
          };
          try {
            RX.toBlob((XX => {
              XX ? fX({
                blob: XX,
                ...CX
              }) : cX(new Error("The canvas gave no image"))
            }), iX, LX)
          } catch (NX) {
            cX(NX)
          } finally {
            GX()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function iX(XX) {
      return XX.vd() ? new Promise(((RX, CX) => {
        let fX;
        const aX = XX.onFrameDrawn((() => {
          aX(), clearTimeout(fX), createImageBitmap(XX.canvas).then(RX, CX)
        }));
        fX = setTimeout((() => {
          aX(), CX(new Error("No frame was drawn to take"))
        }), nX)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function LX(XX, RX, CX) {
      try {
        const aX = await oX(XX, RX, CX);
        (0, fX.c)(aX.blob, `bloxd-screenshot-${aX.width}x${aX.height}-${Date.now()}.png`)
      } catch (aX) {
        console.error("Error taking screenshot:", aX)
      }
    }
  },
  39199: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    const fX = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null
    }
  },
  40654: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => hX,
      f: () => cX
    });
    var fX = CX(210),
      aX = CX(2024),
      nX = CX(1298),
      AX = CX(10144);
    const oX = [250, 500, 1e3, 2e3, 1250],
      iX = 406;

    function LX(XX) {
      if ("object" !== typeof XX || null === XX) return !1;
      const {
        code: RX,
        message: CX
      } = XX, aX = fX.c.duplicateLobbyNameError;
      return (RX === aX.code || RX === iX) && (CX === aX.text || CX === aX.text + fX.j)
    }
    async function cX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX.e;
      for (let aX = 0;; aX++) {
        let AX;
        (0, nX.s)(RX);
        try {
          return await XX()
        } catch (fX) {
          if (AX = oX[aX], void 0 === AX || !LX(fX)) throw fX
        }
        await CX(AX, RX)
      }
    }
    const dX = new Set([fX.c.duplicateLobbyNameError.code, fX.c.lobbyCantBeCreated.code, fX.c.roomDisposedEarlyError.code, fX.c.roomDisposedLateError.code, fX.c.serverRoomLimitReached.code]);

    function hX(XX) {
      if (LX(XX)) return !0;
      const RX = (0, AX.f)(XX);
      return "number" === typeof RX && dX.has(RX)
    }
  },
  10136: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX,
      h: () => iX
    });
    var fX = CX(395);

    function aX(XX) {
      if (!XX.startsWith("{")) return XX;
      let RX;
      try {
        RX = JSON.parse(XX)
      } catch {
        return XX
      }
      return function(XX) {
        if (null === (0, fX.nf)(XX)) return !1;
        const {
          params: RX
        } = XX;
        return void 0 === RX || "object" === typeof RX && null !== RX && Object.values(RX).every((XX => "string" === typeof XX))
      }(RX) ? RX : XX
    }
    var nX = CX(1275),
      AX = CX(1335);

    function oX(XX) {
      return (0, nX.z)(AX.d.get().getCurrentLanguageCode(), XX.translationKey, XX.params)
    }

    function iX(XX) {
      const RX = aX(XX);
      return "string" === typeof RX ? RX : oX(RX)
    }

    function LX(XX) {
      const RX = aX(XX);
      return "string" === typeof RX ? RX : oX({
        translationKey: "moderation:kicked",
        params: {
          reason: oX(RX)
        }
      })
    }
  },
  40805: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(381),
      aX = CX(148),
      nX = CX(34);

    function AX() {
      nX.k.setItem(fX.Pb, nX.k.getItem(fX.Pb) + 1), (0, aX.is99NightsCrazyGamesBundle)() && nX.k.setItem(fX.Ob, nX.k.getItem(fX.Ob) + 1)
    }
  },
  37981: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => jX,
      f: () => SX
    });
    var fX = CX(1157),
      aX = CX(219),
      nX = CX(393),
      AX = CX(691),
      oX = CX(395),
      iX = CX(1166),
      LX = CX(710),
      cX = CX(748),
      dX = CX(5224),
      hX = CX(104),
      PX = CX(148),
      GX = CX(1926),
      NX = CX(123),
      eX = CX(37989),
      bX = CX(34),
      QX = CX(723),
      TX = CX(700),
      uX = CX(37991);

    function jX() {
      var XX, RX;
      return [...null !== (XX = navigator.languages) && void 0 !== XX ? XX : [null !== (RX = navigator.language) && void 0 !== RX ? RX : "none"], "EN-gb"]
    }

    function SX(XX, RX, CX, SX, zX) {
      const WX = (0, fX.j)(RX) ? (0, fX.o)(RX) : null,
        ZX = XX.isLoggedIn() && void 0 !== (0, aX.d)(nX.l, PX.siteUsed) ? (0, TX.g)() : null,
        JX = {
          cookies: (0, GX.getAllCookiesForGameNameWithVariation)(RX),
          isMobile: (0, hX.isMobile)(),
          isUsingCustomGameTexturePack: null !== WX && zX(WX),
          generalCookies: {
            joinDiscord: !!bX.k.getItem("DiscordPressed"),
            newGo: dX.d,
            ...XX.getMetricsCookies(),
            trafficCode: SX,
            compliance: hX.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, hX.getBrowserName)(),
            version: (0, hX.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, hX.getPlatformType)(),
            deviceType: (0, NX.c)()
          },
          isLoggedIn: XX.isLoggedIn(),
          lobbyName: CX,
          languages: jX(),
          version: AX.c,
          siteUsed: PX.siteUsed,
          subsiteUsed: PX.subsiteUsed,
          playSessionId: (0, eX.h)(RX),
          visitSessionId: (0, QX.getVisitSessionId)(),
          clientReason: LX.x.reason,
          budgetBasis: (0, uX.f)(),
          ...null !== cX.k && {
            diagClaim: cX.k.claimId
          },
          ...null !== ZX && {
            webGpuLoss: ZX
          }
        };
      return null !== WX && (0, oX.ad)(WX) ? (JX.lobbyName = (0, fX.h)(WX, (0, fX.k)(RX), CX), {
        roomName: `classic_${iX.d}`,
        joinOptions: JX
      }) : {
        roomName: RX,
        joinOptions: JX
      }
    }
  },
  35394: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      d: () => aX
    });
    let fX = null;

    function aX() {
      fX = performance.now()
    }

    function nX() {
      return fX
    }
  },
  40689: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => PX,
      h: () => hX
    });
    const fX = "ue:",
      aX = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      nX = "[A-Za-z0-9]{1,24}",
      AX = 15,
      oX = new RegExp(`^${nX}$`);
    new RegExp(`^${fX}(${[...aX,"other"].join("|")}):(?:n|k(${nX})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function iX(XX, RX, CX, nX, iX) {
      const LX = "string" === typeof XX && aX.includes(XX) ? XX : "other";
      let cX = "n";
      return "string" === typeof RX ? cX = oX.test(RX) ? `k${RX}` : "n" : "number" === typeof CX && Number.isInteger(CX) && CX >= 0 && CX <= AX && (cX = `b${CX}`), `${fX}${LX}:${cX}:${nX?1:0}${iX?1:0}`
    }
    var LX = CX(1851),
      cX = CX(1931);
    let dX = null;

    function hX(XX) {
      const RX = XX instanceof Element && XX !== document.body && XX !== document.documentElement && !(0, LX.m)(XX) && !XX.closest("#root");
      return {
        editable: (0, cX.b)(XX),
        outsideView: RX
      }
    }

    function PX(XX) {
      return dX ??= function(XX) {
        try {
          const {
            editable: RX,
            outsideView: CX
          } = hX(XX.target), fX = XX;
          return iX(XX.type, fX.code, fX.button, RX, CX)
        } catch {
          return iX(null, null, null, !1, !1)
        }
      }(XX), dX
    }
  },
  42897: (XX, RX, CX) => {
    CX.d(RX, {
      C: () => xX,
      D: () => FX,
      F: () => gX,
      H: () => kX,
      L: () => VX,
      M: () => yX,
      O: () => BX,
      P: () => IX,
      R: () => DX,
      V: () => UX,
      b: () => wX,
      d: () => vX,
      h: () => JX,
      j: () => HX,
      n: () => pX,
      r: () => ZX,
      v: () => mX,
      y: () => MX
    });
    var fX = CX(1539),
      aX = CX(27),
      nX = CX(1385),
      AX = CX(3440),
      oX = CX(5555),
      iX = CX(5525);
    let LX, cX = !1,
      dX = !1,
      hX = !1,
      PX = !1;
    const GX = 1300,
      NX = 3e3;
    let eX = 0,
      bX = !1,
      QX = !1,
      TX = 0;
    const uX = 2;
    let jX = !1,
      SX = !1;
    const zX = new Set,
      WX = new Set;

    function ZX() {
      return cX
    }

    function JX() {
      return QX
    }

    function pX() {
      return SX
    }

    function BX() {
      return (0, nX.r)() && !SX
    }

    function VX(XX) {
      let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (XX !== SX) {
        SX = XX;
        for (const XX of [...WX]) XX(SX);
        RX && DX()
      }
    }

    function MX(XX) {
      return WX.add(XX), () => {
        WX.delete(XX)
      }
    }

    function UX() {
      (0, oX.l)(AX.v.Menu, (0, nX.r)() ? 0 : AX.v.Menu)
    }

    function FX() {
      QX = !1, TX = 0, UX(), DX()
    }

    function xX(XX) {
      return zX.add(XX), () => {
        zX.delete(XX)
      }
    }

    function yX(XX) {
      dX = !1, XX !== cX && (cX = XX, PX = !1, clearTimeout(LX), hX = !cX && jX, cX ? (bX = !1, QX = !1, TX = 0) : BX() && !jX && (QX = !0), jX = !1, cX && !BX() && OX(), EX(), hX && DX())
    }

    function kX(XX) {
      XX !== bX && (bX = XX, XX || DX())
    }

    function mX() {
      dX = !1, PX || !0 !== lX() || (PX = !0, clearTimeout(LX), LX = setTimeout(KX, GX))
    }

    function vX() {
      return (!dX || performance.now() - eX > NX) && (dX = (0, iX.D)().lockPointer(), eX = performance.now()), dX
    }

    function KX() {
      qX() && YX() && vX()
    }

    function qX() {
      return BX() && !cX && !bX && !(0, fX.m)()
    }

    function lX() {
      var XX;
      return "undefined" === typeof navigator || null === (XX = navigator.userActivation) || void 0 === XX ? void 0 : XX.isActive
    }

    function YX() {
      return hX && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || !1 !== lX()
    }

    function DX() {
      BX() ? qX() && !QX && YX() && vX() : cX && !jX && OX()
    }

    function IX() {
      QX ? navigator.vendor.startsWith("Apple") ? sX() : TX = uX : DX()
    }

    function wX() {
      TX > 0 && 0 === --TX && sX()
    }

    function HX() {
      TX = 0
    }

    function sX() {
      qX() && !0 === lX() && vX()
    }

    function OX() {
      jX = !0, (0, iX.D)().unlockPointer()
    }

    function gX() {
      dX = !1, hX = !1, PX = !1, clearTimeout(LX), bX = !1, QX = !1, TX = 0, jX = !1;
      const XX = cX;
      cX = !1, XX && EX()
    }

    function EX() {
      for (const XX of [...zX]) XX(cX);
      aX.j.ed("pointerLockUpdate", cX)
    }
  },
  42870: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => hX,
      h: () => oX,
      j: () => dX,
      l: () => LX,
      m: () => AX,
      p: () => cX,
      r: () => iX
    });
    let fX = null,
      aX = null,
      nX = null;

    function AX(XX) {
      fX = XX
    }

    function oX() {
      return fX
    }

    function iX(XX) {
      aX = XX
    }

    function LX() {
      return aX
    }

    function cX(XX) {
      nX = XX
    }

    function dX() {
      return nX
    }

    function hX() {
      var XX, RX;
      return !0 === (null === (XX = aX) || void 0 === XX || null === (RX = XX.currentViewer) || void 0 === RX ? void 0 : RX.inPlayback)
    }
  },
  42637: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX
    });
    var fX = CX(41400),
      aX = CX(38262);

    function nX(XX) {
      return {
        current: () => XX,
        watch: () => () => {}
      }
    }

    function AX() {}
    const oX = Object.freeze([0, 0, 0]),
      iX = {
        states: {
          health: nX({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: nX({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: nX({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: nX({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: nX({}),
          creativeVisibility: nX({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: nX(null),
          heldItemAim: nX({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: nX(!1),
          gliderBoostFuel: nX(0),
          flight: nX({
            canFly: !1,
            flying: !1
          }),
          crafting: nX({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: nX({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: nX({}),
          fullInventory: nX(!1),
          crosshairTarget: nX({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: nX(!0),
          freeCamera: nX({
            allowed: !1,
            movesFly: !1
          }),
          replay: nX(null),
          replayEdits: nX(null),
          replayRecorder: nX(aX.c),
          replayVideoExporting: nX(!1)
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
          selectHotbarSlot: AX,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: AX,
          setInventoryOpen: AX,
          changeIronChestPasskey: AX,
          dragReplayCamera: AX,
          applyTemporaryThirdPerson: AX,
          holdEmoteWheel: AX,
          recordFlyingMiddleText: AX,
          focusCrafting: AX,
          craftRecipe: () => ({
            Jo: 0,
            Nd: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: AX,
          setShopOpen: AX,
          buyShopItem: AX,
          lobbyManage: AX,
          sendChatMessage: () => !1,
          ignorePlayer: AX,
          reportPlayer: AX,
          reportWorldCodeChat: AX,
          requestDiscordReportKey: AX,
          reportLobbyOrGame: AX,
          playEmote: AX,
          updateMyCosmetic: AX,
          writeOnBoard: AX,
          writeBook: AX,
          writeNameTag: AX,
          setCustomLobbyBlock: AX,
          openIronChest: AX,
          sendCodeCollab: AX,
          clickCodeBlock: AX,
          bindCustomButtonKeys: AX,
          pressCustomButton: AX,
          moveReplayFreecam: AX,
          holdReplayFreecamVertical: AX,
          respawn: AX,
          wakeUp: AX,
          requestLeaderboard: AX,
          completeTask: AX,
          setServerCookie: AX,
          answerUiRequest: AX,
          chooseRewardedAd: AX,
          setCameraZoom: AX,
          setFreeCameraMovesFly: AX,
          setBlockHighlight: AX,
          setCrosshairInteractPrompt: AX,
          setLookSensitivity: AX,
          replayAction: AX,
          setReplayPlaying: AX,
          seekReplay: AX,
          setReplayCameraMode: AX,
          syncReplayCameraMode: AX,
          setReplayCameraKeyframe: AX,
          moveReplayCameraKeyframe: AX,
          deleteReplayCameraKeyframes: AX,
          setReplayPlaybackMark: AX,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: AX,
          exportReplayVideo: AX,
          toggleRecording: AX,
          saveClip: AX,
          setRecorderPrefs: AX,
          setReplayViewerOpen: AX
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => fX.c,
          worldCodeAiGameState: () => fX.f
        },
        lookups: {
          localPos: () => oX,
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
  42646: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      d: () => nX,
      h: () => aX
    });
    let fX = null;

    function aX(XX) {
      fX = XX
    }

    function nX(XX) {
      fX === XX && (fX = null)
    }

    function AX() {
      var XX;
      null === (XX = fX) || void 0 === XX || XX()
    }
  },
  38125: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => cX,
      d: () => hX,
      h: () => bX,
      k: () => LX
    });
    var fX = CX(23),
      aX = CX(3440),
      nX = CX(3442),
      AX = CX(3445),
      oX = CX(3570),
      iX = CX(27);

    function LX(XX, RX) {
      return (!(0, AX.b)() || 0 === XX && 0 === RX) && (0, nX.z)(aX.k.Joystick, 0, XX, RX, 0)
    }
    const cX = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function dX(XX) {
      return XX.classList.contains("TouchKeyHit") && PX() ? null : XX.firstElementChild
    }

    function hX(XX) {
      return XX.classList.contains("TouchKeyHit") && !XX.classList.contains("CanvasZone") ? {
        whole: !PX(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: GX(dX(XX))
      }
    }

    function PX() {
      return document.documentElement.classList.contains(oX.k)
    }

    function GX(XX) {
      return !(XX instanceof HTMLElement) || XX.offsetWidth <= 0 || XX.offsetHeight <= 0 ? null : {
        width: XX.offsetWidth,
        height: XX.offsetHeight
      }
    }

    function NX(XX, RX) {
      const CX = XX => Math.min(65535, Math.round(4 * XX));
      return (CX(XX) | CX(RX) << 16) >>> 0
    }

    function eX(XX) {
      return {
        x: XX.left + XX.width / 2,
        y: XX.top + XX.height / 2,
        radius: Math.min(XX.width, XX.height) / 2
      }
    }
    const bX = new class {
      constructor(XX) {
        this.write = XX, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        RX ? this.elements.set(XX, {
          element: RX,
          hidden: CX
        }) : this.elements.delete(XX), this.measureOne(XX)
      }
      measure() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = XX.left, this.canvasTop = XX.top;
        for (const RX of this.elements.keys()) this.measureOne(RX)
      }
      hitZone(XX, RX) {
        let CX = null,
          fX = 1;
        for (const aX of this.elements.keys()) {
          const nX = this.shown(aX);
          if (!nX) continue;
          const {
            rect: AX,
            element: oX
          } = nX, iX = eX(AX), LX = Math.max(0, AX.width / 2 - iX.radius), cX = Math.max(0, AX.height / 2 - iX.radius), hX = Math.max(0, Math.abs(XX - iX.x) - LX), PX = Math.max(0, Math.abs(RX - iX.y) - cX), NX = oX.firstElementChild;
          let bX = Math.hypot(hX, PX) / iX.radius;
          const QX = GX(dX(oX));
          QX && (bX = Math.min(bX, Math.max(2 * Math.abs(XX - iX.x) / QX.width, 2 * Math.abs(RX - iX.y) / QX.height))), bX < fX && (CX = {
            code: aX,
            element: oX,
            key: NX,
            ...iX
          }, fX = bX)
        }
        return CX
      }
      measureOne(XX) {
        const RX = this.shown(XX);
        if (!RX) return void this.write(aX.k.TouchZone, XX, 0, 0, 0);
        const {
          rect: CX,
          element: fX
        } = RX, nX = eX(CX);
        this.write(aX.k.TouchZone, XX, nX.x - this.canvasLeft, nX.y - this.canvasTop, NX(CX.width, CX.height));
        const AX = GX(dX(fX));
        this.write(aX.k.TouchZone, 256 | XX, 0, 0, AX ? NX(AX.width, AX.height) : 0)
      }
      shown(XX) {
        const RX = this.elements.get(XX),
          CX = fX.d.get("worldPanelHud");
        if (!RX || RX.hidden || "none" === CX) return null;
        const aX = RX.element.getBoundingClientRect();
        return aX.width <= 0 || aX.height <= 0 ? null : {
          rect: aX,
          element: RX.element
        }
      }
    }(nX.z);
    (0, iX.m)(oX.f, (() => {
      bX.measure()
    }))
  },
  42877: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX,
      f: () => LX
    });
    var fX = CX(42886),
      aX = CX(40659),
      nX = CX(37981),
      AX = CX(42725),
      oX = CX(42793);
    const iX = fX.c.timeForPlayerToConnect - 1e4;
    async function LX(XX, RX, CX, fX) {
      let iX;
      try {
        iX = await XX.getTrafficCode()
      } catch (GX) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", GX), new oX.u(GX)
      }
      const {
        gameNameWithVariation: LX,
        lobbyName: cX
      } = RX, dX = () => {
        const RX = (0, nX.f)(XX, LX, cX, iX, (XX => {
          var RX;
          return null !== (RX = null === CX || void 0 === CX ? void 0 : CX.isUsingCustomGameTexturePack(XX)) && void 0 !== RX && RX
        }));
        RX.joinOptions.wasmClient = !0;
        const aX = (0, AX.H)();
        return null !== aX && (RX.joinOptions.renderBackend = aX), RX.joinOptions.joinAdHold = fX, RX
      }, {
        roomName: hX,
        joinOptions: PX
      } = dX();
      return {
        endpoint: RX.endpoint,
        roomName: hX,
        joinOptions: PX,
        session: {
          gameNameWithVariation: LX,
          lobbyName: cX,
          playerDbId: XX.whamm
        },
        optionsAfterRefusal: async RX => await (0, aX.b)(XX, RX) ? dX().joinOptions : null
      }
    }
  },
  5947: (XX, RX, CX) => {
    function fX(XX, RX) {
      return aX(XX, RX)
    }

    function aX(XX, RX) {
      if (XX === RX) return !0;
      if ("object" !== typeof XX || "object" !== typeof RX || null === XX || null === RX || Array.isArray(XX) !== Array.isArray(RX)) return !1;
      const CX = XX,
        fX = RX,
        nX = Object.keys(CX);
      return nX.length === Object.keys(fX).length && nX.every((XX => Object.prototype.hasOwnProperty.call(fX, XX) && aX(CX[XX], fX[XX])))
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  42938: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => SX,
      d: () => uX,
      h: () => NX,
      l: () => GX
    });
    var fX = CX(2024),
      aX = CX(1298),
      nX = CX(40654),
      AX = CX(38010),
      oX = CX(40673),
      iX = CX(42793);
    const LX = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      cX = 3,
      dX = [500, 1500];

    function hX(XX) {
      const RX = new URL(XX);
      return {
        secure: "https:" === RX.protocol || "wss:" === RX.protocol,
        host: RX.host,
        pathname: RX.pathname.replace(/\/+$/, ""),
        search: RX.searchParams.toString()
      }
    }

    function PX(XX, RX, CX) {
      const {
        secure: fX,
        host: aX,
        pathname: nX,
        search: AX
      } = hX(XX);
      return `${fX?"https":"http"}://${aX}${nX}/matchmake/${RX}/${encodeURIComponent(CX)}${AX?`?${AX}`:""}`
    }

    function GX(XX, RX) {
      var CX;
      const fX = null !== (CX = RX.protocol) && void 0 !== CX ? CX : "ws";
      if ("ws" !== fX) throw new Error(`seat reservation asks for the ${fX} transport`);
      const {
        secure: aX,
        host: nX,
        pathname: AX,
        search: oX
      } = hX(XX), iX = new URLSearchParams(oX);
      iX.append("sessionId", RX.sessionId), RX.reconnectionToken && iX.append("reconnectionToken", RX.reconnectionToken);
      return `${aX?"wss":"ws"}://${RX.room.publicAddress||`${nX}${AX}`}/${RX.room.processId}/${RX.room.roomId}?${iX.toString()}`
    }
    async function NX(XX, RX, CX) {
      var oX;
      let LX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const hX = null !== (oX = LX.sleep) && void 0 !== oX ? oX : fX.e,
        GX = new aX.d(LX.signal),
        NX = new AX.e((() => {
          (0, aX.k)(GX.controller, new AX.g("seat"))
        })),
        {
          signal: TX
        } = GX;
      try {
        const fX = await (0, nX.f)((() => async function(XX, RX, CX, fX) {
          var nX;
          const {
            signal: AX,
            sleep: oX
          } = fX, LX = PX(XX, "joinOrCreate", RX), hX = JSON.stringify(CX);
          let GX = null;
          for (let PX = 0; PX < cX; PX++) {
            var NX;
            if (PX > 0) await oX(null !== (NX = dX[PX - 1]) && void 0 !== NX ? NX : 1500, AX);
            let XX;
            (0, aX.s)(AX);
            try {
              XX = await bX(LX, hX, fX)
            } catch (TX) {
              (0, aX.s)(AX), GX = eX(TX);
              continue
            }
            const {
              response: RX,
              answer: CX,
              refusal: nX,
              lost: cX
            } = XX;
            if (null === cX) {
              if (null !== nX) throw QX(nX, CX);
              if (RX.ok && null !== CX && zX(CX)) return CX;
              GX = new iX.t(`seat request answered HTTP ${RX.status}${null===CX?" without JSON":" without a seat"}`, !1, void 0, RX.status)
            } else GX = eX(cX.error)
          }
          throw null !== (nX = GX) && void 0 !== nX ? nX : new iX.t("seat request made no attempt", !1)
        }(XX, RX, CX, {
          ...LX,
          signal: TX,
          sleep: hX
        })), TX, hX);
        return NX.answered(), fX
      } finally {
        NX.stop(), GX.unfollow()
      }
    }

    function eX(XX) {
      return new iX.t(XX instanceof Error ? XX.message : String(XX), !0, XX)
    }
    async function bX(XX, RX, CX) {
      var fX;
      const {
        signal: nX
      } = CX, AX = null !== (fX = CX.fetch) && void 0 !== fX ? fX : fetch, oX = await AX(XX, {
        method: "POST",
        headers: {
          ...LX,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: RX,
        credentials: "include",
        signal: nX
      }), {
        answer: iX,
        lost: cX
      } = await async function(XX) {
        try {
          const RX = await XX.json();
          return {
            answer: "object" === typeof RX && null !== RX ? RX : null,
            lost: null
          }
        } catch (RX) {
          return {
            answer: null,
            lost: RX instanceof SyntaxError ? null : {
              error: RX
            }
          }
        }
      }(oX), dX = null !== iX && "string" === typeof iX.error ? iX.error : null;
      var hX;
      null !== dX && (null === (hX = CX.onRefusal) || void 0 === hX || hX.call(CX));
      return (0, aX.s)(nX), {
        response: oX,
        answer: iX,
        refusal: dX,
        lost: cX
      }
    }

    function QX(XX, RX) {
      return new iX.n(XX, "number" === typeof(null === RX || void 0 === RX ? void 0 : RX.code) ? RX.code : 0, (0, oX.l)(XX).text)
    }
    class TX extends Error {
      constructor(XX, RX) {
        super(XX), this.code = RX, this.name = "SeatHttpError"
      }
    }
    async function uX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: aX,
        answer: nX,
        refusal: AX,
        lost: oX
      } = await bX(PX(XX, "reconnect", RX), JSON.stringify({
        reconnectionToken: CX
      }), fX);
      if (null !== oX) throw oX.error;
      if (!aX.ok) {
        const XX = null !== nX && "number" === typeof nX.code && 0 !== nX.code ? nX.code : aX.status;
        throw new TX(`the seat's reconnect was refused: ${null!==AX&&void 0!==AX?AX:`HTTP ${aX.status}`}`, XX)
      }
      if (null !== AX) throw QX(AX, nX);
      if (null === nX || !zX(nX)) throw new Error("the seat's reconnect answered " + (null === nX ? "without JSON" : "without a seat"));
      return {
        ...nX,
        reconnectionToken: CX
      }
    }
    const jX = 10;

    function SX(XX) {
      if (XX.byteLength < 2 || XX[0] !== jX) return null;
      const RX = 2 + XX[1];
      return RX > XX.byteLength ? null : (new TextDecoder).decode(XX.subarray(2, RX))
    }

    function zX(XX) {
      const RX = XX.room;
      return "string" === typeof XX.sessionId && "object" === typeof RX && null !== RX && "string" === typeof RX.roomId && "string" === typeof RX.processId && "string" === typeof RX.name
    }
  },
  42575: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => zX,
      C: () => VX,
      E: () => uX,
      G: () => jX,
      I: () => eX,
      K: () => JX,
      M: () => UX,
      Q: () => GX,
      U: () => xX,
      W: () => QX,
      _: () => bX,
      cb: () => TX,
      e: () => aX,
      f: () => FX,
      fb: () => SX,
      i: () => MX,
      l: () => PX,
      n: () => NX,
      p: () => BX,
      t: () => WX,
      u: () => pX,
      y: () => ZX
    });
    var fX = CX(3012);
    const aX = {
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

    function nX(XX, RX) {
      return !ArrayBuffer.isView(XX) || XX instanceof DataView ? Array.isArray(XX) ? XX.map((XX => RX(XX))) : XX : Array.from(XX, (XX => RX(XX)))
    }

    function AX(XX) {
      if ("string" !== typeof XX) return XX;
      for (let RX = 0; RX < XX.length; RX++) {
        const CX = XX.charCodeAt(RX);
        if (CX >= 55296 && CX <= 57343) return iX.decode(oX.encode(XX))
      }
      return XX
    }
    const oX = new TextEncoder,
      iX = new TextDecoder;

    function LX(XX) {
      return XX
    }
    let cX;

    function dX(XX) {
      return null === XX || "object" !== typeof XX ? XX : [AX(XX.policy), AX(XX.bo)]
    }

    function hX(XX) {
      return null === XX || "object" !== typeof XX ? XX : [nX(XX.Ya, LX), nX(XX.Ni, LX)]
    }

    function PX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.bA), AX(RX.QA)];
      var RX
    }

    function GX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [RX.id, RX.Wc];
      var RX
    }

    function NX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [RX.VC, AX(RX.MC), RX.UC, AX(RX.yC), RX.KC, RX.qC, RX.GA, AX(RX.NA), AX(RX.eA)];
      var RX
    }

    function eX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [nX(RX.Go, LX), RX.eo];
      var RX
    }

    function bX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [nX(RX.xc, (XX => AX(XX))), AX(RX.yc), RX.kc];
      var RX
    }

    function QX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [nX(RX.Qi, LX), AX(RX.Ti), AX(RX.ui), RX.ji];
      var RX
    }

    function TX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.Aa), AX(RX.oa)];
      var RX
    }

    function uX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.Qo)];
      var RX
    }

    function jX(XX) {
      return AX(XX)
    }

    function SX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.Ec), AX(RX.tc), AX(RX.policy), AX(RX.bo), nX(RX.rc, (XX => AX(XX)))];
      var RX
    }

    function zX(XX) {
      return dX(XX)
    }

    function WX(XX) {
      return dX(XX)
    }

    function ZX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.jc)];
      var RX
    }

    function JX(XX) {
      return XX
    }

    function pX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.Uc), AX(RX.Fc)];
      var RX
    }

    function BX(XX) {
      return AX(XX)
    }

    function VX(XX) {
      return hX(XX)
    }

    function MX(XX) {
      return hX(XX)
    }

    function UX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.Pc)];
      var RX
    }

    function FX(XX) {
      return (cX ??= (0, fX.f)().map((XX => XX.name)), cX).map((RX => {
        return "string" === typeof(CX = XX[RX]) ? AX(CX) : nX(CX, LX);
        var CX
      }))
    }

    function xX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [RX.zA, RX.WA, RX.ZA];
      var RX
    }
  },
  5941: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      f: () => oX
    });
    var fX = CX(2385),
      aX = CX(5947);
    let nX = null;

    function AX(XX) {
      nX = {
        pack: XX.metaData.id === fX.e ? null : XX
      }
    }

    function oX(XX) {
      return !(null === nX || !(0, aX.e)(nX.pack, XX)) && (nX = null, !0)
    }
  },
  42867: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      followPageUiPack: () => Hd,
      packForGame: () => wd,
      playWasmGame: () => nh,
      prefetchWasmPreviews: () => ML,
      setGamePackConfirm: () => Oc,
      startWasmPlay: () => td,
      startWasmPreviews: () => VL
    });
    var fX = CX(210),
      aX = CX(1332),
      nX = CX(177),
      AX = CX(40694),
      oX = CX(2140),
      iX = CX(27),
      LX = CX(5412),
      cX = CX(1445),
      dX = CX(1900),
      hX = CX(1459),
      PX = CX(40896),
      GX = CX(1400),
      NX = CX(10182),
      eX = CX(202),
      bX = CX(4018),
      QX = CX(2009),
      TX = CX(4052);
    let uX = null,
      jX = null,
      SX = null,
      zX = !1,
      WX = "previews",
      ZX = null,
      JX = !1,
      pX = 0;

    function BX(XX) {
      WX = XX
    }

    function VX(XX) {
      var RX;
      const CX = XX instanceof Error ? XX.name : null;
      return null !== (RX = eX.d.find((XX => XX === CX))) && void 0 !== RX ? RX : "other"
    }

    function MX() {
      uX ??= performance.now()
    }

    function UX(XX) {
      jX ??= performance.now(), ZX = XX, pX > 0 && FX()
    }

    function FX() {
      null !== jX && null !== ZX && (0, GX.u)("wasm_loaded", jX, `${ZX}:${(0,bX.j)()}`)
    }
    const xX = {
      ready: () => {
        QX.c.markAdmissionAwaited()
      },
      adEnded: () => {
        QX.c.markJoinAdEnded()
      },
      admitted: () => {
        QX.c.markAdmitted()
      }
    };
    var yX = CX(40908),
      kX = CX(40805),
      mX = CX(37989),
      vX = CX(1649),
      KX = CX(40654),
      qX = CX(10144),
      lX = CX(38010),
      YX = CX(42870),
      DX = CX(5525),
      IX = CX(42566),
      wX = CX(42637),
      HX = CX(42575);
    const sX = {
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

    function OX(XX) {
      const RX = {
        ...wX.e[XX]
      };
      for (const CX of Object.keys(sX[XX])) delete RX[CX];
      return RX
    }

    function gX() {
      var XX, RX;
      return null === (XX = null === (RX = (0, IX.h)()) || void 0 === RX ? void 0 : RX.localPlayerAlive()) || void 0 === XX || XX
    }

    function EX() {
      var XX, RX;
      return null !== (XX = null === (RX = (0, IX.h)()) || void 0 === RX ? void 0 : RX.localDeaths()) && void 0 !== XX ? XX : null
    }
    const tX = {
        current: gX,
        watch: XX => {
          let RX = gX(),
            CX = EX();
          return (0, DX.w)((() => {
            const fX = gX(),
              aX = EX(),
              nX = null !== aX && null !== CX && aX !== CX;
            CX = aX, nX ? (RX || XX(!0), XX(!1), fX && XX(!0), RX = fX) : fX !== RX && (RX = fX, XX(fX))
          }))
        }
      },
      rX = {
        states: {
          ...OX("states"),
          localPlayerAlive: tX
        },
        events: {
          ...OX("events"),
          localPlayerAliveSet: {
            watch: tX.watch
          }
        },
        commands: {
          ...OX("commands"),
          respawn: () => {
            var XX;
            null === (XX = (0, IX.h)()) || void 0 === XX || XX.respawn()
          },
          playEmote: XX => {
            var RX;
            null === (RX = (0, IX.h)()) || void 0 === RX || RX.send(HX.e.PlayEmote, (0, HX.E)({
              Qo: XX
            }))
          },
          applyTemporaryThirdPerson: XX => {
            var RX;
            let {
              durationMs: CX
            } = XX;
            null === (RX = (0, IX.h)()) || void 0 === RX || RX.thirdPersonFor(CX)
          },
          bindCustomButtonKeys: XX => {
            var RX;
            null === (RX = (0, IX.h)()) || void 0 === RX || RX.bindCustomButtonKeys(XX)
          },
          pressCustomButton: XX => {
            var RX;
            let {
              id: CX,
              down: fX
            } = XX;
            null === (RX = (0, IX.h)()) || void 0 === RX || RX.pressCustomButton(CX, fX)
          },
          setLookSensitivity: () => {},
          wakeUp: XX => {
            const RX = (0, HX.M)({
                Pc: XX
              }),
              CX = () => {
                const XX = (0, IX.h)();
                return !(null !== XX && void 0 !== XX && XX.isSessionLive) || XX.send(HX.e.StopSleeping, RX)
              };
            if (!CX()) {
              const XX = (0, DX.w)((() => {
                CX() && XX()
              }))
            }
          },
          setCameraZoom: XX => {
            var RX;
            null === (RX = (0, IX.h)()) || void 0 === RX || RX.setCameraZoom(XX)
          }
        },
        queries: OX("queries"),
        lookups: {
          ...OX("lookups"),
          cameraZoom: () => {
            var XX, RX;
            return null !== (XX = null === (RX = (0, IX.h)()) || void 0 === RX ? void 0 : RX.cameraZoom()) && void 0 !== XX ? XX : 0
          }
        }
      };
    var XR = CX(40673),
      RR = CX(42793),
      CR = CX(42800),
      fR = CX(42877),
      aR = CX(1340),
      nR = CX(115),
      AR = CX(5224),
      oR = CX(2507),
      iR = CX(1254);
    const LR = {
      Eo: () => (0, aR.f)(),
      inbuiltOverwritten: () => AR.h,
      reflectApplyHit: () => iR.b,
      definerHit: () => nR.currentUrl.c,
      emitReplaced: () => (0, iX.d)(),
      confirmMesh: () => (0, oR.d)(),
      confirmMeshHitStack: () => (0, oR.e)()
    };
    var cR = CX(42808),
      dR = CX(42893);
    var hR = CX(23),
      PR = CX(2148),
      GR = CX(2206),
      NR = CX(1812),
      eR = CX(2257),
      bR = CX(1275),
      QR = CX(1335),
      TR = CX(37743);

    function uR() {
      return QR.d.get().getCurrentLanguageCode()
    }

    function jR(XX) {
      const RX = () => {
        XX({
          translate: (XX, RX) => (0, bR.v)(uR(), XX, RX),
          keyBindingText: XX => {
            const RX = (0, GR.z)(XX, hR.d.get("isTouchScreen"));
            return null !== RX ? (0, bR.z)(uR(), RX.translationKey, RX.params) : (0, GR.s)((0, GR.v)(XX))
          },
          isFriend: eR.e,
          hiddenNames: PR.d.shown,
          loadsFontRest: (0, TR.c)(uR())
        })
      };
      let CX = !1;
      const fX = () => {
          const XX = uR();
          (0, bR.m)(XX).then((() => {
            CX || XX !== uR() || RX()
          }))
        },
        aX = () => NR.e.getSocialState().friends.map((XX => XX.name.toLowerCase())).sort().join(" ");
      let nX = aX();
      RX(), fX();
      const AX = [(0, QR.g)((() => {
        RX(), fX()
      })), (0, iX.m)("customBindingsChanged", RX), (0, iX.m)("appManagerUpdated|isTouchScreen", RX), (0, eR.b)((() => {
        const XX = aX();
        XX !== nX && (nX = XX, RX())
      })), PR.d.subscribe(RX)];
      return () => {
        CX = !0;
        for (const XX of AX) XX()
      }
    }
    var SR = CX(1281),
      zR = CX(5132),
      WR = CX(38303);
    const ZR = {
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
      wasmScreens: SR.wasmScreens
    };
    let JR = null;

    function pR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === JR ? function(XX) {
        var RX, CX;
        let fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [aX, nX] = XX.split(":"), AX = null !== (RX = null === (CX = ZR[aX]) || void 0 === CX ? void 0 : CX[nX]) && void 0 !== RX ? RX : XX;
        return AX.replace(/\{\{(\w+)\}\}/g, ((XX, RX) => {
          var CX;
          return null !== (CX = fX[RX]) && void 0 !== CX ? CX : XX
        }))
      }(XX, RX) : JR(XX, RX)
    }

    function BR(XX, RX) {
      (0, zR.d)();
      const CX = document.createElement("div");
      CX.setAttribute("role", "alertdialog"), CX.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const fX = document.createElement("div");
      fX.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const aX = document.createElement("h2");
      aX.textContent = pR(XX.title);
      const nX = document.createElement("p");
      if (nX.textContent = pR(XX.help, XX.helpValues), nX.style.whiteSpace = "pre-line", fX.append(aX, nX), XX.discordLink) {
        const XX = document.createElement("a");
        XX.href = WR.e, XX.target = "_blank", XX.rel = "noreferrer", XX.style.color = "#8ab4ff", XX.textContent = pR("wasmScreens:reportOnDiscord"), fX.append(XX)
      }
      const AX = document.createElement("div");
      return AX.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", fX.append(AX), CX.append(fX), document.body.append(CX), new Promise((fX => {
        const aX = XX => {
            null === RX || void 0 === RX || RX.removeEventListener("abort", nX), CX.remove(), fX(XX)
          },
          nX = () => {
            aX(!1)
          };
        null === RX || void 0 === RX || RX.addEventListener("abort", nX, {
          once: !0
        });
        const oX = (XX, RX) => {
          const CX = document.createElement("button");
          CX.textContent = pR(XX), CX.style.cssText = "padding:0.5rem 1.25rem;font:inherit", CX.addEventListener("click", (() => {
            aX(RX)
          })), AX.append(CX)
        };
        null !== XX.cancel && oX(XX.cancel, !1), oX(XX.confirm, !0)
      }))
    }
    var VR = CX(10136),
      MR = CX(691),
      UR = CX(1157),
      FR = CX(2174),
      xR = CX(381),
      yR = CX(2471),
      kR = CX(37600),
      mR = CX(2480),
      vR = CX(40333),
      KR = CX(5438),
      qR = CX(42666),
      lR = CX(748),
      YR = CX(710),
      DR = CX(740),
      IR = CX(4068),
      wR = CX(2165),
      HR = CX(2510),
      sR = CX(4504);
    let OR = null;
    var gR = CX(1288),
      ER = CX(1298),
      tR = CX(2024),
      rR = CX(5052),
      XC = CX(5110),
      RC = CX(4685),
      CC = CX(54),
      fC = CX(378),
      aC = CX(369),
      nC = CX(35394),
      AC = CX(355),
      oC = CX(42897),
      iC = CX(5532),
      LC = CX(5071);
    var cC = CX(5086),
      dC = CX(34);

    function hC(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var CX;
        const fX = RX(),
          aX = XX ? fX.getContext("webgl") : fX.getContext("webgl2");
        return null !== aX && (null === (CX = aX.getExtension("WEBGL_lose_context")) || void 0 === CX || CX.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var PC = CX(1837);
    var GC = CX(39199),
      NC = CX(42906);
    class eC {
      constructor(XX, RX, CX) {
        this.showView = XX, this.holdForAd = RX, this.render = CX
      }
      pointerUnlockRequestsChanged() {
        (0, oC.D)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, oC.r)())
        }]
      }
      setGameViewShown(XX) {
        this.showView(XX)
      }
      setGameView(XX) {
        (0, NC.j)(XX)
      }
      videoAdHold(XX, RX) {
        this.holdForAd(XX, RX)
      }
      gameRender() {
        return this.render()
      }
    }
    class bC {
      leave(XX) {
        ! function(XX) {
          if (null !== (0, hX.b)().websocketUrl) try {
            (0, DX.D)().leaveGame(XX)
          } finally {
            (0, hX.n)({
              websocketUrl: null
            })
          }
        }(XX)
      }
      isReplay() {
        return !1
      }
    }
    class QC {
      constructor(XX) {
        this.workMs = XX
      }
      watchFrameStarts(XX) {
        return (0, DX.r)(XX)
      }
      watchFrames(XX) {
        return (0, DX.n)(XX)
      }
      watchTicks(XX) {
        return (0, DX.w)(XX)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var TC = CX(42857),
      uC = CX(42915);

    function jC(XX) {
      return XX >= 0 ? Math.min(1, XX) : 0
    }

    function SC(XX, RX) {
      const {
        fade: CX
      } = XX;
      return null === CX || RX - CX.at >= CX.ms ? XX.volume : CX.from + (XX.volume - CX.from) * Math.max(0, (RX - CX.at) / CX.ms)
    }

    function zC(XX) {
      const RX = Object.entries(XX),
        CX = new Uint32Array(RX.length);
      let fX = 0;
      for (const [AX, [, oX]] of RX.entries()) CX[AX] = oX.length, fX += oX.length;
      const aX = new Float64Array(3 * fX);
      let nX = 0;
      for (const [, AX] of RX)
        for (const XX of AX) aX.set(XX, nX), nX += 3;
      return {
        blocks: RX.map((XX => {
          let [RX] = XX;
          return RX
        })).join("\0"),
        counts: CX,
        values: aX
      }
    }
    class WC {
      constructor(XX, RX) {
        this.core = XX, this.warn = RX, this.latest = 0
      }
      async feed() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZC;
        const RX = ++this.latest;
        let CX;
        try {
          CX = await XX()
        } catch (fX) {
          return void(this.core.isStopped || RX !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", fX))
        }
        RX === this.latest && (this.core.setBlockColours(CX) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function ZC() {
      return zC((await CX.e(235).then((() => CX(35613)))).averageColors)
    }
    var JC = CX(5536),
      pC = CX(5538),
      BC = CX(42615),
      VC = CX(4457),
      MC = CX(37550),
      UC = CX(42734),
      FC = CX(677),
      xC = CX(38505),
      yC = CX(671),
      kC = CX(395),
      mC = CX(42700);
    const vC = [3e4, 12e4, 3e5];
    class KC extends Error {}
    const qC = {
      mobTypes: FC.n,
      vehicleTypes: xC.e,
      mobAiStates: FC.j,
      playerPoses: yC.r
    };
    var lC = CX(42683),
      YC = CX(42712),
      DC = CX(42766),
      IC = CX(1406),
      wC = CX(4016),
      HC = CX(42922),
      sC = CX(42931),
      OC = CX(2536),
      gC = CX(40639),
      EC = CX(5555),
      tC = CX(3440);
    const rC = tC.v.KeysDisabled | tC.v.LookFrozen | tC.v.ClicksSuppressed,
      Xf = OC.j;
    var Rf = (0, sC.b)("resumingConn");
    class Cf {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = XX, this.now = RX, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, Rf, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new gC.b({
          reconnect: XX => this.reconnect(XX),
          isLive: () => XX.isLive(),
          onReconnected: RX => {
            this.landed = RX, XX.onReconnected(RX), this.landIfResumed()
          },
          onGaveUp: (RX, CX) => {
            this.abortAttempt(), XX.onGaveUp(RX, CX)
          },
          freeze: RX => {
            XX.tV(RX), (0, EC.l)(rC, RX ? rC : 0, "reconnectFreeze")
          },
          releaseSeat: XX => {
            this.releaseSeat(XX)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, HC.d)(this, Rf)[Rf]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(XX) {
        let {
          conn: RX,
          graceMs: CX,
          sessionBased: fX,
          replayOffer: aX
        } = XX;
        this.session.onInitialInfo(CX, fX), this.isResuming() && (this.initialInfoConn = RX, this.initialInfoOffer = aX, this.landIfResumed())
      }
      onResumeComplete(XX) {
        0 !== XX && (XX === (0, HC.d)(this, Rf)[Rf] ? ((0, HC.d)(this, Rf)[Rf] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = XX))
      }
      onDropped(XX) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, HC.d)(this, Rf)[Rf] = 0, this.session.onConnectionLost(XX)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, HC.d)(this, Rf)[Rf] = 0, this.session.end()
      }
      reconnect(XX) {
        const RX = this.attempt;
        if (null !== RX && this.awaitingJoinRoom(RX)) return RX.result;
        this.abortAttempt();
        const CX = new AbortController,
          fX = this.drops,
          aX = {
            attachedAt: null
          },
          nX = this.shell.reconnect(XX, CX.signal, (() => {
            aX.attachedAt = this.now()
          })).then((XX => {
            if (this.clearAttempt(AX), this.drops !== fX) throw new Error("the resumed room dropped before its attempt settled");
            return XX
          }), (XX => {
            throw this.clearAttempt(AX), XX
          })),
          AX = {
            abort: CX,
            socket: aX,
            result: nX
          };
        return this.attempt = AX, nX
      }
      clearAttempt(XX) {
        this.attempt === XX && (this.attempt = null)
      }
      abortAttempt() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const RX = this.attempt;
        this.attempt = null, null === RX || void 0 === RX || RX.abort.abort(XX)
      }
      awaitingJoinRoom(XX) {
        const RX = XX.socket.attachedAt;
        return null !== RX && this.now() - RX < Xf
      }
      releaseSeat(XX) {
        const RX = this.attempt,
          CX = null !== RX && this.awaitingJoinRoom(RX);
        this.abortAttempt(new RR.s), CX || this.shell.releaseSeat(XX)
      }
      landIfResumed() {
        const XX = this.landed;
        if (null !== XX && XX.conn === this.initialInfoConn) {
          const RX = this.initialInfoOffer && this.completedEarlyConn !== XX.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !RX) return void this.session.onResumed();
          (0, HC.d)(this, Rf)[Rf] = XX.conn, this.session.onResuming()
        }
      }
    }
    var ff = CX(40647),
      af = CX(42938),
      nf = CX(37994),
      Af = CX(37991),
      of = CX(2385),
      Lf = CX(2110),
      df = CX(4961),
      hf = CX(42742),
      Pf = CX(5941);

    function Gf(XX) {
      let {
        pack: RX,
        gameSource: CX
      } = XX;
      if (null !== CX && "" !== CX) return `game:${CX}`;
      if (null === RX) return "default";
      const {
        id: fX,
        version: aX
      } = RX.metaData;
      if (fX !== of.m.CUSTOM) return `${fX}@${aX}`;
      const nX = [];
      for (const AX of [RX.textureOverrides, RX.modelOverrides, RX.animations])
        for (const [XX, RX] of Object.entries(null !== AX && void 0 !== AX ? AX : {})) nX.push(`${XX}:${RX.length}`);
      return `${fX}:${(0,Lf.w)(nX.join())}`
    }
    var Nf = CX(5100),
      ef = CX(4476),
      bf = CX(42947),
      Qf = CX(713),
      Tf = CX(4485),
      uf = CX(104),
      jf = CX(4091),
      Sf = CX(4080),
      zf = CX(5196),
      Wf = CX(4972),
      Zf = CX(42784),
      Jf = CX(42777),
      pf = CX(3442),
      Bf = CX(1803),
      Vf = CX(1851),
      Mf = CX(1385),
      Uf = CX(123),
      Ff = CX(333),
      xf = CX(40689),
      yf = CX(3445),
      kf = CX(5548);
    const mf = new Set([JC.vb.KeyDown, JC.vb.MouseMove, JC.vb.MouseDown, JC.vb.Wheel, JC.vb.TouchStart, JC.vb.TouchMove]);

    function vf(XX) {
      return (XX.shiftKey ? JC.Kb.Shift : 0) | (XX.ctrlKey ? JC.Kb.Ctrl : 0) | (XX.altKey ? JC.Kb.Alt : 0) | (XX.metaKey ? JC.Kb.Meta : 0) | ("repeat" in XX && XX.repeat ? JC.Kb.Repeat : 0) | (XX.isTrusted ? 0 : JC.Kb.Untrusted | function(XX) {
        try {
          const {
            editable: RX,
            outsideView: CX
          } = (0, xf.h)(XX.target);
          return (RX ? JC.Kb.UntrustedEditable : 0) | (CX ? JC.Kb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(XX))
    }

    function Kf(XX) {
      return "touchOnly" !== (0, Uf.c)() && "function" === typeof XX.requestPointerLock
    }

    function qf(XX) {
      return 0 === XX.button ? XX.altKey ? kf.l["Alt+Left Click"] : kf.l.Mouse1 : 1 === XX.button ? kf.l.Mouse2 : kf.l.Mouse3
    }
    const lf = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Yf = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Df = 32768,
      If = 1;

    function wf(XX) {
      return Math.min(Math.max(Math.round(XX), 0), 65535)
    }

    function Hf(XX, RX, CX) {
      const fX = [],
        aX = (XX, RX, CX, aX) => {
          const nX = XX => {
            (0, Vf.r)(XX) || CX(XX)
          };
          XX.addEventListener(RX, nX, aX), fX.push((() => {
            XX.removeEventListener(RX, nX, aX)
          }))
        },
        nX = {
          capture: !0,
          passive: !0
        },
        AX = (XX, CX, fX, aX, nX) => (!(0, yf.b)() || !mf.has(XX)) && (RX(XX, CX, fX, aX, nX), !0),
        oX = () => document.pointerLockElement === XX,
        iX = (0, Ff.d)(),
        LX = XX => {
          XX.ctrlKey && CX.ctrlCombosAreGames() && !(0, EC.h)(XX.target) && XX.preventDefault()
        },
        cX = (XX, fX, aX) => {
          CX.inspect(XX, fX, !1), RX(JC.vb.KeyUp, fX, 0, 0, (0, pf.r)(aX, XX.timeStamp)), CX.keyReleased(fX)
        },
        dX = new Map,
        hX = (XX, RX, CX) => XX[CX] || ("AltRight" === RX || "ControlLeft" === RX) && XX.getModifierState("AltGraph"),
        PX = new Map,
        GX = () => {
          dX.clear(), PX.clear()
        },
        NX = XX => {
          if (XX.isTrusted && document.hasFocus())
            for (const [RX, CX] of PX) PX.delete(RX), hX(XX, RX, CX) || (dX.delete(RX), cX(XX, kf.l[RX], vf(XX)))
        };
      XX.tabIndex = -1;
      let eX = 0,
        bX = 0;
      const QX = () => {
        const RX = XX.getBoundingClientRect();
        eX = RX.left, bX = RX.top
      };
      let TX = "mouse";
      const uX = () => !oX() && ("mouse" === TX || !CX.touchUiShown()),
        jX = (XX, RX, CX) => {
          const fX = (wf(XX.clientX - eX) | wf(XX.clientY - bX) << 16) >>> 0;
          AX(JC.vb.MouseMove, JC.Nb.Point, RX, CX, fX)
        };
      let SX = !1,
        zX = 0;
      const WX = () => {
        SX && (SX = !1, CX.viewShown() && (0, oC.P)())
      };
      fX.push((() => {
        clearTimeout(zX)
      })), aX(window, "keydown", (XX => {
        "Escape" === XX.key ? (0, oC.H)(!0) : XX.repeat || (0, EC.h)(XX.target) || (SX = !0, clearTimeout(zX), zX = window.setTimeout(WX, 0))
      }), nX), aX(window, "keydown", (XX => {
        WX(), LX(XX), NX(XX);
        const RX = kf.l[XX.code];
        if ("number" !== typeof RX || !CX.viewShown()) return;
        const fX = (0, EC.h)(XX.target);
        fX || !CX.prevents(RX) && !lf.has(XX.code) || XX.preventDefault(), XX.repeat || CX.inspect(XX, RX, !0), AX(JC.vb.KeyDown, RX, 0, 0, (0, pf.r)(vf(XX), XX.timeStamp)) && dX.set(XX.code, RX), fX || CX.keyPressed(RX)
      }), {
        capture: !1,
        passive: !1
      }), aX(window, "keyup", (XX => {
        "Escape" === XX.key && (0, oC.H)(!1), LX(XX), dX.delete(XX.code), PX.delete(XX.code), NX(XX);
        const RX = kf.l[XX.code];
        "number" === typeof RX && cX(XX, RX, vf(XX))
      }), {
        capture: !0,
        passive: !1
      }), aX(window, "mousemove", (XX => {
        "mouse" === TX && uX() ? jX(XX, XX.movementX, XX.movementY) : oX() ? AX(JC.vb.MouseMove, JC.Nb.Stamped, XX.movementX, XX.movementY, (0, pf.r)(0, XX.timeStamp)) : AX(JC.vb.MouseMove, 0, XX.movementX, XX.movementY, 0)
      }), nX);
      let ZX = 0,
        JX = 0;
      const pX = [];
      let BX = !1,
        VX = !1;
      aX(XX, "mousedown", (XX => {
        if ((0, yf.b)()) return;
        NX(XX);
        const fX = 1 << XX.button;
        if (!oX() && (0, oC.O)() && (0, oC.d)() && (VX = !0, !BX)) return void(ZX |= fX);
        ZX &= ~fX;
        const aX = XX.button <= 2 ? qf(XX) : void 0;
        void 0 !== aX && (pX[XX.button] = aX, CX.inspect(XX, aX, !0)), uX() && jX(XX, 0, 0), RX(JC.vb.MouseDown, XX.button, XX.clientX, XX.clientY, (0, pf.r)(vf(XX), XX.timeStamp)), JX |= fX, void 0 !== aX && CX.keyPressed(aX)
      }), nX), aX(window, "mouseup", (XX => {
        var fX;
        NX(XX);
        const aX = 1 << XX.button,
          nX = 0 !== (ZX & ~JX & aX);
        if (ZX &= ~aX, JX &= ~aX, nX) return;
        const AX = XX.button <= 2 ? null !== (fX = pX[XX.button]) && void 0 !== fX ? fX : qf(XX) : void 0;
        void 0 !== AX && CX.inspect(XX, AX, !1), RX(JC.vb.MouseUp, XX.button, XX.clientX, XX.clientY, (0, pf.r)(vf(XX), XX.timeStamp)), void 0 !== AX && CX.keyReleased(AX)
      }), nX), aX(XX, "contextmenu", (XX => {
        XX.preventDefault()
      }), {
        passive: !1
      });
      const MX = XX => {
        (oX() || (0, oC.n)() && (0, Mf.r)()) && (XX.ctrlKey || iX && !document.fullscreenElement) && XX.preventDefault()
      };
      aX(XX, "wheel", (XX => {
        MX(XX), NX(XX), AX(JC.vb.Wheel, XX.deltaMode, XX.deltaX, XX.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const UX = {
          capture: !0,
          passive: !1
        },
        FX = XX => {
          XX ? window.addEventListener("wheel", MX, UX) : window.removeEventListener("wheel", MX, UX)
        };
      FX((0, oC.n)()), fX.push((0, oC.y)(FX)), fX.push((() => {
        FX(!1)
      }));
      const xX = new Map,
        yX = new Set,
        kX = XX => {
          const RX = "stylus" === XX.touchType;
          for (const CX of xX.values())
            if (!CX.touched && (RX || Math.abs(XX.clientX - CX.x) <= If && Math.abs(XX.clientY - CX.y) <= If)) return CX.touched = !0, !0;
          return !1
        },
        mX = XX => 32767 & XX,
        vX = new Set,
        KX = XX => CX => {
          const fX = (0, pf.r)(vf(CX), CX.timeStamp);
          XX !== JC.vb.TouchStart && XX !== JC.vb.TouchMove || ((XX, CX) => {
            const fX = XX.touches;
            if (fX)
              for (const aX of vX) {
                let XX = !1;
                for (let RX = 0; RX < fX.length && !XX; RX++) XX = mX(fX[RX].identifier) === aX;
                XX || (vX.delete(aX), RX(JC.vb.TouchCancel, aX, 0, 0, CX))
              }
          })(CX, fX);
          const aX = CX.changedTouches;
          for (let RX = 0; RX < aX.length; RX++) {
            const CX = aX[RX];
            if (XX === JC.vb.TouchStart && kX(CX) && yX.add(CX.identifier), yX.has(CX.identifier)) {
              XX !== JC.vb.TouchEnd && XX !== JC.vb.TouchCancel || yX.delete(CX.identifier);
              continue
            }
            const nX = mX(CX.identifier),
              oX = AX(XX, nX, CX.clientX - eX, CX.clientY - bX, fX);
            XX === JC.vb.TouchStart ? oX && vX.add(nX) : XX !== JC.vb.TouchMove && vX.delete(nX)
          }
        },
        qX = KX(JC.vb.TouchStart);
      aX(XX, "touchstart", (XX => {
        XX.preventDefault(), (0, yf.b)() || (CX.touchStarting(), qX(XX))
      }), {
        passive: !1
      }), aX(XX, "touchmove", KX(JC.vb.TouchMove), nX), aX(XX, "touchend", KX(JC.vb.TouchEnd), nX), aX(XX, "touchcancel", KX(JC.vb.TouchCancel), nX);
      const lX = XX => Df | 32767 & XX,
        YX = (XX, RX) => {
          AX(XX, lX(RX.pointerId), RX.clientX - eX, RX.clientY - bX, (0, pf.r)(vf(RX), RX.timeStamp))
        };
      aX(window, "pointerdown", (RX => {
        TX = RX.pointerType, "mouse" === RX.pointerType && RX.target !== XX && CX.viewShown() && (0, oC.R)()
      }), nX), aX(XX, "pointerdown", (XX => {
        "pen" === XX.pointerType && 0 === XX.button && (0, oC.n)() && (0, Mf.r)() && (XX.preventDefault(), (0, yf.b)() || (xX.set(XX.pointerId, {
          x: XX.clientX,
          y: XX.clientY,
          touched: !1
        }), CX.touchStarting(), YX(JC.vb.TouchStart, XX)))
      }), {
        passive: !1
      }), aX(window, "pointermove", (XX => {
        TX = XX.pointerType, xX.has(XX.pointerId) && YX(JC.vb.TouchMove, XX), "mouse" !== XX.pointerType && uX() && jX(XX, 0, 0)
      }), nX);
      const DX = XX => RX => {
        xX.delete(RX.pointerId) && YX(XX, RX)
      };
      aX(window, "pointerup", DX(JC.vb.TouchEnd), nX), aX(window, "pointercancel", DX(JC.vb.TouchCancel), nX);
      let IX = 0,
        wX = !1;
      const HX = () => {
          IX = 0, wX && CX.coverHeld() || (QX(), CX.resized())
        },
        sX = () => {
          if (wX && CX.coverHeld()) return;
          const XX = CX.sizeCanvas();
          null !== XX && (wX = !0, RX(JC.vb.Resize, 0, XX.cssWidth, XX.cssHeight, (0, pf.k)(XX.renderScale))), QX(), CX.resized(), 0 === IX && (IX = requestAnimationFrame(HX))
        };
      aX(window, "resize", sX, nX), fX.push(CX.watchRenderScale(sX)), fX.push((() => {
        cancelAnimationFrame(IX)
      })), aX(window, "focus", (XX => {
        XX.isTrusted && (RX(JC.vb.Focus, 0, 0, 0, 0), CX.viewShown() && (0, oC.R)())
      }), {
        passive: !0
      });
      const OX = () => {
          (0, oC.H)(!1), ZX = 0
        },
        gX = () => {
          vX.clear(), xX.clear(), yX.clear()
        };
      let EX = 0,
        tX = 0;
      aX(window, "blur", (fX => {
        OX(), (0, oC.j)();
        for (const XX of dX.keys()) {
          const RX = Yf.get(XX);
          void 0 !== RX && PX.set(XX, RX)
        }
        fX.isTrusted && ((XX => {
          for (const [CX, fX] of xX) RX(JC.vb.TouchCancel, lX(CX), fX.x, fX.y, (0, pf.r)(0, XX));
          xX.clear()
        })(fX.timeStamp), RX(JC.vb.Blur, JC.s.KeepTouches, 0, 0, 0)), iX && fX.isTrusted && (clearTimeout(tX), tX = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const XX of dX.values()) cX(fX, XX, 0);
            GX()
          }
        }), 0)), clearTimeout(EX), EX = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Mf.r)() && CX.viewShown() && XX.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), fX.push((() => {
        clearTimeout(EX), clearTimeout(tX)
      })), aX(window, "mousedown", (RX => {
        iX && RX.isTrusted && !document.hasFocus() && (0, Mf.r)() && CX.viewShown() && (window.focus(), XX.focus({
          preventScroll: !0
        }))
      }), nX), aX(document, "visibilitychange", (() => {
        document.hidden ? (RX(JC.vb.Blur, 0, 0, 0, 0), gX()) : document.hasFocus() && RX(JC.vb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), fX.push((0, yf.g)((() => {
        OX(), RX(JC.vb.Blur, JC.s.Release, 0, 0, 0), CX.keysReleased(), GX(), JX = 0, gX(), RX(JC.vb.Joystick, 0, 0, 0, 0), document.hasFocus() && RX(JC.vb.Focus, 0, 0, 0, 0)
      })));
      const rX = !CX.canLock(),
        XR = () => rX && !(0, oC.n)() ? JC.hc.Lockless : JC.hc.Released,
        RR = () => {
          oX() && (BX = !1, VX = !1), RX(JC.vb.PointerLock, oX() ? JC.hc.Locked : XR(), 0, 0, 0), (0, oC.M)(oX())
        };
      return aX(document, "pointerlockchange", RR, {
        passive: !0
      }), aX(document, "pointerlockerror", (() => {
        BX ||= VX, VX = !1, (0, oC.v)()
      }), {
        passive: !0
      }), rX && fX.push((0, oC.y)((() => {
        RX(JC.vb.PointerLock, XR(), 0, 0, 0)
      }))), sX(), RX(document.hasFocus() ? JC.vb.Focus : JC.vb.Blur, 0, 0, 0, 0), RR(), () => {
        for (const XX of fX.splice(0)) XX()
      }
    }
    var sf = CX(4381),
      Of = CX(35438),
      gf = CX(35421),
      Ef = CX(2210);
    const tf = new Map(kf.b.map(((XX, RX) => [XX, RX]))),
      rf = ["jump", "primary-fire", "alt-fire"],
      Xa = ["primary-fire", "alt-fire"];

    function Ra(XX) {
      return `${Ef.c}${XX}`
    }
    const Ca = ["forward", "backward", "left", "right", "sprint", "jump"];

    function fa(XX) {
      const RX = [];
      for (const CX of XX) {
        const XX = "string" === typeof CX ? kf.l[CX] : void 0;
        "number" === typeof XX && RX.push(XX)
      }
      return RX
    }
    class aa {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [XX, RX] of Object.entries(kf.f)) this.keys.set(XX, RX);
        this.updateKeySets()
      }
      prevents(XX) {
        return this.preventKeys.has(XX)
      }
      moves(XX) {
        return this.movementKeys.has(XX)
      }
      checks(XX, RX) {
        return (RX ? this.checkedDown : this.checkedUp).has(XX)
      }
      sync(XX, RX) {
        for (const [CX, fX] of this.keys) {
          const aX = XX(Ra(CX)),
            nX = Array.isArray(aX) ? fa(aX) : kf.f[CX];
          (nX.length !== fX.length || nX.some(((XX, RX) => XX !== fX[RX]))) && this.bind(CX, nX, RX)
        }
      }
      bind(XX, RX, CX) {
        const fX = tf.get(XX);
        if (void 0 !== fX) {
          CX(JC.vb.Binding, 0, 0, 0, fX | JC.p.Clear << 8);
          for (const nX of [...RX, ...null !== (aX = kf.h[XX]) && void 0 !== aX ? aX : []]) {
            var aX;
            CX(JC.vb.Binding, nX, 0, 0, fX | JC.p.Add << 8)
          }
          this.keys.set(XX, RX), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const fX of kf.p)
          for (const RX of null !== (XX = this.keys.get(kf.b[fX])) && void 0 !== XX ? XX : []) {
            var XX;
            this.preventKeys.add(RX)
          }
        this.movementKeys.clear();
        for (const fX of Ca)
          for (const XX of null !== (RX = this.keys.get(fX)) && void 0 !== RX ? RX : []) {
            var RX;
            this.movementKeys.add(XX)
          }
        for (const [fX, aX] of [
            [this.checkedDown, rf],
            [this.checkedUp, Xa]
          ]) {
          fX.clear();
          for (const XX of aX)
            for (const RX of null !== (CX = this.keys.get(XX)) && void 0 !== CX ? CX : []) {
              var CX;
              fX.add(RX)
            }
        }
      }
    }
    var na = CX(5542),
      Aa = CX(38125);
    const oa = "[bloxd-wasm-client]";

    function ia() {
      return "inGame" === hR.d.get("gameState") && !(0, Bf.s)()
    }
    let La = null;

    function ca(XX, RX) {
      La && RX.writePendingInput() && La.push(function(XX, RX) {
        let CX = "";
        for (const fX of RX) CX += fX.toString(16).padStart(2, "0");
        return CX ? `${XX} ${CX}` : String(XX)
      }(XX, RX.rings.input.written()))
    }
    const da = [];

    function ha(XX, RX, CX, fX) {
      XX === JC.bb.InputAction && fX === JC.qb && da.push(RX.getUint32(CX, !0))
    }
    var Pa = CX(42950),
      Ga = CX(289),
      Na = CX(139);
    const ea = new Set(["android", "ios"]);
    let ba = null;

    function Qa() {
      return ba ??= function() {
        let XX = null;
        try {
          var RX, CX, fX;
          const aX = document.createElement("canvas"),
            nX = {
              powerPreference: Na.e
            };
          if (XX = null !== (RX = aX.getContext("webgl2", nX)) && void 0 !== RX ? RX : aX.getContext("webgl", nX), !XX) return null;
          const AX = XX.getExtension("WEBGL_debug_renderer_info");
          if (!AX) return "unknown";
          const oX = String(null !== (CX = XX.getParameter(AX.UNMASKED_RENDERER_WEBGL)) && void 0 !== CX ? CX : "");
          return "" === oX ? "unknown" : (0, Ga.d)(String(null !== (fX = XX.getParameter(AX.UNMASKED_VENDOR_WEBGL)) && void 0 !== fX ? fX : ""), oX)
        } catch {
          return null
        } finally {
          try {
            var aX, nX;
            null === (aX = XX) || void 0 === aX || null === (nX = aX.getExtension("WEBGL_lose_context")) || void 0 === nX || nX.loseContext()
          } catch {}
        }
      }(), ba
    }

    function Ta(XX) {
      const RX = (0, uf.pageOperatingSystem)();
      return null === RX ? null : function(XX, RX, CX) {
        const fX = "software_adapter" === XX.reason ? null : XX.adapter,
          aX = null === fX || "" === fX.vendor ? null : (0, Ga.c)(fX.vendor, fX.architecture);
        return null !== aX && "other_intel" !== aX ? aX : ea.has(RX) ? null : CX()
      }(XX, RX, Qa)
    }
    const ua = 6e4,
      ja = 3e5;
    var Sa = CX(4882);
    const za = "wasmJoinWarm",
      Wa = 8,
      Za = 64;

    function Ja(XX) {
      return "number" === typeof XX && Number.isInteger(XX) && XX >= 0 && XX <= 4294967295
    }

    function pa(XX) {
      if ("object" !== typeof XX || null === XX) return !1;
      const {
        game: RX,
        codes: CX
      } = XX;
      return "string" === typeof RX && "" !== RX && Array.isArray(CX) && CX.every(Ja)
    }

    function Ba(XX) {
      const RX = XX.getItem(za);
      return Array.isArray(RX) ? RX.filter(pa).slice(0, Wa) : []
    }

    function Va(XX) {
      var RX;
      const CX = Ba(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dC.k),
        fX = null === XX ? CX[0] : CX.find((RX => RX.game === XX));
      return Uint32Array.from(null !== (RX = null === fX || void 0 === fX ? void 0 : fX.codes.slice(0, Za)) && void 0 !== RX ? RX : [])
    }
    var Ma = CX(42953),
      Ua = CX(15);

    function Fa(XX, RX) {
      const CX = Ua.jb.encode(RX);
      ! function(XX, RX) {
        let CX = RX >= 0 ? 2 * RX : 2 * -RX - 1;
        for (; CX >= 128;) XX.push(CX % 128 | 128), CX = Math.floor(CX / 128);
        XX.push(CX)
      }(XX, CX.length);
      for (const fX of CX) XX.push(fX)
    }
    let xa, ya, ka;
    (() => {
      const XX = ["length", 1, 0, void 0, "b", 204, 234, 5, 189, 1023, 2, 250, 232, 65536, "d", "a", 10, 55296, 56320, 6, 12, 63, 128, 3, "e", 55, 192, 168, "Invalid byte index", 4, 255, 224, 79, 31, "Invalid continuation byte", 240, "c", 15, 7, 18, !1, 82, "r", 101, "resolv", "then", "postCo", "okies", "h", "g", 154, "k", "i", 149, 68, 56319, 167, 64512, 142, 65535, 22, 57343, "Lone s", "urroga", "te U+", 16, " is no", "t a sc", "alar v", "alue", 4294967168, 4294965248, 153, 4294901760, 4292870144, 106, 222, 74, 147, 162, 117, 2048, 248, 191, 1114111, "Invalid UTF-8 detected", 188, "3.0.0", "undefi", "ned", 8, "s55hiK", "n", 512, "012345", 69, 141, 57, 32, 24, 19, 64, 190, 181, 80, 218, 220, "j", "Block ", "image "];

      function RX() {}
      "OcrSO_4" in RX && function() {
        ! function(...RX) {
          function CX(...RX) {
            for (cX(RX[XX[0]] = XX[1], RX[XX[8]] = [], RX[XX[4]] = XX[2], RX[-XX[5]] = RX[XX[2]].length, RX[XX[6]] = XX[3], RX[XX[7]] = XX[3]); RX[XX[4]] < RX[-XX[5]];) cX(RX[XX[6]] = RX[XX[2]].charCodeAt(RX[XX[4]]++), RX[XX[6]] >= XX[17] && RX[XX[6]] <= XX[55] && RX[XX[4]] < RX[-XX[5]] ? (RX[XX[7]] = RX[XX[2]].charCodeAt(RX[XX[4]]++), (RX[XX[7]] & XX[57]) == XX[18] ? RX[XX[8]].push(((RX[XX[6]] & XX[9]) << XX[16]) + (RX[XX[7]] & XX[9]) + XX[13]) : (RX[XX[8]].push(RX[XX[6]]), RX[XX[4]]--)) : RX[XX[8]].push(RX[XX[6]]));
            return RX[XX[8]]
          }

          function fX(...CX) {
            for (cX(CX[XX[0]] = XX[1], CX[-XX[11]] = CX[XX[2]].length, CX[XX[10]] = -XX[1], CX[-XX[12]] = XX[3], CX[XX[14]] = ""); ++CX[XX[10]] < CX[-XX[11]];) CX[-XX[12]] = CX[XX[2]][CX[XX[10]]], CX[-XX[12]] > XX[59] && cX(CX[-XX[12]] -= XX[13], CX[XX[14]] += RX[XX[15]](CX[-XX[12]] >>> XX[16] & XX[9] | XX[17]), CX[-XX[12]] = XX[18] | CX[-XX[12]] & XX[9]), CX[XX[14]] += RX[XX[15]](CX[-XX[12]]);
            return CX[XX[14]]
          }

          function aX(...RX) {
            if (RX[XX[0]] = XX[1], RX[XX[2]] >= XX[17] && RX[XX[2]] <= XX[61]) throw Error(XX[62] + XX[63] + XX[64] + RX[XX[2]].toString(XX[65]).toUpperCase() + (XX[66] + XX[67] + XX[68] + XX[69]))
          }

          function nX(...CX) {
            return CX[XX[0]] = XX[10], RX[XX[15]](CX[XX[2]] >> CX[XX[1]] & XX[21] | XX[22])
          }

          function AX(...CX) {
            return CX[XX[0]] = XX[1], (CX[XX[2]] & XX[70]) == XX[2] ? RX[XX[15]](CX[XX[2]]) : (CX[XX[1]] = "", (CX[XX[2]] & XX[71]) == XX[2] ? CX[XX[1]] = RX[XX[15]](CX[XX[2]] >> XX[19] & XX[33] | XX[26]) : (CX[XX[2]] & XX[73]) == XX[2] ? cX(aX(CX[XX[2]]), CX[XX[1]] = RX[XX[15]](CX[XX[2]] >> XX[20] & XX[37] | XX[31]), CX[XX[1]] += nX(CX[XX[2]], XX[19])) : (CX[XX[2]] & XX[74]) == XX[2] && cX(CX[XX[1]] = RX[XX[15]](CX[XX[2]] >> XX[39] & XX[38] | XX[35]), CX[XX[1]] += nX(CX[XX[2]], XX[20]), CX[XX[1]] += nX(CX[XX[2]], XX[19])), CX[XX[1]] += RX[XX[15]](CX[XX[2]] & XX[21] | XX[22]), CX[XX[1]])
          }

          function oX(...RX) {
            for (cX(RX[XX[0]] = XX[1], RX[XX[15]] = CX(RX[XX[2]]), RX[XX[4]] = RX[XX[15]].length, RX[XX[23]] = -XX[1], RX[XX[14]] = XX[3], RX[XX[24]] = ""); ++RX[XX[23]] < RX[XX[4]];) cX(RX[XX[14]] = RX[XX[15]][RX[XX[23]]], RX[XX[24]] += AX(RX[XX[14]]));
            return RX[XX[24]]
          }

          function iX(...CX) {
            if (CX[XX[0]] = XX[2], RX[-XX[25]] >= RX[XX[27]]) throw Error(XX[28]);
            if (cX(CX[XX[15]] = RX[XX[29]][RX[-XX[25]]] & XX[30], RX[-XX[25]]++), (CX[XX[15]] & XX[26]) == XX[22]) return CX[XX[15]] & XX[21];
            throw Error(XX[34])
          }

          function LX(...CX) {
            if (cX(CX[XX[0]] = XX[2], CX[XX[15]] = XX[3], CX[XX[4]] = XX[3], CX[XX[36]] = XX[3], CX[XX[23]] = XX[3], CX[-XX[32]] = XX[3]), RX[-XX[25]] > RX[XX[27]]) throw Error(XX[28]);
            if (RX[-XX[25]] == RX[XX[27]]) return XX[40];
            if (cX(CX[XX[15]] = RX[XX[29]][RX[-XX[25]]] & XX[30], RX[-XX[25]]++), (CX[XX[15]] & XX[22]) == XX[2]) return CX[XX[15]];
            if ((CX[XX[15]] & XX[31]) == XX[26]) {
              if (cX(CX[XX[4]] = iX(), CX[-XX[32]] = (CX[XX[15]] & XX[33]) << XX[19] | CX[XX[4]]), CX[-XX[32]] >= XX[22]) return CX[-XX[32]];
              throw Error(XX[34])
            }
            if ((CX[XX[15]] & XX[35]) == XX[31]) {
              if (cX(CX[XX[4]] = iX(), CX[XX[36]] = iX(), CX[-XX[32]] = (CX[XX[15]] & XX[37]) << XX[20] | CX[XX[4]] << XX[19] | CX[XX[36]]), CX[-XX[32]] >= XX[81]) return aX(CX[-XX[32]]), CX[-XX[32]];
              throw Error(XX[34])
            }
            if ((CX[XX[15]] & XX[82]) == XX[35] && (cX(CX[XX[4]] = iX(), CX[XX[36]] = iX(), CX[XX[23]] = iX(), CX[-XX[32]] = (CX[XX[15]] & XX[38]) << XX[39] | CX[XX[4]] << XX[20] | CX[XX[36]] << XX[19] | CX[XX[23]]), CX[-XX[32]] >= XX[13] && CX[-XX[32]] <= XX[84])) return CX[-XX[32]];
            throw Error(XX[85])
          }

          function dX(...aX) {
            for (cX(aX[XX[0]] = XX[1], RX[XX[29]] = CX(aX[XX[2]]), RX[XX[27]] = RX[XX[29]].length, RX[-XX[25]] = XX[2], aX[-XX[41]] = [], aX[XX[4]] = XX[3]);
              (aX[XX[4]] = LX()) !== XX[40];) aX[-XX[41]].push(aX[XX[4]]);
            return fX(aX[-XX[41]])
          }
          cX(RX[XX[0]] = XX[1], RX[XX[15]] = String.fromCharCode), cX(RX[XX[29]] = XX[3], RX[XX[27]] = XX[3], RX[-XX[25]] = XX[3]), cX(RX[XX[2]].version = XX[87], RX[XX[2]].encode = oX, RX[XX[2]].decode = dX)
        }(typeof exports === XX[88] + XX[89] ? this.utf8 = {} : exports)
      }();
      const fX = (XX[2], Ua[XX[42]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        aX = (XX[2], Ua[XX[42]])("QkFCWUxPTg=="),
        nX = (XX[2], Ua[XX[42]])("QW5kZXNpdGU="),
        AX = (XX[2], Ua[XX[42]])("U21vb3RoIEdyYW5pdGU="),
        oX = (XX[2], Ua[XX[42]])("RGlvcml0ZQ=="),
        iX = async (fX, aX, nX, AX) => {
          "VeZnwS" in RX && function(...RX) {
            RX[XX[0]] = XX[2]
          }();
          const [{
            clientSideServerUrls: oX
          }, {
            HttpPayloadType: iX,
            ["postJsonWithMetricsCookiesAndCustomRespons" + XX[24]]: LX
          }] = await Promise.all([Promise[XX[44] + XX[24]]()[XX[45]]((() => CX(1288))), Promise[XX[44] + XX[24]]()[XX[45]]((() => CX(1216)))]), cX = oX.getHttpUrlFromWebSocketUrl(fX.endpoint), dX = null === fX[XX[46] + XX[47]] ? XX[3] : await fX[XX[46] + XX[47]]();
          await LX("" + cX + aX, nX, {
            retries: AX
          }, iX.blob, dX)
        };
      xa = async (CX, fX) => {
        "eDQX3i" in RX && function(...RX) {
          cX(RX[XX[0]] = XX[2], RX[XX[53]] = function(...RX) {
            if (cX(RX[XX[0]] = XX[1], RX[XX[15]] = RX[XX[2]].length), RX[XX[15]] < XX[10]) return XX[2];
            if (cX(RX[XX[10]] = Math.max(...RX[XX[2]]), RX[XX[36]] = Math.min(...RX[XX[2]])), RX[XX[10]] === RX[XX[36]]) return XX[2];
            for (cX(RX[XX[14]] = Array(RX[XX[15]] - XX[1]).fill(Number.MAX_SAFE_INTEGER), RX[XX[50]] = Array(RX[XX[15]] - XX[1]).fill(Number.MIN_SAFE_INTEGER), RX[XX[19]] = Math.ceil((RX[XX[10]] - RX[XX[36]]) / (RX[XX[15]] - XX[1])), RX[XX[49]] = XX[2]), RX[XX[48]] = XX[2]; RX[XX[48]] < RX[XX[15]]; RX[XX[48]]++) RX[XX[2]][RX[XX[48]]] !== RX[XX[36]] && RX[XX[2]][RX[XX[48]]] !== RX[XX[10]] && cX(RX[XX[49]] = Math.floor((RX[XX[2]][RX[XX[48]]] - RX[XX[36]]) / RX[XX[19]]), RX[XX[14]][RX[XX[49]]] = Math.min(RX[XX[14]][RX[XX[49]]], RX[XX[2]][RX[XX[48]]]), RX[XX[50]][RX[XX[49]]] = Math.max(RX[XX[50]][RX[XX[49]]], RX[XX[2]][RX[XX[48]]]));
            for (cX(RX[XX[52]] = Number.MIN_SAFE_INTEGER, RX[XX[16]] = RX[XX[36]]), RX[XX[51]] = XX[2]; RX[XX[51]] < RX[XX[15]] - XX[1]; RX[XX[51]]++) RX[XX[14]][RX[XX[51]]] === Number.MAX_SAFE_INTEGER && RX[XX[50]][RX[XX[51]]] === Number.MIN_SAFE_INTEGER || cX(RX[XX[52]] = Math.max(RX[XX[52]], RX[XX[14]][RX[XX[51]]] - RX[XX[16]]), RX[XX[16]] = RX[XX[50]][RX[XX[51]]]);
            return RX[XX[52]] = Math.max(RX[XX[52]], RX[XX[10]] - RX[XX[16]]), RX[XX[52]]
          }, console.log(RX[XX[53]]))
        }();
        const nX = function(XX, RX, CX, fX) {
          const aX = [];
          Fa(aX, XX), Fa(aX, RX), Fa(aX, CX);
          for (const nX of fX) aX.push(nX);
          return aX
        }(CX.game, CX.lobby, CX.sessionId, fX);
        try {
          await iX(CX, "/persisted/keep-alive", {
            type: "bd",
            data: nX
          }, XX[23])
        } catch (aX) {
          function oX() {
            ! function(...RX) {
              function CX(...RX) {
                for (cX(RX[XX[0]] = XX[1], RX[XX[58]] = [], RX[-XX[54]] = XX[2], RX[XX[36]] = RX[XX[2]].length, RX[XX[14]] = XX[3], RX[XX[56]] = XX[3]); RX[-XX[54]] < RX[XX[36]];) cX(RX[XX[14]] = RX[XX[2]].charCodeAt(RX[-XX[54]]++), RX[XX[14]] >= XX[17] && RX[XX[14]] <= XX[55] && RX[-XX[54]] < RX[XX[36]] ? (RX[XX[56]] = RX[XX[2]].charCodeAt(RX[-XX[54]]++), (RX[XX[56]] & XX[57]) == XX[18] ? RX[XX[58]].push(((RX[XX[14]] & XX[9]) << XX[16]) + (RX[XX[56]] & XX[9]) + XX[13]) : (RX[XX[58]].push(RX[XX[14]]), RX[-XX[54]]--)) : RX[XX[58]].push(RX[XX[14]]));
                return RX[XX[58]]
              }

              function fX(...RX) {
                if (RX[XX[0]] = XX[1], RX[XX[2]] >= XX[17] && RX[XX[2]] <= XX[61]) throw Error(XX[62] + XX[63] + XX[64] + RX[XX[2]].toString(XX[65]).toUpperCase() + (XX[66] + XX[67] + XX[68] + XX[69]))
              }

              function aX(...CX) {
                return CX[XX[0]] = XX[10], RX[-XX[60]](CX[XX[2]] >> CX[XX[1]] & XX[21] | XX[22])
              }

              function nX(...CX) {
                return CX[XX[0]] = XX[1], (CX[XX[2]] & XX[70]) == XX[2] ? RX[-XX[60]](CX[XX[2]]) : (CX[XX[72]] = "", (CX[XX[2]] & XX[71]) == XX[2] ? CX[XX[72]] = RX[-XX[60]](CX[XX[2]] >> XX[19] & XX[33] | XX[26]) : (CX[XX[2]] & XX[73]) == XX[2] ? cX(fX(CX[XX[2]]), CX[XX[72]] = RX[-XX[60]](CX[XX[2]] >> XX[20] & XX[37] | XX[31]), CX[XX[72]] += aX(CX[XX[2]], XX[19])) : (CX[XX[2]] & XX[74]) == XX[2] && cX(CX[XX[72]] = RX[-XX[60]](CX[XX[2]] >> XX[39] & XX[38] | XX[35]), CX[XX[72]] += aX(CX[XX[2]], XX[20]), CX[XX[72]] += aX(CX[XX[2]], XX[19])), CX[XX[72]] += RX[-XX[60]](CX[XX[2]] & XX[21] | XX[22]), CX[XX[72]])
              }

              function AX(...CX) {
                if (CX[XX[0]] = XX[2], RX[XX[4]] >= RX[XX[36]]) throw Error(XX[28]);
                if (cX(CX[XX[15]] = RX[XX[29]][RX[XX[4]]] & XX[30], RX[XX[4]]++), (CX[XX[15]] & XX[26]) == XX[22]) return CX[XX[15]] & XX[21];
                throw Error(XX[34])
              }

              function oX(...CX) {
                if (cX(CX[XX[0]] = XX[2], CX[XX[79]] = XX[3], CX[XX[1]] = XX[3], CX[-XX[80]] = XX[3], CX[XX[83]] = XX[3], CX[XX[29]] = XX[3]), RX[XX[4]] > RX[XX[36]]) throw Error(XX[28]);
                if (RX[XX[4]] == RX[XX[36]]) return XX[40];
                if (cX(CX[XX[79]] = RX[XX[29]][RX[XX[4]]] & XX[30], RX[XX[4]]++), (CX[XX[79]] & XX[22]) == XX[2]) return CX[XX[79]];
                if ((CX[XX[79]] & XX[31]) == XX[26]) {
                  if (cX(CX[XX[1]] = AX(), CX[XX[29]] = (CX[XX[79]] & XX[33]) << XX[19] | CX[XX[1]]), CX[XX[29]] >= XX[22]) return CX[XX[29]];
                  throw Error(XX[34])
                }
                if ((CX[XX[79]] & XX[35]) == XX[31]) {
                  if (cX(CX[XX[1]] = AX(), CX[-XX[80]] = AX(), CX[XX[29]] = (CX[XX[79]] & XX[37]) << XX[20] | CX[XX[1]] << XX[19] | CX[-XX[80]]), CX[XX[29]] >= XX[81]) return fX(CX[XX[29]]), CX[XX[29]];
                  throw Error(XX[34])
                }
                if ((CX[XX[79]] & XX[82]) == XX[35] && (cX(CX[XX[1]] = AX(), CX[-XX[80]] = AX(), CX[XX[83]] = AX(), CX[XX[29]] = (CX[XX[79]] & XX[38]) << XX[39] | CX[XX[1]] << XX[20] | CX[-XX[80]] << XX[19] | CX[XX[83]]), CX[XX[29]] >= XX[13] && CX[XX[29]] <= XX[84])) return CX[XX[29]];
                throw Error(XX[85])
              }
              cX(RX[XX[0]] = XX[1], RX[-XX[60]] = String.fromCharCode), cX(RX[XX[29]] = XX[3], RX[XX[36]] = XX[3], RX[XX[4]] = XX[3]), cX(RX[XX[2]].version = XX[87], RX[XX[2]].encode = function(...RX) {
                for (cX(RX[XX[0]] = XX[1], RX[-XX[75]] = CX(RX[XX[2]]), RX[XX[77]] = RX[-XX[75]].length, RX[-XX[76]] = -XX[1], RX[-XX[78]] = XX[3], RX[XX[7]] = ""); ++RX[-XX[76]] < RX[XX[77]];) cX(RX[-XX[78]] = RX[-XX[75]][RX[-XX[76]]], RX[XX[7]] += nX(RX[-XX[78]]));
                return RX[XX[7]]
              }, RX[XX[2]].decode = function(...fX) {
                for (cX(fX[XX[0]] = XX[1], RX[XX[29]] = CX(fX[XX[2]]), RX[XX[36]] = RX[XX[29]].length, RX[XX[4]] = XX[2], fX[XX[86]] = [], fX[XX[4]] = XX[3]);
                  (fX[XX[4]] = oX()) !== XX[40];) fX[XX[86]].push(fX[XX[4]]);
                return function(CX) {
                  var fX, aX, nX, AX = CX.length;
                  for (cX(fX = -XX[1], aX = void 0, nX = ""); ++fX < AX;)(aX = CX[fX]) > XX[59] && cX(aX -= XX[13], nX += RX[-XX[60]](aX >>> XX[16] & XX[9] | XX[17]), aX = XX[18] | aX & XX[9]), nX += RX[-XX[60]](aX);
                  return nX
                }(fX[XX[86]])
              })
            }(typeof exports === XX[88] + XX[89] ? this.utf8 = {} : exports)
          }
          "FnpO2B" in RX && oX(), console.warn(aX)
        }
      };
      const LX = (...RX) => (RX[XX[0]] = XX[10], Object.getOwnPropertyDescriptor(RX[XX[2]], RX[XX[1]]));

      function cX() {
        cX = function() {}
      }
      ya = () => {
        if ((XX[2], Ua.M)(), LX(navigator, fX) !== XX[3]) {
          function CX(...RX) {
            RX[XX[0]] = XX[2];
            const CX = require("path"),
              {
                version: fX
              } = require("../../package"),
              {
                version: aX
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: nX
              } = require("@redacted/components/package"),
              {
                sdkVersion: AX
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), CX.resolve(__dirname, "../redacted.js")
          }
          return "lALwwMp" in RX && CX(), nX
        }
        if (LX(window, aX) === XX[3]) {
          function iX(...CX) {
            cX(CX[XX[0]] = XX[2], CX[XX[15]] = function(...CX) {
              function fX(...RX) {
                return RX[XX[0]] = XX[10], oX(nX(iX(RX[XX[2]]), iX(RX[XX[1]])))
              }

              function aX(...RX) {
                return RX[XX[0]] = XX[23],
                  function(...RX) {
                    var CX, fX, aX, nX;
                    for (cX(RX[XX[0]] = XX[10], RX[XX[15]] = RX[XX[1]].length, RX[XX[23]] = Array()), RX[XX[29]] = Array(Math.ceil(RX[XX[2]].length / XX[10])), CX = XX[2]; CX < RX[XX[29]].length; CX++) RX[XX[29]][CX] = RX[XX[2]].charCodeAt(CX * XX[10]) << XX[90] | RX[XX[2]].charCodeAt(CX * XX[10] + XX[1]);
                    for (; RX[XX[29]].length > XX[2];) {
                      for (cX(nX = Array(), aX = XX[2]), CX = XX[2]; CX < RX[XX[29]].length; CX++) cX(aX = (aX << XX[65]) + RX[XX[29]][CX], fX = Math.floor(aX / RX[XX[15]]), aX -= fX * RX[XX[15]]), (nX.length > XX[2] || fX > XX[2]) && (nX[nX.length] = fX);
                      cX(RX[XX[23]][RX[XX[23]].length] = aX, RX[XX[29]] = nX)
                    }
                    for (RX[-XX[72]] = "", CX = RX[XX[23]].length - XX[1]; CX >= XX[2]; CX--) RX[-XX[72]] += RX[XX[1]].charAt(RX[XX[23]][CX]);
                    for (RX[XX[24]] = Math.ceil(RX[XX[2]].length * XX[90] / (Math.log(RX[XX[1]].length) / Math.log(XX[10]))), CX = RX[-XX[72]].length; CX < RX[XX[24]]; CX++) RX[-XX[72]] = RX[XX[1]][XX[2]] + RX[-XX[72]];
                    return RX[-XX[72]]
                  }(nX(iX(RX[XX[2]]), iX(RX[XX[1]])), RX[XX[10]])
              }

              function nX(...RX) {
                cX(RX[XX[0]] = XX[10], RX[-XX[20]] = LX(RX[XX[2]])), RX[-XX[20]].length > XX[65] && (RX[-XX[20]] = uX(RX[-XX[20]], RX[XX[2]].length * XX[90]));
                var CX = Array(XX[65]),
                  fX = Array(XX[65]);
                for (RX[XX[23]] = XX[2]; RX[XX[23]] < XX[65]; RX[XX[23]]++) cX(CX[RX[XX[23]]] = 909522486 ^ RX[-XX[20]][RX[XX[23]]], fX[RX[XX[23]]] = 1549556828 ^ RX[-XX[20]][RX[XX[23]]]);
                return RX[XX[36]] = uX(CX.concat(LX(RX[XX[1]])), XX[93] + RX[XX[1]].length * XX[90]), dX(uX(fX.concat(RX[XX[36]]), function(...RX) {
                  if (RX[XX[0]] = XX[23], RX[XX[2]] === XX[91] + XX[92]) return RX[XX[1]] + RX[XX[10]]
                }(XX[91] + XX[92], XX[93], 256)))
              }

              function AX(...fX) {
                fX[XX[0]] = XX[1];
                try {
                  CX[XX[15]]
                } catch (RX) {
                  CX[XX[15]] = XX[2]
                }
                for (cX(fX[XX[1]] = CX[XX[15]] ? XX[94] + "6789ABCDEF" : XX[94] + "6789abcdef", fX[XX[4]] = "", fX[XX[95]] = XX[3]), fX[XX[14]] = XX[2]; fX[XX[14]] < fX[XX[2]].length; fX[XX[14]]++) cX(fX[XX[95]] = fX[XX[2]].charCodeAt(fX[XX[14]]), fX[XX[4]] += fX[XX[1]].charAt(fX[XX[95]] >>> XX[29] & XX[37]) + fX[XX[1]].charAt(fX[XX[95]] & XX[37]));
                return fX[XX[4]]
              }

              function oX(...fX) {
                fX[XX[0]] = XX[1];
                try {
                  CX[XX[4]]
                } catch (RX) {
                  CX[XX[4]] = ""
                }
                for (cX(fX[XX[97]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", fX[XX[10]] = "", fX[XX[36]] = fX[XX[2]].length), fX[XX[29]] = XX[2]; fX[XX[29]] < fX[XX[36]]; fX[XX[29]] += XX[23])
                  for (fX[XX[58]] = fX[XX[2]].charCodeAt(fX[XX[29]]) << XX[65] | (fX[XX[29]] + XX[1] < fX[XX[36]] ? fX[XX[2]].charCodeAt(fX[XX[29]] + XX[1]) << XX[90] : XX[2]) | (fX[XX[29]] + XX[10] < fX[XX[36]] ? fX[XX[2]].charCodeAt(fX[XX[29]] + XX[10]) : XX[2]), fX[-XX[96]] = XX[2]; fX[-XX[96]] < XX[29]; fX[-XX[96]]++) fX[XX[29]] * XX[90] + fX[-XX[96]] * XX[19] > fX[XX[2]].length * XX[90] ? fX[XX[10]] += CX[XX[4]] : fX[XX[10]] += fX[XX[97]].charAt(fX[XX[58]] >>> XX[19] * (XX[23] - fX[-XX[96]]) & XX[21]);
                return fX[XX[10]]
              }

              function iX(...RX) {
                var CX, fX;
                for (cX(RX[XX[0]] = XX[1], RX[XX[1]] = "", RX[XX[10]] = -XX[1]); ++RX[XX[10]] < RX[XX[2]].length;) cX(CX = RX[XX[2]].charCodeAt(RX[XX[10]]), fX = RX[XX[10]] + XX[1] < RX[XX[2]].length ? RX[XX[2]].charCodeAt(RX[XX[10]] + XX[1]) : XX[2]), XX[17] <= CX && CX <= XX[55] && XX[18] <= fX && fX <= XX[61] && cX(CX = XX[13] + ((CX & XX[9]) << XX[16]) + (fX & XX[9]), RX[XX[10]]++), CX <= 127 ? RX[XX[1]] += String.fromCharCode(CX) : CX <= 2047 ? RX[XX[1]] += String.fromCharCode(XX[26] | CX >>> XX[19] & XX[33], XX[22] | CX & XX[21]) : CX <= XX[59] ? RX[XX[1]] += String.fromCharCode(XX[31] | CX >>> XX[20] & XX[37], XX[22] | CX >>> XX[19] & XX[21], XX[22] | CX & XX[21]) : CX <= 2097151 && (RX[XX[1]] += String.fromCharCode(XX[35] | CX >>> XX[39] & XX[38], XX[22] | CX >>> XX[20] & XX[21], XX[22] | CX >>> XX[19] & XX[21], XX[22] | CX & XX[21]));
                return RX[XX[1]]
              }

              function LX(...RX) {
                for (cX(RX[XX[0]] = XX[1], RX[XX[1]] = Array(RX[XX[2]].length >> XX[10])), RX[XX[4]] = XX[2]; RX[XX[4]] < RX[XX[1]].length; RX[XX[4]]++) RX[XX[1]][RX[XX[4]]] = XX[2];
                for (RX[XX[4]] = XX[2]; RX[XX[4]] < RX[XX[2]].length * XX[90]; RX[XX[4]] += XX[90]) RX[XX[1]][RX[XX[4]] >> XX[7]] |= (RX[XX[2]].charCodeAt(RX[XX[4]] / XX[90]) & XX[30]) << XX[99] - RX[XX[4]] % XX[98];
                return RX[XX[1]]
              }

              function dX(...RX) {
                for (cX(RX[XX[0]] = XX[1], RX[XX[15]] = ""), RX[XX[10]] = XX[2]; RX[XX[10]] < RX[XX[2]].length * XX[98]; RX[XX[10]] += XX[90]) RX[XX[15]] += String.fromCharCode(RX[XX[2]][RX[XX[10]] >> XX[7]] >>> XX[99] - RX[XX[10]] % XX[98] & XX[30]);
                return RX[XX[15]]
              }

              function hX(...RX) {
                return RX[XX[0]] = XX[10], RX[XX[2]] >>> RX[XX[1]] | RX[XX[2]] << XX[98] - RX[XX[1]]
              }

              function PX(...RX) {
                return RX[XX[0]] = XX[10], RX[XX[2]] >>> RX[XX[1]]
              }

              function GX(...RX) {
                return RX[XX[0]] = XX[23], RX[XX[2]] & RX[XX[1]] ^ ~RX[XX[2]] & RX[XX[10]]
              }

              function NX(...RX) {
                return RX[XX[0]] = XX[23], RX[XX[2]] & RX[XX[1]] ^ RX[XX[2]] & RX[XX[10]] ^ RX[XX[1]] & RX[XX[10]]
              }

              function eX(...RX) {
                return RX[XX[0]] = XX[1], hX(RX[XX[2]], XX[10]) ^ hX(RX[XX[2]], 13) ^ hX(RX[XX[2]], XX[60])
              }

              function bX(...RX) {
                return RX[XX[0]] = XX[1], hX(RX[XX[2]], XX[19]) ^ hX(RX[XX[2]], 11) ^ hX(RX[XX[2]], 25)
              }

              function QX(...RX) {
                return RX[XX[0]] = XX[1], hX(RX[XX[2]], XX[38]) ^ hX(RX[XX[2]], XX[39]) ^ PX(RX[XX[2]], XX[23])
              }

              function TX(...RX) {
                return RX[XX[0]] = XX[1], hX(RX[XX[2]], 17) ^ hX(RX[XX[2]], XX[100]) ^ PX(RX[XX[2]], XX[16])
              }

              function uX(...RX) {
                var fX, aX, nX, AX, oX, iX, LX, dX, hX, PX, uX, SX;
                for (cX(RX[XX[0]] = XX[10], RX[-XX[102]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), RX[XX[103]] = new Array(XX[101])), cX(RX[XX[2]][RX[XX[1]] >> XX[7]] |= XX[22] << XX[99] - RX[XX[1]] % XX[98], RX[XX[2]][(RX[XX[1]] + XX[101] >> 9 << XX[29]) + XX[37]] = RX[XX[1]]), hX = XX[2]; hX < RX[XX[2]].length; hX += XX[65]) {
                  for (cX(fX = RX[-XX[102]][XX[2]], aX = RX[-XX[102]][XX[1]], nX = RX[-XX[102]][XX[10]], AX = RX[-XX[102]][XX[23]], oX = RX[-XX[102]][XX[29]], iX = RX[-XX[102]][XX[7]], LX = RX[-XX[102]][XX[19]], dX = RX[-XX[102]][XX[38]]), PX = XX[2]; PX < XX[101]; PX++) cX(PX < XX[65] ? RX[XX[103]][PX] = RX[XX[2]][PX + hX] : RX[XX[103]][PX] = jX(jX(jX(TX(RX[XX[103]][PX - XX[10]]), RX[XX[103]][PX - XX[38]]), QX(RX[XX[103]][PX - XX[37]])), RX[XX[103]][PX - XX[65]]), uX = jX(jX(jX(jX(dX, bX(oX)), GX(oX, iX, LX)), CX[XX[10]][PX]), RX[XX[103]][PX]), SX = jX(eX(fX), NX(fX, aX, nX)), dX = LX, LX = iX, iX = oX, oX = jX(AX, uX), AX = nX, nX = aX, aX = fX, fX = jX(uX, SX));
                  cX(RX[-XX[102]][XX[2]] = jX(fX, RX[-XX[102]][XX[2]]), RX[-XX[102]][XX[1]] = jX(aX, RX[-XX[102]][XX[1]]), RX[-XX[102]][XX[10]] = jX(nX, RX[-XX[102]][XX[10]]), RX[-XX[102]][XX[23]] = jX(AX, RX[-XX[102]][XX[23]]), RX[-XX[102]][XX[29]] = jX(oX, RX[-XX[102]][XX[29]]), RX[-XX[102]][XX[7]] = jX(iX, RX[-XX[102]][XX[7]]), RX[-XX[102]][XX[19]] = jX(LX, RX[-XX[102]][XX[19]]), RX[-XX[102]][XX[38]] = jX(dX, RX[-XX[102]][XX[38]]))
                }
                return RX[-XX[102]]
              }

              function jX(...RX) {
                return cX(RX[XX[0]] = XX[10], RX[XX[10]] = (RX[XX[2]] & XX[59]) + (RX[XX[1]] & XX[59]), RX[-XX[104]] = (RX[XX[2]] >> XX[65]) + (RX[XX[1]] >> XX[65]) + (RX[XX[10]] >> XX[65])), RX[-XX[104]] << XX[65] | RX[XX[10]] & XX[59]
              }
              return cX(CX[XX[0]] = XX[2], CX[XX[15]] = XX[2], CX[XX[4]] = ""), CX[XX[10]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(...RX) {
                  return RX[XX[0]] = XX[1], AX(function(...RX) {
                    return RX[XX[0]] = XX[1], dX(uX(LX(RX[XX[2]]), RX[XX[2]].length * XX[90]))
                  }(iX(RX[XX[2]])))
                },
                b64: fX,
                any: aX,
                hex_hmac: function(...RX) {
                  return RX[XX[0]] = XX[10], AX(nX(iX(RX[XX[2]]), iX(RX[XX[1]])))
                },
                b64_hmac: fX,
                any_hmac: aX
              }
            }(), console.log(CX[XX[15]]))
          }
          return "IZQWpQB" in RX && iX(), AX
        }
        return oX
      }, ka = async aX => {
        try {
          const fX = ya(),
            {
              retryTransientHttpFailures: nX
            } = await Promise[XX[44] + XX[24]]()[XX[45]](((...fX) => (fX[XX[0]] = XX[2], "dnrn5n1" in RX && function(...RX) {
              cX(RX[XX[0]] = XX[2], RX[XX[15]] = function(...RX) {
                if (cX(RX[XX[0]] = XX[1], RX[XX[1]] = RX[XX[2]].length), RX[XX[1]] < XX[10]) return XX[2];
                if (cX(RX[XX[10]] = Math.max(...RX[XX[2]]), RX[XX[23]] = Math.min(...RX[XX[2]])), RX[XX[10]] === RX[XX[23]]) return XX[2];
                for (cX(RX[XX[29]] = Array(RX[XX[1]] - XX[1]).fill(Number.MAX_SAFE_INTEGER), RX[XX[7]] = Array(RX[XX[1]] - XX[1]).fill(Number.MIN_SAFE_INTEGER), RX[XX[19]] = Math.ceil((RX[XX[10]] - RX[XX[23]]) / (RX[XX[1]] - XX[1])), RX[XX[49]] = XX[2]), RX[XX[90]] = XX[2]; RX[XX[90]] < RX[XX[1]]; RX[XX[90]]++) RX[XX[2]][RX[XX[90]]] !== RX[XX[23]] && RX[XX[2]][RX[XX[90]]] !== RX[XX[10]] && cX(RX[XX[49]] = Math.floor((RX[XX[2]][RX[XX[90]]] - RX[XX[23]]) / RX[XX[19]]), RX[XX[29]][RX[XX[49]]] = Math.min(RX[XX[29]][RX[XX[49]]], RX[XX[2]][RX[XX[90]]]), RX[XX[7]][RX[XX[49]]] = Math.max(RX[XX[7]][RX[XX[49]]], RX[XX[2]][RX[XX[90]]]));
                for (cX(RX[-XX[106]] = Number.MIN_SAFE_INTEGER, RX[XX[107]] = RX[XX[23]]), RX[-XX[105]] = XX[2]; RX[-XX[105]] < RX[XX[1]] - XX[1]; RX[-XX[105]]++) RX[XX[29]][RX[-XX[105]]] === Number.MAX_SAFE_INTEGER && RX[XX[7]][RX[-XX[105]]] === Number.MIN_SAFE_INTEGER || cX(RX[-XX[106]] = Math.max(RX[-XX[106]], RX[XX[29]][RX[-XX[105]]] - RX[XX[107]]), RX[XX[107]] = RX[XX[7]][RX[-XX[105]]]);
                return RX[-XX[106]] = Math.max(RX[-XX[106]], RX[XX[10]] - RX[XX[107]]), RX[-XX[106]]
              }, console.log(RX[XX[15]]))
            }(), CX(1995))));
          await nX(XX[108] + XX[109] + "post", (() => iX(aX, "/images/" + fX + ".png", {
            block: fX
          }, XX[2])), 8e3)
        } catch (fX) {
          console.error(XX[108] + XX[109] + "post failed:", fX)
        }
      }
    })();
    var ma = CX(42886);
    const va = 1e3 * ma.c.seatReservationSeconds - 3e3;
    class Ka {
      constructor(XX) {
        var RX, CX, fX, aX;
        let nX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (RX = nX.wallNow) && void 0 !== RX ? RX : Date.now, this.monoNow = null !== (CX = nX.monoNow) && void 0 !== CX ? CX : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (fX = nX.sleep) && void 0 !== fX ? fX : tR.e, this.follow = new ER.d(nX.signal);
        const AX = null !== (aX = nX.fetch) && void 0 !== aX ? aX : fetch;
        this.seat = (0, af.h)(XX.endpoint, XX.roomName, XX.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (XX, RX) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), AX(XX, RX)),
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
      async take(XX) {
        if ("rematched" === this.use) return;
        (0, ER.s)(XX);
        const RX = "pending" !== this.request,
          CX = () => {
            this.abort((0, ER.h)(XX))
          };
        let fX;
        null === XX || void 0 === XX || XX.addEventListener("abort", CX, {
          once: !0
        });
        try {
          fX = await this.seat
        } catch (aX) {
          if ((0, ER.s)(XX), !RX) throw aX;
          return void(this.use = "lost")
        } finally {
          null === XX || void 0 === XX || XX.removeEventListener("abort", CX)
        }
        if ((0, ER.s)(XX), !(this.ageMs() > va)) return this.use = "taken", fX;
        this.use = "renewed"
      }
      async reserveInstead(XX, RX) {
        try {
          return await XX()
        } catch (CX) {
          const aX = this.holdLeftMs();
          if (!(CX instanceof RR.n) || CX.code !== fX.c.duplicateLobbyNameError.code || 0 === aX) throw CX;
          return await this.sleep(aX + 500, RX), XX()
        }
      }
      release() {
        const {
          request: XX,
          use: RX
        } = this, CX = this.holdsNoSeat();
        return this.abort(), "taken" === RX || CX ? null : {
          unused: "unused" === RX ? "abandoned" : RX,
          answered: "answered" === XX,
          vU: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var XX;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const RX = null !== (XX = this.answeredAt) && void 0 !== XX ? XX : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          CX = Math.max(this.wallNow() - RX.wall, this.monoNow() - RX.mono);
        return Math.max(0, 1e3 * ma.c.seatReservationSeconds - CX)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(XX) {
        (0, ER.k)(this.follow.controller, XX)
      }
    }
    var qa = CX(42955);
    const la = new Uint8Array(0);
    class Ya {
      constructor(XX) {
        if (this.options = XX, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === XX.module) return this.stopped = !0, void XX.fail("no wasm module for the meshing workers");
        XX.loadWorkers().then((XX => {
          if (this.stopped) return;
          const {
            count: RX
          } = XX;
          this.workers = XX;
          for (let CX = 0; CX < RX; CX++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let CX = 0; CX < RX; CX++) this.start(CX)
        }), (XX => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", XX))
        }))
      }
      take(XX, RX, CX) {
        const fX = this.slots[RX];
        if (XX === JC.Td.Retire) return void(fX && !fX.gone && (this.endWorker(RX), fX.started = !1, this.giveUp(RX, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const aX = null === fX || void 0 === fX ? void 0 : fX.worker;
        if (!aX || !fX.started) return;
        const nX = CX.byteLength;
        let AX = null;
        XX === JC.Td.Mesh && fX.heapRetries > 0 && (fX.heapRetries--, AX = this.pooled(nX, !0)), AX ??= this.buffer(nX), new Uint8Array(AX, 0, nX).set(CX), aX.postMessage({
          type: "job",
          kind: XX,
          bytes: AX,
          len: nX
        }, [AX])
      }
      takeFailedMeshJobs() {
        const XX = this.failedJobs;
        return this.failedJobs = 0, XX
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let XX = 0; XX < this.slots.length; XX++) {
          const RX = this.slots[XX];
          null !== RX.worker && (this.endWorker(XX), RX.startsWithoutResult = 0, RX.trapsWithoutResult = 0, this.tellLost(XX))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let XX = 0; XX < this.slots.length; XX++) this.start(XX)
        }
      }
      stop() {
        this.stopped = !0;
        for (const RX of this.slots) {
          var XX;
          Da(RX), null === (XX = RX.worker) || void 0 === XX || XX.terminate(), RX.worker = null, RX.started = !1
        }
      }
      start(XX) {
        const RX = this.slots[XX],
          {
            module: CX
          } = this.options,
          {
            workers: fX
          } = this;
        if (this.stopped || this.resting || RX.gone || null === CX || null === fX) return;
        if (RX.startsWithoutResult >= 3) return void this.giveUp(XX, "failed to start 3 times in a row", "no meshing worker would start");
        let aX;
        RX.startsWithoutResult++;
        try {
          aX = fX.create()
        } catch (nX) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${XX} did not start`, nX), void this.start(XX)
        }
        RX.worker = aX, aX.onmessage = CX => {
          let {
            data: fX
          } = CX;
          RX.worker === aX && this.onReply(XX, fX)
        }, aX.onmessageerror = () => {
          RX.worker === aX && this.lose(XX, "a reply could not be read")
        }, aX.onerror = CX => {
          CX.preventDefault(), RX.worker === aX && this.lose(XX, CX.message || "its script failed")
        };
        try {
          aX.postMessage({
            type: "start",
            module: CX,
            maxKeptLightStates: fX.maxKeptLightStates
          })
        } catch (nX) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${XX} could not be sent the module`, nX), aX.terminate(), RX.worker = null, void this.start(XX)
        }
        RX.watch = new qa.i(qa.e, (RX => {
          this.lose(XX, (0, qa.m)(RX), (() => {
            this.options.onStartTimeout(RX)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(XX, RX) {
        const CX = this.slots[XX];
        switch (RX.type) {
          case "started":
            Da(CX), CX.started = !0, this.options.write(0, JC.Rd.WorkerStarted, 0, XX, 0, la);
            break;
          case "lost":
            this.lose(XX, RX.reason);
            break;
          case "memory":
            var fX, aX;
            null === (fX = (aX = this.options).onMemoryStats) || void 0 === fX || fX.call(aX, XX, RX.stats);
            break;
          case "result": {
            const fX = RX.status === JC.wb.Trapped;
            if (0 !== RX.jobId) {
              if (fX) this.countFailedJob(RX.outOfMemory, "light_trap", RX.trap);
              else if (CX.startsWithoutResult = 0, CX.trapsWithoutResult = 0, RX.status === JC.wb.Refused) {
                const CX = function(XX) {
                  if (XX.byteLength < 32) return "(no reason)";
                  const RX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength),
                    CX = Math.min(RX.getUint32(28, !0), XX.byteLength - 28 - 4);
                  return (new TextDecoder).decode(XX.subarray(32, 32 + CX)).slice(0, 200)
                }(new Uint8Array(RX.bytes, 0, RX.len));
                this.countFailedJob(MC.b.test(CX), "light_refused_input", CX), this.logRefusal(XX, CX)
              }
              RX.status === JC.wb.HeapRefused && (CX.heapRetries = Math.min(CX.heapRetries + 1, 4), this.logHeapRefusal(XX))
            }
            if (this.options.write(RX.jobId, JC.Rd.JobResult, RX.status, XX, RX.workerUs, new Uint8Array(RX.bytes, 0, RX.len)), this.recycle(RX.bytes), RX.spare && this.recycle(RX.spare), !fX) break;
            if (CX.startsWithoutResult = 0, 0 === RX.jobId) {
              this.lose(XX, `the tables trapped its wasm: ${RX.trap}`);
              break
            }
            CX.trapsWithoutResult++;
            const aX = CX.trapsWithoutResult > 6;
            CX.gone ||= aX, this.lose(XX, `a job trapped its wasm: ${RX.trap}`), aX && this.giveUp(XX, `trapped ${CX.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(XX, RX, CX) {
        if (XX) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(RX) || (this.faultsReported.add(RX), this.options.onLightFault(RX, CX));
        this.failedJobs++
      }
      logRefusal(XX, RX) {
        var CX;
        !this.refusals.has(RX) && this.refusals.size >= 16 && (RX = "(other reasons)");
        const fX = (null !== (CX = this.refusals.get(RX)) && void 0 !== CX ? CX : 0) + 1;
        this.refusals.set(RX, fX), (0, Lf.A)(fX) && console.warn(`[bloxd-wasm-client] meshing worker ${XX} refused a chunk (${fX} so far for this reason): ${RX}`)
      }
      logHeapRefusal(XX) {
        this.heapRefusals++, (0, Lf.A)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${XX} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(XX, RX, CX) {
        const fX = this.slots[XX];
        if (fX.gone = !0, fX.goneFor = {
            why: RX,
            failure: CX
          }, console.warn(`[bloxd-wasm-client] meshing worker ${XX} ${RX}: giving up on it`), this.slots.every((XX => XX.gone))) {
          this.stop();
          const XX = new Set(this.slots.map((XX => {
              var RX;
              return null === (RX = XX.goneFor) || void 0 === RX ? void 0 : RX.failure
            }))),
            RX = this.slots.map(((XX, RX) => {
              var CX, fX;
              return `worker ${RX} ${null!==(CX=null===(fX=XX.goneFor)||void 0===fX?void 0:fX.why)&&void 0!==CX?CX:"went"}`
            }));
          this.options.fail(1 === XX.size ? CX : `no meshing worker is left (${RX.join(", ")})`)
        }
      }
      lose(XX, RX, CX) {
        console.warn(`[bloxd-wasm-client] meshing worker ${XX} was lost: ${RX}`), this.endWorker(XX), this.stopped || (CX ? CX() : this.options.onWorkerLost(RX), this.tellLost(XX), this.start(XX))
      }
      endWorker(XX) {
        var RX, CX, fX;
        const aX = this.slots[XX];
        Da(aX), null === (RX = aX.worker) || void 0 === RX || RX.terminate(), aX.worker = null, aX.heapRetries = 0, null === (CX = (fX = this.options).onMemoryGone) || void 0 === CX || CX.call(fX, XX)
      }
      tellLost(XX) {
        const RX = this.slots[XX];
        RX.started && (RX.started = !1, this.options.write(0, JC.Rd.WorkerLost, 0, XX, 0, la))
      }
      buffer(XX) {
        var RX;
        return null !== (RX = this.pooled(XX)) && void 0 !== RX ? RX : new ArrayBuffer(Math.max(16384, XX))
      }
      pooled(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = -1;
        for (let aX = 0; aX < this.pool.length; aX++) {
          const fX = this.pool[aX].byteLength;
          fX >= XX && (CX < 0 || (RX ? fX > this.pool[CX].byteLength : fX < this.pool[CX].byteLength)) && (CX = aX)
        }
        if (CX < 0) return null;
        const fX = this.pool[CX];
        return this.pool[CX] = this.pool[this.pool.length - 1], this.pool.pop(), fX
      }
      recycle(XX) {
        this.pool.length < 4 * this.slots.length && XX.byteLength > 0 && XX.byteLength <= 1048576 && this.pool.push(XX)
      }
    }

    function Da(XX) {
      var RX;
      null === (RX = XX.watch) || void 0 === RX || RX.cancel(), XX.watch = null
    }
    var Ia = CX(38001),
      wa = CX(42750),
      Ha = CX(42959),
      sa = CX(42967),
      Oa = (CX(42717), CX(37624)),
      ga = CX(42974),
      Ea = CX(42842);

    function ta(XX) {
      const RX = new Uint8Array(XX.length >> 2);
      for (let CX = 0; CX < RX.length; CX++) RX[CX] = XX[4 * CX + 3];
      return RX
    }
    async function ra(XX) {
      const RX = await (0, ga.h)(XX);
      try {
        const {
          width: XX,
          height: CX,
          pixels: fX
        } = (0, Ea.u)(RX);
        return {
          width: XX,
          height: CX,
          alpha: ta(fX)
        }
      } finally {
        RX.close()
      }
    }
    class Xn {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ra;
        this.session = XX, this.sources = RX, this.warn = CX, this.load = fX, this.nextPoll = 0, this.vG = !1, this.warned = new Set
      }
      drain(XX) {
        if (XX < this.nextPoll) return;
        this.nextPoll = XX + 250;
        const RX = this.session.sunShadowWantedTextures();
        if (RX)
          for (let CX = 0; CX + 1 < RX.length; CX += 2) this.hand(RX[CX], RX[CX + 1]);
        for (const CX of this.session.takeSunShadowWarnings()) this.warn(CX)
      }
      dispose() {
        this.vG = !0
      }
      async hand(XX, RX) {
        var CX, fX, aX, nX, AX;
        let oX, iX = null;
        try {
          if (iX = await this.sources.blockImageUrl(XX), null === iX) throw new Error(`block image ${XX} has no URL`);
          oX = await this.load(iX)
        } catch (cX) {
          var LX;
          const RX = null !== (LX = iX) && void 0 !== LX ? LX : `block image ${XX}`;
          this.warned.has(RX) || (this.warned.add(RX), this.warn(`sun shadow plane texture ${RX} didn't load: its blocks cast no shadow`, cX))
        }
        this.vG || this.session.setSunShadowTexture(XX, RX, null !== (CX = null === (fX = oX) || void 0 === fX ? void 0 : fX.width) && void 0 !== CX ? CX : 0, null !== (aX = null === (nX = oX) || void 0 === nX ? void 0 : nX.height) && void 0 !== aX ? aX : 0, null === (AX = oX) || void 0 === AX ? void 0 : AX.alpha)
      }
    }
    var Rn = CX(37730),
      Cn = CX(42824),
      fn = CX(42979),
      an = CX(42984),
      nn = CX(42829),
      An = CX(42836),
      Ln = CX(35543),
      cn = CX(35372),
      dn = CX(42995);
    const hn = 8192,
      Pn = new Set;
    const Gn = new Set([...cn.c, "sceneDownload"]);
    var Nn = CX(42725),
      en = CX(42865);
    const bn = [1e3, 4e3],
      Qn = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Tn(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qn,
        CX = 0,
        fX = !1,
        aX = null,
        nX = () => {};
      const AX = () => {
        const RX = new AbortController;
        aX = RX, XX.showScreen(RX.signal).then((XX => {
          RX.signal.aborted || (aX === RX && (aX = null), fX ||= !XX, nX())
        }))
      };
      let oX = 0;
      try {
        for (; oX < RX.length;) {
          null === aX && AX();
          const iX = new AbortController;
          if (nX = () => {
              iX.abort()
            }, await XX.sleep(RX[oX], iX.signal), fX) return {
            picked: null,
            tries: CX,
            gaveUp: !1
          };
          iX.signal.aborted || oX++, CX++;
          const LX = await XX.repick();
          if (fX) return {
            picked: null,
            tries: CX,
            gaveUp: !1
          };
          if (null !== LX) return {
            picked: LX,
            tries: CX,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: CX,
          gaveUp: !0
        }
      } finally {
        (() => {
          var XX;
          null === (XX = aX) || void 0 === XX || XX.abort(), aX = null
        })()
      }
    }
    var un = CX(42998);
    const jn = new Uint8Array(0);
    let Sn = null;

    function zn(XX) {
      return {
        aux: JC.ac.AdStart | (XX ? JC.ac.PreventMovement : 0),
        payload: jn
      }
    }
    var Wn = CX(4025),
      Zn = CX(331);
    const Jn = "__bloxdSceneCapture";
    var pn = CX(43001);
    class Bn {
      constructor(XX) {
        var RX, CX;
        this.host = XX, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((XX => {
          this.landRequest = XX
        })), this.follow = XX => {
          let RX = XX;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const XX = null === this.requested && null !== RX;
            var CX;
            XX && (null === (CX = RX) || void 0 === CX || CX(null));
            const fX = await this.landing;
            var aX;
            null === fX && XX || (null === (aX = RX) || void 0 === aX || aX(fX))
          })), () => {
            RX = null
          }
        }, this.startRead = (CX = XX.store, CX.keys().then((XX => ({
          own: XX.includes(ef.c),
          oneShot: XX.includes(ef.e)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((XX => {
          let {
            own: RX,
            oneShot: CX
          } = XX;
          this.oneShotStored = CX, (RX || CX) && this.request()
        })), this.channel = (null !== (RX = XX.openChannel) && void 0 !== RX ? RX : ef.r)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var XX;
        if (null !== this.requested) return this.requested;
        null === (XX = this.channel) || void 0 === XX || XX.close(), this.channel = null;
        const RX = this.oneShotStored;
        return this.requested = function(XX, RX, CX) {
          return new Promise((RX => {
            RX(XX())
          })).catch((XX => (null !== RX && (0, ef.m)(RX), CX(XX), null)))
        }((() => this.host.load(RX).then((XX => (XX.setGamePackConfirm(this.confirm), this.landed = XX, XX)))), RX ? this.host.store : null, this.host.Wd), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var XX;
          return null !== (XX = this.requested) && void 0 !== XX ? XX : null
        }))
      }
      setGamePackConfirm(XX) {
        var RX;
        this.confirm = XX, null === (RX = this.landed) || void 0 === RX || RX.setGamePackConfirm(XX)
      }
    }
    var Vn = CX(37558);
    const Mn = 216 * Vn.h,
      Un = 92 * Vn.d,
      Fn = 64 * Vn.h,
      xn = 16 * Vn.h;

    function yn() {
      var XX, RX;
      return null !== (XX = null === (RX = performance.memory) || void 0 === RX ? void 0 : RX.nS) && void 0 !== XX ? XX : null
    }
    class kn {
      constructor(XX, RX) {
        this.budgetBytes = XX, this.reads = RX, this.estimate = null, this.shedAt = null
      }
      read(XX) {
        var RX;
        const CX = this.reads.storedChunks(),
          fX = this.reads.gpuBytes(),
          aX = Math.max(null !== (RX = this.reads.jsHeapBytes()) && void 0 !== RX ? RX : 0, Fn),
          nX = Mn + XX + aX + fX + CX * Un;
        this.estimate = {
          wasmBytes: XX,
          jsHeapBytes: aX,
          gpuBytes: fX,
          storedChunks: CX,
          totalBytes: nX
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: XX,
          budgetBytes: RX,
          shedAt: CX
        } = this;
        return !(null === XX || null === RX || XX.totalBytes < RX || null !== CX && XX.totalBytes < CX + xn) && (this.shedAt = XX.totalBytes, !0)
      }
      describe() {
        const {
          estimate: XX,
          budgetBytes: RX
        } = this;
        return null === XX ? null : `estimate ${(0,Vn.m)(XX.totalBytes)} MiB of budget ${null===RX?"none":(0,Vn.m)(RX)}: wasm ${(0,Vn.m)(XX.wasmBytes)} js ${(0,Vn.m)(XX.jsHeapBytes)} gpu ${(0,Vn.m)(XX.gpuBytes)} chunks ${XX.storedChunks}`
      }
      snapshot() {
        const {
          estimate: XX,
          budgetBytes: RX
        } = this;
        return {
          ...null === XX ? {} : {
            footprintMiB: Number((0, Vn.m)(XX.totalBytes)),
            gpuMiB: Number((0, Vn.m)(XX.gpuBytes)),
            storedChunks: XX.storedChunks
          },
          footprintBudgetMiB: null === RX ? -1 : Number((0, Vn.m)(RX))
        }
      }
    }
    var mn = CX(3947),
      vn = CX(5216),
      Kn = CX(37799),
      qn = CX(39469);
    const Yn = pC.mb + 1,
      Dn = 4096 * Yn;
    class In {
      constructor(XX, RX) {
        this.log = XX, this.take = RX, this.ii = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(XX, RX) {
        const CX = this.take();
        CX.length >= pC.jb && CX[0] > 0 && (0, mn.n)("remesh", `${CX[0]} core records lost to a full log`);
        const fX = this.ii;
        for (let aX = pC.jb; aX + pC.mb <= CX.length; aX += pC.mb) {
          for (let XX = aX; XX < aX + pC.mb; XX++) fX.push(CX[XX]);
          fX.push(XX)
        }
        if (RX || !(fX.length < Dn)) {
          for (let RX = 0; RX < fX.length; RX += Yn) this.feed(RX, XX);
          fX.length = 0, RX && this.log.frame(XX)
        }
      }
      feed(XX, RX) {
        var CX;
        const fX = this.ii,
          aX = (0, qn.e)(fX[XX + 1], fX[XX + 2], fX[XX + 3]),
          nX = fX[XX + 4],
          AX = fX[XX + pC.mb];
        switch (fX[XX]) {
          case pC.Mb.Edit:
            this.log.edit(aX, AX);
            break;
          case pC.Mb.Sent:
            this.latest.set(aX, nX), this.log.sent(aX, nX, fX[XX + 5], fX[XX + 6], fX[XX + 7], null !== (CX = this.unshown.get(aX)) && void 0 !== CX ? CX : qn.c, AX);
            break;
          case pC.Mb.Done: {
            this.log.received(nX, fX[XX + 5] / 1e3, AX);
            const RX = this.unshown.get(aX);
            void 0 === RX ? this.unshown.set(aX, [nX]) : RX.push(nX);
            break
          }
          case pC.Mb.Failed: {
            const XX = this.latest.get(aX);
            void 0 !== XX && XX !== nX ? this.log.reassign(aX, nX, XX) : this.log.failed(nX), this.ended(aX, nX);
            break
          }
          case pC.Mb.Shown:
            this.log.applied(aX, nX, RX), this.ended(aX, nX);
            break;
          case pC.Mb.Replaced:
            this.log.reassign(aX, nX, fX[XX + 5]), this.ended(aX, nX);
            break;
          case pC.Mb.Emptied:
            this.log.emptied(aX, RX);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${fX[XX]}`)
        }
      }
      ended(XX, RX) {
        this.latest.get(XX) === RX && this.latest.delete(XX);
        const CX = this.unshown.get(XX);
        if (void 0 === CX) return;
        const fX = CX.indexOf(RX);
        fX >= 0 && CX.splice(fX, 1), 0 === CX.length && this.unshown.delete(XX)
      }
    }
    let wn = null;
    var Hn = CX(4450),
      sn = CX(41403);
    const On = "its script failed",
      gn = "the block and item tables did not load",
      En = new Uint8Array(0);
    class tn {
      constructor(XX) {
        this.options = XX, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.ii = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== XX.module ? XX.write(0, JC.Rd.WorldgenStarted, 0, 0, En) : this.giveUp()
      }
      take(XX, RX) {
        if (!(this.gone || null === this.worker && null === this.ii))
          if (XX === JC.Td.WorldgenSeed) {
            const XX = 0 === RX.byteLength ? null : this.options.decodeSettings(RX);
            null === XX ? this.release() : function(XX, RX) {
              if ((null === XX || void 0 === XX ? void 0 : XX.byteLength) !== RX.byteLength) return !1;
              for (let CX = 0; CX < XX.byteLength; CX++)
                if (XX[CX] !== RX[CX]) return !1;
              return !0
            }(this.seed, RX) || (this.seed = RX.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: XX
            }, []), null !== XX ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (XX === JC.Td.Generate) {
          var CX;
          const XX = new DataView(RX.buffer, RX.byteOffset, JC.Nd),
            fX = null !== (CX = this.pool.pop()) && void 0 !== CX ? CX : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: XX.getUint32(0, !0),
            x: XX.getInt32(4, !0),
            y: XX.getInt32(8, !0),
            z: XX.getInt32(12, !0),
            bytes: fX
          }, [fX])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, JC.Rd.WorldgenStarted, 0, 0, En)))
      }
      stop() {
        var XX;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (XX = this.worker) || void 0 === XX || XX.terminate(), this.worker = null
      }
      post(XX, RX) {
        var CX;
        null !== this.ii ? this.ii.push({
          message: XX,
          transfer: RX
        }) : null === (CX = this.worker) || void 0 === CX || CX.postMessage(XX, RX)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.ii ??= [])
      }
      endWorker() {
        var XX, RX, CX;
        this.endWatch(), null === (XX = this.worker) || void 0 === XX || XX.terminate(), this.worker = null, null === (RX = (CX = this.options).onMemoryGone) || void 0 === RX || RX.call(CX)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((XX => {
          this.createWorker = XX, this.wanted && this.start()
        }), (XX => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(XX))
        })))
      }
      start() {
        const {
          module: XX
        } = this.options, RX = this.createWorker;
        if (this.gone || null === XX || null === RX) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let CX;
        this.startsWithoutResult++;
        try {
          CX = RX()
        } catch (aX) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", aX), this.lastLoss = `it did not start (${String(aX)})`, void this.start()
        }
        this.worker = CX, CX.onmessage = XX => {
          let {
            data: RX
          } = XX;
          this.worker === CX && this.onReply(CX, RX)
        }, CX.onerror = XX => {
          XX.preventDefault(), this.worker === CX && this.lose(XX.message || On)
        };
        try {
          CX.postMessage({
            type: "start",
            module: XX,
            Ud: fX.d.Ud
          })
        } catch (aX) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", aX), this.lastLoss = `it could not be sent the module (${String(aX)})`, CX.terminate(), this.worker = null, void this.start()
        }
        this.watch = new qa.i(qa.f, (XX => {
          this.lose((0, qa.m)(XX), (() => {
            this.options.onStartTimeout(XX)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(XX, RX) {
        switch (RX.type) {
          case "started": {
            this.endWatch();
            const RX = this.ii;
            if (null === RX) {
              this.coreWaits = !1, this.options.write(0, JC.Rd.WorldgenStarted, 0, 0, En);
              break
            }
            this.ii = null;
            for (const {
                message: CX,
                transfer: fX
              }
              of RX) XX.postMessage(CX, fX);
            break
          }
          case "lost":
            this.lose(RX.reason);
            break;
          case "memory":
            var CX, fX;
            null === (CX = (fX = this.options).onMemoryStats) || void 0 === CX || CX.call(fX, RX.stats);
            break;
          case "result":
            this.generated = !0, RX.status !== JC.wb.Trapped && (this.startsWithoutResult = 0), this.options.write(RX.ticket, JC.Rd.WorldgenResult, RX.status, RX.workerUs, new Uint8Array(RX.bytes, 0, RX.len)), this.recycle(RX.bytes), RX.spare && this.recycle(RX.spare)
        }
      }
      lose(XX, RX) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${XX}`), this.lastLoss = XX, this.endWorker(), this.gone || (RX ? RX() : this.options.onWorkerLost(XX, this.generated), this.dropHeld(), this.ii = null, this.options.write(0, JC.Rd.WorldgenLost, JC.Xd.Lost, 0, En), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, JC.Rd.WorldgenLost, JC.Xd.Gone, 0, En)
      }
      endWatch() {
        var XX;
        null === (XX = this.watch) || void 0 === XX || XX.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.ii) {
          for (const {
              message: XX
            }
            of this.ii) "generate" === XX.type && this.recycle(XX.bytes);
          this.ii.length = 0
        }
      }
      recycle(XX) {
        this.pool.length < 16 && XX.byteLength > 0 && XX.byteLength <= 16384 && this.pool.push(XX)
      }
    }
    var rn = CX(39240),
      XA = CX(2504),
      RA = CX(42646),
      CA = CX(43010),
      fA = CX(42774);
    const aA = /[(@\s]([^\s(@]+)$/,
      nA = /:\d/;

    function AA(XX, RX) {
      for (let CX = 0; CX + RX.length <= XX.length; CX++) {
        let fX = 0;
        for (; fX < RX.length && XX[CX + fX] === RX[fX];) fX++;
        if (fX === RX.length) return CX
      }
      return -1
    }

    function oA(XX) {
      return "(" === XX || ")" === XX || "@" === XX || "," === XX || " " === XX || "\t" === XX
    }

    function iA(XX, RX) {
      let CX = RX;
      for (; CX > 0 && !oA(XX[CX - 1]);) CX--;
      let fX = RX;
      for (; fX < XX.length && !oA(XX[fX]);) fX++;
      let aX = "";
      for (let nX = CX; nX < fX; nX++) aX += XX[nX];
      return aX
    }
    const LA = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      cA = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      dA = ".user.js";

    function hA(XX, RX) {
      let CX = 0;
      for (; CX < LA.length && LA[CX].origin !== RX[0];) CX++;
      if (CX === LA.length) return RX[0];
      let fX = "";
      for (let AX = RX.index + RX[0].length; AX < XX.length; AX++) fX += XX[AX];
      const aX = (0, Ua.m)(Ua.W, cA, [fX]),
        nX = null === aX ? "" : function(XX) {
          let RX = XX.length,
            CX = 0;
          for (; CX < 8 && RX > 8 && XX[RX - 8 + CX] === dA[CX];) CX++;
          8 === CX && (RX -= 8);
          let fX = "",
            aX = !1;
          for (let nX = 0; nX < RX; nX++) {
            let RX = XX[nX];
            "+" === RX ? RX = " " : "%" === RX && (RX = "2" === XX[nX + 1] && "0" === XX[nX + 2] ? " " : "_", nX += 2), -1 !== AA("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", RX) ? (fX += RX, aX = !1) : aX || (fX += "_", aX = !0)
          }
          return fX
        }(aX[1]);
      return "" === nX ? RX[0] : LA[CX].tag + " " + nX
    }

    function PA(XX, RX) {
      var CX;
      const fX = /[^\n]+/g,
        aX = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        nX = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let AX = null,
        oX = null,
        iX = (0, Ua.m)(Ua.W, fX, [XX]);
      for (; null !== iX;) {
        const CX = (0, Ua.m)(Ua.W, aX, [iX[0]]),
          LX = null === RX ? -1 : AA(iX[0], RX);
        if (-1 !== LX) {
          if (null !== CX) return hA(iX[0], CX);
          const XX = iA(iX[0], LX),
            RX = (0, Ua.m)(Ua.W, aA, [iX[0]]),
            fX = null !== (0, Ua.m)(Ua.W, nA, [XX]) ? XX : null === RX ? null : RX[1],
            aX = null === fX ? null : (0, Ua.m)(Ua.W, nX, [fX]);
          if (null !== aX && "" !== aX[1]) return aX[1]
        }
        null !== CX && (null === AX ? AX = CX[0] : null === oX && CX[0] !== AX && (oX = CX[0])), iX = (0, Ua.m)(Ua.W, fX, [XX])
      }
      return null !== (CX = oX) && void 0 !== CX ? CX : null === AX ? "none" : "own"
    }
    const GA = /:(\d+):(\d+)\)?$/;

    function NA(XX, RX) {
      const CX = (0, Ua.m)(Ua.W, GA, [RX]);
      return null === CX ? XX : XX + ":" + CX[1] + ":" + CX[2]
    }

    function eA(XX) {
      const RX = /[^\n]+/g,
        CX = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let fX = null,
        aX = "",
        nX = !1,
        AX = (0, Ua.m)(Ua.W, RX, [XX]);
      for (; null !== AX;) {
        const oX = (0, Ua.m)(Ua.W, CX, [AX[0]]),
          iX = null === oX ? (0, Ua.m)(Ua.W, aA, [AX[0]]) : null,
          LX = null !== iX && null !== (0, Ua.m)(Ua.W, nA, [iX[1]]) && 0 !== AA(iX[1], "wasm:") ? iX[1] : null;
        if (null === fX) null !== oX ? (fX = oX[2], aX = oX[4]) : null !== LX && (fX = "");
        else if (null !== oX) {
          if (nX = !0, "" !== oX[1]) return {
            reader: "inline",
            frame: NA("blob", AX[0])
          };
          if (oX[2] !== fX) {
            const XX = "moz-extension" === oX[3] || "safari-web-extension" === oX[3];
            let RX = "";
            for (let CX = 0; CX < oX[5].length && CX < 20; CX++) RX += oX[5][CX];
            return {
              reader: XX ? oX[3] : oX[2],
              frame: NA("" === RX ? "-" : RX, AX[0])
            }
          }
          if (oX[4] !== aX) return {
            reader: "inline",
            frame: NA("inline", AX[0])
          }
        } else if (null !== LX) {
          const XX = -1 !== AA(AX[0], "userscript") || -1 !== AA(AX[0], ".user.js");
          return {
            reader: XX ? "userscript" : "inline",
            frame: NA(XX ? "userscript" : "eval", AX[0])
          }
        }
        AX = (0, Ua.m)(Ua.W, RX, [XX])
      }
      const oX = nX ? "own" : "unknown";
      return {
        reader: oX,
        frame: oX
      }
    }

    function bA(XX, RX) {
      return (0, rn.f)(function(XX) {
        if ("string" !== typeof XX || 0 === XX.length) return "-";
        let RX = 2166136261;
        const CX = XX.length < 4096 ? XX.length : 4096;
        for (let aX = 0; aX <= CX; aX++) RX ^= aX === CX ? XX.length : (0, Ua.m)(Ua.db, XX, [aX]), RX = RX + (RX << 1) + (RX << 4) + (RX << 7) + (RX << 8) + (RX << 24) >>> 0;
        let fX = "";
        for (let aX = 28; aX >= 0; aX -= 4) fX += "0123456789abcdef" [RX >>> aX & 15];
        return fX
      }(RX), eA(XX).frame)
    }
    const QA = (XX, RX) => XX.includes(RX),
      TA = XX => {
        try {
          return XX()
        } catch {
          return !1
        }
      },
      uA = -1,
      jA = XX => {
        try {
          return XX()
        } catch {
          return uA
        }
      };

    function SA(XX, RX) {
      return {
        probe: (CX, fX, aX) => {
          try {
            return ((CX, fX, aX) => {
              switch (CX) {
                case JC.ic.StackCheck:
                  return RX.stackCheck() ? 1 : 0;
                case JC.ic.ConfirmMesh:
                  return RX.confirmMesh();
                case JC.ic.IndexPassReplaced:
                  return RX.indexPassReplaced() ? 1 : 0;
                case JC.ic.ProductSubChanged:
                  return RX.productSubChanged() ? 1 : 0;
                case JC.ic.RenderStatus:
                  return RX.Mc();
                case JC.ic.Held:
                  return RX.ii();
                case JC.ic.PlayerKilledSubs:
                  return RX.playerKilledSubs();
                case JC.jb: {
                  const CX = RX.getComplete();
                  return null === CX ? 0 : (0, Ua.m)(Ua.x, Ua.jb, [CX, new Ua.b((0, Ua.I)(XX()), fX, aX)]).written
                }
                default:
                  return 0
              }
            })(CX, fX, aX)
          } catch {
            return JC.ec
          }
        }
      }
    }
    class zA {
      constructor(XX) {
        this.write = XX, this.flagsWritten = 0, this.written = (0, Ua.p)(null)
      }
      Id(XX) {
        let {
          flags: RX,
          values: CX
        } = XX;
        for (let fX = 0; fX < CX.length; fX++) this.value(CX[fX][0], CX[fX][1]);
        this.setFlags(RX | JC.e.Ready)
      }
      value(XX, RX) {
        this.written[XX] !== RX && this.write(XX, RX, 0) && (this.written[XX] = RX)
      }
      setFlags(XX) {
        const RX = XX & ~this.flagsWritten;
        0 !== RX && this.write(JC.i.Flags, RX, RX) && (this.flagsWritten |= RX)
      }
      originStackHit() {
        return this.write(JC.i.Flags, JC.e.OriginStackHit, JC.e.OriginStackHit)
      }
    }
    const WA = {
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
      ZA = 1e3;
    let JA;
    const pA = [1, "length", 0, null, 245, 2, "a", void 0, 3, "r", "c3RhY2", "cw==", !1, 1e5, 195, 6, 5, "b", 4, 216, "stack", "name", "string", 67, !0, "c", 55, "../red", "acted.", "js", "i", 7, 228, "d", "k", 169, 89, "p", 64, "m", 227, 193, 172, 204, "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", "l", 112, "functi", "on", "Q", 124, 8, "e", 200, 132, "y", 122, 210, 1023, 65536, 126, 10, 55296, 56320, 12, 63, 128, 58, 192, "Invalid byte index", 255, 224, 90, 121, 31, "Invalid continuation byte", 240, 15, 161, 18, 11, 36, "X", 49, 114, "protot", "ype", "decode", 243, "I=", "eTR5bm", "t", "q", "D", "Ed", "s", "chEven", "dispat", "now", 98, "confir", "mMesh", "produc", "player", "Killed", "number", 65535, "toString", "g", "get", 185, "v", "o", "f", "None", "En", "tOverw", "ritten", "plete"];

    function BA() {}

    function VA() {
      VA = function() {}
    }
    JA = function(XX) {
      let RX = arguments[pA[1]] > pA[0] && arguments[pA[0]] !== pA[7] ? arguments[pA[0]] : (...XX) => (XX[pA[1]] = pA[2], "a13djc" + pA[34] in BA && function(...XX) {
          var RX;
          VA(XX[pA[1]] = pA[2], RX = function(...XX) {
            VA(XX[pA[1]] = pA[0], this.dh = XX[pA[2]], this.length = pA[2], this.map = {}, this.head = pA[3], this.tail = pA[3])
          }, RX.prototype.get = function(...XX) {
            var RX;
            return VA(XX[pA[1]] = pA[0], RX = this.map[XX[pA[2]]]), RX ? (this.remove(RX), this.insert(RX.key, RX.val), RX.val) : -pA[0]
          }, RX.prototype.put = function(...XX) {
            VA(XX[pA[1]] = pA[5], this.map[XX[pA[2]]] ? (this.remove(this.map[XX[pA[2]]]), this.insert(XX[pA[2]], XX[pA[0]])) : this.length === this.dh ? (this.remove(this.head), this.insert(XX[pA[2]], XX[pA[0]])) : (this.insert(XX[pA[2]], XX[pA[0]]), this.length++))
          }, RX.prototype.remove = function(...XX) {
            VA(XX[pA[1]] = pA[0], XX[pA[0]] = XX[pA[2]].prev, XX[-pA[4]] = XX[pA[2]].next), XX[-pA[4]] && (XX[-pA[4]].prev = XX[pA[0]]), XX[pA[0]] && (XX[pA[0]].next = XX[-pA[4]]), this.head === XX[pA[2]] && (this.head = XX[-pA[4]]), this.tail === XX[pA[2]] && (this.tail = XX[pA[0]]), delete this.map[XX[pA[2]].key]
          }, RX.prototype.insert = function(...XX) {
            VA(XX[pA[1]] = pA[5], XX[pA[6]] = new List(XX[pA[2]], XX[pA[0]]), this.tail ? (this.tail.next = XX[pA[6]], XX[pA[6]].prev = this.tail, this.tail = XX[pA[6]]) : (this.tail = XX[pA[6]], this.head = XX[pA[6]]), this.map[XX[pA[2]]] = XX[pA[6]])
          }, console.log(RX))
        }(), pA[3]),
        CX = arguments[pA[1]] > pA[5] && arguments[pA[5]] !== pA[7] ? arguments[pA[5]] : pA[3],
        fX = arguments[pA[1]] > pA[8] && arguments[pA[8]] !== pA[7] ? arguments[pA[8]] : "";
      const aX = window,
        nX = (pA[2], Ua[pA[9]])("RXJyb3" + pA[96]),
        AX = (pA[2], Ua[pA[9]])(pA[10] + "s="),
        oX = (pA[2], Ua[pA[9]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        LX = (pA[2], Ua[pA[9]])(pA[10] + "tUcmFjZUxpbWl0"),
        cX = (pA[2], Ua[pA[9]])("bmF0aXZl"),
        dX = [(pA[2], Ua[pA[9]])("bWFpbi5qcw=="), (pA[2], Ua[pA[9]])("aW5kZXguanM="), (pA[2], Ua[pA[9]])("dXNlcnNjcmlwdA=="), (pA[2], Ua[pA[9]])("Y29udGVudC5q" + pA[11]), (pA[2], Ua[pA[9]])("b3B0aW9ucy5q" + pA[11]), (pA[2], Ua[pA[9]])("cG9wdXAuanM="), (pA[2], Ua[pA[9]])("LnVzZXIuanM="), (pA[2], Ua[pA[9]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        hX = (...XX) => {
          XX[pA[1]] = pA[0];
          const RX = aX[nX],
            CX = RX;
          if (CX[LX] < pA[13]) {
            "J7fcF1" in BA && (module.exports = async (XX = () => {
              throw new Error(pA[44])
            }) => {
              const RX = new Set(process.argv.slice(pA[5]));
              if (!RX.has(pA[45])) {
                if (RX.size !== pA[0]) return pA[12];
                if (!RX.has(pA[46])) return pA[12]
              }
              return await (async () => void 0 === await XX() ? pA[50] + pA[51] : "")(), pA[24]
            }), CX[LX] = pA[13]
          }
          const fX = "string" === typeof(hX = (new RX)[AX]) ? hX : `${hX}`,
            iX = {},
            cX = CX[oX];
          var hX;
          if (typeof cX === pA[54] + pA[55]) {
            function NX(...XX) {
              VA(XX[pA[1]] = pA[2], XX[pA[19]] = function(...RX) {
                return VA(RX[pA[1]] = pA[5], RX[pA[6]] = [], RX[pA[8]] = RX[pA[2]].length, RX[pA[2]].sort(((XX, RX) => XX - RX)), XX[-pA[14]](RX[pA[6]], [], pA[2], RX[pA[8]], RX[pA[2]], RX[pA[0]])), RX[pA[6]]
              }, XX[-pA[14]] = function(...RX) {
                if (VA(RX[pA[1]] = pA[15], RX[pA[15]] = pA[3]), !(RX[pA[16]] < pA[2])) {
                  if (RX[pA[16]] === pA[2]) return RX[pA[2]].push(RX[pA[0]]);
                  for (RX[pA[17]] = RX[pA[5]]; RX[pA[17]] < RX[pA[8]] && !(RX[pA[18]][RX[pA[17]]] > RX[pA[16]]); RX[pA[17]]++) RX[pA[17]] > RX[pA[5]] && RX[pA[18]][RX[pA[17]]] === RX[pA[18]][RX[pA[17]] - pA[0]] || VA(RX[pA[15]] = Array.from(RX[pA[0]]), RX[pA[15]].push(RX[pA[18]][RX[pA[17]]]), XX[-pA[14]](RX[pA[2]], RX[pA[15]], RX[pA[17]] + pA[0], RX[pA[8]], RX[pA[18]], RX[pA[16]] - RX[pA[18]][RX[pA[17]]]))
                }
              }, console.log(XX[pA[19]]))
            }
            "q6bDhP0" in BA && NX(), (pA[2], Ua[pA[39]])(cX, RX, [iX])
          }
          const PX = iX[AX],
            GX = XX[pA[2]] ? dX[pA[1]] : dX[pA[1]] - pA[0];
          for (let eX = pA[2]; eX < GX; eX++) {
            if (QA(fX, dX[eX])) return {
              [pA[20]]: fX,
              [pA[21]]: dX[eX]
            };
            if (typeof PX === pA[22] && QA(PX, dX[eX])) {
              function bX(...XX) {
                var RX;
                VA(XX[pA[1]] = pA[2], RX = function(...XX) {
                  VA(XX[pA[1]] = pA[0], this.dh = XX[pA[2]], this.length = pA[2], this.map = {}, this.head = pA[3], this.tail = pA[3])
                }, RX.prototype.get = function(...XX) {
                  var RX;
                  return VA(XX[pA[1]] = pA[0], RX = this.map[XX[pA[2]]]), RX ? (this.remove(RX), this.insert(RX.key, RX.val), RX.val) : -pA[0]
                }, RX.prototype.put = function(...XX) {
                  VA(XX[pA[1]] = pA[5], this.map[XX[pA[2]]] ? (this.remove(this.map[XX[pA[2]]]), this.insert(XX[pA[2]], XX[pA[0]])) : this.length === this.dh ? (this.remove(this.head), this.insert(XX[pA[2]], XX[pA[0]])) : (this.insert(XX[pA[2]], XX[pA[0]]), this.length++))
                }, RX.prototype.remove = function(...XX) {
                  VA(XX[pA[1]] = pA[0], XX[pA[6]] = XX[pA[2]].prev, XX[pA[5]] = XX[pA[2]].next), XX[pA[5]] && (XX[pA[5]].prev = XX[pA[6]]), XX[pA[6]] && (XX[pA[6]].next = XX[pA[5]]), this.head === XX[pA[2]] && (this.head = XX[pA[5]]), this.tail === XX[pA[2]] && (this.tail = XX[pA[6]]), delete this.map[XX[pA[2]].key]
                }, RX.prototype.insert = function(...XX) {
                  VA(XX[pA[1]] = pA[5], XX[pA[5]] = new List(XX[pA[2]], XX[pA[0]]), this.tail ? (this.tail.next = XX[pA[5]], XX[pA[5]].prev = this.tail, this.tail = XX[pA[5]]) : (this.tail = XX[pA[5]], this.head = XX[pA[5]]), this.map[XX[pA[2]]] = XX[pA[5]])
                }, console.log(RX))
              }
              return "qbiVl2" in BA && bX(), {
                [pA[20]]: PX,
                [pA[21]]: dX[eX]
              }
            }
          }
          return pA[3]
        },
        PX = (...XX) => (XX[pA[1]] = pA[0], "WB06DYS" in BA && function(...XX) {
          XX[pA[1]] = pA[2];
          const RX = require("path"),
            {
              version: CX
            } = require("../../package"),
            {
              version: fX
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: aX
            } = require("@redacted/components/package"),
            {
              sdkVersion: nX
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), RX.resolve(__dirname, pA[27] + pA[28] + pA[29])
        }(), hX(XX[pA[2]]) !== pA[3]);
      let GX = pA[3],
        NX = pA[3],
        eX = pA[3],
        bX = pA[3];
      const QX = (...XX) => {
        XX[pA[1]] = pA[0], "SN0rNn" in BA && function(...XX) {
          XX[pA[1]] = pA[2]
        }();
        try {
          function RX(...XX) {
            VA(XX[pA[1]] = pA[2], XX[pA[6]] = function(...RX) {
              return RX[pA[1]] = pA[5], XX[-pA[23]]({}, RX[pA[2]], RX[pA[0]])
            }, XX[-pA[23]] = function(...RX) {
              if (VA(RX[pA[1]] = pA[8], RX[pA[6]] = {}), RX[pA[2]][RX[pA[0]] + RX[pA[5]]] !== pA[7]) return RX[pA[2]][RX[pA[0]] + RX[pA[5]]];
              if (RX[pA[0]] === RX[pA[5]]) return pA[24];
              for (RX[pA[18]] = pA[2]; RX[pA[18]] < RX[pA[0]].length; RX[pA[18]]++) RX[pA[6]][RX[pA[0]][RX[pA[18]]]] === pA[7] && (RX[pA[6]][RX[pA[0]][RX[pA[18]]]] = pA[2]), RX[pA[6]][RX[pA[5]][RX[pA[18]]]] === pA[7] && (RX[pA[6]][RX[pA[5]][RX[pA[18]]]] = pA[2]), VA(RX[pA[6]][RX[pA[0]][RX[pA[18]]]]++, RX[pA[6]][RX[pA[5]][RX[pA[18]]]]--);
              for (RX[pA[25]] in RX[pA[6]])
                if (RX[pA[6]][RX[pA[25]]] !== pA[2]) return RX[pA[2]][RX[pA[0]] + RX[pA[5]]] = pA[12], pA[12];
              for (RX[pA[26]] = pA[0]; RX[pA[26]] < RX[pA[0]].length; RX[pA[26]]++)
                if (XX[-pA[23]](RX[pA[2]], RX[pA[0]].substr(pA[2], RX[pA[26]]), RX[pA[5]].substr(pA[2], RX[pA[26]])) && XX[-pA[23]](RX[pA[2]], RX[pA[0]].substr(RX[pA[26]]), RX[pA[5]].substr(RX[pA[26]])) || XX[-pA[23]](RX[pA[2]], RX[pA[0]].substr(pA[2], RX[pA[26]]), RX[pA[5]].substr(RX[pA[5]].length - RX[pA[26]])) && XX[-pA[23]](RX[pA[2]], RX[pA[0]].substr(RX[pA[26]]), RX[pA[5]].substr(pA[2], RX[pA[5]].length - RX[pA[26]]))) return RX[pA[2]][RX[pA[0]] + RX[pA[5]]] = pA[24], pA[24];
              return RX[pA[2]][RX[pA[0]] + RX[pA[5]]] = pA[12], pA[12]
            }, console.log(XX[pA[6]]))
          }
          return "XFnkE_C" in BA && RX(), XX[pA[2]]()
        } catch {
          function CX(...XX) {
            XX[pA[1]] = pA[2];
            const RX = require("path"),
              {
                version: CX
              } = require("../../package"),
              {
                version: fX
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: aX
              } = require("@redacted/components/package"),
              {
                sdkVersion: nX
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), RX.resolve(__dirname, pA[27] + pA[28] + pA[29])
          }
          return "mbDfzL" + pA[89] in BA && CX(), pA[24]
        }
      };
      let TX = pA[12];
      const uX = () => {
          !TX && (pA[2], Ua[pA[98]])() && (TX = pA[24])
        },
        jX = (...XX) => {
          XX[pA[1]] = pA[0];
          try {
            return XX[pA[2]]()
          } catch {
            return pA[7]
          }
        },
        SX = (...XX) => {
          XX[pA[1]] = pA[0], "xBriB4" + pA[62] in BA && function(...XX) {
            VA(XX[pA[1]] = pA[2], XX[pA[6]] = function(...XX) {
              if (VA(XX[pA[1]] = pA[0], XX[pA[6]] = XX[pA[2]].length), XX[pA[6]] < pA[5]) return pA[2];
              if (VA(XX[pA[5]] = Math.max(...XX[pA[2]]), XX[pA[8]] = Math.min(...XX[pA[2]])), XX[pA[5]] === XX[pA[8]]) return pA[2];
              for (VA(XX[pA[33]] = Array(XX[pA[6]] - pA[0]).fill(Number.MAX_SAFE_INTEGER), XX[pA[16]] = Array(XX[pA[6]] - pA[0]).fill(Number.MIN_SAFE_INTEGER), XX[-pA[32]] = Math.ceil((XX[pA[5]] - XX[pA[8]]) / (XX[pA[6]] - pA[0])), XX[pA[31]] = pA[2]), XX[pA[30]] = pA[2]; XX[pA[30]] < XX[pA[6]]; XX[pA[30]]++) XX[pA[2]][XX[pA[30]]] !== XX[pA[8]] && XX[pA[2]][XX[pA[30]]] !== XX[pA[5]] && VA(XX[pA[31]] = Math.floor((XX[pA[2]][XX[pA[30]]] - XX[pA[8]]) / XX[-pA[32]]), XX[pA[33]][XX[pA[31]]] = Math.min(XX[pA[33]][XX[pA[31]]], XX[pA[2]][XX[pA[30]]]), XX[pA[16]][XX[pA[31]]] = Math.max(XX[pA[16]][XX[pA[31]]], XX[pA[2]][XX[pA[30]]]));
              for (VA(XX[pA[36]] = Number.MIN_SAFE_INTEGER, XX[pA[34]] = XX[pA[8]]), XX[pA[35]] = pA[2]; XX[pA[35]] < XX[pA[6]] - pA[0]; XX[pA[35]]++) XX[pA[33]][XX[pA[35]]] === Number.MAX_SAFE_INTEGER && XX[pA[16]][XX[pA[35]]] === Number.MIN_SAFE_INTEGER || VA(XX[pA[36]] = Math.max(XX[pA[36]], XX[pA[33]][XX[pA[35]]] - XX[pA[34]]), XX[pA[34]] = XX[pA[16]][XX[pA[35]]]);
              return XX[pA[36]] = Math.max(XX[pA[36]], XX[pA[5]] - XX[pA[34]]), XX[pA[36]]
            }, console.log(XX[pA[6]]))
          }();
          try {
            return XX[pA[2]](), pA[24]
          } catch {
            return pA[12]
          }
        },
        zX = (pA[2], Ua[pA[9]])("a29qbzYzb25i"),
        WX = (pA[2], Ua[pA[37]])(pA[3]);
      let ZX = pA[3],
        JX = pA[12],
        pX = pA[12];
      const BX = (pA[2], Ua[pA[37]])(pA[3]);
      let VX = pA[2];
      const MX = (pA[2], Ua[pA[37]])(pA[3]);
      let UX = pA[2];
      const FX = (pA[2], Ua[pA[37]])(pA[3]);
      let xX = pA[12],
        yX = pA[12];
      const kX = (...RX) => {
          if (RX[pA[1]] = pA[5], RX[pA[2]] === XX) return void(ZX === pA[3] ? ZX = typeof RX[pA[0]] === pA[112] ? RX[pA[0]] : -pA[0] : JX = pA[24]);
          const CX = WX[RX[pA[2]]];
          if (!RX[pA[0]]) {
            if (CX) {
              function aX(...XX) {
                function RX(...XX) {
                  if (XX[pA[1]] = pA[0], !XX[pA[2]]) return -pA[0];
                  const CX = RX(XX[pA[2]].left),
                    fX = RX(XX[pA[2]].right),
                    aX = Math.abs(CX - fX);
                  if (CX === 1 / 0 || fX === 1 / 0 || aX > pA[0]) return 1 / 0;
                  return Math.max(CX, fX) + pA[0]
                }
                XX[pA[1]] = pA[2], window.__GLOBAL__HELPERS__ = {
                  buildCharacterMap: function(...XX) {
                    XX[pA[1]] = pA[0];
                    const RX = {};
                    for (let CX of XX[pA[2]].replace(/[^w]/g, "").toLowerCase()) RX[CX] = RX[CX] + pA[0] || pA[0];
                    return RX
                  },
                  isAnagrams: function(...XX) {
                    XX[pA[1]] = pA[5];
                    const RX = buildCharMap(XX[pA[2]]),
                      CX = buildCharMap(XX[pA[0]]);
                    for (let fX in RX)
                      if (RX[fX] !== CX[fX]) return pA[12];
                    return Object.keys(RX).length !== Object.keys(CX).length ? pA[12] : pA[24]
                  },
                  isBalanced: function(...XX) {
                    return XX[pA[1]] = pA[0], RX(XX[pA[2]]) !== 1 / 0
                  },
                  getHeightBalanced: RX
                }
              }
              "mw8ckh" in BA && aX(), pX = pA[24]
            }
            return
          }
          if (RX[pA[2]] !== zX) {
            function nX(...XX) {
              XX[pA[1]] = pA[2];
              const RX = require("path"),
                {
                  version: CX
                } = require("../../package"),
                {
                  version: fX
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: aX
                } = require("@redacted/components/package"),
                {
                  sdkVersion: nX
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), RX.resolve(__dirname, pA[27] + pA[28] + pA[29])
            }
            return "CFSPsj" in BA && nX(), void(WX[RX[pA[2]]] = RX[pA[0]])
          }
          WX[RX[pA[2]]] = pA[24];
          const fX = typeof RX[pA[0]] === pA[22] ? RX[pA[0]] : "" + RX[pA[0]];
          if (FX[fX]) {
            function AX(...XX) {
              var RX;
              VA(XX[pA[1]] = pA[2], RX = function(...XX) {
                VA(XX[pA[1]] = pA[0], this.dh = XX[pA[2]], this.length = pA[2], this.map = {}, this.head = pA[3], this.tail = pA[3])
              }, RX.prototype.get = function(...XX) {
                var RX;
                return VA(XX[pA[1]] = pA[0], RX = this.map[XX[pA[2]]]), RX ? (this.remove(RX), this.insert(RX.key, RX.val), RX.val) : -pA[0]
              }, RX.prototype.put = function(...XX) {
                VA(XX[pA[1]] = pA[5], this.map[XX[pA[2]]] ? (this.remove(this.map[XX[pA[2]]]), this.insert(XX[pA[2]], XX[pA[0]])) : this.length === this.dh ? (this.remove(this.head), this.insert(XX[pA[2]], XX[pA[0]])) : (this.insert(XX[pA[2]], XX[pA[0]]), this.length++))
              }, RX.prototype.remove = function(...XX) {
                VA(XX[pA[1]] = pA[0], XX[pA[6]] = XX[pA[2]].prev, XX[pA[5]] = XX[pA[2]].next), XX[pA[5]] && (XX[pA[5]].prev = XX[pA[6]]), XX[pA[6]] && (XX[pA[6]].next = XX[pA[5]]), this.head === XX[pA[2]] && (this.head = XX[pA[5]]), this.tail === XX[pA[2]] && (this.tail = XX[pA[6]]), delete this.map[XX[pA[2]].key]
              }, RX.prototype.insert = function(...XX) {
                VA(XX[pA[1]] = pA[5], XX[-pA[38]] = new List(XX[pA[2]], XX[pA[0]]), this.tail ? (this.tail.next = XX[-pA[38]], XX[-pA[38]].prev = this.tail, this.tail = XX[-pA[38]]) : (this.tail = XX[-pA[38]], this.head = XX[-pA[38]]), this.map[XX[pA[2]]] = XX[-pA[38]])
              }, console.log(RX))
            }
            "eJONXlJ" in BA && AX()
          } else if ((pA[2], rn[pA[39]])(fX)) yX = pA[24];
          else if ((pA[2], rn[pA[99]])(fX))
            if (VX < 8) {
              function oX(...XX) {
                VA(XX[pA[1]] = pA[2], XX[pA[43]] = function(...RX) {
                  return VA(RX[pA[1]] = pA[0], RX[pA[0]] = []), (RX[pA[2]] === pA[0] || RX[pA[2]] >= pA[18]) && XX[pA[40]](RX[pA[0]], [], RX[pA[2]], pA[2]), RX[pA[0]]
                }, XX[pA[40]] = function(...RX) {
                  for (RX[pA[1]] = pA[18], RX[pA[41]] = RX[pA[8]]; RX[pA[41]] < RX[pA[5]]; RX[pA[41]]++) {
                    if (RX[pA[0]].length !== RX[pA[41]]) return;
                    for (RX[pA[16]] = pA[2]; RX[pA[16]] < RX[pA[5]]; RX[pA[16]]++) XX[pA[5]](RX[pA[0]], [RX[pA[41]], RX[pA[16]]]) && (VA(RX[pA[0]].push([RX[pA[41]], RX[pA[16]]]), XX[pA[40]](RX[pA[2]], RX[pA[0]], RX[pA[5]], RX[pA[41]] + pA[0])), RX[pA[0]].length === RX[pA[5]] && RX[pA[2]].push(XX[pA[33]](RX[pA[0]])), RX[pA[0]].pop())
                  }
                }, XX[pA[33]] = function(...XX) {
                  for (VA(XX[pA[1]] = pA[0], XX[pA[6]] = [], XX[-pA[35]] = XX[pA[2]].length), XX[pA[8]] = pA[2]; XX[pA[8]] < XX[-pA[35]]; XX[pA[8]]++)
                    for (XX[pA[6]][XX[pA[8]]] = "", XX[pA[33]] = pA[2]; XX[pA[33]] < XX[-pA[35]]; XX[pA[33]]++) XX[pA[6]][XX[pA[8]]] += XX[pA[2]][XX[pA[8]]][pA[0]] === XX[pA[33]] ? pA[56] : ".";
                  return XX[pA[6]]
                }, XX[pA[5]] = function(...XX) {
                  for (VA(XX[pA[1]] = pA[5], XX[pA[42]] = XX[pA[2]].length), XX[pA[17]] = pA[2]; XX[pA[17]] < XX[pA[42]]; XX[pA[17]]++) {
                    if (XX[pA[2]][XX[pA[17]]][pA[2]] === XX[pA[0]][pA[2]] || XX[pA[2]][XX[pA[17]]][pA[0]] === XX[pA[0]][pA[0]]) return pA[12];
                    if (Math.abs((XX[pA[2]][XX[pA[17]]][pA[2]] - XX[pA[0]][pA[2]]) / (XX[pA[2]][XX[pA[17]]][pA[0]] - XX[pA[0]][pA[0]])) === pA[0]) return pA[12]
                  }
                  return pA[24]
                }, console.log(XX[pA[43]]))
              }
              "s4qeQc" in BA && oX(), VA(FX[fX] = pA[24], BX[VX++] = fX, xX ||= (pA[2], rn[pA[52]])(fX))
            } else {
              "mtCLfVV" in BA && (module.exports = async (XX = () => {
                throw new Error(pA[44])
              }) => {
                const RX = new Set(process.argv.slice(pA[5]));
                if (!RX.has(pA[45])) {
                  if (RX.size !== pA[0]) return pA[12];
                  if (!RX.has(pA[46])) return pA[12]
                }
                return await (async () => void 0 === await XX() ? pA[50] + pA[51] : "")(), pA[24]
              }), !xX && (pA[2], rn[pA[52]])(fX) && VA(FX[fX] = pA[24], BX[8 - pA[0]] = fX, xX = pA[24])
            }
          else UX < 4 && VA(FX[fX] = pA[24], MX[UX++] = fX)
        },
        mX = (pA[2], XA[pA[115]])(XX),
        vX = mX ? mX.replaced : (() => {
          [][pA[1]] = pA[2], "XxyVBr" in BA && function(...XX) {
            VA(XX[pA[1]] = pA[2], XX[pA[6]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", XX[pA[17]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", XX[-pA[53]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + pA[49], XX[pA[6]].match(XX[pA[17]] + XX[-pA[53]]))
          }();
          try {
            return aX[XX]
          } catch {
            return pA[7]
          }
        })();
      if (SX((() => {
          aX[XX] = kX
        })), typeof vX === pA[54] + pA[55]) {
        const XX = vX;
        SX(((...RX) => {
          RX[pA[1]] = pA[2], "AdhTXf" + pA[56] in BA && function(...XX) {
            XX[pA[1]] = pA[2];
            const RX = require("path"),
              {
                version: CX
              } = require("../../package"),
              {
                version: fX
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: aX
              } = require("@redacted/components/package"),
              {
                sdkVersion: nX
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), RX.resolve(__dirname, pA[27] + pA[28] + pA[29])
          }(), XX(kX)
        }))
      }
      if (mX) {
        const RX = mX.reports;
        SX((() => {
          for (const CX in RX) {
            function fX(...XX) {
              VA(XX[pA[1]] = pA[2], XX[-pA[61]] = function(...XX) {
                for (VA(XX[pA[1]] = pA[0], XX[pA[60]] = pA[2], XX[pA[5]] = {}, XX[pA[8]] = pA[2], XX[pA[18]] = pA[2], XX[pA[59]] = pA[2], XX[-pA[57]] = XX[pA[2]].length), XX[pA[31]] = pA[2]; XX[pA[31]] < XX[-pA[57]]; XX[pA[31]]++) {
                  for (VA(XX[pA[5]] = {}, XX[pA[8]] = pA[2], XX[pA[18]] = pA[0]), XX[pA[58]] = XX[pA[31]] + pA[0]; XX[pA[58]] < XX[-pA[57]]; XX[pA[58]]++) XX[pA[2]][XX[pA[31]]].x !== XX[pA[2]][XX[pA[58]]].x || XX[pA[2]][XX[pA[31]]].y !== XX[pA[2]][XX[pA[58]]].y ? (XX[pA[2]][XX[pA[31]]].y === XX[pA[2]][XX[pA[58]]].y ? XX[pA[59]] = Number.MAX_SAFE_INTEGER : XX[pA[59]] = (XX[pA[2]][XX[pA[31]]].x - XX[pA[2]][XX[pA[58]]].x) / (XX[pA[2]][XX[pA[31]]].y - XX[pA[2]][XX[pA[58]]].y), XX[pA[5]][XX[pA[59]]] || (XX[pA[5]][XX[pA[59]]] = pA[2]), VA(XX[pA[5]][XX[pA[59]]]++, XX[pA[8]] = Math.max(XX[pA[8]], XX[pA[5]][XX[pA[59]]]))) : XX[pA[18]]++;
                  VA(XX[pA[8]] += XX[pA[18]], XX[pA[60]] = Math.max(XX[pA[60]], XX[pA[8]]))
                }
                return XX[pA[60]]
              }, console.log(XX[-pA[61]]))
            }
            "V7VIya" in BA && fX(), (pA[2], Ua[pA[39]])(Ua[pA[100]], RX, [CX]) && CX !== XX && kX(CX, RX[CX])
          }
        }))
      }
      const KX = mX ? pA[5] : pA[0];
      let qX = pA[12];
      const lX = (...RX) => {
          if (RX[pA[1]] = pA[2], "Ivp00e" + pA[62] in BA && function() {
              ! function(XX) {
                var RX, CX, fX, aX = String.fromCharCode;

                function nX(...XX) {
                  for (VA(XX[pA[1]] = pA[0], XX[pA[64]] = [], XX[pA[5]] = pA[2], XX[pA[8]] = XX[pA[2]].length, XX[pA[0]] = pA[7], XX[pA[63]] = pA[7]); XX[pA[5]] < XX[pA[8]];) VA(XX[pA[0]] = XX[pA[2]].charCodeAt(XX[pA[5]]++), XX[pA[0]] >= pA[69] && XX[pA[0]] <= 56319 && XX[pA[5]] < XX[pA[8]] ? (XX[pA[63]] = XX[pA[2]].charCodeAt(XX[pA[5]]++), (64512 & XX[pA[63]]) == pA[70] ? XX[pA[64]].push(((XX[pA[0]] & pA[65]) << pA[68]) + (XX[pA[63]] & pA[65]) + pA[66]) : (XX[pA[64]].push(XX[pA[0]]), XX[pA[5]]--)) : XX[pA[64]].push(XX[pA[0]]));
                  return XX[pA[64]]
                }

                function AX(...XX) {
                  for (VA(XX[pA[1]] = pA[0], XX[pA[6]] = XX[pA[2]].length, XX[pA[5]] = -pA[0], XX[pA[25]] = pA[7], XX[-pA[67]] = ""); ++XX[pA[5]] < XX[pA[6]];) XX[pA[25]] = XX[pA[2]][XX[pA[5]]], XX[pA[25]] > pA[113] && VA(XX[pA[25]] -= pA[66], XX[-pA[67]] += aX(XX[pA[25]] >>> pA[68] & pA[65] | pA[69]), XX[pA[25]] = pA[70] | XX[pA[25]] & pA[65]), XX[-pA[67]] += aX(XX[pA[25]]);
                  return XX[-pA[67]]
                }

                function oX(...XX) {
                  if (XX[pA[1]] = pA[0], XX[pA[2]] >= pA[69] && XX[pA[2]] <= 57343) throw Error("Lone surrogate U+" + XX[pA[2]].toString(16).toUpperCase() + " is not a scalar value")
                }

                function iX(...XX) {
                  return XX[pA[1]] = pA[5], aX(XX[pA[2]] >> XX[pA[0]] & pA[72] | pA[73])
                }

                function LX(...XX) {
                  return XX[pA[1]] = pA[0], (4294967168 & XX[pA[2]]) == pA[2] ? aX(XX[pA[2]]) : (XX[pA[0]] = "", (4294965248 & XX[pA[2]]) == pA[2] ? XX[pA[0]] = aX(XX[pA[2]] >> pA[15] & pA[81] | pA[75]) : (4294901760 & XX[pA[2]]) == pA[2] ? VA(oX(XX[pA[2]]), XX[pA[0]] = aX(XX[pA[2]] >> pA[71] & pA[84] | pA[78]), XX[pA[0]] += iX(XX[pA[2]], pA[15])) : (4292870144 & XX[pA[2]]) == pA[2] && VA(XX[pA[0]] = aX(XX[pA[2]] >> pA[86] & pA[31] | pA[83]), XX[pA[0]] += iX(XX[pA[2]], pA[71]), XX[pA[0]] += iX(XX[pA[2]], pA[15])), XX[pA[0]] += aX(XX[pA[2]] & pA[72] | pA[73]), XX[pA[0]])
                }

                function cX(...XX) {
                  for (VA(XX[pA[1]] = pA[0], XX[pA[6]] = nX(XX[pA[2]]), XX[pA[17]] = XX[pA[6]].length, XX[pA[8]] = -pA[0], XX[pA[18]] = pA[7], XX[pA[74]] = ""); ++XX[pA[8]] < XX[pA[17]];) VA(XX[pA[18]] = XX[pA[6]][XX[pA[8]]], XX[pA[74]] += LX(XX[pA[18]]));
                  return XX[pA[74]]
                }

                function dX(...XX) {
                  if (XX[pA[1]] = pA[2], fX >= CX) throw Error(pA[76]);
                  if (VA(XX[pA[25]] = RX[fX] & pA[77], fX++), (XX[pA[25]] & pA[75]) == pA[73]) return XX[pA[25]] & pA[72];
                  throw Error(pA[82])
                }

                function hX(...XX) {
                  if (VA(XX[pA[1]] = pA[2], XX[pA[26]] = pA[7], XX[pA[79]] = pA[7], XX[pA[5]] = pA[7], XX[-pA[85]] = pA[7], XX[-pA[80]] = pA[7]), fX > CX) throw Error(pA[76]);
                  if (fX == CX) return pA[12];
                  if (VA(XX[pA[26]] = RX[fX] & pA[77], fX++), (XX[pA[26]] & pA[73]) == pA[2]) return XX[pA[26]];
                  if ((XX[pA[26]] & pA[78]) == pA[75]) {
                    if (VA(XX[pA[79]] = dX(), XX[-pA[80]] = (XX[pA[26]] & pA[81]) << pA[15] | XX[pA[79]]), XX[-pA[80]] >= pA[73]) return XX[-pA[80]];
                    throw Error(pA[82])
                  }
                  if ((XX[pA[26]] & pA[83]) == pA[78]) {
                    if (VA(XX[pA[79]] = dX(), XX[pA[5]] = dX(), XX[-pA[80]] = (XX[pA[26]] & pA[84]) << pA[71] | XX[pA[79]] << pA[15] | XX[pA[5]]), XX[-pA[80]] >= 2048) return oX(XX[-pA[80]]), XX[-pA[80]];
                    throw Error(pA[82])
                  }
                  if ((248 & XX[pA[26]]) == pA[83] && (VA(XX[pA[79]] = dX(), XX[pA[5]] = dX(), XX[-pA[85]] = dX(), XX[-pA[80]] = (XX[pA[26]] & pA[31]) << pA[86] | XX[pA[79]] << pA[71] | XX[pA[5]] << pA[15] | XX[-pA[85]]), XX[-pA[80]] >= pA[66] && XX[-pA[80]] <= 1114111)) return XX[-pA[80]];
                  throw Error("Invalid UTF-8 detected")
                }

                function PX(...XX) {
                  for (VA(XX[pA[1]] = pA[0], RX = nX(XX[pA[2]]), CX = RX.length, fX = pA[2], XX[-pA[88]] = [], XX[-pA[87]] = pA[7]);
                    (XX[-pA[87]] = hX()) !== pA[12];) XX[-pA[88]].push(XX[-pA[87]]);
                  return AX(XX[-pA[88]])
                }
                VA(RX = void 0, CX = void 0, fX = void 0), VA(XX.version = "3.0.0", XX.encode = cX, XX.decode = PX)
              }("undefined" === typeof exports ? this.utf8 = {} : exports)
            }(), JX) {
            function CX(...XX) {
              VA(XX[pA[1]] = pA[2], XX[pA[17]] = function(...XX) {
                for (VA(XX[pA[1]] = pA[0], XX[pA[91]] = XX[pA[2]].length, XX[pA[5]] = [], XX[pA[8]] = pA[2]), XX[-pA[90]] = pA[2]; XX[-pA[90]] < XX[pA[91]]; XX[-pA[90]]++) XX[pA[5]].push(XX[-pA[90]] !== pA[2] && XX[pA[2]][XX[-pA[90]]] > XX[pA[2]][XX[-pA[90]] - pA[0]] ? XX[pA[5]][XX[-pA[90]] - pA[0]] + pA[0] : pA[0]);
                for (XX[pA[59]] = XX[pA[91]] - pA[0]; XX[pA[59]] >= pA[2]; XX[pA[59]]--) XX[pA[59]] !== XX[pA[91]] - pA[0] && XX[pA[2]][XX[pA[59]]] > XX[pA[2]][XX[pA[59]] + pA[0]] && (XX[pA[5]][XX[pA[59]]] = Math.max(XX[pA[5]][XX[pA[59]]], XX[pA[5]][XX[pA[59]] + pA[0]] + pA[0])), XX[pA[8]] += XX[pA[5]][XX[pA[59]]];
                return XX[pA[8]]
              }, console.log(XX[pA[17]]))
            }
            return "dPsKFz" + pA[89] in BA && CX(), pA[24]
          }
          return VA(RX[pA[6]] = pA[12], qX = !SX((() => {
            RX[pA[6]] = aX[XX] !== kX
          }))), RX[pA[6]]
        },
        YX = QX(((...RX) => {
          RX[pA[1]] = pA[2];
          const CX = (pA[2], Ua.O)(aX, XX);
          return (CX === pA[3] || CX === void pA[2] ? void pA[2] : CX.configurable) !== pA[12] || typeof CX[pA[116]] !== pA[54] + pA[55] || ZX !== KX
        })),
        DX = {},
        IX = () => {
          try {
            return navigator[pA[109] + "tSub"]
          } catch {
            return DX
          }
        },
        wX = IX(),
        HX = CX,
        sX = HX === pA[3] ? ((...XX) => {
          XX[pA[1]] = pA[2];
          VA(XX[pA[6]] = pA[12], XX[pA[0]] = 60 - pA[0]);
          const RX = TextDecoder[pA[92] + pA[93]][pA[94]],
            CX = function() {
              XX[pA[0]]++, 60 === XX[pA[0]] && (TA((() => PX(pA[12]))) && (XX[pA[6]] = pA[24]), XX[pA[0]] = pA[2]);
              for (var CX = arguments[pA[1]], fX = new Array(CX), aX = pA[2]; aX < CX; aX++) fX[aX] = arguments[aX];
              return (pA[2], Ua[pA[39]])(RX, this, fX)
            };
          return SX((() => {
            TextDecoder[pA[92] + pA[93]][pA[94]] = CX
          })), () => XX[pA[6]] ? pA[5] : jA((() => TextDecoder[pA[92] + pA[93]][pA[94]] !== CX ? pA[15] : pA[2]))
        })() : () => jA((() => HX[pA[107] + pA[108]]())),
        OX = (pA[2], RC.h)(),
        gX = (pA[2], Ua[pA[37]])(pA[3]),
        EX = (pA[2], Ua[pA[37]])(pA[3]);
      let tX = pA[2],
        rX = pA[2],
        XR = pA[2];
      const RR = (pA[2], Ua[pA[37]])(pA[3]),
        CR = (pA[2], Ua[pA[37]])(pA[3]);
      let fR = pA[3],
        aR = (pA[2], Ua[pA[37]])(pA[3]);
      const nR = (...XX) => {
          VA(XX[pA[1]] = pA[5], gX[tX] = XX[pA[2]], EX[tX] = XX[pA[0]], tX++)
        },
        AR = (...XX) => (VA(XX[pA[1]] = pA[0], XX[pA[95]] = pA[7]), (XX[pA[95]] = (EX[XX[pA[2]]] ? CR : RR)[gX[XX[pA[2]]]]) !== pA[3] && XX[pA[95]] !== void pA[2] ? XX[pA[95]] : -pA[0]),
        oR = (pA[2], Ua[pA[9]])("d2lvNjQz"),
        iR = (pA[2], Ua[pA[9]])("amtsa2plZndu"),
        LR = [
          [(pA[2], Ua[pA[9]])("aW9qZndlODNq"), "2"],
          [(pA[2], Ua[pA[9]])("a3Bq"), "4"],
          [(pA[2], Ua[pA[9]])("dXJocmZm"), "5"]
        ],
        cR = [
          [(pA[2], Ua[pA[9]])(pA[97] + pA[96]), pA[37]],
          [(pA[2], Ua[pA[9]])(pA[97] + "w="), pA[119]]
        ],
        dR = (pA[2], Ua[pA[9]])("eTR5bnM="),
        hR = (pA[2], Ua[pA[9]])("aHRleWpldA=="),
        PR = (pA[2], Ua[pA[9]])("c2RmbGpneGxmY2pr"),
        GR = [
          [(pA[2], Ua[pA[9]])("a3NhZmR1"), pA[9]],
          [(pA[2], Ua[pA[9]])("ZGZnYWFzZGFz"), pA[102]],
          [PR, pA[98]],
          [(pA[2], Ua[pA[9]])("bGFzZWRraGFz"), "u"],
          [(pA[2], Ua[pA[9]])("cW16ZjhrM24="), pA[6]]
        ],
        NR = [
          [dR, pA[118]],
          [hR, pA[99]],
          [(pA[2], Ua[pA[9]])("bmI3ZnEy"), pA[17]]
        ],
        eR = (pA[2], Ua[pA[9]])("bGtxM20="),
        bR = (pA[2], Ua[pA[9]])("bWtxN3" + pA[96]),
        QR = ["mk:tw", "mk:jf"],
        TR = ((...XX) => {
          XX[pA[1]] = pA[2];
          try {
            return XX[-pA[18]] = pA[7], (XX[-pA[18]] = aX[(pA[2], Ua[pA[9]])("V2ViU29ja2V0")]) === pA[3] || XX[-pA[18]] === void pA[2] ? void pA[2] : XX[-pA[18]][pA[92] + pA[93]]
          } catch {
            return pA[7]
          }
        })(),
        uR = ["send", "close", "addEventListener", "removeEventListener", pA[104] + pA[103] + pA[98]],
        jR = ["onmessage", "onopen", "onclos" + pA[59], "onerro" + pA[9]];
      let SR = pA[12];
      const zR = (...XX) => {
          XX[pA[1]] = pA[2];
          const CX = RX();
          CX === pA[3] || SR || (SR = QX((() => {
            if (TR !== pA[7] && (pA[2], Ua.P)(CX) !== TR) return pA[24];
            for (let XX = pA[2]; XX < uR[pA[1]]; XX++)
              if ((pA[2], Ua[pA[39]])(Ua[pA[100]], CX, [uR[XX]])) return pA[24];
            for (let XX = pA[2]; XX < jR[pA[1]]; XX++)
              if (CX[jR[XX]] !== pA[3] && CX[jR[XX]] !== pA[7]) return pA[24];
            return pA[12]
          })))
        },
        WR = (pA[2], Ua[pA[9]])("RXZlbnQ=");
      let ZR = JC[pA[101]][pA[121]],
        JR = pA[2];
      const pR = () => JR++ === pA[16] ? (JR = pA[2], PX(pA[12]) ? JC[pA[59]].CheckFuncHit : pA[2]) : pA[2],
        BR = (pA[2], Ua[pA[37]])(pA[3]),
        VR = fX[pA[1]];
      for (let iX = pA[2]; iX < VR; iX++) {
        const XX = (pA[2], Ua[pA[39]])(Ua.db, fX, [iX]);
        BR[iX] = XX >= 99 && XX <= pA[63] ? XX : pA[2]
      }
      const MR = (...XX) => {
          return XX[pA[1]] = pA[5], typeof XX[pA[2]] === pA[54] + pA[55] && (pA[2], Ua[pA[39]])(Ua.W, XX[pA[0]], [(RX = XX[pA[2]], (0, Ua.m)(Ua.B, RX, []))]) !== pA[3];
          var RX
        },
        UR = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        FR = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        xR = [
          [WA["Dispat" + pA[103] + pA[98]], () => !MR(EventTarget[pA[92] + pA[93]][pA[104] + pA[103] + pA[98]], UR)],
          [WA.PerformanceNow, () => !MR(performance[pA[105]], FR)],
          [WA.DateNow, () => !MR(Date[pA[105]], FR)]
        ],
        yR = (pA[2], Ua[pA[37]])(pA[3]);
      let kR = pA[2];
      const mR = {
        stackCheck: (...XX) => {
          VA(XX[pA[1]] = pA[2], XX[pA[106]] = pA[3]);
          const RX = TA((() => (XX[pA[106]] = hX(pA[24]), XX[pA[106]] !== pA[3])));
          var CX, fX;
          return XX[pA[106]] !== pA[3] && GX === pA[3] && (CX = XX[pA[106]][pA[20]], fX = XX[pA[106]][pA[21]], GX = (0, rn.v)(PA(CX, fX))), RX
        },
        [pA[107] + pA[108]]: (...XX) => {
          XX[pA[1]] = pA[2];
          const RX = sX();
          if (RX === pA[5]) return pA[5];
          if (WX[oR]) return pA[8];
          const CX = jA((() => aX[iR] ? pA[18] : pA[2]));
          return CX !== pA[2] ? CX === pA[18] ? pA[18] : pA[2] : RX === uA ? pA[2] : RX === pA[15] ? pA[15] : (uX(), fX = Function[pA[92] + pA[93]], nX = pA[114], AX = (...XX) => (XX[pA[1]] = pA[0], XX[pA[2]].writable !== pA[24]), TA((() => {
            const XX = Object.getOwnPropertyDescriptor(fX, nX);
            return void 0 !== XX && AX(XX)
          })) ? pA[31] : pA[2]);
          var fX, nX, AX
        },
        indexPassReplaced: lX,
        [pA[109] + "tSubChanged"]: (...XX) => {
          if (XX[pA[1]] = pA[2], wX === DX || qX) return pA[12];
          const RX = IX();
          return RX !== DX && RX !== wX
        },
        ii: (...XX) => {
          VA(XX[pA[1]] = pA[2], XX[pA[6]] = VR);
          for (let RX = pA[2]; RX < xR[pA[1]] + kR; RX++) {
            const CX = RX < xR[pA[1]] ? xR[RX] : yR[RX - xR[pA[1]]];
            CX[pA[2]] < XX[pA[6]] && QX(CX[pA[0]]) && (XX[pA[6]] = CX[pA[2]])
          }
          return XX[pA[6]] < VR ? BR[XX[pA[6]]] : pA[2]
        },
        Mc: () => OX ? RC[pA[34]] : pA[58],
        [pA[110] + pA[111] + "Subs"]: (...XX) => {
          XX[pA[1]] = pA[2];
          const RX = iX.j.aT[pA[110] + pA[111]];
          return typeof RX === pA[112] && RX > pA[2] ? RX > pA[113] ? pA[113] : RX : pA[2]
        },
        ["getCom" + pA[125]]: (...XX) => {
          VA(XX[pA[1]] = pA[2], XX[pA[17]] = pA[7], tX = pA[2]);
          for (let CX = pA[2]; CX < VX; CX++) nR(BX[CX], pA[24]);
          for (let CX = pA[2]; CX < LR[pA[1]]; CX++) WX[LR[CX][pA[2]]] && nR(LR[CX][pA[0]], pA[24]);
          const RX = jA((() => QA(atob[pA[114]](), cX) ? pA[2] : pA[0]));
          RX === pA[0] && nR(pA[115], pA[24]), uX();
          const fX = RX === uA ? uA : jA((() => {
            const XX = Object.getOwnPropertyDescriptor(window, "atob");
            return XX === pA[7] ? uA : XX[pA[116]] !== pA[7] ? pA[0] : pA[2]
          }));
          fX === pA[0] && nR(pA[120], pA[24]);
          const aX = fX === uA;
          for (let CX = pA[2]; CX < cR[pA[1]] && !aX; CX++) WX[cR[CX][pA[2]]] && nR(cR[CX][pA[0]], pA[24]);
          const nX = tX > VX;
          XX[-pA[117]] = pA[3], VX === pA[2] && (UX > pA[2] ? XX[-pA[117]] = MX[pA[2]] : yX ? XX[-pA[117]] = "fp" : nX || (XX[-pA[117]] = WX[dR] ? pA[118] : WX[hR] ? pA[99] : pA[3]));
          for (let CX = pA[2]; CX < GR[pA[1]] && !aX; CX++) WX[GR[CX][pA[2]]] && nR(GR[CX][pA[0]], pA[24]);
          const AX = tX,
            oX = (pA[2], fA[pA[25]])(),
            iX = oX !== pA[3] && (pA[2], KR[pA[119]])(oX);
          iX && !aX && nR(oX, pA[12]), YX && nR("ix", pA[12]), pX && nR("il", pA[12]);
          for (let CX = pA[2]; CX < UX; CX++) nR(MX[CX], pA[24]);
          for (let CX = pA[2]; CX < NR[pA[1]]; CX++) WX[NR[CX][pA[2]]] && nR(NR[CX][pA[0]], pA[24]);
          WX[eR] && nR("mk:lk", pA[24]);
          const LX = ((...XX) => {
            XX[pA[1]] = pA[0];
            for (let RX = pA[2]; RX < QR[pA[1]]; RX++)
              if (XX[pA[2]] === QR[RX]) return QR[RX];
            return pA[3]
          })(WX[bR]);
          if (LX !== pA[3] && nR(LX, pA[24]), CX !== pA[3] && jX(CX.emitReplaced) === pA[24] && nR("mk:em", pA[24]), SR && nR("3s", pA[12]), Ua.Y && nR("3b", pA[12]), uX(), TX && nR("3d", pA[12]), aX && nR("3g", pA[12]), oX === pA[3] || iX || nR(oX, pA[12]), GX !== pA[3] && nR(GX, pA[12]), bX === pA[3] && CX !== pA[3]) {
            const XX = jX(CX[pA[107] + "mMeshHitStac" + pA[34]]);
            typeof XX === pA[22] && (bX = function(XX, RX, CX) {
              let fX = 0;
              for (; fX < CX && -1 === AA(XX, RX[fX]);) fX++;
              return (0, rn.k)(PA(XX, fX < CX ? RX[fX] : null))
            }(XX, dX, dX[pA[1]] - pA[0]))
          }
          var hX;
          if (bX !== pA[3] && nR(bX, pA[12]), NX === pA[3] && RC[pA[115]] !== pA[3] && VA((hX = RC[pA[115]], NX = (0, rn.g)(eA(hX).reader)), eX = bA(RC[pA[115]], jX((() => RC[pA[59]] === pA[3] ? pA[3] : (pA[2], Ua.fb)(RC[pA[59]]))))), NX !== pA[3] && nR(NX, pA[12]), eX !== pA[3] && nR(eX, pA[12]), tX === pA[2]) return pA[3];
          if (XX[-pA[117]] === pA[3] && EX[pA[2]] && !(pA[2], rn[pA[52]])(gX[pA[2]]))
            for (let CX = pA[0]; CX < AX; CX++)
              if (EX[CX] && (pA[2], rn[pA[52]])(gX[CX])) {
                const XX = gX[CX];
                for (let RX = CX; RX > pA[2]; RX--) VA(gX[RX] = gX[RX - pA[0]], EX[RX] = EX[RX - pA[0]]);
                VA(gX[pA[2]] = XX, EX[pA[2]] = pA[24]);
                break
              } if (VA(XX[pA[5]] = pA[2], XX[pA[59]] = XX[-pA[117]] === pA[3] ? pA[2] : AX), XX[pA[59]] > pA[2] && oX !== pA[3] && iX && !aX) {
            for (let RX = XX[pA[59]]; RX > pA[2]; RX--) VA(gX[RX] = gX[RX - pA[0]], EX[RX] = EX[RX - pA[0]]);
            VA(gX[pA[2]] = oX, EX[pA[2]] = pA[12], XX[pA[5]] = pA[0], XX[pA[59]]++)
          }
          if (XX[pA[120]] = pA[2], rX++ % pA[5] === pA[0])
            for (let CX = pA[0]; CX < tX; CX++) AR(CX) < AR(XX[pA[120]]) && (XX[pA[120]] = CX);
          const PX = gX[XX[pA[120]]];
          (EX[XX[pA[120]]] ? CR : RR)[PX] = XR++;
          const QX = XX[pA[120]] >= XX[pA[5]] && XX[pA[120]] < XX[pA[59]];
          if (!EX[XX[pA[120]]] || PX === XX[-pA[117]] || XX[pA[120]] === pA[2] && !QX) return PX === pA[98] ? (pA[2], rn[pA[62]])(WX[PR], rn[pA[25]]) : PX;
          const SX = (XX[pA[17]] = XX[-pA[117]]) !== pA[3] && XX[pA[17]] !== void pA[2] ? XX[pA[17]] : gX[pA[2]];
          return SX !== fR && VA(fR = SX, aR = (pA[2], Ua[pA[37]])(pA[3])), aR[PX] ??= (pA[2], rn[pA[98]])(PX, SX)
        }
      };
      let vR = JC[pA[101]][pA[121]];
      const qR = () => ZR !== JC[pA[101]][pA[121]] ? ZR : vR;
      let lR = pA[2],
        YR = pA[5],
        DR = pA[2],
        IR = pA[2];
      return {
        checks: mR,
        checkEvent: (...XX) => {
          XX[pA[1]] = pA[0];
          try {
            const RX = aX[WR];
            if (typeof RX === pA[54] + pA[55] && !(XX[pA[2]] instanceof RX) && !(pA[2], Ua.G)(XX[pA[2]])) return ZR = JC[pA[101]].NotEvent, pA[2];
            if (XX[pA[2]].isTrusted === pA[12]) return pA[2];
            let CX = pA[2];
            for (const fX in XX[pA[2]]) CX++;
            return CX < pA[68] ? (ZR = JC[pA[101]]["FewPropertie" + pA[102]], pA[2]) : pR()
          } catch {}
          return pA[2]
        },
        checkPadCall: () => {
          try {
            return pR()
          } catch {
            return pA[2]
          }
        },
        usedProp: qR,
        watchHeld: (...XX) => {
          VA(XX[pA[1]] = pA[5], XX[pA[6]] = pA[7]);
          const RX = SX((() => {
            XX[pA[6]] = XX[pA[0]]()
          }));
          yR[kR++] = [XX[pA[2]], () => !RX || XX[pA[0]]() !== XX[pA[6]]]
        },
        Id: (...XX) => {
          XX[pA[1]] = pA[2];
          const RX = lX();
          return ((...XX) => {
            if (VA(XX[pA[1]] = pA[0], XX[pA[0]] = pA[7], XX[pA[5]] = pA[7]), CX !== pA[3]) {
              const RX = jX(CX.Eo),
                fX = "v3" === RX ? pA[8] : "v5" === RX ? pA[16] : "v6" === RX ? pA[15] : pA[5];
              fX !== pA[5] && (YR = fX);
              const aX = jX(CX["inbuil" + pA[123] + pA[124]]);
              typeof aX === pA[112] && aX >= pA[2] && aX <= pA[87] && (aX | pA[2]) === aX && (DR = aX), VA(XX[pA[0]] = jX(CX.reflectApplyHit), XX[pA[5]] = jX(CX.definerHit))
            }
            const RX = XX[pA[2]] ? pA[84] : "11" === XX[pA[5]] ? pA[87] : "13" === XX[pA[5]] ? 13 : XX[pA[0]] !== pA[7] && XX[pA[0]] !== pA[3] ? pA[5] : "10" === XX[pA[5]] ? pA[68] : "12" === XX[pA[5]] ? pA[71] : pA[2];
            RX !== pA[2] && (IR = RX)
          })(RX), lR++ % 10 === pA[2] && (zR(), TA((() => !QA(aX[nX][pA[114]][pA[114]](), cX))) && (vR = vR === JC[pA[101]][pA[122]] ? JC[pA[101]][pA[122]] : JC[pA[101]].Fr), TA((() => !QA(aX[nX][pA[114]](), cX))) && (vR = JC[pA[101]][pA[122]])), {
            flags: RX ? JC[pA[59]].Butto : pA[2],
            values: [
              [JC[pA[30]].PhysicsVersion, YR],
              [JC[pA[30]]["Inbuil" + pA[123] + pA[124]], DR],
              [JC[pA[30]]["AltCom" + pA[125]], IR],
              [JC[pA[30]]["ProbeUsedPro" + pA[37]], qR()]
            ]
          }
        }
      }
    };
    const MA = "[bloxd-wasm-client]",
      UA = "bloxdWasmDownloadFailed",
      FA = lC.g,
      xA = "boot",
      yA = "playSources",
      kA = "wasmBuild",
      mA = "bloxd-wasm-joined",
      vA = "bloxd-wasm-first-view",
      KA = "bloxd-wasm-playable-legacy",
      qA = 1048576,
      lA = 8 * qA,
      YA = 1006,
      DA = 1e3,
      IA = "You lost connection to the server.",
      wA = "general:lostConnection",
      HA = 1048576,
      sA = 5e3,
      OA = 100,
      gA = [2e3, 1e4, 3e4],
      EA = 3e4;
    let tA = null,
      rA = null,
      Xo = !1,
      Ro = !1,
      Co = !1,
      fo = null,
      ao = null,
      no = null,
      Ao = null,
      oo = null,
      io = null,
      Lo = null;
    const co = new class {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = XX, this.soundOn = RX, this.now = CX, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(XX) {
        var RX;
        this.stopped || (null === (RX = this.player) || void 0 === RX || RX.preload(XX))
      }
      endSession() {
        var XX;
        null === (XX = this.player) || void 0 === XX || XX.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var XX;
        null === (XX = this.player) || void 0 === XX || XX.freeSoundsAfterGame()
      }
      load(XX) {
        if (null !== this.player || this.stopped) return;
        this.player = XX, XX.setMaster(this.master, this.soundOn);
        const RX = this.now(),
          CX = this.local;
        this.local = [];
        for (const aX of CX)
          if (!(aX.stopped || !aX.loop && RX - aX.at >= 300)) try {
            this.start(aX, XX, RX)
          } catch (fX) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", fX)
          }
      }
      start(XX, RX, CX) {
        const {
          name: fX,
          pos: aX,
          ear: nX,
          maxHearDist: AX,
          refDistance: oX,
          loop: iX,
          fade: LX
        } = XX, cX = RX.playGame(fX, SC(XX, CX), aX, nX, AX, oX, iX);
        if (XX.sound = cX, 1 !== XX.rate && cX.rate(XX.rate), null !== XX.panner && cX.setPannerAttr(XX.panner), null !== XX.moved && cX.setPosition(XX.moved), null !== LX && CX - LX.at < LX.ms) {
          const RX = jC(this.master);
          RX > 0 ? cX.fade(0, XX.volume * RX, LX.at + LX.ms - CX) : cX.setRelativeVolume(XX.volume)
        }
      }
      onAudioEvent(XX, RX, CX, fX) {
        var aX, nX;
        return null === (aX = null === (nX = this.player) || void 0 === nX ? void 0 : nX.onAudioEvent(XX, RX, CX, fX)) || void 0 === aX || aX
      }
      applyListener(XX) {
        var RX;
        null === (RX = this.player) || void 0 === RX || RX.applyListener(XX)
      }
      playGame(XX, RX, CX, fX, aX, nX, AX) {
        if (this.stopped) return uC.b;
        if (this.player) return this.player.playGame(XX, RX, CX, fX, aX, nX, AX);
        const oX = this.now();
        this.local = this.local.filter((XX => !XX.stopped && (XX.loop || oX - XX.at < 300)));
        const iX = {
          name: XX,
          volume: jC(RX),
          fade: null,
          pos: CX && [CX[0], CX[1], CX[2]],
          ear: fX && [fX[0], fX[1], fX[2]],
          maxHearDist: aX,
          refDistance: nX,
          loop: AX,
          rate: 1,
          panner: null,
          moved: null,
          at: oX,
          stopped: !1,
          sound: null
        };
        this.local.push(iX);
        const LX = {
          stop: () => {
            var XX;
            return iX.stopped = !0, null === (XX = iX.sound) || void 0 === XX || XX.stop(), LX
          },
          fade: (XX, RX, CX) => {
            if (iX.sound) return iX.sound.fade(XX, RX, CX), LX;
            const fX = jC(this.master),
              aX = jC(fX > 0 ? RX / fX : RX > 0 ? iX.volume : 0),
              nX = this.now(),
              AX = SC(iX, nX);
            return iX.volume = aX, iX.fade = CX > 0 && AX !== aX ? {
              from: AX,
              at: nX,
              ms: CX
            } : null, LX
          },
          rate: XX => (iX.sound ? iX.sound.rate(XX) : iX.rate = XX, LX),
          getVolume: () => iX.sound ? iX.sound.getVolume() : iX.volume * jC(this.master),
          getRelativeVolume: () => iX.sound ? iX.sound.getRelativeVolume() : iX.volume,
          setRelativeVolume: XX => (iX.sound ? iX.sound.setRelativeVolume(XX) : (iX.volume = jC(XX), iX.fade = null), LX),
          setPannerAttr: XX => (iX.sound ? iX.sound.setPannerAttr(XX) : iX.panner = {
            ...XX
          }, LX),
          setPosition: XX => (iX.sound ? iX.sound.setPosition(XX) : iX.moved = [XX[0], XX[1], XX[2]], LX)
        };
        return LX
      }
      setMaster(XX, RX) {
        var CX;
        this.master = XX, this.soundOn = RX, null === (CX = this.player) || void 0 === CX || CX.setMaster(XX, RX)
      }
      stop() {
        var XX;
        this.stopped = !0, null === (XX = this.player) || void 0 === XX || XX.stopAll();
        for (const RX of this.local) RX.stopped = !0;
        this.local = []
      }
    }((0, CC.e)(), !0);
    let ho = {
        wasm: "unknown",
        client: String(MR.c)
      },
      Po = null,
      Go = !1,
      No = () => {};
    const eo = new Promise((XX => {
      No = RX => {
        Go = !0, XX(RX)
      }
    }));
    let bo = () => {};
    const Qo = new Promise((XX => {
      bo = XX
    }));
    let To, uo = null,
      jo = null,
      So = null,
      zo = null,
      Wo = null,
      Zo = null,
      Jo = null,
      po = null,
      Bo = null,
      Vo = null,
      Mo = null,
      Uo = null,
      Fo = null,
      xo = null,
      yo = null,
      ko = null,
      mo = null,
      vo = null,
      Ko = null,
      qo = !1,
      Yo = null;
    const Do = new Set,
      Io = new Set;

    function wo(XX) {
      if (!Do.has(XX)) {
        Do.add(XX);
        for (const CX of Io) try {
          CX(XX)
        } catch (RX) {
          console.error(`${MA} a startup listener threw`, RX)
        }
      }
    }

    function Ho(XX) {
      qo = !0, XX.isStopped || wo("texturesIn")
    }
    let so = 1,
      Oo = -1 / 0,
      go = -1 / 0,
      Eo = -1 / 0,
      to = !1,
      ro = null,
      Xi = !1,
      Ri = !1,
      Ci = 0,
      fi = null,
      ai = !1;
    const ni = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let Ai = 0,
      oi = 0,
      ii = null,
      Li = null,
      ci = null,
      di = null;
    const Pi = new WeakMap;
    let Gi = null,
      Ni = null,
      ei = !1,
      bi = null,
      Qi = null,
      Ti = null,
      ui = null,
      ji = null,
      Si = null,
      zi = 0;
    const Wi = new Set;
    let Zi = 0,
      Ji = 0,
      Bi = 0,
      Vi = null,
      Mi = null,
      Ui = null,
      Fi = null,
      xi = -1 / 0,
      yi = null;
    const ki = new Set;
    let mi = !1,
      vi = null;
    const Ki = new Map,
      qi = new Set;
    let li = !1;
    const Yi = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Di = null,
      Ii = () => [0, 0],
      wi = () => {},
      Hi = () => {},
      si = null,
      Oi = null;
    const gi = new class {
      constructor(XX) {
        this.reached = XX, this.next = 1
      }
      observe(XX) {
        if (!(XX < this.next)) {
          for (; this.next <= XX;) this.next *= 2;
          this.reached(XX)
        }
      }
    }((XX => {
      console.warn(`${MA} chunk cancels from the server this session: ${XX}`)
    }));
    let Ei = 1,
      ti = null,
      ri = null,
      XL = null,
      RL = null,
      CL = null,
      fL = !1,
      aL = !1,
      nL = 0,
      AL = null,
      oL = !1,
      iL = null,
      LL = null;
    const cL = new Jf.e(new wC.c);
    let dL = "",
      hL = null,
      PL = null,
      GL = !1;
    const NL = new class {
      constructor(XX) {
        this.ed = XX, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.ii = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(XX, RX, CX) {
        (0, iC.e)(XX) && (this.lossPending = !1);
        const fX = CX - this.lastFrameMs;
        this.lastFrameMs = CX, this.lossPending && RX && (0, iC.j)(XX) ? (null === this.undrawnSinceMs || fX > 1e3) && (this.undrawnSinceMs = CX) : this.undrawnSinceMs = null, this.show(this.ii || null !== this.undrawnSinceMs && CX - this.undrawnSinceMs >= 2e3)
      }
      hold(XX) {
        this.ii = XX, this.show(XX || this.shown)
      }
      stop() {
        this.ii = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(XX) {
        XX !== this.shown && (this.shown = XX, this.ed(XX))
      }
    }((XX => {
      iX.j.ed(GX.j, XX)
    }));
    let eL = !1;
    const bL = new class {
        constructor(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PC.g;
          this.ed = XX, this.hidden = RX, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(XX) {
          this.end(), this.countdown = new PC.e(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !XX()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var XX;
          null === (XX = this.countdown) || void 0 === XX || XX.stop(), this.countdown = null, this.show(null)
        }
        show(XX) {
          XX !== this.stuck && (this.stuck = XX, this.ed(XX))
        }
      }((XX => {
        iX.j.ed(GX.d, XX)
      })),
      QL = new class {
        constructor(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Wd = XX, this.now = RX, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(XX, RX) {
          this.watched.has(XX) || (this.watched.add(XX), XX.addEventListener("webglcontextlost", (() => {
            RX() && this.contextLost()
          })), XX.addEventListener("webglcontextrestored", (() => {
            RX() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(XX, RX) {
          (0, iC.j)(XX) && RX && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(XX) {
          const RX = this.lastRestore;
          return null !== RX && XX - RX.atMs < 3e4 ? RX : null
        }
        contextRestored() {
          const XX = this.take();
          if (null === XX) this.lastRestore = null;
          else {
            var RX, CX;
            const fX = this.unheldRestore(XX.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (RX = null === fX || void 0 === fX ? void 0 : fX.firstLostAtMs) && void 0 !== RX ? RX : XX.lostAtMs,
              asked: null !== (CX = null === fX || void 0 === fX ? void 0 : fX.asked) && void 0 !== CX && CX || XX.asked
            };
            const aX = XX.asked ? "restore_context" : "natural";
            this.Wd(`webgl_restored_${aX}_${XX.delay}`, `WebGL2 context restored (${aX}, wasm)`)
          }
        }
        gaveUp() {
          const XX = this.take();
          if (null !== XX) {
            var RX;
            const CX = this.unheldRestore(XX.lostAtMs),
              fX = null === CX ? XX.delay : (0, LC.h)(this.now() - CX.firstLostAtMs),
              aX = XX.asked || null !== (RX = null === CX || void 0 === CX ? void 0 : CX.asked) && void 0 !== RX && RX ? "restore_tried" : "restore_untried";
            this.Wd(`webgl_rejoin_${aX}_${fX}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const XX = this.lostAtMs;
          return null === XX ? null : (this.lostAtMs = null, {
            lostAtMs: XX,
            delay: (0, LC.h)(this.now() - XX),
            asked: this.asked
          })
        }
      }(hf.reportRenderRecovery),
      TL = new class {
        constructor(XX) {
          var RX, CX, fX, aX;
          this.deps = XX, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (RX = XX.storage) && void 0 !== RX ? RX : dC.m, this.now = null !== (CX = XX.now) && void 0 !== CX ? CX : performance.now.bind(performance), this.wallNow = null !== (fX = XX.wallNow) && void 0 !== fX ? fX : Date.now, this.setTimer = null !== (aX = XX.setTimer) && void 0 !== aX ? aX : (XX, RX) => {
            setTimeout(XX, RX)
          }
        }
        watch(XX, RX) {
          this.watched.has(XX) || (this.watched.add(XX), XX.addEventListener("webglcontextlost", (() => {
            RX() && this.lost()
          })), XX.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const XX = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = XX, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = XX, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const XX = this.now(),
            RX = ++this.generation;
          this.setTimer((() => {
            RX === this.generation && this.end("restored", XX)
          }), 3e4)
        }
        reload(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (RX ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void XX();
          this.heldReload = XX, this.deps.hold(!0);
          const CX = ++this.generation,
            fX = () => this.lastLostAtMs + aC.b + 5e3,
            aX = () => {
              this.setTimer(nX, Math.max(0, Math.min(5e3, fX() - this.now())))
            },
            nX = () => {
              CX === this.generation && (this.deps.probe() ? this.release("cleared_reload", XX) : this.now() >= fX() ? this.release("gave_up", XX) : aX())
            };
          aX()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const RX = (0, cC.f)(this.storage);
          null !== RX && this.writeMarker(XX ? {
            lostAt: RX.lostAt
          } : {
            ...RX,
            leftAt: this.wallNow()
          })
        }
        release(XX, RX) {
          this.end(XX), RX()
        }
        end(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const CX = this.firstLostAtMs;
          if (this.clear(), null !== CX) {
            const {
              code: fX,
              message: aX
            } = (0, cC.j)(XX, RX - CX);
            this.deps.Wd(fX, aX)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(cC.e)
        }
        writeMarker(XX) {
          this.storage.setItem(cC.e, XX)
        }
      }({
        Wd: hf.reportRenderRecovery,
        probe: () => hC("rust_webgl1" === (0, Nn.H)()),
        hold: XX => {
          NL.hold(XX)
        }
      });
    let uL = !1,
      jL = !0,
      SL = null,
      zL = !1,
      WL = !1;

    function ZL() {
      if (null === ti) return null;
      const {
        canvas: XX,
        backend: RX
      } = ti;
      return {
        canvas: XX,
        renderer: TC.c[RX]
      }
    }

    function JL() {
      return no ??= Promise.all([CX.e(177), CX.e(91), CX.e(225), CX.e(158), CX.e(246), CX.e(245), CX.e(244), CX.e(223), CX.e(50), CX.e(161), CX.e(243), CX.e(72)]).then((() => CX(45493))).then((XX => (ao = XX, Object.assign(globalThis, {
        bloxdPreviewPage: XX.pagePreviews()
      }), XX)), (XX => {
        throw no = null, XX
      })), no
    }

    function pL() {
      return fo ??= CX.e(70).then((() => CX(55040))).catch((XX => {
        throw fo = null, new IX.c(XX)
      })), fo
    }
    class BL {
      constructor() {
        this.host = null
      }
      open(XX) {
        return null !== this.host ? XX(this.host) : JL().then((RX => (this.host ??= new RX.WasmPreviewHost(RX.pagePreviews()), XX(this.host))))
      }
      openMob(XX) {
        return this.open((RX => RX.openMob(XX)))
      }
      openPet(XX) {
        return this.open((RX => RX.openPet(XX)))
      }
      openMobLineup(XX) {
        return this.open((RX => RX.openMobLineup(XX)))
      }
      openCharacter(XX, RX) {
        return this.open((CX => CX.openCharacter(XX, RX)))
      }
    }

    function VL() {
      Co || (Co = !0, Ln.f.setHost(new BL), (0, ef.l)(), fn.f.setFollower(lc), Object.assign(globalThis, {
        bloxdPreviews: Ln.f
      }))
    }

    function ML() {
      JL().then((XX => {
        XX.pagePreviews().prefetch()
      }), (() => {}))
    }

    function UL() {
      let XX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Ro) return;
      Ro = !0, uL = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), jL = !uL, console.info(`${MA} starting`), Xo || (Xo = !0, (0, GX.W)(new eC(Rc, Lc, ZL)), (0, hX.k)(new bC), (0, GX.T)(new QC((() => performance.now() - Oo))), (0, GX.I)()), uL && iX.j.subscribe("appManagerUpdated|gameState", Xc), VL(), (0, hf.setCrashScreen)(Jd), (0, wa.k)(), (0, RC.h)();
      let RX = null;
      try {
        RX = JA("wdzj2ieev0e", (() => {
          var XX, RX;
          return null !== (XX = null === (RX = uo) || void 0 === RX ? void 0 : RX.ws) && void 0 !== XX ? XX : null
        }), XX, "jckntermls")
      } catch (aX) {
        console.error(`${MA} probes`, aX)
      }
      const fX = function() {
        const XX = (0, Sa.h)(),
          RX = (0, Sa.f)();
        let CX = !1;
        return fX => {
          XX && !CX && (CX = !0, (0, hf.reportStaleBuildReload)(XX, RX, fX))
        }
      }();
      Dc(), uL || function() {
        const XX = function(XX) {
          var RX;
          const CX = new URLSearchParams(XX),
            fX = CX.get("game");
          return fX ? {
            game: fX,
            lobby: null !== (RX = CX.get("lobby")) && void 0 !== RX ? RX : null
          } : null
        }(window.location.search);
        if (XX) return (0, UR.j)(XX.game) && Dc().request(), void yL(XX.game, XX.lobby);
        const RX = new URLSearchParams(window.location.search).get("ws");
        if (!RX) return;
        eo.then((XX => {
          XX && async function(XX, RX) {
            try {
              await (0, IX.l)(XX), bi = Gc(new WebSocket(RX)), null !== bi && an.e.setGame(null), FL()
            } catch (aX) {
              console.error(`${MA} ?ws=${RX} did not attach`, aX)
            }
          }(XX, RX)
        }))
      }(), async function(XX) {
        var RX, fX, nX, AX, oX, LX;
        if ("undefined" === typeof WebAssembly) return Vc("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const cX = (0, Nn.db)();
        let hX = await (0, Nn.T)();
        if (Uc(hX) && function() {
            const XX = Date.now();
            return !(0, DR.p)((0, DR.q)(), xc, XX, DR.e) && (0, DR.o)(xc, XX, DR.e)
          }()) {
          const XX = yc(hX, cX),
            RX = await async function(XX) {
              let {
                decline: RX,
                detail: CX,
                details: fX
              } = XX;
              console.warn(`${MA} ${CX}: waiting for a WebGL context`);
              const aX = performance.now(),
                nX = await Tn({
                  sleep: (XX, RX) => (0, tR.e)(XX, RX).catch((() => {})),
                  repick: async () => {
                    const XX = await (0, Nn.hb)();
                    return Uc(XX) ? null : {
                      UP: XX
                    }
                  },
                  showScreen: XX => {
                    const CX = (0, WR.m)("blockedAfterLoss" === RX ? "graphicsLost" : "noContext");
                    return BR({
                      ...CX,
                      cancel: uL ? CX.cancel : null
                    }, XX)
                  }
                }),
                AX = String(Math.round(performance.now() - aX));
              if (null === nX.picked) {
                const XX = nX.gaveUp ? "waited" : "left";
                return (0, hf.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: nX.tries,
                  detail: `${CX}; ${XX}`,
                  details: {
                    ...fX,
                    waitedMs: AX
                  }
                }), nX.gaveUp ? {
                  gaveUp: !0
                } : ((0, dR.i)("/"), null)
              }
              const {
                UP: oX
              } = nX.picked;
              if (!(0, lC.q)(oX)) {
                var iX;
                const XX = null !== (iX = null === oX || void 0 === oX ? void 0 : oX.backend) && void 0 !== iX ? iX : "none";
                (0, hf.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: nX.tries,
                  detail: CX,
                  details: {
                    ...fX,
                    backend: XX,
                    waitedMs: AX
                  }
                }), null !== oX && (0, Nn.$)(oX.backend)
              }
              return nX.picked
            }(XX);
          if (null === RX) return null;
          if ("gaveUp" in RX) return (0, hf.setCrashBackend)("unsupported"), Vc("browser", XX.decline, XX.detail, {
            ...XX.details,
            afterWait: "true"
          }), null;
          hX = RX.UP
        }
        const PX = await async function(XX, RX) {
          const CX = (0, lC.q)(XX) ? yc(XX, RX) : null;
          if (null === CX || void 0 === CX || !CX.retries) return XX;
          console.warn(`${MA} ${CX.detail}: picking again in ${Mc} ms`), await new Promise((XX => {
            setTimeout(XX, Mc)
          }));
          const fX = await (0, Nn.hb)();
          if (!(0, lC.q)(fX)) {
            var aX;
            (0, hf.reportNoBackendRetry)("reprobed", CX.decline, CX.detail, {
              ...CX.details,
              backend: null !== (aX = null === fX || void 0 === fX ? void 0 : fX.backend) && void 0 !== aX ? aX : "none"
            }), null !== fX && (0, Nn.$)(fX.backend)
          }
          return fX
        }(hX, cX);
        if ((0, hf.setCrashBackend)((0, lC.q)(PX) ? "unsupported" : null !== (RX = null === PX || void 0 === PX ? void 0 : PX.backend) && void 0 !== RX ? RX : "none"), (0, lC.q)(PX)) return function(XX) {
          let {
            decline: RX,
            detail: CX,
            details: fX,
            retries: aX
          } = XX;
          if (aX && (0, YR.q)()) return (0, hf.reportNoBackendRetry)("reload", RX, CX, fX), void kc(`${CX}, again after ${Mc} ms`);
          Vc("browser", RX, CX, aX ? {
            ...fX,
            afterReload: String(YR.D)
          } : fX)
        }(yc(PX, cX)), null;
        if ((0, mn.r)("render")) try {
          const {
            startRenderDebug: XX
          } = await Promise.all([CX.e(91), CX.e(57)]).then((() => CX(5421)));
          XX(PX)
        } catch (jR) {
          console.warn("The render debug topic didn't load", jR)
        }
        if ((0, mn.r)("renderlite")) try {
          const {
            startRenderLite: XX
          } = await Promise.all([CX.e(307), CX.e(58)]).then((() => CX(55046)));
          XL = XX(PX)
        } catch (jR) {
          console.warn("The renderlite debug topic didn't load", jR)
        }
        if ((0, mn.r)("renderprobe")) try {
          const {
            startRenderProbe: XX
          } = await CX.e(59).then((() => CX(55049)));
          XX(PX)
        } catch (jR) {
          console.warn("The renderprobe debug topic didn't load", jR)
        }
        if ("webgl" === (null === PX || void 0 === PX ? void 0 : PX.backend) && uL && "address" !== YR.x.reason) {
          const XX = Ta(PX);
          null !== XX && (0, IR.h)(XX)
        }
        const GX = null !== (fX = null === PX || void 0 === PX ? void 0 : PX.backend) && void 0 !== fX ? fX : null;
        Yi.adapter = null !== (nX = null === PX || void 0 === PX ? void 0 : PX.adapter) && void 0 !== nX ? nX : null, Yi.boundAtMs = null, Yi.indirectHangs = null, Yi.restoresSkipped = null;
        const NX = !(0, lC.fb)();
        null === PX || (0, lC.E)(PX.reason) || console.info(`${MA} drawing with ${PX.backend}: ${PX.reason}`);
        const eX = (0, Nn.E)();
        BX("previews"), bo(!0), (0, IX.u)((XX => {
          try {
            null !== GX && (si = XX.startSkyFeed, Kc(), function(XX) {
              var RX, CX;
              Ii = XX.rasterText, Ti = XX.setTextLocalPlayer, XX.setTextLocalPlayer(null !== (RX = null === (CX = Qi) || void 0 === CX ? void 0 : CX.info.playerDbId) && void 0 !== RX ? RX : null), wi = XX.drainTextRerasters, Hi = XX.loadTextIcons, XX.warmText((() => fL)), XX.textChanged(), fL && setTimeout(Hi, 0)
            }(XX), Oi = XX.startShellAnalytics, gc())
          } finally {
            WL || (RL = XX.followMenuPrefs({
              setSoundPrefs: dc,
              setEnvPrefs: hc,
              setUiPrefs: cc,
              setLookPrefs: Pc
            }))
          }
        })), (0, IX.p)(co).catch((XX => {
          console.warn(`${MA} the game code did not load: a join asks again`, XX)
        }));
        const bX = (0, Nn.l)(PX);
        let QX, TX;
        bX.catch((() => {})), "loading" === (0, yR.B)() && (MX(), BX("load"));
        try {
          QX = function(XX) {
            const RX = null !== XX && void 0 !== XX ? XX : document.createElement("canvas");
            RX.id = "wasm-game-canvas", QL.watch(RX, zd), TL.watch(RX, zd),
              function(XX) {
                if (Md.has(XX)) return;
                Md.add(XX), XX.addEventListener("webglcontextlost", (() => {
                  var XX;
                  const RX = null !== di && Qd(),
                    CX = null === (XX = window.bloxdRenderDebug) || void 0 === XX ? void 0 : XX.vaos;
                  setTimeout((() => {
                    var XX, fX, aX, nX, AX;
                    null === (XX = XL) || void 0 === XX || XX.glContextLost(RX, CX, null !== (fX = null !== (aX = !1 === (null === (nX = Ao) || void 0 === nX ? void 0 : nX.isStopped) ? Ao.addDistanceInUse() : null) && void 0 !== aX ? aX : null === (AX = Vd()) || void 0 === AX ? void 0 : AX.horizontal) && void 0 !== fX ? fX : null)
                  }), 0)
                }))
              }(RX), (0, Zn.l)();
            const CX = (0, NC.d)(),
              fX = (0, NC.h)(CX);
            RX.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Wn.g)(RX, fX), (0, NC.c)(RX, CX), RX.width = fX.bufferWidth, RX.height = fX.bufferHeight;
            const aX = document.createElement("div");
            return aX.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", aX.append(RX), Cc(aX, jL), SL = aX, document.body.append(aX), RX
          }(null === GX ? null : await (await JL()).pagePreviews().beginSession())
        } catch (aX) {
          return UX("fetch"), await Dd({
            site: kA,
            error: aX
          }, (() => {
            (0, hf.showUnsupported)((0, WR.u)("fetch"), Hn.e.fetch, `the previews did not load: ${String(aX)}`)
          })), null
        }
        MX(), BX("loading" === (0, yR.B)() ? "load" : "build");
        try {
          TX = await bX
        } catch (aX) {
          return UX("fetch"), await Dd({
            site: kA,
            error: aX
          }, (() => {
            (0, hf.showUnsupported)((0, WR.u)("fetch"), Hn.e.fetch, `the ${null!==GX&&void 0!==GX?GX:"client"} build did not load: ${String(aX)}`)
          })), null
        }
        const uX = (0, Nn.h)(),
          SX = !uX && !0 !== dC.m.getItem(UA),
          zX = !uX && "loading" === (0, yR.B)();
        BX("load"), await (0, en.e)(TX, {
          reloadFailedDownload: SX
        }), zX && !(0, yR.P)() && await (0, en.e)(TX, {
          reloadFailedDownload: SX
        });
        let WX = !1,
          ZX = !1;
        const JX = (0, yR.s)();
        if (!(0, yR.P)() && ("compile" === JX || "instantiate" === JX) && (0, yR.L)()) {
          const XX = (0, yR.k)();
          console.warn(`${MA} the wasm client did not ${JX} here (${XX}): loading it again`);
          const RX = await async function(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bn,
              CX = !1,
              fX = 0;
            for (const aX of RX) {
              if (!XX.retryable()) break;
              if (XX.outOfMemory() && (CX = !0, "spent" === XX.stepDownMemory())) return {
                recovered: !1,
                tries: fX,
                outOfMemory: CX,
                spent: !0
              };
              if (await XX.sleep(aX), fX++, await XX.retry()) return {
                recovered: !0,
                tries: fX,
                outOfMemory: CX,
                spent: !1
              }
            }
            return CX ||= XX.outOfMemory(), {
              recovered: !1,
              tries: fX,
              outOfMemory: CX,
              spent: !1
            }
          }({
            sleep: XX => (0, tR.e)(XX),
            outOfMemory: () => (0, VC.b)((0, yR.p)()),
            retryable: yR.L,
            stepDownMemory: () => "instantiate" !== (0, yR.s)() || !mc() || (0, Af.q)() ? "none" : "halve" === (0, Af.o)() ? "halved" : "spent",
            retry: en.g
          });
          WX = RX.outOfMemory, ZX = RX.spent;
          const {
            tries: CX,
            recovered: fX
          } = RX, aX = fX ? XX : (0, yR.k)();
          (0, hf.reportLoadRecovery)({
            step: "load",
            stage: JX,
            oom: WX,
            outcome: fX ? "recovered" : "gaveUp",
            tries: CX,
            detail: aX
          })
        }
        jX ??= performance.now();
        const pX = ho;
        if (!(0, yR.P)()) {
          (0, yR.N)() && "compile" !== JX && "instantiate" !== JX && dC.m.setItem(UA, !0);
          const XX = (0, yR.s)();
          if (UX("instantiate" === XX || null === XX ? `instantiate_${VX((0,yR.p)())}` : XX), "call" === XX) Zd({
            site: DC.B,
            error: (0, yR.p)(),
            header: null
          }, pX);
          else {
            const RX = null !== XX && void 0 !== XX ? XX : "instantiate",
              CX = () => {
                (0, hf.showUnsupported)((0, WR.u)(RX), Hn.e[RX], (0, yR.k)())
              },
              fX = "compile" === JX || "instantiate" === JX ? JX : XX;
            if ("compile" === fX || "instantiate" === fX) {
              const XX = WX || (0, VC.b)((0, yR.p)());
              if (uL && (XX && mc() ? !ZX && "spent" !== (0, Af.o)(Date.now(), !0) : (0, YR.q)())) {
                const RX = (0, yR.k)();
                return (0, hf.reportLoadReload)((0, WR.u)(fX), Hn.e[fX], RX), kc(`the wasm client ${XX?"ran out of memory to":"did not"} ${fX} here (${RX})`), null
              }(0, hf.showUnsupported)(XX ? "memory" : (0, WR.u)(fX), Hn.e[fX], (0, yR.k)())
            } else if ("fetch" === RX) {
              const XX = [TX.url().href, qR.f.url().href];
              await Dd({
                site: kA,
                error: (0, yR.k)(),
                urls: XX
              }, (() => {
                CX()
              }))
            } else CX()
          }
          return null
        }(0, mR.N)(TX.url()) && (0, hf.reportUnstreamedCoreLoad)();
        const FX = (0, yR.D)();
        let xX, yX = pX;
        BX("core");
        try {
          yX = {
            ...pX,
            wasm: FX.oh()
          };
          const {
            fb: XX
          } = TX.bindings, RX = XX.PfX();
          if (RX !== JC.B) return UX("core_other"), Zd({
            site: DC.d,
            error: `core ABI ${RX}, page ABI ${JC.B}`,
            header: null
          }, yX), null;
          const [CX, fX] = (0, JC.oe)();
          xX = new XX(CX, fX)
        } catch (aX) {
          return UX(`core_${VX(aX)}`), Zd({
            site: DC.d,
            error: aX,
            header: null
          }, yX), null
        }
        UX("ok"), ho = yX, Po = TX.bindings;
        const kX = new DC.k(xX, yR.y, {
          onCrash: XX => {
            var RX;
            null === (RX = XL) || void 0 === RX || RX.crashed(XX),
              function(XX, RX, CX, fX) {
                if ("webgpu" !== RX || (0, Nn.e)()) return !1;
                const aX = function(XX) {
                  if (XX.site === DC.g && (0, lC.r)(XX.error)) return "frames_refused";
                  return XX.site === FA && (0, lC.v)(XX.error) ? "start_failed" : null
                }(XX);
                if (null === aX) return !1;
                if (null !== (0, lC.bb)(aX, fX, (0, YC.e)(XX.error))) return (0, hf.countRenderLost)(aX, XX.error, Yi), !1;
                return aC.C.reloaded(null, !1), (0, hf.reportRenderReload)("webgpu", "start_failed" === aX ? 0 : 1, CX, {
                  cause: aX,
                  error: XX.error,
                  context: Yi,
                  session: Ud(null)
                }), fd(), !0
              }(XX, GX, yX, NX) || Zd(XX, yX)
          },
          onNetEvent: Xd,
          onReconnectGrace: Jc,
          onJoinPreloadEnded: Zc,
          onCoreErrors: (XX, RX) => {
            var CX, fX;
            XX.some((XX => {
              let {
                code: RX
              } = XX;
              return RX === JC.L.RenderDeviceLost
            })) && ((0, Nn.z)(), (0, nC.d)(), NL.deviceLost(), "webgpu" === GX && ((0, YC.h)(Di), aC.C.lost())), null === (CX = XL) || void 0 === CX || CX.coreErrors(XX);
            const aX = () => {
              (0, hf.reportCoreErrors)(XX, RX, yX, ((XX, RX) => {
                var CX;
                return XX === JC.L.EnvUnknownSky ? (0, hf.unknownSkyWords)(wR.d.get("skyBox")) : XX === JC.L.RenderDeviceLost ? (0, hf.deviceLossWords)(RX, Yi.boundAtMs) : null === (CX = Di) || void 0 === CX ? void 0 : CX.GfX(XX, RX)
              }))
            };
            XX.some((XX => {
              let {
                code: RX
              } = XX;
              return RX === JC.L.EnvUnknownSky
            })) ? queueMicrotask(aX) : aX(), null === (fX = Yo) || void 0 === fX || fX.coreErrors(XX)
          },
          onRenderReload: (XX, RX, CX) => {
            ! function(XX, RX, CX, fX, aX, nX) {
              var AX;
              if ((0, Nn.e)()) return;
              const oX = RX === JC.Zc.WEBGPU,
                iX = fX === JC.Zc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                LX = fX === JC.Zc.RESTORE_LOST,
                cX = oX && (0, aC.k)(Yi.adapter, CX, "lost" === iX, LX),
                hX = (0, YC.m)(Di);
              null === (AX = XL) || void 0 === AX || AX.reload(oX, CX, iX, null === hX || void 0 === hX ? void 0 : hX.message);
              const PX = oX ? (0, lC.bb)(iX, aX, hX) : null;
              if (null !== PX) {
                (0, hf.countRenderLost)(iX, hX, Yi);
                const RX = void 0 === hX ? "" : ` (${hX.message})`;
                return void XX.crash(hf.RENDER_RELOAD_SITE, new Error(`${(0,hf.renderReloadMessage)("webgpu",iX,CX)} and ${PX}${RX}`))
              }
              const GX = oX ? "webgpu" : "webgl1" === nX ? "webgl1" : "webgl";
              "lost" === iX && (0, Nn.z)();
              if (!oX) {
                if (QL.gaveUp(), !(0, YR.q)()) {
                  (0, hf.countRenderLost)(iX, hX, Yi);
                  const RX = void 0 === hX ? "" : ` (${hX.message})`;
                  return void XX.crash(hf.RENDER_RELOAD_SITE, new hf.GraphicsLostError(`${(0,hf.renderReloadMessage)(GX,iX,CX)} and ${YR.f}${RX}`))
                }
                console.warn(`${MA} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, hf.reportRenderReload)(GX, CX, ho, {
                from: "game",
                cause: iX,
                restoreLost: LX,
                adapterRemembered: cX,
                error: hX,
                context: Yi,
                session: Ud(XX.sunShadowsHeld())
              }), (0, Nn.o)();
              const NX = (0, dX.e)();
              let eX = !1;
              const bX = () => {
                eX || (eX = !0, oX && "lost" !== iX ? fd() : TL.reload(fd, oX))
              };
              let QX = null;
              const TX = (0, dX.k)((() => {
                null !== QX && clearTimeout(QX), NX ? setTimeout(bX, Cd) : bX()
              }));
              !eX && NX && (QX = setTimeout((() => {
                TX(), bX()
              }), Rd))
            }(kX, XX, RX, CX, NX, GX)
          },
          onEnvEvent: XX => {
            var RX;
            XX.kind === JC.bb.SkyImages ? null === (RX = ko) || void 0 === RX || RX.onEvent(XX.payload) : XX.kind === JC.bb.EnvLighting && (mo = 1 === XX.payload[0])
          },
          onImages: XX => {
            var RX;
            null === (RX = vo) || void 0 === RX || RX.onEvent(XX)
          },
          onModelRequest: XX => {
            var RX;
            null === (RX = Fo) || void 0 === RX || RX.request(XX)
          },
          onModelTaken: (XX, RX) => {
            var CX;
            null === (CX = Fo) || void 0 === CX || CX.taken(XX, RX)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(XX, RX) {
                const CX = Lo;
                if (null === CX || XX.isStopped) return;
                CX.restore((XX => {
                  (0, hf.reportTerrainTextureFailure)(XX, RX)
                })).then((RX => {
                  !1 !== RX || XX.isStopped ? !0 === RX && console.info(`${MA} terrain textures handed over again after the renderer lost them`) : console.warn(`${MA} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(kX, yX)
            }))
          },
          onKeepAlive: XX => {
            const RX = null === di ? void 0 : Pi.get(di);
            void 0 !== RX && xa(RX, XX)
          },
          onSends: () => {
            ! function(XX) {
              const RX = performance.now();
              if (XX.forEachNetOut(jd), bd(XX), (0, DC.P)(XX, {
                  worldgen: So,
                  mesh: Wo
                }), null !== ri) try {
                ri.sendsWent(XX, RX, performance.now())
              } catch (aX) {
                rc(aX)
              }
            }(kX)
          }
        });
        if (Ao = kX, null === (AX = GC.e.wasmNetReady) || void 0 === AX || AX.call(GC.e, (() => kX.isStopped ? 0 : kX.netKeptFrames)), null !== XX) {
          kX.setAntiCheatProbes(SA(yR.y, XX.checks)), XX.watchHeld(WA.CoreFrame, (() => kX.frame)), XX.watchHeld(WA.GlueFrame, (() => xX.frame));
          const RX = function(XX, RX) {
            const CX = new zA(RX);
            let fX = !1;
            CX.Id(XX.Id());
            const aX = (0, Ua.Z)((() => {
              CX.Id(XX.Id())
            }), ZA);
            let nX = 6 * (0, Ua.Q)() | 0;
            const AX = () => {
              ++nX < 6 || (nX = 0, XX.checks.stackCheck() && (fX = !0))
            };
            (0, CA.j)(AX);
            const oX = () => {
              const RX = XX.checkPadCall();
              0 !== RX && CX.setFlags(RX)
            };
            return (0, RA.h)(oX), {
              onSend: AX,
              beforeFrame: () => {
                fX && CX.originStackHit() && (fX = !1)
              },
              onEvent: RX => {
                const fX = XX.checkEvent(RX);
                CX.value(JC.i.ProbeUsedProp, XX.usedProp()), 0 !== fX && CX.setFlags(fX)
              },
              stop: () => {
                (0, Ua.ab)(aX), (0, CA.g)(AX), (0, RA.d)(oX)
              }
            }
          }(XX, ((XX, RX, CX) => {
            let fX = !1;
            return kd(kX, (() => {
              fX = kX.rings.input.writeRecord(JC.vb.AntiCheat, XX, RX, CX, 0)
            })), fX
          }));
          kX.isStopped ? RX.stop() : Mo = RX
        }
        tA = (XX, RX, CX) => kX.rings.cmd.writeCmd(XX, RX, CX), rA = XX => kX.rings.cmd.growForCmd(XX), ai = !1, Kc(), (0, IX.y)(kX, {
          core: xX,
          memory: yR.y,
          staleOr: (XX, RX, CX, fX) => Dd({
            site: XX,
            error: RX
          }, CX, fX),
          reportReplayFault: (XX, RX) => {
            (0, hf.reportReplayFault)(XX, RX, ho)
          },
          reportCameraFault: XX => {
            (0, hf.reportCameraDirectorFault)(XX, ho)
          },
          audio: co,
          options: wR.d,
          onNetEvent: Xd,
          sessionInfo: XX => {
            var RX;
            return (null === (RX = Qi) || void 0 === RX ? void 0 : RX.conn) === XX ? Qi.info : null
          },
          onEventOverflow: tL,
          replayShaderPack: XX => {
            var RX;
            null === (RX = Yo) || void 0 === RX || RX.replay(XX)
          },
          hasPackModel: XX => {
            var RX, CX;
            return null !== (null !== (RX = null === (CX = qc()) || void 0 === CX ? void 0 : CX.modelUrl(XX)) && void 0 !== RX ? RX : null)
          },
          beforeWrite: () => (!Xi && kX.rings.net.cursor > 0 && od(kX, !1, "all"), !kX.isStopped),
          beforeOp: () => (!Xi && kX.netWrittenSinceFrame > 0 && od(kX, !1, "budget"), !kX.isStopped)
        }), (0, DX.C)({
          lockPointer: () => {
            if (!Kf(QX)) return !1;
            try {
              Promise.resolve(QX.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, zR.d)()
          },
          leaveGame: () => {
            EL()
          },
          canvas: () => QX
        }), Uo = (0, DX.w)((() => {
          var XX;
          const RX = (0, IX.h)();
          null === (XX = (0, IX.t)()) || void 0 === XX || XX.followCursorAim(!0 === (null === RX || void 0 === RX ? void 0 : RX.isSessionLive) ? RX : null)
        })), ii && kX.setUiPrefs(ii);
        Li && kX.setEnvPrefs(Li);
        ci && kX.setLookPrefs(ci);
        const mX = Sn ? zn(Sn.preventMovement) : null;
        mX && ic(mX);
        const vX = (0, Af.j)(),
          KX = (0, Af.c)(kX, vX);
        Bo = vX.basis, (0, zf.k)((0, bf.c)(null === KX ? null : (0, nf.v)(KX), (0, bf.h)())), po = KX;
        const qX = (0, vR.c)();
        let lX = 1 / 0,
          YX = !0,
          wX = vX.shedFootprintBytes;
        const HX = new Ia.b(qX, (() => xX.Qb()), (XX => {
          kX.crash(DC.q, XX)
        }));
        Zo = HX, Jo = HX, null !== KX && HX.setCeiling(Math.min((0, Ia.k)(KX), lX, (0, Af.k)()));
        if (YX) {
          HX.setShed((XX => {
            const RX = kX.shedMemory("joinReserve" !== XX && "gcPressure" !== XX);
            return null !== RX && (null === po || RX < po) && (po = RX, (0, zf.k)((0, bf.c)((0, nf.v)(RX), (0, bf.h)()))), RX
          }), ((XX, RX, CX) => {
            1 === RX ? (0, hf.reportMemoryShed)(XX, CX, ho) : console.warn(`${MA} wasm memory: shed again (${XX}): shed ${RX}`, CX.wasmMemoryShed)
          }), (() => kX.addDistanceInUse()));
          const XX = (0, lC.N)(FX);
          HX.setFootprint(new kn(wX, {
            storedChunks: () => xX.NfX(),
            gpuBytes: () => {
              var RX;
              return null !== (RX = null === XX || void 0 === XX ? void 0 : XX.efX()) && void 0 !== RX ? RX : 0
            },
            jsHeapBytes: yn
          })), (0, Sf.h)("wasm", HX, (() => {
            co.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          Zo === HX && (HX.refreshStats(), yd(HX))
        })), document.addEventListener("visibilitychange", Pd), window.addEventListener("pagehide", Gd), window.addEventListener("pagehide", nd), window.addEventListener("pagehide", Ad), !1;
        const [sX, OX] = (0, Nf.g)();
        CL = (0, bf.k)((XX => {
          const RX = (0, bf.n)(XX, (0, bf.h)());
          return kX.setChunkAddDistance(RX.horizontal, RX.vertical)
        }), {
          horizontal: sX,
          vertical: OX
        }), kX.setAmbientOcclusion(!0 !== dC.k.getItem("disableAmbientOcclusion")), kX.setPoseLod(!0 !== dC.k.getItem(xR.Q)), kX.setDebugLog(JC.S.Look, !0), kX.setDebugLog(JC.S.CameraSet, !0), (0, Kn.startLookDebug)("wasm", {
          look: () => kX.takeDebugLog(JC.S.Look),
          cameraSets: () => kX.takeDebugLog(JC.S.CameraSet)
        }), (0, mn.r)("remesh") && (kX.setDebugLog(JC.S.Remesh, !0), gX = () => kX.takeDebugLog(JC.S.Remesh), wn = new In((0, qn.l)(), gX));
        var gX;
        const EX = function(XX, RX, CX, fX) {
          const aX = new aa,
            nX = XX => dC.k.getItem(XX);
          aX.sync(nX, RX), (0, oC.V)();
          const AX = (0, iX.m)("customBindingsChanged", (() => {
            aX.sync(nX, RX)
          }));
          (0, pf.p)(RX);
          const oX = new Set,
            LX = (0, DX.w)((() => {
              var XX;
              oX.size > 0 && ia() && !0 === (null === (XX = (0, IX.h)()) || void 0 === XX ? void 0 : XX.localPlayerAlive()) && iX.j.ed("usedKeyboard")
            })),
            cX = Of.d.heldSizer((() => (0, NC.n)(XX))),
            dX = Hf(XX, RX, {
              prevents: XX => aX.prevents(XX),
              keyPressed: XX => {
                aX.moves(XX) && (oX.add(XX), ia() && iX.j.ed("usedKeyboard"))
              },
              keyReleased: XX => {
                oX.delete(XX)
              },
              keysReleased: () => {
                oX.clear()
              },
              resized: () => {
                Aa.h.measure(XX.getBoundingClientRect()), (0, gf.l)()
              },
              sizeCanvas: cX,
              watchRenderScale: RX => {
                const CX = (0, NC.q)(XX, RX),
                  fX = Of.d.onRelease(RX),
                  aX = sf.e.onRelease(RX);
                return () => {
                  CX(), fX(), aX()
                }
              },
              coverHeld: () => sf.e.isHeld(),
              touchStarting: () => {
                Aa.h.measure(XX.getBoundingClientRect())
              },
              viewShown: CX,
              touchUiShown: () => hR.d.get("isTouchScreen"),
              ctrlCombosAreGames: ia,
              inspect: (XX, RX, CX) => {
                aX.checks(RX, CX) && fX(XX)
              },
              canLock: () => Kf(XX)
            }),
            hX = (0, EC.e)(RX);
          return () => {
            AX(), LX(), (0, pf.p)(null), hX(), dX()
          }
        }(QX, ((XX, RX, CX, fX, aX) => {
          kd(kX, (() => {
            kX.rings.input.writeRecord(XX, RX, CX, fX, aX)
          })), !Ri && (0, Pa.h)(XX, aX) && (0, Pa.e)((() => {
            Ao !== kX || WL || kX.isStopped || !Td() || od(kX, !1, "budget", !1)
          }))
        }), (() => jL), (XX => {
          var RX;
          null === (RX = Mo) || void 0 === RX || RX.onEvent(XX)
        }));
        if (kX.isStopped) return EX(), null;
        jo = EX;
        const tX = () => !kX.isStopped && !zL;
        if (kX.isStopped) return null;
        (0, yR.T)((() => {
          "call" === (0, yR.s)() && kX.crash(DC.B, (0, yR.p)())
        }));
        const rX = (0, DC.S)(kX.rings.worker, (() => {
          od(kX, !1, document.hidden ? "all" : "budget")
        }));
        So = function(XX, RX, CX) {
          return md().then((XX => {
            let {
              prefetchWorldgenWorker: RX
            } = XX;
            RX()
          }), (() => {})), new tn({
            module: (0, yR.z)(),
            decodeSettings: XX => {
              const RX = (0, IX.t)();
              if (null === RX) throw new Error("no game code to decode the world-gen seed with");
              return RX.decodeMapSettings(XX)
            },
            loadWorker: vd,
            onMapWithoutWorldgen: () => {
              Kd((XX => {
                let {
                  stopWorldgenWorkerPrefetch: RX
                } = XX;
                RX()
              }))
            },
            onLoadFailed: XX => {
              (0, hf.reportWorldgenLoadFailure)(XX, ho)
            },
            onWorkerLost: (XX, RX) => {
              !async function(XX, RX, CX) {
                const fX = XX === On || XX.startsWith(gn);
                if (!fX || RX) return void CX.Wd(fX);
                const aX = () => {
                  CX.Wd(!0)
                };
                let nX;
                try {
                  nX = await CX.scriptUrl()
                } catch {
                  return void aX()
                }
                await CX.staleOr({
                  site: DC.H,
                  error: new Error(`a world-gen worker's load failed (${XX}): ${nX}`),
                  urls: [nX]
                }, aX)
              }(XX, RX, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: XX
                  } = await md();
                  return XX()
                },
                staleOr: (XX, RX) => Dd(XX, RX, {
                  stillWanted: CX
                }),
                Wd: RX => {
                  (0, hf.reportWorldgenWorkerLost)(XX, RX, ho, {
                    build: (0, Sa.f)(),
                    ageMs: (0, Qf.B)()
                  })
                }
              })
            },
            onStartTimeout: XX => {
              (0, hf.reportWorkerStartTimeout)(DC.H, XX, ho)
            },
            onGaveUp: XX => {
              (0, hf.reportWorldgenGaveUp)(XX, ho)
            },
            onMemoryStats: XX => {
              var RX;
              null === (RX = Zo) || void 0 === RX || RX.noteWorldgen(XX)
            },
            onMemoryGone: () => {
              var XX;
              null === (XX = Zo) || void 0 === XX || XX.worldgenGone()
            },
            write: (CX, fX, aX, nX, AX) => {
              kd(XX, (() => {
                XX.rings.worker.writeWorkerRecord(CX, fX, aX, 0, nX, AX) || XX.crash(DC.H, `a world-gen record of kind ${fX} did not fit the worker-in ring`)
              })), RX()
            }
          })
        }(kX, rX, tX), Wo = function(XX, RX) {
          return new Ya({
            module: (0, yR.z)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: XX
              }, RX] = await Promise.all([CX.e(49).then((() => CX(55084))), Promise.resolve().then((() => CX(104))).then((XX => {
                let {
                  isMobile: RX
                } = XX;
                return RX()
              }), (() => !1))]);
              return {
                create: XX,
                count: (0, XC.e)(RX),
                maxKeptLightStates: RX || (0, rR.m)() ? 1 : void 0
              }
            },
            write: (CX, fX, aX, nX, AX, oX) => {
              (0, gf.j)(), kd(XX, (() => {
                XX.rings.worker.writeWorkerRecord(CX, fX, aX, nX, AX, oX) || XX.crash(DC.t, `a meshing record of kind ${fX} did not fit the worker-in ring`)
              })), RX()
            },
            onWorkerLost: XX => {
              (0, hf.reportWorkerLost)(DC.t, XX, ho)
            },
            onLightFault: (XX, RX) => {
              (0, hf.reportLightFault)(XX, RX, ho)
            },
            onStartTimeout: XX => {
              (0, hf.reportWorkerStartTimeout)(DC.t, XX, ho)
            },
            onMemoryStats: (XX, RX) => {
              var CX;
              null === (CX = Zo) || void 0 === CX || CX.noteMeshWorker(XX, RX)
            },
            onMemoryGone: XX => {
              var RX;
              null === (RX = Zo) || void 0 === RX || RX.meshWorkerGone(XX)
            },
            fail: (RX, CX) => {
              const fX = () => {
                XX.crash(DC.t, void 0 === CX ? RX : new Error(RX, {
                  cause: CX
                }))
              };
              void 0 !== CX ? Dd({
                site: DC.t,
                error: CX
              }, fX) : fX()
            }
          })
        }(kX, rX), Xc();
        const XR = (0, nn.v)(gR.clientSideServerUrls.staticUrl, {
            onTableFailed: XX => {
              Dd({
                site: hf.MODEL_FEED_SITE,
                error: XX
              }, (() => {}), {
                stillWanted: tX
              })
            },
            packUrl: XX => {
              var RX, CX;
              return null !== (RX = null === (CX = qc()) || void 0 === CX ? void 0 : CX.modelUrl(XX)) && void 0 !== RX ? RX : null
            }
          }),
          RR = function(XX, RX, CX) {
            const fX = CX => {
              var fX, aX;
              return null !== (fX = null === (aX = RX()) || void 0 === aX ? void 0 : aX.drawnUrl(CX)) && void 0 !== fX ? fX : XX.url(CX)
            };
            return (0, fn.k)((0, Ha.g)(fX), CX)
          }(XR, (() => Fo), qc),
          CR = new Ha.d(RR, (XX => {
            console.warn(`${MA} image ${XX.key.kind}:${XX.key.index}:${XX.key.word} failed`, XX.error)
          }));
        vo = CR, Ko = new Xn(kX, RR, ((XX, RX) => {
          void 0 === RX ? console.warn(`${MA} ${XX}`) : Yc(XX, RX)
        }));
        const fR = new Cn.j(XR, function(XX, RX) {
          let fX = !1,
            aX = null,
            nX = null;
          const AX = {
              onUnavailable: (CX, fX) => {
                nX ??= Dd({
                  site: hf.MODEL_POOL_SITE,
                  error: CX,
                  urls: fX
                }, (() => {
                  (0, hf.reportModelPoolFailure)(CX, XX)
                }), {
                  stillWanted: RX
                })
              },
              onWorkerLost: RX => {
                (0, hf.reportWorkerLost)(hf.MODEL_POOL_SITE, RX, XX)
              },
              onModuleRetry: (RX, CX) => {
                (0, hf.reportModelsModuleRetry)(RX, CX, XX)
              }
            },
            oX = CX.e(51).then((() => CX(55092))).then((XX => {
              let {
                pageModelPool: RX
              } = XX;
              if (fX) return null;
              const CX = RX(AX);
              return aX = CX.unlisten, xo = CX.pool, Xc(), CX.pool
            }), (XX => (fX || AX.onUnavailable(XX, void 0), null)));
          return yo = () => {
            var XX;
            fX = !0, null === (XX = aX) || void 0 === XX || XX(), xo = null
          }, (XX, RX) => oX.then((CX => {
            var fX;
            return null !== (fX = null === CX || void 0 === CX ? void 0 : CX.build(XX, RX)) && void 0 !== fX ? fX : (0, An.p)(XX, "the model workers did not load")
          })).then((XX => null !== nX && (0, An.j)(XX) ? nX.then((() => XX)) : XX))
        }(yX, tX), (XX => {
          XX.startup ? (Wd(), Dd({
            site: hf.MODEL_FEED_SITE,
            error: XX.error,
            urls: "" === XX.url ? void 0 : [XX.url]
          }, (() => {
            (0, hf.reportModelFailure)(XX, yX)
          }))) : (0, hf.reportModelFailure)(XX, yX)
        }), {
          onWritten: (XX, RX) => {
            CR.glbWritten(XX, RX)
          },
          onTaken: (XX, RX) => {
            CR.glbTaken(XX, RX)
          },
          onPackFileFailed: (XX, RX) => {
            console.warn(`${MA} the texture pack's model file ${XX} failed: the shipped one loads`, RX)
          }
        });
        Fo = fR;
        const aR = new Ea.g(kX);
        Lo = aR, aR.swap((XX => {
          const RX = () => {
            (0, hf.reportTerrainTextureFailure)(XX, yX)
          };
          if (fL) return void RX();
          const CX = () => !fL,
            fX = null === XX.url ? void 0 : [XX.url];
          Dd({
            site: DC.F,
            error: XX.error,
            urls: fX
          }, RX, {
            stillWanted: CX
          })
        })).then((XX => {
          null !== XX && (XX || kX.isStopped || console.warn(`${MA} the core refused the terrain textures: terrain draws untextured`), Ho(kX))
        }));
        const nR = new WC(kX, ((XX, RX) => {
          console.warn(`${MA} ${XX}`, ...void 0 === RX ? [] : [RX])
        }));
        nR.feed(), null !== GX && function(XX, RX, fX, aX, nX, AX) {
          let oX = null,
            LX = null,
            cX = !1;
          const dX = {
            textures: null,
            stop: () => {
              var XX, RX;
              cX = !0, null === (XX = LX) || void 0 === XX || XX(), null === (RX = oX) || void 0 === RX || RX(), an.e.setSettled(null), null !== Po && xL.clear(Po)
            }
          };
          io = dX, LX = Dc().follow((LX => {
            null !== LX && Promise.all([CX.e(232), CX.e(54)]).then((() => CX(55054))).then((CX => {
              let {
                PackTextures: hX
              } = CX;
              if (cX || XX.isStopped) return;
              const PX = new hX({
                feed: LX,
                terrain: RX,
                backend: fX,
                stopped: () => XX.isStopped,
                landed: () => {
                  Ho(XX)
                },
                packSwapped: () => {
                  (0, fn.i)(aX), AX.feed((() => async function(XX) {
                    const RX = null === XX ? null : await XX.averageColours;
                    return null === RX ? ZC() : zC(RX)
                  }(PX.assets))), (0, Rn.l)(PX.files()), nX.refresh().then((XX => {
                    null !== XX && console.info(`${MA} texture pack models: ${XX.resent} of ${XX.delivered} files written again, ${XX.refetched} refetched`)
                  }))
                },
                settled: (XX, RX, CX) => {
                  var fX;
                  (an.e.setSettled({
                    state: XX,
                    files: RX
                  }), function(XX, RX, CX) {
                    const fX = null === XX.gameSource && (0, Pf.f)(XX.pack);
                    if (null === RX) return;
                    const aX = (0, df.j)(RX.error),
                      nX = fX ? "settings" : RX.source;
                    iX.j.ed(df.d, {
                      failure: aX,
                      source: nX,
                      pack: Gf(XX)
                    }), (0, hf.reportTexturePackKeptOut)(nX, aX, RX.error, CX)
                  }(XX, CX, ho), null === CX) && function(XX) {
                    const RX = Po;
                    null !== RX && xL.apply(RX, XX).then((RX => {
                      RX && XX && console.info(`${MA} the texture pack's animations are in (${Object.keys(XX).length} files)`)
                    }))
                  }(null === (fX = XX.pack) || void 0 === fX ? void 0 : fX.animations)
                },
                settling: () => {
                  an.e.setSettled(null)
                },
                warn: Yc,
                maxTextureSize: () => Promise.resolve((0, lC.kb)(document.createElement("canvas")))
              });
              dX.textures = PX, oX = PX.start()
            }), (XX => {
              console.warn(`${MA} the texture pack's terrain didn't load: the built atlas stays`, XX)
            }))
          }))
        }(kX, aR, GX, CR, fR, nR);
        const AR = () => {
            kX.setTextureLayers("")
          },
          oR = XX => {
            (OR ??= CX.e(66).then((() => CX(55098))).then((XX => {
              let {
                TEXTURE_NAMES: RX
              } = XX;
              return RX
            }), (XX => {
              throw OR = null, XX
            })), OR).then((XX => {
              kX.setTextureLayers(XX) || kX.isStopped || (console.warn(`${MA} the core refused the texture names: textured Boxes draw textureNotFound`), AR())
            }), (RX => {
              if (kX.isStopped) return;
              const [CX, ...fX] = XX;
              void 0 === CX ? Dd({
                site: hf.TEXTURE_NAMES_SITE,
                error: RX
              }, (() => {
                console.warn(`${MA} the texture names didn't load, so textured Boxes draw textureNotFound`, RX), AR()
              }), {
                stillWanted: tX
              }) : setTimeout((() => {
                oR(fX)
              }), CX)
            }))
          };
        if (oR(gA), null !== GX && !await async function(XX, RX, CX, fX, nX, AX) {
            var oX;
            const iX = (0, lC.N)(CX);
            if (null === iX) return XX.crash(FA, new Error(`this ${fX} build has no openRenderer`)), !1;
            let LX;
            Di = iX;
            try {
              var cX, dX, hX, PX;
              const aX = null !== (cX = null === (dX = ao) || void 0 === dX ? void 0 : dX.pagePreviews()) && void 0 !== cX ? cX : null,
                oX = null !== (hX = null === (PX = ao) || void 0 === PX ? void 0 : PX.previewModule(CX)) && void 0 !== hX ? hX : null;
              if (null === aX || null === oX) {
                null === aX || void 0 === aX || aX.endSession(!1), LX = (0, NC.d)().sampleCount, await (0, lC.i)(RX, iX, AX, vc, LX, await nX);
                const XX = (0, lC.o)(CX);
                null === XX && console.warn(`${MA} this ${fX} build has no image registry: sky and model images won't show`), (0, ga.d)(XX)
              } else {
                (0, Nn.e)() && await (0, dR.m)();
                const CX = (0, Nn.K)();
                if (null !== CX) {
                  const RX = (0, YC.m)(iX),
                    fX = `${CX.why}${void 0===RX?"":` (${RX.message})`}`;
                  return XX.crash(hf.RENDER_RELOAD_SITE, CX.webgpu ? new Error(fX) : new hf.GraphicsLostError(fX)), !1
                }
                LX = await aX.bindSession(oX, RX, (async XX => (0, lC.z)(iX, FA, AX, XX, vc, await nX)))
              }
            } catch (aX) {
              return XX.crash(FA, aX), !1
            }(function(XX, RX) {
              const CX = XX,
                {
                  requestCapture: fX,
                  takeCapture: aX
                } = CX;
              if ("function" !== typeof fX || "function" !== typeof aX) return;
              const nX = {
                request() {
                  fX.call(CX, RX)
                },
                take() {
                  var XX;
                  return null !== (XX = aX.call(CX)) && void 0 !== XX ? XX : null
                }
              };
              window[Jn] = nX
            })(RX, LX), Ei = LX, li = !0;
            const GX = performance.now();
            return Yi.boundAtMs = null !== (oX = (0, Nn.O)()) && void 0 !== oX ? oX : GX, Yi.indirectHangs = (0, Nn.D)(), Yi.restoresSkipped = (0, Nn.R)(), console.info(`${MA} ${fX} renderer bound at ${Math.round(GX)} ms`), !XX.isStopped
          }(kX, xX, FX, GX, eX, QX)) return null;
        if (null !== GX) {
          var iR, LR, PR;
          (0, KR.D)(GX);
          const XX = () => !kX.isStopped && Qd();
          CX.e(220).then((() => CX(35369))).then((RX => {
            let {
              devTools: CX
            } = RX;
            kX.isStopped || CX.setHost(function(XX) {
              return {
                tools: Gn,
                async downloadScene(RX, CX) {
                  let {
                    width: fX,
                    height: aX,
                    colouring: nX
                  } = CX;
                  "screenshot" === RX && null === nX ? await (0, dn.h)(XX, fX, aX) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (RX, CX, fX) => (0, dn.e)(XX, RX, CX, fX),
                snapshotNextFrame: () => (0, dn.k)(XX)
              }
            }(function(XX, RX) {
              return {
                canvas: XX,
                maxTextureSize: hn,
                vd: RX,
                resize: (XX, RX, CX) => {
                  (0, pf.z)(JC.vb.Resize, 0, XX / CX, RX / CX, (0, pf.k)(CX))
                },
                restoreSize: () => {
                  const RX = (0, NC.n)(XX);
                  null !== RX && (0, pf.z)(JC.vb.Resize, 0, RX.cssWidth, RX.cssHeight, (0, pf.k)(RX.renderScale))
                },
                onFrameDrawn: XX => (Pn.add(XX), () => {
                  Pn.delete(XX)
                })
              }
            }(QX, XX)))
          }), (XX => {
            console.warn(`${MA} the developer tools didn't load: no captures this session`, XX)
          }));
          const RX = "webgpu" === GX && null !== (iR = null === PX || void 0 === PX || null === (LR = PX.adapter) || void 0 === LR ? void 0 : LR.vendor) && void 0 !== iR ? iR : null;
          ti = {
            backend: GX,
            canvas: QX,
            fallbackReason: null !== (PR = null === PX || void 0 === PX ? void 0 : PX.reason) && void 0 !== PR ? PR : null,
            adapterVendor: RX
          }, gc();
          try {
            (0, gf.w)(GX, QX, RX)
          } catch (aX) {
            (0, gf.y)(), console.error(`${MA} the quality steps didn't start`, aX)
          }
        }
        const {
          storagePullBreaks: GR,
          splitPassBreaks: NR
        } = await eX;
        NR && console.warn(`${MA} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const eR = (0, cR.e)(PX, (0, aC.h)(), (0, AC.f)());
        if ((0, mn.r)("webgpuloss")) {
          var bR, QR;
          const XX = {
            backend: GX,
            reason: null !== (bR = null === PX || void 0 === PX ? void 0 : PX.reason) && void 0 !== bR ? bR : null,
            source: null !== (QR = null === PX || void 0 === PX ? void 0 : PX.source) && void 0 !== QR ? QR : null,
            storagePullBreaks: GR,
            noWebGpu: eR.messageKey
          };
          (0, vn.e)((RX => {
            RX.noteWasmPick(XX)
          }))
        }
        const TR = "webgpu" === GX;
        if (Yo = (0, cR.i)(TR ? kX : null, TR && null !== (oX = null === (LX = ao) || void 0 === LX ? void 0 : LX.pagePreviews().VG) && void 0 !== oX ? oX : null, eR, Yc), WL) return null;
        if (HX.reserveAtJoin((0, Ia.i)(null !== KX && void 0 !== KX ? KX : nf.k)), kX.isStopped) return null;
        const uR = XX => {
          if (Eo = performance.now(), to = !1, null !== ri) try {
            ri.animationFrame(XX)
          } catch (aX) {
            rc(aX)
          }
          if (function(XX, RX) {
              return RX && !WL && !Ri && Td() && Qd() && XX.framePaces(performance.now())
            }(kX, jL)) {
            if (cL.animationFrame(Eo, "paced", jL), kX.writePendingInput(), (0, DX.g)(XX, Ld), Ec(!1, XX), null !== ri) try {
              ri.framePaced()
            } catch (aX) {
              rc(aX)
            }
            requestAnimationFrame(uR)
          } else od(kX, jL, "budget") && (cL.animationFrame(Eo, kX.lastFrameKind, jL), (0, iC.j)(kX.lastFrameKind) && Qd() && (0, DX.g)(XX, Ld), Ec(jL && GL, XX), NL.frame(kX.lastFrameKind, jL && Qd(), XX), QL.frame(kX.lastFrameKind, jL && Qd()), (0, iC.e)(kX.lastFrameKind) && aC.C.drew(), Bd(kX), HX.afterFrame(), requestAnimationFrame(uR))
        };
        requestAnimationFrame(uR), kX.warmBeforeJoin(Va(null), DC.p.Home);
        return function(XX) {
          if (XX.has("inputLog") && (0, na.k)((XX => {
              let {
                action: RX,
                down: CX,
                press: fX
              } = XX;
              console.info(`${oa} input ${RX} ${CX?"down":"up"} press ${fX} at ${performance.now().toFixed(1)}`)
            })), XX.has("inputDump")) {
            const XX = [];
            La = XX, Object.assign(window, {
              bloxdInputDump: () => XX.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), Vo = function(XX) {
          let RX = null;
          const CX = () => {
              null !== RX && (clearInterval(RX), RX = null)
            },
            fX = () => {
              document.hidden ? RX ??= setInterval((() => {
                ld(XX) || CX()
              }), OA) : CX()
            };
          return document.addEventListener("visibilitychange", fX), fX(), () => {
            CX(), document.removeEventListener("visibilitychange", fX)
          }
        }(kX), kX
      }(RX).then((XX => {
        var RX;
        (fX(ho), bo(null !== XX), null !== XX && (SX = performance.now()), No(XX), null === XX) ? null === (RX = ao) || void 0 === RX || RX.pagePreviews().endSession(null === (0, yR.s)()): wo("booted")
      }), (XX => {
        fX(ho), bo(!1), No(null), Zd({
          site: xA,
          error: XX,
          header: null
        }, ho)
      }))
    }

    function FL() {
      const XX = Po;
      null !== XX && JL().then((RX => {
        let {
          pageBuiltInAnimationPack: CX
        } = RX;
        CX().provide(XX)
      }), (XX => {
        console.warn(`${MA} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, XX)
      }))
    }
    const xL = new class {
      constructor(XX) {
        this.deps = XX, this.latest = 0, this.ii = null
      }
      apply(XX, RX) {
        return this.load(XX, RX, 0)
      }
      async load(XX, RX, CX) {
        var fX;
        const aX = ++this.latest,
          nX = this.deps.compiler;
        if (void 0 === RX || null === RX || "object" !== typeof RX || 0 === Object.keys(RX).length || null === nX) return this.drop(XX), !1;
        if ((null === (fX = this.ii) || void 0 === fX ? void 0 : fX.module) === XX && (0, kC.Me)(this.ii.files, RX)) return !1;
        try {
          const [CX, fX] = await Promise.all([nX(), this.deps.builtIns()]);
          if (aX !== this.latest) return !1;
          const AX = await CX(RX, qC, {
            builtIns: fX
          });
          if (aX !== this.latest) return !1;
          const oX = this.call(XX, AX);
          if (void 0 === oX) throw new KC("the compiled animations didn't read against the built-in pack");
          return this.ii = {
              module: XX,
              files: RX
            },
            function(XX) {
              for (let RX = 0; RX + 2 < XX.length; RX += 3) {
                ("error" === XX[RX] ? console.error : console.warn)(`Animation for the texture pack: ${XX[RX+1]}: ${XX[RX+2]}`)
              }
            }(oX), !0
        } catch (oX) {
          var AX;
          if (aX !== this.latest) return !1;
          this.drop(XX), 0 === CX && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", oX);
          const fX = (null !== (AX = this.deps.retryAfterMs) && void 0 !== AX ? AX : vC)[CX];
          return void 0 === fX || oX instanceof KC || (0, mC.i)(XX) || setTimeout((() => {
            aX === this.latest && this.load(XX, RX, CX + 1)
          }), fX), !1
        }
      }
      call(XX, RX) {
        try {
          return XX.dfX(RX)
        } catch (CX) {
          throw (0, mC.k)(XX, CX), CX
        }
      }
      clear(XX) {
        this.latest++, this.drop(XX)
      }
      drop(XX) {
        const RX = this.ii;
        if (this.ii = null, (null === RX || void 0 === RX ? void 0 : RX.module) === XX && !(0, mC.i)(XX)) try {
          this.call(XX, null)
        } catch {}
      }
    }({
      compiler: UC.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: XX
        } = await JL();
        return XX().whenSet()
      },
      warn: Yc
    });
    async function yL(XX, RX) {
      let fX = !1;
      await kL({
        matchmake: async () => {
          const {
            guestJoinTarget: aX,
            guestJoinWithPack: nX
          } = await CX.e(133).then((() => CX(55043)));
          return fX ? aX(XX, RX, wc()) : (fX = !0, nX(XX, RX, (RX => Hc(XX, RX)), wc))
        },
        onFailure: XX => {
          (0, hf.showJoinFailure)(XX, ho)
        },
        rejoin: fc,
        invalidateTrafficCode: ac
      })
    }
    async function kL(XX) {
      let {
        matchmake: RX,
        onFailure: CX,
        rejoin: aX,
        invalidateTrafficCode: nX,
        pageReady: AX,
        signal: oX
      } = XX;
      const iX = () => !0 === (null === oX || void 0 === oX ? void 0 : oX.aborted);
      let LX;
      const cX = an.e.rejoinHold();
      Ni = null, (0, jf.g)();
      const dX = (0, Qf.jb)("wasm", xd);
      let hX = !1,
        PX = performance.now();
      try {
        if (!await Qo) return {
          kind: "stopped"
        };
        if (iX()) return {
          kind: "MX"
        };
        pL().catch((() => {}));
        let XX = await RX();
        var NX, eX;
        if (PX = performance.now(), !iX()) Fd(null !== (NX = null === (eX = XX.target.session) || void 0 === eX ? void 0 : eX.gameNameWithVariation) && void 0 !== NX ? NX : null);
        const CX = () => performance.now() - XX.matchedAt <= XX.freshMs,
          fX = vL(XX.target).catch((() => {}));
        CX() && !iX() && (LX = new Ka(XX.target, {
          signal: oX
        }));
        const nX = performance.now();
        let cX = () => {};
        iX() || (cX = function(XX, RX) {
          FX(), XX || JX || null !== ZX && "ok" !== ZX || (JX = !0, (0, GX.u)("wasm_boot_wait", performance.now(), `${WX}:${RX()}:${(0,bX.j)()}`)), pX++;
          let CX = !1;
          return () => {
            CX || (CX = !0, pX--)
          }
        }(Go, kR.f), null === oX || void 0 === oX || oX.addEventListener("abort", cX, {
          once: !0
        }));
        const dX = await eo;
        if (cX(), null === oX || void 0 === oX || oX.removeEventListener("abort", cX), null === dX) return {
          kind: "stopped"
        };
        var BX, VX;
        if (function(XX) {
            var RX, CX;
            if (QX.c.markGameEngineConstructed(), zX) return;
            zX = !0;
            const fX = Math.max(XX, null !== (RX = uX) && void 0 !== RX ? RX : XX);
            (0, TX.j)("ready", Math.max(0, (null !== (CX = jX) && void 0 !== CX ? CX : fX) - fX) / 1e3)
          }(nX), !iX())
          if (null !== jX && null !== SX ? (0, GX.u)("wasm_core_ready", SX) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), XX.target.session && (0, sn.c)(XX.target.session.gameNameWithVariation)) null === (BX = So) || void 0 === BX || BX.prestart();
        if (await fX, !CX() && !iX()) null === (VX = LX) || void 0 === VX || VX.rematched(), XX = await RX(), PX = performance.now();
        if (iX()) return {
          kind: "MX"
        };
        const MX = await async function(XX) {
          var RX, CX, fX;
          let {
            signal: aX,
            rejoin: nX = null,
            early: AX,
            pageReady: oX
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== aX && void 0 !== aX && aX.aborted) throw new DOMException("the join was left", "AbortError");
          const iX = (LX = Mi, cX = performance.now(), null !== LX && cX - LX < ua);
          var LX, cX;
          Mi = null;
          const dX = new AbortController,
            hX = null !== (RX = null === (CX = XX.session) || void 0 === CX ? void 0 : CX.gameNameWithVariation) && void 0 !== RX ? RX : null;
          Fd(hX), lL({
            controller: dX,
            game: hX
          }), Ui = null, null === (fX = yi) || void 0 === fX || fX.abort(), yi = null, mi = !1, vi = null, Ki.clear();
          const PX = () => {
            (0, ER.k)(dX, (0, ER.h)(aX))
          };
          null === aX || void 0 === aX || aX.addEventListener("abort", PX, {
            once: !0
          });
          try {
            var NX, eX, bX, QX, TX;
            const RX = await eo;
            if (null === RX || RX.isStopped || WL) throw new Error("no core is running to join a game with");
            if (RX.warmBeforeJoin(Va(null !== (NX = null === (eX = XX.session) || void 0 === eX ? void 0 : eX.gameNameWithVariation) && void 0 !== NX ? NX : null), DC.p.Play), XX.session && null !== Yo) {
              const RX = await KL(Yo.join(XX.session.gameNameWithVariation), dX.signal);
              if ((0, mn.r)("webgpuloss")) {
                const CX = XX.session.gameNameWithVariation,
                  fX = Yo.couldntRunInJoinedGame();
                (0, vn.e)((XX => XX.noteWasmJoin(CX, RX, fX)))
              }
              if (null !== RX) throw new cR.d(RX)
            }
            const [, , , {
              joinRoom: CX
            }] = await KL(Promise.all([(0, IX.l)(RX), vL(XX), null === oX || void 0 === oX ? void 0 : oX(), pL()]), dX.signal), fX = XX.session, aX = fX ? {
              ...oc,
              attachSocket: RX => {
                const CX = Gc(RX, XX.endpoint);
                var aX;
                null !== CX && (Qi = {
                  conn: CX,
                  info: fX
                }, null === (aX = Ti) || void 0 === aX || aX(fX.playerDbId));
                return CX
              }
            } : oc, LX = await CX(aX, XX, {
              signal: dX.signal,
              early: AX
            }).catch((XX => {
              throw function(XX) {
                if (!(XX instanceof RR.e)) return XX;
                if ("roomError" === XX.stage && null !== vi) return mL(new RR.e(XX.message, XX.stage, XX.code, vi), XX);
                const RX = "closed" === XX.stage && null !== Fi ? Ki.get(Fi.conn) : void 0;
                return void 0 === RX ? XX : mL(new RR.e(XX.message, XX.stage, RX.code, null, XX.socketOpened), XX)
              }(XX)
            }));
            if (Gi !== dX) throw LX.leave(), new DOMException("the join was left", "AbortError");
            sL(LX), null === (bX = Wo) || void 0 === bX || bX.newGame();
            const cX = function(XX, RX) {
              var CX, fX;
              const {
                session: aX
              } = XX, nX = void 0 === aX ? XX.joinOptions.lobbyName : aX.lobbyName;
              return {
                endpoint: XX.endpoint,
                game: null !== (CX = null === aX || void 0 === aX ? void 0 : aX.gameNameWithVariation) && void 0 !== CX ? CX : XX.roomName,
                lobby: String(null !== nX && void 0 !== nX ? nX : null),
                sessionId: RX,
                postCookies: null !== (fX = XX.postCookies) && void 0 !== fX ? fX : null
              }
            }(XX, LX.seat.sessionId);
            Pi.set(LX, cX), ka(cX);
            const hX = performance.now(),
              PX = {
                conn: LX.conn,
                rejoin: nX,
                game: null !== (QX = null === (TX = XX.session) || void 0 === TX ? void 0 : TX.gameNameWithVariation) && void 0 !== QX ? QX : "",
                joinedAt: hX,
                rejoinedAt: iX ? hX : null,
                overflow: null
              };
            ui = PX,
              function(XX, RX) {
                Sc();
                const CX = {
                  endpoint: RX,
                  roomId: XX.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new Cf({
                    reconnect: (XX, RX, fX) => async function(XX, RX, CX, fX) {
                      const {
                        roomId: aX,
                        roomToken: nX
                      } = Wc(XX, RX), AX = Ao;
                      if (null === AX || AX.isStopped || WL) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: oX
                      } = await KL(pL(), CX), iX = {
                        ...oc,
                        attachSocket: RX => ji !== XX || 0 === XX.heldConn ? (RX.close(), null) : Gc(RX, XX.endpoint, !0)
                      };
                      return oX(iX, XX.endpoint, aX, nX, {
                        signal: CX,
                        onAttached: fX
                      })
                    }(CX, XX, RX, fX),
                    releaseSeat: XX => {
                      !async function(XX, RX) {
                        const {
                          roomId: CX,
                          roomToken: fX
                        } = Wc(XX, RX);
                        try {
                          const {
                            leaveHeldSeat: RX
                          } = await pL();
                          await RX(XX.endpoint, CX, fX)
                        } catch (aX) {
                          console.warn(`${MA} the held seat of a game left while it reconnected couldn't be released`, aX)
                        }
                      }(CX, XX)
                    },
                    isLive: () => ji === CX && null !== ui && !WL,
                    tV: XX => {
                      Vi = XX, jc()
                    },
                    onReconnected: XX => {
                      ! function(XX) {
                        const RX = di;
                        if (null !== RX && RX !== XX) {
                          const CX = Pi.get(RX);
                          void 0 !== CX && Pi.set(XX, CX), hL === RX && (hL = XX), RX.detach()
                        }
                        sL(XX)
                      }(XX)
                    },
                    onGaveUp: (XX, RX) => {
                      ! function(XX, RX, CX) {
                        var fX, aX;
                        console.warn(`${MA} gave up reconnecting (${CX.reason}, ${CX.attempts} attempts)`, CX.lastError), (0, hf.reportReconnectGaveUp)(CX, ho);
                        const nX = null !== (fX = null === (aX = ui) || void 0 === aX ? void 0 : aX.rejoin) && void 0 !== fX ? fX : null;
                        zc(XX, "gaveUp"), gL();
                        const AX = {
                          code: XX.dropCode,
                          name: null,
                          reason: IA,
                          canReconnect: !RX,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Ac(AX, RX ? null : nX, !1, {
                          reasonKey: wA,
                          canPlayAgain: RX
                        })
                      }(CX, XX, RX)
                    }
                  })
                };
                ji = CX, null !== Si && Si.conn === XX.conn && CX.resume.onInitialInfo(Si)
              }(LX, XX.endpoint), performance.mark(mA), (0, GX.u)("wasm_joined", hX), RX.warmBeforeJoin(new Uint32Array, DC.p.Joined), setTimeout((() => {
                di === LX && (0, GX.k)()
              }), 0), FL(), console.info(`${MA} joined ${XX.roomName} as ${LX.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const uX = Ui;
            Ui = null, null !== uX && rL(PX, uX.mask, uX.frames);
            const jX = Ki.get(LX.conn);
            return Ki.clear(), void 0 !== jX && (sL(null), nc(LX.conn, jX.code, jX.reason)), LX
          } finally {
            var uX;
            null === aX || void 0 === aX || aX.removeEventListener("abort", PX), Gi === dX && HL(di, null), (null === (uX = Fi) || void 0 === uX ? void 0 : uX.join) === dX && (Fi = null)
          }
        }(XX.target, {
          signal: oX,
          rejoin: aX(XX.target),
          early: LX,
          pageReady: AX
        });
        return hX = !0, {
          kind: "joined",
          game: MX
        }
      } catch (UX) {
        if (UX instanceof DOMException && "AbortError" === UX.name || iX()) return {
          kind: "MX"
        };
        if (WL) return {
          kind: "stopped"
        };
        if (mi && (mi = !1, await nX().catch((XX => {
            console.warn(`${MA} the cached traffic code could not be dropped`, XX)
          }))), null === await eo) return {
          kind: "stopped"
        };
        if (UX instanceof cR.d) return CX(UX, performance.now() - PX), {
          kind: "failed",
          error: UX,
          reloading: !1
        };
        const XX = UX instanceof RR.e && UX.code === fX.c.wasmClientNotAllowed.code,
          RX = UX instanceof RR.e && UX.code === fX.c.outdatedVersion.code,
          aX = () => null === di,
          AX = await Dd({
            site: hf.JOIN_SITE,
            error: UX,
            outdated: RX
          }, (() => {
            XX && (0, YR.E)(), CX(UX, performance.now() - PX)
          }), {
            stillWanted: aX
          });
        return {
          kind: "failed",
          error: UX,
          reloading: AX
        }
      } finally {
        var MX;
        hX || dX.end(), an.e.releaseHold(cX);
        const XX = null === (MX = LX) || void 0 === MX ? void 0 : MX.release();
        XX && (0, hf.reportUnusedSeat)(XX, ho)
      }
    }

    function mL(XX, RX) {
      return XX.stack = RX.stack, XX
    }

    function vL(XX) {
      return XX.session ? (0, IX.s)(co, XX.session.gameNameWithVariation) : Promise.resolve()
    }

    function KL(XX, RX) {
      return (0, ER.s)(RX), new Promise(((CX, fX) => {
        const aX = () => {
          fX((0, ER.h)(RX))
        };
        RX.addEventListener("abort", aX, {
          once: !0
        }), XX.then((XX => {
          RX.removeEventListener("abort", aX), CX(XX)
        }), (XX => {
          RX.removeEventListener("abort", aX), fX(XX)
        }))
      }))
    }

    function qL() {
      lL(null)
    }

    function lL(XX) {
      var RX, CX, fX;
      (hd(null === XX ? "left" : "replaced"), function() {
        const XX = ji;
        null !== XX && zc(XX, "left")
      }(), null === uo || uo.left) || (uo.left = !0, null === (fX = (0, IX.h)()) || void 0 === fX || fX.socketLeft(), (0, hX.n)({
        websocketUrl: null
      }));
      Gi && (0, ER.k)(Gi, new DOMException("the join was left", "AbortError")), gL(null !== XX), null === (RX = Yo) || void 0 === RX || RX.leave();
      const aX = di;
      null !== XX && an.e.setGame(XX.game), HL(null, null !== (CX = null === XX || void 0 === XX ? void 0 : XX.controller) && void 0 !== CX ? CX : null), null === aX || void 0 === aX || aX.leave(), null === XX && (IL = !0, wL()), OL(0), (0, HR.g)()
    }

    function YL() {
      return null !== Ao && 0 !== (Ao.headerWord(pC.M.LoadSteps) & pC._.PlayerBound) && Td() && !NL.isShown()
    }

    function DL() {
      return performance.now() - xi >= OC.f
    }
    let IL = !1;

    function wL() {
      const XX = Ao;
      !IL || Ri || jL || (IL = !1, WL || null === XX || XX.isStopped || XX.releaseLeftGame())
    }

    function HL(XX, RX) {
      null !== RX && RX !== Gi && (eL = document.hidden), null === XX ? bL.end() : null === di && bL.join(YL), di = XX, Gi = RX, null === di && null === Gi || (IL = !1), null === di && null === Gi && an.e.setGame(void 0)
    }

    function sL(XX) {
      HL(XX, Gi)
    }

    function OL(XX) {
      const RX = Ao;
      return null !== tA && !WL && null !== RX && !RX.isStopped && (!!tA(RR.h, 0, (0, RR.y)(XX)) && (ai = !0, 0 === XX || Ri || od(RX, !1, "all"), !0))
    }

    function gL() {
      var XX, RX;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Qf.e)();
      const CX = null !== (XX = null === (RX = ui) || void 0 === RX ? void 0 : RX.overflow) && void 0 !== XX ? XX : null;
      ui = null, null !== CX && (0, hf.reportEventOverflow)(CX, ho)
    }

    function EL() {
      null !== di || null !== Gi ? qL() : Nc()
    }

    function tL(XX, RX) {
      console.warn(`${MA} the event buffer refused records in ${RX} frames (categories ${XX})`), WL || (null !== ui ? rL(ui, XX, RX) : null !== Gi && function(XX, RX, CX) {
        var fX;
        const aX = function(XX, RX) {
          return null === XX ? "drop" : XX.activated ? "keep" : 0 !== (RX & pC.A.NetSession) ? "fail" : "drop"
        }((null === (fX = Fi) || void 0 === fX ? void 0 : fX.join) === XX ? Fi : null, RX);
        "keep" === aX ? Ui = {
          mask: RX,
          frames: CX
        } : "fail" === aX && (0, ER.k)(XX, new Error("the join's net session was lost to an event overflow"))
      }(Gi, XX, RX))
    }

    function rL(XX, RX, CX) {
      const fX = XX.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      fX.frames += CX, fX.acks++, fX.mask |= RX;
      const aX = function(XX, RX, CX) {
        if (0 === (XX & pC.A.NetSession)) return "none";
        const fX = null !== RX.rejoinedAt && CX - RX.rejoinedAt < ja;
        return null === RX.rejoin || fX ? "fail" : "rejoin"
      }(RX, XX, performance.now());
      "none" !== aX && queueMicrotask((() => {
        if (ui !== XX) return;
        const RX = "rejoin" === aX && DL();
        fX.outcome = RX ? "rejoined" : "failed", Ac(function(XX, RX) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: XX,
            automaticallyReconnect: RX,
            requiresRefresh: !1
          }
        }(null !== XX.rejoin, RX), XX.rejoin, RX), qL(), RX && (Mi = performance.now())
      }))
    }

    function Xc() {
      uL && function(XX, RX) {
        let {
          mesh: CX,
          worldgen: fX,
          modelPool: aX
        } = XX;
        "landingPage" === RX ? (null === CX || void 0 === CX || CX.stopWorkers(), null === fX || void 0 === fX || fX.stopWorker(), null === aX || void 0 === aX || aX.stopWorkers()) : ((0, hR.g)(RX) || "inGame" === RX) && (null === CX || void 0 === CX || CX.restartWorkers(), null === aX || void 0 === aX || aX.startWorkers())
      }({
        mesh: Wo,
        worldgen: So,
        modelPool: xo
      }, hR.d.get("gameState"))
    }

    function Rc(XX) {
      jL = XX, SL && Cc(SL, XX), wL()
    }

    function Cc(XX, RX) {
      XX.style.visibility = RX ? "visible" : "hidden"
    }

    function fc(XX) {
      var RX;
      const CX = XX.roomName,
        fX = null !== (RX = XX.joinOptions.lobbyName) && void 0 !== RX ? RX : null;
      return () => {
        yL(CX, fX)
      }
    }

    function ac() {
      return CX.e(133).then((() => CX(55043))).then((XX => {
        let {
          invalidateGuestTrafficCode: RX
        } = XX;
        return RX()
      })).catch((XX => {
        console.warn(`${MA} the cached traffic code could not be dropped`, XX)
      }))
    }

    function nc(XX, RX, CX) {
      var aX, nX, AX;
      let oX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (WL) return;
      if ((null === (aX = ui) || void 0 === aX ? void 0 : aX.conn) !== XX) return void(null !== Gi && Ki.set(XX, {
        code: RX,
        reason: CX
      }));
      hd("lost");
      const iX = (null === (nX = hL) || void 0 === nX ? void 0 : nX.conn) !== XX,
        {
          rejoin: LX,
          game: cX,
          joinedAt: dX
        } = ui;
      gL(), Sc();
      const hX = (0, XR.d)(RX, (0, Ma.f)(XX));
      if (console.info(`${MA} the game's connection closed with code ${RX} (${null!==(AX=hX.name)&&void 0!==AX?AX:"unrecognised"})`), RX === fX.c.gameOrPluginKick.code || oX || (0, hf.reportDisconnect)(hX, ho, {
          closeReason: CX,
          sinceJoinedMs: performance.now() - dX,
          game: cX
        }), hX.requiresRefresh) {
        const XX = "outdatedVersion" === hX.name,
          CX = new Error(`the game's connection closed with code ${RX}`),
          fX = () => null === ui && null === Gi;
        return void Dd({
          site: hf.JOIN_SITE,
          error: CX,
          outdated: XX
        }, (() => {
          fX() && Ac(hX, null, !1)
        }), {
          stillWanted: fX
        })
      }
      const PX = hX.canReconnect ? LX : null,
        GX = null !== PX && (hX.automaticallyReconnect || iX && eL && "inactivity" === hX.name) && DL();
      Ac(hX, PX, GX)
    }

    function Ac(XX, RX, CX) {
      var fX;
      let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (zL) return;
      an.e.unwantedLeave(CX && null !== RX && 0 === ki.size), null === (fX = yi) || void 0 === fX || fX.abort();
      const nX = new AbortController;
      yi = nX;
      const AX = null === RX ? null : () => {
        nX.signal.aborted || (nX.abort(), RX())
      };
      if (CX && null !== AX) {
        xi = performance.now();
        const XX = new PC.e(OC.b, (() => {
          xi = performance.now(), AX()
        }));
        nX.signal.addEventListener("abort", (() => {
          XX.stop()
        }))
      }
      const oX = {
        code: XX.code,
        name: XX.name,
        reason: XX.reason,
        reasonKey: aX.reasonKey,
        reconnect: AX,
        reconnecting: CX,
        requiresRefresh: XX.requiresRefresh,
        canPlayAgain: aX.canPlayAgain
      };
      if (ki.size > 0)
        for (const LX of [...ki]) try {
          LX(oX)
        } catch (iX) {
          console.error(`${MA} an unwanted-leave listener threw`, iX)
        } else BR((0, WR.i)(XX, null !== AX, CX), nX.signal).then((RX => {
          RX && (null !== AX ? AX() : XX.requiresRefresh && (0, dR.j)())
        }))
    }
    const oc = {
      attachSocket: XX => Gc(XX),
      onConnection: XX => (qi.add(XX), () => {
        qi.delete(XX)
      }),
      sendRaw: (XX, RX) => {
        const CX = uo;
        return null !== CX && CX.conn === XX && Sd(CX, RX)
      },
      leaveRoom: OL,
      closeSocket: XX => {
        var RX;
        (null === (RX = uo) || void 0 === RX ? void 0 : RX.conn) === XX && Nc()
      },
      flushNet: ec
    };

    function ic(XX) {
      var RX;
      let {
        aux: CX,
        payload: fX
      } = XX;
      null === (RX = Ao) || void 0 === RX || RX.queueOptions(CX, fX)
    }

    function Lc(XX, RX) {
      ic(function(XX, RX) {
        return Sn = XX ? {
          preventMovement: RX
        } : null, XX ? zn(RX) : {
          aux: JC.ac.AdEnd,
          payload: jn
        }
      }(XX, RX))
    }

    function cc(XX) {
      var RX;
      ii = XX, null === (RX = Ao) || void 0 === RX || RX.setUiPrefs(XX)
    }

    function dc(XX, RX) {
      co.setMaster(XX, RX)
    }

    function hc(XX) {
      var RX;
      Li = XX, null === (RX = Ao) || void 0 === RX || RX.setEnvPrefs(XX)
    }

    function Pc(XX) {
      var RX;
      ci = XX, null === (RX = Ao) || void 0 === RX || RX.setLookPrefs(XX)
    }

    function Gc(XX) {
      var RX;
      let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(XX.url).origin,
        fX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (XX.readyState === WebSocket.CLOSING || XX.readyState === WebSocket.CLOSED) return console.warn(`${MA} a closing or closed socket can't be attached`), null;
      const aX = Ao;
      if (!aX || aX.isStopped) return console.warn(`${MA} no core is running to attach a socket to`), XX.close(), null;
      if (null === (0, IX.h)()) return console.warn(`${MA} the game has not started to attach a socket to`), XX.close(), null;
      if (so > JC.z) return console.warn(`${MA} this core has attached all the sockets it can; reload to play on`), XX.close(), null;
      if (ai && !Ri && (od(aX, !1, "all"), aX.isStopped || WL)) return XX.close(), null;
      Nc();
      const nX = so++;
      if (!Bc(aX, "open", nX, fX ? JC._b.Resume : 0)) return XX.close(), null;
      fX || wR.d.reset(), Fi = null === Gi ? null : {
        join: Gi,
        conn: nX,
        activated: !1
      }, XX.binaryType = "arraybuffer";
      const AX = new ff.b((() => {
          ! function(XX, RX) {
            if (uo !== RX || XX.isStopped || null === Tc(RX, YA)) return;
            RX.detach(), uo = null, Qc(XX, RX, YA, "", !0), RX.ws.close()
          }(aX, oX)
        })),
        oX = {
          ws: XX,
          conn: nX,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: fX,
          token: null,
          detach: () => {
            AX.dispose(), XX.removeEventListener("message", iX), XX.removeEventListener("open", LX), XX.removeEventListener("close", cX)
          }
        },
        iX = XX => {
          if (XX.data instanceof ArrayBuffer) {
            var RX;
            const CX = new Uint8Array(XX.data);
            AX.heard(), oX.token = null !== (RX = (0, af.b)(CX)) && void 0 !== RX ? RX : oX.token,
              function(XX, RX, CX) {
                kd(XX, (() => {
                  XX.rings.net.writeFrame(RX, CX) || XX.crash(DC.x, `a socket frame of ${CX.byteLength} bytes did not fit the net-in ring`)
                }));
                const fX = XX.rings.net.cursor >= lA;
                !qd() && (fX || XX.netWrittenSinceFrame >= qA) && od(XX, !1, document.hidden ? "all" : "budget");
                Yd(XX)
              }(aX, nX, CX)
          }
        },
        LX = () => {
          fX || (0, GX.u)("wasm_socket_open", performance.now());
          for (const RX of oX.pending.splice(0)) XX.send(RX);
          oX.pendingBytes = 0
        },
        cX = XX => {
          if (uo === oX && aX.rings.net.cursor > 0 && od(aX, !1, "all"), uo === oX) {
            if (oX.detach(), uo = null, Qc(aX, oX, XX.code, XX.reason) || bc(aX, oX)) return;
            Bc(aX, "close", nX), uc(nX, oX.left), nc(nX, XX.code, XX.reason)
          }
        };
      return XX.addEventListener("message", iX), XX.addEventListener("open", LX), XX.addEventListener("close", cX), uo = oX, null === (RX = (0, IX.h)()) || void 0 === RX || RX.socketAttached(nX), (0, hX.n)({
        websocketUrl: CX
      }), nX
    }

    function Nc() {
      const XX = uo;
      if (!XX) return;
      const RX = Ao,
        CX = XX.resume;
      CX && (ec(), uo !== XX) || (uo = null, XX.detach(), XX.ws.close(), null !== RX && (bc(RX, XX) || CX && Qc(RX, XX, DA)) || (null !== RX && Bc(RX, "close", XX.conn), uc(XX.conn, XX.left)))
    }

    function ec() {
      const XX = Ao;
      null !== XX && !XX.isStopped && !WL && !Ri && XX.rings.net.cursor > 0 && od(XX, !1, "all")
    }

    function bc(XX, RX) {
      var CX;
      if (!RX.resume) return !1;
      const fX = ji;
      return null !== fX && null !== RX.token && "" !== RX.token && (fX.pendingHold = {
        conn: RX.conn,
        token: `${fX.roomId}:${RX.token}`
      }), Bc(XX, "close", RX.conn), null === (CX = (0, IX.h)()) || void 0 === CX || CX.socketDetached(RX.conn), !0
    }

    function Qc(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const nX = Tc(RX, CX);
      if (null === nX) return !1;
      const {
        ii: AX,
        token: oX,
        game: iX,
        joinedAt: LX
      } = nX;
      if (!Bc(XX, "close", RX.conn, JC.E.Held)) return !0;
      console.warn(`${MA} the game's connection ${aX?"went silent":`dropped with code ${CX}`}, holding it`);
      const cX = {
        closeReason: fX,
        sinceJoinedMs: performance.now() - LX,
        game: iX
      };
      return (0, hf.reportDisconnect)((0, XR.d)(CX), ho, cX, aX ? "silent" : void 0), AX.heldConn = RX.conn, AX.dropCode = CX, AX.pendingHold = {
        conn: RX.conn,
        token: `${AX.roomId}:${oX}`
      }, Ri || od(XX, !1, "all"), !0
    }

    function Tc(XX, RX) {
      const CX = ji,
        aX = ui,
        nX = XX.token;
      return null === CX || null === aX || WL || XX.left || aX.conn !== XX.conn || null === nX || "" === nX ? null : (0, fX.g)(RX) && CX.resume.canHoldSeat() ? {
        ii: CX,
        token: nX,
        game: aX.game,
        joinedAt: aX.joinedAt
      } : null
    }

    function uc(XX, RX) {
      var CX;
      null === (CX = (0, IX.h)()) || void 0 === CX || CX.closeGame(XX), (0, un.c)().close(XX), RX || (0, hX.n)({
        websocketUrl: null
      })
    }

    function jc() {
      const XX = Vi;
      if (null === XX) return;
      const RX = (0, IX.h)();
      WL || null === RX || RX.tV(XX) ? Vi = null : performance.now() - ni.pause >= sA && (ni.pause = performance.now(), console.warn(`${MA} the cmd ring had no room for SetPaused(${XX}): written before the next frame`))
    }

    function Sc() {
      const XX = ji;
      ji = null, null === XX || void 0 === XX || XX.resume.dispose()
    }

    function zc(XX, RX) {
      var CX, fX;
      const {
        heldConn: aX
      } = XX, nX = XX.resume.resumingConn;
      XX.heldConn = 0, XX.pendingHold = null, ji === XX && (ji = null), "left" === RX ? XX.resume.leave() : XX.resume.dispose(), 0 === Bi || (null === (CX = uo) || void 0 === CX ? void 0 : CX.conn) !== Bi || "left" === RX && (null === (fX = di) || void 0 === fX ? void 0 : fX.conn) === Bi || pc(Bi), "gaveUp" === RX && 0 !== nX && pc(nX), 0 !== aX && "refused" !== RX && (console.info(`${MA} the game held through its drop ${"left"===RX?"was left":"is given up"}`), null === Ao || Ao.isStopped || Bc(Ao, "close", aX), uc(aX, !1))
    }

    function Wc(XX, RX) {
      const CX = RX.indexOf(":");
      return {
        roomId: CX < 0 ? XX.roomId : RX.slice(0, CX),
        roomToken: RX.slice(CX + 1)
      }
    }

    function Zc(XX) {
      (0, IC.logClientMeasurement)("join_preload", XX, {
        client: "wasm"
      })
    }

    function Jc(XX) {
      var RX;
      Si = XX;
      const CX = XX.replayOffer && Ji !== XX.conn;
      Zi = CX ? XX.conn : 0, zi = CX || Wi.has(XX.conn) ? 0 : XX.conn, xX.admitted(), XX.conn === Bi && (Bi = 0);
      const fX = ji;
      null !== fX && (null === (RX = ui) || void 0 === RX ? void 0 : RX.conn) === XX.conn && fX.resume.onInitialInfo(XX)
    }

    function pc(XX) {
      var RX;
      const CX = uo;
      (null === CX || void 0 === CX ? void 0 : CX.conn) === XX && (CX.left = !0, null === (RX = (0, IX.h)()) || void 0 === RX || RX.socketLeft(), (0, hX.n)({
        websocketUrl: null
      }), OL(XX) ? setTimeout((() => {
        uo === CX && Nc()
      }), RR.g) : Nc())
    }

    function Bc(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aX = !1;
      return kd(XX, (() => {
        const {
          net: nX
        } = XX.rings;
        aX = "open" === RX ? nX.writeOpen(CX, fX) : nX.writeClose(CX, fX), aX || XX.crash(DC.x, `a socket ${RX} did not fit the net-in ring`)
      })), aX
    }

    function Vc(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const aX = "noContext" === RX ? "noContext" : "blockedAfterLoss" === RX ? "graphicsLost" : XX;
      (0, hf.showUnsupported)(aX, "unsupported", CX, {
        ...fX,
        decline: RX
      })
    }
    const Mc = 1500;

    function Uc(XX) {
      return (0, lC.q)(XX) && Fc(XX)
    }

    function Fc(XX) {
      return 1 === XX.missing.length && XX.missing[0] === lC.e
    }
    const xc = "wasmNoContextWaited";

    function yc(XX, RX) {
      const CX = Fc(XX),
        fX = CX ? (0, lC.ib)() : "",
        aX = RX || (0, lC.Z)(fX) ? "blockedAfterLoss" : CX ? "noContext" : "unsupported",
        nX = `No WebGPU or WebGL2, and WebGL1 lacks ${XX.missing.join(", ")}`;
      return {
        decline: aX,
        detail: "" === fX ? nX : `${nX}; ${fX}`,
        details: {
          missing: XX.missing.join(",")
        },
        retries: "unsupported" !== aX && uL
      }
    }

    function kc(XX) {
      console.warn(`${MA} ${XX}: reloading once more onto the wasm client`), (0, Nn.o)(), (0, hf.flushCrashReports)(dR.e).then(dR.j, dR.j)
    }

    function mc() {
      return uL && "address" !== YR.x.reason
    }

    function vc(XX, RX, CX, fX) {
      return Ii(XX, RX, CX, fX)
    }

    function Kc() {
      null === si || null === Ao || Ao.isStopped || WL || null !== ko || null === tA || (ko = si(tA, Yc, Dc().follow))
    }

    function qc() {
      var XX, RX, CX;
      return null !== (XX = null === (RX = io) || void 0 === RX || null === (CX = RX.textures) || void 0 === CX ? void 0 : CX.files()) && void 0 !== XX ? XX : null
    }

    function lc(XX) {
      Dc().follow((RX => {
        null !== RX && Promise.all([Promise.all([CX.e(232), CX.e(54)]).then((() => CX(55064))), (0, Nn.T)()]).then((XX => {
          let [{
            followPagePackFiles: CX
          }, fX] = XX;
          const aX = null === fX || (0, lC.q)(fX) ? "webgl" : fX.backend;
          CX(RX, fn.f, aX, (XX => {
            fn.f.setPageFiles(XX)
          }), Yc)
        }), (RX => {
          console.warn(`${MA} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, RX), XX()
        }))
      }))
    }

    function Yc(XX, RX) {
      console.warn(`${MA} ${XX}`, RX)
    }

    function Dc() {
      return oo ??= new Bn({
        load: XX => Promise.all([CX.e(232), CX.e(67)]).then((() => CX(55068))).then((RX => {
          let {
            startPageTexturePackFeed: CX
          } = RX;
          return CX(Yc, XX)
        })),
        store: dC.g,
        Wd: XX => {
          eo.then((() => {
            (0, hf.reportTexturePackFeedLoadFailure)(XX, ho)
          }))
        }
      }), oo
    }
    const Ic = XX => Dc().follow(XX);

    function wc() {
      return Dc().loaded()
    }
    const Hc = function(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          aX = 0;
        return async function(nX, AX) {
          let oX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const iX = ++aX,
            LX = fX() + RX,
            cX = await
          function(XX, RX) {
            let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((fX => {
              const aX = setTimeout((() => {
                fX(null), XX.then((XX => {
                  null !== XX && (XX.joinedWithout(), CX(XX))
                }))
              }), RX);
              XX.then((XX => {
                clearTimeout(aX), fX(XX)
              }))
            }))
          }(XX(nX), RX, (XX => {
            iX === aX && oX() && AX(XX, fX() + RX).catch((XX => {
              CX("the texture pack step after the join failed", XX)
            }))
          }));
          return null === cX ? null : AX(cX, LX)
        }
      }((XX => (0, UR.j)(XX) ? Dc().request() : Dc().forJoin()), pn.c, Yc),
      sc = function(XX, RX) {
        let CX = !1;
        return {
          setGamePackConfirm: XX => {
            CX = null !== XX, RX(XX)
          },
          packStep: (RX, fX, aX) => XX(RX, fX, (() => CX && aX()))
        }
      }(Hc, (XX => {
        Dc().setGamePackConfirm(XX)
      }));

    function Oc(XX) {
      sc.setGamePackConfirm(XX)
    }

    function gc() {
      if (WL || null !== ri || null === Oi || null === ti) return;
      const {
        backend: XX,
        canvas: RX,
        fallbackReason: CX,
        adapterVendor: fX
      } = ti, aX = Oi;
      Oi = null;
      try {
        ri = aX({
          backend: XX,
          canvas: RX,
          fallbackReason: CX,
          adapterVendor: fX,
          joinedGame: () => WL ? null : di,
          canSend: () => !WL && null !== di && di.conn === zi,
          inGame: tc,
          shaderPackReach: () => {
            var XX, RX;
            return null !== (XX = null === (RX = Yo) || void 0 === RX ? void 0 : RX.reachInJoinedGame()) && void 0 !== XX ? XX : null
          },
          EN: () => mo,
          msaa: () => Ei > 1,
          writeCmd: (XX, RX, CX) => null !== tA && tA(XX, RX, CX),
          takeFailedMeshJobs: () => {
            var XX, RX;
            return null !== (XX = null === (RX = Wo) || void 0 === RX ? void 0 : RX.takeFailedMeshJobs()) && void 0 !== XX ? XX : 0
          },
          readLoadCounts: XX => {
            var RX, CX;
            return null !== (RX = null === (CX = Ao) || void 0 === CX ? void 0 : CX.readLoadCounts(XX)) && void 0 !== RX && RX
          },
          mainStalled: (XX, RX, CX, fX) => {
            (0, hf.reportMainStall)(XX, RX, CX, fX, ho)
          },
          HV: XX => {
            var RX, CX, fX;
            return null !== (RX = null === (CX = Di) || void 0 === CX || null === (fX = CX.HV) || void 0 === fX ? void 0 : fX.call(CX, XX)) && void 0 !== RX ? RX : -1
          }
        })
      } catch (nX) {
        console.error(`${MA} the frame telemetry didn't start`, nX)
      }
    }

    function Ec(XX, RX) {
      try {
        var CX, fX, aX;
        const nX = li && null !== (CX = null === (fX = Ao) || void 0 === fX || null === (aX = fX.lastHeader) || void 0 === aX ? void 0 : aX.renderPending) && void 0 !== CX ? CX : 0;
        (0, gf.f)(RX, XX, tc() && !(null !== Sn), nX)
      } catch (nX) {
        (0, gf.y)(), console.error(`${MA} the quality steps stopped`, nX)
      }
    }

    function tc() {
      return null !== di && hL === di && !WL
    }

    function rc(XX) {
      const RX = ri;
      ri = null;
      try {
        null === RX || void 0 === RX || RX.stop()
      } catch {}
      console.error(`${MA} the frame telemetry threw: it stops`, XX)
    }

    function Xd(XX) {
      var RX, CX, fX, aX;
      if ((0, un.c)().fire(XX), "message" === XX.type) {
        if (Ci++, XX.bA === JC.Jc.ERROR && null !== Gi) {
          var nX;
          const {
            text: RX,
            dropsCache: CX
          } = (0, XR.l)((new TextDecoder).decode(XX.payload));
          mi ||= CX, (null === (nX = Fi) || void 0 === nX ? void 0 : nX.conn) === XX.conn && (vi = RX)
        } else if (XX.bA === pC.sc.ResumeComplete) {
          var AX;
          Ji = XX.conn, XX.conn === Zi && (Zi = 0, zi = Wi.has(XX.conn) ? 0 : XX.conn), null === (AX = ji) || void 0 === AX || AX.resume.onResumeComplete(XX.conn)
        }
        return
      }
      XX.phase === JC.G.Left ? fi = XX.conn : XX.phase === JC.G.Activated && (null === (RX = Fi) || void 0 === RX ? void 0 : RX.conn) === XX.conn ? Fi.activated = !0 : XX.phase === JC.G.Resumed ? function(XX) {
        var RX, CX;
        Bi = XX;
        const fX = ji;
        if (null === fX || 0 === fX.heldConn || (null === (RX = uo) || void 0 === RX ? void 0 : RX.conn) !== XX || !uo.resume || null === ui) return;
        console.info(`${MA} the game resumed on conn ${XX}, waiting for its InitialInfo`);
        const aX = fX.heldConn;
        fX.heldConn = 0, uo.resume = !1, ui.conn = XX, (null === (CX = Qi) || void 0 === CX ? void 0 : CX.conn) === aX && (Qi = {
          conn: XX,
          info: Qi.info
        }), wR.d.apply({
          shopInfo: null,
          _shopVersion: FR.e
        })
      }(XX.conn) : XX.phase === JC.G.Held ? function(XX) {
        var RX;
        const CX = ji,
          fX = null !== (RX = null === CX || void 0 === CX ? void 0 : CX.pendingHold) && void 0 !== RX ? RX : null;
        if (null !== CX && null !== fX && fX.conn === XX) return CX.pendingHold = null, CX.heldConn = XX, Bi = 0, console.warn(`${MA} the core holds the game, reconnecting`), void CX.resume.onDropped(fX.token);
        if (XX === Bi) {
          Bi = 0;
          const RX = Ao;
          null === RX || RX.isStopped || (console.info(`${MA} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Bc(RX, "close", XX))
        }
      }(XX.conn) : XX.phase === JC.G.Closed && (null === (CX = ji) || void 0 === CX || null === (fX = CX.pendingHold) || void 0 === fX ? void 0 : fX.conn) === XX.conn && (ji.heldConn === XX.conn ? function(XX) {
        const RX = XX.heldConn,
          CX = XX.dropCode;
        zc(XX, "refused"), console.info(`${MA} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          uc(RX, !1), nc(RX, CX, "", !0)
        }))
      }(ji) : ji.pendingHold = null), XX.phase !== JC.G.Held && XX.phase !== JC.G.Left && XX.phase !== JC.G.Closed || (Wi.add(XX.conn), XX.conn === zi && (zi = 0));
      const oX = Object.keys(JC.G).find((RX => JC.G[RX] === XX.phase)),
        iX = 0 === XX.code ? "" : ` (code ${XX.code})`;
      console.info(`${MA} conn ${XX.conn}: ${null!==oX&&void 0!==oX?oX:XX.phase}${iX}, ${Ci} raw messages so far`), (null === (aX = di) || void 0 === aX ? void 0 : aX.conn) !== XX.conn || XX.phase !== JC.G.Left && XX.phase !== JC.G.Closed || sL(null), bi !== XX.conn || XX.phase !== JC.G.Left && XX.phase !== JC.G.Closed || (bi = null, null === di && null === Gi && an.e.setGame(void 0));
      for (const cX of [...qi]) try {
        cX(XX.conn, XX.phase, XX.code)
      } catch (LX) {
        (0, BC.i)(LX, `${MA} a connection listener threw`)
      }
    }
    const Rd = 9e4,
      Cd = 1e3;

    function fd() {
      (0, Nn.o)(), TL.forget(), null === di && null === Gi || (0, Wf.f)(), queueMicrotask((() => {
        try {
          Wd()
        } catch (XX) {
          console.warn(`${MA} stopping before the reload threw`, XX)
        }(0, hf.flushCrashReports)(dR.e).then(dR.j, dR.j)
      }))
    }

    function nd() {
      const XX = Ao;
      null === XX || XX.isStopped || null === uo || Ri || !XX.hasPendingCommands() || od(XX, !1, "budget")
    }

    function Ad(XX) {
      var RX;
      const CX = di;
      XX.persisted || null === CX || (null === (RX = uo) || void 0 === RX ? void 0 : RX.conn) !== CX.conn || uo.left || CX.leave()
    }

    function od(XX, RX, fX) {
      let aX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const nX = Ri;
      Ri = !0;
      try {
        const nX = XX.rings.net.cursor >= lA;
        nX && "all" !== fX && !document.hidden && pd("backlog", `a shown tab's net-in is ${XX.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(XX, RX, fX, aX) {
          var nX, AX, oX, iX;
          if (WL) return !1;
          if (kd(XX, cd), WL || XX.isStopped) return !1;
          ud() && wo("modelsIn");
          jc(), Oo = performance.now(), fi = null, ai = !1, (0, DX.F)(), null === (nX = Mo) || void 0 === nX || nX.beforeFrame(), ca(Oo, XX), (0, DX.A)(Oo, dd), Xi = !0;
          const LX = RX && Td();
          let cX;
          try {
            cX = XX.frame(Oo, LX, fX)
          } finally {
            Xi = !1
          }
          if (!cX) return !1;
          gi.observe(null !== (AX = null === (oX = XX.lastHeader) || void 0 === oX ? void 0 : oX.chunksCancelled) && void 0 !== AX ? AX : 0);
          const dX = XX.lastFrameKind,
            hX = (0, iC.e)(dX);
          (function(XX) {
            null !== wn && wn.afterFrame(performance.now(), XX)
          })(hX), null === (iX = XL) || void 0 === iX || iX.frame(XX, Oo, dX), RX && (GL = hX);
          hX && ((0, fC.e)(Oo), cL.frame(Oo), bL.end());
          if (null !== ri) try {
            ri.frameRan(XX, Oo, performance.now(), dX)
          } catch (NX) {
            rc(NX)
          }
          "drawn" === dX && Qd() && function() {
            for (const XX of [...Pn]) XX()
          }();
          XX.forEachNetOut(jd);
          const PX = uo;
          null !== fi && (null === PX || void 0 === PX ? void 0 : PX.conn) === fi && Sd(PX, RR.j);
          bd(XX),
            function(XX) {
              const RX = 0 !== (XX.headerWord(pC.M.LoadSteps) & pC._.JoinPreload);
              RX !== ei && (ei = RX, (0, hf.setCrashAdPreload)(RX), (0, Qf.X)())
            }(XX), RX && (! function(XX) {
              var RX, fX, aX;
              if (null === di || !Td()) return;
              const nX = XX.headerWord(pC.M.LoadSteps);
              null === LL || hL === di && !LL.frame(Oo, 0 !== (nX & pC.bb.TerrainDrawn)) || (LL = null);
              if (0 === (nX & pC._.PlayerBound)) return;
              const AX = XX.lastHeader,
                oX = !li || 0 === (null === AX || void 0 === AX ? void 0 : AX.renderPending);
              !aL && oX && (aL = !0, performance.mark(KA));
              if (hL === di) return;
              const iX = null !== (RX = null === AX || void 0 === AX ? void 0 : AX.firstView) && void 0 !== RX ? RX : JC.cb.NotYet;
              if (li && iX === JC.cb.NotYet) return;
              if (fL && (!0 !== (null === (fX = (0, IX.h)()) || void 0 === fX ? void 0 : fX.isSessionLive) || !oX)) return;
              var LX;
              hL = di, bL.shown(), li && null !== ui && function(XX, RX) {
                let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dC.k;
                const fX = Array.from(RX).filter(Ja).slice(0, Za);
                if ("" === XX || 0 === fX.length) return;
                const aX = Ba(CX).filter((RX => RX.game !== XX));
                CX.setItem(za, [{
                  game: XX,
                  codes: fX
                }, ...aX].slice(0, Wa))
              }(ui.game, null !== (LX = XX.firstViewTerrainCodes()) && void 0 !== LX ? LX : []);
              const cX = di;
              if (setTimeout((() => {
                  di === cX && (0, GX.o)()
                }), 0), null === (aX = Yo) || void 0 === aX || aX.playable(), function() {
                  clearTimeout(To), To = setTimeout((() => {
                    tc() && Kd((XX => {
                      let {
                        prefetchWorldgenWorker: RX
                      } = XX;
                      RX()
                    }))
                  }), EA)
                }(), fL) return;
              fL = !0, cL.shown(), performance.mark(vA), (0, mn.r)("render") && Promise.all([CX.e(91), CX.e(57)]).then((() => CX(5421))).then((XX => {
                let {
                  renderDebugPlayable: RX
                } = XX;
                RX()
              }), (XX => {
                console.warn("The render debug topic didn't load", XX)
              }));
              const dX = Math.round(performance.now()),
                hX = XX.readViewQueuedPrograms();
              null !== hX && (0, GX.u)("wasm_view_links", dX, (0, eX.Nb)(hX));
              const PX = null === iL || null === AL ? 0 : Math.max(0, AL - iL),
                NX = null === iL ? 0 : Math.max(0, dX - iL),
                bX = li ? XX.readFirstViewWait(PX, NX) : null;
              null !== bX && (0, GX.s)(bX);
              if (li && iX !== JC.cb.Drawn) {
                const RX = iX === JC.cb.HeldBackstop ? "held_draws" : "long",
                  {
                    cause: CX
                  } = Nd(XX);
                if (console.warn(`${MA} playable at ${dX} ms on the first view's ${RX} backstop, ${CX}: it wasn't drawn whole in time`), (0, GX.u)("wasm_view_backstop", dX, `${RX}:${CX}`), "long" === RX) {
                  var QX, TX;
                  const RX = null !== (QX = null === (TX = ui) || void 0 === TX ? void 0 : TX.game) && void 0 !== QX ? QX : "";
                  LL = new Zf.b((() => {
                    const {
                      cause: CX,
                      census: fX
                    } = Nd(XX);
                    (0, hf.reportFirstViewNoTerrain)(RX, CX, fX, ho), (0, lR.o)("noTerrain")
                  }))
                }
              } else console.info(`${MA} playable at ${dX} ms${li?"":" (no renderer)"}`);
              setTimeout(Hi, 0), (0, sR.h)().catch((XX => {
                console.error(`${MA} item sprites didn't load, so item particles show the missing texture`, XX)
              })), sa.b.warm()
            }(XX), hX && null !== di && 0 !== (XX.headerWord(pC.M.LoadSteps) & pC.bb.MeshLanded) && (PL = di), (0, Oa.l)(null !== di && PL === di && hL !== di), (0, Oa.p)(null !== di));
          (0, DC.P)(XX, {
            worldgen: So,
            mesh: Wo
          }),
          function(XX) {
            XX.forEachEvent(ha);
            for (const RX of da) try {
              (0, na.e)(RX)
            } catch (NX) {
              if ((0, BC.f)(NX)) {
                XX.crashOn(DC.o, NX);
                break
              }
              console.error(`${oa} an input action listener threw`, NX)
            }
            da.length = 0
          }(XX), aX && (0, oC.b)();
          return !XX.isStopped
        }(XX, RX, "all" === fX || nX, aX)
      } finally {
        Ri = nX, nX || (go = performance.now(), wL())
      }
    }

    function Ld(XX) {
      console.error(`${MA} a frame-start listener threw`, XX)
    }

    function cd() {
      var XX, RX, CX, fX;
      null === (XX = Fo) || void 0 === XX || XX.drain(tA, rA), null === (RX = vo) || void 0 === RX || RX.drain(tA), null === (CX = Ko) || void 0 === CX || CX.drain(performance.now()), wi(tA), null === (fX = ko) || void 0 === fX || fX.drain()
    }

    function dd(XX) {
      console.error(`${MA} a before-frame listener threw`, XX)
    }

    function hd(XX) {
      var RX, CX;
      const fX = Ao;
      if (null === fX) return;
      if (fX.isStopped || WL || (0, Nn.e)()) return void cL.shown();
      const aX = cL.end(XX, performance.now());
      if (null === aX) return;
      const {
        cause: nX,
        census: AX,
        loadSteps: oX
      } = Nd(fX), iX = {
        cause: nX,
        bound: 0 !== (oX & pC._.PlayerBound),
        preload: 0 !== (oX & pC._.JoinPreload),
        startupLoaded: Td(),
        renderPending: null !== (RX = null === (CX = fX.lastHeader) || void 0 === CX ? void 0 : CX.renderPending) && void 0 !== RX ? RX : 0,
        wait: fX.readFirstViewWait(0, 0),
        canvasEmpty: null !== ti && (0, Jf.i)(ti.canvas)
      };
      iX.bound && null === iX.wait && console.warn(`${MA} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, hf.reportFirstViewUnshown)(dL, aX, iX, AX, ho), "hidden" !== XX && "pagehide" !== XX || (0, hf.flushCrashReports)(dR.e)
    }

    function Pd() {
      document.hidden ? (eL = !0, hd("hidden")) : cL.pageShown(performance.now())
    }

    function Gd() {
      hd(document.hidden ? "hidden" : "pagehide")
    }

    function Nd(XX) {
      const RX = (0, IX.h)(),
        CX = (0, IX.t)(),
        fX = null === RX || null === CX ? null : CX.readDrawCensus(RX.api),
        aX = XX.headerWord(pC.M.LoadSteps);
      return {
        cause: (0, Zf.k)(aX, fX),
        census: fX,
        loadSteps: aX
      }
    }
    const ed = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function bd(XX) {
      var RX;
      if (fL) return;
      if (null === AL && Td() && (AL = performance.now()), null === di || 0 === (XX.headerWord(pC.M.LoadSteps) & pC._.PlayerBound) ? iL = null : iL ??= performance.now(), null === Gi && null === di) return;
      null === AL || oL || (oL = !0, (0, GX.u)("wasm_startup_loaded", AL));
      let CX = 0;
      null !== di ? CX = -1 : !0 === (null === (RX = Fi) || void 0 === RX ? void 0 : RX.activated) && (CX = ~pC.bb.TerrainDrawn);
      const fX = XX.headerWord(pC.M.LoadSteps) & CX & ~nL;
      if (0 === fX) return;
      nL |= fX;
      const aX = performance.now();
      var nX, AX, oX;
      0 !== (fX & pC.bb.PlayerChunk) && (cL.playerChunk(aX, document.hidden), dL = null !== (nX = null !== (AX = null === (oX = ui) || void 0 === oX ? void 0 : oX.game) && void 0 !== AX ? AX : Ni) && void 0 !== nX ? nX : "", (0, hf.warmCrashCounts)());
      for (const [iX, LX] of Object.entries(ed)) 0 !== (fX & pC.bb[iX]) && (0, GX.u)(LX, aX)
    }

    function Qd() {
      return li && Td()
    }

    function Td() {
      return qo && ud()
    }

    function ud() {
      return null === Fo || Fo.startupDone
    }

    function jd(XX, RX) {
      const CX = uo;
      (null === CX || void 0 === CX ? void 0 : CX.conn) === XX ? Sd(CX, RX) : oi++
    }

    function Sd(XX, RX) {
      const {
        ws: CX
      } = XX;
      return CX.readyState === WebSocket.OPEN ? (CX.send(RX), !0) : CX.readyState === WebSocket.CONNECTING && XX.pendingBytes + RX.byteLength <= HA ? (XX.pending.push(RX.slice()), XX.pendingBytes += RX.byteLength, !0) : (oi++, !1)
    }

    function zd() {
      return null !== di && Qd()
    }

    function Wd() {
      var XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX;
      WL = !0, NL.stop(), bL.end(), (0, Kn.endLookDebugTake)(), wn = null, Sc(), (0, DX.D)().unlockPointer(), (0, DX.C)(null), null === (XX = Uo) || void 0 === XX || XX(), Uo = null, null === (RX = (0, IX.t)()) || void 0 === RX || RX.followCursorAim(null), (0, oC.F)(), (0, IX.g)(), co.stop(), null === (CX = RL) || void 0 === CX || CX(), RL = null, null === (fX = CL) || void 0 === fX || fX(), CL = null, null === (aX = ri) || void 0 === aX || aX.stop(), ri = null, (0, pf.p)(null), null === (nX = jo) || void 0 === nX || nX(), jo = null, null === (AX = So) || void 0 === AX || AX.stop(), So = null, null === (oX = Wo) || void 0 === oX || oX.stop(), Wo = null, null !== (iX = io) && void 0 !== iX && null !== (LX = iX.textures) && void 0 !== LX && LX.assets && (0, Rn.l)(null), null === (cX = io) || void 0 === cX || cX.stop(), io = null, Lo = null;
      const bX = Zo;
      Zo = null, bX && (bX.stop(), yd(bX)), null === (dX = vo) || void 0 === dX || dX.dispose(), vo = null, null === (hX = Ko) || void 0 === hX || hX.dispose(), Ko = null, Fo = null, null === (PX = yo) || void 0 === PX || PX(), yo = null, null === (GX = Vo) || void 0 === GX || GX(), Vo = null, null !== ro && (clearTimeout(ro), ro = null), null === (NX = Mo) || void 0 === NX || NX.stop(), Mo = null, qL(), an.e.release(), Nc();
      const QX = ko;
      ko = null;
      try {
        null === QX || void 0 === QX || QX.dispose()
      } catch (TX) {
        console.warn(`${MA} the sky's images didn't release`, TX)
      }(0, ga.d)(null), null === (eX = ao) || void 0 === eX || eX.pagePreviews().endSession(null === (0, yR.s)())
    }

    function Zd(XX, RX) {
      var CX, fX;
      const aX = null !== (CX = null === (fX = Zo) || void 0 === fX ? void 0 : fX.details()) && void 0 !== CX ? CX : {},
        nX = XX.site === FA || XX.site === xA || XX.site === hf.RENDER_RELOAD_SITE || XX.site === yA ? XX.error instanceof WebAssembly.RuntimeError || XX.error instanceof mC.b : !(0, lC.r)(XX.error) && (0, DC.K)(XX);
      nX && XX.error instanceof Error && (0, yR.R)(XX.error);
      const AX = nX || XX.site === DC.B ? (0, hf.readTrap)(XX.error) : null,
        oX = null !== AX && (0, MC.f)(AX.kind, AX.refusedBytes) ? AX.refusedBytes : 0,
        iX = (0, Af.k)(),
        LX = null === Jo ? (0, Ia.l)(function() {
          try {
            return (0, yR.y)().buffer.byteLength
          } catch {
            return 0
          }
        }(), oX, iX) : Jo.ceilingMayRefuse(oX, iX),
        cX = oX > 0 && !LX && mc() && !(0, Nn.e)() ? (0, Af.o)() : void 0;
      var dX;
      if (Wd(), (0, Nn.e)()) return TL.releaseNow(), console.warn(`${MA} the session stopped at ${XX.site} as the page reloads`, XX.error), void((0, lC.r)(XX.error) || (null === (dX = XX.header) || void 0 === dX ? void 0 : dX.lastError) === JC.L.CoreBusy || (0, hf.reportStoppedCore)(XX, RX, AX, {
        memoryDetails: aX,
        memoryStep: cX
      }));
      (0, hf.showCrash)(XX, RX, AX, {
        memoryDetails: aX,
        memoryStep: cX
      })
    }

    function Jd(XX) {
      var RX, CX;
      let {
        text: fX,
        reload: aX,
        stillBlocked: nX
      } = XX;
      if (zL) return;
      zL = !0, (0, Qf.mb)(), null === (RX = yi) || void 0 === RX || RX.abort(), yi = null, an.e.release();
      const AX = uL ? null !== (CX = fX.cancel) && void 0 !== CX ? CX : "general:back" : null;
      !async function(XX, RX, CX) {
        let fX = XX;
        for (; await BR(fX) && RX;) {
          if (null === CX || hC(!1) || hC(!0)) return void(0, dR.j)();
          fX = CX
        }
        uL && (0, dR.i)("/")
      }({
        ...fX,
        cancel: AX
      }, aX, null === nX ? null : {
        ...nX,
        cancel: AX
      })
    }

    function pd(XX, RX) {
      const CX = performance.now();
      return !(CX - ni[XX] < sA) && (ni[XX] = CX, console.warn(`${MA} ${RX}`), !0)
    }

    function Bd(XX) {
      const {
        input: RX,
        net: CX,
        worker: fX
      } = XX.rings, aX = XX.optionsDropped, nX = RX.dropped + aX + CX.dropped + fX.dropped + oi;
      nX !== Ai && pd("dropped", `${nX} records dropped so far (input ${RX.dropped}, options ${aX}, net ${CX.dropped}, worker ${fX.dropped}, net-out ${oi})`) && (Ai = nX)
    }

    function Vd() {
      var XX, RX;
      const CX = (0, bf.e)();
      if (null === CX) return null;
      const fX = (0, zf.n)(CX);
      return {
        ...fX,
        horizontal: Math.min(fX.horizontal, null !== (XX = null === (RX = Zo) || void 0 === RX ? void 0 : RX.shedDistanceInUse()) && void 0 !== XX ? XX : 1 / 0)
      }
    }
    const Md = new WeakSet;

    function Ud(XX) {
      var RX, CX;
      return {
        samples: li ? Ei : null,
        sunShadows: XX,
        renderDistance: null !== (RX = null === (CX = Vd()) || void 0 === CX ? void 0 : CX.horizontal) && void 0 !== RX ? RX : null
      }
    }

    function Fd(XX) {
      Ni = XX, (0, Qf.X)()
    }

    function xd() {
      var XX, RX, CX;
      const fX = Vd();
      return {
        ...null === (XX = Zo) || void 0 === XX ? void 0 : XX.pageKillSnapshot(),
        renderDistance: null !== (RX = null === fX || void 0 === fX ? void 0 : fX.horizontal) && void 0 !== RX ? RX : null,
        renderDistanceVertical: null !== (CX = null === fX || void 0 === fX ? void 0 : fX.vertical) && void 0 !== CX ? CX : null,
        chunkCap: po,
        budgetBasis: Bo,
        renderBackend: (0, Nn.H)(),
        adPreload: ei,
        ...(0, Tf.d)(Ni)
      }
    }

    function yd(XX) {
      var RX;
      console.info(`${MA} wasm memory at the session's end`, XX.details());
      const {
        wasmMainMiB: CX,
        wasmWorkersMiB: fX,
        peakStoredChunks: aX
      } = XX.pageKillSnapshot(), nX = navigator.deviceMemory;
      (0, IC.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: CX,
        wasmWorkersMiB: fX,
        peakStoredChunks: aX
      }, {
        client: "wasm",
        renderBackend: null !== (RX = (0, Nn.H)()) && void 0 !== RX ? RX : "none",
        os: (0, uf.getOperatingSystem)(),
        deviceMemory: String(null !== nX && void 0 !== nX ? nX : "unreported")
      })
    }

    function kd(XX, RX) {
      if (!XX.isStopped) try {
        RX()
      } catch (CX) {
        XX.crash(DC.C, CX)
      }
    }

    function md() {
      return zo ??= CX.e(84).then((() => CX(55076))).catch((XX => {
        throw zo = null, XX
      })), zo
    }
    async function vd() {
      const {
        createWorldgenWorker: XX,
        worldgenWorkerReady: RX
      } = await md();
      return await RX(), XX
    }

    function Kd(XX) {
      var RX;
      null === (RX = zo) || void 0 === RX || RX.then(XX, (() => {}))
    }

    function qd() {
      return performance.now() - Math.max(go, Eo) >= OA
    }

    function ld(XX) {
      const RX = document.hidden || to ? "all" : "budget";
      to = !0;
      const CX = od(XX, !1, RX);
      var fX;
      CX && (Bd(XX), null === (fX = Zo) || void 0 === fX || fX.afterFrame());
      return CX
    }

    function Yd(XX) {
      XX.isStopped || 0 === XX.rings.net.cursor || qd() && !ld(XX) || XX.rings.net.cursor > 0 && performance.now() - Eo >= OA / 2 && function(XX) {
        ro ??= setTimeout((() => {
          ro = null, Yd(XX)
        }), OA)
      }(XX)
    }

    function Dd(XX, RX) {
      return async function(XX, RX, CX) {
        let {
          stop: fX,
          stillWanted: aX,
          beforeReload: nX
        } = CX;
        const AX = await (0, Sa.g)(XX, {
          stillWanted: aX,
          beforeReload: async () => {
            fX(), await Promise.all([(0, hf.flushCrashReports)(dR.e), null === nX || void 0 === nX ? void 0 : nX()])
          },
          reload: dR.j
        });
        return AX || RX(), AX
      }(XX, RX, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Wd
      })
    }
    let Id = !1;

    function wd() {
      return Id = !0, async function(XX, RX, fX) {
        const {
          gamePackSource: aX
        } = await CX.e(132).then((() => CX(43052)));
        await sc.packStep(XX, ((CX, fX) => CX.packForGame(XX, aX(RX), fX)), fX)
      }(...arguments)
    }

    function Hd(XX) {
      ! function(XX, RX) {
        XX((XX => {
          null === XX || void 0 === XX || XX.subscribe((XX => {
            let {
              pack: CX,
              gameSource: fX
            } = XX;
            RX(null === fX || null === CX ? null : {
              pack: CX,
              source: "" === fX ? null : fX
            })
          }))
        }))
      }(Ic, XX)
    }
    let sd = !1,
      Od = null,
      gd = !1,
      Ed = !1;

    function td() {
      var XX;
      sd || (sd = !0, JR = (XX, RX) => (0, bR.z)(QR.d.get().getCurrentLanguageCode(), XX, RX), UL("play", LR), (0, hX.k)(new ch), oX.gameBridge.attach(rX), ah().catch((() => {})), (0, IX.u)((XX => {
        jR(XX.setTextHost)
      })), XX = Rh, ki.add(XX), function(XX) {
        for (const RX of Do) XX(RX);
        Io.add(XX)
      }((XX => {
        Xh(rd[XX])
      })))
    }
    const rd = {
      booted: nX.l.INITIALISE_NOA,
      texturesIn: nX.l.REGISTRATION,
      modelsIn: nX.l.SETUP_LIFEFORMS
    };

    function Xh(XX) {
      iX.j.ed("matchmakeAndPlayStepCompleted", {
        step: XX,
        totalSubSteps: 1
      })
    }

    function Rh(XX) {
      if (!gd) return;
      const {
        gameNameWithVariation: RX,
        lobbyName: CX
      } = (0, hX.b)();
      if (XX.code === fX.c.serverUpdating.code) return (new ch).leaveLive(), void fh(RX, CX);
      vX.b.leftGame(RX, XX.code), iX.j.ed("unwantedLeftGame", {
        reason: Ch(XX),
        requiresRefresh: XX.requiresRefresh,
        canReconnect: null !== XX.reconnect,
        automaticallyReconnect: XX.reconnecting,
        canPlayAgain: XX.canPlayAgain,
        gameNameWithVariation: RX,
        lobbyName: CX
      }), (new ch).leaveLive()
    }

    function Ch(XX) {
      return null !== XX.reasonKey ? {
        translationKey: XX.reasonKey
      } : "gameOrPluginKick" === XX.name ? (0, VR.d)(XX.reason) : `You have disconnected from the server.\n${XX.reason}`
    }

    function fh(XX, RX) {
      var fX;
      fX = (0, LX.B)(XX, RX), Promise.resolve().then((() => CX(1665))).then((XX => {
        let {
          navigatePreserveSearch: RX
        } = XX;
        RX(fX)
      })).catch((XX => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", XX), (0, dR.i)(fX)
      }))
    }

    function ah() {
      return Od ??= Promise.all([CX.e(85), CX.e(89), CX.e(86), CX.e(87), CX.e(88), CX.e(105), CX.e(102), CX.e(307), CX.e(127), CX.e(281), CX.e(255), CX.e(247), CX.e(55)]).then((() => CX(43017))).then((XX => {
        try {
          XX.attachPlayGameSources()
        } catch (RX) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", RX),
            function(XX) {
              eo.then((RX => {
                null === RX || RX.isStopped || WL ? console.warn(`${MA} the play sources threw as they attached, after the client stopped`, XX) : Zd({
                  site: yA,
                  error: XX,
                  header: null
                }, ho)
              }))
            }(RX), RX
        }
      }), (XX => {
        throw Od = null, new IX.c(XX)
      })), Od
    }
    async function nh(XX, RX) {
      td(), Id = !0, gd = !0;
      let CX = {
          place: XX.place,
          matchedAt: XX.matchedAt
        },
        AX = XX.place.gameNameWithVariation;
      const oX = (0, dX.e)();
      let iX = null;
      const LX = await kL({
        matchmake: async () => {
          let RX = CX;
          if (CX = null, null === RX) {
            const CX = await XX.rematch();
            if (CX.isError()) throw iX = CX.asError().forward(), new Error(CX.asError().message);
            RX = {
              place: CX.getValue(),
              matchedAt: performance.now()
            }
          }
          AX = RX.place.gameNameWithVariation, await (0, NX.e)();
          return {
            target: await (0, fR.f)(XX.userContext, RX.place, wc(), oX),
            matchedAt: RX.matchedAt,
            freshMs: fR.e
          }
        },
        pageReady: ah,
        onFailure: (XX, RX) => {
          null === iX && function(XX, RX) {
            (0, hf.reportPageJoinFailure)(XX, ho, RX)
          }(XX, {
            sinceJoinStartMs: RX,
            game: AX
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => XX.userContext.invalidateTrafficCode(),
        signal: RX
      });
      switch (LX.kind) {
        case "joined":
          if (oX) {
            setTimeout((() => {
              xX.ready()
            }), 0);
            const {
              game: XX
            } = LX;
            (0, dX.k)((() => {
              XX.endJoinAd() && ((0, GX.p)(), xX.adEnded())
            }))
          }
          return Ed || (Ed = !0, (0, kX.b)()), gd ? (Xh(nX.l.CONNECT_TO_GAME_SERVER), Xh(nX.l.SHADER_PACK), function() {
            var XX, RX;
            return null !== (XX = null === (RX = Yo) || void 0 === RX ? void 0 : RX.runsInJoinedGame()) && void 0 !== XX && XX
          }() && (0, yX.g)(XX.userContext, AX).catch((XX => {
            console.error("Failed to report the shader pack session", XX)
          })), function() {
            const XX = function() {
              var XX, RX;
              return null !== (XX = null === (RX = Yo) || void 0 === RX ? void 0 : RX.couldntRunInJoinedGame()) && void 0 !== XX ? XX : null
            }();
            null !== XX && (0, yX.c)(XX)
          }(), aX.d.value(void 0)) : Lh("The server ended the game as it joined");
        case "failed":
          if (!LX.reloading) {
            if (null !== iX) return iX;
            if ((LX.error instanceof RR.n || LX.error instanceof RR.e) && LX.error.code === fX.c.serverUpdating.code) {
              if (RX.aborted) return Lh("Left the game while it loaded");
              const {
                gameNameWithVariation: XX,
                lobbyName: CX
              } = (0, hX.b)();
              return fh(XX, CX), Lh("The server is updating")
            }
            return LX.error instanceof cR.d ? aX.d.errorWithCode(LX.error.messageKey, nX.l.SHADER_PACK, {
              severity: "medium"
            }) : aX.d.errorWithCode(function(XX) {
              if (XX instanceof RR.u || XX instanceof lX.g) return XX.message;
              if (Ah(XX)) return (0, XR.h)(XX.code, XX.serverText);
              return XR.c
            }(LX.error), nX.l.CONNECT_TO_GAME_SERVER, {
              error: oh(LX.error) ? LX.error : void 0,
              severity: ih(LX.error),
              gameServerUnreachable: (0, CR.b)(LX.error),
              joinFailure: (0, CR.g)(LX.error),
              rematch: (0, KX.c)(LX.error),
              gameRefused: (0, qX.c)(LX.error)
            })
          }
          return Lh("Reloading into the new build");
        case "stopped":
          return Lh("The game client stopped, and shows why");
        case "MX":
          return Lh("Left the game while it loaded")
      }
    }

    function Ah(XX) {
      return XX instanceof RR.n || XX instanceof RR.e && "attach" !== XX.stage
    }

    function oh(XX) {
      return !(XX instanceof RR.u) && !Ah(XX) && void 0 === (0, CR.b)(XX)
    }

    function ih(XX) {
      return Ah(XX) ? XX instanceof RR.e && (0, XR.d)(XX.code).requiresRefresh ? "medium" : "low" : oh(XX) || XX instanceof RR.u ? "medium" : "low"
    }

    function Lh(XX) {
      return aX.d.errorWithCode(XX, nX.l.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        MX: !0
      })
    }
    class ch {
      leave(XX) {
        if ((0, YX.d)()) {
          var RX, CX;
          if ((0, AX.d)()) return;
          (0, PX.d)(!0 === (null === (RX = (0, YX.l)()) || void 0 === RX || null === (CX = RX.currentViewer) || void 0 === CX ? void 0 : CX.unsavedChanges), XX)
        } else this.leaveLive()
      }
      leaveLive() {
        var XX;
        Id && (null === (XX = wc()) || void 0 === XX || XX.endGamePack());
        if (!gd) return;
        gd = !1, (0, mX.f)();
        try {
          var RX;
          null === (RX = (0, IX.t)()) || void 0 === RX || RX.clearWasmCameraScreen()
        } catch (fX) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", fX)
        }
        const {
          gameNameWithVariation: CX
        } = (0, hX.b)();
        try {
          EL()
        } finally {
          (0, hX.n)({
            websocketUrl: null
          }), iX.j.ed("leaveGame", {
            gameNameWithVariation: CX
          }), (0, cX.S)()
        }
      }
      isReplay() {
        return (0, YX.d)()
      }
    }
  },
  42955: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      f: () => fX,
      i: () => oX,
      m: () => AX
    });
    const fX = 12e4,
      aX = 3e4,
      nX = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: XX => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", XX), () => {
          document.removeEventListener("visibilitychange", XX)
        })
      };

    function AX(XX) {
      return `it sent no start within ${Math.round(XX)} ms`
    }
    class oX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nX;
        this.timeoutMs = XX, this.onTimeout = RX, this.now = CX, this.visibility = fX, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = fX.listen((() => {
          this.onVisibility()
        })), fX.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const XX = this.step;
        return null === XX ? 0 : Math.min(this.now() - XX.at, XX.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const XX = this.timeoutMs - this.counted;
        if (XX <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const RX = Math.min(XX, 5e3);
        this.step = {
          at: this.now(),
          ms: RX
        }, this.arm(RX, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(XX, RX) {
        this.timer = setTimeout((() => {
          this.timer = null, RX()
        }), XX)
      }
    }
  },
  41403: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX
    });
    var fX = CX(395),
      aX = CX(1157);
    const nX = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      AX = new Set(["creativeFlat", "skyGrid"]);

    function oX(XX) {
      const RX = (0, fX.jc)(XX);
      return "greenville" === RX ? !(0, fX.hc)(XX) : "classic" !== RX ? nX.has(RX) : !(0, aX.j)(XX) && !AX.has((0, fX.hc)(XX))
    }
  },
  39240: (XX, RX, CX) => {
    function fX(XX) {
      return "string" !== typeof XX || 2 !== XX.length && ":" !== XX[2] ? null : XX[0] + XX[1]
    }
    CX.d(RX, {
      c: () => eX,
      f: () => SX,
      g: () => jX,
      k: () => zX,
      l: () => oX,
      m: () => AX,
      q: () => nX,
      t: () => iX,
      v: () => bX,
      y: () => NX
    });
    const aX = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function nX(XX) {
      if (function(XX) {
          for (let RX = 0; RX < aX.length; RX++)
            if (XX === aX[RX]) return !0;
          return !1
        }(XX)) return !1;
      const RX = fX(XX);
      return "op" === RX || "ep" === RX || "wi" === RX || "pp" === RX || "fp:call" === XX || "fp:t" === XX
    }

    function AX(XX) {
      return "fp" === fX(XX) && !nX(XX)
    }

    function oX(XX) {
      if ("string" !== typeof XX) return !1;
      return "o" === XX[0] && "p" === XX[1] && (2 === XX.length || ":" === XX[2]) || "fp:call" === XX || "2" === XX || "t" === XX || "a" === XX
    }

    function iX(XX, RX) {
      return `~${function(XX){return XX.length<2?XX:":"===XX[1]?XX[0]:XX[0]+XX[1]}(RX)}~${XX}`
    }
    const LX = 200;

    function cX(XX) {
      let RX = XX.length - 1;
      for (let CX = 0; CX < 2; CX++) {
        const CX = RX;
        for (; RX >= 0 && XX[RX] >= "0" && XX[RX] <= "9";) RX--;
        if (RX < 0 || RX === CX || ":" !== XX[RX]) return -1;
        RX--
      }
      return RX + 1
    }

    function dX(XX) {
      return "unknown" === XX || cX(XX) >= 0
    }

    function hX(XX, RX) {
      return XX[RX] >= "\ud800" && XX[RX] <= "\udbff" && RX + 1 < XX.length && XX[RX + 1] >= "\udc00" && XX[RX + 1] <= "\udfff" ? 2 : 1
    }

    function PX(XX, RX, CX) {
      return 2 === CX ? 4 : XX[RX] <= "\x7f" ? 1 : XX[RX] <= "\u07ff" ? 2 : 3
    }

    function GX(XX, RX, CX) {
      let fX = 0;
      for (; fX < RX;) {
        const RX = hX(XX, fX),
          aX = PX(XX, fX, RX);
        if (aX > CX) break;
        CX -= aX, fX += RX
      }
      return fX
    }

    function NX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof XX || XX.length > LX || !dX(XX)) return "t";
      let CX = 2;
      for (let oX = 0; oX < XX.length;) {
        const RX = hX(XX, oX);
        CX += PX(XX, oX, RX), oX += RX
      }
      if (CX <= RX) return `t ${XX}`;
      const fX = cX(XX),
        aX = RX - 2 - (XX.length - fX);
      if (aX < 0) return "t";
      const nX = GX(XX, fX, aX);
      let AX = "t ";
      for (let oX = 0; oX < nX; oX++) AX += XX[oX];
      for (let oX = fX; oX < XX.length; oX++) AX += XX[oX];
      return AX
    }
    const eX = 62;

    function bX(XX) {
      let RX = "so:";
      const CX = GX(XX, XX.length, eX - RX.length);
      for (let fX = 0; fX < CX; fX++) RX += XX[fX];
      return RX
    }
    const QX = "BABYLON ",
      TX = "DECODE ",
      uX = "BABYLON@ ";

    function jX(XX) {
      return bX(QX + XX)
    }

    function SX(XX, RX) {
      return bX(uX + XX + " " + RX)
    }

    function zX(XX) {
      return bX(TX + XX)
    }
  },
  42886: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    const fX = {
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
  40333: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    var fX = CX(2471);
    const aX = ["none", "idle", "now"];

    function nX() {
      const XX = () => (0, fX.D)();
      return {
        memoryBytes: () => (0, fX.y)().buffer.byteLength,
        reserveUpFront: RX => XX().Ed(RX),
        reserveAhead: RX => XX().ec(RX),
        setCeiling: RX => {
          XX().td(RX)
        },
        lowWater: () => aX[XX().cc()] ?? "none",
        stats: () => function(XX) {
          const RX = new Uint32Array((0, fX.y)().buffer, XX, 17),
            CX = XX => RX[XX] ?? 0,
            aX = XX => ({
              upFront: CX(XX),
              ahead: CX(XX + 1),
              onDemandInFrame: CX(XX + 2),
              onDemand: CX(XX + 3)
            });
          return {
            memoryBytes: CX(0),
            initialBytes: CX(1),
            liveBytes: CX(2),
            peakLiveBytes: CX(3),
            headroomBytes: CX(4),
            unusedBytes: CX(5),
            ceilingBytes: CX(6),
            reservesRefused: CX(7),
            grows: aX(8),
            grownBytes: aX(12),
            allocationsRefused: CX(16)
          }
        }(XX().rd()),
        takeBallast: () => XX().Xh(),
        takePressure: () => XX().Rh()
      }
    }
  },
  5929: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => hX,
      d: () => oX,
      e: () => AX,
      g: () => fX,
      i: () => NX,
      j: () => dX,
      n: () => aX,
      q: () => nX,
      u: () => LX,
      y: () => cX
    });
    const fX = 5;

    function aX(XX) {
      return XX === fX
    }

    function nX(XX) {
      return [...XX.features]
    }
    const AX = 262144,
      oX = 256,
      iX = 256;

    function LX(XX) {
      if ("object" !== typeof XX || null === XX || Array.isArray(XX)) return "The pack has no files.";
      const RX = [];
      for (const [CX, fX] of Object.entries(XX)) {
        if ("string" !== typeof fX) return `${CX} isn't text.`;
        RX.push({
          path: CX,
          source: fX
        })
      }
      return RX.sort(((XX, RX) => dX(XX.path, RX.path))),
        function(XX) {
          if (0 === XX.length) return "The pack has no .wgsl files.";
          if (XX.length > oX) return `The pack has more than ${oX} .wgsl files.`;
          const RX = new Set;
          for (const {
              path: CX
            }
            of XX) {
            const XX = PX(CX);
            if (null !== XX) return XX;
            if (RX.has(CX)) return `The pack has two files at ${CX}.`;
            RX.add(CX)
          }
          return hX(XX) > AX ? `The pack's .wgsl files are over ${AX/1024} KB in total.` : null
        }(RX) ?? RX
    }

    function cX(XX) {
      const RX = {};
      for (const CX of XX) RX[CX.path] = CX.source;
      return RX
    }

    function dX(XX, RX) {
      return XX < RX ? -1 : XX > RX ? 1 : 0
    }

    function hX(XX) {
      const RX = new TextEncoder;
      let CX = 0;
      for (const {
          source: fX
        }
        of XX) CX += RX.encode(fX).byteLength;
      return CX
    }

    function PX(XX) {
      if (!XX.toLowerCase().endsWith(".wgsl")) return `${XX} isn't a .wgsl file.`;
      if (XX.length > iX) return `A file path is over ${iX} characters.`;
      if (XX.includes("\\") || /[\u0000-\u001f]/.test(XX)) return `${XX} isn't a valid file path.`;
      return XX.split("/").some((XX => "" === XX || "." === XX || ".." === XX)) ? `${XX} isn't a valid file path.` : null
    }
    const GX = /^(.*)\[rot\[([1-4])$/;

    function NX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const fX = new Map;
      RX.forEach(((XX, RX) => {
        let {
          numAnimStates: CX,
          animStartIdx: aX
        } = XX;
        for (let nX = 1; nX < CX; nX++) fX.set(aX + nX - 1, RX)
      }));
      const aX = Object.entries(XX),
        nX = new Map;
      for (const [NX, eX] of aX) {
        const XX = GX.exec(NX);
        "1" === XX?.[2] && nX.set(XX[1], eX + 1)
      }
      const AX = XX => {
          const RX = GX.exec(XX);
          return RX && nX.has(RX[1]) ? {
            root: RX[1],
            rotation: Number(RX[2]) - 1
          } : null
        },
        oX = new Set(aX.map((XX => {
          let [RX] = XX;
          return AX(RX)?.root ?? RX
        }))),
        iX = (XX, CX) => {
          const fX = XX.replace(/_?0$/, "");
          return (RX[CX]?.numAnimStates ?? 0) > 1 && !oX.has(fX) ? fX : XX
        },
        LX = new Map;
      for (const [GX, NX] of aX) LX.set(NX, iX(AX(GX)?.root ?? GX, NX));
      const cX = aX.reduce(((XX, RX) => {
          let [, CX] = RX;
          return Math.max(XX, CX + 1)
        }), 0),
        dX = Array.from({
          length: cX
        }, ((XX, RX) => ({
          id: RX + 1,
          rotation: 0
        }))),
        hX = new Map,
        PX = new Map;
      for (const [GX, NX] of aX) {
        const XX = AX(GX),
          RX = fX.get(NX);
        if (void 0 !== RX) {
          const CX = LX.get(RX);
          PX.set(GX, {
            name: GX,
            texture: CX,
            kind: "frame"
          }), XX && !PX.has(XX.root) && PX.set(XX.root, {
            name: XX.root,
            texture: CX,
            kind: "frame"
          });
          continue
        }
        const CX = LX.get(NX),
          aX = XX?.root ?? GX;
        if (CX !== aX && PX.set(aX, {
            name: aX,
            texture: CX,
            kind: "frame"
          }), XX) {
          const RX = nX.get(XX.root);
          dX[NX] = {
            id: RX,
            rotation: XX.rotation
          }, hX.set(CX, RX), PX.set(GX, {
            name: GX,
            texture: CX,
            kind: "rotation"
          })
        } else hX.set(CX, NX + 1)
      }
      for (const GX of hX.keys()) PX.delete(GX);
      for (const [GX, NX] of CX) {
        const XX = hX.get(NX);
        void 0 === XX || hX.has(GX) || (hX.set(GX, XX), PX.delete(GX))
      }
      return {
        named: [...hX].sort(((XX, RX) => {
          let [CX] = XX, [fX] = RX;
          return CX < fX ? -1 : CX > fX ? 1 : 0
        })).map((XX => {
          let [RX, CX] = XX;
          return {
            name: RX,
            id: CX
          }
        })),
        aliases: [...PX.values()],
        layers: dX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);