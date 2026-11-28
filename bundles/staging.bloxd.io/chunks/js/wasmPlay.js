export const id = 76;
export const ids = [76, 138, 139, 159];
export const modules = {
  41375: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ,
      h: () => sJ
    });
    const eJ = "The world isn't loaded, so no blocks can be seen.",
      sJ = "The world isn't loaded, so nothing in it can be seen."
  },
  5551: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => iJ
    });
    var eJ = cJ(16),
      sJ = cJ(18),
      nJ = cJ(1325),
      WJ = cJ(4010);
    const PJ = 3e4,
      xJ = 1e3;

    function FJ() {
      return "visible" === document.visibilityState && "inGame" === eJ.d.get("gameState") && (0, nJ.w)()
    }

    function iJ(JJ, ZJ) {
      (0, WJ.t)() || function(JJ, ZJ, cJ) {
        let eJ = 0;
        const sJ = setInterval((() => {
          ZJ() && (eJ += xJ, eJ >= JJ && (clearInterval(sJ), cJ()))
        }), xJ)
      }(PJ, FJ, (() => {
        ZJ().then((() => {
          JJ(`saved for the player after ${PJ/1e3} s of play`), (0, WJ.E)(), sJ.j.ph("chat", {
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
  35317: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return 0 === JJ.length ? 0 : JJ[Math.min(JJ.length - 1, Math.floor(ZJ * JJ.length))]
    }

    function sJ(JJ) {
      return JJ.toFixed(1)
    }
    cJ.d(ZJ, {
      d: () => sJ,
      g: () => eJ
    })
  },
  39441: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ,
      i: () => iJ,
      j: () => IJ,
      l: () => jJ,
      o: () => qJ
    });
    var eJ = cJ(5551),
      sJ = cJ(35317),
      nJ = cJ(4010);
    const WJ = 20,
      PJ = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "tS", "jobMs"];

    function xJ(JJ) {
      return [...JJ].sort(((JJ, ZJ) => JJ - ZJ))
    }
    const FJ = [];

    function iJ(JJ, ZJ, cJ) {
      return `${JJ},${ZJ},${cJ}`
    }
    class hJ {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(JJ, ZJ) {
        var cJ;
        const eJ = null !== (cJ = this.pending.get(JJ)) && void 0 !== cJ ? cJ : [];
        eJ.push({
          editAt: ZJ,
          meshJobId: 0
        }), this.pending.set(JJ, eJ)
      }
      frame(JJ) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, JJ - this.lastFrameAt)), this.lastFrameAt = JJ, this.frames++, JJ - this.windowStart >= 1e3 && this.summarise(JJ)
      }
      sent(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        this.jobs.set(ZJ, {
          sentAt: WJ,
          receivedAt: 0,
          ahead: cJ,
          inFlight: eJ,
          tS: sJ,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, cJ), this.maxCapacity = Math.max(this.maxCapacity, sJ);
        for (const xJ of null !== (PJ = this.pending.get(JJ)) && void 0 !== PJ ? PJ : []) {
          var PJ;
          nJ.includes(xJ.meshJobId) || (xJ.meshJobId = ZJ)
        }
      }
      received(JJ, ZJ, cJ) {
        const eJ = this.jobs.get(JJ);
        void 0 !== eJ && (this.roundTrips.push(cJ - eJ.sentAt), eJ.receivedAt = cJ, eJ.jobMs = ZJ)
      }
      failed(JJ) {
        this.jobs.delete(JJ)
      }
      reassign(JJ, ZJ, cJ) {
        this.jobs.delete(ZJ);
        for (const sJ of null !== (eJ = this.pending.get(JJ)) && void 0 !== eJ ? eJ : []) {
          var eJ;
          sJ.meshJobId === ZJ && (sJ.meshJobId = cJ)
        }
      }
      applied(JJ, ZJ, cJ) {
        const eJ = this.jobs.get(ZJ);
        this.jobs.delete(ZJ), void 0 !== eJ && this.show(JJ, eJ, cJ, (JJ => JJ.meshJobId === ZJ))
      }
      emptied(JJ, ZJ) {
        const cJ = {
          sentAt: ZJ,
          receivedAt: ZJ,
          ahead: 0,
          inFlight: 0,
          tS: 0,
          jobMs: 0
        };
        this.show(JJ, cJ, ZJ, (() => !0))
      }
      show(JJ, ZJ, cJ, eJ) {
        const sJ = this.pending.get(JJ);
        if (!sJ) return;
        const nJ = sJ.filter((sJ => !eJ(sJ) || (this.record(JJ, sJ.editAt, ZJ, cJ), !1)));
        nJ.length > 0 ? this.pending.set(JJ, nJ) : this.pending.delete(JJ)
      }
      Eh(JJ) {
        this.reported += JJ, this === RJ && this.reported >= WJ && null !== CJ && (CJ(), CJ = null)
      }
      record(JJ, ZJ, cJ, eJ) {
        const sJ = {
          totalMs: eJ - ZJ,
          slotMs: cJ.sentAt - ZJ,
          workerMs: cJ.receivedAt - cJ.sentAt,
          applyMs: eJ - cJ.receivedAt,
          ahead: cJ.ahead,
          inFlight: cJ.inFlight,
          tS: cJ.tS,
          jobMs: cJ.jobMs
        };
        if (this.edits[this.nextEdit] = sJ, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(sJ.totalMs), this.Eh(1), sJ.totalMs < 100 || ++this.outliers > 5) return;
        const WJ = JJ => Math.round(JJ);
        (0, nJ.l)("remesh", `slow edit (${JJ}) shown in ${WJ(sJ.totalMs)} ms: slot ${WJ(sJ.slotMs)}, worker ${WJ(sJ.workerMs)} (${sJ.ahead} ahead, ${sJ.inFlight}/${sJ.tS} in flight; job ${WJ(sJ.jobMs)}), apply ${WJ(sJ.applyMs)}`)
      }
      summarise(JJ) {
        const ZJ = (JJ - this.windowStart) / 1e3;
        for (const [cJ, eJ] of this.pending) {
          const ZJ = eJ.filter((ZJ => JJ - ZJ.editAt <= 1e4));
          this.gaveUp += eJ.length - ZJ.length, this.Eh(eJ.length - ZJ.length), ZJ.length > 0 ? this.pending.set(cJ, ZJ) : this.pending.delete(cJ)
        }
        for (const [cJ, eJ] of this.jobs) JJ - eJ.sentAt > (eJ.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(cJ);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const JJ = xJ(this.roundTrips),
            cJ = xJ(this.windowEdits),
            eJ = Math.max(0, this.outliers - 5);
          (0, nJ.l)("remesh", `${Math.round(this.frames/ZJ)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,sJ.g)(JJ,.5))} max ${Math.round((0,sJ.g)(JJ,1))} ms | ${cJ.length} edits shown, p50 ${Math.round((0,sJ.g)(cJ,.5))} max ${Math.round((0,sJ.g)(cJ,1))} ms${eJ>0?`, ${eJ} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = JJ, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const JJ = PJ.map((JJ => {
          const ZJ = xJ(this.edits.map((ZJ => ZJ[JJ])));
          return `${JJ}: p50 ${Math.round((0,sJ.g)(ZJ,.5))} p90 ${Math.round((0,sJ.g)(ZJ,.9))} max ${Math.round((0,sJ.g)(ZJ,1))}`
        }));
        return [`${this.edits.length} edits`, ...JJ].join("\n")
      }
      dump() {
        const JJ = this.edits.map((JJ => PJ.map((ZJ => Math.round(10 * JJ[ZJ]) / 10)).join(",")));
        return [this.stats(), PJ.join(","), ...JJ].join("\n")
      }
    }
    class SJ {
      constructor(JJ, ZJ) {
        this.log = JJ, this.mS = ZJ
      }
      edit(JJ, ZJ, cJ) {
        const [eJ, sJ, nJ] = this.mS.Uh.veJ(JJ, ZJ, cJ), WJ = this.mS.Uh.Nt.yt(eJ, sJ, nJ);
        WJ && WJ.Kt && this.log.edit(iJ(eJ, sJ, nJ), performance.now())
      }
      sent(JJ, ZJ, cJ, eJ, sJ) {
        this.log.sent(iJ(JJ.i, JJ.j, JJ.k), ZJ, cJ, eJ, sJ, FJ, performance.now())
      }
      received(JJ) {
        this.log.received(JJ.meshJobId, JJ.jobMs, performance.now())
      }
      failed(JJ) {
        this.log.failed(JJ)
      }
      applied(JJ, ZJ) {
        this.log.applied(iJ(JJ.i, JJ.j, JJ.k), ZJ, performance.now())
      }
    }
    let RJ = null,
      CJ = null,
      tJ = !1,
      gJ = null;

    function pJ() {
      return new Promise((JJ => {
        null !== RJ && RJ.reported >= WJ ? JJ() : CJ = JJ
      }))
    }

    function qJ() {
      const JJ = new hJ;
      return RJ = JJ, (0, nJ.h)("remesh", (() => JJ.dump())), (0, nJ.b)("remeshStats", (() => {
        console.log(JJ.stats())
      })), tJ || (tJ = !0, (0, eJ.b)((JJ => {
        (0, nJ.l)("remesh", JJ)
      }), pJ)), JJ
    }

    function jJ(JJ) {
      const ZJ = qJ();
      gJ = new SJ(ZJ, JJ), JJ.OE.meshProbe = gJ, JJ.on("beforeRender", (() => {
        ZJ.frame(performance.now())
      }))
    }

    function IJ(JJ, ZJ, cJ) {
      var eJ;
      null === (eJ = gJ) || void 0 === eJ || eJ.edit(JJ, ZJ, cJ)
    }
  },
  35354: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    const eJ = new Set(["chunkBorders"])
  },
  38285: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ,
      g: () => eJ
    });
    const eJ = 3,
      sJ = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  35516: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      d: () => sJ,
      h: () => hJ
    });
    var eJ = cJ(1660);

    function sJ(JJ) {
      var ZJ;
      return {
        ...PJ.store,
        yaw: PJ.store.yaw + (null !== (ZJ = eJ.d[JJ].previewYaw) && void 0 !== ZJ ? ZJ : 0)
      }
    }
    const nJ = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      WJ = {
        ...nJ,
        radius: 33,
        target: [0, 3.9, 0]
      },
      PJ = {
        player: nJ,
        store: WJ,
        showcase: {
          ...WJ,
          target: [0, 1.9, 0]
        }
      };

    function xJ(JJ, ZJ) {
      JJ instanceof Promise ? JJ.then(ZJ).catch((JJ => {
        console.error("Couldn't open the preview", JJ)
      })) : ZJ(JJ)
    }
    class FJ {
      constructor(JJ) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xJ(JJ, (JJ => {
          this.closed ? JJ.close() : (this.opened = JJ, null !== this.size && JJ.resize(this.size.width, this.size.height), null !== this.view && JJ.show(this.view))
        }))
      }
      show(JJ) {
        var ZJ;
        this.view = JJ, null === (ZJ = this.opened) || void 0 === ZJ || ZJ.show(JJ)
      }
      resize(JJ, ZJ) {
        var cJ;
        this.size = {
          width: JJ,
          height: ZJ
        }, null === (cJ = this.opened) || void 0 === cJ || cJ.resize(JJ, ZJ)
      }
      close() {
        var JJ;
        this.closed = !0, null === (JJ = this.opened) || void 0 === JJ || JJ.close(), this.opened = null
      }
    }
    class iJ {
      constructor(JJ) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(JJ).then((JJ => JJ.ready)), xJ(JJ, (JJ => {
          this.closed ? JJ.close() : (this.opened = JJ, null !== this.size && JJ.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.opened) || void 0 === ZJ ? void 0 : ZJ.isReady()) && void 0 !== JJ && JJ
      }
      setCosmetic(JJ, ZJ) {
        var cJ;
        null === (cJ = this.opened) || void 0 === cJ || cJ.setCosmetic(JJ, ZJ)
      }
      setNametag(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.setNametag(JJ)
      }
      playEmote(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.playEmote(JJ)
      }
      setOrbit(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.setOrbit(JJ)
      }
      resetCamera() {
        var JJ;
        null === (JJ = this.opened) || void 0 === JJ || JJ.resetCamera()
      }
      async untilDrawn(JJ) {
        var ZJ;
        await this.ready, await (null === (ZJ = this.opened) || void 0 === ZJ ? void 0 : ZJ.untilDrawn(JJ))
      }
      resize(JJ, ZJ) {
        var cJ;
        this.size = {
          width: JJ,
          height: ZJ
        }, null === (cJ = this.opened) || void 0 === cJ || cJ.resize(JJ, ZJ)
      }
      close() {
        var JJ;
        this.closed = !0, null === (JJ = this.opened) || void 0 === JJ || JJ.close(), this.opened = null
      }
    }
    const hJ = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(JJ) {
        this.host = JJ
      }
      setDefaultHost(JJ) {
        this.makeDefault = JJ
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(JJ) {
        return new FJ(this.current().openMob(JJ))
      }
      openPet(JJ) {
        return new FJ(this.current().openPet(JJ))
      }
      openMobLineup(JJ) {
        return new FJ(this.current().openMobLineup(JJ))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(JJ, ZJ) {
        return new iJ(this.current().openCharacter(JJ, ZJ))
      }
    }
  },
  6039: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ.j,
      e: () => sJ,
      g: () => eJ.n
    });
    var eJ = cJ(6045);
    const sJ = [!1, !0].flatMap((JJ => ["terrain", "liquid", "model"].map((ZJ => ({
      strict: JJ,
      program: ZJ
    })))))
  },
  40844: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      ShaderPackPage: () => xJ,
      harnessShaderPackMode: () => SJ,
      setHarnessUrlShaderPack: () => hJ,
      shaderPackPage: () => iJ
    });
    var eJ = cJ(80),
      sJ = cJ(31),
      nJ = (cJ(4783), cJ(6039), cJ(4775)),
      WJ = cJ(7729);
    cJ(7701);
    const PJ = {
      status: "none"
    };
    class xJ {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
      }
      preload() {
        if (null === this.stored) {
          if ((0, nJ.k)(eJ.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), FJ().then((JJ => {
            JJ && sJ.k.removeItem(nJ.e)
          })), this.stored;
          this.prefetchHint() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, nJ.g)(eJ.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const JJ = await this.load();
        return "active" === JJ.status ? JJ.pack : null
      }
      load() {
        return this.pagePack ??= this.read().catch((JJ => (console.error("Failed to load the shader pack", JJ), PJ))).then((JJ => (this.resolved ??= JJ, JJ))), this.pagePack
      }
      hasNone() {
        var JJ;
        return "none" === (null === (JJ = this.resolved) || void 0 === JJ ? void 0 : JJ.status)
      }
      block(JJ) {
        this.resolved = {
          status: "blocked",
          messageKey: JJ,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      compiler() {
        return this.compiling ??= Promise.all([cJ.e(91), cJ.e(157), cJ.e(163)]).then((() => cJ(54331))).then((JJ => (JJ.prefetchCompiler(), JJ))), this.compiling
      }
      async readStored() {
        const JJ = await FJ();
        return JJ && this.compiler().then((JJ => JJ.reconcileHint())).catch((JJ => {
          console.error("Failed to correct the shader pack hint", JJ)
        })), JJ
      }
      async read() {
        const JJ = await this.preload();
        return JJ ? (await this.compiler()).compilePagePack(JJ) : PJ
      }
    }
    async function FJ() {
      if (!(0, nJ.n)(eJ.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const JJ = await (0, WJ.f)(!0);
        return JJ || sJ.k.setItem(nJ.e, !1), JJ
      } catch (JJ) {
        return console.error("Failed to read the stored shader pack", JJ), sJ.k.removeItem(nJ.e), null
      }
    }
    const iJ = new xJ;

    function hJ(JJ, ZJ) {}

    function SJ() {
      return null
    }
  },
  40888: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ,
      c: () => SJ
    });
    var eJ = cJ(150),
      sJ = cJ(171),
      nJ = cJ(1585),
      WJ = cJ(1911),
      PJ = cJ(1591),
      xJ = cJ(38026),
      FJ = cJ(689),
      iJ = cJ(40844);

    function hJ(JJ) {
      (0, WJ.reportClientError)("matchmake_failed", JJ, eJ.j[eJ.j.SHADER_PACK])
    }
    async function SJ(JJ, ZJ) {
      var cJ;
      const eJ = null === (cJ = await iJ.shaderPackPage.preload()) || void 0 === cJ ? void 0 : cJ.listing,
        WJ = (0, xJ.e)();
      eJ && null !== WJ && await PJ.b.reportShaderPackSession(JJ, {
        packId: eJ.packId,
        sourceHash: eJ.sourceHash,
        game: (0, nJ.g)(ZJ, sJ.y, "other"),
        playSessionId: WJ,
        visitSessionId: (0, FJ.getVisitSessionId)()
      })
    }
  },
  7729: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    var eJ = cJ(31);
    const sJ = "shaderPack";
    async function nJ() {
      var JJ;
      let ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (JJ = await eJ.h.getItem(sJ, ZJ)) && void 0 !== JJ ? JJ : null
    }
  },
  7701: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      loadShaderPackTextures: () => WJ,
      shaderPackTextures: () => PJ
    });
    var eJ = cJ(6045);
    let sJ = null,
      nJ = null;

    function WJ() {
      return nJ ??= Promise.all([cJ.e(85), cJ.e(126)]).then((() => cJ(42471))).then((JJ => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ZJ,
          textureNameToIndex: cJ,
          textureAnimationData: nJ
        } = JJ;
        return sJ ??= (0, eJ.k)(cJ, nJ, ZJ), sJ
      })), nJ
    }

    function PJ() {
      if (null === sJ) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return sJ
    }
  },
  40612: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ
    });
    var eJ = cJ(18),
      sJ = cJ(1325),
      nJ = cJ(2479);
    const WJ = "Reconnecting";
    class PJ {
      constructor(JJ) {
        this.hooks = JJ, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = JJ => {
          JJ.persisted || this.leave()
        }, this.controller = new nJ.j((ZJ => JJ.reconnect(ZJ)), {
          isSessionLive: () => !this.ended && JJ.isLive(),
          onPhaseChanged: JJ => {
            this.onPhaseChanged(JJ)
          },
          onReconnected: ZJ => {
            JJ.onReconnected(ZJ)
          },
          onGaveUp: ZJ => {
            !this.ended && JJ.isLive() && JJ.onGaveUp(this.sessionBased, ZJ)
          }
        })
      }
      onInitialInfo(JJ, ZJ) {
        this.graceMs = JJ, this.sessionBased = ZJ
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(JJ) {
        this.ended || this.controller.onConnectionLost(JJ, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const JJ = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          ZJ = this.controller.heldToken;
        this.end(), JJ && "" !== ZJ && this.hooks.releaseSeat(ZJ)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(JJ) {
        const ZJ = (0, nJ.x)(JJ);
        ZJ !== this.stopped && (this.stopped = ZJ, this.hooks.freeze(ZJ));
        const cJ = "frozen" === JJ || "resuming" === JJ && this.frozen;
        cJ && !this.frozen ? (0, sJ.v)(WJ, {
          overridesPause: !0
        }) : !cJ && this.frozen && (0, sJ.t)(WJ), this.frozen = cJ, this.setListening("connected" !== JJ), eJ.j.ph(nJ.u, cJ ? "frozen" : JJ)
      }
      setListening(JJ) {
        JJ !== this.listening && (this.listening = JJ, JJ ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  40620: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = JJ, this.now = ZJ, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          const JJ = this.now(),
            ZJ = JJ - this.lastCheckAt <= 2e3;
          this.lastCheckAt = JJ;
          const cJ = "visible" === document.visibilityState;
          !cJ || ZJ && this.wasVisible || (this.resumedAt = JJ), this.wasVisible = cJ, cJ && JJ - this.lastHeardAt > 12e3 && JJ - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = ZJ(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  35413: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(1334);

    function sJ() {
      var JJ, ZJ;
      return null !== (JJ = null === (ZJ = screen.orientation) || void 0 === ZJ ? void 0 : ZJ.type) && void 0 !== JJ ? JJ : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const nJ = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && sJ() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = sJ(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, eJ.ft)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const JJ of this.resizers) JJ()
          }
        }), 1e3)
      }
      heldSizer(JJ) {
        let ZJ = !1;
        return () => {
          if (ZJ && this.isHeld()) return null;
          const cJ = JJ();
          return ZJ ||= null !== cJ, cJ
        }
      }
      onRelease(JJ) {
        return this.resizers.add(JJ), () => {
          this.resizers.delete(JJ)
        }
      }
    }
  },
  10291: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      f: () => sJ
    });
    let eJ = Promise.resolve();

    function sJ(JJ) {
      eJ = JJ
    }

    function nJ() {
      return eJ
    }
  },
  40881: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    let eJ = !1;
    async function sJ(JJ, ZJ) {
      if (!eJ) {
        eJ = !0;
        try {
          const [{
            reloadBloxd: eJ
          }, {
            NotificationProvider: sJ
          }] = await Promise.all([Promise.resolve().then((() => cJ(1880))), Promise.resolve().then((() => cJ(1427)))]);
          if (!JJ || !0 === await sJ.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void eJ(ZJ)
        } catch (sJ) {
          console.error("Leaving the replay failed", sJ)
        }
        eJ = !1
      }
    }
  },
  40635: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ,
      e: () => iJ
    });
    var eJ = cJ(1849),
      sJ = cJ(186),
      nJ = cJ(1813),
      WJ = cJ(1940),
      PJ = cJ(1215),
      xJ = cJ(1140);
    async function FJ(JJ, ZJ) {
      return function(JJ) {
        return "object" === typeof JJ && null !== JJ && JJ.code === sJ.e.VpnIp.code
      }(ZJ) && function(JJ) {
        return nJ.e.supports("appCheck") && JJ.isLoggedIn() && !JJ.hasTriedAppAttestation()
      }(JJ) && await async function(JJ) {
        try {
          const {
            token: ZJ
          } = await (0, WJ.e)(), {
            "3PSIDMCPP": cJ
          } = await (0, xJ.postJsonWithMetricsCookiesAndJsonResponse)(`${PJ.clientSideServerUrls.indexUrl}/index/app-attestation`, {
            appCheckToken: ZJ
          }, {
            retries: 0
          }, JJ.getMetricsCookies());
          return JJ.setAppAttestedAuthJwt(cJ), !0
        } catch (ZJ) {
          return ZJ instanceof eJ.d && "failed" === ZJ.code ? (console.warn("The app couldn't get an App Check token:", ZJ), JJ.markAppAttestationTried()) : console.error("Failed to attest the app:", ZJ), !1
        }
      }(JJ)
    }
    async function iJ(JJ, ZJ) {
      try {
        return await ZJ()
      } catch (cJ) {
        if (!await FJ(JJ, cJ)) throw cJ
      }
      return ZJ()
    }
  },
  42956: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      d: () => FJ,
      e: () => xJ
    });
    var eJ = cJ(1892);
    const sJ = 33177600,
      nJ = 3e4;
    let WJ = !1;

    function PJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: PJ = 1,
        type: xJ = "image/png",
        quality: FJ
      } = eJ;
      return JJ.Oh() ? WJ ? Promise.reject(new Error("A screenshot is already being taken")) : (WJ = !0, new Promise(((eJ, iJ) => {
        let hJ, SJ = 2,
          RJ = null;
        const CJ = () => {
          var ZJ;
          WJ = !1, null === (ZJ = RJ) || void 0 === ZJ || ZJ(), clearTimeout(hJ);
          try {
            JJ.restoreSize()
          } catch (cJ) {
            console.error("A screenshot couldn't size the canvas back", cJ)
          }
        };
        hJ = setTimeout((() => {
          CJ(), iJ(new Error("No frame was drawn to capture"))
        }), nJ);
        try {
          const eJ = function(JJ, ZJ, cJ) {
            const eJ = Math.max(1, JJ),
              nJ = Math.max(1, ZJ),
              WJ = Math.min(1, cJ / Math.max(eJ, nJ), Math.sqrt(sJ / (eJ * nJ)));
            return {
              width: Math.max(1, Math.floor(eJ * WJ)),
              height: Math.max(1, Math.floor(nJ * WJ))
            }
          }(ZJ, cJ, JJ.maxTextureSize);
          JJ.resize(eJ.width, eJ.height, PJ * eJ.width / Math.max(1, ZJ))
        } catch (tJ) {
          return CJ(), void iJ(tJ)
        }
        RJ = JJ.onFrameDrawn((() => {
          if (SJ--, SJ > 0) return;
          const {
            canvas: ZJ
          } = JJ, cJ = {
            width: ZJ.width,
            height: ZJ.height
          };
          try {
            ZJ.toBlob((JJ => {
              JJ ? eJ({
                blob: JJ,
                ...cJ
              }) : iJ(new Error("The canvas gave no image"))
            }), xJ, FJ)
          } catch (tJ) {
            iJ(tJ)
          } finally {
            CJ()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function xJ(JJ) {
      return JJ.Oh() ? new Promise(((ZJ, cJ) => {
        let eJ;
        const sJ = JJ.onFrameDrawn((() => {
          sJ(), clearTimeout(eJ), createImageBitmap(JJ.canvas).then(ZJ, cJ)
        }));
        eJ = setTimeout((() => {
          sJ(), cJ(new Error("No frame was drawn to take"))
        }), nJ)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function FJ(JJ, ZJ, cJ) {
      try {
        const sJ = await PJ(JJ, ZJ, cJ);
        (0, eJ.b)(sJ.blob, `bloxd-screenshot-${sJ.width}x${sJ.height}-${Date.now()}.png`)
      } catch (sJ) {
        console.error("Error taking screenshot:", sJ)
      }
    }
  },
  39194: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    const eJ = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null
    }
  },
  40627: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => SJ,
      c: () => iJ
    });
    var eJ = cJ(186),
      sJ = cJ(1962),
      nJ = cJ(1229),
      WJ = cJ(10250);
    const PJ = [250, 500, 1e3, 2e3, 1250],
      xJ = 406;

    function FJ(JJ) {
      if ("object" !== typeof JJ || null === JJ) return !1;
      const {
        code: ZJ,
        message: cJ
      } = JJ, sJ = eJ.e.duplicateLobbyNameError;
      return (ZJ === sJ.code || ZJ === xJ) && (cJ === sJ.text || cJ === sJ.text + eJ.m)
    }
    async function iJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sJ.c;
      for (let sJ = 0;; sJ++) {
        let WJ;
        (0, nJ.k)(ZJ);
        try {
          return await JJ()
        } catch (eJ) {
          if (WJ = PJ[sJ], void 0 === WJ || !FJ(eJ)) throw eJ
        }
        await cJ(WJ, ZJ)
      }
    }
    const hJ = new Set([eJ.e.duplicateLobbyNameError.code, eJ.e.lobbyCantBeCreated.code, eJ.e.roomDisposedEarlyError.code, eJ.e.roomDisposedLateError.code, eJ.e.serverRoomLimitReached.code]);

    function SJ(JJ) {
      if (FJ(JJ)) return !0;
      const ZJ = (0, WJ.c)(JJ);
      return "number" === typeof ZJ && hJ.has(ZJ)
    }
  },
  10239: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ,
      f: () => xJ
    });
    var eJ = cJ(378);

    function sJ(JJ) {
      if (!JJ.startsWith("{")) return JJ;
      let ZJ;
      try {
        ZJ = JSON.parse(JJ)
      } catch {
        return JJ
      }
      return function(JJ) {
        if (null === (0, eJ.Ze)(JJ)) return !1;
        const {
          params: ZJ
        } = JJ;
        return void 0 === ZJ || "object" === typeof ZJ && null !== ZJ && Object.values(ZJ).every((JJ => "string" === typeof JJ))
      }(ZJ) ? ZJ : JJ
    }
    var nJ = cJ(1201),
      WJ = cJ(1278);

    function PJ(JJ) {
      return (0, nJ.t)(WJ.d.get().getCurrentLanguageCode(), JJ.translationKey, JJ.params)
    }

    function xJ(JJ) {
      const ZJ = sJ(JJ);
      return "string" === typeof ZJ ? ZJ : PJ(ZJ)
    }

    function FJ(JJ) {
      const ZJ = sJ(JJ);
      return "string" === typeof ZJ ? ZJ : PJ({
        translationKey: "moderation:kicked",
        params: {
          reason: PJ(ZJ)
        }
      })
    }
  },
  40790: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ
    });
    var eJ = cJ(365),
      sJ = cJ(119),
      nJ = cJ(31);

    function WJ() {
      nJ.k.setItem(eJ.Ib, nJ.k.getItem(eJ.Ib) + 1), (0, sJ.is99NightsCrazyGamesBundle)() && nJ.k.setItem(eJ.Hb, nJ.k.getItem(eJ.Hb) + 1)
    }
  },
  38021: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => wJ,
      e: () => LJ
    });
    var eJ = cJ(1084),
      sJ = cJ(202),
      nJ = cJ(375),
      WJ = cJ(646),
      PJ = cJ(378),
      xJ = cJ(1088),
      FJ = cJ(676),
      iJ = cJ(704),
      hJ = cJ(5324),
      SJ = cJ(80),
      RJ = cJ(119),
      CJ = cJ(1880),
      tJ = cJ(98),
      gJ = cJ(38026),
      pJ = cJ(31),
      qJ = cJ(689),
      jJ = cJ(653),
      IJ = cJ(38035);

    function wJ() {
      var JJ, ZJ;
      return [...null !== (JJ = navigator.languages) && void 0 !== JJ ? JJ : [null !== (ZJ = navigator.language) && void 0 !== ZJ ? ZJ : "none"], "EN-gb"]
    }

    function LJ(JJ, ZJ, cJ, LJ, AJ) {
      const bJ = (0, eJ.k)(ZJ) ? (0, eJ.q)(ZJ) : null,
        EJ = JJ.isLoggedIn() && void 0 !== (0, sJ.b)(nJ.p, RJ.siteUsed) ? (0, jJ.f)() : null,
        HJ = {
          cookies: (0, CJ.getAllCookiesForGameNameWithVariation)(ZJ),
          isMobile: (0, SJ.isMobile)(),
          isUsingCustomGameTexturePack: null !== bJ && AJ(bJ),
          generalCookies: {
            joinDiscord: !!pJ.k.getItem("DiscordPressed"),
            newGo: hJ.d,
            ...JJ.getMetricsCookies(),
            trafficCode: LJ,
            compliance: SJ.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, SJ.getBrowserName)(),
            version: (0, SJ.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, SJ.getPlatformType)(),
            deviceType: (0, tJ.d)()
          },
          isLoggedIn: JJ.isLoggedIn(),
          lobbyName: cJ,
          languages: wJ(),
          version: WJ.d,
          siteUsed: RJ.siteUsed,
          subsiteUsed: RJ.subsiteUsed,
          playSessionId: (0, gJ.l)(ZJ),
          visitSessionId: (0, qJ.getVisitSessionId)(),
          clientReason: FJ.u.reason,
          budgetBasis: (0, IJ.i)(),
          ...null !== iJ.p && {
            diagClaim: iJ.p.claimId
          },
          ...null !== EJ && {
            webGpuLoss: EJ
          }
        };
      return null !== bJ && (0, PJ.Sc)(bJ) ? (HJ.lobbyName = (0, eJ.i)(bJ, (0, eJ.n)(ZJ), cJ), {
        roomName: `classic_${xJ.g}`,
        joinOptions: HJ
      }) : {
        roomName: ZJ,
        joinOptions: HJ
      }
    }
  },
  35376: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      g: () => sJ
    });
    let eJ = null;

    function sJ() {
      eJ = performance.now()
    }

    function nJ() {
      return eJ
    }
  },
  40659: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => RJ,
      g: () => SJ
    });
    const eJ = "ue:",
      sJ = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      nJ = "[A-Za-z0-9]{1,24}",
      WJ = 15,
      PJ = new RegExp(`^${nJ}$`);
    new RegExp(`^${eJ}(${[...sJ,"other"].join("|")}):(?:n|k(${nJ})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function xJ(JJ, ZJ, cJ, nJ, xJ) {
      const FJ = "string" === typeof JJ && sJ.includes(JJ) ? JJ : "other";
      let iJ = "n";
      return "string" === typeof ZJ ? iJ = PJ.test(ZJ) ? `k${ZJ}` : "n" : "number" === typeof cJ && Number.isInteger(cJ) && cJ >= 0 && cJ <= WJ && (iJ = `b${cJ}`), `${eJ}${FJ}:${iJ}:${nJ?1:0}${xJ?1:0}`
    }
    var FJ = cJ(1792),
      iJ = cJ(1884);
    let hJ = null;

    function SJ(JJ) {
      const ZJ = JJ instanceof Element && JJ !== document.body && JJ !== document.documentElement && !(0, FJ.s)(JJ) && !JJ.closest("#root");
      return {
        editable: (0, iJ.d)(JJ),
        outsideView: ZJ
      }
    }

    function RJ(JJ) {
      return hJ ??= function(JJ) {
        try {
          const {
            editable: ZJ,
            outsideView: cJ
          } = SJ(JJ.target), eJ = JJ;
          return xJ(JJ.type, eJ.code, eJ.button, ZJ, cJ)
        } catch {
          return xJ(null, null, null, !1, !1)
        }
      }(JJ), hJ
    }
  },
  42865: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => XJ,
      F: () => MJ,
      I: () => zJ,
      L: () => dJ,
      M: () => vJ,
      O: () => DJ,
      R: () => yJ,
      V: () => VJ,
      d: () => BJ,
      f: () => uJ,
      i: () => HJ,
      k: () => rJ,
      l: () => aJ,
      p: () => EJ,
      r: () => YJ,
      u: () => QJ,
      x: () => kJ,
      y: () => GJ
    });
    var eJ = cJ(1471),
      sJ = cJ(18),
      nJ = cJ(1325),
      WJ = cJ(3445),
      PJ = cJ(5695),
      xJ = cJ(5671);
    let FJ, iJ = !1,
      hJ = !1,
      SJ = !1,
      RJ = !1;
    const CJ = 1300,
      tJ = 3e3;
    let gJ = 0,
      pJ = !1,
      qJ = !1,
      jJ = 0;
    const IJ = 2;
    let wJ = !1,
      LJ = !1;
    const AJ = new Set,
      bJ = new Set;

    function EJ() {
      return iJ
    }

    function HJ() {
      return qJ
    }

    function aJ() {
      return LJ
    }

    function vJ() {
      return (0, nJ.w)() && !LJ
    }

    function zJ(JJ) {
      let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (JJ !== LJ) {
        LJ = JJ;
        for (const JJ of [...bJ]) JJ(LJ);
        ZJ && yJ()
      }
    }

    function QJ(JJ) {
      return bJ.add(JJ), () => {
        bJ.delete(JJ)
      }
    }

    function VJ() {
      (0, PJ.h)(WJ.z.Menu, (0, nJ.w)() ? 0 : WJ.z.Menu)
    }

    function GJ() {
      qJ = !1, jJ = 0, VJ(), yJ()
    }

    function kJ(JJ) {
      return AJ.add(JJ), () => {
        AJ.delete(JJ)
      }
    }

    function dJ(JJ) {
      hJ = !1, JJ !== iJ && (iJ = JJ, RJ = !1, clearTimeout(FJ), SJ = !iJ && wJ, iJ ? (pJ = !1, qJ = !1, jJ = 0) : vJ() && !wJ && (qJ = !0), wJ = !1, iJ && !vJ() && fJ(), UJ(), SJ && yJ())
    }

    function MJ(JJ) {
      JJ !== pJ && (pJ = JJ, JJ || yJ())
    }

    function YJ() {
      hJ = !1, RJ || !0 !== lJ() || (RJ = !0, clearTimeout(FJ), FJ = setTimeout(OJ, CJ))
    }

    function uJ() {
      return (!hJ || performance.now() - gJ > tJ) && (hJ = (0, xJ.I)().lockPointer(), gJ = performance.now()), hJ
    }

    function OJ() {
      KJ() && NJ() && uJ()
    }

    function KJ() {
      return vJ() && !iJ && !pJ && !(0, eJ.h)()
    }

    function lJ() {
      var JJ;
      return "undefined" === typeof navigator || null === (JJ = navigator.userActivation) || void 0 === JJ ? void 0 : JJ.isActive
    }

    function NJ() {
      return SJ && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || !1 !== lJ()
    }

    function yJ() {
      vJ() ? KJ() && !qJ && NJ() && uJ() : iJ && !wJ && fJ()
    }

    function DJ() {
      qJ ? navigator.vendor.startsWith("Apple") ? mJ() : jJ = IJ : yJ()
    }

    function BJ() {
      jJ > 0 && 0 === --jJ && mJ()
    }

    function rJ() {
      jJ = 0
    }

    function mJ() {
      KJ() && !0 === lJ() && uJ()
    }

    function fJ() {
      wJ = !0, (0, xJ.I)().unlockPointer()
    }

    function XJ() {
      hJ = !1, SJ = !1, RJ = !1, clearTimeout(FJ), pJ = !1, qJ = !1, jJ = 0, wJ = !1;
      const JJ = iJ;
      iJ = !1, JJ && UJ()
    }

    function UJ() {
      for (const JJ of [...AJ]) JJ(iJ);
      sJ.j.ph("pointerLockUpdate", iJ)
    }
  },
  42847: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => SJ,
      f: () => PJ,
      j: () => hJ,
      k: () => FJ,
      o: () => WJ,
      s: () => iJ,
      v: () => xJ
    });
    let eJ = null,
      sJ = null,
      nJ = null;

    function WJ(JJ) {
      eJ = JJ
    }

    function PJ() {
      return eJ
    }

    function xJ(JJ) {
      sJ = JJ
    }

    function FJ() {
      return sJ
    }

    function iJ(JJ) {
      nJ = JJ
    }

    function hJ() {
      return nJ
    }

    function SJ() {
      var JJ, ZJ;
      return !0 === (null === (JJ = sJ) || void 0 === JJ || null === (ZJ = JJ.currentViewer) || void 0 === ZJ ? void 0 : ZJ.inPlayback)
    }
  },
  42634: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ
    });
    var eJ = cJ(41375),
      sJ = cJ(38285);

    function nJ(JJ) {
      return {
        current: () => JJ,
        watch: () => () => {}
      }
    }

    function WJ() {}
    const PJ = Object.freeze([0, 0, 0]),
      xJ = {
        states: {
          health: nJ({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: nJ({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: nJ({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: nJ({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: nJ({}),
          creativeVisibility: nJ({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: nJ(null),
          heldItemAim: nJ({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: nJ(!1),
          gliderBoostFuel: nJ(0),
          flight: nJ({
            canFly: !1,
            flying: !1
          }),
          crafting: nJ({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: nJ({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: nJ({}),
          fullInventory: nJ(!1),
          crosshairTarget: nJ({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: nJ(!0),
          freeCamera: nJ({
            allowed: !1,
            movesFly: !1
          }),
          replay: nJ(null),
          replayEdits: nJ(null),
          replayRecorder: nJ(sJ.d),
          replayVideoExporting: nJ(!1)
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
          selectHotbarSlot: WJ,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: WJ,
          setInventoryOpen: WJ,
          changeIronChestPasskey: WJ,
          dragReplayCamera: WJ,
          applyTemporaryThirdPerson: WJ,
          holdEmoteWheel: WJ,
          recordFlyingMiddleText: WJ,
          focusCrafting: WJ,
          craftRecipe: () => ({
            vP: 0,
            gh: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: WJ,
          setShopOpen: WJ,
          buyShopItem: WJ,
          lobbyManage: WJ,
          sendChatMessage: () => !1,
          ignorePlayer: WJ,
          reportPlayer: WJ,
          reportWorldCodeChat: WJ,
          requestDiscordReportKey: WJ,
          reportLobbyOrGame: WJ,
          playEmote: WJ,
          updateMyCosmetic: WJ,
          writeOnBoard: WJ,
          writeBook: WJ,
          writeNameTag: WJ,
          setCustomLobbyBlock: WJ,
          openIronChest: WJ,
          sendCodeCollab: WJ,
          clickCodeBlock: WJ,
          bindCustomButtonKeys: WJ,
          pressCustomButton: WJ,
          moveReplayFreecam: WJ,
          holdReplayFreecamVertical: WJ,
          respawn: WJ,
          wakeUp: WJ,
          requestLeaderboard: WJ,
          completeTask: WJ,
          setServerCookie: WJ,
          answerUiRequest: WJ,
          chooseRewardedAd: WJ,
          setCameraZoom: WJ,
          setFreeCameraMovesFly: WJ,
          setBlockHighlight: WJ,
          setCrosshairInteractPrompt: WJ,
          setLookSensitivity: WJ,
          replayAction: WJ,
          setReplayPlaying: WJ,
          seekReplay: WJ,
          setReplayCameraMode: WJ,
          syncReplayCameraMode: WJ,
          setReplayCameraKeyframe: WJ,
          moveReplayCameraKeyframe: WJ,
          deleteReplayCameraKeyframes: WJ,
          setReplayPlaybackMark: WJ,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: WJ,
          exportReplayVideo: WJ,
          toggleRecording: WJ,
          saveClip: WJ,
          setRecorderPrefs: WJ,
          setReplayViewerOpen: WJ
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => eJ.e,
          worldCodeAiGameState: () => eJ.h
        },
        lookups: {
          localPos: () => PJ,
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
  42636: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => nJ,
      f: () => sJ
    });
    let eJ = null;

    function sJ(JJ) {
      eJ = JJ
    }

    function nJ(JJ) {
      eJ === JJ && (eJ = null)
    }

    function WJ() {
      var JJ;
      null === (JJ = eJ) || void 0 === JJ || JJ()
    }
  },
  38170: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => iJ,
      e: () => SJ,
      g: () => pJ,
      j: () => FJ
    });
    var eJ = cJ(16),
      sJ = cJ(3445),
      nJ = cJ(3452),
      WJ = cJ(3460),
      PJ = cJ(3608),
      xJ = cJ(18);

    function FJ(JJ, ZJ) {
      return (!(0, WJ.d)() || 0 === JJ && 0 === ZJ) && (0, nJ.y)(sJ.i.Joystick, 0, JJ, ZJ, 0)
    }
    const iJ = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function hJ(JJ) {
      return JJ.classList.contains("TouchKeyHit") && RJ() ? null : JJ.firstElementChild
    }

    function SJ(JJ) {
      return JJ.classList.contains("TouchKeyHit") && !JJ.classList.contains("CanvasZone") ? {
        whole: !RJ(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: CJ(hJ(JJ))
      }
    }

    function RJ() {
      return document.documentElement.classList.contains(PJ.l)
    }

    function CJ(JJ) {
      return !(JJ instanceof HTMLElement) || JJ.offsetWidth <= 0 || JJ.offsetHeight <= 0 ? null : {
        width: JJ.offsetWidth,
        height: JJ.offsetHeight
      }
    }

    function tJ(JJ, ZJ) {
      const cJ = JJ => Math.min(65535, Math.round(4 * JJ));
      return (cJ(JJ) | cJ(ZJ) << 16) >>> 0
    }

    function gJ(JJ) {
      return {
        x: JJ.left + JJ.width / 2,
        y: JJ.top + JJ.height / 2,
        radius: Math.min(JJ.width, JJ.height) / 2
      }
    }
    const pJ = new class {
      constructor(JJ) {
        this.write = JJ, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ZJ ? this.elements.set(JJ, {
          element: ZJ,
          hidden: cJ
        }) : this.elements.delete(JJ), this.measureOne(JJ)
      }
      measure() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = JJ.left, this.canvasTop = JJ.top;
        for (const ZJ of this.elements.keys()) this.measureOne(ZJ)
      }
      hitZone(JJ, ZJ) {
        let cJ = null,
          eJ = 1;
        for (const sJ of this.elements.keys()) {
          const nJ = this.shown(sJ);
          if (!nJ) continue;
          const {
            rect: WJ,
            element: PJ
          } = nJ, xJ = gJ(WJ), FJ = Math.max(0, WJ.width / 2 - xJ.radius), iJ = Math.max(0, WJ.height / 2 - xJ.radius), SJ = Math.max(0, Math.abs(JJ - xJ.x) - FJ), RJ = Math.max(0, Math.abs(ZJ - xJ.y) - iJ), tJ = PJ.firstElementChild;
          let pJ = Math.hypot(SJ, RJ) / xJ.radius;
          const qJ = CJ(hJ(PJ));
          qJ && (pJ = Math.min(pJ, Math.max(2 * Math.abs(JJ - xJ.x) / qJ.width, 2 * Math.abs(ZJ - xJ.y) / qJ.height))), pJ < eJ && (cJ = {
            code: sJ,
            element: PJ,
            key: tJ,
            ...xJ
          }, eJ = pJ)
        }
        return cJ
      }
      measureOne(JJ) {
        const ZJ = this.shown(JJ);
        if (!ZJ) return void this.write(sJ.i.TouchZone, JJ, 0, 0, 0);
        const {
          rect: cJ,
          element: eJ
        } = ZJ, nJ = gJ(cJ);
        this.write(sJ.i.TouchZone, JJ, nJ.x - this.canvasLeft, nJ.y - this.canvasTop, tJ(cJ.width, cJ.height));
        const WJ = CJ(hJ(eJ));
        this.write(sJ.i.TouchZone, 256 | JJ, 0, 0, WJ ? tJ(WJ.width, WJ.height) : 0)
      }
      shown(JJ) {
        const ZJ = this.elements.get(JJ),
          cJ = eJ.d.get("worldPanelHud");
        if (!ZJ || ZJ.hidden || "none" === cJ) return null;
        const sJ = ZJ.element.getBoundingClientRect();
        return sJ.width <= 0 || sJ.height <= 0 ? null : {
          rect: sJ,
          element: ZJ.element
        }
      }
    }(nJ.y);
    (0, xJ.k)(PJ.f, (() => {
      pJ.measure()
    }))
  },
  42850: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ,
      g: () => FJ
    });
    var eJ = cJ(42856),
      sJ = cJ(40635),
      nJ = cJ(38021),
      WJ = cJ(42715),
      PJ = cJ(42765);
    const xJ = eJ.d.timeForPlayerToConnect - 1e4;
    async function FJ(JJ, ZJ, cJ, eJ) {
      let xJ;
      try {
        xJ = await JJ.getTrafficCode()
      } catch (CJ) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", CJ), new PJ.z(CJ)
      }
      const {
        gameNameWithVariation: FJ,
        lobbyName: iJ
      } = ZJ, hJ = () => {
        const ZJ = (0, nJ.e)(JJ, FJ, iJ, xJ, (JJ => {
          var ZJ;
          return null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.isUsingCustomGameTexturePack(JJ)) && void 0 !== ZJ && ZJ
        }));
        ZJ.joinOptions.wasmClient = !0;
        const sJ = (0, WJ.y)();
        return null !== sJ && (ZJ.joinOptions.renderBackend = sJ), ZJ.joinOptions.joinAdHold = eJ, ZJ
      }, {
        roomName: SJ,
        joinOptions: RJ
      } = hJ();
      return {
        endpoint: ZJ.endpoint,
        roomName: SJ,
        joinOptions: RJ,
        session: {
          gameNameWithVariation: FJ,
          lobbyName: iJ,
          playerDbId: JJ.whamm
        },
        optionsAfterRefusal: async ZJ => await (0, sJ.c)(JJ, ZJ) ? hJ().joinOptions : null
      }
    }
  },
  6056: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return sJ(JJ, ZJ)
    }

    function sJ(JJ, ZJ) {
      if (JJ === ZJ) return !0;
      if ("object" !== typeof JJ || "object" !== typeof ZJ || null === JJ || null === ZJ || Array.isArray(JJ) !== Array.isArray(ZJ)) return !1;
      const cJ = JJ,
        eJ = ZJ,
        nJ = Object.keys(cJ);
      return nJ.length === Object.keys(eJ).length && nJ.every((JJ => Object.prototype.hasOwnProperty.call(eJ, JJ) && sJ(cJ[JJ], eJ[JJ])))
    }
    cJ.d(ZJ, {
      d: () => eJ
    })
  },
  42890: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => LJ,
      c: () => IJ,
      e: () => tJ,
      i: () => CJ
    });
    var eJ = cJ(1962),
      sJ = cJ(1229),
      nJ = cJ(40627),
      WJ = cJ(38044),
      PJ = cJ(40648),
      xJ = cJ(42765);
    const FJ = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      iJ = 3,
      hJ = [500, 1500];

    function SJ(JJ) {
      const ZJ = new URL(JJ);
      return {
        secure: "https:" === ZJ.protocol || "wss:" === ZJ.protocol,
        host: ZJ.host,
        pathname: ZJ.pathname.replace(/\/+$/, ""),
        search: ZJ.searchParams.toString()
      }
    }

    function RJ(JJ, ZJ, cJ) {
      const {
        secure: eJ,
        host: sJ,
        pathname: nJ,
        search: WJ
      } = SJ(JJ);
      return `${eJ?"https":"http"}://${sJ}${nJ}/matchmake/${ZJ}/${encodeURIComponent(cJ)}${WJ?`?${WJ}`:""}`
    }

    function CJ(JJ, ZJ) {
      var cJ;
      const eJ = null !== (cJ = ZJ.protocol) && void 0 !== cJ ? cJ : "ws";
      if ("ws" !== eJ) throw new Error(`seat reservation asks for the ${eJ} transport`);
      const {
        secure: sJ,
        host: nJ,
        pathname: WJ,
        search: PJ
      } = SJ(JJ), xJ = new URLSearchParams(PJ);
      xJ.append("sessionId", ZJ.sessionId), ZJ.reconnectionToken && xJ.append("reconnectionToken", ZJ.reconnectionToken);
      return `${sJ?"wss":"ws"}://${ZJ.room.publicAddress||`${nJ}${WJ}`}/${ZJ.room.processId}/${ZJ.room.roomId}?${xJ.toString()}`
    }
    async function tJ(JJ, ZJ, cJ) {
      var PJ;
      let FJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const SJ = null !== (PJ = FJ.sleep) && void 0 !== PJ ? PJ : eJ.c,
        CJ = new sJ.c(FJ.signal),
        tJ = new WJ.b((() => {
          (0, sJ.f)(CJ.controller, new WJ.d("seat"))
        })),
        {
          signal: jJ
        } = CJ;
      try {
        const eJ = await (0, nJ.c)((() => async function(JJ, ZJ, cJ, eJ) {
          var nJ;
          const {
            signal: WJ,
            sleep: PJ
          } = eJ, FJ = RJ(JJ, "joinOrCreate", ZJ), SJ = JSON.stringify(cJ);
          let CJ = null;
          for (let RJ = 0; RJ < iJ; RJ++) {
            var tJ;
            if (RJ > 0) await PJ(null !== (tJ = hJ[RJ - 1]) && void 0 !== tJ ? tJ : 1500, WJ);
            let JJ;
            (0, sJ.k)(WJ);
            try {
              JJ = await pJ(FJ, SJ, eJ)
            } catch (jJ) {
              (0, sJ.k)(WJ), CJ = gJ(jJ);
              continue
            }
            const {
              response: ZJ,
              answer: cJ,
              refusal: nJ,
              lost: iJ
            } = JJ;
            if (null === iJ) {
              if (null !== nJ) throw qJ(nJ, cJ);
              if (ZJ.ok && null !== cJ && AJ(cJ)) return cJ;
              CJ = new xJ.x(`seat request answered HTTP ${ZJ.status}${null===cJ?" without JSON":" without a seat"}`, !1, void 0, ZJ.status)
            } else CJ = gJ(iJ.error)
          }
          throw null !== (nJ = CJ) && void 0 !== nJ ? nJ : new xJ.x("seat request made no attempt", !1)
        }(JJ, ZJ, cJ, {
          ...FJ,
          signal: jJ,
          sleep: SJ
        })), jJ, SJ);
        return tJ.answered(), eJ
      } finally {
        tJ.stop(), CJ.unfollow()
      }
    }

    function gJ(JJ) {
      return new xJ.x(JJ instanceof Error ? JJ.message : String(JJ), !0, JJ)
    }
    async function pJ(JJ, ZJ, cJ) {
      var eJ;
      const {
        signal: nJ
      } = cJ, WJ = null !== (eJ = cJ.fetch) && void 0 !== eJ ? eJ : fetch, PJ = await WJ(JJ, {
        method: "POST",
        headers: {
          ...FJ,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: ZJ,
        credentials: "include",
        signal: nJ
      }), {
        answer: xJ,
        lost: iJ
      } = await async function(JJ) {
        try {
          const ZJ = await JJ.json();
          return {
            answer: "object" === typeof ZJ && null !== ZJ ? ZJ : null,
            lost: null
          }
        } catch (ZJ) {
          return {
            answer: null,
            lost: ZJ instanceof SyntaxError ? null : {
              error: ZJ
            }
          }
        }
      }(PJ), hJ = null !== xJ && "string" === typeof xJ.error ? xJ.error : null;
      var SJ;
      null !== hJ && (null === (SJ = cJ.onRefusal) || void 0 === SJ || SJ.call(cJ));
      return (0, sJ.k)(nJ), {
        response: PJ,
        answer: xJ,
        refusal: hJ,
        lost: iJ
      }
    }

    function qJ(JJ, ZJ) {
      return new xJ.o(JJ, "number" === typeof(null === ZJ || void 0 === ZJ ? void 0 : ZJ.code) ? ZJ.code : 0, (0, PJ.k)(JJ).text)
    }
    class jJ extends Error {
      constructor(JJ, ZJ) {
        super(JJ), this.code = ZJ, this.name = "SeatHttpError"
      }
    }
    async function IJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: sJ,
        answer: nJ,
        refusal: WJ,
        lost: PJ
      } = await pJ(RJ(JJ, "reconnect", ZJ), JSON.stringify({
        reconnectionToken: cJ
      }), eJ);
      if (null !== PJ) throw PJ.error;
      if (!sJ.ok) {
        const JJ = null !== nJ && "number" === typeof nJ.code && 0 !== nJ.code ? nJ.code : sJ.status;
        throw new jJ(`the seat's reconnect was refused: ${null!==WJ&&void 0!==WJ?WJ:`HTTP ${sJ.status}`}`, JJ)
      }
      if (null !== WJ) throw qJ(WJ, nJ);
      if (null === nJ || !AJ(nJ)) throw new Error("the seat's reconnect answered " + (null === nJ ? "without JSON" : "without a seat"));
      return {
        ...nJ,
        reconnectionToken: cJ
      }
    }
    const wJ = 10;

    function LJ(JJ) {
      if (JJ.byteLength < 2 || JJ[0] !== wJ) return null;
      const ZJ = 2 + JJ[1];
      return ZJ > JJ.byteLength ? null : (new TextDecoder).decode(JJ.subarray(2, ZJ))
    }

    function AJ(JJ) {
      const ZJ = JJ.room;
      return "string" === typeof JJ.sessionId && "object" === typeof ZJ && null !== ZJ && "string" === typeof ZJ.roomId && "string" === typeof ZJ.processId && "string" === typeof ZJ.name
    }
  },
  42579: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      D: () => zJ,
      G: () => IJ,
      H: () => wJ,
      J: () => gJ,
      L: () => HJ,
      N: () => VJ,
      O: () => CJ,
      Q: () => kJ,
      S: () => qJ,
      U: () => pJ,
      V: () => jJ,
      X: () => LJ,
      b: () => sJ,
      e: () => GJ,
      f: () => QJ,
      i: () => RJ,
      k: () => tJ,
      m: () => vJ,
      n: () => bJ,
      r: () => aJ,
      v: () => EJ,
      z: () => AJ
    });
    var eJ = cJ(3002);
    const sJ = {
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

    function nJ(JJ, ZJ) {
      return !ArrayBuffer.isView(JJ) || JJ instanceof DataView ? Array.isArray(JJ) ? JJ.map((JJ => ZJ(JJ))) : JJ : Array.from(JJ, (JJ => ZJ(JJ)))
    }

    function WJ(JJ) {
      if ("string" !== typeof JJ) return JJ;
      for (let ZJ = 0; ZJ < JJ.length; ZJ++) {
        const cJ = JJ.charCodeAt(ZJ);
        if (cJ >= 55296 && cJ <= 57343) return xJ.decode(PJ.encode(JJ))
      }
      return JJ
    }
    const PJ = new TextEncoder,
      xJ = new TextDecoder;

    function FJ(JJ) {
      return JJ
    }
    let iJ;

    function hJ(JJ) {
      return null === JJ || "object" !== typeof JJ ? JJ : [WJ(JJ.policy), WJ(JJ.wP)]
    }

    function SJ(JJ) {
      return null === JJ || "object" !== typeof JJ ? JJ : [nJ(JJ.Ts, FJ), nJ(JJ.Cx, FJ)]
    }

    function RJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.HW), WJ(ZJ.aW)];
      var ZJ
    }

    function CJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [ZJ.id, ZJ.Ei];
      var ZJ
    }

    function tJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [ZJ.vc, WJ(ZJ.zc), ZJ.Qc, WJ(ZJ.kc), ZJ.uc, ZJ.Oc, ZJ.AW, WJ(ZJ.bW), WJ(ZJ.EW)];
      var ZJ
    }

    function gJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [nJ(ZJ.jP, FJ), ZJ.IP];
      var ZJ
    }

    function pJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [nJ(ZJ.di, (JJ => WJ(JJ))), WJ(ZJ.Mi), ZJ.Yi];
      var ZJ
    }

    function qJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [nJ(ZJ.jx, FJ), WJ(ZJ.Ix), WJ(ZJ.wx), ZJ.Lx];
      var ZJ
    }

    function jJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.xs), WJ(ZJ.Fs)];
      var ZJ
    }

    function IJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.LP)];
      var ZJ
    }

    function wJ(JJ) {
      return WJ(JJ)
    }

    function LJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.oi), WJ(ZJ.Jh), WJ(ZJ.policy), WJ(ZJ.wP), nJ(ZJ.Zh, (JJ => WJ(JJ)))];
      var ZJ
    }

    function AJ(JJ) {
      return hJ(JJ)
    }

    function bJ(JJ) {
      return hJ(JJ)
    }

    function EJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.Li)];
      var ZJ
    }

    function HJ(JJ) {
      return JJ
    }

    function aJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.Gi), WJ(ZJ.ki)];
      var ZJ
    }

    function vJ(JJ) {
      return WJ(JJ)
    }

    function zJ(JJ) {
      return SJ(JJ)
    }

    function QJ(JJ) {
      return SJ(JJ)
    }

    function VJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.Ci)];
      var ZJ
    }

    function GJ(JJ) {
      return (iJ ??= (0, eJ.d)().map((JJ => JJ.name)), iJ).map((ZJ => {
        return "string" === typeof(cJ = JJ[ZJ]) ? WJ(cJ) : nJ(cJ, FJ);
        var cJ
      }))
    }

    function kJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [ZJ.GW, ZJ.kW, ZJ.dW];
      var ZJ
    }
  },
  6054: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      h: () => PJ
    });
    var eJ = cJ(2333),
      sJ = cJ(6056);
    let nJ = null;

    function WJ(JJ) {
      nJ = {
        pack: JJ.metaData.id === eJ.c ? null : JJ
      }
    }

    function PJ(JJ) {
      return !(null === nJ || !(0, sJ.d)(nJ.pack, JJ)) && (nJ = null, !0)
    }
  },
  42841: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      followPageUiPack: () => Nh,
      packForGame: () => lh,
      playWasmGame: () => ZS,
      prefetchWasmPreviews: () => HF,
      setGamePackConfirm: () => ri,
      startWasmPlay: () => mh,
      startWasmPreviews: () => EF
    });
    var eJ = cJ(186),
      sJ = cJ(1273),
      nJ = cJ(150),
      WJ = cJ(40661),
      PJ = cJ(2085),
      xJ = cJ(18),
      FJ = cJ(5542),
      iJ = cJ(1377),
      hJ = cJ(1858),
      SJ = cJ(1385),
      RJ = cJ(40881),
      CJ = cJ(1332),
      tJ = cJ(10291),
      gJ = cJ(171),
      pJ = cJ(4081),
      qJ = cJ(1951),
      jJ = cJ(4119);
    let IJ = null,
      wJ = null,
      LJ = null,
      AJ = !1,
      bJ = "previews",
      EJ = null,
      HJ = !1,
      aJ = 0;

    function vJ(JJ) {
      bJ = JJ
    }

    function zJ(JJ) {
      var ZJ;
      const cJ = JJ instanceof Error ? JJ.name : null;
      return null !== (ZJ = gJ.d.find((JJ => JJ === cJ))) && void 0 !== ZJ ? ZJ : "other"
    }

    function QJ() {
      IJ ??= performance.now()
    }

    function VJ(JJ) {
      wJ ??= performance.now(), EJ = JJ, aJ > 0 && GJ()
    }

    function GJ() {
      null !== wJ && null !== EJ && (0, CJ.w)("wasm_loaded", wJ, `${EJ}:${(0,pJ.n)()}`)
    }
    const kJ = {
      ready: () => {
        qJ.c.markAdmissionAwaited()
      },
      adEnded: () => {
        qJ.c.markJoinAdEnded()
      },
      admitted: () => {
        qJ.c.markAdmitted()
      }
    };
    var dJ = cJ(40888),
      MJ = cJ(40790),
      YJ = cJ(38026),
      uJ = cJ(1591),
      OJ = cJ(40627),
      KJ = cJ(10250),
      lJ = cJ(38044),
      NJ = cJ(42847),
      yJ = cJ(5671),
      DJ = cJ(42576),
      BJ = cJ(42634),
      rJ = cJ(42579);
    const mJ = {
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

    function fJ(JJ) {
      const ZJ = {
        ...BJ.c[JJ]
      };
      for (const cJ of Object.keys(mJ[JJ])) delete ZJ[cJ];
      return ZJ
    }

    function XJ() {
      var JJ, ZJ;
      return null === (JJ = null === (ZJ = (0, DJ.f)()) || void 0 === ZJ ? void 0 : ZJ.localPlayerAlive()) || void 0 === JJ || JJ
    }

    function UJ() {
      var JJ, ZJ;
      return null !== (JJ = null === (ZJ = (0, DJ.f)()) || void 0 === ZJ ? void 0 : ZJ.localDeaths()) && void 0 !== JJ ? JJ : null
    }
    const TJ = {
        current: XJ,
        watch: JJ => {
          let ZJ = XJ(),
            cJ = UJ();
          return (0, yJ.y)((() => {
            const eJ = XJ(),
              sJ = UJ(),
              nJ = null !== sJ && null !== cJ && sJ !== cJ;
            cJ = sJ, nJ ? (ZJ || JJ(!0), JJ(!1), eJ && JJ(!0), ZJ = eJ) : eJ !== ZJ && (ZJ = eJ, JJ(eJ))
          }))
        }
      },
      oJ = {
        states: {
          ...fJ("states"),
          localPlayerAlive: TJ
        },
        events: {
          ...fJ("events"),
          localPlayerAliveSet: {
            watch: TJ.watch
          }
        },
        commands: {
          ...fJ("commands"),
          respawn: () => {
            var JJ;
            null === (JJ = (0, DJ.f)()) || void 0 === JJ || JJ.respawn()
          },
          playEmote: JJ => {
            var ZJ;
            null === (ZJ = (0, DJ.f)()) || void 0 === ZJ || ZJ.send(rJ.b.PlayEmote, (0, rJ.G)({
              LP: JJ
            }))
          },
          applyTemporaryThirdPerson: JJ => {
            var ZJ;
            let {
              durationMs: cJ
            } = JJ;
            null === (ZJ = (0, DJ.f)()) || void 0 === ZJ || ZJ.thirdPersonFor(cJ)
          },
          bindCustomButtonKeys: JJ => {
            var ZJ;
            null === (ZJ = (0, DJ.f)()) || void 0 === ZJ || ZJ.bindCustomButtonKeys(JJ)
          },
          pressCustomButton: JJ => {
            var ZJ;
            let {
              id: cJ,
              down: eJ
            } = JJ;
            null === (ZJ = (0, DJ.f)()) || void 0 === ZJ || ZJ.pressCustomButton(cJ, eJ)
          },
          setLookSensitivity: () => {},
          wakeUp: JJ => {
            const ZJ = (0, rJ.N)({
                Ci: JJ
              }),
              cJ = () => {
                const JJ = (0, DJ.f)();
                return !(null !== JJ && void 0 !== JJ && JJ.isSessionLive) || JJ.send(rJ.b.StopSleeping, ZJ)
              };
            if (!cJ()) {
              const JJ = (0, yJ.y)((() => {
                cJ() && JJ()
              }))
            }
          },
          setCameraZoom: JJ => {
            var ZJ;
            null === (ZJ = (0, DJ.f)()) || void 0 === ZJ || ZJ.setCameraZoom(JJ)
          }
        },
        queries: fJ("queries"),
        lookups: {
          ...fJ("lookups"),
          cameraZoom: () => {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = (0, DJ.f)()) || void 0 === ZJ ? void 0 : ZJ.cameraZoom()) && void 0 !== JJ ? JJ : 0
          }
        }
      };
    var JZ = cJ(40648),
      ZZ = cJ(42765),
      cZ = cJ(42774),
      eZ = cJ(42850),
      sZ = cJ(1287),
      nZ = cJ(90),
      WZ = cJ(5324),
      PZ = cJ(2450),
      xZ = cJ(1181);
    const FZ = {
      XP: () => (0, sZ.f)(),
      inbuiltOverwritten: () => WZ.g,
      reflectApplyHit: () => xZ.b,
      definerHit: () => nZ.currentUrl.c,
      emitReplaced: () => (0, xJ.d)(),
      confirmMesh: () => (0, PZ.c)(),
      confirmMeshHitStack: () => (0, PZ.g)()
    };
    var iZ = cJ(42781),
      hZ = cJ(42858);
    var SZ = cJ(16),
      RZ = cJ(2092),
      CZ = cJ(2149),
      tZ = cJ(1757),
      gZ = cJ(2193),
      pZ = cJ(1201),
      qZ = cJ(1278),
      jZ = cJ(37780);

    function IZ() {
      return qZ.d.get().getCurrentLanguageCode()
    }

    function wZ(JJ) {
      const ZJ = () => {
        JJ({
          translate: (JJ, ZJ) => (0, pZ.r)(IZ(), JJ, ZJ),
          keyBindingText: JJ => {
            const ZJ = (0, CZ.t)(JJ, SZ.d.get("isTouchScreen"));
            return null !== ZJ ? (0, pZ.t)(IZ(), ZJ.translationKey, ZJ.params) : (0, CZ.p)((0, CZ.q)(JJ))
          },
          isFriend: gZ.f,
          hiddenNames: RZ.d.shown,
          loadsFontRest: (0, jZ.b)(IZ())
        })
      };
      let cJ = !1;
      const eJ = () => {
          const JJ = IZ();
          (0, pZ.j)(JJ).then((() => {
            cJ || JJ !== IZ() || ZJ()
          }))
        },
        sJ = () => tZ.e.getSocialState().friends.map((JJ => JJ.name.toLowerCase())).sort().join(" ");
      let nJ = sJ();
      ZJ(), eJ();
      const WJ = [(0, qZ.g)((() => {
        ZJ(), eJ()
      })), (0, xJ.k)("customBindingsChanged", ZJ), (0, xJ.k)("appManagerUpdated|isTouchScreen", ZJ), (0, gZ.d)((() => {
        const JJ = sJ();
        JJ !== nJ && (nJ = JJ, ZJ())
      })), RZ.d.subscribe(ZJ)];
      return () => {
        cJ = !0;
        for (const JJ of WJ) JJ()
      }
    }
    var LZ = cJ(1208),
      AZ = cJ(5239),
      bZ = cJ(38316);
    const EZ = {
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
      wasmScreens: LZ.wasmScreens
    };
    let HZ = null;

    function aZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === HZ ? function(JJ) {
        var ZJ, cJ;
        let eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [sJ, nJ] = JJ.split(":"), WJ = null !== (ZJ = null === (cJ = EZ[sJ]) || void 0 === cJ ? void 0 : cJ[nJ]) && void 0 !== ZJ ? ZJ : JJ;
        return WJ.replace(/\{\{(\w+)\}\}/g, ((JJ, ZJ) => {
          var cJ;
          return null !== (cJ = eJ[ZJ]) && void 0 !== cJ ? cJ : JJ
        }))
      }(JJ, ZJ) : HZ(JJ, ZJ)
    }

    function vZ(JJ, ZJ) {
      (0, AZ.e)();
      const cJ = document.createElement("div");
      cJ.setAttribute("role", "alertdialog"), cJ.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const eJ = document.createElement("div");
      eJ.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const sJ = document.createElement("h2");
      sJ.textContent = aZ(JJ.title);
      const nJ = document.createElement("p");
      if (nJ.textContent = aZ(JJ.help, JJ.helpValues), nJ.style.whiteSpace = "pre-line", eJ.append(sJ, nJ), JJ.discordLink) {
        const JJ = document.createElement("a");
        JJ.href = bZ.c, JJ.target = "_blank", JJ.rel = "noreferrer", JJ.style.color = "#8ab4ff", JJ.textContent = aZ("wasmScreens:reportOnDiscord"), eJ.append(JJ)
      }
      const WJ = document.createElement("div");
      return WJ.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", eJ.append(WJ), cJ.append(eJ), document.body.append(cJ), new Promise((eJ => {
        const sJ = JJ => {
            null === ZJ || void 0 === ZJ || ZJ.removeEventListener("abort", nJ), cJ.remove(), eJ(JJ)
          },
          nJ = () => {
            sJ(!1)
          };
        null === ZJ || void 0 === ZJ || ZJ.addEventListener("abort", nJ, {
          once: !0
        });
        const PJ = (JJ, ZJ) => {
          const cJ = document.createElement("button");
          cJ.textContent = aZ(JJ), cJ.style.cssText = "padding:0.5rem 1.25rem;font:inherit", cJ.addEventListener("click", (() => {
            sJ(ZJ)
          })), WJ.append(cJ)
        };
        null !== JJ.cancel && PJ(JJ.cancel, !1), PJ(JJ.confirm, !0)
      }))
    }
    var zZ = cJ(10239),
      QZ = cJ(646),
      VZ = cJ(1084),
      GZ = cJ(2121),
      kZ = cJ(365),
      dZ = cJ(2407),
      MZ = cJ(37619),
      YZ = cJ(2414),
      uZ = cJ(40315),
      OZ = cJ(5560),
      KZ = cJ(42654),
      lZ = cJ(704),
      NZ = cJ(676),
      yZ = cJ(701),
      DZ = cJ(4136),
      BZ = cJ(2113),
      rZ = cJ(2455),
      mZ = cJ(4582);
    let fZ = null;
    var XZ = cJ(1215),
      UZ = cJ(1229),
      TZ = cJ(1962),
      oZ = cJ(5166),
      Jc = cJ(5219),
      Zc = cJ(4770),
      cc = cJ(43),
      ec = cJ(360),
      sc = cJ(351),
      nc = cJ(35376),
      Wc = cJ(336),
      Pc = cJ(42865),
      xc = cJ(5674),
      Fc = cJ(5188);
    var ic = cJ(5197),
      hc = cJ(31);

    function Sc(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var cJ;
        const eJ = ZJ(),
          sJ = JJ ? eJ.getContext("webgl") : eJ.getContext("webgl2");
        return null !== sJ && (null === (cJ = sJ.getExtension("WEBGL_lose_context")) || void 0 === cJ || cJ.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Rc = cJ(1777);
    var Cc = cJ(39194),
      tc = cJ(42870);
    class gc {
      constructor(JJ, ZJ, cJ) {
        this.showView = JJ, this.holdForAd = ZJ, this.render = cJ
      }
      pointerUnlockRequestsChanged() {
        (0, Pc.y)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, Pc.p)())
        }]
      }
      setGameViewShown(JJ) {
        this.showView(JJ)
      }
      setGameView(JJ) {
        (0, tc.m)(JJ)
      }
      videoAdHold(JJ, ZJ) {
        this.holdForAd(JJ, ZJ)
      }
      gameRender() {
        return this.render()
      }
    }
    class pc {
      leave(JJ) {
        ! function(JJ) {
          if (null !== (0, SJ.b)().websocketUrl) try {
            (0, yJ.I)().leaveGame(JJ)
          } finally {
            (0, SJ.p)({
              websocketUrl: null
            })
          }
        }(JJ)
      }
      isReplay() {
        return !1
      }
    }
    class qc {
      constructor(JJ) {
        this.workMs = JJ
      }
      watchFrameStarts(JJ) {
        return (0, yJ.s)(JJ)
      }
      watchFrames(JJ) {
        return (0, yJ.q)(JJ)
      }
      watchTicks(JJ) {
        return (0, yJ.y)(JJ)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var jc = cJ(42835),
      Ic = cJ(42874);

    function wc(JJ) {
      return JJ >= 0 ? Math.min(1, JJ) : 0
    }

    function Lc(JJ, ZJ) {
      const {
        fade: cJ
      } = JJ;
      return null === cJ || ZJ - cJ.at >= cJ.ms ? JJ.volume : cJ.from + (JJ.volume - cJ.from) * Math.max(0, (ZJ - cJ.at) / cJ.ms)
    }

    function Ac(JJ) {
      const ZJ = Object.entries(JJ),
        cJ = new Uint32Array(ZJ.length);
      let eJ = 0;
      for (const [WJ, [, PJ]] of ZJ.entries()) cJ[WJ] = PJ.length, eJ += PJ.length;
      const sJ = new Float64Array(3 * eJ);
      let nJ = 0;
      for (const [, WJ] of ZJ)
        for (const JJ of WJ) sJ.set(JJ, nJ), nJ += 3;
      return {
        blocks: ZJ.map((JJ => {
          let [ZJ] = JJ;
          return ZJ
        })).join("\0"),
        counts: cJ,
        values: sJ
      }
    }
    class bc {
      constructor(JJ, ZJ) {
        this.core = JJ, this.warn = ZJ, this.latest = 0
      }
      async feed() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ec;
        const ZJ = ++this.latest;
        let cJ;
        try {
          cJ = await JJ()
        } catch (eJ) {
          return void(this.core.isStopped || ZJ !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", eJ))
        }
        ZJ === this.latest && (this.core.setBlockColours(cJ) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Ec() {
      return Ac((await cJ.e(235).then((() => cJ(35566)))).averageColors)
    }
    var Hc = cJ(5680),
      ac = cJ(5685),
      vc = cJ(42624),
      zc = cJ(4533),
      Qc = cJ(37577),
      Vc = cJ(42721),
      Gc = cJ(638),
      kc = cJ(38543),
      dc = cJ(636),
      Mc = cJ(378),
      Yc = cJ(42682);
    const uc = [3e4, 12e4, 3e5];
    class Oc extends Error {}
    const Kc = {
      mobTypes: Gc.o,
      vehicleTypes: kc.c,
      mobAiStates: Gc.m,
      playerPoses: dc.m
    };
    var lc = cJ(42664),
      Nc = cJ(42698),
      yc = cJ(42750),
      Dc = cJ(1334),
      Bc = cJ(4074),
      rc = cJ(42878),
      mc = cJ(42881),
      fc = cJ(2479),
      Xc = cJ(40612),
      Uc = cJ(5695),
      Tc = cJ(3445);
    const oc = Tc.z.KeysDisabled | Tc.z.LookFrozen | Tc.z.ClicksSuppressed,
      Je = fc.k;
    var Ze = (0, mc.b)("resumingConn");
    class ce {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = JJ, this.now = ZJ, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, Ze, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Xc.e({
          reconnect: JJ => this.reconnect(JJ),
          isLive: () => JJ.isLive(),
          onReconnected: ZJ => {
            this.landed = ZJ, JJ.onReconnected(ZJ), this.landIfResumed()
          },
          onGaveUp: (ZJ, cJ) => {
            this.abortAttempt(), JJ.onGaveUp(ZJ, cJ)
          },
          freeze: ZJ => {
            JJ.oV(ZJ), (0, Uc.h)(oc, ZJ ? oc : 0, "reconnectFreeze")
          },
          releaseSeat: JJ => {
            this.releaseSeat(JJ)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, rc.e)(this, Ze)[Ze]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(JJ) {
        let {
          conn: ZJ,
          graceMs: cJ,
          sessionBased: eJ,
          replayOffer: sJ
        } = JJ;
        this.session.onInitialInfo(cJ, eJ), this.isResuming() && (this.initialInfoConn = ZJ, this.initialInfoOffer = sJ, this.landIfResumed())
      }
      onResumeComplete(JJ) {
        0 !== JJ && (JJ === (0, rc.e)(this, Ze)[Ze] ? ((0, rc.e)(this, Ze)[Ze] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = JJ))
      }
      onDropped(JJ) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, rc.e)(this, Ze)[Ze] = 0, this.session.onConnectionLost(JJ)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, rc.e)(this, Ze)[Ze] = 0, this.session.end()
      }
      reconnect(JJ) {
        const ZJ = this.attempt;
        if (null !== ZJ && this.awaitingJoinRoom(ZJ)) return ZJ.result;
        this.abortAttempt();
        const cJ = new AbortController,
          eJ = this.drops,
          sJ = {
            attachedAt: null
          },
          nJ = this.shell.reconnect(JJ, cJ.signal, (() => {
            sJ.attachedAt = this.now()
          })).then((JJ => {
            if (this.clearAttempt(WJ), this.drops !== eJ) throw new Error("the resumed room dropped before its attempt settled");
            return JJ
          }), (JJ => {
            throw this.clearAttempt(WJ), JJ
          })),
          WJ = {
            abort: cJ,
            socket: sJ,
            result: nJ
          };
        return this.attempt = WJ, nJ
      }
      clearAttempt(JJ) {
        this.attempt === JJ && (this.attempt = null)
      }
      abortAttempt() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const ZJ = this.attempt;
        this.attempt = null, null === ZJ || void 0 === ZJ || ZJ.abort.abort(JJ)
      }
      awaitingJoinRoom(JJ) {
        const ZJ = JJ.socket.attachedAt;
        return null !== ZJ && this.now() - ZJ < Je
      }
      releaseSeat(JJ) {
        const ZJ = this.attempt,
          cJ = null !== ZJ && this.awaitingJoinRoom(ZJ);
        this.abortAttempt(new ZZ.u), cJ || this.shell.releaseSeat(JJ)
      }
      landIfResumed() {
        const JJ = this.landed;
        if (null !== JJ && JJ.conn === this.initialInfoConn) {
          const ZJ = this.initialInfoOffer && this.completedEarlyConn !== JJ.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !ZJ) return void this.session.onResumed();
          (0, rc.e)(this, Ze)[Ze] = JJ.conn, this.session.onResuming()
        }
      }
    }
    var ee = cJ(40620),
      se = cJ(42890),
      ne = cJ(38039),
      We = cJ(38035),
      Pe = cJ(2333),
      xe = cJ(2040),
      Fe = cJ(5064),
      ie = cJ(42728),
      he = cJ(6054);

    function Se(JJ) {
      let {
        pack: ZJ,
        gameSource: cJ
      } = JJ;
      if (null !== cJ && "" !== cJ) return `game:${cJ}`;
      if (null === ZJ) return "default";
      const {
        id: eJ,
        version: sJ
      } = ZJ.metaData;
      if (eJ !== Pe.r.CUSTOM) return `${eJ}@${sJ}`;
      const nJ = [];
      for (const WJ of [ZJ.textureOverrides, ZJ.modelOverrides, ZJ.animations])
        for (const [JJ, ZJ] of Object.entries(null !== WJ && void 0 !== WJ ? WJ : {})) nJ.push(`${JJ}:${ZJ.length}`);
      return `${eJ}:${(0,xe.s)(nJ.join())}`
    }
    var Re = cJ(5209),
      Ce = cJ(4549),
      te = cJ(42894),
      ge = cJ(680),
      pe = cJ(4553),
      qe = cJ(80),
      je = cJ(4163),
      Ie = cJ(4154),
      we = cJ(5304),
      Le = cJ(5072),
      Ae = cJ(42759),
      be = cJ(42755),
      Ee = cJ(3452),
      He = cJ(1748),
      ae = cJ(1792),
      ve = cJ(1325),
      ze = cJ(98),
      Qe = cJ(317),
      Ve = cJ(40659),
      Ge = cJ(3460),
      ke = cJ(5692);
    const de = new Set([Hc.ub.KeyDown, Hc.ub.MouseMove, Hc.ub.MouseDown, Hc.ub.Wheel, Hc.ub.TouchStart, Hc.ub.TouchMove]);

    function Me(JJ) {
      return (JJ.shiftKey ? Hc.Nb.Shift : 0) | (JJ.ctrlKey ? Hc.Nb.Ctrl : 0) | (JJ.altKey ? Hc.Nb.Alt : 0) | (JJ.metaKey ? Hc.Nb.Meta : 0) | ("repeat" in JJ && JJ.repeat ? Hc.Nb.Repeat : 0) | (JJ.isTrusted ? 0 : Hc.Nb.Untrusted | function(JJ) {
        try {
          const {
            editable: ZJ,
            outsideView: cJ
          } = (0, Ve.g)(JJ.target);
          return (ZJ ? Hc.Nb.UntrustedEditable : 0) | (cJ ? Hc.Nb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(JJ))
    }

    function Ye(JJ) {
      return "touchOnly" !== (0, ze.d)() && "function" === typeof JJ.requestPointerLock
    }

    function ue(JJ) {
      return 0 === JJ.button ? JJ.altKey ? ke.k["Alt+Left Click"] : ke.k.Mouse1 : 1 === JJ.button ? ke.k.Mouse2 : ke.k.Mouse3
    }
    const Oe = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Ke = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      le = 32768,
      Ne = 1;

    function ye(JJ) {
      return Math.min(Math.max(Math.round(JJ), 0), 65535)
    }

    function De(JJ, ZJ, cJ) {
      const eJ = [],
        sJ = (JJ, ZJ, cJ, sJ) => {
          const nJ = JJ => {
            (0, ae.x)(JJ) || cJ(JJ)
          };
          JJ.addEventListener(ZJ, nJ, sJ), eJ.push((() => {
            JJ.removeEventListener(ZJ, nJ, sJ)
          }))
        },
        nJ = {
          capture: !0,
          passive: !0
        },
        WJ = (JJ, cJ, eJ, sJ, nJ) => (!(0, Ge.d)() || !de.has(JJ)) && (ZJ(JJ, cJ, eJ, sJ, nJ), !0),
        PJ = () => document.pointerLockElement === JJ,
        xJ = (0, Qe.f)(),
        FJ = JJ => {
          JJ.ctrlKey && cJ.ctrlCombosAreGames() && !(0, Uc.f)(JJ.target) && JJ.preventDefault()
        },
        iJ = (JJ, eJ, sJ) => {
          cJ.inspect(JJ, eJ, !1), ZJ(Hc.ub.KeyUp, eJ, 0, 0, (0, Ee.s)(sJ, JJ.timeStamp)), cJ.keyReleased(eJ)
        },
        hJ = new Map,
        SJ = (JJ, ZJ, cJ) => JJ[cJ] || ("AltRight" === ZJ || "ControlLeft" === ZJ) && JJ.getModifierState("AltGraph"),
        RJ = new Map,
        CJ = () => {
          hJ.clear(), RJ.clear()
        },
        tJ = JJ => {
          if (JJ.isTrusted && document.hasFocus())
            for (const [ZJ, cJ] of RJ) RJ.delete(ZJ), SJ(JJ, ZJ, cJ) || (hJ.delete(ZJ), iJ(JJ, ke.k[ZJ], Me(JJ)))
        };
      JJ.tabIndex = -1;
      let gJ = 0,
        pJ = 0;
      const qJ = () => {
        const ZJ = JJ.getBoundingClientRect();
        gJ = ZJ.left, pJ = ZJ.top
      };
      let jJ = "mouse";
      const IJ = () => !PJ() && ("mouse" === jJ || !cJ.touchUiShown()),
        wJ = (JJ, ZJ, cJ) => {
          const eJ = (ye(JJ.clientX - gJ) | ye(JJ.clientY - pJ) << 16) >>> 0;
          WJ(Hc.ub.MouseMove, Hc.Pb.Point, ZJ, cJ, eJ)
        };
      let LJ = !1,
        AJ = 0;
      const bJ = () => {
        LJ && (LJ = !1, cJ.viewShown() && (0, Pc.O)())
      };
      eJ.push((() => {
        clearTimeout(AJ)
      })), sJ(window, "keydown", (JJ => {
        "Escape" === JJ.key ? (0, Pc.F)(!0) : JJ.repeat || (0, Uc.f)(JJ.target) || (LJ = !0, clearTimeout(AJ), AJ = window.setTimeout(bJ, 0))
      }), nJ), sJ(window, "keydown", (JJ => {
        bJ(), FJ(JJ), tJ(JJ);
        const ZJ = ke.k[JJ.code];
        if ("number" !== typeof ZJ || !cJ.viewShown()) return;
        const eJ = (0, Uc.f)(JJ.target);
        eJ || !cJ.prevents(ZJ) && !Oe.has(JJ.code) || JJ.preventDefault(), JJ.repeat || cJ.inspect(JJ, ZJ, !0), WJ(Hc.ub.KeyDown, ZJ, 0, 0, (0, Ee.s)(Me(JJ), JJ.timeStamp)) && hJ.set(JJ.code, ZJ), eJ || cJ.keyPressed(ZJ)
      }), {
        capture: !1,
        passive: !1
      }), sJ(window, "keyup", (JJ => {
        "Escape" === JJ.key && (0, Pc.F)(!1), FJ(JJ), hJ.delete(JJ.code), RJ.delete(JJ.code), tJ(JJ);
        const ZJ = ke.k[JJ.code];
        "number" === typeof ZJ && iJ(JJ, ZJ, Me(JJ))
      }), {
        capture: !0,
        passive: !1
      }), sJ(window, "mousemove", (JJ => {
        "mouse" === jJ && IJ() ? wJ(JJ, JJ.movementX, JJ.movementY) : PJ() ? WJ(Hc.ub.MouseMove, Hc.Pb.Stamped, JJ.movementX, JJ.movementY, (0, Ee.s)(0, JJ.timeStamp)) : WJ(Hc.ub.MouseMove, 0, JJ.movementX, JJ.movementY, 0)
      }), nJ);
      let EJ = 0,
        HJ = 0;
      const aJ = [];
      let vJ = !1,
        zJ = !1;
      sJ(JJ, "mousedown", (JJ => {
        if ((0, Ge.d)()) return;
        tJ(JJ);
        const eJ = 1 << JJ.button;
        if (!PJ() && (0, Pc.M)() && (0, Pc.f)() && (zJ = !0, !vJ)) return void(EJ |= eJ);
        EJ &= ~eJ;
        const sJ = JJ.button <= 2 ? ue(JJ) : void 0;
        void 0 !== sJ && (aJ[JJ.button] = sJ, cJ.inspect(JJ, sJ, !0)), IJ() && wJ(JJ, 0, 0), ZJ(Hc.ub.MouseDown, JJ.button, JJ.clientX, JJ.clientY, (0, Ee.s)(Me(JJ), JJ.timeStamp)), HJ |= eJ, void 0 !== sJ && cJ.keyPressed(sJ)
      }), nJ), sJ(window, "mouseup", (JJ => {
        var eJ;
        tJ(JJ);
        const sJ = 1 << JJ.button,
          nJ = 0 !== (EJ & ~HJ & sJ);
        if (EJ &= ~sJ, HJ &= ~sJ, nJ) return;
        const WJ = JJ.button <= 2 ? null !== (eJ = aJ[JJ.button]) && void 0 !== eJ ? eJ : ue(JJ) : void 0;
        void 0 !== WJ && cJ.inspect(JJ, WJ, !1), ZJ(Hc.ub.MouseUp, JJ.button, JJ.clientX, JJ.clientY, (0, Ee.s)(Me(JJ), JJ.timeStamp)), void 0 !== WJ && cJ.keyReleased(WJ)
      }), nJ), sJ(JJ, "contextmenu", (JJ => {
        JJ.preventDefault()
      }), {
        passive: !1
      });
      const QJ = JJ => {
        (PJ() || (0, Pc.l)() && (0, ve.w)()) && (JJ.ctrlKey || xJ && !document.fullscreenElement) && JJ.preventDefault()
      };
      sJ(JJ, "wheel", (JJ => {
        QJ(JJ), tJ(JJ), WJ(Hc.ub.Wheel, JJ.deltaMode, JJ.deltaX, JJ.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const VJ = {
          capture: !0,
          passive: !1
        },
        GJ = JJ => {
          JJ ? window.addEventListener("wheel", QJ, VJ) : window.removeEventListener("wheel", QJ, VJ)
        };
      GJ((0, Pc.l)()), eJ.push((0, Pc.u)(GJ)), eJ.push((() => {
        GJ(!1)
      }));
      const kJ = new Map,
        dJ = new Set,
        MJ = JJ => {
          const ZJ = "stylus" === JJ.touchType;
          for (const cJ of kJ.values())
            if (!cJ.touched && (ZJ || Math.abs(JJ.clientX - cJ.x) <= Ne && Math.abs(JJ.clientY - cJ.y) <= Ne)) return cJ.touched = !0, !0;
          return !1
        },
        YJ = JJ => 32767 & JJ,
        uJ = new Set,
        OJ = JJ => cJ => {
          const eJ = (0, Ee.s)(Me(cJ), cJ.timeStamp);
          JJ !== Hc.ub.TouchStart && JJ !== Hc.ub.TouchMove || ((JJ, cJ) => {
            const eJ = JJ.touches;
            if (eJ)
              for (const sJ of uJ) {
                let JJ = !1;
                for (let ZJ = 0; ZJ < eJ.length && !JJ; ZJ++) JJ = YJ(eJ[ZJ].identifier) === sJ;
                JJ || (uJ.delete(sJ), ZJ(Hc.ub.TouchCancel, sJ, 0, 0, cJ))
              }
          })(cJ, eJ);
          const sJ = cJ.changedTouches;
          for (let ZJ = 0; ZJ < sJ.length; ZJ++) {
            const cJ = sJ[ZJ];
            if (JJ === Hc.ub.TouchStart && MJ(cJ) && dJ.add(cJ.identifier), dJ.has(cJ.identifier)) {
              JJ !== Hc.ub.TouchEnd && JJ !== Hc.ub.TouchCancel || dJ.delete(cJ.identifier);
              continue
            }
            const nJ = YJ(cJ.identifier),
              PJ = WJ(JJ, nJ, cJ.clientX - gJ, cJ.clientY - pJ, eJ);
            JJ === Hc.ub.TouchStart ? PJ && uJ.add(nJ) : JJ !== Hc.ub.TouchMove && uJ.delete(nJ)
          }
        },
        KJ = OJ(Hc.ub.TouchStart);
      sJ(JJ, "touchstart", (JJ => {
        JJ.preventDefault(), (0, Ge.d)() || (cJ.touchStarting(), KJ(JJ))
      }), {
        passive: !1
      }), sJ(JJ, "touchmove", OJ(Hc.ub.TouchMove), nJ), sJ(JJ, "touchend", OJ(Hc.ub.TouchEnd), nJ), sJ(JJ, "touchcancel", OJ(Hc.ub.TouchCancel), nJ);
      const lJ = JJ => le | 32767 & JJ,
        NJ = (JJ, ZJ) => {
          WJ(JJ, lJ(ZJ.pointerId), ZJ.clientX - gJ, ZJ.clientY - pJ, (0, Ee.s)(Me(ZJ), ZJ.timeStamp))
        };
      sJ(window, "pointerdown", (ZJ => {
        jJ = ZJ.pointerType, "mouse" === ZJ.pointerType && ZJ.target !== JJ && cJ.viewShown() && (0, Pc.R)()
      }), nJ), sJ(JJ, "pointerdown", (JJ => {
        "pen" === JJ.pointerType && 0 === JJ.button && (0, Pc.l)() && (0, ve.w)() && (JJ.preventDefault(), (0, Ge.d)() || (kJ.set(JJ.pointerId, {
          x: JJ.clientX,
          y: JJ.clientY,
          touched: !1
        }), cJ.touchStarting(), NJ(Hc.ub.TouchStart, JJ)))
      }), {
        passive: !1
      }), sJ(window, "pointermove", (JJ => {
        jJ = JJ.pointerType, kJ.has(JJ.pointerId) && NJ(Hc.ub.TouchMove, JJ), "mouse" !== JJ.pointerType && IJ() && wJ(JJ, 0, 0)
      }), nJ);
      const yJ = JJ => ZJ => {
        kJ.delete(ZJ.pointerId) && NJ(JJ, ZJ)
      };
      sJ(window, "pointerup", yJ(Hc.ub.TouchEnd), nJ), sJ(window, "pointercancel", yJ(Hc.ub.TouchCancel), nJ);
      let DJ = 0,
        BJ = !1;
      const rJ = () => {
          DJ = 0, BJ && cJ.coverHeld() || (qJ(), cJ.resized())
        },
        mJ = () => {
          if (BJ && cJ.coverHeld()) return;
          const JJ = cJ.sizeCanvas();
          null !== JJ && (BJ = !0, ZJ(Hc.ub.Resize, 0, JJ.cssWidth, JJ.cssHeight, (0, Ee.k)(JJ.renderScale))), qJ(), cJ.resized(), 0 === DJ && (DJ = requestAnimationFrame(rJ))
        };
      sJ(window, "resize", mJ, nJ), eJ.push(cJ.watchRenderScale(mJ)), eJ.push((() => {
        cancelAnimationFrame(DJ)
      })), sJ(window, "focus", (JJ => {
        JJ.isTrusted && (ZJ(Hc.ub.Focus, 0, 0, 0, 0), cJ.viewShown() && (0, Pc.R)())
      }), {
        passive: !0
      });
      const fJ = () => {
          (0, Pc.F)(!1), EJ = 0
        },
        XJ = () => {
          uJ.clear(), kJ.clear(), dJ.clear()
        };
      let UJ = 0,
        TJ = 0;
      sJ(window, "blur", (eJ => {
        fJ(), (0, Pc.k)();
        for (const JJ of hJ.keys()) {
          const ZJ = Ke.get(JJ);
          void 0 !== ZJ && RJ.set(JJ, ZJ)
        }
        eJ.isTrusted && ((JJ => {
          for (const [cJ, eJ] of kJ) ZJ(Hc.ub.TouchCancel, lJ(cJ), eJ.x, eJ.y, (0, Ee.s)(0, JJ));
          kJ.clear()
        })(eJ.timeStamp), ZJ(Hc.ub.Blur, Hc.l.KeepTouches, 0, 0, 0)), xJ && eJ.isTrusted && (clearTimeout(TJ), TJ = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const JJ of hJ.values()) iJ(eJ, JJ, 0);
            CJ()
          }
        }), 0)), clearTimeout(UJ), UJ = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, ve.w)() && cJ.viewShown() && JJ.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), eJ.push((() => {
        clearTimeout(UJ), clearTimeout(TJ)
      })), sJ(window, "mousedown", (ZJ => {
        xJ && ZJ.isTrusted && !document.hasFocus() && (0, ve.w)() && cJ.viewShown() && (window.focus(), JJ.focus({
          preventScroll: !0
        }))
      }), nJ), sJ(document, "visibilitychange", (() => {
        document.hidden ? (ZJ(Hc.ub.Blur, 0, 0, 0, 0), XJ()) : document.hasFocus() && ZJ(Hc.ub.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), eJ.push((0, Ge.i)((() => {
        fJ(), ZJ(Hc.ub.Blur, Hc.l.Release, 0, 0, 0), cJ.keysReleased(), CJ(), HJ = 0, XJ(), ZJ(Hc.ub.Joystick, 0, 0, 0, 0), document.hasFocus() && ZJ(Hc.ub.Focus, 0, 0, 0, 0)
      })));
      const oJ = !cJ.canLock(),
        JZ = () => oJ && !(0, Pc.l)() ? Hc.oc.Lockless : Hc.oc.Released,
        ZZ = () => {
          PJ() && (vJ = !1, zJ = !1), ZJ(Hc.ub.PointerLock, PJ() ? Hc.oc.Locked : JZ(), 0, 0, 0), (0, Pc.L)(PJ())
        };
      return sJ(document, "pointerlockchange", ZZ, {
        passive: !0
      }), sJ(document, "pointerlockerror", (() => {
        vJ ||= zJ, zJ = !1, (0, Pc.r)()
      }), {
        passive: !0
      }), oJ && eJ.push((0, Pc.u)((() => {
        ZJ(Hc.ub.PointerLock, JZ(), 0, 0, 0)
      }))), mJ(), ZJ(document.hasFocus() ? Hc.ub.Focus : Hc.ub.Blur, 0, 0, 0, 0), ZZ(), () => {
        for (const JJ of eJ.splice(0)) JJ()
      }
    }
    var Be = cJ(4453),
      re = cJ(35413),
      me = cJ(35402),
      fe = cJ(2156);
    const Xe = new Map(ke.b.map(((JJ, ZJ) => [JJ, ZJ]))),
      Ue = ["jump", "primary-fire", "alt-fire"],
      Te = ["primary-fire", "alt-fire"];

    function oe(JJ) {
      return `${fe.b}${JJ}`
    }
    const Zs = ["forward", "backward", "left", "right", "sprint", "jump"];

    function cs(JJ) {
      const ZJ = [];
      for (const cJ of JJ) {
        const JJ = "string" === typeof cJ ? ke.k[cJ] : void 0;
        "number" === typeof JJ && ZJ.push(JJ)
      }
      return ZJ
    }
    class es {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [JJ, ZJ] of Object.entries(ke.f)) this.keys.set(JJ, ZJ);
        this.updateKeySets()
      }
      prevents(JJ) {
        return this.preventKeys.has(JJ)
      }
      moves(JJ) {
        return this.movementKeys.has(JJ)
      }
      checks(JJ, ZJ) {
        return (ZJ ? this.checkedDown : this.checkedUp).has(JJ)
      }
      sync(JJ, ZJ) {
        for (const [cJ, eJ] of this.keys) {
          const sJ = JJ(oe(cJ)),
            nJ = Array.isArray(sJ) ? cs(sJ) : ke.f[cJ];
          (nJ.length !== eJ.length || nJ.some(((JJ, ZJ) => JJ !== eJ[ZJ]))) && this.bind(cJ, nJ, ZJ)
        }
      }
      bind(JJ, ZJ, cJ) {
        const eJ = Xe.get(JJ);
        if (void 0 !== eJ) {
          cJ(Hc.ub.Binding, 0, 0, 0, eJ | Hc.k.Clear << 8);
          for (const nJ of [...ZJ, ...null !== (sJ = ke.i[JJ]) && void 0 !== sJ ? sJ : []]) {
            var sJ;
            cJ(Hc.ub.Binding, nJ, 0, 0, eJ | Hc.k.Add << 8)
          }
          this.keys.set(JJ, ZJ), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const eJ of ke.m)
          for (const ZJ of null !== (JJ = this.keys.get(ke.b[eJ])) && void 0 !== JJ ? JJ : []) {
            var JJ;
            this.preventKeys.add(ZJ)
          }
        this.movementKeys.clear();
        for (const eJ of Zs)
          for (const JJ of null !== (ZJ = this.keys.get(eJ)) && void 0 !== ZJ ? ZJ : []) {
            var ZJ;
            this.movementKeys.add(JJ)
          }
        for (const [eJ, sJ] of [
            [this.checkedDown, Ue],
            [this.checkedUp, Te]
          ]) {
          eJ.clear();
          for (const JJ of sJ)
            for (const ZJ of null !== (cJ = this.keys.get(JJ)) && void 0 !== cJ ? cJ : []) {
              var cJ;
              eJ.add(ZJ)
            }
        }
      }
    }
    var ss = cJ(5687),
      ns = cJ(38170);
    const Ws = "[bloxd-wasm-client]";

    function Ps() {
      return "inGame" === SZ.d.get("gameState") && !(0, He.m)()
    }
    let xs = null;

    function Fs(JJ, ZJ) {
      xs && ZJ.writePendingInput() && xs.push(function(JJ, ZJ) {
        let cJ = "";
        for (const eJ of ZJ) cJ += eJ.toString(16).padStart(2, "0");
        return cJ ? `${JJ} ${cJ}` : String(JJ)
      }(JJ, ZJ.rings.input.written()))
    }
    const is = [];

    function hs(JJ, ZJ, cJ, eJ) {
      JJ === Hc.Z.InputAction && eJ === Hc.pb && is.push(ZJ.getUint32(cJ, !0))
    }
    var Ss = cJ(42900),
      Rs = cJ(280),
      Cs = cJ(110);
    const ts = new Set(["android", "ios"]);
    let gs = null;

    function ps() {
      return gs ??= function() {
        let JJ = null;
        try {
          var ZJ, cJ, eJ;
          const sJ = document.createElement("canvas"),
            nJ = {
              powerPreference: Cs.b
            };
          if (JJ = null !== (ZJ = sJ.getContext("webgl2", nJ)) && void 0 !== ZJ ? ZJ : sJ.getContext("webgl", nJ), !JJ) return null;
          const WJ = JJ.getExtension("WEBGL_debug_renderer_info");
          if (!WJ) return "unknown";
          const PJ = String(null !== (cJ = JJ.getParameter(WJ.UNMASKED_RENDERER_WEBGL)) && void 0 !== cJ ? cJ : "");
          return "" === PJ ? "unknown" : (0, Rs.k)(String(null !== (eJ = JJ.getParameter(WJ.UNMASKED_VENDOR_WEBGL)) && void 0 !== eJ ? eJ : ""), PJ)
        } catch {
          return null
        } finally {
          try {
            var sJ, nJ;
            null === (sJ = JJ) || void 0 === sJ || null === (nJ = sJ.getExtension("WEBGL_lose_context")) || void 0 === nJ || nJ.loseContext()
          } catch {}
        }
      }(), gs
    }

    function qs(JJ) {
      const ZJ = (0, qe.pageOperatingSystem)();
      return null === ZJ ? null : function(JJ, ZJ, cJ) {
        const eJ = "software_adapter" === JJ.reason ? null : JJ.adapter,
          sJ = null === eJ || "" === eJ.vendor ? null : (0, Rs.h)(eJ.vendor, eJ.architecture);
        return null !== sJ && "other_intel" !== sJ ? sJ : ts.has(ZJ) ? null : cJ()
      }(JJ, ZJ, ps)
    }
    const Is = 6e4,
      ws = 3e5;
    var Ls = cJ(4996);
    const As = "wasmJoinWarm",
      bs = 8,
      Es = 64;

    function Hs(JJ) {
      return "number" === typeof JJ && Number.isInteger(JJ) && JJ >= 0 && JJ <= 4294967295
    }

    function as(JJ) {
      if ("object" !== typeof JJ || null === JJ) return !1;
      const {
        game: ZJ,
        codes: cJ
      } = JJ;
      return "string" === typeof ZJ && "" !== ZJ && Array.isArray(cJ) && cJ.every(Hs)
    }

    function vs(JJ) {
      const ZJ = JJ.getItem(As);
      return Array.isArray(ZJ) ? ZJ.filter(as).slice(0, bs) : []
    }

    function zs(JJ) {
      var ZJ;
      const cJ = vs(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hc.k),
        eJ = null === JJ ? cJ[0] : cJ.find((ZJ => ZJ.game === JJ));
      return Uint32Array.from(null !== (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ.codes.slice(0, Es)) && void 0 !== ZJ ? ZJ : [])
    }
    var Qs = cJ(42905),
      Vs = cJ(7);

    function Gs(JJ, ZJ) {
      const cJ = Vs.qb.encode(ZJ);
      ! function(JJ, ZJ) {
        let cJ = ZJ >= 0 ? 2 * ZJ : 2 * -ZJ - 1;
        for (; cJ >= 128;) JJ.push(cJ % 128 | 128), cJ = Math.floor(cJ / 128);
        JJ.push(cJ)
      }(JJ, cJ.length);
      for (const eJ of cJ) JJ.push(eJ)
    }
    let ks, ds, Ms;
    (() => {
      const JJ = [0, "w", "length", "e", 9, "d", "resolv", "then", null, "postCo", "okies", 3, 2, 1, void 0, "b", 4, 5, "a", 8, 196, 16, "c", "TU87nD", "p", 512, 128, "012345", 15, 184, 6, 42, 140, 1023, 63, 12, 255, 151, 76, 133, 32, 24, 7, 18, 10, 19, 64, 44, 65535, 144, 53, 160, 198, "Block ", "image "];

      function ZJ() {}
      const eJ = (0, Vs[JJ[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        sJ = (0, Vs[JJ[1]])("QkFCWUxPTg=="),
        nJ = (0, Vs[JJ[1]])("QW5kZXNpdGU="),
        WJ = (0, Vs[JJ[1]])("U21vb3RoIEdyYW5pdGU="),
        PJ = (0, Vs[JJ[1]])("RGlvcml0ZQ=="),
        xJ = async (eJ, sJ, nJ, WJ) => {
          const [{
            clientSideServerUrls: PJ
          }, {
            HttpPayloadType: xJ,
            postJsonWithMetricsCookiesAndCustomResponse: FJ
          }] = await Promise.all([Promise[JJ[6] + JJ[3]]()[JJ[7]](((...eJ) => (eJ[JJ[2]] = JJ[0], "cLje3i" in ZJ && function(...ZJ) {
            iJ(ZJ[JJ[2]] = JJ[0], ZJ[JJ[4]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ZJ[JJ[5]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ZJ[JJ[3]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", ZJ[JJ[4]].match(ZJ[JJ[5]] + ZJ[JJ[3]]))
          }(), cJ(1215)))), Promise[JJ[6] + JJ[3]]()[JJ[7]](((...eJ) => (eJ[JJ[2]] = JJ[0], "TWMsHq" + JJ[22] in ZJ && function(...ZJ) {
            ZJ[JJ[2]] = JJ[0]
          }(), cJ(1140))))]), hJ = PJ.getHttpUrlFromWebSocketUrl(eJ.endpoint), SJ = eJ[JJ[9] + JJ[10]] === JJ[8] ? JJ[14] : await eJ[JJ[9] + JJ[10]]();
          await FJ("" + hJ + sJ, nJ, {
            retries: WJ
          }, xJ.blob, SJ)
        };
      ks = async (ZJ, cJ) => {
        const sJ = function(JJ, ZJ, cJ, eJ) {
          const sJ = [];
          Gs(sJ, JJ), Gs(sJ, ZJ), Gs(sJ, cJ);
          for (const nJ of eJ) sJ.push(nJ);
          return sJ
        }(ZJ.game, ZJ.lobby, ZJ.sessionId, cJ);
        try {
          await xJ(ZJ, "/persisted/keep-alive", {
            type: "qh",
            data: sJ
          }, JJ[11])
        } catch (eJ) {
          console.warn(eJ)
        }
      };
      const FJ = (...ZJ) => (ZJ[JJ[2]] = JJ[12], Object.getOwnPropertyDescriptor(ZJ[JJ[0]], ZJ[JJ[13]]));

      function iJ() {
        iJ = function() {}
      }
      ds = () => {
        if ((0, Vs.R)(), FJ(navigator, eJ) !== JJ[14]) {
          function cJ(...ZJ) {
            ZJ[JJ[2]] = JJ[0]
          }
          return "aAVbl6X" in ZJ && cJ(), nJ
        }
        return FJ(window, sJ) === JJ[14] ? WJ : PJ
      }, Ms = async eJ => {
        try {
          function sJ() {
            var ZJ = function(...ZJ) {
              function cJ(...ZJ) {
                return ZJ[JJ[2]] = JJ[12], PJ(sJ(xJ(ZJ[JJ[0]]), xJ(ZJ[JJ[13]])))
              }

              function eJ(...ZJ) {
                return ZJ[JJ[2]] = JJ[11],
                  function(...ZJ) {
                    var cJ, eJ, sJ, nJ;
                    for (iJ(ZJ[JJ[2]] = JJ[12], ZJ[-JJ[32]] = ZJ[JJ[13]].length, ZJ[JJ[11]] = Array()), ZJ[JJ[16]] = Array(Math.ceil(ZJ[JJ[0]].length / JJ[12])), cJ = JJ[0]; cJ < ZJ[JJ[16]].length; cJ++) ZJ[JJ[16]][cJ] = ZJ[JJ[0]].charCodeAt(cJ * JJ[12]) << JJ[19] | ZJ[JJ[0]].charCodeAt(cJ * JJ[12] + JJ[13]);
                    for (; ZJ[JJ[16]].length > JJ[0];) {
                      for (iJ(nJ = Array(), sJ = JJ[0]), cJ = JJ[0]; cJ < ZJ[JJ[16]].length; cJ++) iJ(sJ = (sJ << JJ[21]) + ZJ[JJ[16]][cJ], eJ = Math.floor(sJ / ZJ[-JJ[32]]), sJ -= eJ * ZJ[-JJ[32]]), (nJ.length > JJ[0] || eJ > JJ[0]) && (nJ[nJ.length] = eJ);
                      iJ(ZJ[JJ[11]][ZJ[JJ[11]].length] = sJ, ZJ[JJ[16]] = nJ)
                    }
                    for (ZJ[JJ[5]] = "", cJ = ZJ[JJ[11]].length - JJ[13]; cJ >= JJ[0]; cJ--) ZJ[JJ[5]] += ZJ[JJ[13]].charAt(ZJ[JJ[11]][cJ]);
                    for (ZJ[JJ[3]] = Math.ceil(ZJ[JJ[0]].length * JJ[19] / (Math.log(ZJ[JJ[13]].length) / Math.log(JJ[12]))), cJ = ZJ[JJ[5]].length; cJ < ZJ[JJ[3]]; cJ++) ZJ[JJ[5]] = ZJ[JJ[13]][JJ[0]] + ZJ[JJ[5]];
                    return ZJ[JJ[5]]
                  }(sJ(xJ(ZJ[JJ[0]]), xJ(ZJ[JJ[13]])), ZJ[JJ[12]])
              }

              function sJ(...ZJ) {
                iJ(ZJ[JJ[2]] = JJ[12], ZJ[JJ[20]] = FJ(ZJ[JJ[0]])), ZJ[JJ[20]].length > JJ[21] && (ZJ[JJ[20]] = IJ(ZJ[JJ[20]], ZJ[JJ[0]].length * JJ[19]));
                var cJ = Array(JJ[21]),
                  eJ = Array(JJ[21]);
                for (ZJ[JJ[15]] = JJ[0]; ZJ[JJ[15]] < JJ[21]; ZJ[JJ[15]]++) iJ(cJ[ZJ[JJ[15]]] = 909522486 ^ ZJ[JJ[20]][ZJ[JJ[15]]], eJ[ZJ[JJ[15]]] = 1549556828 ^ ZJ[JJ[20]][ZJ[JJ[15]]]);
                return ZJ[JJ[22]] = IJ(cJ.concat(FJ(ZJ[JJ[13]])), JJ[25] + ZJ[JJ[13]].length * JJ[19]), hJ(IJ(eJ.concat(ZJ[JJ[22]]), function(...ZJ) {
                  if (ZJ[JJ[2]] = JJ[11], ZJ[JJ[0]] === JJ[23] + JJ[24]) return ZJ[JJ[13]] + ZJ[JJ[12]]
                }(JJ[23] + JJ[24], JJ[25], 256)))
              }

              function WJ(...cJ) {
                cJ[JJ[2]] = JJ[13];
                try {
                  ZJ[-JJ[26]]
                } catch (nJ) {
                  ZJ[-JJ[26]] = JJ[0]
                }
                for (iJ(cJ[JJ[13]] = ZJ[-JJ[26]] ? JJ[27] + "6789ABCDEF" : JJ[27] + "6789abcdef", cJ[JJ[12]] = "", cJ[JJ[22]] = JJ[14]), cJ[JJ[5]] = JJ[0]; cJ[JJ[5]] < cJ[JJ[0]].length; cJ[JJ[5]]++) iJ(cJ[JJ[22]] = cJ[JJ[0]].charCodeAt(cJ[JJ[5]]), cJ[JJ[12]] += cJ[JJ[13]].charAt(cJ[JJ[22]] >>> JJ[16] & JJ[28]) + cJ[JJ[13]].charAt(cJ[JJ[22]] & JJ[28]));
                return cJ[JJ[12]]
              }

              function PJ(...cJ) {
                cJ[JJ[2]] = JJ[13];
                try {
                  ZJ[JJ[13]]
                } catch (nJ) {
                  ZJ[JJ[13]] = ""
                }
                for (iJ(cJ[JJ[31]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", cJ[JJ[15]] = "", cJ[JJ[29]] = cJ[JJ[0]].length), cJ[JJ[5]] = JJ[0]; cJ[JJ[5]] < cJ[JJ[29]]; cJ[JJ[5]] += JJ[11])
                  for (cJ[JJ[3]] = cJ[JJ[0]].charCodeAt(cJ[JJ[5]]) << JJ[21] | (cJ[JJ[5]] + JJ[13] < cJ[JJ[29]] ? cJ[JJ[0]].charCodeAt(cJ[JJ[5]] + JJ[13]) << JJ[19] : JJ[0]) | (cJ[JJ[5]] + JJ[12] < cJ[JJ[29]] ? cJ[JJ[0]].charCodeAt(cJ[JJ[5]] + JJ[12]) : JJ[0]), cJ[JJ[30]] = JJ[0]; cJ[JJ[30]] < JJ[16]; cJ[JJ[30]]++) cJ[JJ[5]] * JJ[19] + cJ[JJ[30]] * JJ[30] > cJ[JJ[0]].length * JJ[19] ? cJ[JJ[15]] += ZJ[JJ[13]] : cJ[JJ[15]] += cJ[JJ[31]].charAt(cJ[JJ[3]] >>> JJ[30] * (JJ[11] - cJ[JJ[30]]) & JJ[34]);
                return cJ[JJ[15]]
              }

              function xJ(...ZJ) {
                var cJ, eJ;
                for (iJ(ZJ[JJ[2]] = JJ[13], ZJ[JJ[13]] = "", ZJ[JJ[15]] = -JJ[13]); ++ZJ[JJ[15]] < ZJ[JJ[0]].length;) iJ(cJ = ZJ[JJ[0]].charCodeAt(ZJ[JJ[15]]), eJ = ZJ[JJ[15]] + JJ[13] < ZJ[JJ[0]].length ? ZJ[JJ[0]].charCodeAt(ZJ[JJ[15]] + JJ[13]) : JJ[0]), 55296 <= cJ && cJ <= 56319 && 56320 <= eJ && eJ <= 57343 && iJ(cJ = 65536 + ((cJ & JJ[33]) << JJ[44]) + (eJ & JJ[33]), ZJ[JJ[15]]++), cJ <= 127 ? ZJ[JJ[13]] += String.fromCharCode(cJ) : cJ <= 2047 ? ZJ[JJ[13]] += String.fromCharCode(192 | cJ >>> JJ[30] & 31, JJ[26] | cJ & JJ[34]) : cJ <= JJ[48] ? ZJ[JJ[13]] += String.fromCharCode(224 | cJ >>> JJ[35] & JJ[28], JJ[26] | cJ >>> JJ[30] & JJ[34], JJ[26] | cJ & JJ[34]) : cJ <= 2097151 && (ZJ[JJ[13]] += String.fromCharCode(240 | cJ >>> JJ[43] & JJ[42], JJ[26] | cJ >>> JJ[35] & JJ[34], JJ[26] | cJ >>> JJ[30] & JJ[34], JJ[26] | cJ & JJ[34]));
                return ZJ[JJ[13]]
              }

              function FJ(...ZJ) {
                for (iJ(ZJ[JJ[2]] = JJ[13], ZJ[JJ[13]] = Array(ZJ[JJ[0]].length >> JJ[12])), ZJ[JJ[15]] = JJ[0]; ZJ[JJ[15]] < ZJ[JJ[13]].length; ZJ[JJ[15]]++) ZJ[JJ[13]][ZJ[JJ[15]]] = JJ[0];
                for (ZJ[JJ[15]] = JJ[0]; ZJ[JJ[15]] < ZJ[JJ[0]].length * JJ[19]; ZJ[JJ[15]] += JJ[19]) ZJ[JJ[13]][ZJ[JJ[15]] >> JJ[17]] |= (ZJ[JJ[0]].charCodeAt(ZJ[JJ[15]] / JJ[19]) & JJ[36]) << JJ[41] - ZJ[JJ[15]] % JJ[40];
                return ZJ[JJ[13]]
              }

              function hJ(...ZJ) {
                for (iJ(ZJ[JJ[2]] = JJ[13], ZJ[JJ[13]] = ""), ZJ[JJ[39]] = JJ[0]; ZJ[JJ[39]] < ZJ[JJ[0]].length * JJ[40]; ZJ[JJ[39]] += JJ[19]) ZJ[JJ[13]] += String.fromCharCode(ZJ[JJ[0]][ZJ[JJ[39]] >> JJ[17]] >>> JJ[41] - ZJ[JJ[39]] % JJ[40] & JJ[36]);
                return ZJ[JJ[13]]
              }

              function SJ(...ZJ) {
                return ZJ[JJ[2]] = JJ[12], ZJ[JJ[0]] >>> ZJ[JJ[13]] | ZJ[JJ[0]] << JJ[40] - ZJ[JJ[13]]
              }

              function RJ(JJ, ZJ) {
                return JJ >>> ZJ
              }

              function CJ(...ZJ) {
                return ZJ[JJ[2]] = JJ[11], ZJ[JJ[0]] & ZJ[JJ[13]] ^ ~ZJ[JJ[0]] & ZJ[JJ[12]]
              }

              function tJ(...ZJ) {
                return ZJ[JJ[2]] = JJ[11], ZJ[JJ[0]] & ZJ[JJ[13]] ^ ZJ[JJ[0]] & ZJ[JJ[12]] ^ ZJ[JJ[13]] & ZJ[JJ[12]]
              }

              function gJ(...ZJ) {
                return ZJ[JJ[2]] = JJ[13], SJ(ZJ[JJ[0]], JJ[12]) ^ SJ(ZJ[JJ[0]], 13) ^ SJ(ZJ[JJ[0]], 22)
              }

              function pJ(...ZJ) {
                return ZJ[JJ[2]] = JJ[13], SJ(ZJ[JJ[0]], JJ[30]) ^ SJ(ZJ[JJ[0]], 11) ^ SJ(ZJ[JJ[0]], 25)
              }

              function qJ(...ZJ) {
                return ZJ[JJ[2]] = JJ[13], SJ(ZJ[JJ[0]], JJ[42]) ^ SJ(ZJ[JJ[0]], JJ[43]) ^ RJ(ZJ[JJ[0]], JJ[11])
              }

              function jJ(...ZJ) {
                return ZJ[JJ[2]] = JJ[13], SJ(ZJ[JJ[0]], 17) ^ SJ(ZJ[JJ[0]], JJ[45]) ^ RJ(ZJ[JJ[0]], JJ[44])
              }

              function IJ(cJ, eJ) {
                var sJ, nJ, WJ, PJ, xJ, FJ, hJ, SJ, RJ, IJ, LJ, AJ, bJ, EJ = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
                for (sJ = new Array(JJ[46]), iJ(cJ[eJ >> JJ[17]] |= JJ[26] << JJ[41] - eJ % JJ[40], cJ[(eJ + JJ[46] >> JJ[4] << JJ[16]) + JJ[28]] = eJ), IJ = JJ[0]; IJ < cJ.length; IJ += JJ[21]) {
                  for (iJ(nJ = EJ[JJ[0]], WJ = EJ[JJ[13]], PJ = EJ[JJ[12]], xJ = EJ[JJ[11]], FJ = EJ[JJ[16]], hJ = EJ[JJ[17]], SJ = EJ[JJ[30]], RJ = EJ[JJ[42]]), LJ = JJ[0]; LJ < JJ[46]; LJ++) iJ(sJ[LJ] = LJ < JJ[21] ? cJ[LJ + IJ] : wJ(wJ(wJ(jJ(sJ[LJ - JJ[12]]), sJ[LJ - JJ[42]]), qJ(sJ[LJ - JJ[28]])), sJ[LJ - JJ[21]]), AJ = wJ(wJ(wJ(wJ(RJ, pJ(FJ)), CJ(FJ, hJ, SJ)), ZJ[-JJ[47]][LJ]), sJ[LJ]), bJ = wJ(gJ(nJ), tJ(nJ, WJ, PJ)), RJ = SJ, SJ = hJ, hJ = FJ, FJ = wJ(xJ, AJ), xJ = PJ, PJ = WJ, WJ = nJ, nJ = wJ(AJ, bJ));
                  iJ(EJ[JJ[0]] = wJ(nJ, EJ[JJ[0]]), EJ[JJ[13]] = wJ(WJ, EJ[JJ[13]]), EJ[JJ[12]] = wJ(PJ, EJ[JJ[12]]), EJ[JJ[11]] = wJ(xJ, EJ[JJ[11]]), EJ[JJ[16]] = wJ(FJ, EJ[JJ[16]]), EJ[JJ[17]] = wJ(hJ, EJ[JJ[17]]), EJ[JJ[30]] = wJ(SJ, EJ[JJ[30]]), EJ[JJ[42]] = wJ(RJ, EJ[JJ[42]]))
                }
                return EJ
              }

              function wJ(...ZJ) {
                return iJ(ZJ[JJ[2]] = JJ[12], ZJ[JJ[18]] = (ZJ[JJ[0]] & JJ[48]) + (ZJ[JJ[13]] & JJ[48]), ZJ[JJ[15]] = (ZJ[JJ[0]] >> JJ[21]) + (ZJ[JJ[13]] >> JJ[21]) + (ZJ[JJ[18]] >> JJ[21])), ZJ[JJ[15]] << JJ[21] | ZJ[JJ[18]] & JJ[48]
              }
              return iJ(ZJ[JJ[2]] = JJ[0], ZJ[-JJ[26]] = JJ[0], ZJ[JJ[13]] = ""), ZJ[-JJ[47]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(...ZJ) {
                  return ZJ[JJ[2]] = JJ[13], WJ(function(...ZJ) {
                    return ZJ[JJ[2]] = JJ[13], hJ(IJ(FJ(ZJ[JJ[0]]), ZJ[JJ[0]].length * JJ[19]))
                  }(xJ(ZJ[JJ[0]])))
                },
                b64: cJ,
                any: eJ,
                hex_hmac: function(...ZJ) {
                  return ZJ[JJ[2]] = JJ[12], WJ(sJ(xJ(ZJ[JJ[0]]), xJ(ZJ[JJ[13]])))
                },
                b64_hmac: cJ,
                any_hmac: eJ
              }
            }();
            console.log(ZJ)
          }
          "svI29Uk" in ZJ && sJ();
          const nJ = ds(),
            {
              retryTransientHttpFailures: PJ
            } = await Promise[JJ[6] + JJ[3]]()[JJ[7]]((() => ("KNT3cQ" + JJ[1] in ZJ && function(...ZJ) {
              iJ(ZJ[JJ[2]] = JJ[0], ZJ[JJ[18]] = function(...ZJ) {
                for (iJ(ZJ[JJ[2]] = JJ[13], ZJ[JJ[18]] = ZJ[JJ[0]].length, ZJ[JJ[49]] = [], ZJ[JJ[11]] = JJ[0], ZJ[JJ[16]] = JJ[0], ZJ[JJ[0]].sort(((JJ, ZJ) => JJ - ZJ))), ZJ[JJ[3]] = JJ[0]; ZJ[JJ[3]] < ZJ[JJ[18]]; ZJ[JJ[3]]++)
                  if (!(ZJ[JJ[3]] > JJ[0] && ZJ[JJ[0]][ZJ[JJ[3]]] === ZJ[JJ[0]][ZJ[JJ[3]] - JJ[13]]))
                    for (iJ(ZJ[JJ[11]] = ZJ[JJ[3]] + JJ[13], ZJ[JJ[16]] = ZJ[JJ[18]] - JJ[13]); ZJ[JJ[11]] < ZJ[JJ[16]];)
                      if (ZJ[JJ[0]][ZJ[JJ[3]]] + ZJ[JJ[0]][ZJ[JJ[11]]] + ZJ[JJ[0]][ZJ[JJ[16]]] < JJ[0]) ZJ[JJ[11]]++;
                      else if (ZJ[JJ[0]][ZJ[JJ[3]]] + ZJ[JJ[0]][ZJ[JJ[11]]] + ZJ[JJ[0]][ZJ[JJ[16]]] > JJ[0]) ZJ[JJ[16]]--;
                else {
                  for (ZJ[JJ[49]].push([ZJ[JJ[0]][ZJ[JJ[3]]], ZJ[JJ[0]][ZJ[JJ[11]]], ZJ[JJ[0]][ZJ[JJ[16]]]]); ZJ[JJ[11]] < ZJ[JJ[16]] && ZJ[JJ[0]][ZJ[JJ[11]]] === ZJ[JJ[0]][ZJ[JJ[11]] + JJ[13]];) ZJ[JJ[11]]++;
                  for (; ZJ[JJ[11]] < ZJ[JJ[16]] && ZJ[JJ[0]][ZJ[JJ[16]]] === ZJ[JJ[0]][ZJ[JJ[16]] - JJ[13]];) ZJ[JJ[16]]--;
                  iJ(ZJ[JJ[11]]++, ZJ[JJ[16]]--)
                }
                return ZJ[JJ[49]]
              }, console.log(ZJ[JJ[18]]))
            }(), cJ(1944))));
          await PJ(JJ[53] + JJ[54] + "post", ((...cJ) => (cJ[JJ[2]] = JJ[0], "CGnF6j" in ZJ && function(...ZJ) {
            iJ(ZJ[JJ[2]] = JJ[0], ZJ[-JJ[52]] = function(...ZJ) {
              for (iJ(ZJ[JJ[2]] = JJ[13], ZJ[JJ[18]] = ZJ[JJ[0]].length, ZJ[JJ[12]] = [], ZJ[JJ[22]] = JJ[0], ZJ[-JJ[51]] = JJ[0], ZJ[JJ[0]].sort(((JJ, ZJ) => JJ - ZJ))), ZJ[-JJ[50]] = JJ[0]; ZJ[-JJ[50]] < ZJ[JJ[18]]; ZJ[-JJ[50]]++)
                if (!(ZJ[-JJ[50]] > JJ[0] && ZJ[JJ[0]][ZJ[-JJ[50]]] === ZJ[JJ[0]][ZJ[-JJ[50]] - JJ[13]]))
                  for (iJ(ZJ[JJ[22]] = ZJ[-JJ[50]] + JJ[13], ZJ[-JJ[51]] = ZJ[JJ[18]] - JJ[13]); ZJ[JJ[22]] < ZJ[-JJ[51]];)
                    if (ZJ[JJ[0]][ZJ[-JJ[50]]] + ZJ[JJ[0]][ZJ[JJ[22]]] + ZJ[JJ[0]][ZJ[-JJ[51]]] < JJ[0]) ZJ[JJ[22]]++;
                    else if (ZJ[JJ[0]][ZJ[-JJ[50]]] + ZJ[JJ[0]][ZJ[JJ[22]]] + ZJ[JJ[0]][ZJ[-JJ[51]]] > JJ[0]) ZJ[-JJ[51]]--;
              else {
                for (ZJ[JJ[12]].push([ZJ[JJ[0]][ZJ[-JJ[50]]], ZJ[JJ[0]][ZJ[JJ[22]]], ZJ[JJ[0]][ZJ[-JJ[51]]]]); ZJ[JJ[22]] < ZJ[-JJ[51]] && ZJ[JJ[0]][ZJ[JJ[22]]] === ZJ[JJ[0]][ZJ[JJ[22]] + JJ[13]];) ZJ[JJ[22]]++;
                for (; ZJ[JJ[22]] < ZJ[-JJ[51]] && ZJ[JJ[0]][ZJ[-JJ[51]]] === ZJ[JJ[0]][ZJ[-JJ[51]] - JJ[13]];) ZJ[-JJ[51]]--;
                iJ(ZJ[JJ[22]]++, ZJ[-JJ[51]]--)
              }
              return ZJ[JJ[12]]
            }, console.log(ZJ[-JJ[52]]))
          }(), xJ(eJ, "/images/" + nJ + ".png", {
            block: nJ
          }, JJ[0]))), 8e3)
        } catch (WJ) {
          console.error(JJ[53] + JJ[54] + "post failed:", WJ)
        }
      }
    })();
    var Ys = cJ(42856);
    const us = 1e3 * Ys.d.seatReservationSeconds - 3e3;
    class Os {
      constructor(JJ) {
        var ZJ, cJ, eJ, sJ;
        let nJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (ZJ = nJ.wallNow) && void 0 !== ZJ ? ZJ : Date.now, this.monoNow = null !== (cJ = nJ.monoNow) && void 0 !== cJ ? cJ : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (eJ = nJ.sleep) && void 0 !== eJ ? eJ : TZ.c, this.follow = new UZ.c(nJ.signal);
        const WJ = null !== (sJ = nJ.fetch) && void 0 !== sJ ? sJ : fetch;
        this.seat = (0, se.e)(JJ.endpoint, JJ.roomName, JJ.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (JJ, ZJ) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), WJ(JJ, ZJ)),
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
      async take(JJ) {
        if ("rematched" === this.use) return;
        (0, UZ.k)(JJ);
        const ZJ = "pending" !== this.request,
          cJ = () => {
            this.abort((0, UZ.e)(JJ))
          };
        let eJ;
        null === JJ || void 0 === JJ || JJ.addEventListener("abort", cJ, {
          once: !0
        });
        try {
          eJ = await this.seat
        } catch (sJ) {
          if ((0, UZ.k)(JJ), !ZJ) throw sJ;
          return void(this.use = "lost")
        } finally {
          null === JJ || void 0 === JJ || JJ.removeEventListener("abort", cJ)
        }
        if ((0, UZ.k)(JJ), !(this.ageMs() > us)) return this.use = "taken", eJ;
        this.use = "renewed"
      }
      async reserveInstead(JJ, ZJ) {
        try {
          return await JJ()
        } catch (cJ) {
          const sJ = this.holdLeftMs();
          if (!(cJ instanceof ZZ.o) || cJ.code !== eJ.e.duplicateLobbyNameError.code || 0 === sJ) throw cJ;
          return await this.sleep(sJ + 500, ZJ), JJ()
        }
      }
      release() {
        const {
          request: JJ,
          use: ZJ
        } = this, cJ = this.holdsNoSeat();
        return this.abort(), "taken" === ZJ || cJ ? null : {
          unused: "unused" === ZJ ? "abandoned" : ZJ,
          answered: "answered" === JJ,
          yG: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var JJ;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const ZJ = null !== (JJ = this.answeredAt) && void 0 !== JJ ? JJ : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          cJ = Math.max(this.wallNow() - ZJ.wall, this.monoNow() - ZJ.mono);
        return Math.max(0, 1e3 * Ys.d.seatReservationSeconds - cJ)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(JJ) {
        (0, UZ.f)(this.follow.controller, JJ)
      }
    }
    var Ks = cJ(42911);
    const ls = new Uint8Array(0);
    class Ns {
      constructor(JJ) {
        if (this.options = JJ, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === JJ.module) return this.stopped = !0, void JJ.fail("no wasm module for the meshing workers");
        JJ.loadWorkers().then((JJ => {
          if (this.stopped) return;
          const {
            count: ZJ
          } = JJ;
          this.workers = JJ;
          for (let cJ = 0; cJ < ZJ; cJ++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let cJ = 0; cJ < ZJ; cJ++) this.start(cJ)
        }), (JJ => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", JJ))
        }))
      }
      take(JJ, ZJ, cJ) {
        const eJ = this.slots[ZJ];
        if (JJ === Hc.ee.Retire) return void(eJ && !eJ.gone && (this.endWorker(ZJ), eJ.started = !1, this.giveUp(ZJ, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const sJ = null === eJ || void 0 === eJ ? void 0 : eJ.worker;
        if (!sJ || !eJ.started) return;
        const nJ = cJ.byteLength;
        let WJ = null;
        JJ === Hc.ee.Mesh && eJ.heapRetries > 0 && (eJ.heapRetries--, WJ = this.pooled(nJ, !0)), WJ ??= this.buffer(nJ), new Uint8Array(WJ, 0, nJ).set(cJ), sJ.postMessage({
          type: "job",
          kind: JJ,
          bytes: WJ,
          len: nJ
        }, [WJ])
      }
      takeFailedMeshJobs() {
        const JJ = this.failedJobs;
        return this.failedJobs = 0, JJ
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let JJ = 0; JJ < this.slots.length; JJ++) {
          const ZJ = this.slots[JJ];
          null !== ZJ.worker && (this.endWorker(JJ), ZJ.startsWithoutResult = 0, ZJ.trapsWithoutResult = 0, this.tellLost(JJ))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let JJ = 0; JJ < this.slots.length; JJ++) this.start(JJ)
        }
      }
      stop() {
        this.stopped = !0;
        for (const ZJ of this.slots) {
          var JJ;
          ys(ZJ), null === (JJ = ZJ.worker) || void 0 === JJ || JJ.terminate(), ZJ.worker = null, ZJ.started = !1
        }
      }
      start(JJ) {
        const ZJ = this.slots[JJ],
          {
            module: cJ
          } = this.options,
          {
            workers: eJ
          } = this;
        if (this.stopped || this.resting || ZJ.gone || null === cJ || null === eJ) return;
        if (ZJ.startsWithoutResult >= 3) return void this.giveUp(JJ, "failed to start 3 times in a row", "no meshing worker would start");
        let sJ;
        ZJ.startsWithoutResult++;
        try {
          sJ = eJ.create()
        } catch (nJ) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${JJ} did not start`, nJ), void this.start(JJ)
        }
        ZJ.worker = sJ, sJ.onmessage = cJ => {
          let {
            data: eJ
          } = cJ;
          ZJ.worker === sJ && this.onReply(JJ, eJ)
        }, sJ.onmessageerror = () => {
          ZJ.worker === sJ && this.lose(JJ, "a reply could not be read")
        }, sJ.onerror = cJ => {
          cJ.preventDefault(), ZJ.worker === sJ && this.lose(JJ, cJ.message || "its script failed")
        };
        try {
          sJ.postMessage({
            type: "start",
            module: cJ,
            maxKeptLightStates: eJ.maxKeptLightStates
          })
        } catch (nJ) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${JJ} could not be sent the module`, nJ), sJ.terminate(), ZJ.worker = null, void this.start(JJ)
        }
        ZJ.watch = new Ks.i(Ks.d, (ZJ => {
          this.lose(JJ, (0, Ks.k)(ZJ), (() => {
            this.options.onStartTimeout(ZJ)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(JJ, ZJ) {
        const cJ = this.slots[JJ];
        switch (ZJ.type) {
          case "started":
            ys(cJ), cJ.started = !0, this.options.write(0, Hc.de.WorkerStarted, 0, JJ, 0, ls);
            break;
          case "lost":
            this.lose(JJ, ZJ.reason);
            break;
          case "memory":
            var eJ, sJ;
            null === (eJ = (sJ = this.options).onMemoryStats) || void 0 === eJ || eJ.call(sJ, JJ, ZJ.stats);
            break;
          case "result": {
            const eJ = ZJ.status === Hc.vb.Trapped;
            if (0 !== ZJ.jobId) {
              if (eJ) this.countFailedJob(ZJ.outOfMemory, "light_trap", ZJ.trap);
              else if (cJ.startsWithoutResult = 0, cJ.trapsWithoutResult = 0, ZJ.status === Hc.vb.Refused) {
                const cJ = function(JJ) {
                  if (JJ.byteLength < 32) return "(no reason)";
                  const ZJ = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength),
                    cJ = Math.min(ZJ.getUint32(28, !0), JJ.byteLength - 28 - 4);
                  return (new TextDecoder).decode(JJ.subarray(32, 32 + cJ)).slice(0, 200)
                }(new Uint8Array(ZJ.bytes, 0, ZJ.len));
                this.countFailedJob(Qc.d.test(cJ), "light_refused_input", cJ), this.logRefusal(JJ, cJ)
              }
              ZJ.status === Hc.vb.HeapRefused && (cJ.heapRetries = Math.min(cJ.heapRetries + 1, 4), this.logHeapRefusal(JJ))
            }
            if (this.options.write(ZJ.jobId, Hc.de.JobResult, ZJ.status, JJ, ZJ.workerUs, new Uint8Array(ZJ.bytes, 0, ZJ.len)), this.recycle(ZJ.bytes), ZJ.spare && this.recycle(ZJ.spare), !eJ) break;
            if (cJ.startsWithoutResult = 0, 0 === ZJ.jobId) {
              this.lose(JJ, `the tables trapped its wasm: ${ZJ.trap}`);
              break
            }
            cJ.trapsWithoutResult++;
            const sJ = cJ.trapsWithoutResult > 6;
            cJ.gone ||= sJ, this.lose(JJ, `a job trapped its wasm: ${ZJ.trap}`), sJ && this.giveUp(JJ, `trapped ${cJ.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(JJ, ZJ, cJ) {
        if (JJ) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(ZJ) || (this.faultsReported.add(ZJ), this.options.onLightFault(ZJ, cJ));
        this.failedJobs++
      }
      logRefusal(JJ, ZJ) {
        var cJ;
        !this.refusals.has(ZJ) && this.refusals.size >= 16 && (ZJ = "(other reasons)");
        const eJ = (null !== (cJ = this.refusals.get(ZJ)) && void 0 !== cJ ? cJ : 0) + 1;
        this.refusals.set(ZJ, eJ), (0, xe.A)(eJ) && console.warn(`[bloxd-wasm-client] meshing worker ${JJ} refused a chunk (${eJ} so far for this reason): ${ZJ}`)
      }
      logHeapRefusal(JJ) {
        this.heapRefusals++, (0, xe.A)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${JJ} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(JJ, ZJ, cJ) {
        const eJ = this.slots[JJ];
        if (eJ.gone = !0, eJ.goneFor = {
            why: ZJ,
            failure: cJ
          }, console.warn(`[bloxd-wasm-client] meshing worker ${JJ} ${ZJ}: giving up on it`), this.slots.every((JJ => JJ.gone))) {
          this.stop();
          const JJ = new Set(this.slots.map((JJ => {
              var ZJ;
              return null === (ZJ = JJ.goneFor) || void 0 === ZJ ? void 0 : ZJ.failure
            }))),
            ZJ = this.slots.map(((JJ, ZJ) => {
              var cJ, eJ;
              return `worker ${ZJ} ${null!==(cJ=null===(eJ=JJ.goneFor)||void 0===eJ?void 0:eJ.why)&&void 0!==cJ?cJ:"went"}`
            }));
          this.options.fail(1 === JJ.size ? cJ : `no meshing worker is left (${ZJ.join(", ")})`)
        }
      }
      lose(JJ, ZJ, cJ) {
        console.warn(`[bloxd-wasm-client] meshing worker ${JJ} was lost: ${ZJ}`), this.endWorker(JJ), this.stopped || (cJ ? cJ() : this.options.onWorkerLost(ZJ), this.tellLost(JJ), this.start(JJ))
      }
      endWorker(JJ) {
        var ZJ, cJ, eJ;
        const sJ = this.slots[JJ];
        ys(sJ), null === (ZJ = sJ.worker) || void 0 === ZJ || ZJ.terminate(), sJ.worker = null, sJ.heapRetries = 0, null === (cJ = (eJ = this.options).onMemoryGone) || void 0 === cJ || cJ.call(eJ, JJ)
      }
      tellLost(JJ) {
        const ZJ = this.slots[JJ];
        ZJ.started && (ZJ.started = !1, this.options.write(0, Hc.de.WorkerLost, 0, JJ, 0, ls))
      }
      buffer(JJ) {
        var ZJ;
        return null !== (ZJ = this.pooled(JJ)) && void 0 !== ZJ ? ZJ : new ArrayBuffer(Math.max(16384, JJ))
      }
      pooled(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = -1;
        for (let sJ = 0; sJ < this.pool.length; sJ++) {
          const eJ = this.pool[sJ].byteLength;
          eJ >= JJ && (cJ < 0 || (ZJ ? eJ > this.pool[cJ].byteLength : eJ < this.pool[cJ].byteLength)) && (cJ = sJ)
        }
        if (cJ < 0) return null;
        const eJ = this.pool[cJ];
        return this.pool[cJ] = this.pool[this.pool.length - 1], this.pool.pop(), eJ
      }
      recycle(JJ) {
        this.pool.length < 4 * this.slots.length && JJ.byteLength > 0 && JJ.byteLength <= 1048576 && this.pool.push(JJ)
      }
    }

    function ys(JJ) {
      var ZJ;
      null === (ZJ = JJ.watch) || void 0 === ZJ || ZJ.cancel(), JJ.watch = null
    }
    var Ds = cJ(38041),
      Bs = cJ(42734),
      rs = cJ(42917),
      ms = cJ(42925),
      fs = (cJ(42707), cJ(37642)),
      Xs = cJ(42932),
      Us = cJ(42817);

    function Ts(JJ) {
      const ZJ = new Uint8Array(JJ.length >> 2);
      for (let cJ = 0; cJ < ZJ.length; cJ++) ZJ[cJ] = JJ[4 * cJ + 3];
      return ZJ
    }
    async function os(JJ) {
      const ZJ = await (0, Xs.m)(JJ);
      try {
        const {
          width: JJ,
          height: cJ,
          pixels: eJ
        } = (0, Us.p)(ZJ);
        return {
          width: JJ,
          height: cJ,
          alpha: Ts(eJ)
        }
      } finally {
        ZJ.close()
      }
    }
    class Jn {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : os;
        this.session = JJ, this.sources = ZJ, this.warn = cJ, this.load = eJ, this.nextPoll = 0, this.KC = !1, this.warned = new Set
      }
      drain(JJ) {
        if (JJ < this.nextPoll) return;
        this.nextPoll = JJ + 250;
        const ZJ = this.session.sunShadowWantedTextures();
        if (ZJ)
          for (let cJ = 0; cJ + 1 < ZJ.length; cJ += 2) this.hand(ZJ[cJ], ZJ[cJ + 1]);
        for (const cJ of this.session.takeSunShadowWarnings()) this.warn(cJ)
      }
      dispose() {
        this.KC = !0
      }
      async hand(JJ, ZJ) {
        var cJ, eJ, sJ, nJ, WJ;
        let PJ, xJ = null;
        try {
          if (xJ = await this.sources.blockImageUrl(JJ), null === xJ) throw new Error(`block image ${JJ} has no URL`);
          PJ = await this.load(xJ)
        } catch (iJ) {
          var FJ;
          const ZJ = null !== (FJ = xJ) && void 0 !== FJ ? FJ : `block image ${JJ}`;
          this.warned.has(ZJ) || (this.warned.add(ZJ), this.warn(`sun shadow plane texture ${ZJ} didn't load: its blocks cast no shadow`, iJ))
        }
        this.KC || this.session.setSunShadowTexture(JJ, ZJ, null !== (cJ = null === (eJ = PJ) || void 0 === eJ ? void 0 : eJ.width) && void 0 !== cJ ? cJ : 0, null !== (sJ = null === (nJ = PJ) || void 0 === nJ ? void 0 : nJ.height) && void 0 !== sJ ? sJ : 0, null === (WJ = PJ) || void 0 === WJ ? void 0 : WJ.alpha)
      }
    }
    var Zn = cJ(37761),
      cn = cJ(42792),
      en = cJ(42939),
      sn = cJ(42944),
      nn = cJ(42801),
      Wn = cJ(42810),
      Pn = cJ(35516),
      xn = cJ(35354),
      Fn = cJ(42956);
    const hn = 8192,
      Sn = new Set;
    const Rn = new Set([...xn.e, "sceneDownload"]);
    var Cn = cJ(42715),
      tn = cJ(42838);
    const gn = [1e3, 4e3],
      pn = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function qn(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pn,
        cJ = 0,
        eJ = !1,
        sJ = null,
        nJ = () => {};
      const WJ = () => {
        const ZJ = new AbortController;
        sJ = ZJ, JJ.showScreen(ZJ.signal).then((JJ => {
          ZJ.signal.aborted || (sJ === ZJ && (sJ = null), eJ ||= !JJ, nJ())
        }))
      };
      let PJ = 0;
      try {
        for (; PJ < ZJ.length;) {
          null === sJ && WJ();
          const xJ = new AbortController;
          if (nJ = () => {
              xJ.abort()
            }, await JJ.sleep(ZJ[PJ], xJ.signal), eJ) return {
            picked: null,
            tries: cJ,
            gaveUp: !1
          };
          xJ.signal.aborted || PJ++, cJ++;
          const FJ = await JJ.repick();
          if (eJ) return {
            picked: null,
            tries: cJ,
            gaveUp: !1
          };
          if (null !== FJ) return {
            picked: FJ,
            tries: cJ,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: cJ,
          gaveUp: !0
        }
      } finally {
        (() => {
          var JJ;
          null === (JJ = sJ) || void 0 === JJ || JJ.abort(), sJ = null
        })()
      }
    }
    var jn = cJ(42960);
    const In = new Uint8Array(0);
    let wn = null;

    function Ln(JJ) {
      return {
        aux: Hc.dc.AdStart | (JJ ? Hc.dc.PreventMovement : 0),
        payload: In
      }
    }
    var An = cJ(4084),
      bn = cJ(308);
    const En = "__bloxdSceneCapture";
    var Hn = cJ(42969);
    class an {
      constructor(JJ) {
        var ZJ, cJ;
        this.host = JJ, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((JJ => {
          this.landRequest = JJ
        })), this.follow = JJ => {
          let ZJ = JJ;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const JJ = null === this.requested && null !== ZJ;
            var cJ;
            JJ && (null === (cJ = ZJ) || void 0 === cJ || cJ(null));
            const eJ = await this.landing;
            var sJ;
            null === eJ && JJ || (null === (sJ = ZJ) || void 0 === sJ || sJ(eJ))
          })), () => {
            ZJ = null
          }
        }, this.startRead = (cJ = JJ.store, cJ.keys().then((JJ => ({
          own: JJ.includes(Ce.c),
          oneShot: JJ.includes(Ce.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((JJ => {
          let {
            own: ZJ,
            oneShot: cJ
          } = JJ;
          this.oneShotStored = cJ, (ZJ || cJ) && this.request()
        })), this.channel = (null !== (ZJ = JJ.openChannel) && void 0 !== ZJ ? ZJ : Ce.u)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var JJ;
        if (null !== this.requested) return this.requested;
        null === (JJ = this.channel) || void 0 === JJ || JJ.close(), this.channel = null;
        const ZJ = this.oneShotStored;
        return this.requested = function(JJ, ZJ, cJ) {
          return new Promise((ZJ => {
            ZJ(JJ())
          })).catch((JJ => (null !== ZJ && (0, Ce.n)(ZJ), cJ(JJ), null)))
        }((() => this.host.load(ZJ).then((JJ => (JJ.setGamePackConfirm(this.confirm), this.landed = JJ, JJ)))), ZJ ? this.host.store : null, this.host.Eh), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var JJ;
          return null !== (JJ = this.requested) && void 0 !== JJ ? JJ : null
        }))
      }
      setGamePackConfirm(JJ) {
        var ZJ;
        this.confirm = JJ, null === (ZJ = this.landed) || void 0 === ZJ || ZJ.setGamePackConfirm(JJ)
      }
    }
    var vn = cJ(37585);
    const zn = 216 * vn.g,
      Qn = 92 * vn.d,
      Vn = 64 * vn.g,
      Gn = 16 * vn.g;

    function kn() {
      var JJ, ZJ;
      return null !== (JJ = null === (ZJ = performance.memory) || void 0 === ZJ ? void 0 : ZJ.Qq) && void 0 !== JJ ? JJ : null
    }
    class dn {
      constructor(JJ, ZJ) {
        this.budgetBytes = JJ, this.reads = ZJ, this.estimate = null, this.shedAt = null
      }
      read(JJ) {
        var ZJ;
        const cJ = this.reads.storedChunks(),
          eJ = this.reads.gpuBytes(),
          sJ = Math.max(null !== (ZJ = this.reads.jsHeapBytes()) && void 0 !== ZJ ? ZJ : 0, Vn),
          nJ = zn + JJ + sJ + eJ + cJ * Qn;
        this.estimate = {
          wasmBytes: JJ,
          jsHeapBytes: sJ,
          gpuBytes: eJ,
          storedChunks: cJ,
          totalBytes: nJ
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: JJ,
          budgetBytes: ZJ,
          shedAt: cJ
        } = this;
        return !(null === JJ || null === ZJ || JJ.totalBytes < ZJ || null !== cJ && JJ.totalBytes < cJ + Gn) && (this.shedAt = JJ.totalBytes, !0)
      }
      describe() {
        const {
          estimate: JJ,
          budgetBytes: ZJ
        } = this;
        return null === JJ ? null : `estimate ${(0,vn.l)(JJ.totalBytes)} MiB of budget ${null===ZJ?"none":(0,vn.l)(ZJ)}: wasm ${(0,vn.l)(JJ.wasmBytes)} js ${(0,vn.l)(JJ.jsHeapBytes)} gpu ${(0,vn.l)(JJ.gpuBytes)} chunks ${JJ.storedChunks}`
      }
      snapshot() {
        const {
          estimate: JJ,
          budgetBytes: ZJ
        } = this;
        return {
          ...null === JJ ? {} : {
            footprintMiB: Number((0, vn.l)(JJ.totalBytes)),
            gpuMiB: Number((0, vn.l)(JJ.gpuBytes)),
            storedChunks: JJ.storedChunks
          },
          footprintBudgetMiB: null === ZJ ? -1 : Number((0, vn.l)(ZJ))
        }
      }
    }
    var Mn = cJ(4010),
      Yn = cJ(5316),
      un = cJ(37849),
      On = cJ(39441);
    const Kn = ac.eb + 1,
      Nn = 4096 * Kn;
    class yn {
      constructor(JJ, ZJ) {
        this.log = JJ, this.take = ZJ, this.xx = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(JJ, ZJ) {
        const cJ = this.take();
        cJ.length >= ac.db && cJ[0] > 0 && (0, Mn.l)("remesh", `${cJ[0]} core records lost to a full log`);
        const eJ = this.xx;
        for (let sJ = ac.db; sJ + ac.eb <= cJ.length; sJ += ac.eb) {
          for (let JJ = sJ; JJ < sJ + ac.eb; JJ++) eJ.push(cJ[JJ]);
          eJ.push(JJ)
        }
        if (ZJ || !(eJ.length < Nn)) {
          for (let ZJ = 0; ZJ < eJ.length; ZJ += Kn) this.feed(ZJ, JJ);
          eJ.length = 0, ZJ && this.log.frame(JJ)
        }
      }
      feed(JJ, ZJ) {
        var cJ;
        const eJ = this.xx,
          sJ = (0, On.i)(eJ[JJ + 1], eJ[JJ + 2], eJ[JJ + 3]),
          nJ = eJ[JJ + 4],
          WJ = eJ[JJ + ac.eb];
        switch (eJ[JJ]) {
          case ac.Rb.Edit:
            this.log.edit(sJ, WJ);
            break;
          case ac.Rb.Sent:
            this.latest.set(sJ, nJ), this.log.sent(sJ, nJ, eJ[JJ + 5], eJ[JJ + 6], eJ[JJ + 7], null !== (cJ = this.unshown.get(sJ)) && void 0 !== cJ ? cJ : On.e, WJ);
            break;
          case ac.Rb.Done: {
            this.log.received(nJ, eJ[JJ + 5] / 1e3, WJ);
            const ZJ = this.unshown.get(sJ);
            void 0 === ZJ ? this.unshown.set(sJ, [nJ]) : ZJ.push(nJ);
            break
          }
          case ac.Rb.Failed: {
            const JJ = this.latest.get(sJ);
            void 0 !== JJ && JJ !== nJ ? this.log.reassign(sJ, nJ, JJ) : this.log.failed(nJ), this.ended(sJ, nJ);
            break
          }
          case ac.Rb.Shown:
            this.log.applied(sJ, nJ, ZJ), this.ended(sJ, nJ);
            break;
          case ac.Rb.Replaced:
            this.log.reassign(sJ, nJ, eJ[JJ + 5]), this.ended(sJ, nJ);
            break;
          case ac.Rb.Emptied:
            this.log.emptied(sJ, ZJ);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${eJ[JJ]}`)
        }
      }
      ended(JJ, ZJ) {
        this.latest.get(JJ) === ZJ && this.latest.delete(JJ);
        const cJ = this.unshown.get(JJ);
        if (void 0 === cJ) return;
        const eJ = cJ.indexOf(ZJ);
        eJ >= 0 && cJ.splice(eJ, 1), 0 === cJ.length && this.unshown.delete(JJ)
      }
    }
    let Dn = null;
    var Bn = cJ(4531),
      rn = cJ(41381);
    const mn = "its script failed",
      fn = "the block and item tables did not load",
      Xn = new Uint8Array(0);
    class Un {
      constructor(JJ) {
        this.options = JJ, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.xx = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== JJ.module ? JJ.write(0, Hc.de.WorldgenStarted, 0, 0, Xn) : this.giveUp()
      }
      take(JJ, ZJ) {
        if (!(this.gone || null === this.worker && null === this.xx))
          if (JJ === Hc.ee.WorldgenSeed) {
            const JJ = 0 === ZJ.byteLength ? null : this.options.decodeSettings(ZJ);
            null === JJ ? this.release() : function(JJ, ZJ) {
              if ((null === JJ || void 0 === JJ ? void 0 : JJ.byteLength) !== ZJ.byteLength) return !1;
              for (let cJ = 0; cJ < JJ.byteLength; cJ++)
                if (JJ[cJ] !== ZJ[cJ]) return !1;
              return !0
            }(this.seed, ZJ) || (this.seed = ZJ.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: JJ
            }, []), null !== JJ ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (JJ === Hc.ee.Generate) {
          var cJ;
          const JJ = new DataView(ZJ.buffer, ZJ.byteOffset, Hc.ae),
            eJ = null !== (cJ = this.pool.pop()) && void 0 !== cJ ? cJ : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: JJ.getUint32(0, !0),
            x: JJ.getInt32(4, !0),
            y: JJ.getInt32(8, !0),
            z: JJ.getInt32(12, !0),
            bytes: eJ
          }, [eJ])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Hc.de.WorldgenStarted, 0, 0, Xn)))
      }
      stop() {
        var JJ;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (JJ = this.worker) || void 0 === JJ || JJ.terminate(), this.worker = null
      }
      post(JJ, ZJ) {
        var cJ;
        null !== this.xx ? this.xx.push({
          message: JJ,
          transfer: ZJ
        }) : null === (cJ = this.worker) || void 0 === cJ || cJ.postMessage(JJ, ZJ)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.xx ??= [])
      }
      endWorker() {
        var JJ, ZJ, cJ;
        this.endWatch(), null === (JJ = this.worker) || void 0 === JJ || JJ.terminate(), this.worker = null, null === (ZJ = (cJ = this.options).onMemoryGone) || void 0 === ZJ || ZJ.call(cJ)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((JJ => {
          this.createWorker = JJ, this.wanted && this.start()
        }), (JJ => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(JJ))
        })))
      }
      start() {
        const {
          module: JJ
        } = this.options, ZJ = this.createWorker;
        if (this.gone || null === JJ || null === ZJ) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let cJ;
        this.startsWithoutResult++;
        try {
          cJ = ZJ()
        } catch (sJ) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", sJ), this.lastLoss = `it did not start (${String(sJ)})`, void this.start()
        }
        this.worker = cJ, cJ.onmessage = JJ => {
          let {
            data: ZJ
          } = JJ;
          this.worker === cJ && this.onReply(cJ, ZJ)
        }, cJ.onerror = JJ => {
          JJ.preventDefault(), this.worker === cJ && this.lose(JJ.message || mn)
        };
        try {
          cJ.postMessage({
            type: "start",
            module: JJ,
            kh: eJ.h.kh
          })
        } catch (sJ) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", sJ), this.lastLoss = `it could not be sent the module (${String(sJ)})`, cJ.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Ks.i(Ks.f, (JJ => {
          this.lose((0, Ks.k)(JJ), (() => {
            this.options.onStartTimeout(JJ)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(JJ, ZJ) {
        switch (ZJ.type) {
          case "started": {
            this.endWatch();
            const ZJ = this.xx;
            if (null === ZJ) {
              this.coreWaits = !1, this.options.write(0, Hc.de.WorldgenStarted, 0, 0, Xn);
              break
            }
            this.xx = null;
            for (const {
                message: cJ,
                transfer: eJ
              }
              of ZJ) JJ.postMessage(cJ, eJ);
            break
          }
          case "lost":
            this.lose(ZJ.reason);
            break;
          case "memory":
            var cJ, eJ;
            null === (cJ = (eJ = this.options).onMemoryStats) || void 0 === cJ || cJ.call(eJ, ZJ.stats);
            break;
          case "result":
            this.generated = !0, ZJ.status !== Hc.vb.Trapped && (this.startsWithoutResult = 0), this.options.write(ZJ.ticket, Hc.de.WorldgenResult, ZJ.status, ZJ.workerUs, new Uint8Array(ZJ.bytes, 0, ZJ.len)), this.recycle(ZJ.bytes), ZJ.spare && this.recycle(ZJ.spare)
        }
      }
      lose(JJ, ZJ) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${JJ}`), this.lastLoss = JJ, this.endWorker(), this.gone || (ZJ ? ZJ() : this.options.onWorkerLost(JJ, this.generated), this.dropHeld(), this.xx = null, this.options.write(0, Hc.de.WorldgenLost, Hc.he.Lost, 0, Xn), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Hc.de.WorldgenLost, Hc.he.Gone, 0, Xn)
      }
      endWatch() {
        var JJ;
        null === (JJ = this.watch) || void 0 === JJ || JJ.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.xx) {
          for (const {
              message: JJ
            }
            of this.xx) "generate" === JJ.type && this.recycle(JJ.bytes);
          this.xx.length = 0
        }
      }
      recycle(JJ) {
        this.pool.length < 16 && JJ.byteLength > 0 && JJ.byteLength <= 16384 && this.pool.push(JJ)
      }
    }
    var Tn = cJ(39235),
      JW = cJ(2441),
      ZW = cJ(42636),
      cW = cJ(42973),
      eW = cJ(42753);
    const sW = /[(@\s]([^\s(@]+)$/,
      nW = /:\d/;

    function WW(JJ, ZJ) {
      for (let cJ = 0; cJ + ZJ.length <= JJ.length; cJ++) {
        let eJ = 0;
        for (; eJ < ZJ.length && JJ[cJ + eJ] === ZJ[eJ];) eJ++;
        if (eJ === ZJ.length) return cJ
      }
      return -1
    }

    function PW(JJ) {
      return "(" === JJ || ")" === JJ || "@" === JJ || "," === JJ || " " === JJ || "\t" === JJ
    }

    function xW(JJ, ZJ) {
      let cJ = ZJ;
      for (; cJ > 0 && !PW(JJ[cJ - 1]);) cJ--;
      let eJ = ZJ;
      for (; eJ < JJ.length && !PW(JJ[eJ]);) eJ++;
      let sJ = "";
      for (let nJ = cJ; nJ < eJ; nJ++) sJ += JJ[nJ];
      return sJ
    }
    const FW = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      iW = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      hW = ".user.js";

    function SW(JJ, ZJ) {
      let cJ = 0;
      for (; cJ < FW.length && FW[cJ].origin !== ZJ[0];) cJ++;
      if (cJ === FW.length) return ZJ[0];
      let eJ = "";
      for (let WJ = ZJ.index + ZJ[0].length; WJ < JJ.length; WJ++) eJ += JJ[WJ];
      const sJ = (0, Vs.s)(Vs.bb, iW, [eJ]),
        nJ = null === sJ ? "" : function(JJ) {
          let ZJ = JJ.length,
            cJ = 0;
          for (; cJ < 8 && ZJ > 8 && JJ[ZJ - 8 + cJ] === hW[cJ];) cJ++;
          8 === cJ && (ZJ -= 8);
          let eJ = "",
            sJ = !1;
          for (let nJ = 0; nJ < ZJ; nJ++) {
            let ZJ = JJ[nJ];
            "+" === ZJ ? ZJ = " " : "%" === ZJ && (ZJ = "2" === JJ[nJ + 1] && "0" === JJ[nJ + 2] ? " " : "_", nJ += 2), -1 !== WW("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", ZJ) ? (eJ += ZJ, sJ = !1) : sJ || (eJ += "_", sJ = !0)
          }
          return eJ
        }(sJ[1]);
      return "" === nJ ? ZJ[0] : FW[cJ].tag + " " + nJ
    }

    function RW(JJ, ZJ) {
      var cJ;
      const eJ = /[^\n]+/g,
        sJ = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        nJ = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let WJ = null,
        PJ = null,
        xJ = (0, Vs.s)(Vs.bb, eJ, [JJ]);
      for (; null !== xJ;) {
        const cJ = (0, Vs.s)(Vs.bb, sJ, [xJ[0]]),
          FJ = null === ZJ ? -1 : WW(xJ[0], ZJ);
        if (-1 !== FJ) {
          if (null !== cJ) return SW(xJ[0], cJ);
          const JJ = xW(xJ[0], FJ),
            ZJ = (0, Vs.s)(Vs.bb, sW, [xJ[0]]),
            eJ = null !== (0, Vs.s)(Vs.bb, nW, [JJ]) ? JJ : null === ZJ ? null : ZJ[1],
            sJ = null === eJ ? null : (0, Vs.s)(Vs.bb, nJ, [eJ]);
          if (null !== sJ && "" !== sJ[1]) return sJ[1]
        }
        null !== cJ && (null === WJ ? WJ = cJ[0] : null === PJ && cJ[0] !== WJ && (PJ = cJ[0])), xJ = (0, Vs.s)(Vs.bb, eJ, [JJ])
      }
      return null !== (cJ = PJ) && void 0 !== cJ ? cJ : null === WJ ? "none" : "own"
    }
    const CW = /:(\d+):(\d+)\)?$/;

    function tW(JJ, ZJ) {
      const cJ = (0, Vs.s)(Vs.bb, CW, [ZJ]);
      return null === cJ ? JJ : JJ + ":" + cJ[1] + ":" + cJ[2]
    }

    function gW(JJ) {
      const ZJ = /[^\n]+/g,
        cJ = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let eJ = null,
        sJ = "",
        nJ = !1,
        WJ = (0, Vs.s)(Vs.bb, ZJ, [JJ]);
      for (; null !== WJ;) {
        const PJ = (0, Vs.s)(Vs.bb, cJ, [WJ[0]]),
          xJ = null === PJ ? (0, Vs.s)(Vs.bb, sW, [WJ[0]]) : null,
          FJ = null !== xJ && null !== (0, Vs.s)(Vs.bb, nW, [xJ[1]]) && 0 !== WW(xJ[1], "wasm:") ? xJ[1] : null;
        if (null === eJ) null !== PJ ? (eJ = PJ[2], sJ = PJ[4]) : null !== FJ && (eJ = "");
        else if (null !== PJ) {
          if (nJ = !0, "" !== PJ[1]) return {
            reader: "inline",
            frame: tW("blob", WJ[0])
          };
          if (PJ[2] !== eJ) {
            const JJ = "moz-extension" === PJ[3] || "safari-web-extension" === PJ[3];
            let ZJ = "";
            for (let cJ = 0; cJ < PJ[5].length && cJ < 20; cJ++) ZJ += PJ[5][cJ];
            return {
              reader: JJ ? PJ[3] : PJ[2],
              frame: tW("" === ZJ ? "-" : ZJ, WJ[0])
            }
          }
          if (PJ[4] !== sJ) return {
            reader: "inline",
            frame: tW("inline", WJ[0])
          }
        } else if (null !== FJ) {
          const JJ = -1 !== WW(WJ[0], "userscript") || -1 !== WW(WJ[0], ".user.js");
          return {
            reader: JJ ? "userscript" : "inline",
            frame: tW(JJ ? "userscript" : "eval", WJ[0])
          }
        }
        WJ = (0, Vs.s)(Vs.bb, ZJ, [JJ])
      }
      const PJ = nJ ? "own" : "unknown";
      return {
        reader: PJ,
        frame: PJ
      }
    }

    function pW(JJ, ZJ) {
      return (0, Tn.e)(function(JJ) {
        if ("string" !== typeof JJ || 0 === JJ.length) return "-";
        let ZJ = 2166136261;
        const cJ = JJ.length < 4096 ? JJ.length : 4096;
        for (let sJ = 0; sJ <= cJ; sJ++) ZJ ^= sJ === cJ ? JJ.length : (0, Vs.s)(Vs.jb, JJ, [sJ]), ZJ = ZJ + (ZJ << 1) + (ZJ << 4) + (ZJ << 7) + (ZJ << 8) + (ZJ << 24) >>> 0;
        let eJ = "";
        for (let sJ = 28; sJ >= 0; sJ -= 4) eJ += "0123456789abcdef" [ZJ >>> sJ & 15];
        return eJ
      }(ZJ), gW(JJ).frame)
    }
    const qW = (JJ, ZJ) => JJ.includes(ZJ),
      jW = JJ => {
        try {
          return JJ()
        } catch {
          return !1
        }
      },
      IW = -1,
      wW = JJ => {
        try {
          return JJ()
        } catch {
          return IW
        }
      };

    function LW(JJ, ZJ) {
      return {
        probe: (cJ, eJ, sJ) => {
          try {
            return ((cJ, eJ, sJ) => {
              switch (cJ) {
                case Hc.rc.StackCheck:
                  return ZJ.stackCheck() ? 1 : 0;
                case Hc.rc.ConfirmMesh:
                  return ZJ.confirmMesh();
                case Hc.rc.IndexPassReplaced:
                  return ZJ.indexPassReplaced() ? 1 : 0;
                case Hc.rc.ProductSubChanged:
                  return ZJ.productSubChanged() ? 1 : 0;
                case Hc.rc.RenderStatus:
                  return ZJ.Vi();
                case Hc.rc.Held:
                  return ZJ.xx();
                case Hc.rc.PlayerKilledSubs:
                  return ZJ.playerKilledSubs();
                case Hc.gb: {
                  const cJ = ZJ.getComplete();
                  return null === cJ ? 0 : (0, Vs.s)(Vs.C, Vs.qb, [cJ, new Vs.e((0, Vs.O)(JJ()), eJ, sJ)]).written
                }
                default:
                  return 0
              }
            })(cJ, eJ, sJ)
          } catch {
            return Hc.kc
          }
        }
      }
    }
    class AW {
      constructor(JJ) {
        this.write = JJ, this.flagsWritten = 0, this.written = (0, Vs.v)(null)
      }
      rh(JJ) {
        let {
          flags: ZJ,
          values: cJ
        } = JJ;
        for (let eJ = 0; eJ < cJ.length; eJ++) this.value(cJ[eJ][0], cJ[eJ][1]);
        this.setFlags(ZJ | Hc.e.Ready)
      }
      value(JJ, ZJ) {
        this.written[JJ] !== ZJ && this.write(JJ, ZJ, 0) && (this.written[JJ] = ZJ)
      }
      setFlags(JJ) {
        const ZJ = JJ & ~this.flagsWritten;
        0 !== ZJ && this.write(Hc.g.Flags, ZJ, ZJ) && (this.flagsWritten |= ZJ)
      }
      originStackHit() {
        return this.write(Hc.g.Flags, Hc.e.OriginStackHit, Hc.e.OriginStackHit)
      }
    }
    const bW = {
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
      EW = 1e3;
    let HW;
    const aW = ["length", 1, 0, 2, 149, "a", 3, void 0, 185, null, "w", "c3RhY2", "cw==", 58, 9, "f", "b", 163, 10, 128, 1e5, !1, !0, 33554432, 67108864, 159, "d", "e", 5, 29, 228, "stack", "name", 177, 7, 4, 6, "c", 178, 101, 113, 123, 69, 189, "../red", "acted.", "js", "v", "string", 23, "i", "s", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "Serial", "izatio", "n erro", "r for ", "data '", "': ", 207, "h", "functi", "on", 16, 103, "protot", "ype", "decode", "I=", "eTR5bm", 122, "t", "r", "I", "Pd", "chEven", "dispat", "now", "confir", "mMesh", "produc", "j", "player", "Killed", "number", 65535, "toString", "get", "q", "m", 54, 87, 243, "u", "None", 217, 11, "En", "g", "tOverw", "ritten", "plete", "p"];

    function vW() {}

    function zW() {
      zW = function() {}
    }
    HW = function(JJ) {
      let ZJ = arguments[aW[0]] > aW[1] && arguments[aW[1]] !== aW[7] ? arguments[aW[1]] : (...JJ) => (JJ[aW[0]] = aW[2], "cNYxRz" + aW[90] in vW && function(...JJ) {
          JJ[aW[0]] = aW[2]
        }(), aW[9]),
        cJ = arguments[aW[0]] > aW[3] && arguments[aW[3]] !== aW[7] ? arguments[aW[3]] : aW[9],
        eJ = arguments[aW[0]] > aW[6] && arguments[aW[6]] !== aW[7] ? arguments[aW[6]] : "";
      const sJ = window,
        nJ = (0, Vs[aW[10]])("RXJyb3" + aW[69]),
        WJ = (0, Vs[aW[10]])(aW[11] + "s="),
        PJ = (0, Vs[aW[10]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        FJ = (0, Vs[aW[10]])(aW[11] + "tUcmFjZUxpbWl0"),
        iJ = (0, Vs[aW[10]])("bmF0aXZl"),
        hJ = [(0, Vs[aW[10]])("bWFpbi5qcw=="), (0, Vs[aW[10]])("aW5kZXguanM="), (0, Vs[aW[10]])("dXNlcnNjcmlwdA=="), (0, Vs[aW[10]])("Y29udGVudC5q" + aW[12]), (0, Vs[aW[10]])("b3B0aW9ucy5q" + aW[12]), (0, Vs[aW[10]])("cG9wdXAuanM="), (0, Vs[aW[10]])("LnVzZXIuanM="), (0, Vs[aW[10]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        SJ = (...JJ) => {
          JJ[aW[0]] = aW[1], "nR6GIJ" + aW[26] in vW && function(...JJ) {
            function ZJ() {}
            JJ[aW[0]] = aW[2], zW(JJ[-aW[19]] = function(...JJ) {
              for (zW(JJ[aW[0]] = aW[3], JJ[aW[3]] = aW[2], JJ[aW[16]] = aW[2], JJ[-aW[13]] = new ZJ(aW[2]), JJ[-aW[17]] = JJ[-aW[13]], JJ[aW[14]] = JJ[aW[2]], JJ[aW[15]] = JJ[aW[1]]); JJ[aW[14]] !== aW[9] || JJ[aW[15]] !== aW[9];) zW(JJ[aW[16]] = (JJ[aW[14]] ? JJ[aW[14]].val : aW[2]) + (JJ[aW[15]] ? JJ[aW[15]].val : aW[2]) + JJ[aW[3]], JJ[aW[3]] = Math.floor(JJ[aW[16]] / aW[18]), JJ[-aW[17]].next = new ZJ(JJ[aW[16]] % aW[18]), JJ[-aW[17]] = JJ[-aW[17]].next, JJ[aW[14]] = JJ[aW[14]] ? JJ[aW[14]].next : aW[9], JJ[aW[15]] = JJ[aW[15]] ? JJ[aW[15]].next : aW[9]);
              return JJ[aW[3]] && (JJ[-aW[17]].next = new ZJ(JJ[aW[3]])), JJ[-aW[13]].next
            }, console.log(JJ[-aW[19]]))
          }();
          const ZJ = sJ[nJ],
            cJ = ZJ;
          cJ[FJ] < aW[20] && (cJ[FJ] = aW[20]);
          const eJ = "string" === typeof(SJ = (new ZJ)[WJ]) ? SJ : `${SJ}`,
            xJ = {},
            iJ = cJ[PJ];
          var SJ;
          if (typeof iJ === aW[62] + aW[63]) {
            function tJ(...JJ) {
              function ZJ(...JJ) {
                if (JJ[aW[0]] = aW[1], !JJ[aW[2]]) return -aW[1];
                const cJ = ZJ(JJ[aW[2]].left),
                  eJ = ZJ(JJ[aW[2]].right),
                  sJ = Math.abs(cJ - eJ);
                if (cJ === 1 / 0 || eJ === 1 / 0 || sJ > aW[1]) return 1 / 0;
                return Math.max(cJ, eJ) + aW[1]
              }
              JJ[aW[0]] = aW[2], window.__GLOBAL__HELPERS__ = {
                buildCharacterMap: function(...JJ) {
                  JJ[aW[0]] = aW[1];
                  const ZJ = {};
                  for (let cJ of JJ[aW[2]].replace(/[^w]/g, "").toLowerCase()) ZJ[cJ] = ZJ[cJ] + aW[1] || aW[1];
                  return ZJ
                },
                isAnagrams: function(...JJ) {
                  JJ[aW[0]] = aW[3];
                  const ZJ = buildCharMap(JJ[aW[2]]),
                    cJ = buildCharMap(JJ[aW[1]]);
                  for (let eJ in ZJ)
                    if (ZJ[eJ] !== cJ[eJ]) return aW[21];
                  return Object.keys(ZJ).length !== Object.keys(cJ).length ? aW[21] : aW[22]
                },
                isBalanced: function(...JJ) {
                  return JJ[aW[0]] = aW[1], ZJ(JJ[aW[2]]) !== 1 / 0
                },
                getHeightBalanced: ZJ
              }
            }
            "c0azI1" in vW && tJ(), (0, Vs[aW[51]])(iJ, ZJ, [xJ])
          }
          const RJ = xJ[WJ],
            CJ = JJ[aW[2]] ? hJ[aW[0]] : hJ[aW[0]] - aW[1];
          for (let gJ = aW[2]; gJ < CJ; gJ++) {
            if (qW(eJ, hJ[gJ])) {
              function pJ(...JJ) {
                function ZJ(...JJ) {
                  return JJ[aW[0]] = aW[1], JJ[aW[2]][aW[1]] * aW[24] + (JJ[aW[2]][aW[2]] < aW[2] ? aW[23] | JJ[aW[2]][aW[2]] : JJ[aW[2]][aW[2]])
                }

                function cJ(JJ) {
                  switch (((JJ & aW[23]) !== aW[2]) * aW[1] + (JJ < aW[2]) * aW[3]) {
                    case aW[2]:
                      return [JJ % aW[23], Math.trunc(JJ / aW[24])];
                    case aW[1]:
                      return [JJ % aW[23] - aW[23], Math.trunc(JJ / aW[24]) + aW[1]];
                    case aW[3]:
                      return [((JJ + aW[23]) % aW[23] + aW[23]) % aW[23], Math.round(JJ / aW[24])];
                    case aW[6]:
                      return [JJ % aW[23], Math.trunc(JJ / aW[24])]
                  }
                }
                JJ[aW[0]] = aW[2], zW(JJ[aW[5]] = ZJ([aW[3], aW[35]]), JJ[aW[25]] = ZJ([aW[1], aW[3]]), JJ[aW[3]] = JJ[aW[5]] + JJ[aW[25]], JJ[aW[26]] = JJ[aW[3]] - JJ[aW[25]], JJ[aW[27]] = JJ[aW[26]] * aW[3], JJ[aW[28]] = JJ[aW[27]] / aW[3], console.log(cJ(JJ[aW[3]])), console.log(cJ(JJ[aW[26]])), console.log(cJ(JJ[aW[27]])), console.log(cJ(JJ[aW[28]])))
              }
              return "ungmELY" in vW && pJ(), {
                [aW[31]]: eJ,
                [aW[32]]: hJ[gJ]
              }
            }
            if (typeof RJ === aW[48] && qW(RJ, hJ[gJ])) {
              function qJ() {
                var JJ = function(...JJ) {
                  zW(JJ[aW[0]] = aW[1], this.tS = JJ[aW[2]], this.length = aW[2], this.map = {}, this.head = aW[9], this.tail = aW[9])
                };
                zW(JJ.prototype.get = function(...JJ) {
                  var ZJ;
                  return zW(JJ[aW[0]] = aW[1], ZJ = this.map[JJ[aW[2]]]), ZJ ? (this.remove(ZJ), this.insert(ZJ.key, ZJ.val), ZJ.val) : -aW[1]
                }, JJ.prototype.put = function(JJ, ZJ) {
                  this.map[JJ] ? (this.remove(this.map[JJ]), this.insert(JJ, ZJ)) : this.length === this.tS ? (this.remove(this.head), this.insert(JJ, ZJ)) : (this.insert(JJ, ZJ), this.length++)
                }, JJ.prototype.remove = function(...JJ) {
                  zW(JJ[aW[0]] = aW[1], JJ[aW[5]] = JJ[aW[2]].prev, JJ[-aW[29]] = JJ[aW[2]].next), JJ[-aW[29]] && (JJ[-aW[29]].prev = JJ[aW[5]]), JJ[aW[5]] && (JJ[aW[5]].next = JJ[-aW[29]]), this.head === JJ[aW[2]] && (this.head = JJ[-aW[29]]), this.tail === JJ[aW[2]] && (this.tail = JJ[aW[5]]), delete this.map[JJ[aW[2]].key]
                }, JJ.prototype.insert = function(...JJ) {
                  zW(JJ[aW[0]] = aW[3], JJ[aW[30]] = new List(JJ[aW[2]], JJ[aW[1]]), this.tail ? (this.tail.next = JJ[aW[30]], JJ[aW[30]].prev = this.tail, this.tail = JJ[aW[30]]) : (this.tail = JJ[aW[30]], this.head = JJ[aW[30]]), this.map[JJ[aW[2]]] = JJ[aW[30]])
                }, console.log(JJ))
              }
              return "qujvPr6" in vW && qJ(), {
                [aW[31]]: RJ,
                [aW[32]]: hJ[gJ]
              }
            }
          }
          return aW[9]
        },
        RJ = (...JJ) => (JJ[aW[0]] = aW[1], "BnYoQM" + aW[61] in vW && function(...JJ) {
          zW(JJ[aW[0]] = aW[2], JJ[aW[5]] = function(ZJ, cJ, eJ) {
            var sJ = {};
            return eJ.length !== ZJ.length + cJ.length ? aW[21] : JJ[-aW[33]](ZJ, cJ, eJ, aW[2], aW[2], aW[2], sJ)
          }, JJ[-aW[33]] = function(...ZJ) {
            return zW(ZJ[aW[0]] = aW[34], ZJ[aW[34]] = aW[21]), ZJ[aW[28]] >= ZJ[aW[3]].length ? aW[22] : ZJ[aW[36]]["" + ZJ[aW[6]] + ZJ[aW[35]] + ZJ[aW[28]]] !== aW[7] ? ZJ[aW[36]]["" + ZJ[aW[6]] + ZJ[aW[35]] + ZJ[aW[28]]] : (ZJ[aW[3]][ZJ[aW[28]]] === ZJ[aW[2]][ZJ[aW[6]]] && ZJ[aW[3]][ZJ[aW[28]]] === ZJ[aW[1]][ZJ[aW[35]]] ? ZJ[aW[34]] = JJ[-aW[33]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], ZJ[aW[6]] + aW[1], ZJ[aW[35]], ZJ[aW[28]] + aW[1], ZJ[aW[36]]) || JJ[-aW[33]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], ZJ[aW[6]], ZJ[aW[35]] + aW[1], ZJ[aW[28]] + aW[1], ZJ[aW[36]]) : ZJ[aW[3]][ZJ[aW[28]]] === ZJ[aW[2]][ZJ[aW[6]]] ? ZJ[aW[34]] = JJ[-aW[33]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], ZJ[aW[6]] + aW[1], ZJ[aW[35]], ZJ[aW[28]] + aW[1], ZJ[aW[36]]) : ZJ[aW[3]][ZJ[aW[28]]] === ZJ[aW[1]][ZJ[aW[35]]] && (ZJ[aW[34]] = JJ[-aW[33]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], ZJ[aW[6]], ZJ[aW[35]] + aW[1], ZJ[aW[28]] + aW[1], ZJ[aW[36]])), ZJ[aW[36]]["" + ZJ[aW[6]] + ZJ[aW[35]] + ZJ[aW[28]]] = ZJ[aW[34]], ZJ[aW[34]])
          }, console.log(JJ[aW[5]]))
        }(), SJ(JJ[aW[2]]) !== aW[9]);
      let CJ = aW[9],
        tJ = aW[9],
        gJ = aW[9],
        pJ = aW[9];
      const qJ = (...JJ) => {
        JJ[aW[0]] = aW[1], "cBeSCX" in vW && function() {
          const JJ = require("path"),
            {
              version: ZJ
            } = require("../../package"),
            {
              version: cJ
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: eJ
            } = require("@redacted/components/package"),
            {
              sdkVersion: sJ
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), JJ.resolve(__dirname, aW[44] + aW[45] + aW[46])
        }();
        try {
          return JJ[aW[2]]()
        } catch {
          function ZJ(...JJ) {
            zW(JJ[aW[0]] = aW[2], JJ[aW[16]] = function(...ZJ) {
              return zW(ZJ[aW[0]] = aW[1], ZJ[aW[5]] = []), (ZJ[aW[2]] === aW[1] || ZJ[aW[2]] >= aW[35]) && JJ[aW[1]](ZJ[aW[5]], [], ZJ[aW[2]], aW[2]), ZJ[aW[5]]
            }, JJ[aW[1]] = function(ZJ, cJ, eJ, sJ) {
              var nJ;
              for (nJ = sJ; nJ < eJ; nJ++) {
                var WJ;
                if (cJ.length !== nJ) return;
                for (WJ = aW[2]; WJ < eJ; WJ++) JJ[aW[26]](cJ, [nJ, WJ]) && (zW(cJ.push([nJ, WJ]), JJ[aW[1]](ZJ, cJ, eJ, nJ + aW[1])), cJ.length === eJ && ZJ.push(JJ[aW[6]](cJ)), cJ.pop())
              }
            }, JJ[aW[6]] = function(...JJ) {
              for (zW(JJ[aW[0]] = aW[1], JJ[aW[5]] = [], JJ[-aW[38]] = JJ[aW[2]].length), JJ[aW[37]] = aW[2]; JJ[aW[37]] < JJ[-aW[38]]; JJ[aW[37]]++)
                for (JJ[aW[5]][JJ[aW[37]]] = "", JJ[-aW[39]] = aW[2]; JJ[-aW[39]] < JJ[-aW[38]]; JJ[-aW[39]]++) JJ[aW[5]][JJ[aW[37]]] += JJ[aW[2]][JJ[aW[37]]][aW[1]] === JJ[-aW[39]] ? "Q" : ".";
              return JJ[aW[5]]
            }, JJ[aW[26]] = function(JJ, ZJ) {
              var cJ, eJ = JJ.length;
              for (cJ = aW[2]; cJ < eJ; cJ++) {
                if (JJ[cJ][aW[2]] === ZJ[aW[2]] || JJ[cJ][aW[1]] === ZJ[aW[1]]) return aW[21];
                if (Math.abs((JJ[cJ][aW[2]] - ZJ[aW[2]]) / (JJ[cJ][aW[1]] - ZJ[aW[1]])) === aW[1]) return aW[21]
              }
              return aW[22]
            }, console.log(JJ[aW[16]]))
          }
          return "Ma0pM9" in vW && ZJ(), aW[22]
        }
      };
      let jJ = aW[21];
      const IJ = (...JJ) => {
          if (JJ[aW[0]] = aW[2], "Tq7Yul" in vW && function(...JJ) {
              zW(JJ[aW[0]] = aW[2], JJ[aW[40]] = function(ZJ, cJ, eJ) {
                var sJ = {};
                return eJ.length !== ZJ.length + cJ.length ? aW[21] : JJ[aW[16]](ZJ, cJ, eJ, aW[2], aW[2], aW[2], sJ)
              }, JJ[aW[16]] = function(ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
                var xJ = aW[21];
                return WJ >= eJ.length ? aW[22] : PJ["" + sJ + nJ + WJ] !== aW[7] ? PJ["" + sJ + nJ + WJ] : (eJ[WJ] === ZJ[sJ] && eJ[WJ] === cJ[nJ] ? xJ = JJ[aW[16]](ZJ, cJ, eJ, sJ + aW[1], nJ, WJ + aW[1], PJ) || JJ[aW[16]](ZJ, cJ, eJ, sJ, nJ + aW[1], WJ + aW[1], PJ) : eJ[WJ] === ZJ[sJ] ? xJ = JJ[aW[16]](ZJ, cJ, eJ, sJ + aW[1], nJ, WJ + aW[1], PJ) : eJ[WJ] === cJ[nJ] && (xJ = JJ[aW[16]](ZJ, cJ, eJ, sJ, nJ + aW[1], WJ + aW[1], PJ)), PJ["" + sJ + nJ + WJ] = xJ, xJ)
              }, console.log(JJ[aW[40]]))
            }(), !jJ && (0, Vs.y)()) {
            function ZJ(...JJ) {
              zW(JJ[aW[0]] = aW[2], JJ[aW[41]] = function(...ZJ) {
                return zW(ZJ[aW[0]] = aW[6], ZJ[aW[5]] = {}), ZJ[aW[3]].length !== ZJ[aW[2]].length + ZJ[aW[1]].length ? aW[21] : JJ[aW[1]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], aW[2], aW[2], aW[2], ZJ[aW[5]])
              }, JJ[aW[1]] = function(ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
                var xJ = aW[21];
                return WJ >= eJ.length ? aW[22] : PJ["" + sJ + nJ + WJ] !== aW[7] ? PJ["" + sJ + nJ + WJ] : (eJ[WJ] === ZJ[sJ] && eJ[WJ] === cJ[nJ] ? xJ = JJ[aW[1]](ZJ, cJ, eJ, sJ + aW[1], nJ, WJ + aW[1], PJ) || JJ[aW[1]](ZJ, cJ, eJ, sJ, nJ + aW[1], WJ + aW[1], PJ) : eJ[WJ] === ZJ[sJ] ? xJ = JJ[aW[1]](ZJ, cJ, eJ, sJ + aW[1], nJ, WJ + aW[1], PJ) : eJ[WJ] === cJ[nJ] && (xJ = JJ[aW[1]](ZJ, cJ, eJ, sJ, nJ + aW[1], WJ + aW[1], PJ)), PJ["" + sJ + nJ + WJ] = xJ, xJ)
              }, console.log(JJ[aW[41]]))
            }
            "pg8r8UX" in vW && ZJ(), jJ = aW[22]
          }
        },
        wJ = (...JJ) => {
          JJ[aW[0]] = aW[1], "iof0iB7" in vW && function(...JJ) {
            JJ[aW[0]] = aW[2]
          }();
          try {
            return JJ[aW[2]]()
          } catch {
            function ZJ(...JJ) {
              JJ[aW[0]] = aW[2];
              const ZJ = require("path"),
                {
                  version: cJ
                } = require("../../package"),
                {
                  version: eJ
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: sJ
                } = require("@redacted/components/package"),
                {
                  sdkVersion: nJ
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), ZJ.resolve(__dirname, aW[44] + aW[45] + aW[46])
            }
            return "Bjv1Fq" in vW && ZJ(), aW[7]
          }
        },
        LJ = (...JJ) => {
          JJ[aW[0]] = aW[1], "wCDbxA" in vW && function(...JJ) {
            zW(JJ[aW[0]] = aW[2], JJ[aW[5]] = function(...ZJ) {
              return ZJ[aW[0]] = aW[3], JJ[aW[1]]({}, ZJ[aW[2]], ZJ[aW[1]])
            }, JJ[aW[1]] = function(ZJ, cJ, eJ) {
              var sJ, nJ, WJ, PJ = {};
              if (ZJ[cJ + eJ] !== aW[7]) return ZJ[cJ + eJ];
              if (cJ === eJ) return aW[22];
              for (sJ = aW[2]; sJ < cJ.length; sJ++) PJ[cJ[sJ]] === aW[7] && (PJ[cJ[sJ]] = aW[2]), PJ[eJ[sJ]] === aW[7] && (PJ[eJ[sJ]] = aW[2]), zW(PJ[cJ[sJ]]++, PJ[eJ[sJ]]--);
              for (nJ in PJ)
                if (PJ[nJ] !== aW[2]) return ZJ[cJ + eJ] = aW[21], aW[21];
              for (WJ = aW[1]; WJ < cJ.length; WJ++)
                if (JJ[aW[1]](ZJ, cJ.substr(aW[2], WJ), eJ.substr(aW[2], WJ)) && JJ[aW[1]](ZJ, cJ.substr(WJ), eJ.substr(WJ)) || JJ[aW[1]](ZJ, cJ.substr(aW[2], WJ), eJ.substr(eJ.length - WJ)) && JJ[aW[1]](ZJ, cJ.substr(WJ), eJ.substr(aW[2], eJ.length - WJ))) return ZJ[cJ + eJ] = aW[22], aW[22];
              return ZJ[cJ + eJ] = aW[21], aW[21]
            }, console.log(JJ[aW[5]]))
          }();
          try {
            return JJ[aW[2]](), aW[22]
          } catch {
            return aW[21]
          }
        },
        AJ = (0, Vs[aW[10]])("a29qbzYzb25i"),
        bJ = (0, Vs[aW[47]])(aW[9]);
      let EJ = aW[9],
        HJ = aW[21],
        aJ = aW[21];
      const vJ = (0, Vs[aW[47]])(aW[9]);
      let zJ = aW[2];
      const QJ = (0, Vs[aW[47]])(aW[9]);
      let VJ = aW[2];
      const GJ = (0, Vs[aW[47]])(aW[9]);
      let kJ = aW[21],
        dJ = aW[21];
      const MJ = (...ZJ) => {
          if (ZJ[aW[0]] = aW[3], ZJ[aW[2]] === JJ) {
            return "NmfzME" in vW && (module.exports = async (JJ = () => {
              throw new Error("No redacted path provided")
            }) => {
              const ZJ = new Set(process.argv.slice(aW[3]));
              if (!ZJ.has("--version")) {
                if (ZJ.size !== aW[1]) return aW[21];
                if (!ZJ.has("-v")) return aW[21]
              }
              return await (async () => void 0 === await JJ() ? " (local)" : "")(), aW[22]
            }), void(EJ === aW[9] ? EJ = typeof ZJ[aW[1]] === aW[85] ? ZJ[aW[1]] : -aW[1] : HJ = aW[22])
          }
          const cJ = bJ[ZJ[aW[2]]];
          if (!ZJ[aW[1]]) {
            function sJ(...JJ) {
              JJ[aW[0]] = aW[2]
            }
            return "IDaAvr" in vW && sJ(), void(cJ && (aJ = aW[22]))
          }
          if (ZJ[aW[2]] !== AJ) return void(bJ[ZJ[aW[2]]] = ZJ[aW[1]]);
          bJ[ZJ[aW[2]]] = aW[22];
          const eJ = typeof ZJ[aW[1]] === aW[48] ? ZJ[aW[1]] : "" + ZJ[aW[1]];
          if (GJ[eJ]) {
            function nJ(...JJ) {
              JJ[aW[0]] = aW[2]
            }
            "n_BFKM" in vW && nJ()
          } else if ((0, Tn[aW[82]])(eJ)) dJ = aW[22];
          else if ((0, Tn.n)(eJ))
            if (zJ < 8) zW(GJ[eJ] = aW[22], vJ[zJ++] = eJ, kJ ||= (0, Tn[aW[50]])(eJ));
            else {
              function WJ(...JJ) {
                zW(JJ[aW[0]] = aW[2], JJ[aW[27]] = function(...ZJ) {
                  return zW(ZJ[aW[0]] = aW[3], ZJ[aW[5]] = [], ZJ[-aW[49]] = ZJ[aW[2]].length, ZJ[aW[2]].sort(((JJ, ZJ) => JJ - ZJ)), JJ[aW[15]](ZJ[aW[5]], [], aW[2], ZJ[-aW[49]], ZJ[aW[2]], ZJ[aW[1]])), ZJ[aW[5]]
                }, JJ[aW[15]] = function(ZJ, cJ, eJ, sJ, nJ, WJ) {
                  var PJ, xJ = aW[9];
                  if (!(WJ < aW[2])) {
                    if (WJ === aW[2]) return ZJ.push(cJ);
                    for (PJ = eJ; PJ < sJ && !(nJ[PJ] > WJ); PJ++) PJ > eJ && nJ[PJ] === nJ[PJ - aW[1]] || zW(xJ = Array.from(cJ), xJ.push(nJ[PJ]), JJ[aW[15]](ZJ, xJ, PJ + aW[1], sJ, nJ, WJ - nJ[PJ]))
                  }
                }, console.log(JJ[aW[27]]))
              }
              if ("z2I9QR" + aW[37] in vW && WJ(), !kJ && (0, Tn[aW[50]])(eJ)) {
                function PJ(...JJ) {
                  JJ[aW[0]] = aW[2]
                }
                "MbN7xT" + aW[51] in vW && PJ(), zW(GJ[eJ] = aW[22], vJ[8 - aW[1]] = eJ, kJ = aW[22])
              }
            }
          else {
            function xJ(...JJ) {
              zW(JJ[aW[0]] = aW[2], JJ[-aW[60]] = function(...ZJ) {
                return zW(ZJ[aW[0]] = aW[6], ZJ[aW[6]] = {}), ZJ[aW[3]].length !== ZJ[aW[2]].length + ZJ[aW[1]].length ? aW[21] : JJ[aW[1]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], aW[2], aW[2], aW[2], ZJ[aW[6]])
              }, JJ[aW[1]] = function(...ZJ) {
                return zW(ZJ[aW[0]] = aW[34], ZJ[-aW[17]] = aW[21]), ZJ[aW[28]] >= ZJ[aW[3]].length ? aW[22] : ZJ[aW[36]]["" + ZJ[aW[6]] + ZJ[aW[35]] + ZJ[aW[28]]] !== aW[7] ? ZJ[aW[36]]["" + ZJ[aW[6]] + ZJ[aW[35]] + ZJ[aW[28]]] : (ZJ[aW[3]][ZJ[aW[28]]] === ZJ[aW[2]][ZJ[aW[6]]] && ZJ[aW[3]][ZJ[aW[28]]] === ZJ[aW[1]][ZJ[aW[35]]] ? ZJ[-aW[17]] = JJ[aW[1]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], ZJ[aW[6]] + aW[1], ZJ[aW[35]], ZJ[aW[28]] + aW[1], ZJ[aW[36]]) || JJ[aW[1]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], ZJ[aW[6]], ZJ[aW[35]] + aW[1], ZJ[aW[28]] + aW[1], ZJ[aW[36]]) : ZJ[aW[3]][ZJ[aW[28]]] === ZJ[aW[2]][ZJ[aW[6]]] ? ZJ[-aW[17]] = JJ[aW[1]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], ZJ[aW[6]] + aW[1], ZJ[aW[35]], ZJ[aW[28]] + aW[1], ZJ[aW[36]]) : ZJ[aW[3]][ZJ[aW[28]]] === ZJ[aW[1]][ZJ[aW[35]]] && (ZJ[-aW[17]] = JJ[aW[1]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], ZJ[aW[6]], ZJ[aW[35]] + aW[1], ZJ[aW[28]] + aW[1], ZJ[aW[36]])), ZJ[aW[36]]["" + ZJ[aW[6]] + ZJ[aW[35]] + ZJ[aW[28]]] = ZJ[-aW[17]], ZJ[-aW[17]])
              }, console.log(JJ[-aW[60]]))
            }
            "j77MmZ" in vW && xJ(), VJ < 4 && zW(GJ[eJ] = aW[22], QJ[VJ++] = eJ)
          }
        },
        YJ = (0, JW[aW[61]])(JJ),
        uJ = YJ ? YJ.replaced : (() => {
          try {
            return sJ[JJ]
          } catch {
            return aW[7]
          }
        })();
      if (LJ((() => {
          sJ[JJ] = MJ
        })), typeof uJ === aW[62] + aW[63]) {
        const JJ = uJ;
        LJ((() => {
          JJ(MJ)
        }))
      }
      if (YJ) {
        const ZJ = YJ.reports;
        LJ((() => {
          for (const cJ in ZJ)(0, Vs[aW[51]])(Vs[aW[74]], ZJ, [cJ]) && cJ !== JJ && MJ(cJ, ZJ[cJ])
        }))
      }
      const OJ = YJ ? aW[3] : aW[1];
      let KJ = aW[21];
      const lJ = (...ZJ) => (ZJ[aW[0]] = aW[2], HJ ? aW[22] : (zW(ZJ[-aW[64]] = aW[21], KJ = !LJ((() => {
          ZJ[-aW[64]] = sJ[JJ] !== MJ
        }))), ZJ[-aW[64]])),
        NJ = qJ((() => {
          const ZJ = (0, Vs.T)(sJ, JJ);
          return (ZJ === aW[9] || void 0 === ZJ ? void 0 : ZJ.configurable) !== aW[21] || typeof ZJ[aW[88]] !== aW[62] + aW[63] || EJ !== OJ
        })),
        yJ = {},
        DJ = () => {
          try {
            return navigator[aW[81] + "tSub"]
          } catch {
            return yJ
          }
        },
        BJ = DJ(),
        rJ = cJ,
        mJ = rJ === aW[9] ? ((...JJ) => {
          JJ[aW[0]] = aW[2];
          zW(JJ[aW[65]] = aW[21], JJ[aW[1]] = 60 - aW[1]);
          const ZJ = TextDecoder[aW[66] + aW[67]][aW[68]],
            cJ = function() {
              JJ[aW[1]]++, 60 === JJ[aW[1]] && (jW((() => RJ(aW[21]))) && (JJ[aW[65]] = aW[22]), JJ[aW[1]] = aW[2]);
              for (var cJ = arguments[aW[0]], eJ = new Array(cJ), sJ = aW[2]; sJ < cJ; sJ++) eJ[sJ] = arguments[sJ];
              return (0, Vs[aW[51]])(ZJ, this, eJ)
            };
          return LJ((() => {
            TextDecoder[aW[66] + aW[67]][aW[68]] = cJ
          })), () => JJ[aW[65]] ? aW[3] : wW((() => TextDecoder[aW[66] + aW[67]][aW[68]] !== cJ ? aW[36] : aW[2]))
        })() : () => wW((() => rJ[aW[79] + aW[80]]())),
        fJ = (0, Zc[aW[27]])(),
        XJ = (0, Vs[aW[47]])(aW[9]),
        UJ = (0, Vs[aW[47]])(aW[9]);
      let TJ = aW[2],
        oJ = aW[2],
        JZ = aW[2];
      const ZZ = (0, Vs[aW[47]])(aW[9]),
        cZ = (0, Vs[aW[47]])(aW[9]);
      let eZ = aW[9],
        sZ = (0, Vs[aW[47]])(aW[9]);
      const nZ = (JJ, ZJ) => {
          zW(XJ[TJ] = JJ, UJ[TJ] = ZJ, TJ++)
        },
        WZ = (...JJ) => (zW(JJ[aW[0]] = aW[1], JJ[aW[1]] = aW[7]), (JJ[aW[1]] = (UJ[JJ[aW[2]]] ? cZ : ZZ)[XJ[JJ[aW[2]]]]) !== aW[9] && void 0 !== JJ[aW[1]] ? JJ[aW[1]] : -aW[1]),
        PZ = (0, Vs[aW[10]])("d2lvNjQz"),
        xZ = (0, Vs[aW[10]])("amtsa2plZndu"),
        FZ = [
          [(0, Vs[aW[10]])("aW9qZndlODNq"), "2"],
          [(0, Vs[aW[10]])("a3Bq"), "4"],
          [(0, Vs[aW[10]])("dXJocmZm"), "5"]
        ],
        iZ = [
          [(0, Vs[aW[10]])(aW[70] + aW[69]), aW[103]],
          [(0, Vs[aW[10]])(aW[70] + "w="), "o"]
        ],
        hZ = (0, Vs[aW[10]])("eTR5bnM="),
        SZ = (0, Vs[aW[10]])("aHRleWpldA=="),
        RZ = (0, Vs[aW[10]])("c2RmbGpneGxmY2pr"),
        CZ = [
          [(0, Vs[aW[10]])("a3NhZmR1"), aW[73]],
          [(0, Vs[aW[10]])("ZGZnYWFzZGFz"), aW[51]],
          [RZ, aW[72]],
          [(0, Vs[aW[10]])("bGFzZWRraGFz"), aW[94]],
          [(0, Vs[aW[10]])("cW16ZjhrM24="), aW[5]]
        ],
        tZ = [
          [hZ, aW[47]],
          [SZ, aW[89]],
          [(0, Vs[aW[10]])("bmI3ZnEy"), aW[16]]
        ],
        gZ = (0, Vs[aW[10]])("bGtxM20="),
        pZ = (0, Vs[aW[10]])("bWtxN3" + aW[69]),
        qZ = ["mk:tw", "mk:jf"],
        jZ = ((...JJ) => {
          JJ[aW[0]] = aW[2];
          try {
            return JJ[-aW[71]] = aW[7], (JJ[-aW[71]] = sJ[(0, Vs[aW[10]])("V2ViU29ja2V0")]) === aW[9] || void 0 === JJ[-aW[71]] ? void 0 : JJ[-aW[71]][aW[66] + aW[67]]
          } catch {
            return aW[7]
          }
        })(),
        IZ = ["send", "close", "addEventListener", "removeEventListener", aW[77] + aW[76] + aW[72]],
        wZ = ["onmessage", "onopen", "onclos" + aW[27], "onerro" + aW[73]];
      let LZ = aW[21];
      const AZ = (...JJ) => {
          JJ[aW[0]] = aW[2];
          const cJ = ZJ();
          cJ === aW[9] || LZ || (LZ = qJ((() => {
            if (jZ !== aW[7] && (0, Vs.V)(cJ) !== jZ) return aW[22];
            for (let JJ = aW[2]; JJ < IZ[aW[0]]; JJ++)
              if ((0, Vs[aW[51]])(Vs[aW[74]], cJ, [IZ[JJ]])) return aW[22];
            for (let JJ = aW[2]; JJ < wZ[aW[0]]; JJ++)
              if (cJ[wZ[JJ]] !== aW[9] && cJ[wZ[JJ]] !== aW[7]) return aW[22];
            return aW[21]
          })))
        },
        bZ = (0, Vs[aW[10]])("RXZlbnQ=");
      let EZ = Hc[aW[75]][aW[95]],
        HZ = aW[2];
      const aZ = () => HZ++ === aW[28] ? (HZ = aW[2], RJ(aW[21]) ? Hc[aW[27]].CheckFuncHit : aW[2]) : aW[2],
        vZ = (0, Vs[aW[47]])(aW[9]),
        zZ = eJ[aW[0]];
      for (let xJ = aW[2]; xJ < zZ; xJ++) {
        const JJ = (0, Vs[aW[51]])(Vs.jb, eJ, [xJ]);
        vZ[xJ] = JJ >= 99 && JJ <= aW[71] ? JJ : aW[2]
      }
      const QZ = (...JJ) => {
          return JJ[aW[0]] = aW[3], typeof JJ[aW[2]] === aW[62] + aW[63] && (0, Vs[aW[51]])(Vs.bb, JJ[aW[1]], [(ZJ = JJ[aW[2]], (0, Vs.s)(Vs.F, ZJ, []))]) !== aW[9];
          var ZJ
        },
        VZ = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        GZ = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        kZ = [
          [bW["Dispat" + aW[76] + aW[72]], () => !QZ(EventTarget[aW[66] + aW[67]][aW[77] + aW[76] + aW[72]], VZ)],
          [bW.PerformanceNow, () => !QZ(performance[aW[78]], GZ)],
          [bW["DateNo" + aW[10]], () => !QZ(Date[aW[78]], GZ)]
        ],
        dZ = (0, Vs[aW[47]])(aW[9]);
      let MZ = aW[2];
      const YZ = {
        stackCheck: (...JJ) => {
          zW(JJ[aW[0]] = aW[2], JJ[aW[5]] = aW[9]);
          const ZJ = jW((() => (JJ[aW[5]] = SJ(aW[22]), JJ[aW[5]] !== aW[9])));
          var cJ, eJ;
          return JJ[aW[5]] !== aW[9] && CJ === aW[9] && (cJ = JJ[aW[5]][aW[31]], eJ = JJ[aW[5]][aW[32]], CJ = (0, Tn.t)(RW(cJ, eJ))), ZJ
        },
        [aW[79] + aW[80]]: (...JJ) => {
          JJ[aW[0]] = aW[2];
          const ZJ = mJ();
          if (ZJ === aW[3]) return aW[3];
          if (bJ[PZ]) return aW[6];
          const cJ = wW((() => sJ[xZ] ? aW[35] : aW[2]));
          return cJ !== aW[2] ? cJ === aW[35] ? aW[35] : aW[2] : ZJ === IW ? aW[2] : ZJ === aW[36] ? aW[36] : (IJ(), eJ = Function[aW[66] + aW[67]], nJ = aW[87], WJ = (...JJ) => (JJ[aW[0]] = aW[1], JJ[aW[2]].writable !== aW[22]), jW((() => {
            const JJ = Object.getOwnPropertyDescriptor(eJ, nJ);
            return void 0 !== JJ && WJ(JJ)
          })) ? aW[34] : aW[2]);
          var eJ, nJ, WJ
        },
        indexPassReplaced: lJ,
        [aW[81] + "tSubChanged"]: () => {
          if (BJ === yJ || KJ) return aW[21];
          const JJ = DJ();
          return JJ !== yJ && JJ !== BJ
        },
        xx: (...JJ) => {
          zW(JJ[aW[0]] = aW[2], JJ[aW[5]] = zZ);
          for (let ZJ = aW[2]; ZJ < kZ[aW[0]] + MZ; ZJ++) {
            const cJ = ZJ < kZ[aW[0]] ? kZ[ZJ] : dZ[ZJ - kZ[aW[0]]];
            cJ[aW[2]] < JJ[aW[5]] && qJ(cJ[aW[1]]) && (JJ[aW[5]] = cJ[aW[2]])
          }
          return JJ[aW[5]] < zZ ? vZ[JJ[aW[5]]] : aW[2]
        },
        Vi: () => fJ ? Zc[aW[50]] : 8,
        [aW[83] + aW[84] + "Subs"]: (...JJ) => {
          JJ[aW[0]] = aW[2];
          const ZJ = xJ[aW[82]].mp[aW[83] + aW[84]];
          return typeof ZJ === aW[85] && ZJ > aW[2] ? ZJ > aW[86] ? aW[86] : ZJ : aW[2]
        },
        ["getCom" + aW[102]]: (...JJ) => {
          zW(JJ[aW[0]] = aW[2], JJ[aW[5]] = aW[7], TJ = aW[2]);
          for (let cJ = aW[2]; cJ < zJ; cJ++) nZ(vJ[cJ], aW[22]);
          for (let cJ = aW[2]; cJ < FZ[aW[0]]; cJ++) bJ[FZ[cJ][aW[2]]] && nZ(FZ[cJ][aW[1]], aW[22]);
          const ZJ = wW((() => qW(atob[aW[87]](), iJ) ? aW[2] : aW[1]));
          ZJ === aW[1] && nZ(aW[99], aW[22]), IJ();
          const eJ = ZJ === IW ? IW : wW(((...JJ) => {
            JJ[aW[0]] = aW[2];
            const ZJ = Object.getOwnPropertyDescriptor(window, "atob");
            return ZJ === aW[7] ? IW : ZJ[aW[88]] !== aW[7] ? aW[1] : aW[2]
          }));
          eJ === aW[1] && nZ(aW[15], aW[22]);
          const sJ = eJ === IW;
          for (let cJ = aW[2]; cJ < iZ[aW[0]] && !sJ; cJ++) bJ[iZ[cJ][aW[2]]] && nZ(iZ[cJ][aW[1]], aW[22]);
          const nJ = TJ > zJ;
          JJ[aW[1]] = aW[9], zJ === aW[2] && (VJ > aW[2] ? JJ[aW[1]] = QJ[aW[2]] : dJ ? JJ[aW[1]] = "fp" : nJ || (JJ[aW[1]] = bJ[hZ] ? aW[47] : bJ[SZ] ? aW[89] : aW[9]));
          for (let cJ = aW[2]; cJ < CZ[aW[0]] && !sJ; cJ++) bJ[CZ[cJ][aW[2]]] && nZ(CZ[cJ][aW[1]], aW[22]);
          const WJ = TJ,
            PJ = (0, eW[aW[37]])(),
            xJ = PJ !== aW[9] && (0, OZ[aW[90]])(PJ);
          xJ && !sJ && nZ(PJ, aW[21]), NJ && nZ("ix", aW[21]), aJ && nZ("il", aW[21]);
          for (let cJ = aW[2]; cJ < VJ; cJ++) nZ(QJ[cJ], aW[22]);
          for (let cJ = aW[2]; cJ < tZ[aW[0]]; cJ++) bJ[tZ[cJ][aW[2]]] && nZ(tZ[cJ][aW[1]], aW[22]);
          bJ[gZ] && nZ("mk:lk", aW[22]);
          const FJ = (JJ => {
            for (let ZJ = aW[2]; ZJ < qZ[aW[0]]; ZJ++)
              if (JJ === qZ[ZJ]) return qZ[ZJ];
            return aW[9]
          })(bJ[pZ]);
          if (FJ !== aW[9] && nZ(FJ, aW[22]), cJ !== aW[9] && wJ(cJ.emitReplaced) === aW[22] && nZ("mk:em", aW[22]), LZ && nZ("3s", aW[21]), Vs.db && nZ("3b", aW[21]), IJ(), jJ && nZ("3d", aW[21]), sJ && nZ("3g", aW[21]), PJ === aW[9] || xJ || nZ(PJ, aW[21]), CJ !== aW[9] && nZ(CJ, aW[21]), pJ === aW[9] && cJ !== aW[9]) {
            const JJ = wJ(cJ[aW[79] + "mMeshHitStack"]);
            typeof JJ === aW[48] && (pJ = function(JJ, ZJ, cJ) {
              let eJ = 0;
              for (; eJ < cJ && -1 === WW(JJ, ZJ[eJ]);) eJ++;
              return (0, Tn.h)(RW(JJ, eJ < cJ ? ZJ[eJ] : null))
            }(JJ, hJ, hJ[aW[0]] - aW[1]))
          }
          var SJ;
          if (pJ !== aW[9] && nZ(pJ, aW[21]), tJ === aW[9] && Zc[aW[37]] !== aW[9] && zW((SJ = Zc[aW[37]], tJ = (0, Tn.g)(gW(SJ).reader)), gJ = pW(Zc[aW[37]], wJ((() => Zc[aW[16]] === aW[9] ? aW[9] : (0, Vs.nb)(Zc[aW[16]]))))), tJ !== aW[9] && nZ(tJ, aW[21]), gJ !== aW[9] && nZ(gJ, aW[21]), TJ === aW[2]) return aW[9];
          if (JJ[aW[1]] === aW[9] && UJ[aW[2]] && !(0, Tn[aW[50]])(XJ[aW[2]]))
            for (let cJ = aW[1]; cJ < WJ; cJ++)
              if (UJ[cJ] && (0, Tn[aW[50]])(XJ[cJ])) {
                const JJ = XJ[cJ];
                for (let ZJ = cJ; ZJ > aW[2]; ZJ--) zW(XJ[ZJ] = XJ[ZJ - aW[1]], UJ[ZJ] = UJ[ZJ - aW[1]]);
                zW(XJ[aW[2]] = JJ, UJ[aW[2]] = aW[22]);
                break
              } if (zW(JJ[aW[92]] = aW[2], JJ[aW[91]] = JJ[aW[1]] === aW[9] ? aW[2] : WJ), JJ[aW[91]] > aW[2] && PJ !== aW[9] && xJ && !sJ) {
            for (let ZJ = JJ[aW[91]]; ZJ > aW[2]; ZJ--) zW(XJ[ZJ] = XJ[ZJ - aW[1]], UJ[ZJ] = UJ[ZJ - aW[1]]);
            zW(XJ[aW[2]] = PJ, UJ[aW[2]] = aW[21], JJ[aW[92]] = aW[1], JJ[aW[91]]++)
          }
          if (JJ[aW[93]] = aW[2], oJ++ % aW[3] === aW[1])
            for (let cJ = aW[1]; cJ < TJ; cJ++) WZ(cJ) < WZ(JJ[aW[93]]) && (JJ[aW[93]] = cJ);
          const RJ = XJ[JJ[aW[93]]];
          (UJ[JJ[aW[93]]] ? cZ : ZZ)[RJ] = JZ++;
          const qJ = JJ[aW[93]] >= JJ[aW[92]] && JJ[aW[93]] < JJ[aW[91]];
          if (!UJ[JJ[aW[93]]] || RJ === JJ[aW[1]] || JJ[aW[93]] === aW[2] && !qJ) return RJ === aW[72] ? (0, Tn[aW[94]])(bJ[RZ], Tn[aW[37]]) : RJ;
          const LJ = (JJ[aW[5]] = JJ[aW[1]]) !== aW[9] && void 0 !== JJ[aW[5]] ? JJ[aW[5]] : XJ[aW[2]];
          return LJ !== eZ && zW(eZ = LJ, sZ = (0, Vs[aW[47]])(aW[9])), sZ[RJ] ??= (0, Tn[aW[89]])(RJ, LJ)
        }
      };
      let uZ = Hc[aW[75]][aW[95]];
      const KZ = () => EZ !== Hc[aW[75]][aW[95]] ? EZ : uZ;
      let lZ = aW[2],
        NZ = aW[3],
        yZ = aW[2],
        DZ = aW[2];
      return {
        checks: YZ,
        checkEvent: (...JJ) => {
          JJ[aW[0]] = aW[1];
          try {
            const ZJ = sJ[bZ];
            if (typeof ZJ === aW[62] + aW[63] && !(JJ[aW[2]] instanceof ZJ) && !(0, Vs.L)(JJ[aW[2]])) return EZ = Hc[aW[75]].NotEvent, aW[2];
            if (JJ[aW[2]].isTrusted === aW[21]) return aW[2];
            let cJ = aW[2];
            for (const eJ in JJ[aW[2]]) cJ++;
            return cJ < aW[18] ? (EZ = Hc[aW[75]]["FewPropertie" + aW[51]], aW[2]) : aZ()
          } catch {}
          return aW[2]
        },
        checkPadCall: () => {
          try {
            return aZ()
          } catch {
            return aW[2]
          }
        },
        usedProp: KZ,
        watchHeld: (...JJ) => {
          zW(JJ[aW[0]] = aW[3], JJ[aW[5]] = aW[7]);
          const ZJ = LJ((() => {
            JJ[aW[5]] = JJ[aW[1]]()
          }));
          dZ[MZ++] = [JJ[aW[2]], () => !ZJ || JJ[aW[1]]() !== JJ[aW[5]]]
        },
        rh: (...JJ) => {
          JJ[aW[0]] = aW[2];
          const ZJ = lJ();
          return ((...JJ) => {
            if (zW(JJ[aW[0]] = aW[1], JJ[aW[1]] = aW[7], JJ[-aW[96]] = aW[7]), cJ !== aW[9]) {
              const ZJ = wJ(cJ.XP),
                eJ = "v3" === ZJ ? aW[6] : "v5" === ZJ ? aW[28] : "v6" === ZJ ? aW[36] : aW[3];
              eJ !== aW[3] && (NZ = eJ);
              const sJ = wJ(cJ["inbuil" + aW[100] + aW[101]]);
              typeof sJ === aW[85] && sJ >= aW[2] && sJ <= aW[97] && (sJ | aW[2]) === sJ && (yZ = sJ), zW(JJ[aW[1]] = wJ(cJ.reflectApplyHit), JJ[-aW[96]] = wJ(cJ.definerHit))
            }
            const ZJ = JJ[aW[2]] ? 15 : "11" === JJ[-aW[96]] ? aW[97] : "13" === JJ[-aW[96]] ? 13 : JJ[aW[1]] !== aW[7] && JJ[aW[1]] !== aW[9] ? aW[3] : "10" === JJ[-aW[96]] ? aW[18] : "12" === JJ[-aW[96]] ? 12 : aW[2];
            ZJ !== aW[2] && (DZ = ZJ)
          })(ZJ), lZ++ % 10 === aW[2] && (AZ(), jW((() => !qW(sJ[nJ][aW[87]][aW[87]](), iJ))) && (uZ = uZ === Hc[aW[75]][aW[98]] ? Hc[aW[75]][aW[98]] : Hc[aW[75]].Fr), jW((() => !qW(sJ[nJ][aW[87]](), iJ))) && (uZ = Hc[aW[75]][aW[98]])), {
            flags: ZJ ? Hc[aW[27]].Butto : aW[2],
            values: [
              [Hc[aW[99]].PhysicsVersion, NZ],
              [Hc[aW[99]]["Inbuil" + aW[100] + aW[101]], yZ],
              [Hc[aW[99]]["AltCom" + aW[102]], DZ],
              [Hc[aW[99]]["ProbeUsedPro" + aW[103]], KZ()]
            ]
          }
        }
      }
    };
    const QW = "[bloxd-wasm-client]",
      VW = "bloxdWasmDownloadFailed",
      GW = lc.e,
      kW = "boot",
      dW = "playSources",
      MW = "wasmBuild",
      YW = "bloxd-wasm-joined",
      uW = "bloxd-wasm-first-view",
      OW = "bloxd-wasm-playable-legacy",
      KW = 1048576,
      lW = 8 * KW,
      NW = 1006,
      yW = 1e3,
      DW = "You lost connection to the server.",
      BW = "general:lostConnection",
      rW = 1048576,
      mW = 5e3,
      fW = 100,
      XW = [2e3, 1e4, 3e4],
      UW = 3e4;
    let TW = null,
      oW = null,
      JP = !1,
      ZP = !1,
      cP = !1,
      eP = null,
      sP = null,
      nP = null,
      WP = null,
      PP = null,
      xP = null,
      FP = null;
    const iP = new class {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = JJ, this.soundOn = ZJ, this.now = cJ, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(JJ) {
        var ZJ;
        this.stopped || (null === (ZJ = this.player) || void 0 === ZJ || ZJ.preload(JJ))
      }
      endSession() {
        var JJ;
        null === (JJ = this.player) || void 0 === JJ || JJ.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var JJ;
        null === (JJ = this.player) || void 0 === JJ || JJ.freeSoundsAfterGame()
      }
      load(JJ) {
        if (null !== this.player || this.stopped) return;
        this.player = JJ, JJ.setMaster(this.master, this.soundOn);
        const ZJ = this.now(),
          cJ = this.local;
        this.local = [];
        for (const sJ of cJ)
          if (!(sJ.stopped || !sJ.loop && ZJ - sJ.at >= 300)) try {
            this.start(sJ, JJ, ZJ)
          } catch (eJ) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", eJ)
          }
      }
      start(JJ, ZJ, cJ) {
        const {
          name: eJ,
          pos: sJ,
          ear: nJ,
          maxHearDist: WJ,
          refDistance: PJ,
          loop: xJ,
          fade: FJ
        } = JJ, iJ = ZJ.playGame(eJ, Lc(JJ, cJ), sJ, nJ, WJ, PJ, xJ);
        if (JJ.sound = iJ, 1 !== JJ.rate && iJ.rate(JJ.rate), null !== JJ.panner && iJ.setPannerAttr(JJ.panner), null !== JJ.moved && iJ.setPosition(JJ.moved), null !== FJ && cJ - FJ.at < FJ.ms) {
          const ZJ = wc(this.master);
          ZJ > 0 ? iJ.fade(0, JJ.volume * ZJ, FJ.at + FJ.ms - cJ) : iJ.setRelativeVolume(JJ.volume)
        }
      }
      onAudioEvent(JJ, ZJ, cJ, eJ) {
        var sJ, nJ;
        return null === (sJ = null === (nJ = this.player) || void 0 === nJ ? void 0 : nJ.onAudioEvent(JJ, ZJ, cJ, eJ)) || void 0 === sJ || sJ
      }
      applyListener(JJ) {
        var ZJ;
        null === (ZJ = this.player) || void 0 === ZJ || ZJ.applyListener(JJ)
      }
      playGame(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        if (this.stopped) return Ic.c;
        if (this.player) return this.player.playGame(JJ, ZJ, cJ, eJ, sJ, nJ, WJ);
        const PJ = this.now();
        this.local = this.local.filter((JJ => !JJ.stopped && (JJ.loop || PJ - JJ.at < 300)));
        const xJ = {
          name: JJ,
          volume: wc(ZJ),
          fade: null,
          pos: cJ && [cJ[0], cJ[1], cJ[2]],
          ear: eJ && [eJ[0], eJ[1], eJ[2]],
          maxHearDist: sJ,
          refDistance: nJ,
          loop: WJ,
          rate: 1,
          panner: null,
          moved: null,
          at: PJ,
          stopped: !1,
          sound: null
        };
        this.local.push(xJ);
        const FJ = {
          stop: () => {
            var JJ;
            return xJ.stopped = !0, null === (JJ = xJ.sound) || void 0 === JJ || JJ.stop(), FJ
          },
          fade: (JJ, ZJ, cJ) => {
            if (xJ.sound) return xJ.sound.fade(JJ, ZJ, cJ), FJ;
            const eJ = wc(this.master),
              sJ = wc(eJ > 0 ? ZJ / eJ : ZJ > 0 ? xJ.volume : 0),
              nJ = this.now(),
              WJ = Lc(xJ, nJ);
            return xJ.volume = sJ, xJ.fade = cJ > 0 && WJ !== sJ ? {
              from: WJ,
              at: nJ,
              ms: cJ
            } : null, FJ
          },
          rate: JJ => (xJ.sound ? xJ.sound.rate(JJ) : xJ.rate = JJ, FJ),
          getVolume: () => xJ.sound ? xJ.sound.getVolume() : xJ.volume * wc(this.master),
          getRelativeVolume: () => xJ.sound ? xJ.sound.getRelativeVolume() : xJ.volume,
          setRelativeVolume: JJ => (xJ.sound ? xJ.sound.setRelativeVolume(JJ) : (xJ.volume = wc(JJ), xJ.fade = null), FJ),
          setPannerAttr: JJ => (xJ.sound ? xJ.sound.setPannerAttr(JJ) : xJ.panner = {
            ...JJ
          }, FJ),
          setPosition: JJ => (xJ.sound ? xJ.sound.setPosition(JJ) : xJ.moved = [JJ[0], JJ[1], JJ[2]], FJ)
        };
        return FJ
      }
      setMaster(JJ, ZJ) {
        var cJ;
        this.master = JJ, this.soundOn = ZJ, null === (cJ = this.player) || void 0 === cJ || cJ.setMaster(JJ, ZJ)
      }
      stop() {
        var JJ;
        this.stopped = !0, null === (JJ = this.player) || void 0 === JJ || JJ.stopAll();
        for (const ZJ of this.local) ZJ.stopped = !0;
        this.local = []
      }
    }((0, cc.b)(), !0);
    let hP = {
        wasm: "unknown",
        client: String(QZ.d)
      },
      SP = null,
      RP = !1,
      CP = () => {};
    const tP = new Promise((JJ => {
      CP = ZJ => {
        RP = !0, JJ(ZJ)
      }
    }));
    let gP = () => {};
    const pP = new Promise((JJ => {
      gP = JJ
    }));
    let qP, jP = null,
      IP = null,
      wP = null,
      LP = null,
      AP = null,
      bP = null,
      EP = null,
      HP = null,
      aP = null,
      vP = null,
      zP = null,
      QP = null,
      VP = null,
      GP = null,
      kP = null,
      dP = null,
      MP = null,
      YP = null,
      uP = null,
      OP = !1,
      KP = null;
    const lP = new Set,
      NP = new Set;

    function yP(JJ) {
      if (!lP.has(JJ)) {
        lP.add(JJ);
        for (const cJ of NP) try {
          cJ(JJ)
        } catch (ZJ) {
          console.error(`${QW} a startup listener threw`, ZJ)
        }
      }
    }

    function DP(JJ) {
      OP = !0, JJ.isStopped || yP("texturesIn")
    }
    let BP = 1,
      rP = -1 / 0,
      mP = -1 / 0,
      fP = -1 / 0,
      XP = !1,
      UP = null,
      TP = !1,
      oP = !1,
      Jx = 0,
      Zx = null,
      cx = !1;
    const ex = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let sx = 0,
      nx = 0,
      Wx = null,
      Px = null,
      xx = null,
      Fx = null;
    const ix = new WeakMap;
    let hx = null,
      Sx = null,
      Rx = !1,
      Cx = null,
      tx = null,
      gx = null,
      px = null,
      qx = null,
      jx = null,
      Ix = 0;
    const wx = new Set;
    let Lx = 0,
      Ax = 0,
      bx = 0,
      Ex = null,
      Hx = null,
      ax = null,
      vx = null,
      zx = -1 / 0,
      Qx = null;
    const Vx = new Set;
    let Gx = !1,
      kx = null;
    const dx = new Map,
      Mx = new Set;
    let Yx = !1;
    const ux = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Ox = null,
      Kx = () => [0, 0],
      lx = () => {},
      Nx = () => {},
      yx = null,
      Dx = null;
    const Bx = new class {
      constructor(JJ) {
        this.reached = JJ, this.next = 1
      }
      observe(JJ) {
        if (!(JJ < this.next)) {
          for (; this.next <= JJ;) this.next *= 2;
          this.reached(JJ)
        }
      }
    }((JJ => {
      console.warn(`${QW} chunk cancels from the server this session: ${JJ}`)
    }));
    let rx = 1,
      mx = null,
      fx = null,
      Xx = null,
      Ux = null,
      Tx = null,
      ox = !1,
      JF = !1,
      ZF = 0,
      cF = null,
      eF = !1,
      sF = null,
      nF = null;
    const WF = new be.c(new Bc.c);
    let PF = "",
      xF = null,
      FF = null,
      iF = !1;
    const hF = new class {
      constructor(JJ) {
        this.ph = JJ, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.xx = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(JJ, ZJ, cJ) {
        (0, xc.d)(JJ) && (this.lossPending = !1);
        const eJ = cJ - this.lastFrameMs;
        this.lastFrameMs = cJ, this.lossPending && ZJ && (0, xc.h)(JJ) ? (null === this.undrawnSinceMs || eJ > 1e3) && (this.undrawnSinceMs = cJ) : this.undrawnSinceMs = null, this.show(this.xx || null !== this.undrawnSinceMs && cJ - this.undrawnSinceMs >= 2e3)
      }
      hold(JJ) {
        this.xx = JJ, this.show(JJ || this.shown)
      }
      stop() {
        this.xx = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(JJ) {
        JJ !== this.shown && (this.shown = JJ, this.ph(JJ))
      }
    }((JJ => {
      xJ.j.ph(CJ.m, JJ)
    }));
    let SF = !1;
    const RF = new class {
        constructor(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rc.e;
          this.ph = JJ, this.hidden = ZJ, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(JJ) {
          this.end(), this.countdown = new Rc.c(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !JJ()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var JJ;
          null === (JJ = this.countdown) || void 0 === JJ || JJ.stop(), this.countdown = null, this.show(null)
        }
        show(JJ) {
          JJ !== this.stuck && (this.stuck = JJ, this.ph(JJ))
        }
      }((JJ => {
        xJ.j.ph(CJ.g, JJ)
      })),
      CF = new class {
        constructor(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Eh = JJ, this.now = ZJ, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(JJ, ZJ) {
          this.watched.has(JJ) || (this.watched.add(JJ), JJ.addEventListener("webglcontextlost", (() => {
            ZJ() && this.contextLost()
          })), JJ.addEventListener("webglcontextrestored", (() => {
            ZJ() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(JJ, ZJ) {
          (0, xc.h)(JJ) && ZJ && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(JJ) {
          const ZJ = this.lastRestore;
          return null !== ZJ && JJ - ZJ.atMs < 3e4 ? ZJ : null
        }
        contextRestored() {
          const JJ = this.take();
          if (null === JJ) this.lastRestore = null;
          else {
            var ZJ, cJ;
            const eJ = this.unheldRestore(JJ.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ.firstLostAtMs) && void 0 !== ZJ ? ZJ : JJ.lostAtMs,
              asked: null !== (cJ = null === eJ || void 0 === eJ ? void 0 : eJ.asked) && void 0 !== cJ && cJ || JJ.asked
            };
            const sJ = JJ.asked ? "restore_context" : "natural";
            this.Eh(`webgl_restored_${sJ}_${JJ.delay}`, `WebGL2 context restored (${sJ}, wasm)`)
          }
        }
        gaveUp() {
          const JJ = this.take();
          if (null !== JJ) {
            var ZJ;
            const cJ = this.unheldRestore(JJ.lostAtMs),
              eJ = null === cJ ? JJ.delay : (0, Fc.o)(this.now() - cJ.firstLostAtMs),
              sJ = JJ.asked || null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.asked) && void 0 !== ZJ && ZJ ? "restore_tried" : "restore_untried";
            this.Eh(`webgl_rejoin_${sJ}_${eJ}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const JJ = this.lostAtMs;
          return null === JJ ? null : (this.lostAtMs = null, {
            lostAtMs: JJ,
            delay: (0, Fc.o)(this.now() - JJ),
            asked: this.asked
          })
        }
      }(ie.reportRenderRecovery),
      tF = new class {
        constructor(JJ) {
          var ZJ, cJ, eJ, sJ;
          this.deps = JJ, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (ZJ = JJ.storage) && void 0 !== ZJ ? ZJ : hc.m, this.now = null !== (cJ = JJ.now) && void 0 !== cJ ? cJ : performance.now.bind(performance), this.wallNow = null !== (eJ = JJ.wallNow) && void 0 !== eJ ? eJ : Date.now, this.setTimer = null !== (sJ = JJ.setTimer) && void 0 !== sJ ? sJ : (JJ, ZJ) => {
            setTimeout(JJ, ZJ)
          }
        }
        watch(JJ, ZJ) {
          this.watched.has(JJ) || (this.watched.add(JJ), JJ.addEventListener("webglcontextlost", (() => {
            ZJ() && this.lost()
          })), JJ.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const JJ = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = JJ, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = JJ, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const JJ = this.now(),
            ZJ = ++this.generation;
          this.setTimer((() => {
            ZJ === this.generation && this.end("restored", JJ)
          }), 3e4)
        }
        reload(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (ZJ ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void JJ();
          this.heldReload = JJ, this.deps.hold(!0);
          const cJ = ++this.generation,
            eJ = () => this.lastLostAtMs + sc.e + 5e3,
            sJ = () => {
              this.setTimer(nJ, Math.max(0, Math.min(5e3, eJ() - this.now())))
            },
            nJ = () => {
              cJ === this.generation && (this.deps.probe() ? this.release("cleared_reload", JJ) : this.now() >= eJ() ? this.release("gave_up", JJ) : sJ())
            };
          sJ()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const ZJ = (0, ic.d)(this.storage);
          null !== ZJ && this.writeMarker(JJ ? {
            lostAt: ZJ.lostAt
          } : {
            ...ZJ,
            leftAt: this.wallNow()
          })
        }
        release(JJ, ZJ) {
          this.end(JJ), ZJ()
        }
        end(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const cJ = this.firstLostAtMs;
          if (this.clear(), null !== cJ) {
            const {
              code: eJ,
              message: sJ
            } = (0, ic.f)(JJ, ZJ - cJ);
            this.deps.Eh(eJ, sJ)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(ic.b)
        }
        writeMarker(JJ) {
          this.storage.setItem(ic.b, JJ)
        }
      }({
        Eh: ie.reportRenderRecovery,
        probe: () => Sc("rust_webgl1" === (0, Cn.y)()),
        hold: JJ => {
          hF.hold(JJ)
        }
      });
    let gF = !1,
      pF = !0,
      qF = null,
      jF = !1,
      IF = !1;

    function wF() {
      if (null === mx) return null;
      const {
        canvas: JJ,
        backend: ZJ
      } = mx;
      return {
        canvas: JJ,
        renderer: jc.b[ZJ]
      }
    }

    function LF() {
      return nP ??= Promise.all([cJ.e(177), cJ.e(91), cJ.e(225), cJ.e(158), cJ.e(246), cJ.e(245), cJ.e(244), cJ.e(223), cJ.e(50), cJ.e(161), cJ.e(243), cJ.e(72)]).then((() => cJ(45433))).then((JJ => (sP = JJ, Object.assign(globalThis, {
        bloxdPreviewPage: JJ.pagePreviews()
      }), JJ)), (JJ => {
        throw nP = null, JJ
      })), nP
    }

    function AF() {
      return eP ??= cJ.e(70).then((() => cJ(55263))).catch((JJ => {
        throw eP = null, new DJ.b(JJ)
      })), eP
    }
    class bF {
      constructor() {
        this.host = null
      }
      open(JJ) {
        return null !== this.host ? JJ(this.host) : LF().then((ZJ => (this.host ??= new ZJ.WasmPreviewHost(ZJ.pagePreviews()), JJ(this.host))))
      }
      openMob(JJ) {
        return this.open((ZJ => ZJ.openMob(JJ)))
      }
      openPet(JJ) {
        return this.open((ZJ => ZJ.openPet(JJ)))
      }
      openMobLineup(JJ) {
        return this.open((ZJ => ZJ.openMobLineup(JJ)))
      }
      openCharacter(JJ, ZJ) {
        return this.open((cJ => cJ.openCharacter(JJ, ZJ)))
      }
    }

    function EF() {
      cP || (cP = !0, Pn.h.setHost(new bF), (0, Ce.k)(), en.d.setFollower(Oi), Object.assign(globalThis, {
        bloxdPreviews: Pn.h
      }))
    }

    function HF() {
      LF().then((JJ => {
        JJ.pagePreviews().prefetch()
      }), (() => {}))
    }

    function aF() {
      let JJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (ZP) return;
      ZP = !0, gF = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), pF = !gF, console.info(`${QW} starting`), JP || (JP = !0, (0, CJ.S)(new gc(UF, ni, wF)), (0, SJ.l)(new pc), (0, CJ.Q)(new qc((() => performance.now() - rP))), (0, CJ.L)()), gF && xJ.j.subscribe("appManagerUpdated|gameState", XF), EF(), (0, ie.setCrashScreen)(Lh), (0, Bs.l)(), (0, Zc.e)();
      let ZJ = null;
      try {
        ZJ = HW("cu3k46w69zh", (() => {
          var JJ, ZJ;
          return null !== (JJ = null === (ZJ = jP) || void 0 === ZJ ? void 0 : ZJ.ws) && void 0 !== JJ ? JJ : null
        }), JJ, "jckntermls")
      } catch (sJ) {
        console.error(`${QW} probes`, sJ)
      }
      const eJ = function() {
        const JJ = (0, Ls.p)(),
          ZJ = (0, Ls.j)();
        let cJ = !1;
        return eJ => {
          JJ && !cJ && (cJ = !0, (0, ie.reportStaleBuildReload)(JJ, ZJ, eJ))
        }
      }();
      li(), gF || function() {
        const JJ = function(JJ) {
          var ZJ;
          const cJ = new URLSearchParams(JJ),
            eJ = cJ.get("game");
          return eJ ? {
            game: eJ,
            lobby: null !== (ZJ = cJ.get("lobby")) && void 0 !== ZJ ? ZJ : null
          } : null
        }(window.location.search);
        if (JJ) return (0, VZ.k)(JJ.game) && li().request(), void QF(JJ.game, JJ.lobby);
        const ZJ = new URLSearchParams(window.location.search).get("ws");
        if (!ZJ) return;
        tP.then((JJ => {
          JJ && async function(JJ, ZJ) {
            try {
              await (0, DJ.i)(JJ), Cx = ii(new WebSocket(ZJ)), null !== Cx && sn.b.setGame(null), vF()
            } catch (sJ) {
              console.error(`${QW} ?ws=${ZJ} did not attach`, sJ)
            }
          }(JJ, ZJ)
        }))
      }(), async function(JJ) {
        var ZJ, eJ, nJ, WJ, PJ, FJ;
        if ("undefined" === typeof WebAssembly) return ai("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const iJ = (0, Cn.N)();
        let SJ = await (0, Cn.F)();
        if (zi(SJ) && function() {
            const JJ = Date.now();
            return !(0, yZ.p)((0, yZ.q)(), Vi, JJ, yZ.e) && (0, yZ.l)(Vi, JJ, yZ.e)
          }()) {
          const JJ = Gi(SJ, iJ),
            ZJ = await async function(JJ) {
              let {
                decline: ZJ,
                detail: cJ,
                details: eJ
              } = JJ;
              console.warn(`${QW} ${cJ}: waiting for a WebGL context`);
              const sJ = performance.now(),
                nJ = await qn({
                  sleep: (JJ, ZJ) => (0, TZ.c)(JJ, ZJ).catch((() => {})),
                  repick: async () => {
                    const JJ = await (0, Cn.Q)();
                    return zi(JJ) ? null : {
                      GR: JJ
                    }
                  },
                  showScreen: JJ => {
                    const cJ = (0, bZ.l)("blockedAfterLoss" === ZJ ? "graphicsLost" : "noContext");
                    return vZ({
                      ...cJ,
                      cancel: gF ? cJ.cancel : null
                    }, JJ)
                  }
                }),
                WJ = String(Math.round(performance.now() - sJ));
              if (null === nJ.picked) {
                const JJ = nJ.gaveUp ? "waited" : "left";
                return (0, ie.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: nJ.tries,
                  detail: `${cJ}; ${JJ}`,
                  details: {
                    ...eJ,
                    waitedMs: WJ
                  }
                }), nJ.gaveUp ? {
                  gaveUp: !0
                } : ((0, hZ.h)("/"), null)
              }
              const {
                GR: PJ
              } = nJ.picked;
              if (!(0, lc.q)(PJ)) {
                var xJ;
                const JJ = null !== (xJ = null === PJ || void 0 === PJ ? void 0 : PJ.backend) && void 0 !== xJ ? xJ : "none";
                (0, ie.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: nJ.tries,
                  detail: cJ,
                  details: {
                    ...eJ,
                    backend: JJ,
                    waitedMs: WJ
                  }
                }), null !== PJ && (0, Cn.K)(PJ.backend)
              }
              return nJ.picked
            }(JJ);
          if (null === ZJ) return null;
          if ("gaveUp" in ZJ) return (0, ie.setCrashBackend)("unsupported"), ai("browser", JJ.decline, JJ.detail, {
            ...JJ.details,
            afterWait: "true"
          }), null;
          SJ = ZJ.GR
        }
        const RJ = await async function(JJ, ZJ) {
          const cJ = (0, lc.q)(JJ) ? Gi(JJ, ZJ) : null;
          if (null === cJ || void 0 === cJ || !cJ.retries) return JJ;
          console.warn(`${QW} ${cJ.detail}: picking again in ${vi} ms`), await new Promise((JJ => {
            setTimeout(JJ, vi)
          }));
          const eJ = await (0, Cn.Q)();
          if (!(0, lc.q)(eJ)) {
            var sJ;
            (0, ie.reportNoBackendRetry)("reprobed", cJ.decline, cJ.detail, {
              ...cJ.details,
              backend: null !== (sJ = null === eJ || void 0 === eJ ? void 0 : eJ.backend) && void 0 !== sJ ? sJ : "none"
            }), null !== eJ && (0, Cn.K)(eJ.backend)
          }
          return eJ
        }(SJ, iJ);
        if ((0, ie.setCrashBackend)((0, lc.q)(RJ) ? "unsupported" : null !== (ZJ = null === RJ || void 0 === RJ ? void 0 : RJ.backend) && void 0 !== ZJ ? ZJ : "none"), (0, lc.q)(RJ)) return function(JJ) {
          let {
            decline: ZJ,
            detail: cJ,
            details: eJ,
            retries: sJ
          } = JJ;
          if (sJ && (0, NZ.n)()) return (0, ie.reportNoBackendRetry)("reload", ZJ, cJ, eJ), void ki(`${cJ}, again after ${vi} ms`);
          ai("browser", ZJ, cJ, sJ ? {
            ...eJ,
            afterReload: String(NZ.z)
          } : eJ)
        }(Gi(RJ, iJ)), null;
        if ((0, Mn.r)("render")) try {
          const {
            startRenderDebug: JJ
          } = await Promise.all([cJ.e(91), cJ.e(57)]).then((() => cJ(5548)));
          JJ(RJ)
        } catch (wZ) {
          console.warn("The render debug topic didn't load", wZ)
        }
        if ((0, Mn.r)("renderlite")) try {
          const {
            startRenderLite: JJ
          } = await Promise.all([cJ.e(307), cJ.e(58)]).then((() => cJ(55274)));
          Xx = JJ(RJ)
        } catch (wZ) {
          console.warn("The renderlite debug topic didn't load", wZ)
        }
        if ((0, Mn.r)("renderprobe")) try {
          const {
            startRenderProbe: JJ
          } = await cJ.e(59).then((() => cJ(55283)));
          JJ(RJ)
        } catch (wZ) {
          console.warn("The renderprobe debug topic didn't load", wZ)
        }
        if ("webgl" === (null === RJ || void 0 === RJ ? void 0 : RJ.backend) && gF && "address" !== NZ.u.reason) {
          const JJ = qs(RJ);
          null !== JJ && (0, DZ.j)(JJ)
        }
        const CJ = null !== (eJ = null === RJ || void 0 === RJ ? void 0 : RJ.backend) && void 0 !== eJ ? eJ : null;
        ux.adapter = null !== (nJ = null === RJ || void 0 === RJ ? void 0 : RJ.adapter) && void 0 !== nJ ? nJ : null, ux.boundAtMs = null, ux.indirectHangs = null, ux.restoresSkipped = null;
        const tJ = !(0, lc.fb)();
        null === RJ || (0, lc.D)(RJ.reason) || console.info(`${QW} drawing with ${RJ.backend}: ${RJ.reason}`);
        const gJ = (0, Cn.x)();
        vJ("previews"), gP(!0), (0, DJ.u)((JJ => {
          try {
            null !== CJ && (yx = JJ.startSkyFeed, Yi(), function(JJ) {
              var ZJ, cJ;
              Kx = JJ.rasterText, gx = JJ.setTextLocalPlayer, JJ.setTextLocalPlayer(null !== (ZJ = null === (cJ = tx) || void 0 === cJ ? void 0 : cJ.info.playerDbId) && void 0 !== ZJ ? ZJ : null), lx = JJ.drainTextRerasters, Nx = JJ.loadTextIcons, JJ.warmText((() => ox)), JJ.textChanged(), ox && setTimeout(Nx, 0)
            }(JJ), Dx = JJ.startShellAnalytics, mi())
          } finally {
            IF || (Ux = JJ.followMenuPrefs({
              setSoundPrefs: Pi,
              setEnvPrefs: xi,
              setUiPrefs: Wi,
              setLookPrefs: Fi
            }))
          }
        })), (0, DJ.m)(iP).catch((JJ => {
          console.warn(`${QW} the game code did not load: a join asks again`, JJ)
        }));
        const pJ = (0, Cn.i)(RJ);
        let qJ, jJ;
        pJ.catch((() => {})), "loading" === (0, dZ.z)() && (QJ(), vJ("load"));
        try {
          qJ = function(JJ) {
            const ZJ = null !== JJ && void 0 !== JJ ? JJ : document.createElement("canvas");
            ZJ.id = "wasm-game-canvas", CF.watch(ZJ, jh), tF.watch(ZJ, jh),
              function(JJ) {
                if (Hh.has(JJ)) return;
                Hh.add(JJ), JJ.addEventListener("webglcontextlost", (() => {
                  var JJ;
                  const ZJ = null !== Fx && Ch(),
                    cJ = null === (JJ = window.bloxdRenderDebug) || void 0 === JJ ? void 0 : JJ.vaos;
                  setTimeout((() => {
                    var JJ, eJ, sJ, nJ, WJ;
                    null === (JJ = Xx) || void 0 === JJ || JJ.glContextLost(ZJ, cJ, null !== (eJ = null !== (sJ = !1 === (null === (nJ = WP) || void 0 === nJ ? void 0 : nJ.isStopped) ? WP.addDistanceInUse() : null) && void 0 !== sJ ? sJ : null === (WJ = Eh()) || void 0 === WJ ? void 0 : WJ.horizontal) && void 0 !== eJ ? eJ : null)
                  }), 0)
                }))
              }(ZJ), (0, bn.l)();
            const cJ = (0, tc.f)(),
              eJ = (0, tc.i)(cJ);
            ZJ.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, An.f)(ZJ, eJ), (0, tc.b)(ZJ, cJ), ZJ.width = eJ.bufferWidth, ZJ.height = eJ.bufferHeight;
            const sJ = document.createElement("div");
            return sJ.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", sJ.append(ZJ), TF(sJ, pF), qF = sJ, document.body.append(sJ), ZJ
          }(null === CJ ? null : await (await LF()).pagePreviews().beginSession())
        } catch (sJ) {
          return VJ("fetch"), await Oh({
            site: MW,
            error: sJ
          }, (() => {
            (0, ie.showUnsupported)((0, bZ.v)("fetch"), Bn.h.fetch, `the previews did not load: ${String(sJ)}`)
          })), null
        }
        QJ(), vJ("loading" === (0, dZ.z)() ? "load" : "build");
        try {
          jJ = await pJ
        } catch (sJ) {
          return VJ("fetch"), await Oh({
            site: MW,
            error: sJ
          }, (() => {
            (0, ie.showUnsupported)((0, bZ.v)("fetch"), Bn.h.fetch, `the ${null!==CJ&&void 0!==CJ?CJ:"client"} build did not load: ${String(sJ)}`)
          })), null
        }
        const IJ = (0, Cn.e)(),
          LJ = !IJ && !0 !== hc.m.getItem(VW),
          AJ = !IJ && "loading" === (0, dZ.z)();
        vJ("load"), await (0, tn.d)(jJ, {
          reloadFailedDownload: LJ
        }), AJ && !(0, dZ.P)() && await (0, tn.d)(jJ, {
          reloadFailedDownload: LJ
        });
        let bJ = !1,
          EJ = !1;
        const HJ = (0, dZ.o)();
        if (!(0, dZ.P)() && ("compile" === HJ || "instantiate" === HJ) && (0, dZ.L)()) {
          const JJ = (0, dZ.g)();
          console.warn(`${QW} the wasm client did not ${HJ} here (${JJ}): loading it again`);
          const ZJ = await async function(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gn,
              cJ = !1,
              eJ = 0;
            for (const sJ of ZJ) {
              if (!JJ.retryable()) break;
              if (JJ.outOfMemory() && (cJ = !0, "spent" === JJ.stepDownMemory())) return {
                recovered: !1,
                tries: eJ,
                outOfMemory: cJ,
                spent: !0
              };
              if (await JJ.sleep(sJ), eJ++, await JJ.retry()) return {
                recovered: !0,
                tries: eJ,
                outOfMemory: cJ,
                spent: !1
              }
            }
            return cJ ||= JJ.outOfMemory(), {
              recovered: !1,
              tries: eJ,
              outOfMemory: cJ,
              spent: !1
            }
          }({
            sleep: JJ => (0, TZ.c)(JJ),
            outOfMemory: () => (0, zc.b)((0, dZ.k)()),
            retryable: dZ.L,
            stepDownMemory: () => "instantiate" !== (0, dZ.o)() || !di() || (0, We.r)() ? "none" : "halve" === (0, We.o)() ? "halved" : "spent",
            retry: tn.f
          });
          bJ = ZJ.outOfMemory, EJ = ZJ.spent;
          const {
            tries: cJ,
            recovered: eJ
          } = ZJ, sJ = eJ ? JJ : (0, dZ.g)();
          (0, ie.reportLoadRecovery)({
            step: "load",
            stage: HJ,
            oom: bJ,
            outcome: eJ ? "recovered" : "gaveUp",
            tries: cJ,
            detail: sJ
          })
        }
        wJ ??= performance.now();
        const aJ = hP;
        if (!(0, dZ.P)()) {
          (0, dZ.M)() && "compile" !== HJ && "instantiate" !== HJ && hc.m.setItem(VW, !0);
          const JJ = (0, dZ.o)();
          if (VJ("instantiate" === JJ || null === JJ ? `instantiate_${zJ((0,dZ.k)())}` : JJ), "call" === JJ) wh({
            site: yc.A,
            error: (0, dZ.k)(),
            header: null
          }, aJ);
          else {
            const ZJ = null !== JJ && void 0 !== JJ ? JJ : "instantiate",
              cJ = () => {
                (0, ie.showUnsupported)((0, bZ.v)(ZJ), Bn.h[ZJ], (0, dZ.g)())
              },
              eJ = "compile" === HJ || "instantiate" === HJ ? HJ : JJ;
            if ("compile" === eJ || "instantiate" === eJ) {
              const JJ = bJ || (0, zc.b)((0, dZ.k)());
              if (gF && (JJ && di() ? !EJ && "spent" !== (0, We.o)(Date.now(), !0) : (0, NZ.n)())) {
                const ZJ = (0, dZ.g)();
                return (0, ie.reportLoadReload)((0, bZ.v)(eJ), Bn.h[eJ], ZJ), ki(`the wasm client ${JJ?"ran out of memory to":"did not"} ${eJ} here (${ZJ})`), null
              }(0, ie.showUnsupported)(JJ ? "memory" : (0, bZ.v)(eJ), Bn.h[eJ], (0, dZ.g)())
            } else if ("fetch" === ZJ) {
              const JJ = [jJ.url().href, KZ.f.url().href];
              await Oh({
                site: MW,
                error: (0, dZ.g)(),
                urls: JJ
              }, (() => {
                cJ()
              }))
            } else cJ()
          }
          return null
        }(0, YZ.P)(jJ.url()) && (0, ie.reportUnstreamedCoreLoad)();
        const GJ = (0, dZ.D)();
        let kJ, dJ = aJ;
        vJ("core");
        try {
          dJ = {
            ...aJ,
            wasm: GJ.SS()
          };
          const {
            xp: JJ
          } = jJ.bindings, ZJ = JJ.GeJ();
          if (ZJ !== Hc.u) return VJ("core_other"), wh({
            site: yc.d,
            error: `core ABI ${ZJ}, page ABI ${Hc.u}`,
            header: null
          }, dJ), null;
          const [cJ, eJ] = (0, Hc.we)();
          kJ = new JJ(cJ, eJ)
        } catch (sJ) {
          return VJ(`core_${zJ(sJ)}`), wh({
            site: yc.d,
            error: sJ,
            header: null
          }, dJ), null
        }
        VJ("ok"), hP = dJ, SP = jJ.bindings;
        const MJ = new yc.k(kJ, dZ.t, {
          onCrash: JJ => {
            var ZJ;
            null === (ZJ = Xx) || void 0 === ZJ || ZJ.crashed(JJ),
              function(JJ, ZJ, cJ, eJ) {
                if ("webgpu" !== ZJ || (0, Cn.d)()) return !1;
                const sJ = function(JJ) {
                  if (JJ.site === yc.g && (0, lc.t)(JJ.error)) return "frames_refused";
                  return JJ.site === GW && (0, lc.w)(JJ.error) ? "start_failed" : null
                }(JJ);
                if (null === sJ) return !1;
                if (null !== (0, lc.bb)(sJ, eJ, (0, Nc.e)(JJ.error))) return (0, ie.countRenderLost)(sJ, JJ.error, ux), !1;
                return sc.I.reloaded(null, !1), (0, ie.reportRenderReload)("webgpu", "start_failed" === sJ ? 0 : 1, cJ, {
                  cause: sJ,
                  error: JJ.error,
                  context: ux,
                  session: ah(null)
                }), Zh(), !0
              }(JJ, CJ, dJ, tJ) || wh(JJ, dJ)
          },
          onNetEvent: Ti,
          onReconnectGrace: bi,
          onJoinPreloadEnded: Ai,
          onCoreErrors: (JJ, ZJ) => {
            var cJ, eJ;
            JJ.some((JJ => {
              let {
                code: ZJ
              } = JJ;
              return ZJ === Hc.G.RenderDeviceLost
            })) && ((0, Cn.u)(), (0, nc.g)(), hF.deviceLost(), "webgpu" === CJ && ((0, Nc.h)(Ox), sc.I.lost())), null === (cJ = Xx) || void 0 === cJ || cJ.coreErrors(JJ);
            const sJ = () => {
              (0, ie.reportCoreErrors)(JJ, ZJ, dJ, ((JJ, ZJ) => {
                var cJ;
                return JJ === Hc.G.EnvUnknownSky ? (0, ie.unknownSkyWords)(BZ.b.get("skyBox")) : JJ === Hc.G.RenderDeviceLost ? (0, ie.deviceLossWords)(ZJ, ux.boundAtMs) : null === (cJ = Ox) || void 0 === cJ ? void 0 : cJ.keJ(JJ, ZJ)
              }))
            };
            JJ.some((JJ => {
              let {
                code: ZJ
              } = JJ;
              return ZJ === Hc.G.EnvUnknownSky
            })) ? queueMicrotask(sJ) : sJ(), null === (eJ = KP) || void 0 === eJ || eJ.coreErrors(JJ)
          },
          onRenderReload: (JJ, ZJ, cJ) => {
            ! function(JJ, ZJ, cJ, eJ, sJ, nJ) {
              var WJ;
              if ((0, Cn.d)()) return;
              const PJ = ZJ === Hc.ad.WEBGPU,
                xJ = eJ === Hc.ad.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                FJ = eJ === Hc.ad.RESTORE_LOST,
                iJ = PJ && (0, sc.s)(ux.adapter, cJ, "lost" === xJ, FJ),
                SJ = (0, Nc.n)(Ox);
              null === (WJ = Xx) || void 0 === WJ || WJ.reload(PJ, cJ, xJ, null === SJ || void 0 === SJ ? void 0 : SJ.message);
              const RJ = PJ ? (0, lc.bb)(xJ, sJ, SJ) : null;
              if (null !== RJ) {
                (0, ie.countRenderLost)(xJ, SJ, ux);
                const ZJ = void 0 === SJ ? "" : ` (${SJ.message})`;
                return void JJ.crash(ie.RENDER_RELOAD_SITE, new Error(`${(0,ie.renderReloadMessage)("webgpu",xJ,cJ)} and ${RJ}${ZJ}`))
              }
              const CJ = PJ ? "webgpu" : "webgl1" === nJ ? "webgl1" : "webgl";
              "lost" === xJ && (0, Cn.u)();
              if (!PJ) {
                if (CF.gaveUp(), !(0, NZ.n)()) {
                  (0, ie.countRenderLost)(xJ, SJ, ux);
                  const ZJ = void 0 === SJ ? "" : ` (${SJ.message})`;
                  return void JJ.crash(ie.RENDER_RELOAD_SITE, new ie.GraphicsLostError(`${(0,ie.renderReloadMessage)(CJ,xJ,cJ)} and ${NZ.e}${ZJ}`))
                }
                console.warn(`${QW} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, ie.reportRenderReload)(CJ, cJ, hP, {
                from: "game",
                cause: xJ,
                restoreLost: FJ,
                adapterRemembered: iJ,
                error: SJ,
                context: ux,
                session: ah(JJ.sunShadowsHeld())
              }), (0, Cn.n)();
              const tJ = (0, hJ.h)();
              let gJ = !1;
              const pJ = () => {
                gJ || (gJ = !0, PJ && "lost" !== xJ ? Zh() : tF.reload(Zh, PJ))
              };
              let qJ = null;
              const jJ = (0, hJ.q)((() => {
                null !== qJ && clearTimeout(qJ), tJ ? setTimeout(pJ, Jh) : pJ()
              }));
              !gJ && tJ && (qJ = setTimeout((() => {
                jJ(), pJ()
              }), oi))
            }(MJ, JJ, ZJ, cJ, tJ, CJ)
          },
          onEnvEvent: JJ => {
            var ZJ;
            JJ.kind === Hc.Z.SkyImages ? null === (ZJ = dP) || void 0 === ZJ || ZJ.onEvent(JJ.payload) : JJ.kind === Hc.Z.EnvLighting && (MP = 1 === JJ.payload[0])
          },
          onImages: JJ => {
            var ZJ;
            null === (ZJ = YP) || void 0 === ZJ || ZJ.onEvent(JJ)
          },
          onModelRequest: JJ => {
            var ZJ;
            null === (ZJ = VP) || void 0 === ZJ || ZJ.request(JJ)
          },
          onModelTaken: (JJ, ZJ) => {
            var cJ;
            null === (cJ = VP) || void 0 === cJ || cJ.taken(JJ, ZJ)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(JJ, ZJ) {
                const cJ = FP;
                if (null === cJ || JJ.isStopped) return;
                cJ.restore((JJ => {
                  (0, ie.reportTerrainTextureFailure)(JJ, ZJ)
                })).then((ZJ => {
                  !1 !== ZJ || JJ.isStopped ? !0 === ZJ && console.info(`${QW} terrain textures handed over again after the renderer lost them`) : console.warn(`${QW} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(MJ, dJ)
            }))
          },
          onKeepAlive: JJ => {
            const ZJ = null === Fx ? void 0 : ix.get(Fx);
            void 0 !== ZJ && ks(ZJ, JJ)
          },
          onSends: () => {
            ! function(JJ) {
              const ZJ = performance.now();
              if (JJ.forEachNetOut(ph), Rh(JJ), (0, yc.N)(JJ, {
                  worldgen: wP,
                  mesh: AP
                }), null !== fx) try {
                fx.sendsWent(JJ, ZJ, performance.now())
              } catch (sJ) {
                Ui(sJ)
              }
            }(MJ)
          }
        });
        if (WP = MJ, null === (WJ = Cc.b.wasmNetReady) || void 0 === WJ || WJ.call(Cc.b, (() => MJ.isStopped ? 0 : MJ.netKeptFrames)), null !== JJ) {
          MJ.setAntiCheatProbes(LW(dZ.t, JJ.checks)), JJ.watchHeld(bW.CoreFrame, (() => MJ.frame)), JJ.watchHeld(bW.GlueFrame, (() => kJ.frame));
          const ZJ = function(JJ, ZJ) {
            const cJ = new AW(ZJ);
            let eJ = !1;
            cJ.rh(JJ.rh());
            const sJ = (0, Vs.eb)((() => {
              cJ.rh(JJ.rh())
            }), EW);
            let nJ = 6 * (0, Vs.Y)() | 0;
            const WJ = () => {
              ++nJ < 6 || (nJ = 0, JJ.checks.stackCheck() && (eJ = !0))
            };
            (0, cW.i)(WJ);
            const PJ = () => {
              const ZJ = JJ.checkPadCall();
              0 !== ZJ && cJ.setFlags(ZJ)
            };
            return (0, ZW.f)(PJ), {
              onSend: WJ,
              beforeFrame: () => {
                eJ && cJ.originStackHit() && (eJ = !1)
              },
              onEvent: ZJ => {
                const eJ = JJ.checkEvent(ZJ);
                cJ.value(Hc.g.ProbeUsedProp, JJ.usedProp()), 0 !== eJ && cJ.setFlags(eJ)
              },
              stop: () => {
                (0, Vs.gb)(sJ), (0, cW.f)(WJ), (0, ZW.e)(PJ)
              }
            }
          }(JJ, ((JJ, ZJ, cJ) => {
            let eJ = !1;
            return Vh(MJ, (() => {
              eJ = MJ.rings.input.writeRecord(Hc.ub.AntiCheat, JJ, ZJ, cJ, 0)
            })), eJ
          }));
          MJ.isStopped ? ZJ.stop() : zP = ZJ
        }
        TW = (JJ, ZJ, cJ) => MJ.rings.cmd.writeCmd(JJ, ZJ, cJ), oW = JJ => MJ.rings.cmd.growForCmd(JJ), cx = !1, Yi(), (0, DJ.w)(MJ, {
          core: kJ,
          memory: dZ.t,
          staleOr: (JJ, ZJ, cJ, eJ) => Oh({
            site: JJ,
            error: ZJ
          }, cJ, eJ),
          reportReplayFault: (JJ, ZJ) => {
            (0, ie.reportReplayFault)(JJ, ZJ, hP)
          },
          reportCameraFault: JJ => {
            (0, ie.reportCameraDirectorFault)(JJ, hP)
          },
          audio: iP,
          options: BZ.b,
          onNetEvent: Ti,
          sessionInfo: JJ => {
            var ZJ;
            return (null === (ZJ = tx) || void 0 === ZJ ? void 0 : ZJ.conn) === JJ ? tx.info : null
          },
          onEventOverflow: mF,
          replayShaderPack: JJ => {
            var ZJ;
            null === (ZJ = KP) || void 0 === ZJ || ZJ.replay(JJ)
          },
          hasPackModel: JJ => {
            var ZJ, cJ;
            return null !== (null !== (ZJ = null === (cJ = ui()) || void 0 === cJ ? void 0 : cJ.modelUrl(JJ)) && void 0 !== ZJ ? ZJ : null)
          },
          beforeWrite: () => (!TP && MJ.rings.net.cursor > 0 && sh(MJ, !1, "all"), !MJ.isStopped),
          beforeOp: () => (!TP && MJ.netWrittenSinceFrame > 0 && sh(MJ, !1, "budget"), !MJ.isStopped)
        }), (0, yJ.F)({
          lockPointer: () => {
            if (!Ye(qJ)) return !1;
            try {
              Promise.resolve(qJ.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, AZ.e)()
          },
          leaveGame: () => {
            rF()
          },
          canvas: () => qJ
        }), QP = (0, yJ.y)((() => {
          var JJ;
          const ZJ = (0, DJ.f)();
          null === (JJ = (0, DJ.t)()) || void 0 === JJ || JJ.followCursorAim(!0 === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.isSessionLive) ? ZJ : null)
        })), Wx && MJ.setUiPrefs(Wx);
        Px && MJ.setEnvPrefs(Px);
        xx && MJ.setLookPrefs(xx);
        const YJ = wn ? Ln(wn.preventMovement) : null;
        YJ && si(YJ);
        const uJ = (0, We.l)(),
          OJ = (0, We.e)(MJ, uJ);
        aP = uJ.basis, (0, we.l)((0, te.e)(null === OJ ? null : (0, ne.t)(OJ), (0, te.i)())), HP = OJ;
        const KJ = (0, uZ.c)();
        let lJ = 1 / 0,
          NJ = !0,
          BJ = uJ.shedFootprintBytes;
        const rJ = new Ds.e(KJ, (() => kJ.Ap()), (JJ => {
          MJ.crash(yc.r, JJ)
        }));
        bP = rJ, EP = rJ, null !== OJ && rJ.setCeiling(Math.min((0, Ds.s)(OJ), lJ, (0, We.n)()));
        if (NJ) {
          rJ.setShed((JJ => {
            const ZJ = MJ.shedMemory("joinReserve" !== JJ && "gcPressure" !== JJ);
            return null !== ZJ && (null === HP || ZJ < HP) && (HP = ZJ, (0, we.l)((0, te.e)((0, ne.t)(ZJ), (0, te.i)()))), ZJ
          }), ((JJ, ZJ, cJ) => {
            1 === ZJ ? (0, ie.reportMemoryShed)(JJ, cJ, hP) : console.warn(`${QW} wasm memory: shed again (${JJ}): shed ${ZJ}`, cJ.wasmMemoryShed)
          }), (() => MJ.addDistanceInUse()));
          const JJ = (0, lc.P)(GJ);
          rJ.setFootprint(new dn(BJ, {
            storedChunks: () => kJ.deJ(),
            gpuBytes: () => {
              var ZJ;
              return null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.MeJ()) && void 0 !== ZJ ? ZJ : 0
            },
            jsHeapBytes: kn
          })), (0, Ie.j)("wasm", rJ, (() => {
            iP.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          bP === rJ && (rJ.refreshStats(), Qh(rJ))
        })), document.addEventListener("visibilitychange", Fh), window.addEventListener("pagehide", ih), window.addEventListener("pagehide", ch), window.addEventListener("pagehide", eh), !1;
        const [mJ, fJ] = (0, Re.c)();
        Tx = (0, te.l)((JJ => {
          const ZJ = (0, te.q)(JJ, (0, te.i)());
          return MJ.setChunkAddDistance(ZJ.horizontal, ZJ.vertical)
        }), {
          horizontal: mJ,
          vertical: fJ
        }), MJ.setAmbientOcclusion(!0 !== hc.k.getItem("disableAmbientOcclusion")), MJ.setPoseLod(!0 !== hc.k.getItem(kZ.Q)), MJ.setDebugLog(Hc.L.Look, !0), MJ.setDebugLog(Hc.L.CameraSet, !0), (0, un.startLookDebug)("wasm", {
          look: () => MJ.takeDebugLog(Hc.L.Look),
          cameraSets: () => MJ.takeDebugLog(Hc.L.CameraSet)
        }), (0, Mn.r)("remesh") && (MJ.setDebugLog(Hc.L.Remesh, !0), XJ = () => MJ.takeDebugLog(Hc.L.Remesh), Dn = new yn((0, On.o)(), XJ));
        var XJ;
        const UJ = function(JJ, ZJ, cJ, eJ) {
          const sJ = new es,
            nJ = JJ => hc.k.getItem(JJ);
          sJ.sync(nJ, ZJ), (0, Pc.V)();
          const WJ = (0, xJ.k)("customBindingsChanged", (() => {
            sJ.sync(nJ, ZJ)
          }));
          (0, Ee.q)(ZJ);
          const PJ = new Set,
            FJ = (0, yJ.y)((() => {
              var JJ;
              PJ.size > 0 && Ps() && !0 === (null === (JJ = (0, DJ.f)()) || void 0 === JJ ? void 0 : JJ.localPlayerAlive()) && xJ.j.ph("usedKeyboard")
            })),
            iJ = re.c.heldSizer((() => (0, tc.n)(JJ))),
            hJ = De(JJ, ZJ, {
              prevents: JJ => sJ.prevents(JJ),
              keyPressed: JJ => {
                sJ.moves(JJ) && (PJ.add(JJ), Ps() && xJ.j.ph("usedKeyboard"))
              },
              keyReleased: JJ => {
                PJ.delete(JJ)
              },
              keysReleased: () => {
                PJ.clear()
              },
              resized: () => {
                ns.g.measure(JJ.getBoundingClientRect()), (0, me.l)()
              },
              sizeCanvas: iJ,
              watchRenderScale: ZJ => {
                const cJ = (0, tc.p)(JJ, ZJ),
                  eJ = re.c.onRelease(ZJ),
                  sJ = Be.e.onRelease(ZJ);
                return () => {
                  cJ(), eJ(), sJ()
                }
              },
              coverHeld: () => Be.e.isHeld(),
              touchStarting: () => {
                ns.g.measure(JJ.getBoundingClientRect())
              },
              viewShown: cJ,
              touchUiShown: () => SZ.d.get("isTouchScreen"),
              ctrlCombosAreGames: Ps,
              inspect: (JJ, ZJ, cJ) => {
                sJ.checks(ZJ, cJ) && eJ(JJ)
              },
              canLock: () => Ye(JJ)
            }),
            SJ = (0, Uc.c)(ZJ);
          return () => {
            WJ(), FJ(), (0, Ee.q)(null), SJ(), hJ()
          }
        }(qJ, ((JJ, ZJ, cJ, eJ, sJ) => {
          Vh(MJ, (() => {
            MJ.rings.input.writeRecord(JJ, ZJ, cJ, eJ, sJ)
          })), !oP && (0, Ss.i)(JJ, sJ) && (0, Ss.e)((() => {
            WP !== MJ || IF || MJ.isStopped || !th() || sh(MJ, !1, "budget", !1)
          }))
        }), (() => pF), (JJ => {
          var ZJ;
          null === (ZJ = zP) || void 0 === ZJ || ZJ.onEvent(JJ)
        }));
        if (MJ.isStopped) return UJ(), null;
        IP = UJ;
        const TJ = () => !MJ.isStopped && !jF;
        if (MJ.isStopped) return null;
        (0, dZ.U)((() => {
          "call" === (0, dZ.o)() && MJ.crash(yc.A, (0, dZ.k)())
        }));
        const oJ = (0, yc.Q)(MJ.rings.worker, (() => {
          sh(MJ, !1, document.hidden ? "all" : "budget")
        }));
        wP = function(JJ, ZJ, cJ) {
          return Gh().then((JJ => {
            let {
              prefetchWorldgenWorker: ZJ
            } = JJ;
            ZJ()
          }), (() => {})), new Un({
            module: (0, dZ.w)(),
            decodeSettings: JJ => {
              const ZJ = (0, DJ.t)();
              if (null === ZJ) throw new Error("no game code to decode the world-gen seed with");
              return ZJ.decodeMapSettings(JJ)
            },
            loadWorker: kh,
            onMapWithoutWorldgen: () => {
              dh((JJ => {
                let {
                  stopWorldgenWorkerPrefetch: ZJ
                } = JJ;
                ZJ()
              }))
            },
            onLoadFailed: JJ => {
              (0, ie.reportWorldgenLoadFailure)(JJ, hP)
            },
            onWorkerLost: (JJ, ZJ) => {
              !async function(JJ, ZJ, cJ) {
                const eJ = JJ === mn || JJ.startsWith(fn);
                if (!eJ || ZJ) return void cJ.Eh(eJ);
                const sJ = () => {
                  cJ.Eh(!0)
                };
                let nJ;
                try {
                  nJ = await cJ.scriptUrl()
                } catch {
                  return void sJ()
                }
                await cJ.staleOr({
                  site: yc.I,
                  error: new Error(`a world-gen worker's load failed (${JJ}): ${nJ}`),
                  urls: [nJ]
                }, sJ)
              }(JJ, ZJ, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: JJ
                  } = await Gh();
                  return JJ()
                },
                staleOr: (JJ, ZJ) => Oh(JJ, ZJ, {
                  stillWanted: cJ
                }),
                Eh: ZJ => {
                  (0, ie.reportWorldgenWorkerLost)(JJ, ZJ, hP, {
                    build: (0, Ls.j)(),
                    ageMs: (0, ge.C)()
                  })
                }
              })
            },
            onStartTimeout: JJ => {
              (0, ie.reportWorkerStartTimeout)(yc.I, JJ, hP)
            },
            onGaveUp: JJ => {
              (0, ie.reportWorldgenGaveUp)(JJ, hP)
            },
            onMemoryStats: JJ => {
              var ZJ;
              null === (ZJ = bP) || void 0 === ZJ || ZJ.noteWorldgen(JJ)
            },
            onMemoryGone: () => {
              var JJ;
              null === (JJ = bP) || void 0 === JJ || JJ.worldgenGone()
            },
            write: (cJ, eJ, sJ, nJ, WJ) => {
              Vh(JJ, (() => {
                JJ.rings.worker.writeWorkerRecord(cJ, eJ, sJ, 0, nJ, WJ) || JJ.crash(yc.I, `a world-gen record of kind ${eJ} did not fit the worker-in ring`)
              })), ZJ()
            }
          })
        }(MJ, oJ, TJ), AP = function(JJ, ZJ) {
          return new Ns({
            module: (0, dZ.w)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: JJ
              }, ZJ] = await Promise.all([cJ.e(49).then((() => cJ(55311))), Promise.resolve().then((() => cJ(80))).then((JJ => {
                let {
                  isMobile: ZJ
                } = JJ;
                return ZJ()
              }), (() => !1))]);
              return {
                create: JJ,
                count: (0, Jc.f)(ZJ),
                maxKeptLightStates: ZJ || (0, oZ.l)() ? 1 : void 0
              }
            },
            write: (cJ, eJ, sJ, nJ, WJ, PJ) => {
              (0, me.j)(), Vh(JJ, (() => {
                JJ.rings.worker.writeWorkerRecord(cJ, eJ, sJ, nJ, WJ, PJ) || JJ.crash(yc.s, `a meshing record of kind ${eJ} did not fit the worker-in ring`)
              })), ZJ()
            },
            onWorkerLost: JJ => {
              (0, ie.reportWorkerLost)(yc.s, JJ, hP)
            },
            onLightFault: (JJ, ZJ) => {
              (0, ie.reportLightFault)(JJ, ZJ, hP)
            },
            onStartTimeout: JJ => {
              (0, ie.reportWorkerStartTimeout)(yc.s, JJ, hP)
            },
            onMemoryStats: (JJ, ZJ) => {
              var cJ;
              null === (cJ = bP) || void 0 === cJ || cJ.noteMeshWorker(JJ, ZJ)
            },
            onMemoryGone: JJ => {
              var ZJ;
              null === (ZJ = bP) || void 0 === ZJ || ZJ.meshWorkerGone(JJ)
            },
            fail: (ZJ, cJ) => {
              const eJ = () => {
                JJ.crash(yc.s, void 0 === cJ ? ZJ : new Error(ZJ, {
                  cause: cJ
                }))
              };
              void 0 !== cJ ? Oh({
                site: yc.s,
                error: cJ
              }, eJ) : eJ()
            }
          })
        }(MJ, oJ), XF();
        const JZ = (0, nn.n)(XZ.clientSideServerUrls.staticUrl, {
            onTableFailed: JJ => {
              Oh({
                site: ie.MODEL_FEED_SITE,
                error: JJ
              }, (() => {}), {
                stillWanted: TJ
              })
            },
            packUrl: JJ => {
              var ZJ, cJ;
              return null !== (ZJ = null === (cJ = ui()) || void 0 === cJ ? void 0 : cJ.modelUrl(JJ)) && void 0 !== ZJ ? ZJ : null
            }
          }),
          ZZ = function(JJ, ZJ, cJ) {
            const eJ = cJ => {
              var eJ, sJ;
              return null !== (eJ = null === (sJ = ZJ()) || void 0 === sJ ? void 0 : sJ.drawnUrl(cJ)) && void 0 !== eJ ? eJ : JJ.url(cJ)
            };
            return (0, en.h)((0, rs.p)(eJ), cJ)
          }(JZ, (() => VP), ui),
          cZ = new rs.e(ZZ, (JJ => {
            console.warn(`${QW} image ${JJ.key.kind}:${JJ.key.index}:${JJ.key.word} failed`, JJ.error)
          }));
        YP = cZ, uP = new Jn(MJ, ZZ, ((JJ, ZJ) => {
          void 0 === ZJ ? console.warn(`${QW} ${JJ}`) : Ki(JJ, ZJ)
        }));
        const eZ = new cn.j(JZ, function(JJ, ZJ) {
          let eJ = !1,
            sJ = null,
            nJ = null;
          const WJ = {
              onUnavailable: (cJ, eJ) => {
                nJ ??= Oh({
                  site: ie.MODEL_POOL_SITE,
                  error: cJ,
                  urls: eJ
                }, (() => {
                  (0, ie.reportModelPoolFailure)(cJ, JJ)
                }), {
                  stillWanted: ZJ
                })
              },
              onWorkerLost: ZJ => {
                (0, ie.reportWorkerLost)(ie.MODEL_POOL_SITE, ZJ, JJ)
              },
              onModuleRetry: (ZJ, cJ) => {
                (0, ie.reportModelsModuleRetry)(ZJ, cJ, JJ)
              }
            },
            PJ = cJ.e(51).then((() => cJ(55316))).then((JJ => {
              let {
                pageModelPool: ZJ
              } = JJ;
              if (eJ) return null;
              const cJ = ZJ(WJ);
              return sJ = cJ.unlisten, GP = cJ.pool, XF(), cJ.pool
            }), (JJ => (eJ || WJ.onUnavailable(JJ, void 0), null)));
          return kP = () => {
            var JJ;
            eJ = !0, null === (JJ = sJ) || void 0 === JJ || JJ(), GP = null
          }, (JJ, ZJ) => PJ.then((cJ => {
            var eJ;
            return null !== (eJ = null === cJ || void 0 === cJ ? void 0 : cJ.build(JJ, ZJ)) && void 0 !== eJ ? eJ : (0, Wn.p)(JJ, "the model workers did not load")
          })).then((JJ => null !== nJ && (0, Wn.j)(JJ) ? nJ.then((() => JJ)) : JJ))
        }(dJ, TJ), (JJ => {
          JJ.startup ? (Ih(), Oh({
            site: ie.MODEL_FEED_SITE,
            error: JJ.error,
            urls: "" === JJ.url ? void 0 : [JJ.url]
          }, (() => {
            (0, ie.reportModelFailure)(JJ, dJ)
          }))) : (0, ie.reportModelFailure)(JJ, dJ)
        }), {
          onWritten: (JJ, ZJ) => {
            cZ.glbWritten(JJ, ZJ)
          },
          onTaken: (JJ, ZJ) => {
            cZ.glbTaken(JJ, ZJ)
          },
          onPackFileFailed: (JJ, ZJ) => {
            console.warn(`${QW} the texture pack's model file ${JJ} failed: the shipped one loads`, ZJ)
          }
        });
        VP = eZ;
        const sZ = new Us.e(MJ);
        FP = sZ, sZ.swap((JJ => {
          const ZJ = () => {
            (0, ie.reportTerrainTextureFailure)(JJ, dJ)
          };
          if (ox) return void ZJ();
          const cJ = () => !ox,
            eJ = null === JJ.url ? void 0 : [JJ.url];
          Oh({
            site: yc.G,
            error: JJ.error,
            urls: eJ
          }, ZJ, {
            stillWanted: cJ
          })
        })).then((JJ => {
          null !== JJ && (JJ || MJ.isStopped || console.warn(`${QW} the core refused the terrain textures: terrain draws untextured`), DP(MJ))
        }));
        const nZ = new bc(MJ, ((JJ, ZJ) => {
          console.warn(`${QW} ${JJ}`, ...void 0 === ZJ ? [] : [ZJ])
        }));
        nZ.feed(), null !== CJ && function(JJ, ZJ, eJ, sJ, nJ, WJ) {
          let PJ = null,
            FJ = null,
            iJ = !1;
          const hJ = {
            textures: null,
            stop: () => {
              var JJ, ZJ;
              iJ = !0, null === (JJ = FJ) || void 0 === JJ || JJ(), null === (ZJ = PJ) || void 0 === ZJ || ZJ(), sn.b.setSettled(null), null !== SP && zF.clear(SP)
            }
          };
          xP = hJ, FJ = li().follow((FJ => {
            null !== FJ && Promise.all([cJ.e(232), cJ.e(54)]).then((() => cJ(55288))).then((cJ => {
              let {
                PackTextures: SJ
              } = cJ;
              if (iJ || JJ.isStopped) return;
              const RJ = new SJ({
                feed: FJ,
                terrain: ZJ,
                backend: eJ,
                stopped: () => JJ.isStopped,
                landed: () => {
                  DP(JJ)
                },
                packSwapped: () => {
                  (0, en.e)(sJ), WJ.feed((() => async function(JJ) {
                    const ZJ = null === JJ ? null : await JJ.averageColours;
                    return null === ZJ ? Ec() : Ac(ZJ)
                  }(RJ.assets))), (0, Zn.l)(RJ.files()), nJ.refresh().then((JJ => {
                    null !== JJ && console.info(`${QW} texture pack models: ${JJ.resent} of ${JJ.delivered} files written again, ${JJ.refetched} refetched`)
                  }))
                },
                settled: (JJ, ZJ, cJ) => {
                  var eJ;
                  (sn.b.setSettled({
                    state: JJ,
                    files: ZJ
                  }), function(JJ, ZJ, cJ) {
                    const eJ = null === JJ.gameSource && (0, he.h)(JJ.pack);
                    if (null === ZJ) return;
                    const sJ = (0, Fe.j)(ZJ.error),
                      nJ = eJ ? "settings" : ZJ.source;
                    xJ.j.ph(Fe.e, {
                      failure: sJ,
                      source: nJ,
                      pack: Se(JJ)
                    }), (0, ie.reportTexturePackKeptOut)(nJ, sJ, ZJ.error, cJ)
                  }(JJ, cJ, hP), null === cJ) && function(JJ) {
                    const ZJ = SP;
                    null !== ZJ && zF.apply(ZJ, JJ).then((ZJ => {
                      ZJ && JJ && console.info(`${QW} the texture pack's animations are in (${Object.keys(JJ).length} files)`)
                    }))
                  }(null === (eJ = JJ.pack) || void 0 === eJ ? void 0 : eJ.animations)
                },
                settling: () => {
                  sn.b.setSettled(null)
                },
                warn: Ki,
                maxTextureSize: () => Promise.resolve((0, lc.jb)(document.createElement("canvas")))
              });
              hJ.textures = RJ, PJ = RJ.start()
            }), (JJ => {
              console.warn(`${QW} the texture pack's terrain didn't load: the built atlas stays`, JJ)
            }))
          }))
        }(MJ, sZ, CJ, cZ, eZ, nZ);
        const WZ = () => {
            MJ.setTextureLayers("")
          },
          PZ = JJ => {
            (fZ ??= cJ.e(66).then((() => cJ(55321))).then((JJ => {
              let {
                TEXTURE_NAMES: ZJ
              } = JJ;
              return ZJ
            }), (JJ => {
              throw fZ = null, JJ
            })), fZ).then((JJ => {
              MJ.setTextureLayers(JJ) || MJ.isStopped || (console.warn(`${QW} the core refused the texture names: textured Boxes draw textureNotFound`), WZ())
            }), (ZJ => {
              if (MJ.isStopped) return;
              const [cJ, ...eJ] = JJ;
              void 0 === cJ ? Oh({
                site: ie.TEXTURE_NAMES_SITE,
                error: ZJ
              }, (() => {
                console.warn(`${QW} the texture names didn't load, so textured Boxes draw textureNotFound`, ZJ), WZ()
              }), {
                stillWanted: TJ
              }) : setTimeout((() => {
                PZ(eJ)
              }), cJ)
            }))
          };
        if (PZ(XW), null !== CJ && !await async function(JJ, ZJ, cJ, eJ, nJ, WJ) {
            var PJ;
            const xJ = (0, lc.P)(cJ);
            if (null === xJ) return JJ.crash(GW, new Error(`this ${eJ} build has no openRenderer`)), !1;
            let FJ;
            Ox = xJ;
            try {
              var iJ, hJ, SJ, RJ;
              const sJ = null !== (iJ = null === (hJ = sP) || void 0 === hJ ? void 0 : hJ.pagePreviews()) && void 0 !== iJ ? iJ : null,
                PJ = null !== (SJ = null === (RJ = sP) || void 0 === RJ ? void 0 : RJ.previewModule(cJ)) && void 0 !== SJ ? SJ : null;
              if (null === sJ || null === PJ) {
                null === sJ || void 0 === sJ || sJ.endSession(!1), FJ = (0, tc.f)().sampleCount, await (0, lc.h)(ZJ, xJ, WJ, Mi, FJ, await nJ);
                const JJ = (0, lc.m)(cJ);
                null === JJ && console.warn(`${QW} this ${eJ} build has no image registry: sky and model images won't show`), (0, Xs.i)(JJ)
              } else {
                (0, Cn.d)() && await (0, hZ.l)();
                const cJ = (0, Cn.z)();
                if (null !== cJ) {
                  const ZJ = (0, Nc.n)(xJ),
                    eJ = `${cJ.why}${void 0===ZJ?"":` (${ZJ.message})`}`;
                  return JJ.crash(ie.RENDER_RELOAD_SITE, cJ.webgpu ? new Error(eJ) : new ie.GraphicsLostError(eJ)), !1
                }
                FJ = await sJ.bindSession(PJ, ZJ, (async JJ => (0, lc.x)(xJ, GW, WJ, JJ, Mi, await nJ)))
              }
            } catch (sJ) {
              return JJ.crash(GW, sJ), !1
            }(function(JJ, ZJ) {
              const cJ = JJ,
                {
                  requestCapture: eJ,
                  takeCapture: sJ
                } = cJ;
              if ("function" !== typeof eJ || "function" !== typeof sJ) return;
              const nJ = {
                request() {
                  eJ.call(cJ, ZJ)
                },
                take() {
                  var JJ;
                  return null !== (JJ = sJ.call(cJ)) && void 0 !== JJ ? JJ : null
                }
              };
              window[En] = nJ
            })(ZJ, FJ), rx = FJ, Yx = !0;
            const CJ = performance.now();
            return ux.boundAtMs = null !== (PJ = (0, Cn.C)()) && void 0 !== PJ ? PJ : CJ, ux.indirectHangs = (0, Cn.w)(), ux.restoresSkipped = (0, Cn.E)(), console.info(`${QW} ${eJ} renderer bound at ${Math.round(CJ)} ms`), !JJ.isStopped
          }(MJ, kJ, GJ, CJ, gJ, qJ)) return null;
        if (null !== CJ) {
          var xZ, FZ, RZ;
          (0, OZ.G)(CJ);
          const JJ = () => !MJ.isStopped && Ch();
          cJ.e(220).then((() => cJ(35347))).then((ZJ => {
            let {
              devTools: cJ
            } = ZJ;
            MJ.isStopped || cJ.setHost(function(JJ) {
              return {
                tools: Rn,
                async downloadScene(ZJ, cJ) {
                  let {
                    width: eJ,
                    height: sJ,
                    colouring: nJ
                  } = cJ;
                  "screenshot" === ZJ && null === nJ ? await (0, Fn.d)(JJ, eJ, sJ) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (ZJ, cJ, eJ) => (0, Fn.c)(JJ, ZJ, cJ, eJ),
                snapshotNextFrame: () => (0, Fn.e)(JJ)
              }
            }(function(JJ, ZJ) {
              return {
                canvas: JJ,
                maxTextureSize: hn,
                Oh: ZJ,
                resize: (JJ, ZJ, cJ) => {
                  (0, Ee.y)(Hc.ub.Resize, 0, JJ / cJ, ZJ / cJ, (0, Ee.k)(cJ))
                },
                restoreSize: () => {
                  const ZJ = (0, tc.n)(JJ);
                  null !== ZJ && (0, Ee.y)(Hc.ub.Resize, 0, ZJ.cssWidth, ZJ.cssHeight, (0, Ee.k)(ZJ.renderScale))
                },
                onFrameDrawn: JJ => (Sn.add(JJ), () => {
                  Sn.delete(JJ)
                })
              }
            }(qJ, JJ)))
          }), (JJ => {
            console.warn(`${QW} the developer tools didn't load: no captures this session`, JJ)
          }));
          const ZJ = "webgpu" === CJ && null !== (xZ = null === RJ || void 0 === RJ || null === (FZ = RJ.adapter) || void 0 === FZ ? void 0 : FZ.vendor) && void 0 !== xZ ? xZ : null;
          mx = {
            backend: CJ,
            canvas: qJ,
            fallbackReason: null !== (RZ = null === RJ || void 0 === RJ ? void 0 : RJ.reason) && void 0 !== RZ ? RZ : null,
            adapterVendor: ZJ
          }, mi();
          try {
            (0, me.t)(CJ, qJ, ZJ)
          } catch (sJ) {
            (0, me.x)(), console.error(`${QW} the quality steps didn't start`, sJ)
          }
        }
        const {
          storagePullBreaks: CZ,
          splitPassBreaks: tZ
        } = await gJ;
        tZ && console.warn(`${QW} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const gZ = (0, iZ.i)(RJ, (0, sc.o)(), (0, Wc.i)());
        if ((0, Mn.r)("webgpuloss")) {
          var pZ, qZ;
          const JJ = {
            backend: CJ,
            reason: null !== (pZ = null === RJ || void 0 === RJ ? void 0 : RJ.reason) && void 0 !== pZ ? pZ : null,
            source: null !== (qZ = null === RJ || void 0 === RJ ? void 0 : RJ.source) && void 0 !== qZ ? qZ : null,
            storagePullBreaks: CZ,
            noWebGpu: gZ.messageKey
          };
          (0, Yn.b)((ZJ => {
            ZJ.noteWasmPick(JJ)
          }))
        }
        const jZ = "webgpu" === CJ;
        if (KP = (0, iZ.m)(jZ ? MJ : null, jZ && null !== (PJ = null === (FJ = sP) || void 0 === FJ ? void 0 : FJ.pagePreviews().QC) && void 0 !== PJ ? PJ : null, gZ, Ki), IF) return null;
        if (rJ.reserveAtJoin((0, Ds.o)(null !== OJ && void 0 !== OJ ? OJ : ne.l)), MJ.isStopped) return null;
        const IZ = JJ => {
          if (fP = performance.now(), XP = !1, null !== fx) try {
            fx.animationFrame(JJ)
          } catch (sJ) {
            Ui(sJ)
          }
          if (function(JJ, ZJ) {
              return ZJ && !IF && !oP && th() && Ch() && JJ.framePaces(performance.now())
            }(MJ, pF)) {
            if (WF.animationFrame(fP, "paced", pF), MJ.writePendingInput(), (0, yJ.h)(JJ, nh), fi(!1, JJ), null !== fx) try {
              fx.framePaced()
            } catch (sJ) {
              Ui(sJ)
            }
            requestAnimationFrame(IZ)
          } else sh(MJ, pF, "budget") && (WF.animationFrame(fP, MJ.lastFrameKind, pF), (0, xc.h)(MJ.lastFrameKind) && Ch() && (0, yJ.h)(JJ, nh), fi(pF && iF, JJ), hF.frame(MJ.lastFrameKind, pF && Ch(), JJ), CF.frame(MJ.lastFrameKind, pF && Ch()), (0, xc.d)(MJ.lastFrameKind) && sc.I.drew(), bh(MJ), rJ.afterFrame(), requestAnimationFrame(IZ))
        };
        requestAnimationFrame(IZ), MJ.warmBeforeJoin(zs(null), yc.q.Home);
        return function(JJ) {
          if (JJ.has("inputLog") && (0, ss.h)((JJ => {
              let {
                action: ZJ,
                down: cJ,
                press: eJ
              } = JJ;
              console.info(`${Ws} input ${ZJ} ${cJ?"down":"up"} press ${eJ} at ${performance.now().toFixed(1)}`)
            })), JJ.has("inputDump")) {
            const JJ = [];
            xs = JJ, Object.assign(window, {
              bloxdInputDump: () => JJ.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), vP = function(JJ) {
          let ZJ = null;
          const cJ = () => {
              null !== ZJ && (clearInterval(ZJ), ZJ = null)
            },
            eJ = () => {
              document.hidden ? ZJ ??= setInterval((() => {
                Yh(JJ) || cJ()
              }), fW) : cJ()
            };
          return document.addEventListener("visibilitychange", eJ), eJ(), () => {
            cJ(), document.removeEventListener("visibilitychange", eJ)
          }
        }(MJ), MJ
      }(ZJ).then((JJ => {
        var ZJ;
        (eJ(hP), gP(null !== JJ), null !== JJ && (LJ = performance.now()), CP(JJ), null === JJ) ? null === (ZJ = sP) || void 0 === ZJ || ZJ.pagePreviews().endSession(null === (0, dZ.o)()): yP("booted")
      }), (JJ => {
        eJ(hP), gP(!1), CP(null), wh({
          site: kW,
          error: JJ,
          header: null
        }, hP)
      }))
    }

    function vF() {
      const JJ = SP;
      null !== JJ && LF().then((ZJ => {
        let {
          pageBuiltInAnimationPack: cJ
        } = ZJ;
        cJ().provide(JJ)
      }), (JJ => {
        console.warn(`${QW} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, JJ)
      }))
    }
    const zF = new class {
      constructor(JJ) {
        this.deps = JJ, this.latest = 0, this.xx = null
      }
      apply(JJ, ZJ) {
        return this.load(JJ, ZJ, 0)
      }
      async load(JJ, ZJ, cJ) {
        var eJ;
        const sJ = ++this.latest,
          nJ = this.deps.compiler;
        if (void 0 === ZJ || null === ZJ || "object" !== typeof ZJ || 0 === Object.keys(ZJ).length || null === nJ) return this.drop(JJ), !1;
        if ((null === (eJ = this.xx) || void 0 === eJ ? void 0 : eJ.module) === JJ && (0, Mc.ue)(this.xx.files, ZJ)) return !1;
        try {
          const [cJ, eJ] = await Promise.all([nJ(), this.deps.builtIns()]);
          if (sJ !== this.latest) return !1;
          const WJ = await cJ(ZJ, Kc, {
            builtIns: eJ
          });
          if (sJ !== this.latest) return !1;
          const PJ = this.call(JJ, WJ);
          if (void 0 === PJ) throw new Oc("the compiled animations didn't read against the built-in pack");
          return this.xx = {
              module: JJ,
              files: ZJ
            },
            function(JJ) {
              for (let ZJ = 0; ZJ + 2 < JJ.length; ZJ += 3) {
                ("error" === JJ[ZJ] ? console.error : console.warn)(`Animation for the texture pack: ${JJ[ZJ+1]}: ${JJ[ZJ+2]}`)
              }
            }(PJ), !0
        } catch (PJ) {
          var WJ;
          if (sJ !== this.latest) return !1;
          this.drop(JJ), 0 === cJ && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", PJ);
          const eJ = (null !== (WJ = this.deps.retryAfterMs) && void 0 !== WJ ? WJ : uc)[cJ];
          return void 0 === eJ || PJ instanceof Oc || (0, Yc.g)(JJ) || setTimeout((() => {
            sJ === this.latest && this.load(JJ, ZJ, cJ + 1)
          }), eJ), !1
        }
      }
      call(JJ, ZJ) {
        try {
          return JJ.QeJ(ZJ)
        } catch (cJ) {
          throw (0, Yc.i)(JJ, cJ), cJ
        }
      }
      clear(JJ) {
        this.latest++, this.drop(JJ)
      }
      drop(JJ) {
        const ZJ = this.xx;
        if (this.xx = null, (null === ZJ || void 0 === ZJ ? void 0 : ZJ.module) === JJ && !(0, Yc.g)(JJ)) try {
          this.call(JJ, null)
        } catch {}
      }
    }({
      compiler: Vc.d,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: JJ
        } = await LF();
        return JJ().whenSet()
      },
      warn: Ki
    });
    async function QF(JJ, ZJ) {
      let eJ = !1;
      await VF({
        matchmake: async () => {
          const {
            guestJoinTarget: sJ,
            guestJoinWithPack: nJ
          } = await cJ.e(133).then((() => cJ(55271)));
          return eJ ? sJ(JJ, ZJ, yi()) : (eJ = !0, nJ(JJ, ZJ, (ZJ => Di(JJ, ZJ)), yi))
        },
        onFailure: JJ => {
          (0, ie.showJoinFailure)(JJ, hP)
        },
        rejoin: oF,
        invalidateTrafficCode: Ji
      })
    }
    async function VF(JJ) {
      let {
        matchmake: ZJ,
        onFailure: cJ,
        rejoin: sJ,
        invalidateTrafficCode: nJ,
        pageReady: WJ,
        signal: PJ
      } = JJ;
      const xJ = () => !0 === (null === PJ || void 0 === PJ ? void 0 : PJ.aborted);
      let FJ;
      const iJ = sn.b.rejoinHold();
      Sx = null, (0, je.d)();
      const hJ = (0, ge.$)("wasm", zh);
      let SJ = !1,
        RJ = performance.now();
      try {
        if (!await pP) return {
          kind: "stopped"
        };
        if (xJ()) return {
          kind: "QJ"
        };
        AF().catch((() => {}));
        let JJ = await ZJ();
        var tJ, gJ;
        if (RJ = performance.now(), !xJ()) vh(null !== (tJ = null === (gJ = JJ.target.session) || void 0 === gJ ? void 0 : gJ.gameNameWithVariation) && void 0 !== tJ ? tJ : null);
        const cJ = () => performance.now() - JJ.matchedAt <= JJ.freshMs,
          eJ = kF(JJ.target).catch((() => {}));
        cJ() && !xJ() && (FJ = new Os(JJ.target, {
          signal: PJ
        }));
        const nJ = performance.now();
        let iJ = () => {};
        xJ() || (iJ = function(JJ, ZJ) {
          GJ(), JJ || HJ || null !== EJ && "ok" !== EJ || (HJ = !0, (0, CJ.w)("wasm_boot_wait", performance.now(), `${bJ}:${ZJ()}:${(0,pJ.n)()}`)), aJ++;
          let cJ = !1;
          return () => {
            cJ || (cJ = !0, aJ--)
          }
        }(RP, MZ.g), null === PJ || void 0 === PJ || PJ.addEventListener("abort", iJ, {
          once: !0
        }));
        const hJ = await tP;
        if (iJ(), null === PJ || void 0 === PJ || PJ.removeEventListener("abort", iJ), null === hJ) return {
          kind: "stopped"
        };
        var vJ, zJ;
        if (function(JJ) {
            var ZJ, cJ;
            if (qJ.c.markGameEngineConstructed(), AJ) return;
            AJ = !0;
            const eJ = Math.max(JJ, null !== (ZJ = IJ) && void 0 !== ZJ ? ZJ : JJ);
            (0, jJ.j)("ready", Math.max(0, (null !== (cJ = wJ) && void 0 !== cJ ? cJ : eJ) - eJ) / 1e3)
          }(nJ), !xJ())
          if (null !== wJ && null !== LJ ? (0, CJ.w)("wasm_core_ready", LJ) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), JJ.target.session && (0, rn.b)(JJ.target.session.gameNameWithVariation)) null === (vJ = wP) || void 0 === vJ || vJ.prestart();
        if (await eJ, !cJ() && !xJ()) null === (zJ = FJ) || void 0 === zJ || zJ.rematched(), JJ = await ZJ(), RJ = performance.now();
        if (xJ()) return {
          kind: "QJ"
        };
        const QJ = await async function(JJ) {
          var ZJ, cJ, eJ;
          let {
            signal: sJ,
            rejoin: nJ = null,
            early: WJ,
            pageReady: PJ
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== sJ && void 0 !== sJ && sJ.aborted) throw new DOMException("the join was left", "AbortError");
          const xJ = (FJ = Hx, iJ = performance.now(), null !== FJ && iJ - FJ < Is);
          var FJ, iJ;
          Hx = null;
          const hJ = new AbortController,
            SJ = null !== (ZJ = null === (cJ = JJ.session) || void 0 === cJ ? void 0 : cJ.gameNameWithVariation) && void 0 !== ZJ ? ZJ : null;
          vh(SJ), YF({
            controller: hJ,
            game: SJ
          }), ax = null, null === (eJ = Qx) || void 0 === eJ || eJ.abort(), Qx = null, Gx = !1, kx = null, dx.clear();
          const RJ = () => {
            (0, UZ.f)(hJ, (0, UZ.e)(sJ))
          };
          null === sJ || void 0 === sJ || sJ.addEventListener("abort", RJ, {
            once: !0
          });
          try {
            var tJ, gJ, pJ, qJ, jJ;
            const ZJ = await tP;
            if (null === ZJ || ZJ.isStopped || IF) throw new Error("no core is running to join a game with");
            if (ZJ.warmBeforeJoin(zs(null !== (tJ = null === (gJ = JJ.session) || void 0 === gJ ? void 0 : gJ.gameNameWithVariation) && void 0 !== tJ ? tJ : null), yc.q.Play), JJ.session && null !== KP) {
              const ZJ = await dF(KP.join(JJ.session.gameNameWithVariation), hJ.signal);
              if ((0, Mn.r)("webgpuloss")) {
                const cJ = JJ.session.gameNameWithVariation,
                  eJ = KP.couldntRunInJoinedGame();
                (0, Yn.b)((JJ => JJ.noteWasmJoin(cJ, ZJ, eJ)))
              }
              if (null !== ZJ) throw new iZ.e(ZJ)
            }
            const [, , , {
              joinRoom: cJ
            }] = await dF(Promise.all([(0, DJ.i)(ZJ), kF(JJ), null === PJ || void 0 === PJ ? void 0 : PJ(), AF()]), hJ.signal), eJ = JJ.session, sJ = eJ ? {
              ...ei,
              attachSocket: ZJ => {
                const cJ = ii(ZJ, JJ.endpoint);
                var sJ;
                null !== cJ && (tx = {
                  conn: cJ,
                  info: eJ
                }, null === (sJ = gx) || void 0 === sJ || sJ(eJ.playerDbId));
                return cJ
              }
            } : ei, FJ = await cJ(sJ, JJ, {
              signal: hJ.signal,
              early: WJ
            }).catch((JJ => {
              throw function(JJ) {
                if (!(JJ instanceof ZZ.b)) return JJ;
                if ("roomError" === JJ.stage && null !== kx) return GF(new ZZ.b(JJ.message, JJ.stage, JJ.code, kx), JJ);
                const ZJ = "closed" === JJ.stage && null !== vx ? dx.get(vx.conn) : void 0;
                return void 0 === ZJ ? JJ : GF(new ZZ.b(JJ.message, JJ.stage, ZJ.code, null, JJ.socketOpened), JJ)
              }(JJ)
            }));
            if (hx !== hJ) throw FJ.leave(), new DOMException("the join was left", "AbortError");
            yF(FJ), null === (pJ = AP) || void 0 === pJ || pJ.newGame();
            const iJ = function(JJ, ZJ) {
              var cJ, eJ;
              const {
                session: sJ
              } = JJ, nJ = void 0 === sJ ? JJ.joinOptions.lobbyName : sJ.lobbyName;
              return {
                endpoint: JJ.endpoint,
                game: null !== (cJ = null === sJ || void 0 === sJ ? void 0 : sJ.gameNameWithVariation) && void 0 !== cJ ? cJ : JJ.roomName,
                lobby: String(null !== nJ && void 0 !== nJ ? nJ : null),
                sessionId: ZJ,
                postCookies: null !== (eJ = JJ.postCookies) && void 0 !== eJ ? eJ : null
              }
            }(JJ, FJ.seat.sessionId);
            ix.set(FJ, iJ), Ms(iJ);
            const SJ = performance.now(),
              RJ = {
                conn: FJ.conn,
                rejoin: nJ,
                game: null !== (qJ = null === (jJ = JJ.session) || void 0 === jJ ? void 0 : jJ.gameNameWithVariation) && void 0 !== qJ ? qJ : "",
                joinedAt: SJ,
                rejoinedAt: xJ ? SJ : null,
                overflow: null
              };
            px = RJ,
              function(JJ, ZJ) {
                Ii();
                const cJ = {
                  endpoint: ZJ,
                  roomId: JJ.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new ce({
                    reconnect: (JJ, ZJ, eJ) => async function(JJ, ZJ, cJ, eJ) {
                      const {
                        roomId: sJ,
                        roomToken: nJ
                      } = Li(JJ, ZJ), WJ = WP;
                      if (null === WJ || WJ.isStopped || IF) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: PJ
                      } = await dF(AF(), cJ), xJ = {
                        ...ei,
                        attachSocket: ZJ => qx !== JJ || 0 === JJ.heldConn ? (ZJ.close(), null) : ii(ZJ, JJ.endpoint, !0)
                      };
                      return PJ(xJ, JJ.endpoint, sJ, nJ, {
                        signal: cJ,
                        onAttached: eJ
                      })
                    }(cJ, JJ, ZJ, eJ),
                    releaseSeat: JJ => {
                      !async function(JJ, ZJ) {
                        const {
                          roomId: cJ,
                          roomToken: eJ
                        } = Li(JJ, ZJ);
                        try {
                          const {
                            leaveHeldSeat: ZJ
                          } = await AF();
                          await ZJ(JJ.endpoint, cJ, eJ)
                        } catch (sJ) {
                          console.warn(`${QW} the held seat of a game left while it reconnected couldn't be released`, sJ)
                        }
                      }(cJ, JJ)
                    },
                    isLive: () => qx === cJ && null !== px && !IF,
                    oV: JJ => {
                      Ex = JJ, ji()
                    },
                    onReconnected: JJ => {
                      ! function(JJ) {
                        const ZJ = Fx;
                        if (null !== ZJ && ZJ !== JJ) {
                          const cJ = ix.get(ZJ);
                          void 0 !== cJ && ix.set(JJ, cJ), xF === ZJ && (xF = JJ), ZJ.detach()
                        }
                        yF(JJ)
                      }(JJ)
                    },
                    onGaveUp: (JJ, ZJ) => {
                      ! function(JJ, ZJ, cJ) {
                        var eJ, sJ;
                        console.warn(`${QW} gave up reconnecting (${cJ.reason}, ${cJ.attempts} attempts)`, cJ.lastError), (0, ie.reportReconnectGaveUp)(cJ, hP);
                        const nJ = null !== (eJ = null === (sJ = px) || void 0 === sJ ? void 0 : sJ.rejoin) && void 0 !== eJ ? eJ : null;
                        wi(JJ, "gaveUp"), BF();
                        const WJ = {
                          code: JJ.dropCode,
                          name: null,
                          reason: DW,
                          canReconnect: !ZJ,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        ci(WJ, ZJ ? null : nJ, !1, {
                          reasonKey: BW,
                          canPlayAgain: ZJ
                        })
                      }(cJ, JJ, ZJ)
                    }
                  })
                };
                qx = cJ, null !== jx && jx.conn === JJ.conn && cJ.resume.onInitialInfo(jx)
              }(FJ, JJ.endpoint), performance.mark(YW), (0, CJ.w)("wasm_joined", SJ), ZJ.warmBeforeJoin(new Uint32Array, yc.q.Joined), setTimeout((() => {
                Fx === FJ && (0, CJ.n)()
              }), 0), vF(), console.info(`${QW} joined ${JJ.roomName} as ${FJ.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const IJ = ax;
            ax = null, null !== IJ && fF(RJ, IJ.mask, IJ.frames);
            const wJ = dx.get(FJ.conn);
            return dx.clear(), void 0 !== wJ && (yF(null), Zi(FJ.conn, wJ.code, wJ.reason)), FJ
          } finally {
            var IJ;
            null === sJ || void 0 === sJ || sJ.removeEventListener("abort", RJ), hx === hJ && NF(Fx, null), (null === (IJ = vx) || void 0 === IJ ? void 0 : IJ.join) === hJ && (vx = null)
          }
        }(JJ.target, {
          signal: PJ,
          rejoin: sJ(JJ.target),
          early: FJ,
          pageReady: WJ
        });
        return SJ = !0, {
          kind: "joined",
          game: QJ
        }
      } catch (VJ) {
        if (VJ instanceof DOMException && "AbortError" === VJ.name || xJ()) return {
          kind: "QJ"
        };
        if (IF) return {
          kind: "stopped"
        };
        if (Gx && (Gx = !1, await nJ().catch((JJ => {
            console.warn(`${QW} the cached traffic code could not be dropped`, JJ)
          }))), null === await tP) return {
          kind: "stopped"
        };
        if (VJ instanceof iZ.e) return cJ(VJ, performance.now() - RJ), {
          kind: "failed",
          error: VJ,
          reloading: !1
        };
        const JJ = VJ instanceof ZZ.b && VJ.code === eJ.e.wasmClientNotAllowed.code,
          ZJ = VJ instanceof ZZ.b && VJ.code === eJ.e.outdatedVersion.code,
          sJ = () => null === Fx,
          WJ = await Oh({
            site: ie.JOIN_SITE,
            error: VJ,
            outdated: ZJ
          }, (() => {
            JJ && (0, NZ.D)(), cJ(VJ, performance.now() - RJ)
          }), {
            stillWanted: sJ
          });
        return {
          kind: "failed",
          error: VJ,
          reloading: WJ
        }
      } finally {
        var QJ;
        SJ || hJ.end(), sn.b.releaseHold(iJ);
        const JJ = null === (QJ = FJ) || void 0 === QJ ? void 0 : QJ.release();
        JJ && (0, ie.reportUnusedSeat)(JJ, hP)
      }
    }

    function GF(JJ, ZJ) {
      return JJ.stack = ZJ.stack, JJ
    }

    function kF(JJ) {
      return JJ.session ? (0, DJ.q)(iP, JJ.session.gameNameWithVariation) : Promise.resolve()
    }

    function dF(JJ, ZJ) {
      return (0, UZ.k)(ZJ), new Promise(((cJ, eJ) => {
        const sJ = () => {
          eJ((0, UZ.e)(ZJ))
        };
        ZJ.addEventListener("abort", sJ, {
          once: !0
        }), JJ.then((JJ => {
          ZJ.removeEventListener("abort", sJ), cJ(JJ)
        }), (JJ => {
          ZJ.removeEventListener("abort", sJ), eJ(JJ)
        }))
      }))
    }

    function MF() {
      YF(null)
    }

    function YF(JJ) {
      var ZJ, cJ, eJ;
      (xh(null === JJ ? "left" : "replaced"), function() {
        const JJ = qx;
        null !== JJ && wi(JJ, "left")
      }(), null === jP || jP.left) || (jP.left = !0, null === (eJ = (0, DJ.f)()) || void 0 === eJ || eJ.socketLeft(), (0, SJ.p)({
        websocketUrl: null
      }));
      hx && (0, UZ.f)(hx, new DOMException("the join was left", "AbortError")), BF(null !== JJ), null === (ZJ = KP) || void 0 === ZJ || ZJ.leave();
      const sJ = Fx;
      null !== JJ && sn.b.setGame(JJ.game), NF(null, null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.controller) && void 0 !== cJ ? cJ : null), null === sJ || void 0 === sJ || sJ.leave(), null === JJ && (KF = !0, lF()), DF(0), (0, rZ.g)()
    }

    function uF() {
      return null !== WP && 0 !== (WP.headerWord(ac.H.LoadSteps) & ac.U.PlayerBound) && th() && !hF.isShown()
    }

    function OF() {
      return performance.now() - zx >= fc.f
    }
    let KF = !1;

    function lF() {
      const JJ = WP;
      !KF || oP || pF || (KF = !1, IF || null === JJ || JJ.isStopped || JJ.releaseLeftGame())
    }

    function NF(JJ, ZJ) {
      null !== ZJ && ZJ !== hx && (SF = document.hidden), null === JJ ? RF.end() : null === Fx && RF.join(uF), Fx = JJ, hx = ZJ, null === Fx && null === hx || (KF = !1), null === Fx && null === hx && sn.b.setGame(void 0)
    }

    function yF(JJ) {
      NF(JJ, hx)
    }

    function DF(JJ) {
      const ZJ = WP;
      return null !== TW && !IF && null !== ZJ && !ZJ.isStopped && (!!TW(ZZ.i, 0, (0, ZZ.B)(JJ)) && (cx = !0, 0 === JJ || oP || sh(ZJ, !1, "all"), !0))
    }

    function BF() {
      var JJ, ZJ;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, ge.g)();
      const cJ = null !== (JJ = null === (ZJ = px) || void 0 === ZJ ? void 0 : ZJ.overflow) && void 0 !== JJ ? JJ : null;
      px = null, null !== cJ && (0, ie.reportEventOverflow)(cJ, hP)
    }

    function rF() {
      null !== Fx || null !== hx ? MF() : Si()
    }

    function mF(JJ, ZJ) {
      console.warn(`${QW} the event buffer refused records in ${ZJ} frames (categories ${JJ})`), IF || (null !== px ? fF(px, JJ, ZJ) : null !== hx && function(JJ, ZJ, cJ) {
        var eJ;
        const sJ = function(JJ, ZJ) {
          return null === JJ ? "drop" : JJ.activated ? "keep" : 0 !== (ZJ & ac.w.NetSession) ? "fail" : "drop"
        }((null === (eJ = vx) || void 0 === eJ ? void 0 : eJ.join) === JJ ? vx : null, ZJ);
        "keep" === sJ ? ax = {
          mask: ZJ,
          frames: cJ
        } : "fail" === sJ && (0, UZ.f)(JJ, new Error("the join's net session was lost to an event overflow"))
      }(hx, JJ, ZJ))
    }

    function fF(JJ, ZJ, cJ) {
      const eJ = JJ.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      eJ.frames += cJ, eJ.acks++, eJ.mask |= ZJ;
      const sJ = function(JJ, ZJ, cJ) {
        if (0 === (JJ & ac.w.NetSession)) return "none";
        const eJ = null !== ZJ.rejoinedAt && cJ - ZJ.rejoinedAt < ws;
        return null === ZJ.rejoin || eJ ? "fail" : "rejoin"
      }(ZJ, JJ, performance.now());
      "none" !== sJ && queueMicrotask((() => {
        if (px !== JJ) return;
        const ZJ = "rejoin" === sJ && OF();
        eJ.outcome = ZJ ? "rejoined" : "failed", ci(function(JJ, ZJ) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: JJ,
            automaticallyReconnect: ZJ,
            requiresRefresh: !1
          }
        }(null !== JJ.rejoin, ZJ), JJ.rejoin, ZJ), MF(), ZJ && (Hx = performance.now())
      }))
    }

    function XF() {
      gF && function(JJ, ZJ) {
        let {
          mesh: cJ,
          worldgen: eJ,
          modelPool: sJ
        } = JJ;
        "landingPage" === ZJ ? (null === cJ || void 0 === cJ || cJ.stopWorkers(), null === eJ || void 0 === eJ || eJ.stopWorker(), null === sJ || void 0 === sJ || sJ.stopWorkers()) : ((0, SZ.j)(ZJ) || "inGame" === ZJ) && (null === cJ || void 0 === cJ || cJ.restartWorkers(), null === sJ || void 0 === sJ || sJ.startWorkers())
      }({
        mesh: AP,
        worldgen: wP,
        modelPool: GP
      }, SZ.d.get("gameState"))
    }

    function UF(JJ) {
      pF = JJ, qF && TF(qF, JJ), lF()
    }

    function TF(JJ, ZJ) {
      JJ.style.visibility = ZJ ? "visible" : "hidden"
    }

    function oF(JJ) {
      var ZJ;
      const cJ = JJ.roomName,
        eJ = null !== (ZJ = JJ.joinOptions.lobbyName) && void 0 !== ZJ ? ZJ : null;
      return () => {
        QF(cJ, eJ)
      }
    }

    function Ji() {
      return cJ.e(133).then((() => cJ(55271))).then((JJ => {
        let {
          invalidateGuestTrafficCode: ZJ
        } = JJ;
        return ZJ()
      })).catch((JJ => {
        console.warn(`${QW} the cached traffic code could not be dropped`, JJ)
      }))
    }

    function Zi(JJ, ZJ, cJ) {
      var sJ, nJ, WJ;
      let PJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (IF) return;
      if ((null === (sJ = px) || void 0 === sJ ? void 0 : sJ.conn) !== JJ) return void(null !== hx && dx.set(JJ, {
        code: ZJ,
        reason: cJ
      }));
      xh("lost");
      const xJ = (null === (nJ = xF) || void 0 === nJ ? void 0 : nJ.conn) !== JJ,
        {
          rejoin: FJ,
          game: iJ,
          joinedAt: hJ
        } = px;
      BF(), Ii();
      const SJ = (0, JZ.g)(ZJ, (0, Qs.h)(JJ));
      if (console.info(`${QW} the game's connection closed with code ${ZJ} (${null!==(WJ=SJ.name)&&void 0!==WJ?WJ:"unrecognised"})`), ZJ === eJ.e.gameOrPluginKick.code || PJ || (0, ie.reportDisconnect)(SJ, hP, {
          closeReason: cJ,
          sinceJoinedMs: performance.now() - hJ,
          game: iJ
        }), SJ.requiresRefresh) {
        const JJ = "outdatedVersion" === SJ.name,
          cJ = new Error(`the game's connection closed with code ${ZJ}`),
          eJ = () => null === px && null === hx;
        return void Oh({
          site: ie.JOIN_SITE,
          error: cJ,
          outdated: JJ
        }, (() => {
          eJ() && ci(SJ, null, !1)
        }), {
          stillWanted: eJ
        })
      }
      const RJ = SJ.canReconnect ? FJ : null,
        CJ = null !== RJ && (SJ.automaticallyReconnect || xJ && SF && "inactivity" === SJ.name) && OF();
      ci(SJ, RJ, CJ)
    }

    function ci(JJ, ZJ, cJ) {
      var eJ;
      let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (jF) return;
      sn.b.unwantedLeave(cJ && null !== ZJ && 0 === Vx.size), null === (eJ = Qx) || void 0 === eJ || eJ.abort();
      const nJ = new AbortController;
      Qx = nJ;
      const WJ = null === ZJ ? null : () => {
        nJ.signal.aborted || (nJ.abort(), ZJ())
      };
      if (cJ && null !== WJ) {
        zx = performance.now();
        const JJ = new Rc.c(fc.d, (() => {
          zx = performance.now(), WJ()
        }));
        nJ.signal.addEventListener("abort", (() => {
          JJ.stop()
        }))
      }
      const PJ = {
        code: JJ.code,
        name: JJ.name,
        reason: JJ.reason,
        reasonKey: sJ.reasonKey,
        reconnect: WJ,
        reconnecting: cJ,
        requiresRefresh: JJ.requiresRefresh,
        canPlayAgain: sJ.canPlayAgain
      };
      if (Vx.size > 0)
        for (const FJ of [...Vx]) try {
          FJ(PJ)
        } catch (xJ) {
          console.error(`${QW} an unwanted-leave listener threw`, xJ)
        } else vZ((0, bZ.k)(JJ, null !== WJ, cJ), nJ.signal).then((ZJ => {
          ZJ && (null !== WJ ? WJ() : JJ.requiresRefresh && (0, hZ.k)())
        }))
    }
    const ei = {
      attachSocket: JJ => ii(JJ),
      onConnection: JJ => (Mx.add(JJ), () => {
        Mx.delete(JJ)
      }),
      sendRaw: (JJ, ZJ) => {
        const cJ = jP;
        return null !== cJ && cJ.conn === JJ && qh(cJ, ZJ)
      },
      leaveRoom: DF,
      closeSocket: JJ => {
        var ZJ;
        (null === (ZJ = jP) || void 0 === ZJ ? void 0 : ZJ.conn) === JJ && Si()
      },
      flushNet: Ri
    };

    function si(JJ) {
      var ZJ;
      let {
        aux: cJ,
        payload: eJ
      } = JJ;
      null === (ZJ = WP) || void 0 === ZJ || ZJ.queueOptions(cJ, eJ)
    }

    function ni(JJ, ZJ) {
      si(function(JJ, ZJ) {
        return wn = JJ ? {
          preventMovement: ZJ
        } : null, JJ ? Ln(ZJ) : {
          aux: Hc.dc.AdEnd,
          payload: In
        }
      }(JJ, ZJ))
    }

    function Wi(JJ) {
      var ZJ;
      Wx = JJ, null === (ZJ = WP) || void 0 === ZJ || ZJ.setUiPrefs(JJ)
    }

    function Pi(JJ, ZJ) {
      iP.setMaster(JJ, ZJ)
    }

    function xi(JJ) {
      var ZJ;
      Px = JJ, null === (ZJ = WP) || void 0 === ZJ || ZJ.setEnvPrefs(JJ)
    }

    function Fi(JJ) {
      var ZJ;
      xx = JJ, null === (ZJ = WP) || void 0 === ZJ || ZJ.setLookPrefs(JJ)
    }

    function ii(JJ) {
      var ZJ;
      let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(JJ.url).origin,
        eJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (JJ.readyState === WebSocket.CLOSING || JJ.readyState === WebSocket.CLOSED) return console.warn(`${QW} a closing or closed socket can't be attached`), null;
      const sJ = WP;
      if (!sJ || sJ.isStopped) return console.warn(`${QW} no core is running to attach a socket to`), JJ.close(), null;
      if (null === (0, DJ.f)()) return console.warn(`${QW} the game has not started to attach a socket to`), JJ.close(), null;
      if (BP > Hc.s) return console.warn(`${QW} this core has attached all the sockets it can; reload to play on`), JJ.close(), null;
      if (cx && !oP && (sh(sJ, !1, "all"), sJ.isStopped || IF)) return JJ.close(), null;
      Si();
      const nJ = BP++;
      if (!Hi(sJ, "open", nJ, eJ ? Hc.cc.Resume : 0)) return JJ.close(), null;
      eJ || BZ.b.reset(), vx = null === hx ? null : {
        join: hx,
        conn: nJ,
        activated: !1
      }, JJ.binaryType = "arraybuffer";
      const WJ = new ee.e((() => {
          ! function(JJ, ZJ) {
            if (jP !== ZJ || JJ.isStopped || null === gi(ZJ, NW)) return;
            ZJ.detach(), jP = null, ti(JJ, ZJ, NW, "", !0), ZJ.ws.close()
          }(sJ, PJ)
        })),
        PJ = {
          ws: JJ,
          conn: nJ,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: eJ,
          token: null,
          detach: () => {
            WJ.dispose(), JJ.removeEventListener("message", xJ), JJ.removeEventListener("open", FJ), JJ.removeEventListener("close", iJ)
          }
        },
        xJ = JJ => {
          if (JJ.data instanceof ArrayBuffer) {
            var ZJ;
            const cJ = new Uint8Array(JJ.data);
            WJ.heard(), PJ.token = null !== (ZJ = (0, se.b)(cJ)) && void 0 !== ZJ ? ZJ : PJ.token,
              function(JJ, ZJ, cJ) {
                Vh(JJ, (() => {
                  JJ.rings.net.writeFrame(ZJ, cJ) || JJ.crash(yc.w, `a socket frame of ${cJ.byteLength} bytes did not fit the net-in ring`)
                }));
                const eJ = JJ.rings.net.cursor >= lW;
                !Mh() && (eJ || JJ.netWrittenSinceFrame >= KW) && sh(JJ, !1, document.hidden ? "all" : "budget");
                uh(JJ)
              }(sJ, nJ, cJ)
          }
        },
        FJ = () => {
          eJ || (0, CJ.w)("wasm_socket_open", performance.now());
          for (const ZJ of PJ.pending.splice(0)) JJ.send(ZJ);
          PJ.pendingBytes = 0
        },
        iJ = JJ => {
          if (jP === PJ && sJ.rings.net.cursor > 0 && sh(sJ, !1, "all"), jP === PJ) {
            if (PJ.detach(), jP = null, ti(sJ, PJ, JJ.code, JJ.reason) || Ci(sJ, PJ)) return;
            Hi(sJ, "close", nJ), qi(nJ, PJ.left), Zi(nJ, JJ.code, JJ.reason)
          }
        };
      return JJ.addEventListener("message", xJ), JJ.addEventListener("open", FJ), JJ.addEventListener("close", iJ), jP = PJ, null === (ZJ = (0, DJ.f)()) || void 0 === ZJ || ZJ.socketAttached(nJ), (0, SJ.p)({
        websocketUrl: cJ
      }), nJ
    }

    function Si() {
      const JJ = jP;
      if (!JJ) return;
      const ZJ = WP,
        cJ = JJ.resume;
      cJ && (Ri(), jP !== JJ) || (jP = null, JJ.detach(), JJ.ws.close(), null !== ZJ && (Ci(ZJ, JJ) || cJ && ti(ZJ, JJ, yW)) || (null !== ZJ && Hi(ZJ, "close", JJ.conn), qi(JJ.conn, JJ.left)))
    }

    function Ri() {
      const JJ = WP;
      null !== JJ && !JJ.isStopped && !IF && !oP && JJ.rings.net.cursor > 0 && sh(JJ, !1, "all")
    }

    function Ci(JJ, ZJ) {
      var cJ;
      if (!ZJ.resume) return !1;
      const eJ = qx;
      return null !== eJ && null !== ZJ.token && "" !== ZJ.token && (eJ.pendingHold = {
        conn: ZJ.conn,
        token: `${eJ.roomId}:${ZJ.token}`
      }), Hi(JJ, "close", ZJ.conn), null === (cJ = (0, DJ.f)()) || void 0 === cJ || cJ.socketDetached(ZJ.conn), !0
    }

    function ti(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const nJ = gi(ZJ, cJ);
      if (null === nJ) return !1;
      const {
        xx: WJ,
        token: PJ,
        game: xJ,
        joinedAt: FJ
      } = nJ;
      if (!Hi(JJ, "close", ZJ.conn, Hc.w.Held)) return !0;
      console.warn(`${QW} the game's connection ${sJ?"went silent":`dropped with code ${cJ}`}, holding it`);
      const iJ = {
        closeReason: eJ,
        sinceJoinedMs: performance.now() - FJ,
        game: xJ
      };
      return (0, ie.reportDisconnect)((0, JZ.g)(cJ), hP, iJ, sJ ? "silent" : void 0), WJ.heldConn = ZJ.conn, WJ.dropCode = cJ, WJ.pendingHold = {
        conn: ZJ.conn,
        token: `${WJ.roomId}:${PJ}`
      }, oP || sh(JJ, !1, "all"), !0
    }

    function gi(JJ, ZJ) {
      const cJ = qx,
        sJ = px,
        nJ = JJ.token;
      return null === cJ || null === sJ || IF || JJ.left || sJ.conn !== JJ.conn || null === nJ || "" === nJ ? null : (0, eJ.l)(ZJ) && cJ.resume.canHoldSeat() ? {
        xx: cJ,
        token: nJ,
        game: sJ.game,
        joinedAt: sJ.joinedAt
      } : null
    }

    function qi(JJ, ZJ) {
      var cJ;
      null === (cJ = (0, DJ.f)()) || void 0 === cJ || cJ.closeGame(JJ), (0, jn.d)().close(JJ), ZJ || (0, SJ.p)({
        websocketUrl: null
      })
    }

    function ji() {
      const JJ = Ex;
      if (null === JJ) return;
      const ZJ = (0, DJ.f)();
      IF || null === ZJ || ZJ.oV(JJ) ? Ex = null : performance.now() - ex.pause >= mW && (ex.pause = performance.now(), console.warn(`${QW} the cmd ring had no room for SetPaused(${JJ}): written before the next frame`))
    }

    function Ii() {
      const JJ = qx;
      qx = null, null === JJ || void 0 === JJ || JJ.resume.dispose()
    }

    function wi(JJ, ZJ) {
      var cJ, eJ;
      const {
        heldConn: sJ
      } = JJ, nJ = JJ.resume.resumingConn;
      JJ.heldConn = 0, JJ.pendingHold = null, qx === JJ && (qx = null), "left" === ZJ ? JJ.resume.leave() : JJ.resume.dispose(), 0 === bx || (null === (cJ = jP) || void 0 === cJ ? void 0 : cJ.conn) !== bx || "left" === ZJ && (null === (eJ = Fx) || void 0 === eJ ? void 0 : eJ.conn) === bx || Ei(bx), "gaveUp" === ZJ && 0 !== nJ && Ei(nJ), 0 !== sJ && "refused" !== ZJ && (console.info(`${QW} the game held through its drop ${"left"===ZJ?"was left":"is given up"}`), null === WP || WP.isStopped || Hi(WP, "close", sJ), qi(sJ, !1))
    }

    function Li(JJ, ZJ) {
      const cJ = ZJ.indexOf(":");
      return {
        roomId: cJ < 0 ? JJ.roomId : ZJ.slice(0, cJ),
        roomToken: ZJ.slice(cJ + 1)
      }
    }

    function Ai(JJ) {
      (0, Dc.logClientMeasurement)("join_preload", JJ, {
        client: "wasm"
      })
    }

    function bi(JJ) {
      var ZJ;
      jx = JJ;
      const cJ = JJ.replayOffer && Ax !== JJ.conn;
      Lx = cJ ? JJ.conn : 0, Ix = cJ || wx.has(JJ.conn) ? 0 : JJ.conn, kJ.admitted(), JJ.conn === bx && (bx = 0);
      const eJ = qx;
      null !== eJ && (null === (ZJ = px) || void 0 === ZJ ? void 0 : ZJ.conn) === JJ.conn && eJ.resume.onInitialInfo(JJ)
    }

    function Ei(JJ) {
      var ZJ;
      const cJ = jP;
      (null === cJ || void 0 === cJ ? void 0 : cJ.conn) === JJ && (cJ.left = !0, null === (ZJ = (0, DJ.f)()) || void 0 === ZJ || ZJ.socketLeft(), (0, SJ.p)({
        websocketUrl: null
      }), DF(JJ) ? setTimeout((() => {
        jP === cJ && Si()
      }), ZZ.e) : Si())
    }

    function Hi(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sJ = !1;
      return Vh(JJ, (() => {
        const {
          net: nJ
        } = JJ.rings;
        sJ = "open" === ZJ ? nJ.writeOpen(cJ, eJ) : nJ.writeClose(cJ, eJ), sJ || JJ.crash(yc.w, `a socket ${ZJ} did not fit the net-in ring`)
      })), sJ
    }

    function ai(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const sJ = "noContext" === ZJ ? "noContext" : "blockedAfterLoss" === ZJ ? "graphicsLost" : JJ;
      (0, ie.showUnsupported)(sJ, "unsupported", cJ, {
        ...eJ,
        decline: ZJ
      })
    }
    const vi = 1500;

    function zi(JJ) {
      return (0, lc.q)(JJ) && Qi(JJ)
    }

    function Qi(JJ) {
      return 1 === JJ.missing.length && JJ.missing[0] === lc.d
    }
    const Vi = "wasmNoContextWaited";

    function Gi(JJ, ZJ) {
      const cJ = Qi(JJ),
        eJ = cJ ? (0, lc.gb)() : "",
        sJ = ZJ || (0, lc._)(eJ) ? "blockedAfterLoss" : cJ ? "noContext" : "unsupported",
        nJ = `No WebGPU or WebGL2, and WebGL1 lacks ${JJ.missing.join(", ")}`;
      return {
        decline: sJ,
        detail: "" === eJ ? nJ : `${nJ}; ${eJ}`,
        details: {
          missing: JJ.missing.join(",")
        },
        retries: "unsupported" !== sJ && gF
      }
    }

    function ki(JJ) {
      console.warn(`${QW} ${JJ}: reloading once more onto the wasm client`), (0, Cn.n)(), (0, ie.flushCrashReports)(hZ.d).then(hZ.k, hZ.k)
    }

    function di() {
      return gF && "address" !== NZ.u.reason
    }

    function Mi(JJ, ZJ, cJ, eJ) {
      return Kx(JJ, ZJ, cJ, eJ)
    }

    function Yi() {
      null === yx || null === WP || WP.isStopped || IF || null !== dP || null === TW || (dP = yx(TW, Ki, li().follow))
    }

    function ui() {
      var JJ, ZJ, cJ;
      return null !== (JJ = null === (ZJ = xP) || void 0 === ZJ || null === (cJ = ZJ.textures) || void 0 === cJ ? void 0 : cJ.files()) && void 0 !== JJ ? JJ : null
    }

    function Oi(JJ) {
      li().follow((ZJ => {
        null !== ZJ && Promise.all([Promise.all([cJ.e(232), cJ.e(54)]).then((() => cJ(55303))), (0, Cn.F)()]).then((JJ => {
          let [{
            followPagePackFiles: cJ
          }, eJ] = JJ;
          const sJ = null === eJ || (0, lc.q)(eJ) ? "webgl" : eJ.backend;
          cJ(ZJ, en.d, sJ, (JJ => {
            en.d.setPageFiles(JJ)
          }), Ki)
        }), (ZJ => {
          console.warn(`${QW} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, ZJ), JJ()
        }))
      }))
    }

    function Ki(JJ, ZJ) {
      console.warn(`${QW} ${JJ}`, ZJ)
    }

    function li() {
      return PP ??= new an({
        load: JJ => Promise.all([cJ.e(232), cJ.e(67)]).then((() => cJ(55306))).then((ZJ => {
          let {
            startPageTexturePackFeed: cJ
          } = ZJ;
          return cJ(Ki, JJ)
        })),
        store: hc.h,
        Eh: JJ => {
          tP.then((() => {
            (0, ie.reportTexturePackFeedLoadFailure)(JJ, hP)
          }))
        }
      }), PP
    }
    const Ni = JJ => li().follow(JJ);

    function yi() {
      return li().loaded()
    }
    const Di = function(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          sJ = 0;
        return async function(nJ, WJ) {
          let PJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const xJ = ++sJ,
            FJ = eJ() + ZJ,
            iJ = await
          function(JJ, ZJ) {
            let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((eJ => {
              const sJ = setTimeout((() => {
                eJ(null), JJ.then((JJ => {
                  null !== JJ && (JJ.joinedWithout(), cJ(JJ))
                }))
              }), ZJ);
              JJ.then((JJ => {
                clearTimeout(sJ), eJ(JJ)
              }))
            }))
          }(JJ(nJ), ZJ, (JJ => {
            xJ === sJ && PJ() && WJ(JJ, eJ() + ZJ).catch((JJ => {
              cJ("the texture pack step after the join failed", JJ)
            }))
          }));
          return null === iJ ? null : WJ(iJ, FJ)
        }
      }((JJ => (0, VZ.k)(JJ) ? li().request() : li().forJoin()), Hn.d, Ki),
      Bi = function(JJ, ZJ) {
        let cJ = !1;
        return {
          setGamePackConfirm: JJ => {
            cJ = null !== JJ, ZJ(JJ)
          },
          packStep: (ZJ, eJ, sJ) => JJ(ZJ, eJ, (() => cJ && sJ()))
        }
      }(Di, (JJ => {
        li().setGamePackConfirm(JJ)
      }));

    function ri(JJ) {
      Bi.setGamePackConfirm(JJ)
    }

    function mi() {
      if (IF || null !== fx || null === Dx || null === mx) return;
      const {
        backend: JJ,
        canvas: ZJ,
        fallbackReason: cJ,
        adapterVendor: eJ
      } = mx, sJ = Dx;
      Dx = null;
      try {
        fx = sJ({
          backend: JJ,
          canvas: ZJ,
          fallbackReason: cJ,
          adapterVendor: eJ,
          joinedGame: () => IF ? null : Fx,
          canSend: () => !IF && null !== Fx && Fx.conn === Ix,
          inGame: Xi,
          shaderPackReach: () => {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = KP) || void 0 === ZJ ? void 0 : ZJ.reachInJoinedGame()) && void 0 !== JJ ? JJ : null
          },
          Wg: () => MP,
          msaa: () => rx > 1,
          writeCmd: (JJ, ZJ, cJ) => null !== TW && TW(JJ, ZJ, cJ),
          takeFailedMeshJobs: () => {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = AP) || void 0 === ZJ ? void 0 : ZJ.takeFailedMeshJobs()) && void 0 !== JJ ? JJ : 0
          },
          readLoadCounts: JJ => {
            var ZJ, cJ;
            return null !== (ZJ = null === (cJ = WP) || void 0 === cJ ? void 0 : cJ.readLoadCounts(JJ)) && void 0 !== ZJ && ZJ
          },
          mainStalled: (JJ, ZJ, cJ, eJ) => {
            (0, ie.reportMainStall)(JJ, ZJ, cJ, eJ, hP)
          },
          mV: JJ => {
            var ZJ, cJ, eJ;
            return null !== (ZJ = null === (cJ = Ox) || void 0 === cJ || null === (eJ = cJ.mV) || void 0 === eJ ? void 0 : eJ.call(cJ, JJ)) && void 0 !== ZJ ? ZJ : -1
          }
        })
      } catch (nJ) {
        console.error(`${QW} the frame telemetry didn't start`, nJ)
      }
    }

    function fi(JJ, ZJ) {
      try {
        var cJ, eJ, sJ;
        const nJ = Yx && null !== (cJ = null === (eJ = WP) || void 0 === eJ || null === (sJ = eJ.lastHeader) || void 0 === sJ ? void 0 : sJ.renderPending) && void 0 !== cJ ? cJ : 0;
        (0, me.g)(ZJ, JJ, Xi() && !(null !== wn), nJ)
      } catch (nJ) {
        (0, me.x)(), console.error(`${QW} the quality steps stopped`, nJ)
      }
    }

    function Xi() {
      return null !== Fx && xF === Fx && !IF
    }

    function Ui(JJ) {
      const ZJ = fx;
      fx = null;
      try {
        null === ZJ || void 0 === ZJ || ZJ.stop()
      } catch {}
      console.error(`${QW} the frame telemetry threw: it stops`, JJ)
    }

    function Ti(JJ) {
      var ZJ, cJ, eJ, sJ;
      if ((0, jn.d)().fire(JJ), "message" === JJ.type) {
        if (Jx++, JJ.HW === Hc.Nc.ERROR && null !== hx) {
          var nJ;
          const {
            text: ZJ,
            dropsCache: cJ
          } = (0, JZ.k)((new TextDecoder).decode(JJ.payload));
          Gx ||= cJ, (null === (nJ = vx) || void 0 === nJ ? void 0 : nJ.conn) === JJ.conn && (kx = ZJ)
        } else if (JJ.HW === ac.yc.ResumeComplete) {
          var WJ;
          Ax = JJ.conn, JJ.conn === Lx && (Lx = 0, Ix = wx.has(JJ.conn) ? 0 : JJ.conn), null === (WJ = qx) || void 0 === WJ || WJ.resume.onResumeComplete(JJ.conn)
        }
        return
      }
      JJ.phase === Hc.y.Left ? Zx = JJ.conn : JJ.phase === Hc.y.Activated && (null === (ZJ = vx) || void 0 === ZJ ? void 0 : ZJ.conn) === JJ.conn ? vx.activated = !0 : JJ.phase === Hc.y.Resumed ? function(JJ) {
        var ZJ, cJ;
        bx = JJ;
        const eJ = qx;
        if (null === eJ || 0 === eJ.heldConn || (null === (ZJ = jP) || void 0 === ZJ ? void 0 : ZJ.conn) !== JJ || !jP.resume || null === px) return;
        console.info(`${QW} the game resumed on conn ${JJ}, waiting for its InitialInfo`);
        const sJ = eJ.heldConn;
        eJ.heldConn = 0, jP.resume = !1, px.conn = JJ, (null === (cJ = tx) || void 0 === cJ ? void 0 : cJ.conn) === sJ && (tx = {
          conn: JJ,
          info: tx.info
        }), BZ.b.apply({
          shopInfo: null,
          _shopVersion: GZ.e
        })
      }(JJ.conn) : JJ.phase === Hc.y.Held ? function(JJ) {
        var ZJ;
        const cJ = qx,
          eJ = null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.pendingHold) && void 0 !== ZJ ? ZJ : null;
        if (null !== cJ && null !== eJ && eJ.conn === JJ) return cJ.pendingHold = null, cJ.heldConn = JJ, bx = 0, console.warn(`${QW} the core holds the game, reconnecting`), void cJ.resume.onDropped(eJ.token);
        if (JJ === bx) {
          bx = 0;
          const ZJ = WP;
          null === ZJ || ZJ.isStopped || (console.info(`${QW} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Hi(ZJ, "close", JJ))
        }
      }(JJ.conn) : JJ.phase === Hc.y.Closed && (null === (cJ = qx) || void 0 === cJ || null === (eJ = cJ.pendingHold) || void 0 === eJ ? void 0 : eJ.conn) === JJ.conn && (qx.heldConn === JJ.conn ? function(JJ) {
        const ZJ = JJ.heldConn,
          cJ = JJ.dropCode;
        wi(JJ, "refused"), console.info(`${QW} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          qi(ZJ, !1), Zi(ZJ, cJ, "", !0)
        }))
      }(qx) : qx.pendingHold = null), JJ.phase !== Hc.y.Held && JJ.phase !== Hc.y.Left && JJ.phase !== Hc.y.Closed || (wx.add(JJ.conn), JJ.conn === Ix && (Ix = 0));
      const PJ = Object.keys(Hc.y).find((ZJ => Hc.y[ZJ] === JJ.phase)),
        xJ = 0 === JJ.code ? "" : ` (code ${JJ.code})`;
      console.info(`${QW} conn ${JJ.conn}: ${null!==PJ&&void 0!==PJ?PJ:JJ.phase}${xJ}, ${Jx} raw messages so far`), (null === (sJ = Fx) || void 0 === sJ ? void 0 : sJ.conn) !== JJ.conn || JJ.phase !== Hc.y.Left && JJ.phase !== Hc.y.Closed || yF(null), Cx !== JJ.conn || JJ.phase !== Hc.y.Left && JJ.phase !== Hc.y.Closed || (Cx = null, null === Fx && null === hx && sn.b.setGame(void 0));
      for (const iJ of [...Mx]) try {
        iJ(JJ.conn, JJ.phase, JJ.code)
      } catch (FJ) {
        (0, vc.j)(FJ, `${QW} a connection listener threw`)
      }
    }
    const oi = 9e4,
      Jh = 1e3;

    function Zh() {
      (0, Cn.n)(), tF.forget(), null === Fx && null === hx || (0, Le.e)(), queueMicrotask((() => {
        try {
          Ih()
        } catch (JJ) {
          console.warn(`${QW} stopping before the reload threw`, JJ)
        }(0, ie.flushCrashReports)(hZ.d).then(hZ.k, hZ.k)
      }))
    }

    function ch() {
      const JJ = WP;
      null === JJ || JJ.isStopped || null === jP || oP || !JJ.hasPendingCommands() || sh(JJ, !1, "budget")
    }

    function eh(JJ) {
      var ZJ;
      const cJ = Fx;
      JJ.persisted || null === cJ || (null === (ZJ = jP) || void 0 === ZJ ? void 0 : ZJ.conn) !== cJ.conn || jP.left || cJ.leave()
    }

    function sh(JJ, ZJ, eJ) {
      let sJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const nJ = oP;
      oP = !0;
      try {
        const nJ = JJ.rings.net.cursor >= lW;
        nJ && "all" !== eJ && !document.hidden && Ah("backlog", `a shown tab's net-in is ${JJ.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(JJ, ZJ, eJ, sJ) {
          var nJ, WJ, PJ, xJ;
          if (IF) return !1;
          if (Vh(JJ, Wh), IF || JJ.isStopped) return !1;
          gh() && yP("modelsIn");
          ji(), rP = performance.now(), Zx = null, cx = !1, (0, yJ.J)(), null === (nJ = zP) || void 0 === nJ || nJ.beforeFrame(), Fs(rP, JJ), (0, yJ.D)(rP, Ph), TP = !0;
          const FJ = ZJ && th();
          let iJ;
          try {
            iJ = JJ.frame(rP, FJ, eJ)
          } finally {
            TP = !1
          }
          if (!iJ) return !1;
          Bx.observe(null !== (WJ = null === (PJ = JJ.lastHeader) || void 0 === PJ ? void 0 : PJ.chunksCancelled) && void 0 !== WJ ? WJ : 0);
          const hJ = JJ.lastFrameKind,
            SJ = (0, xc.d)(hJ);
          (function(JJ) {
            null !== Dn && Dn.afterFrame(performance.now(), JJ)
          })(SJ), null === (xJ = Xx) || void 0 === xJ || xJ.frame(JJ, rP, hJ), ZJ && (iF = SJ);
          SJ && ((0, ec.d)(rP), WF.frame(rP), RF.end());
          if (null !== fx) try {
            fx.frameRan(JJ, rP, performance.now(), hJ)
          } catch (tJ) {
            Ui(tJ)
          }
          "drawn" === hJ && Ch() && function() {
            for (const JJ of [...Sn]) JJ()
          }();
          JJ.forEachNetOut(ph);
          const RJ = jP;
          null !== Zx && (null === RJ || void 0 === RJ ? void 0 : RJ.conn) === Zx && qh(RJ, ZZ.m);
          Rh(JJ),
            function(JJ) {
              const ZJ = 0 !== (JJ.headerWord(ac.H.LoadSteps) & ac.U.JoinPreload);
              ZJ !== Rx && (Rx = ZJ, (0, ie.setCrashAdPreload)(ZJ), (0, ge.R)())
            }(JJ), ZJ && (! function(JJ) {
              var ZJ, eJ, sJ;
              if (null === Fx || !th()) return;
              const nJ = JJ.headerWord(ac.H.LoadSteps);
              null === nF || xF === Fx && !nF.frame(rP, 0 !== (nJ & ac.W.TerrainDrawn)) || (nF = null);
              if (0 === (nJ & ac.U.PlayerBound)) return;
              const WJ = JJ.lastHeader,
                PJ = !Yx || 0 === (null === WJ || void 0 === WJ ? void 0 : WJ.renderPending);
              !JF && PJ && (JF = !0, performance.mark(OW));
              if (xF === Fx) return;
              const xJ = null !== (ZJ = null === WJ || void 0 === WJ ? void 0 : WJ.firstView) && void 0 !== ZJ ? ZJ : Hc.bb.NotYet;
              if (Yx && xJ === Hc.bb.NotYet) return;
              if (ox && (!0 !== (null === (eJ = (0, DJ.f)()) || void 0 === eJ ? void 0 : eJ.isSessionLive) || !PJ)) return;
              var FJ;
              xF = Fx, RF.shown(), Yx && null !== px && function(JJ, ZJ) {
                let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hc.k;
                const eJ = Array.from(ZJ).filter(Hs).slice(0, Es);
                if ("" === JJ || 0 === eJ.length) return;
                const sJ = vs(cJ).filter((ZJ => ZJ.game !== JJ));
                cJ.setItem(As, [{
                  game: JJ,
                  codes: eJ
                }, ...sJ].slice(0, bs))
              }(px.game, null !== (FJ = JJ.firstViewTerrainCodes()) && void 0 !== FJ ? FJ : []);
              const iJ = Fx;
              if (setTimeout((() => {
                  Fx === iJ && (0, CJ.p)()
                }), 0), null === (sJ = KP) || void 0 === sJ || sJ.playable(), function() {
                  clearTimeout(qP), qP = setTimeout((() => {
                    Xi() && dh((JJ => {
                      let {
                        prefetchWorldgenWorker: ZJ
                      } = JJ;
                      ZJ()
                    }))
                  }), UW)
                }(), ox) return;
              ox = !0, WF.shown(), performance.mark(uW), (0, Mn.r)("render") && Promise.all([cJ.e(91), cJ.e(57)]).then((() => cJ(5548))).then((JJ => {
                let {
                  renderDebugPlayable: ZJ
                } = JJ;
                ZJ()
              }), (JJ => {
                console.warn("The render debug topic didn't load", JJ)
              }));
              const hJ = Math.round(performance.now()),
                SJ = JJ.readViewQueuedPrograms();
              null !== SJ && (0, CJ.w)("wasm_view_links", hJ, (0, gJ.tb)(SJ));
              const RJ = null === sF || null === cF ? 0 : Math.max(0, cF - sF),
                tJ = null === sF ? 0 : Math.max(0, hJ - sF),
                pJ = Yx ? JJ.readFirstViewWait(RJ, tJ) : null;
              null !== pJ && (0, CJ.u)(pJ);
              if (Yx && xJ !== Hc.bb.Drawn) {
                const ZJ = xJ === Hc.bb.HeldBackstop ? "held_draws" : "long",
                  {
                    cause: cJ
                  } = hh(JJ);
                if (console.warn(`${QW} playable at ${hJ} ms on the first view's ${ZJ} backstop, ${cJ}: it wasn't drawn whole in time`), (0, CJ.w)("wasm_view_backstop", hJ, `${ZJ}:${cJ}`), "long" === ZJ) {
                  var qJ, jJ;
                  const ZJ = null !== (qJ = null === (jJ = px) || void 0 === jJ ? void 0 : jJ.game) && void 0 !== qJ ? qJ : "";
                  nF = new Ae.d((() => {
                    const {
                      cause: cJ,
                      census: eJ
                    } = hh(JJ);
                    (0, ie.reportFirstViewNoTerrain)(ZJ, cJ, eJ, hP), (0, lZ.v)("noTerrain")
                  }))
                }
              } else console.info(`${QW} playable at ${hJ} ms${Yx?"":" (no renderer)"}`);
              setTimeout(Nx, 0), (0, mZ.e)().catch((JJ => {
                console.error(`${QW} item sprites didn't load, so item particles show the missing texture`, JJ)
              })), ms.b.warm()
            }(JJ), SJ && null !== Fx && 0 !== (JJ.headerWord(ac.H.LoadSteps) & ac.W.MeshLanded) && (FF = Fx), (0, fs.h)(null !== Fx && FF === Fx && xF !== Fx), (0, fs.j)(null !== Fx));
          (0, yc.N)(JJ, {
            worldgen: wP,
            mesh: AP
          }),
          function(JJ) {
            JJ.forEachEvent(hs);
            for (const ZJ of is) try {
              (0, ss.c)(ZJ)
            } catch (tJ) {
              if ((0, vc.h)(tJ)) {
                JJ.crashOn(yc.n, tJ);
                break
              }
              console.error(`${Ws} an input action listener threw`, tJ)
            }
            is.length = 0
          }(JJ), sJ && (0, Pc.d)();
          return !JJ.isStopped
        }(JJ, ZJ, "all" === eJ || nJ, sJ)
      } finally {
        oP = nJ, nJ || (mP = performance.now(), lF())
      }
    }

    function nh(JJ) {
      console.error(`${QW} a frame-start listener threw`, JJ)
    }

    function Wh() {
      var JJ, ZJ, cJ, eJ;
      null === (JJ = VP) || void 0 === JJ || JJ.drain(TW, oW), null === (ZJ = YP) || void 0 === ZJ || ZJ.drain(TW), null === (cJ = uP) || void 0 === cJ || cJ.drain(performance.now()), lx(TW), null === (eJ = dP) || void 0 === eJ || eJ.drain()
    }

    function Ph(JJ) {
      console.error(`${QW} a before-frame listener threw`, JJ)
    }

    function xh(JJ) {
      var ZJ, cJ;
      const eJ = WP;
      if (null === eJ) return;
      if (eJ.isStopped || IF || (0, Cn.d)()) return void WF.shown();
      const sJ = WF.end(JJ, performance.now());
      if (null === sJ) return;
      const {
        cause: nJ,
        census: WJ,
        loadSteps: PJ
      } = hh(eJ), xJ = {
        cause: nJ,
        bound: 0 !== (PJ & ac.U.PlayerBound),
        preload: 0 !== (PJ & ac.U.JoinPreload),
        startupLoaded: th(),
        renderPending: null !== (ZJ = null === (cJ = eJ.lastHeader) || void 0 === cJ ? void 0 : cJ.renderPending) && void 0 !== ZJ ? ZJ : 0,
        wait: eJ.readFirstViewWait(0, 0),
        canvasEmpty: null !== mx && (0, be.e)(mx.canvas)
      };
      xJ.bound && null === xJ.wait && console.warn(`${QW} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ie.reportFirstViewUnshown)(PF, sJ, xJ, WJ, hP), "hidden" !== JJ && "pagehide" !== JJ || (0, ie.flushCrashReports)(hZ.d)
    }

    function Fh() {
      document.hidden ? (SF = !0, xh("hidden")) : WF.pageShown(performance.now())
    }

    function ih() {
      xh(document.hidden ? "hidden" : "pagehide")
    }

    function hh(JJ) {
      const ZJ = (0, DJ.f)(),
        cJ = (0, DJ.t)(),
        eJ = null === ZJ || null === cJ ? null : cJ.readDrawCensus(ZJ.api),
        sJ = JJ.headerWord(ac.H.LoadSteps);
      return {
        cause: (0, Ae.m)(sJ, eJ),
        census: eJ,
        loadSteps: sJ
      }
    }
    const Sh = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function Rh(JJ) {
      var ZJ;
      if (ox) return;
      if (null === cF && th() && (cF = performance.now()), null === Fx || 0 === (JJ.headerWord(ac.H.LoadSteps) & ac.U.PlayerBound) ? sF = null : sF ??= performance.now(), null === hx && null === Fx) return;
      null === cF || eF || (eF = !0, (0, CJ.w)("wasm_startup_loaded", cF));
      let cJ = 0;
      null !== Fx ? cJ = -1 : !0 === (null === (ZJ = vx) || void 0 === ZJ ? void 0 : ZJ.activated) && (cJ = ~ac.W.TerrainDrawn);
      const eJ = JJ.headerWord(ac.H.LoadSteps) & cJ & ~ZF;
      if (0 === eJ) return;
      ZF |= eJ;
      const sJ = performance.now();
      var nJ, WJ, PJ;
      0 !== (eJ & ac.W.PlayerChunk) && (WF.playerChunk(sJ, document.hidden), PF = null !== (nJ = null !== (WJ = null === (PJ = px) || void 0 === PJ ? void 0 : PJ.game) && void 0 !== WJ ? WJ : Sx) && void 0 !== nJ ? nJ : "", (0, ie.warmCrashCounts)());
      for (const [xJ, FJ] of Object.entries(Sh)) 0 !== (eJ & ac.W[xJ]) && (0, CJ.w)(FJ, sJ)
    }

    function Ch() {
      return Yx && th()
    }

    function th() {
      return OP && gh()
    }

    function gh() {
      return null === VP || VP.startupDone
    }

    function ph(JJ, ZJ) {
      const cJ = jP;
      (null === cJ || void 0 === cJ ? void 0 : cJ.conn) === JJ ? qh(cJ, ZJ) : nx++
    }

    function qh(JJ, ZJ) {
      const {
        ws: cJ
      } = JJ;
      return cJ.readyState === WebSocket.OPEN ? (cJ.send(ZJ), !0) : cJ.readyState === WebSocket.CONNECTING && JJ.pendingBytes + ZJ.byteLength <= rW ? (JJ.pending.push(ZJ.slice()), JJ.pendingBytes += ZJ.byteLength, !0) : (nx++, !1)
    }

    function jh() {
      return null !== Fx && Ch()
    }

    function Ih() {
      var JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ;
      IF = !0, hF.stop(), RF.end(), (0, un.endLookDebugTake)(), Dn = null, Ii(), (0, yJ.I)().unlockPointer(), (0, yJ.F)(null), null === (JJ = QP) || void 0 === JJ || JJ(), QP = null, null === (ZJ = (0, DJ.t)()) || void 0 === ZJ || ZJ.followCursorAim(null), (0, Pc.C)(), (0, DJ.d)(), iP.stop(), null === (cJ = Ux) || void 0 === cJ || cJ(), Ux = null, null === (eJ = Tx) || void 0 === eJ || eJ(), Tx = null, null === (sJ = fx) || void 0 === sJ || sJ.stop(), fx = null, (0, Ee.q)(null), null === (nJ = IP) || void 0 === nJ || nJ(), IP = null, null === (WJ = wP) || void 0 === WJ || WJ.stop(), wP = null, null === (PJ = AP) || void 0 === PJ || PJ.stop(), AP = null, null !== (xJ = xP) && void 0 !== xJ && null !== (FJ = xJ.textures) && void 0 !== FJ && FJ.assets && (0, Zn.l)(null), null === (iJ = xP) || void 0 === iJ || iJ.stop(), xP = null, FP = null;
      const pJ = bP;
      bP = null, pJ && (pJ.stop(), Qh(pJ)), null === (hJ = YP) || void 0 === hJ || hJ.dispose(), YP = null, null === (SJ = uP) || void 0 === SJ || SJ.dispose(), uP = null, VP = null, null === (RJ = kP) || void 0 === RJ || RJ(), kP = null, null === (CJ = vP) || void 0 === CJ || CJ(), vP = null, null !== UP && (clearTimeout(UP), UP = null), null === (tJ = zP) || void 0 === tJ || tJ.stop(), zP = null, MF(), sn.b.release(), Si();
      const qJ = dP;
      dP = null;
      try {
        null === qJ || void 0 === qJ || qJ.dispose()
      } catch (jJ) {
        console.warn(`${QW} the sky's images didn't release`, jJ)
      }(0, Xs.i)(null), null === (gJ = sP) || void 0 === gJ || gJ.pagePreviews().endSession(null === (0, dZ.o)())
    }

    function wh(JJ, ZJ) {
      var cJ, eJ;
      const sJ = null !== (cJ = null === (eJ = bP) || void 0 === eJ ? void 0 : eJ.details()) && void 0 !== cJ ? cJ : {},
        nJ = JJ.site === GW || JJ.site === kW || JJ.site === ie.RENDER_RELOAD_SITE || JJ.site === dW ? JJ.error instanceof WebAssembly.RuntimeError || JJ.error instanceof Yc.d : !(0, lc.t)(JJ.error) && (0, yc.L)(JJ);
      nJ && JJ.error instanceof Error && (0, dZ.R)(JJ.error);
      const WJ = nJ || JJ.site === yc.A ? (0, ie.readTrap)(JJ.error) : null,
        PJ = null !== WJ && (0, Qc.g)(WJ.kind, WJ.refusedBytes) ? WJ.refusedBytes : 0,
        xJ = (0, We.n)(),
        FJ = null === EP ? (0, Ds.w)(function() {
          try {
            return (0, dZ.t)().buffer.byteLength
          } catch {
            return 0
          }
        }(), PJ, xJ) : EP.ceilingMayRefuse(PJ, xJ),
        iJ = PJ > 0 && !FJ && di() && !(0, Cn.d)() ? (0, We.o)() : void 0;
      var hJ;
      if (Ih(), (0, Cn.d)()) return tF.releaseNow(), console.warn(`${QW} the session stopped at ${JJ.site} as the page reloads`, JJ.error), void((0, lc.t)(JJ.error) || (null === (hJ = JJ.header) || void 0 === hJ ? void 0 : hJ.lastError) === Hc.G.CoreBusy || (0, ie.reportStoppedCore)(JJ, ZJ, WJ, {
        memoryDetails: sJ,
        memoryStep: iJ
      }));
      (0, ie.showCrash)(JJ, ZJ, WJ, {
        memoryDetails: sJ,
        memoryStep: iJ
      })
    }

    function Lh(JJ) {
      var ZJ, cJ;
      let {
        text: eJ,
        reload: sJ,
        stillBlocked: nJ
      } = JJ;
      if (jF) return;
      jF = !0, (0, ge.cb)(), null === (ZJ = Qx) || void 0 === ZJ || ZJ.abort(), Qx = null, sn.b.release();
      const WJ = gF ? null !== (cJ = eJ.cancel) && void 0 !== cJ ? cJ : "general:back" : null;
      !async function(JJ, ZJ, cJ) {
        let eJ = JJ;
        for (; await vZ(eJ) && ZJ;) {
          if (null === cJ || Sc(!1) || Sc(!0)) return void(0, hZ.k)();
          eJ = cJ
        }
        gF && (0, hZ.h)("/")
      }({
        ...eJ,
        cancel: WJ
      }, sJ, null === nJ ? null : {
        ...nJ,
        cancel: WJ
      })
    }

    function Ah(JJ, ZJ) {
      const cJ = performance.now();
      return !(cJ - ex[JJ] < mW) && (ex[JJ] = cJ, console.warn(`${QW} ${ZJ}`), !0)
    }

    function bh(JJ) {
      const {
        input: ZJ,
        net: cJ,
        worker: eJ
      } = JJ.rings, sJ = JJ.optionsDropped, nJ = ZJ.dropped + sJ + cJ.dropped + eJ.dropped + nx;
      nJ !== sx && Ah("dropped", `${nJ} records dropped so far (input ${ZJ.dropped}, options ${sJ}, net ${cJ.dropped}, worker ${eJ.dropped}, net-out ${nx})`) && (sx = nJ)
    }

    function Eh() {
      var JJ, ZJ;
      const cJ = (0, te.f)();
      if (null === cJ) return null;
      const eJ = (0, we.r)(cJ);
      return {
        ...eJ,
        horizontal: Math.min(eJ.horizontal, null !== (JJ = null === (ZJ = bP) || void 0 === ZJ ? void 0 : ZJ.shedDistanceInUse()) && void 0 !== JJ ? JJ : 1 / 0)
      }
    }
    const Hh = new WeakSet;

    function ah(JJ) {
      var ZJ, cJ;
      return {
        samples: Yx ? rx : null,
        sunShadows: JJ,
        renderDistance: null !== (ZJ = null === (cJ = Eh()) || void 0 === cJ ? void 0 : cJ.horizontal) && void 0 !== ZJ ? ZJ : null
      }
    }

    function vh(JJ) {
      Sx = JJ, (0, ge.R)()
    }

    function zh() {
      var JJ, ZJ, cJ;
      const eJ = Eh();
      return {
        ...null === (JJ = bP) || void 0 === JJ ? void 0 : JJ.pageKillSnapshot(),
        renderDistance: null !== (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ.horizontal) && void 0 !== ZJ ? ZJ : null,
        renderDistanceVertical: null !== (cJ = null === eJ || void 0 === eJ ? void 0 : eJ.vertical) && void 0 !== cJ ? cJ : null,
        chunkCap: HP,
        budgetBasis: aP,
        renderBackend: (0, Cn.y)(),
        adPreload: Rx,
        ...(0, pe.d)(Sx)
      }
    }

    function Qh(JJ) {
      var ZJ;
      console.info(`${QW} wasm memory at the session's end`, JJ.details());
      const {
        wasmMainMiB: cJ,
        wasmWorkersMiB: eJ,
        peakStoredChunks: sJ
      } = JJ.pageKillSnapshot(), nJ = navigator.deviceMemory;
      (0, Dc.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: cJ,
        wasmWorkersMiB: eJ,
        peakStoredChunks: sJ
      }, {
        client: "wasm",
        renderBackend: null !== (ZJ = (0, Cn.y)()) && void 0 !== ZJ ? ZJ : "none",
        os: (0, qe.getOperatingSystem)(),
        deviceMemory: String(null !== nJ && void 0 !== nJ ? nJ : "unreported")
      })
    }

    function Vh(JJ, ZJ) {
      if (!JJ.isStopped) try {
        ZJ()
      } catch (cJ) {
        JJ.crash(yc.C, cJ)
      }
    }

    function Gh() {
      return LP ??= cJ.e(84).then((() => cJ(55309))).catch((JJ => {
        throw LP = null, JJ
      })), LP
    }
    async function kh() {
      const {
        createWorldgenWorker: JJ,
        worldgenWorkerReady: ZJ
      } = await Gh();
      return await ZJ(), JJ
    }

    function dh(JJ) {
      var ZJ;
      null === (ZJ = LP) || void 0 === ZJ || ZJ.then(JJ, (() => {}))
    }

    function Mh() {
      return performance.now() - Math.max(mP, fP) >= fW
    }

    function Yh(JJ) {
      const ZJ = document.hidden || XP ? "all" : "budget";
      XP = !0;
      const cJ = sh(JJ, !1, ZJ);
      var eJ;
      cJ && (bh(JJ), null === (eJ = bP) || void 0 === eJ || eJ.afterFrame());
      return cJ
    }

    function uh(JJ) {
      JJ.isStopped || 0 === JJ.rings.net.cursor || Mh() && !Yh(JJ) || JJ.rings.net.cursor > 0 && performance.now() - fP >= fW / 2 && function(JJ) {
        UP ??= setTimeout((() => {
          UP = null, uh(JJ)
        }), fW)
      }(JJ)
    }

    function Oh(JJ, ZJ) {
      return async function(JJ, ZJ, cJ) {
        let {
          stop: eJ,
          stillWanted: sJ,
          beforeReload: nJ
        } = cJ;
        const WJ = await (0, Ls.n)(JJ, {
          stillWanted: sJ,
          beforeReload: async () => {
            eJ(), await Promise.all([(0, ie.flushCrashReports)(hZ.d), null === nJ || void 0 === nJ ? void 0 : nJ()])
          },
          reload: hZ.k
        });
        return WJ || ZJ(), WJ
      }(JJ, ZJ, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Ih
      })
    }
    let Kh = !1;

    function lh() {
      return Kh = !0, async function(JJ, ZJ, eJ) {
        const {
          gamePackSource: sJ
        } = await cJ.e(132).then((() => cJ(43023)));
        await Bi.packStep(JJ, ((cJ, eJ) => cJ.packForGame(JJ, sJ(ZJ), eJ)), eJ)
      }(...arguments)
    }

    function Nh(JJ) {
      ! function(JJ, ZJ) {
        JJ((JJ => {
          null === JJ || void 0 === JJ || JJ.subscribe((JJ => {
            let {
              pack: cJ,
              gameSource: eJ
            } = JJ;
            ZJ(null === eJ || null === cJ ? null : {
              pack: cJ,
              source: "" === eJ ? null : eJ
            })
          }))
        }))
      }(Ni, JJ)
    }
    let yh = !1,
      Dh = null,
      Bh = !1,
      rh = !1;

    function mh() {
      var JJ;
      yh || (yh = !0, HZ = (JJ, ZJ) => (0, pZ.t)(qZ.d.get().getCurrentLanguageCode(), JJ, ZJ), aF("play", FZ), (0, SJ.l)(new WS), PJ.gameBridge.attach(oJ), JS().catch((() => {})), (0, DJ.u)((JJ => {
        wZ(JJ.setTextHost)
      })), JJ = Uh, Vx.add(JJ), function(JJ) {
        for (const ZJ of lP) JJ(ZJ);
        NP.add(JJ)
      }((JJ => {
        Xh(fh[JJ])
      })))
    }
    const fh = {
      booted: nJ.j.INITIALISE_NOA,
      texturesIn: nJ.j.REGISTRATION,
      modelsIn: nJ.j.SETUP_LIFEFORMS
    };

    function Xh(JJ) {
      xJ.j.ph("matchmakeAndPlayStepCompleted", {
        step: JJ,
        totalSubSteps: 1
      })
    }

    function Uh(JJ) {
      if (!Bh) return;
      const {
        gameNameWithVariation: ZJ,
        lobbyName: cJ
      } = (0, SJ.b)();
      if (JJ.code === eJ.e.serverUpdating.code) return (new WS).leaveLive(), void oh(ZJ, cJ);
      uJ.b.leftGame(ZJ, JJ.code), xJ.j.ph("unwantedLeftGame", {
        reason: Th(JJ),
        requiresRefresh: JJ.requiresRefresh,
        canReconnect: null !== JJ.reconnect,
        automaticallyReconnect: JJ.reconnecting,
        canPlayAgain: JJ.canPlayAgain,
        gameNameWithVariation: ZJ,
        lobbyName: cJ
      }), (new WS).leaveLive()
    }

    function Th(JJ) {
      return null !== JJ.reasonKey ? {
        translationKey: JJ.reasonKey
      } : "gameOrPluginKick" === JJ.name ? (0, zZ.e)(JJ.reason) : `You have disconnected from the server.\n${JJ.reason}`
    }

    function oh(JJ, ZJ) {
      var eJ;
      eJ = (0, FJ.B)(JJ, ZJ), Promise.resolve().then((() => cJ(1610))).then((JJ => {
        let {
          navigatePreserveSearch: ZJ
        } = JJ;
        ZJ(eJ)
      })).catch((JJ => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", JJ), (0, hZ.h)(eJ)
      }))
    }

    function JS() {
      return Dh ??= Promise.all([cJ.e(85), cJ.e(89), cJ.e(86), cJ.e(87), cJ.e(88), cJ.e(105), cJ.e(102), cJ.e(307), cJ.e(127), cJ.e(281), cJ.e(255), cJ.e(247), cJ.e(55)]).then((() => cJ(42981))).then((JJ => {
        try {
          JJ.attachPlayGameSources()
        } catch (ZJ) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", ZJ),
            function(JJ) {
              tP.then((ZJ => {
                null === ZJ || ZJ.isStopped || IF ? console.warn(`${QW} the play sources threw as they attached, after the client stopped`, JJ) : wh({
                  site: dW,
                  error: JJ,
                  header: null
                }, hP)
              }))
            }(ZJ), ZJ
        }
      }), (JJ => {
        throw Dh = null, new DJ.b(JJ)
      })), Dh
    }
    async function ZS(JJ, ZJ) {
      mh(), Kh = !0, Bh = !0;
      let cJ = {
          place: JJ.place,
          matchedAt: JJ.matchedAt
        },
        WJ = JJ.place.gameNameWithVariation;
      const PJ = (0, hJ.h)();
      let xJ = null;
      const FJ = await VF({
        matchmake: async () => {
          let ZJ = cJ;
          if (cJ = null, null === ZJ) {
            const cJ = await JJ.rematch();
            if (cJ.isError()) throw xJ = cJ.asError().forward(), new Error(cJ.asError().message);
            ZJ = {
              place: cJ.getValue(),
              matchedAt: performance.now()
            }
          }
          WJ = ZJ.place.gameNameWithVariation, await (0, tJ.c)();
          return {
            target: await (0, eZ.g)(JJ.userContext, ZJ.place, yi(), PJ),
            matchedAt: ZJ.matchedAt,
            freshMs: eZ.c
          }
        },
        pageReady: JS,
        onFailure: (JJ, ZJ) => {
          null === xJ && function(JJ, ZJ) {
            (0, ie.reportPageJoinFailure)(JJ, hP, ZJ)
          }(JJ, {
            sinceJoinStartMs: ZJ,
            game: WJ
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => JJ.userContext.invalidateTrafficCode(),
        signal: ZJ
      });
      switch (FJ.kind) {
        case "joined":
          if (PJ) {
            setTimeout((() => {
              kJ.ready()
            }), 0);
            const {
              game: JJ
            } = FJ;
            (0, hJ.q)((() => {
              JJ.endJoinAd() && ((0, CJ.q)(), kJ.adEnded())
            }))
          }
          return rh || (rh = !0, (0, MJ.c)()), Bh ? (Xh(nJ.j.CONNECT_TO_GAME_SERVER), Xh(nJ.j.SHADER_PACK), function() {
            var JJ, ZJ;
            return null !== (JJ = null === (ZJ = KP) || void 0 === ZJ ? void 0 : ZJ.runsInJoinedGame()) && void 0 !== JJ && JJ
          }() && (0, dJ.c)(JJ.userContext, WJ).catch((JJ => {
            console.error("Failed to report the shader pack session", JJ)
          })), function() {
            const JJ = function() {
              var JJ, ZJ;
              return null !== (JJ = null === (ZJ = KP) || void 0 === ZJ ? void 0 : ZJ.couldntRunInJoinedGame()) && void 0 !== JJ ? JJ : null
            }();
            null !== JJ && (0, dJ.b)(JJ)
          }(), sJ.b.value(void 0)) : nS("The server ended the game as it joined");
        case "failed":
          if (!FJ.reloading) {
            if (null !== xJ) return xJ;
            if ((FJ.error instanceof ZZ.o || FJ.error instanceof ZZ.b) && FJ.error.code === eJ.e.serverUpdating.code) {
              if (ZJ.aborted) return nS("Left the game while it loaded");
              const {
                gameNameWithVariation: JJ,
                lobbyName: cJ
              } = (0, SJ.b)();
              return oh(JJ, cJ), nS("The server is updating")
            }
            return FJ.error instanceof iZ.e ? sJ.b.errorWithCode(FJ.error.messageKey, nJ.j.SHADER_PACK, {
              severity: "medium"
            }) : sJ.b.errorWithCode(function(JJ) {
              if (JJ instanceof ZZ.z || JJ instanceof lJ.d) return JJ.message;
              if (cS(JJ)) return (0, JZ.h)(JJ.code, JJ.serverText);
              return JZ.d
            }(FJ.error), nJ.j.CONNECT_TO_GAME_SERVER, {
              error: eS(FJ.error) ? FJ.error : void 0,
              severity: sS(FJ.error),
              gameServerUnreachable: (0, cZ.d)(FJ.error),
              joinFailure: (0, cZ.j)(FJ.error),
              rematch: (0, OJ.b)(FJ.error),
              gameRefused: (0, KJ.b)(FJ.error)
            })
          }
          return nS("Reloading into the new build");
        case "stopped":
          return nS("The game client stopped, and shows why");
        case "QJ":
          return nS("Left the game while it loaded")
      }
    }

    function cS(JJ) {
      return JJ instanceof ZZ.o || JJ instanceof ZZ.b && "attach" !== JJ.stage
    }

    function eS(JJ) {
      return !(JJ instanceof ZZ.z) && !cS(JJ) && void 0 === (0, cZ.d)(JJ)
    }

    function sS(JJ) {
      return cS(JJ) ? JJ instanceof ZZ.b && (0, JZ.g)(JJ.code).requiresRefresh ? "medium" : "low" : eS(JJ) || JJ instanceof ZZ.z ? "medium" : "low"
    }

    function nS(JJ) {
      return sJ.b.errorWithCode(JJ, nJ.j.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        QJ: !0
      })
    }
    class WS {
      leave(JJ) {
        if ((0, NJ.d)()) {
          var ZJ, cJ;
          if ((0, WJ.c)()) return;
          (0, RJ.e)(!0 === (null === (ZJ = (0, NJ.k)()) || void 0 === ZJ || null === (cJ = ZJ.currentViewer) || void 0 === cJ ? void 0 : cJ.unsavedChanges), JJ)
        } else this.leaveLive()
      }
      leaveLive() {
        var JJ;
        Kh && (null === (JJ = yi()) || void 0 === JJ || JJ.endGamePack());
        if (!Bh) return;
        Bh = !1, (0, YJ.i)();
        try {
          var ZJ;
          null === (ZJ = (0, DJ.t)()) || void 0 === ZJ || ZJ.clearWasmCameraScreen()
        } catch (eJ) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", eJ)
        }
        const {
          gameNameWithVariation: cJ
        } = (0, SJ.b)();
        try {
          rF()
        } finally {
          (0, SJ.p)({
            websocketUrl: null
          }), xJ.j.ph("leaveGame", {
            gameNameWithVariation: cJ
          }), (0, iJ.R)()
        }
      }
      isReplay() {
        return (0, NJ.d)()
      }
    }
  },
  42911: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ,
      f: () => eJ,
      i: () => PJ,
      k: () => WJ
    });
    const eJ = 12e4,
      sJ = 3e4,
      nJ = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: JJ => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", JJ), () => {
          document.removeEventListener("visibilitychange", JJ)
        })
      };

    function WJ(JJ) {
      return `it sent no start within ${Math.round(JJ)} ms`
    }
    class PJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nJ;
        this.timeoutMs = JJ, this.onTimeout = ZJ, this.now = cJ, this.visibility = eJ, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = eJ.listen((() => {
          this.onVisibility()
        })), eJ.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const JJ = this.step;
        return null === JJ ? 0 : Math.min(this.now() - JJ.at, JJ.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const JJ = this.timeoutMs - this.counted;
        if (JJ <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const ZJ = Math.min(JJ, 5e3);
        this.step = {
          at: this.now(),
          ms: ZJ
        }, this.arm(ZJ, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(JJ, ZJ) {
        this.timer = setTimeout((() => {
          this.timer = null, ZJ()
        }), JJ)
      }
    }
  },
  41381: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ
    });
    var eJ = cJ(378),
      sJ = cJ(1084);
    const nJ = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      WJ = new Set(["creativeFlat", "skyGrid"]);

    function PJ(JJ) {
      const ZJ = (0, eJ.cc)(JJ);
      return "greenville" === ZJ ? !(0, eJ._b)(JJ) : "classic" !== ZJ ? nJ.has(ZJ) : !(0, sJ.k)(JJ) && !WJ.has((0, eJ._b)(JJ))
    }
  },
  39235: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return "string" !== typeof JJ || 2 !== JJ.length && ":" !== JJ[2] ? null : JJ[0] + JJ[1]
    }
    cJ.d(ZJ, {
      c: () => gJ,
      e: () => LJ,
      g: () => wJ,
      h: () => AJ,
      i: () => PJ,
      j: () => WJ,
      n: () => nJ,
      q: () => xJ,
      t: () => pJ,
      u: () => tJ
    });
    const sJ = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function nJ(JJ) {
      if (function(JJ) {
          for (let ZJ = 0; ZJ < sJ.length; ZJ++)
            if (JJ === sJ[ZJ]) return !0;
          return !1
        }(JJ)) return !1;
      const ZJ = eJ(JJ);
      return "op" === ZJ || "ep" === ZJ || "wi" === ZJ || "pp" === ZJ || "fp:call" === JJ || "fp:t" === JJ
    }

    function WJ(JJ) {
      return "fp" === eJ(JJ) && !nJ(JJ)
    }

    function PJ(JJ) {
      if ("string" !== typeof JJ) return !1;
      return "o" === JJ[0] && "p" === JJ[1] && (2 === JJ.length || ":" === JJ[2]) || "fp:call" === JJ || "2" === JJ || "t" === JJ || "a" === JJ
    }

    function xJ(JJ, ZJ) {
      return `~${function(JJ){return JJ.length<2?JJ:":"===JJ[1]?JJ[0]:JJ[0]+JJ[1]}(ZJ)}~${JJ}`
    }
    const FJ = 200;

    function iJ(JJ) {
      let ZJ = JJ.length - 1;
      for (let cJ = 0; cJ < 2; cJ++) {
        const cJ = ZJ;
        for (; ZJ >= 0 && JJ[ZJ] >= "0" && JJ[ZJ] <= "9";) ZJ--;
        if (ZJ < 0 || ZJ === cJ || ":" !== JJ[ZJ]) return -1;
        ZJ--
      }
      return ZJ + 1
    }

    function hJ(JJ) {
      return "unknown" === JJ || iJ(JJ) >= 0
    }

    function SJ(JJ, ZJ) {
      return JJ[ZJ] >= "\ud800" && JJ[ZJ] <= "\udbff" && ZJ + 1 < JJ.length && JJ[ZJ + 1] >= "\udc00" && JJ[ZJ + 1] <= "\udfff" ? 2 : 1
    }

    function RJ(JJ, ZJ, cJ) {
      return 2 === cJ ? 4 : JJ[ZJ] <= "\x7f" ? 1 : JJ[ZJ] <= "\u07ff" ? 2 : 3
    }

    function CJ(JJ, ZJ, cJ) {
      let eJ = 0;
      for (; eJ < ZJ;) {
        const ZJ = SJ(JJ, eJ),
          sJ = RJ(JJ, eJ, ZJ);
        if (sJ > cJ) break;
        cJ -= sJ, eJ += ZJ
      }
      return eJ
    }

    function tJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof JJ || JJ.length > FJ || !hJ(JJ)) return "t";
      let cJ = 2;
      for (let PJ = 0; PJ < JJ.length;) {
        const ZJ = SJ(JJ, PJ);
        cJ += RJ(JJ, PJ, ZJ), PJ += ZJ
      }
      if (cJ <= ZJ) return `t ${JJ}`;
      const eJ = iJ(JJ),
        sJ = ZJ - 2 - (JJ.length - eJ);
      if (sJ < 0) return "t";
      const nJ = CJ(JJ, eJ, sJ);
      let WJ = "t ";
      for (let PJ = 0; PJ < nJ; PJ++) WJ += JJ[PJ];
      for (let PJ = eJ; PJ < JJ.length; PJ++) WJ += JJ[PJ];
      return WJ
    }
    const gJ = 62;

    function pJ(JJ) {
      let ZJ = "so:";
      const cJ = CJ(JJ, JJ.length, gJ - ZJ.length);
      for (let eJ = 0; eJ < cJ; eJ++) ZJ += JJ[eJ];
      return ZJ
    }
    const qJ = "BABYLON ",
      jJ = "DECODE ",
      IJ = "BABYLON@ ";

    function wJ(JJ) {
      return pJ(qJ + JJ)
    }

    function LJ(JJ, ZJ) {
      return pJ(IJ + JJ + " " + ZJ)
    }

    function AJ(JJ) {
      return pJ(jJ + JJ)
    }
  },
  42856: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ
    });
    const eJ = {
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
  40315: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(2407);
    const sJ = ["none", "idle", "now"];

    function nJ() {
      const JJ = () => (0, eJ.D)();
      return {
        memoryBytes: () => (0, eJ.t)().buffer.byteLength,
        reserveUpFront: ZJ => JJ().cS(ZJ),
        reserveAhead: ZJ => JJ().ZS(ZJ),
        setCeiling: ZJ => {
          JJ().eS(ZJ)
        },
        lowWater: () => sJ[JJ().oh()] ?? "none",
        stats: () => function(JJ) {
          const ZJ = new Uint32Array((0, eJ.t)().buffer, JJ, 17),
            cJ = JJ => ZJ[JJ] ?? 0,
            sJ = JJ => ({
              upFront: cJ(JJ),
              ahead: cJ(JJ + 1),
              onDemandInFrame: cJ(JJ + 2),
              onDemand: cJ(JJ + 3)
            });
          return {
            memoryBytes: cJ(0),
            initialBytes: cJ(1),
            liveBytes: cJ(2),
            peakLiveBytes: cJ(3),
            headroomBytes: cJ(4),
            unusedBytes: cJ(5),
            ceilingBytes: cJ(6),
            reservesRefused: cJ(7),
            grows: sJ(8),
            grownBytes: sJ(12),
            allocationsRefused: cJ(16)
          }
        }(JJ().sS()),
        takeBallast: () => JJ().nS(),
        takePressure: () => JJ().WS()
      }
    }
  },
  6045: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      g: () => WJ,
      j: () => eJ,
      k: () => tJ,
      l: () => hJ,
      n: () => sJ,
      o: () => nJ,
      q: () => FJ,
      r: () => iJ,
      t: () => SJ
    });
    const eJ = 5;

    function sJ(JJ) {
      return JJ === eJ
    }

    function nJ(JJ) {
      return [...JJ.features]
    }
    const WJ = 262144,
      PJ = 256,
      xJ = 256;

    function FJ(JJ) {
      if ("object" !== typeof JJ || null === JJ || Array.isArray(JJ)) return "The pack has no files.";
      const ZJ = [];
      for (const [cJ, eJ] of Object.entries(JJ)) {
        if ("string" !== typeof eJ) return `${cJ} isn't text.`;
        ZJ.push({
          path: cJ,
          source: eJ
        })
      }
      return ZJ.sort(((JJ, ZJ) => hJ(JJ.path, ZJ.path))),
        function(JJ) {
          if (0 === JJ.length) return "The pack has no .wgsl files.";
          if (JJ.length > PJ) return `The pack has more than ${PJ} .wgsl files.`;
          const ZJ = new Set;
          for (const {
              path: cJ
            }
            of JJ) {
            const JJ = RJ(cJ);
            if (null !== JJ) return JJ;
            if (ZJ.has(cJ)) return `The pack has two files at ${cJ}.`;
            ZJ.add(cJ)
          }
          return SJ(JJ) > WJ ? `The pack's .wgsl files are over ${WJ/1024} KB in total.` : null
        }(ZJ) ?? ZJ
    }

    function iJ(JJ) {
      const ZJ = {};
      for (const cJ of JJ) ZJ[cJ.path] = cJ.source;
      return ZJ
    }

    function hJ(JJ, ZJ) {
      return JJ < ZJ ? -1 : JJ > ZJ ? 1 : 0
    }

    function SJ(JJ) {
      const ZJ = new TextEncoder;
      let cJ = 0;
      for (const {
          source: eJ
        }
        of JJ) cJ += ZJ.encode(eJ).byteLength;
      return cJ
    }

    function RJ(JJ) {
      if (!JJ.toLowerCase().endsWith(".wgsl")) return `${JJ} isn't a .wgsl file.`;
      if (JJ.length > xJ) return `A file path is over ${xJ} characters.`;
      if (JJ.includes("\\") || /[\u0000-\u001f]/.test(JJ)) return `${JJ} isn't a valid file path.`;
      return JJ.split("/").some((JJ => "" === JJ || "." === JJ || ".." === JJ)) ? `${JJ} isn't a valid file path.` : null
    }
    const CJ = /^(.*)\[rot\[([1-4])$/;

    function tJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const eJ = new Map;
      ZJ.forEach(((JJ, ZJ) => {
        let {
          numAnimStates: cJ,
          animStartIdx: sJ
        } = JJ;
        for (let nJ = 1; nJ < cJ; nJ++) eJ.set(sJ + nJ - 1, ZJ)
      }));
      const sJ = Object.entries(JJ),
        nJ = new Map;
      for (const [tJ, gJ] of sJ) {
        const JJ = CJ.exec(tJ);
        "1" === JJ?.[2] && nJ.set(JJ[1], gJ + 1)
      }
      const WJ = JJ => {
          const ZJ = CJ.exec(JJ);
          return ZJ && nJ.has(ZJ[1]) ? {
            root: ZJ[1],
            rotation: Number(ZJ[2]) - 1
          } : null
        },
        PJ = new Set(sJ.map((JJ => {
          let [ZJ] = JJ;
          return WJ(ZJ)?.root ?? ZJ
        }))),
        xJ = (JJ, cJ) => {
          const eJ = JJ.replace(/_?0$/, "");
          return (ZJ[cJ]?.numAnimStates ?? 0) > 1 && !PJ.has(eJ) ? eJ : JJ
        },
        FJ = new Map;
      for (const [CJ, tJ] of sJ) FJ.set(tJ, xJ(WJ(CJ)?.root ?? CJ, tJ));
      const iJ = sJ.reduce(((JJ, ZJ) => {
          let [, cJ] = ZJ;
          return Math.max(JJ, cJ + 1)
        }), 0),
        hJ = Array.from({
          length: iJ
        }, ((JJ, ZJ) => ({
          id: ZJ + 1,
          rotation: 0
        }))),
        SJ = new Map,
        RJ = new Map;
      for (const [CJ, tJ] of sJ) {
        const JJ = WJ(CJ),
          ZJ = eJ.get(tJ);
        if (void 0 !== ZJ) {
          const cJ = FJ.get(ZJ);
          RJ.set(CJ, {
            name: CJ,
            texture: cJ,
            kind: "frame"
          }), JJ && !RJ.has(JJ.root) && RJ.set(JJ.root, {
            name: JJ.root,
            texture: cJ,
            kind: "frame"
          });
          continue
        }
        const cJ = FJ.get(tJ),
          sJ = JJ?.root ?? CJ;
        if (cJ !== sJ && RJ.set(sJ, {
            name: sJ,
            texture: cJ,
            kind: "frame"
          }), JJ) {
          const ZJ = nJ.get(JJ.root);
          hJ[tJ] = {
            id: ZJ,
            rotation: JJ.rotation
          }, SJ.set(cJ, ZJ), RJ.set(CJ, {
            name: CJ,
            texture: cJ,
            kind: "rotation"
          })
        } else SJ.set(cJ, tJ + 1)
      }
      for (const CJ of SJ.keys()) RJ.delete(CJ);
      for (const [CJ, tJ] of cJ) {
        const JJ = SJ.get(tJ);
        void 0 === JJ || SJ.has(CJ) || (SJ.set(CJ, JJ), RJ.delete(CJ))
      }
      return {
        named: [...SJ].sort(((JJ, ZJ) => {
          let [cJ] = JJ, [eJ] = ZJ;
          return cJ < eJ ? -1 : cJ > eJ ? 1 : 0
        })).map((JJ => {
          let [ZJ, cJ] = JJ;
          return {
            name: ZJ,
            id: cJ
          }
        })),
        aliases: [...RJ.values()],
        layers: hJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);