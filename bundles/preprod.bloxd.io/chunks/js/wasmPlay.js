export const id = 83;
export const ids = [83];
export const modules = {
  42866: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF,
      h: () => sF
    });
    const KF = "The world isn't loaded, so no blocks can be seen.",
      sF = "The world isn't loaded, so nothing in it can be seen."
  },
  6345: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF
    });
    var KF = IF(26),
      sF = IF(34),
      AF = IF(1496),
      uF = IF(4290);
    const iF = 3e4,
      bF = 1e3;

    function oF() {
      return "visible" === document.visibilityState && "inGame" === KF.c.get("gameState") && (0, AF.v)()
    }

    function rF(FF, cF) {
      (0, uF.r)() || function(FF, cF, IF) {
        let KF = 0;
        const sF = setInterval((() => {
          cF() && (KF += bF, KF >= FF && (clearInterval(sF), IF()))
        }), bF)
      }(iF, oF, (() => {
        cF().then((() => {
          FF(`saved for the player after ${iF/1e3} s of play`), (0, uF.D)(), sF.k.YG("chat", {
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
  36263: (FF, cF, IF) => {
    function KF(FF, cF) {
      return 0 === FF.length ? 0 : FF[Math.min(FF.length - 1, Math.floor(cF * FF.length))]
    }

    function sF(FF) {
      return FF.toFixed(1)
    }
    IF.d(cF, {
      e: () => sF,
      i: () => KF
    })
  },
  40925: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF,
      g: () => rF,
      k: () => tF,
      m: () => VF,
      p: () => SF
    });
    var KF = IF(6345),
      sF = IF(36263),
      AF = IF(4290);
    const uF = 20,
      iF = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function bF(FF) {
      return [...FF].sort(((FF, cF) => FF - cF))
    }
    const oF = [];

    function rF(FF, cF, IF) {
      return `${FF},${cF},${IF}`
    }
    class GF {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(FF, cF) {
        var IF;
        const KF = null !== (IF = this.pending.get(FF)) && void 0 !== IF ? IF : [];
        KF.push({
          editAt: cF,
          meshJobId: 0
        }), this.pending.set(FF, KF)
      }
      frame(FF) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, FF - this.lastFrameAt)), this.lastFrameAt = FF, this.frames++, FF - this.windowStart >= 1e3 && this.summarise(FF)
      }
      sent(FF, cF, IF, KF, sF, AF, uF) {
        this.jobs.set(cF, {
          sentAt: uF,
          receivedAt: 0,
          ahead: IF,
          inFlight: KF,
          capacity: sF,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, IF), this.maxCapacity = Math.max(this.maxCapacity, sF);
        for (const bF of null !== (iF = this.pending.get(FF)) && void 0 !== iF ? iF : []) {
          var iF;
          AF.includes(bF.meshJobId) || (bF.meshJobId = cF)
        }
      }
      received(FF, cF, IF) {
        const KF = this.jobs.get(FF);
        void 0 !== KF && (this.roundTrips.push(IF - KF.sentAt), KF.receivedAt = IF, KF.jobMs = cF)
      }
      failed(FF) {
        this.jobs.delete(FF)
      }
      reassign(FF, cF, IF) {
        this.jobs.delete(cF);
        for (const sF of null !== (KF = this.pending.get(FF)) && void 0 !== KF ? KF : []) {
          var KF;
          sF.meshJobId === cF && (sF.meshJobId = IF)
        }
      }
      applied(FF, cF, IF) {
        const KF = this.jobs.get(cF);
        this.jobs.delete(cF), void 0 !== KF && this.show(FF, KF, IF, (FF => FF.meshJobId === cF))
      }
      emptied(FF, cF) {
        const IF = {
          sentAt: cF,
          receivedAt: cF,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(FF, IF, cF, (() => !0))
      }
      show(FF, cF, IF, KF) {
        const sF = this.pending.get(FF);
        if (!sF) return;
        const AF = sF.filter((sF => !KF(sF) || (this.record(FF, sF.editAt, cF, IF), !1)));
        AF.length > 0 ? this.pending.set(FF, AF) : this.pending.delete(FF)
      }
      MG(FF) {
        this.reported += FF, this === QF && this.reported >= uF && null !== YF && (YF(), YF = null)
      }
      record(FF, cF, IF, KF) {
        const sF = {
          totalMs: KF - cF,
          slotMs: IF.sentAt - cF,
          workerMs: IF.receivedAt - IF.sentAt,
          applyMs: KF - IF.receivedAt,
          ahead: IF.ahead,
          inFlight: IF.inFlight,
          capacity: IF.capacity,
          jobMs: IF.jobMs
        };
        if (this.edits[this.nextEdit] = sF, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(sF.totalMs), this.MG(1), sF.totalMs < 100 || ++this.outliers > 5) return;
        const uF = FF => Math.round(FF);
        (0, AF.i)("remesh", `slow edit (${FF}) shown in ${uF(sF.totalMs)} ms: slot ${uF(sF.slotMs)}, worker ${uF(sF.workerMs)} (${sF.ahead} ahead, ${sF.inFlight}/${sF.capacity} in flight; job ${uF(sF.jobMs)}), apply ${uF(sF.applyMs)}`)
      }
      summarise(FF) {
        const cF = (FF - this.windowStart) / 1e3;
        for (const [IF, KF] of this.pending) {
          const cF = KF.filter((cF => FF - cF.editAt <= 1e4));
          this.gaveUp += KF.length - cF.length, this.MG(KF.length - cF.length), cF.length > 0 ? this.pending.set(IF, cF) : this.pending.delete(IF)
        }
        for (const [IF, KF] of this.jobs) FF - KF.sentAt > (KF.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(IF);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const FF = bF(this.roundTrips),
            IF = bF(this.windowEdits),
            KF = Math.max(0, this.outliers - 5);
          (0, AF.i)("remesh", `${Math.round(this.frames/cF)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,sF.i)(FF,.5))} max ${Math.round((0,sF.i)(FF,1))} ms | ${IF.length} edits shown, p50 ${Math.round((0,sF.i)(IF,.5))} max ${Math.round((0,sF.i)(IF,1))} ms${KF>0?`, ${KF} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = FF, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const FF = iF.map((FF => {
          const cF = bF(this.edits.map((cF => cF[FF])));
          return `${FF}: p50 ${Math.round((0,sF.i)(cF,.5))} p90 ${Math.round((0,sF.i)(cF,.9))} max ${Math.round((0,sF.i)(cF,1))}`
        }));
        return [`${this.edits.length} edits`, ...FF].join("\n")
      }
      dump() {
        const FF = this.edits.map((FF => iF.map((cF => Math.round(10 * FF[cF]) / 10)).join(",")));
        return [this.stats(), iF.join(","), ...FF].join("\n")
      }
    }
    class kF {
      constructor(FF, cF) {
        this.log = FF, this.Nk = cF
      }
      edit(FF, cF, IF) {
        const [KF, sF, AF] = this.Nk.NG.IuF(FF, cF, IF), uF = this.Nk.NG.lz.Oz(KF, sF, AF);
        uF && uF.Xz && this.log.edit(rF(KF, sF, AF), performance.now())
      }
      sent(FF, cF, IF, KF, sF) {
        this.log.sent(rF(FF.i, FF.j, FF.k), cF, IF, KF, sF, oF, performance.now())
      }
      received(FF) {
        this.log.received(FF.meshJobId, FF.jobMs, performance.now())
      }
      failed(FF) {
        this.log.failed(FF)
      }
      applied(FF, cF) {
        this.log.applied(rF(FF.i, FF.j, FF.k), cF, performance.now())
      }
    }
    let QF = null,
      YF = null,
      zF = !1,
      BF = null;

    function JF() {
      return new Promise((FF => {
        null !== QF && QF.reported >= uF ? FF() : YF = FF
      }))
    }

    function SF() {
      const FF = new GF;
      return QF = FF, (0, AF.f)("remesh", (() => FF.dump())), (0, AF.c)("remeshStats", (() => {
        console.log(FF.stats())
      })), zF || (zF = !0, (0, KF.e)((FF => {
        (0, AF.i)("remesh", FF)
      }), JF)), FF
    }

    function VF(FF) {
      const cF = SF();
      BF = new kF(cF, FF), FF.sL.meshProbe = BF, FF.on("beforeRender", (() => {
        cF.frame(performance.now())
      }))
    }

    function tF(FF, cF, IF) {
      var KF;
      null === (KF = BF) || void 0 === KF || KF.edit(FF, cF, IF)
    }
  },
  36544: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    const KF = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      sF = {
        ...KF,
        radius: 33,
        target: [0, 3.9, 0]
      },
      AF = {
        player: KF,
        store: sF,
        showcase: {
          ...sF,
          target: [0, 1.9, 0]
        }
      }
  },
  36296: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    const KF = new Set(["chunkBorders"])
  },
  39793: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      f: () => KF
    });
    const KF = 3,
      sF = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  36538: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF.d,
      g: () => AF,
      j: () => oF
    });
    var KF = IF(1826),
      sF = IF(36544);

    function AF(FF) {
      var cF;
      return {
        ...sF.d.store,
        yaw: sF.d.store.yaw + (null !== (cF = KF.c[FF].previewYaw) && void 0 !== cF ? cF : 0)
      }
    }

    function uF(FF, cF) {
      FF instanceof Promise ? FF.then(cF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : cF(FF)
    }
    class iF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var cF;
        this.view = FF, null === (cF = this.opened) || void 0 === cF || cF.show(FF)
      }
      resize(FF, cF) {
        var IF;
        this.size = {
          width: FF,
          height: cF
        }, null === (IF = this.opened) || void 0 === IF || IF.resize(FF, cF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class bF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), uF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, cF;
        return null !== (FF = null === (cF = this.opened) || void 0 === cF ? void 0 : cF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, cF) {
        var IF;
        null === (IF = this.opened) || void 0 === IF || IF.setCosmetic(FF, cF)
      }
      setNametag(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.setNametag(FF)
      }
      playEmote(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.playEmote(FF)
      }
      setOrbit(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      async untilDrawn(FF) {
        var cF;
        await this.ready, await (null === (cF = this.opened) || void 0 === cF ? void 0 : cF.untilDrawn(FF))
      }
      resize() {
        for (var FF, cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        this.size = IF, null === (FF = this.opened) || void 0 === FF || FF.resize(...IF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const oF = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(FF) {
        this.host = FF
      }
      setDefaultHost(FF) {
        this.makeDefault = FF
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(FF) {
        return new iF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new iF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new iF(this.current().openMobLineup(FF))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(FF, cF) {
        return new bF(this.current().openCharacter(FF, cF))
      }
    }
  },
  42257: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      reportShaderPackCouldntRun: () => GF,
      reportShaderPackFailedInGame: () => kF,
      reportShaderPackSession: () => QF
    });
    var KF = IF(727),
      sF = IF(867),
      AF = IF(1749),
      uF = IF(2065),
      iF = IF(1756),
      bF = IF(39494),
      oF = IF(1048),
      rF = IF(4430);

    function GF(FF) {
      (0, uF.reportClientError)("matchmake_failed", FF, KF.j[KF.j.SHADER_PACK])
    }

    function kF() {
      GF("shaderPack:failedToCompile"), rF.shaderPackPage.loadActive().then((async FF => {
        if (null !== FF && void 0 !== FF && FF.presetCopy) {
          const {
            turnOffFailedPreset: cF
          } = await IF.e(157).then((() => IF(8456)));
          await cF(FF.presetCopy)
        }
      })).catch((FF => {
        console.error("Failed to turn off the shader pack preset", FF)
      }))
    }
    async function QF(FF, cF) {
      var IF;
      const KF = null === (IF = await rF.shaderPackPage.preload()) || void 0 === IF ? void 0 : IF.listing,
        uF = (0, bF.c)();
      KF && null !== uF && await iF.d.reportShaderPackSession(FF, {
        packId: KF.packId,
        sourceHash: KF.sourceHash,
        game: (0, AF.d)(cF, sF.v, "other"),
        playSessionId: uF,
        visitSessionId: (0, oF.getVisitSessionId)()
      })
    }
  },
  36367: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(1516);

    function sF() {
      var FF, cF;
      return null !== (FF = null === (cF = screen.orientation) || void 0 === cF ? void 0 : cF.type) && void 0 !== FF ? FF : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const AF = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && sF() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = sF(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, KF.nz)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const FF of this.resizers) FF()
          }
        }), 1e3)
      }
      heldSizer(FF) {
        let cF = !1;
        return () => {
          if (cF && this.isHeld()) return null;
          const IF = FF();
          return cF ||= null !== IF, IF
        }
      }
      onRelease(FF) {
        return this.resizers.add(FF), () => {
          this.resizers.delete(FF)
        }
      }
    }
  },
  10990: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      d: () => sF
    });
    let KF = Promise.resolve();

    function sF(FF) {
      KF = FF
    }

    function AF() {
      return KF
    }
  },
  39474: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      h: () => AF
    });
    const KF = 2;

    function sF(FF) {
      var cF;
      return !0 !== (null === FF || void 0 === FF ? void 0 : FF.saveData) && !/2g$/.test(null !== (cF = null === FF || void 0 === FF ? void 0 : FF.effectiveType) && void 0 !== cF ? cF : "")
    }

    function AF() {
      return sF(navigator.connection)
    }

    function uF() {
      return FF = navigator.connection, cF = navigator.hardwareConcurrency, void 0 !== FF && sF(FF) && "cellular" !== FF.type && void 0 !== cF && cF > 0 && cF <= KF;
      var FF, cF
    }
  },
  44229: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      g: () => oF,
      i: () => bF
    });
    var KF = IF(2044);
    const sF = 33177600,
      AF = 3e4;
    let uF = !1;

    function iF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: iF = 1,
        type: bF = "image/png",
        quality: oF
      } = KF;
      return FF.yG() ? uF ? Promise.reject(new Error("A screenshot is already being taken")) : (uF = !0, new Promise(((KF, rF) => {
        let GF, kF = 2,
          QF = null;
        const YF = () => {
          var cF;
          uF = !1, null === (cF = QF) || void 0 === cF || cF(), clearTimeout(GF);
          try {
            FF.restoreSize()
          } catch (IF) {
            console.error("A screenshot couldn't size the canvas back", IF)
          }
        };
        GF = setTimeout((() => {
          YF(), rF(new Error("No frame was drawn to capture"))
        }), AF);
        try {
          const KF = function(FF, cF, IF) {
            const KF = Math.max(1, FF),
              AF = Math.max(1, cF),
              uF = Math.min(1, IF / Math.max(KF, AF), Math.sqrt(sF / (KF * AF)));
            return {
              width: Math.max(1, Math.floor(KF * uF)),
              height: Math.max(1, Math.floor(AF * uF))
            }
          }(cF, IF, FF.maxTextureSize);
          FF.resize(KF.width, KF.height, iF * KF.width / Math.max(1, cF))
        } catch (zF) {
          return YF(), void rF(zF)
        }
        QF = FF.onFrameDrawn((() => {
          if (kF--, kF > 0) return;
          const {
            canvas: cF
          } = FF, IF = {
            width: cF.width,
            height: cF.height
          };
          try {
            "toBlob" in cF ? cF.toBlob((FF => {
              FF ? KF({
                blob: FF,
                ...IF
              }) : rF(new Error("The canvas gave no image"))
            }), bF, oF) : cF.convertToBlob({
              type: bF,
              quality: oF
            }).then((FF => {
              KF({
                blob: FF,
                ...IF
              })
            }), rF)
          } catch (zF) {
            rF(zF)
          } finally {
            YF()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function bF(FF) {
      return FF.yG() ? new Promise(((cF, IF) => {
        let KF;
        const sF = FF.onFrameDrawn((() => {
          sF(), clearTimeout(KF), createImageBitmap(FF.canvas).then(cF, IF)
        }));
        KF = setTimeout((() => {
          sF(), IF(new Error("No frame was drawn to take"))
        }), AF)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function oF(FF, cF, IF) {
      try {
        const sF = await iF(FF, cF, IF);
        (0, KF.d)(sF.blob, `bloxd-screenshot-${sF.width}x${sF.height}-${Date.now()}.png`)
      } catch (sF) {
        console.error("Error taking screenshot:", sF)
      }
    }
  },
  40689: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    const KF = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  42207: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(440),
      sF = IF(810),
      AF = IF(49);

    function uF() {
      AF.g.setItem(KF.Ub, AF.g.getItem(KF.Ub) + 1), (0, sF.is99NightsCrazyGamesBundle)() && AF.g.setItem(KF.Sb, AF.g.getItem(KF.Sb) + 1)
    }
  },
  36334: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      f: () => sF
    });
    let KF = null;

    function sF() {
      KF = performance.now()
    }

    function AF() {
      return KF
    }
  },
  44092: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF
    });
    var KF = IF(42866),
      sF = IF(39793);

    function AF(FF) {
      return {
        current: () => FF,
        watch: () => () => {}
      }
    }

    function uF() {}
    const iF = Object.freeze([0, 0, 0]),
      bF = {
        states: {
          health: AF({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: AF({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: AF({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: AF({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: AF({}),
          creativeVisibility: AF({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: AF(null),
          heldItemAim: AF({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: AF(!1),
          gliderBoostFuel: AF(0),
          flight: AF({
            canFly: !1,
            flying: !1
          }),
          crafting: AF({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: AF({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: AF({}),
          fullInventory: AF(!1),
          crosshairTarget: AF({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: AF(!0),
          freeCamera: AF({
            allowed: !1,
            movesFly: !1
          }),
          replay: AF(null),
          replayEdits: AF(null),
          replayRecorder: AF(sF.e),
          replayVideoExporting: AF(!1)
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
          selectHotbarSlot: uF,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: uF,
          setInventoryOpen: uF,
          changeIronChestPasskey: uF,
          dragReplayCamera: uF,
          applyTemporaryThirdPerson: uF,
          holdEmoteWheel: uF,
          recordFlyingMiddleText: uF,
          focusCrafting: uF,
          craftRecipe: () => ({
            lu: 0,
            Jb: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: uF,
          setShopOpen: uF,
          buyShopItem: uF,
          saveBedwarsQuickBuy: uF,
          lobbyManage: uF,
          sendChatMessage: () => !1,
          ignorePlayer: uF,
          reportPlayer: uF,
          reportWorldCodeChat: uF,
          requestDiscordReportKey: uF,
          reportLobbyOrGame: uF,
          playEmote: uF,
          updateMyCosmetic: uF,
          writeOnBoard: uF,
          writeBook: uF,
          writeNameTag: uF,
          setCustomLobbyBlock: uF,
          openIronChest: uF,
          sendCodeCollab: uF,
          clickCodeBlock: uF,
          bindCustomButtonKeys: uF,
          pressCustomButton: uF,
          moveReplayFreecam: uF,
          holdReplayFreecamVertical: uF,
          respawn: uF,
          wakeUp: uF,
          requestLeaderboard: uF,
          completeTask: uF,
          setServerCookie: uF,
          achievementRequest: uF,
          answerUiRequest: uF,
          chooseRewardedAd: uF,
          setCameraZoom: uF,
          setFreeCameraMovesFly: uF,
          setBlockHighlight: uF,
          setCrosshairInteractPrompt: uF,
          setLookSensitivity: uF,
          replayAction: uF,
          setReplayPlaying: uF,
          seekReplay: uF,
          setReplayCameraMode: uF,
          syncReplayCameraMode: uF,
          setReplayCameraKeyframe: uF,
          moveReplayCameraKeyframe: uF,
          deleteReplayCameraKeyframes: uF,
          setReplayPlaybackMark: uF,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: uF,
          exportReplayVideo: uF,
          toggleRecording: uF,
          saveClip: uF,
          setRecorderPrefs: uF,
          setReplayViewerOpen: uF
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => KF.e,
          worldCodeAiGameState: () => KF.h
        },
        lookups: {
          localPos: () => iF,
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
  44096: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      f: () => AF,
      j: () => sF
    });
    let KF = null;

    function sF(FF) {
      KF = FF
    }

    function AF(FF) {
      KF === FF && (KF = null)
    }

    function uF() {
      var FF;
      null === (FF = KF) || void 0 === FF || FF()
    }
  },
  39632: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      f: () => kF,
      g: () => JF,
      i: () => oF
    });
    var KF = IF(26),
      sF = IF(3736),
      AF = IF(3740),
      uF = IF(3742),
      iF = IF(3874),
      bF = IF(34);

    function oF(FF, cF) {
      return (!(0, uF.e)() || 0 === FF && 0 === cF) && (0, AF.B)(sF.h.Joystick, 0, FF, cF, 0)
    }
    const rF = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function GF(FF) {
      return FF.classList.contains("TouchKeyHit") && QF() ? null : FF.firstElementChild
    }

    function kF(FF) {
      return FF.classList.contains("TouchKeyHit") && !FF.classList.contains("CanvasZone") ? {
        whole: !QF(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: YF(GF(FF))
      }
    }

    function QF() {
      return document.documentElement.classList.contains(iF.k)
    }

    function YF(FF) {
      return !(FF instanceof HTMLElement) || FF.offsetWidth <= 0 || FF.offsetHeight <= 0 ? null : {
        width: FF.offsetWidth,
        height: FF.offsetHeight
      }
    }

    function zF(FF, cF) {
      const IF = FF => Math.min(65535, Math.round(4 * FF));
      return (IF(FF) | IF(cF) << 16) >>> 0
    }

    function BF(FF) {
      return {
        x: FF.left + FF.width / 2,
        y: FF.top + FF.height / 2,
        radius: Math.min(FF.width, FF.height) / 2
      }
    }
    const JF = new class {
      constructor(FF) {
        this.write = FF, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        cF ? this.elements.set(FF, {
          element: cF,
          hidden: IF
        }) : this.elements.delete(FF), this.measureOne(FF)
      }
      measure() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = FF.left, this.canvasTop = FF.top;
        for (const cF of this.elements.keys()) this.measureOne(cF)
      }
      hitZone(FF, cF) {
        let IF = null,
          KF = 1;
        for (const sF of this.elements.keys()) {
          const AF = this.shown(sF);
          if (!AF) continue;
          const {
            rect: uF,
            element: iF
          } = AF, bF = BF(uF), oF = Math.max(0, uF.width / 2 - bF.radius), rF = Math.max(0, uF.height / 2 - bF.radius), kF = Math.max(0, Math.abs(FF - bF.x) - oF), QF = Math.max(0, Math.abs(cF - bF.y) - rF), zF = iF.firstElementChild;
          let JF = Math.hypot(kF, QF) / bF.radius;
          const SF = YF(GF(iF));
          SF && (JF = Math.min(JF, Math.max(2 * Math.abs(FF - bF.x) / SF.width, 2 * Math.abs(cF - bF.y) / SF.height))), JF < KF && (IF = {
            code: sF,
            element: iF,
            key: zF,
            ...bF
          }, KF = JF)
        }
        return IF
      }
      measureOne(FF) {
        const cF = this.shown(FF);
        if (!cF) return void this.write(sF.h.TouchZone, FF, 0, 0, 0);
        const {
          rect: IF,
          element: KF
        } = cF, AF = BF(IF);
        this.write(sF.h.TouchZone, FF, AF.x - this.canvasLeft, AF.y - this.canvasTop, zF(IF.width, IF.height));
        const uF = YF(GF(KF));
        this.write(sF.h.TouchZone, 256 | FF, 0, 0, uF ? zF(uF.width, uF.height) : 0)
      }
      shown(FF) {
        const cF = this.elements.get(FF),
          IF = KF.c.get("worldPanelHud");
        if (!cF || cF.hidden || "none" === IF) return null;
        const sF = cF.element.getBoundingClientRect();
        return sF.width <= 0 || sF.height <= 0 ? null : {
          rect: sF,
          element: cF.element
        }
      }
    }(AF.B);
    (0, bF.o)(iF.e, (() => {
      JF.measure()
    }))
  },
  44146: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF,
      g: () => oF
    });
    var KF = IF(44148),
      sF = IF(42079),
      AF = IF(39487),
      uF = IF(38953),
      iF = IF(39094);
    const bF = KF.c.timeForPlayerToConnect - 1e4;
    async function oF(FF, cF, IF, KF) {
      let bF;
      try {
        bF = await FF.getTrafficCode()
      } catch (YF) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", YF), new iF.A(YF)
      }
      const {
        gameNameWithVariation: oF,
        lobbyName: rF
      } = cF, GF = () => {
        const cF = (0, AF.g)(FF, oF, rF, bF, (FF => {
          var cF;
          return null !== (cF = null === IF || void 0 === IF ? void 0 : IF.isUsingCustomGameTexturePack(FF)) && void 0 !== cF && cF
        }));
        cF.joinOptions.wasmClient = !0;
        const sF = (0, uF.E)();
        return null !== sF && (cF.joinOptions.renderBackend = sF), cF.joinOptions.joinAdHold = KF, cF
      }, {
        roomName: kF,
        joinOptions: QF
      } = GF();
      return {
        endpoint: cF.endpoint,
        roomName: kF,
        joinOptions: QF,
        session: {
          gameNameWithVariation: oF,
          lobbyName: rF,
          playerDbId: FF.whamm
        },
        optionsAfterRefusal: async cF => await (0, sF.e)(FF, cF) ? GF().joinOptions : null
      }
    }
  },
  6771: (FF, cF, IF) => {
    function KF(FF, cF) {
      return uF(FF, cF)
    }

    function sF(FF, cF) {
      return uF(AF(FF), AF(cF))
    }

    function AF(FF) {
      var cF, IF, KF, sF, AF;
      return {
        textureOverrides: null !== (cF = FF.textureOverrides) && void 0 !== cF ? cF : {},
        modelOverrides: null !== (IF = FF.modelOverrides) && void 0 !== IF ? IF : {},
        skyBoxes: null !== (KF = FF.skyBoxes) && void 0 !== KF ? KF : {},
        customCss: null !== (sF = FF.customCss) && void 0 !== sF ? sF : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (AF = FF.animations) && void 0 !== AF ? AF : {}
      }
    }

    function uF(FF, cF) {
      if (FF === cF) return !0;
      if ("object" !== typeof FF || "object" !== typeof cF || null === FF || null === cF || Array.isArray(FF) !== Array.isArray(cF)) return !1;
      const IF = FF,
        KF = cF,
        sF = Object.keys(IF);
      return sF.length === Object.keys(KF).length && sF.every((FF => Object.prototype.hasOwnProperty.call(KF, FF) && uF(IF[FF], KF[FF])))
    }
    IF.d(cF, {
      d: () => sF,
      h: () => KF
    })
  },
  44186: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => pF,
      e: () => tF,
      f: () => zF,
      i: () => YF
    });
    var KF = IF(2140),
      sF = IF(1413),
      AF = IF(42074),
      uF = IF(8304),
      iF = IF(39112),
      bF = IF(39094);
    const oF = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      rF = 3,
      GF = [500, 1500];

    function kF(FF) {
      const cF = new URL(FF);
      return {
        secure: "https:" === cF.protocol || "wss:" === cF.protocol,
        host: cF.host,
        pathname: cF.pathname.replace(/\/+$/, ""),
        search: cF.searchParams.toString()
      }
    }

    function QF(FF, cF, IF) {
      const {
        secure: KF,
        host: sF,
        pathname: AF,
        search: uF
      } = kF(FF);
      return `${KF?"https":"http"}://${sF}${AF}/matchmake/${cF}/${encodeURIComponent(IF)}${uF?`?${uF}`:""}`
    }

    function YF(FF, cF) {
      var IF;
      const KF = null !== (IF = cF.protocol) && void 0 !== IF ? IF : "ws";
      if ("ws" !== KF) throw new Error(`seat reservation asks for the ${KF} transport`);
      const {
        secure: sF,
        host: AF,
        pathname: uF,
        search: iF
      } = kF(FF), bF = new URLSearchParams(iF);
      bF.append("sessionId", cF.sessionId), cF.reconnectionToken && bF.append("reconnectionToken", cF.reconnectionToken);
      return `${sF?"wss":"ws"}://${cF.room.publicAddress||`${AF}${uF}`}/${cF.room.processId}/${cF.room.roomId}?${bF.toString()}`
    }
    async function zF(FF, cF, IF) {
      var iF;
      let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const kF = null !== (iF = oF.sleep) && void 0 !== iF ? iF : KF.e,
        YF = new sF.d(oF.signal),
        zF = new uF.d((() => {
          (0, sF.n)(YF.controller, new uF.g("seat"))
        })),
        {
          signal: VF
        } = YF;
      try {
        const KF = await (0, AF.d)((() => async function(FF, cF, IF, KF) {
          var AF;
          const {
            signal: uF,
            sleep: iF
          } = KF, oF = QF(FF, "joinOrCreate", cF), kF = JSON.stringify(IF);
          let YF = null;
          for (let QF = 0; QF < rF; QF++) {
            var zF;
            if (QF > 0) await iF(null !== (zF = GF[QF - 1]) && void 0 !== zF ? zF : 1500, uF);
            let FF;
            (0, sF.y)(uF);
            try {
              FF = await JF(oF, kF, KF)
            } catch (VF) {
              (0, sF.y)(uF), YF = BF(VF);
              continue
            }
            const {
              response: cF,
              answer: IF,
              refusal: AF,
              lost: rF
            } = FF;
            if (null === rF) {
              if (null !== AF) throw SF(AF, IF);
              if (cF.ok && null !== IF && fF(IF)) return IF;
              YF = new bF.x(`seat request answered HTTP ${cF.status}${null===IF?" without JSON":" without a seat"}`, !1, void 0, cF.status)
            } else YF = BF(rF.error)
          }
          throw null !== (AF = YF) && void 0 !== AF ? AF : new bF.x("seat request made no attempt", !1)
        }(FF, cF, IF, {
          ...oF,
          signal: VF,
          sleep: kF
        })), VF, kF);
        return zF.answered(), KF
      } finally {
        zF.stop(), YF.unfollow()
      }
    }

    function BF(FF) {
      return new bF.x(FF instanceof Error ? FF.message : String(FF), !0, FF)
    }
    async function JF(FF, cF, IF) {
      var KF;
      const {
        signal: AF
      } = IF, uF = null !== (KF = IF.fetch) && void 0 !== KF ? KF : fetch, iF = await uF(FF, {
        method: "POST",
        headers: {
          ...oF,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: cF,
        credentials: "include",
        signal: AF
      }), {
        answer: bF,
        lost: rF
      } = await async function(FF) {
        try {
          const cF = await FF.json();
          return {
            answer: "object" === typeof cF && null !== cF ? cF : null,
            lost: null
          }
        } catch (cF) {
          return {
            answer: null,
            lost: cF instanceof SyntaxError ? null : {
              error: cF
            }
          }
        }
      }(iF), GF = null !== bF && "string" === typeof bF.error ? bF.error : null;
      var kF;
      null !== GF && (null === (kF = IF.onRefusal) || void 0 === kF || kF.call(IF));
      return (0, sF.y)(AF), {
        response: iF,
        answer: bF,
        refusal: GF,
        lost: rF
      }
    }

    function SF(FF, cF) {
      return new bF.q(FF, "number" === typeof(null === cF || void 0 === cF ? void 0 : cF.code) ? cF.code : 0, (0, iF.l)(FF).text)
    }
    class VF extends Error {
      constructor(FF, cF) {
        super(FF), this.code = cF, this.name = "SeatHttpError"
      }
    }
    async function tF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: sF,
        answer: AF,
        refusal: uF,
        lost: iF
      } = await JF(QF(FF, "reconnect", cF), JSON.stringify({
        reconnectionToken: IF
      }), KF);
      if (null !== iF) throw iF.error;
      if (!sF.ok) {
        const FF = null !== AF && "number" === typeof AF.code && 0 !== AF.code ? AF.code : sF.status;
        throw new VF(`the seat's reconnect was refused: ${null!==uF&&void 0!==uF?uF:`HTTP ${sF.status}`}`, FF)
      }
      if (null !== uF) throw SF(uF, AF);
      if (null === AF || !fF(AF)) throw new Error("the seat's reconnect answered " + (null === AF ? "without JSON" : "without a seat"));
      return {
        ...AF,
        reconnectionToken: IF
      }
    }
    const RF = 10;

    function pF(FF) {
      if (FF.byteLength < 2 || FF[0] !== RF) return null;
      const cF = 2 + FF[1];
      return cF > FF.byteLength ? null : (new TextDecoder).decode(FF.subarray(2, cF))
    }

    function fF(FF) {
      const cF = FF.room;
      return "string" === typeof FF.sessionId && "object" === typeof cF && null !== cF && "string" === typeof cF.roomId && "string" === typeof cF.processId && "string" === typeof cF.name
    }
  },
  6764: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      g: () => iF
    });
    var KF = IF(2639),
      sF = IF(6771);
    let AF = null;

    function uF(FF) {
      AF = {
        pack: FF.metaData.id === KF.d ? null : FF
      }
    }

    function iF(FF) {
      return !(null === AF || !(0, sF.h)(AF.pack, FF)) && (AF = null, !0)
    }
  },
  40720: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => eF,
      h: () => DF,
      l: () => CF,
      n: () => tF,
      p: () => LF,
      q: () => bF,
      s: () => qF,
      v: () => PF,
      x: () => VF
    });
    var KF = IF(40728),
      sF = IF(67),
      AF = IF(13);
    const uF = /[(@\s]([^\s(@]+)$/,
      iF = /:\d/;

    function bF(FF, cF) {
      for (let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; IF + cF.length <= FF.length; IF++) {
        let KF = 0;
        for (; KF < cF.length && FF[IF + KF] === cF[KF];) KF++;
        if (KF === cF.length) return IF
      }
      return -1
    }

    function oF(FF) {
      return "(" === FF || ")" === FF || "@" === FF || "," === FF || " " === FF || "\t" === FF
    }

    function rF(FF, cF) {
      let IF = cF;
      for (; IF > 0 && !oF(FF[IF - 1]);) IF--;
      let KF = cF;
      for (; KF < FF.length && !oF(FF[KF]);) KF++;
      let sF = "";
      for (let AF = IF; AF < KF; AF++) sF += FF[AF];
      return sF
    }
    const GF = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      kF = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      QF = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      YF = ".user.js";
    const zF = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function BF(FF, cF) {
      let IF = "";
      for (let KF = cF.index + cF[0].length; KF < FF.length; KF++) IF += FF[KF];
      return IF
    }

    function JF(FF, cF) {
      if (function(FF, cF) {
          const IF = "blob:",
            KF = cF.index - 5;
          let sF = 0;
          for (; KF >= 0 && sF < 5 && FF[KF + sF] === IF[sF];) sF++;
          return 5 === sF
        }(FF, cF)) return "blob:" + sF.d;
      const IF = (0, AF.l)(AF._, zF, [BF(FF, cF)]);
      return sF.d + (null === IF ? "" : IF[1])
    }

    function SF(FF, cF) {
      if (0 === bF(cF[0], sF.d)) return JF(FF, cF);
      let IF = 0;
      for (; IF < GF.length && GF[IF].origin !== cF[0];) IF++;
      if (IF === GF.length) return cF[0];
      const KF = (0, AF.l)(AF._, kF, [BF(FF, cF)]),
        uF = null === KF ? "" : function(FF) {
          let cF = FF.length,
            IF = 0;
          for (; IF < YF.length && cF > YF.length && FF[cF - YF.length + IF] === YF[IF];) IF++;
          IF === YF.length && (cF -= YF.length);
          let KF = "",
            sF = !1;
          for (let AF = 0; AF < cF; AF++) {
            let cF = FF[AF];
            "+" === cF ? cF = " " : "%" === cF && (cF = "2" === FF[AF + 1] && "0" === FF[AF + 2] ? " " : "_", AF += 2), -1 !== bF(QF, cF) ? (KF += cF, sF = !1) : sF || (KF += "_", sF = !0)
          }
          return KF
        }(KF[1]);
      return "" === uF ? cF[0] : GF[IF].tag + " " + uF
    }

    function VF(FF, cF) {
      return (0, KF.J)(RF(FF, cF))
    }

    function tF(FF, cF, IF) {
      const AF = (0, sF.g)(FF);
      let uF = 0;
      for (; uF < IF && -1 === bF(AF, cF[uF]);) uF++;
      return (0, KF.k)(RF(AF, uF < IF ? cF[uF] : null))
    }

    function RF(FF, cF) {
      var IF;
      const KF = /[^\n]+/g,
        oF = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        GF = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let kF = null,
        QF = null,
        YF = (0, AF.l)(AF._, KF, [FF]);
      for (; null !== YF;) {
        const IF = (0, AF.l)(AF._, oF, [YF[0]]),
          zF = null === cF ? -1 : bF(YF[0], cF);
        if (-1 !== zF) {
          if (null !== IF) return SF(YF[0], IF);
          const FF = rF(YF[0], zF),
            cF = (0, AF.l)(AF._, uF, [YF[0]]),
            KF = null !== (0, AF.l)(AF._, iF, [FF]) ? FF : null === cF ? null : cF[1],
            sF = null === KF ? null : (0, AF.l)(AF._, GF, [KF]);
          if (null !== sF && "" !== sF[1]) return sF[1]
        }
        null !== IF && (null === kF ? kF = IF[0] : null === QF && IF[0] !== kF && (QF = 0 === bF(IF[0], sF.d) ? JF(YF[0], IF) : IF[0])), YF = (0, AF.l)(AF._, KF, [FF])
      }
      return null !== (IF = QF) && void 0 !== IF ? IF : null === kF ? "none" : "own"
    }
    const pF = /:(\d+):(\d+)\)?$/;

    function fF(FF, cF) {
      const IF = (0, AF.l)(AF._, pF, [cF]);
      return null === IF ? FF : FF + ":" + IF[1] + ":" + IF[2]
    }

    function MF(FF) {
      const cF = /[^\n]+/g,
        IF = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let KF = null,
        sF = "",
        oF = !1,
        rF = (0, AF.l)(AF._, cF, [FF]);
      for (; null !== rF;) {
        const GF = (0, AF.l)(AF._, IF, [rF[0]]),
          kF = null === GF ? (0, AF.l)(AF._, uF, [rF[0]]) : null,
          QF = null !== kF && null !== (0, AF.l)(AF._, iF, [kF[1]]) && 0 !== bF(kF[1], "wasm:") ? kF[1] : null;
        if (null === KF) null !== GF ? (KF = GF[2], sF = GF[4]) : null !== QF && (KF = "");
        else if (null !== GF) {
          if (oF = !0, "" !== GF[1]) return {
            reader: "inline",
            frame: fF("blob", rF[0])
          };
          if (GF[2] !== KF) {
            const FF = "moz-extension" === GF[3] || "safari-web-extension" === GF[3];
            let cF = "";
            for (let IF = 0; IF < GF[5].length && IF < 20; IF++) cF += GF[5][IF];
            return {
              reader: FF ? GF[3] : GF[2],
              frame: fF("" === cF ? "-" : cF, rF[0])
            }
          }
          if (GF[4] !== sF) return {
            reader: "inline",
            frame: fF("inline", rF[0])
          }
        } else if (null !== QF) {
          const FF = -1 !== bF(rF[0], "userscript") || -1 !== bF(rF[0], ".user.js");
          return {
            reader: FF ? "userscript" : "inline",
            frame: fF(FF ? "userscript" : "eval", rF[0])
          }
        }
        rF = (0, AF.l)(AF._, cF, [FF])
      }
      const GF = oF ? "own" : "unknown";
      return {
        reader: GF,
        frame: GF
      }
    }

    function eF(FF) {
      return (0, KF.j)(MF(FF).reader)
    }

    function DF(FF, cF) {
      return (0, KF.f)(TF(cF), MF(FF).frame)
    }

    function LF(FF, cF) {
      if (null === FF) return null;
      let IF = "";
      for (let KF = bF(FF, "://") + 3; KF < FF.length && "/" !== FF[KF]; KF++) IF += FF[KF];
      return (0, KF.o)(IF, cF)
    }

    function CF(FF) {
      return MF(FF).reader
    }
    const xF = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function aF(FF) {
      let cF = "",
        IF = 0,
        KF = 0;
      for (let sF = 0; sF <= FF.length; sF++)
        if (sF === FF.length || "\n" === FF[sF]) {
          let uF = "";
          for (let cF = KF; cF < sF; cF++) uF += FF[cF];
          if (1 === IF && null !== (0, AF.l)(AF._, xF, [uF])) {
            KF = sF + 1;
            continue
          }
          1 === IF ? IF = 2 : 0 === IF && -1 !== bF(uF, "://") && (IF = 1), cF += uF + "\n", KF = sF + 1
        } return cF
    }

    function qF(FF) {
      return (0, KF.C)(MF(aF(FF)).reader)
    }

    function PF(FF, cF) {
      return (0, KF.B)(TF(cF), MF(aF(FF)).frame)
    }

    function TF(FF) {
      if ("string" !== typeof FF || 0 === FF.length) return "-";
      let cF = 2166136261;
      const IF = FF.length < 4096 ? FF.length : 4096;
      for (let sF = 0; sF <= IF; sF++) cF ^= sF === IF ? FF.length : (0, AF.l)(AF.hb, FF, [sF]), cF = cF + (cF << 1) + (cF << 4) + (cF << 7) + (cF << 8) + (cF << 24) >>> 0;
      let KF = "";
      for (let sF = 28; sF >= 0; sF -= 4) KF += "0123456789abcdef" [cF >>> sF & 15];
      return KF
    }
  },
  38803: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    const KF = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  36267: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => KF
    });
    const KF = "bloxd-wasm-joined",
      sF = "bloxd-wasm-first-view"
  },
  44134: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      followPageUiPack: () => EG,
      loadGameAheadOfCode: () => Uo,
      packForGame: () => wG,
      playWasmGame: () => bk,
      prefetchWasmPreviews: () => ao,
      setGamePackConfirm: () => Wr,
      startWasmPlay: () => ck,
      startWasmPreviews: () => xo
    });
    var KF = IF(879),
      sF = IF(1434),
      AF = IF(727),
      uF = IF(42089),
      iF = IF(2300),
      bF = IF(34),
      oF = IF(6098),
      rF = IF(1576),
      GF = IF(2012),
      kF = IF(1582),
      QF = IF(36639),
      YF = IF(1509),
      zF = IF(10990),
      BF = IF(867),
      JF = IF(4566),
      SF = IF(2126),
      VF = IF(4589);
    let tF = null,
      RF = null,
      pF = null,
      fF = !1,
      MF = "previews",
      eF = null,
      DF = !1,
      LF = 0;

    function CF(FF) {
      MF = FF
    }

    function xF(FF) {
      var cF;
      const IF = FF instanceof Error ? FF.name : null;
      return null !== (cF = BF.b.find((FF => FF === IF))) && void 0 !== cF ? cF : "other"
    }

    function aF() {
      tF ??= performance.now()
    }

    function qF(FF) {
      RF ??= performance.now(), eF = FF, LF > 0 && PF()
    }

    function PF() {
      null !== RF && null !== eF && (0, YF.D)("wasm_loaded", RF, `${eF}:${(0,JF.i)()}`)
    }
    const TF = {
      ready: () => {
        SF.c.markAdmissionAwaited()
      },
      adEnded: () => {
        SF.c.markJoinAdEnded()
      },
      admitted: () => {
        SF.c.markAdmitted()
      }
    };
    var dF = IF(42257),
      XF = IF(42207),
      yF = IF(39494),
      lF = IF(1756),
      HF = IF(42074),
      OF = IF(10942),
      UF = IF(8304),
      hF = IF(44143),
      mF = IF(6495),
      nF = IF(39086),
      ZF = IF(44092),
      jF = IF(44036);
    const NF = {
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

    function wF(FF) {
      const cF = {
        ...ZF.d[FF]
      };
      for (const IF of Object.keys(NF[FF])) delete cF[IF];
      return cF
    }

    function EF() {
      var FF, cF;
      return null === (FF = null === (cF = (0, nF.k)()) || void 0 === cF ? void 0 : cF.localPlayerAlive()) || void 0 === FF || FF
    }

    function gF() {
      var FF, cF;
      return null !== (FF = null === (cF = (0, nF.k)()) || void 0 === cF ? void 0 : cF.localDeaths()) && void 0 !== FF ? FF : null
    }
    const WF = {
        current: EF,
        watch: FF => {
          let cF = EF(),
            IF = gF();
          return (0, mF.x)((() => {
            const KF = EF(),
              sF = gF(),
              AF = null !== sF && null !== IF && sF !== IF;
            IF = sF, AF ? (cF || FF(!0), FF(!1), KF && FF(!0), cF = KF) : KF !== cF && (cF = KF, FF(KF))
          }))
        }
      },
      vF = {
        states: {
          ...wF("states"),
          localPlayerAlive: WF
        },
        events: {
          ...wF("events"),
          localPlayerAliveSet: {
            watch: WF.watch
          }
        },
        commands: {
          ...wF("commands"),
          respawn: () => {
            var FF;
            null === (FF = (0, nF.k)()) || void 0 === FF || FF.respawn()
          },
          playEmote: FF => {
            var cF;
            null === (cF = (0, nF.k)()) || void 0 === cF || cF.send(jF.e.PlayEmote, (0, jF.M)({
              Mi: FF
            }))
          },
          applyTemporaryThirdPerson: FF => {
            var cF;
            let {
              durationMs: IF
            } = FF;
            null === (cF = (0, nF.k)()) || void 0 === cF || cF.thirdPersonFor(IF)
          },
          bindCustomButtonKeys: FF => {
            var cF;
            null === (cF = (0, nF.k)()) || void 0 === cF || cF.bindCustomButtonKeys(FF)
          },
          pressCustomButton: FF => {
            var cF;
            let {
              id: IF,
              down: KF
            } = FF;
            null === (cF = (0, nF.k)()) || void 0 === cF || cF.pressCustomButton(IF, KF)
          },
          setLookSensitivity: () => {},
          wakeUp: FF => {
            const cF = (0, jF.Y)({
                Kb: FF
              }),
              IF = () => {
                const FF = (0, nF.k)();
                return !(null !== FF && void 0 !== FF && FF.isSessionLive) || FF.send(jF.e.StopSleeping, cF)
              };
            if (!IF()) {
              const FF = (0, mF.x)((() => {
                IF() && FF()
              }))
            }
          },
          setCameraZoom: FF => {
            var cF;
            null === (cF = (0, nF.k)()) || void 0 === cF || cF.setCameraZoom(FF)
          }
        },
        queries: wF("queries"),
        lookups: {
          ...wF("lookups"),
          cameraZoom: () => {
            var FF, cF;
            return null !== (FF = null === (cF = (0, nF.k)()) || void 0 === cF ? void 0 : cF.cameraZoom()) && void 0 !== FF ? FF : 0
          }
        }
      };
    var Fc = IF(39112),
      cc = IF(39094),
      Ic = IF(39098),
      Kc = IF(44146),
      sc = IF(1451),
      Ac = IF(128),
      uc = IF(5848),
      ic = IF(2775),
      bc = IF(1359);
    const oc = {
      ni: () => (0, sc.h)(),
      inbuiltOverwritten: () => uc.f,
      reflectApplyHit: () => bc.b,
      definerHit: () => Ac.currentUrl.c,
      emitReplaced: () => (0, bF.b)(),
      confirmMesh: () => (0, ic.e)(),
      confirmMeshHitStack: () => (0, ic.i)()
    };
    var rc = IF(39117),
      Gc = IF(44155);
    var kc = IF(26),
      Qc = IF(2306),
      Yc = IF(2266),
      zc = IF(2363),
      Bc = IF(1393),
      Jc = IF(1442),
      Sc = IF(38917);

    function Vc() {
      return Jc.h.get().getCurrentLanguageCode()
    }

    function tc(FF) {
      const cF = () => {
        FF({
          translate: (FF, cF) => (0, Bc.w)(Vc(), FF, cF),
          keyBindingText: FF => {
            const cF = (0, Yc.r)(FF, kc.c.get("isTouchScreen"));
            return null !== cF ? (0, Bc.x)(Vc(), cF.translationKey, cF.params) : (0, Yc.l)((0, Yc.p)(FF))
          },
          socialBadge: zc.i,
          hiddenNames: Qc.c.shown,
          loadsFontRest: (0, Sc.b)(Vc())
        })
      };
      let IF = !1;
      const KF = () => {
        const FF = Vc();
        (0, Bc.k)(FF).then((() => {
          IF || FF !== Vc() || cF()
        }))
      };
      let sF = (0, zc.k)();
      cF(), KF();
      const AF = [(0, Jc.i)((() => {
        cF(), KF()
      })), (0, bF.o)("customBindingsChanged", cF), (0, bF.o)("appManagerUpdated|isTouchScreen", cF), (0, zc.d)((() => {
        const FF = (0, zc.k)();
        FF !== sF && (sF = FF, cF())
      })), Qc.c.subscribe(cF)];
      return () => {
        IF = !0;
        for (const FF of AF) FF()
      }
    }
    var Rc = IF(1396),
      pc = IF(5775),
      fc = IF(39163);
    const Mc = {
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
      wasmScreens: Rc.wasmScreens
    };
    let ec = null;

    function Dc(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === ec ? function(FF) {
        var cF, IF;
        let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [sF, AF] = FF.split(":"), uF = null !== (cF = null === (IF = Mc[sF]) || void 0 === IF ? void 0 : IF[AF]) && void 0 !== cF ? cF : FF;
        return uF.replace(/\{\{(\w+)\}\}/g, ((FF, cF) => {
          var IF;
          return null !== (IF = KF[cF]) && void 0 !== IF ? IF : FF
        }))
      }(FF, cF) : ec(FF, cF)
    }

    function Lc(FF, cF) {
      (0, pc.e)();
      const IF = document.createElement("div");
      IF.setAttribute("role", "alertdialog"), IF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const KF = document.createElement("div");
      KF.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const sF = document.createElement("h2");
      sF.textContent = Dc(FF.title);
      const AF = document.createElement("p");
      if (AF.textContent = Dc(FF.help, FF.helpValues), AF.style.whiteSpace = "pre-line", KF.append(sF, AF), FF.discordLink) {
        const FF = document.createElement("a");
        FF.href = fc.e, FF.target = "_blank", FF.rel = "noreferrer", FF.style.color = "#8ab4ff", FF.textContent = Dc("wasmScreens:reportOnDiscord"), KF.append(FF)
      }
      const uF = document.createElement("div");
      return uF.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", KF.append(uF), IF.append(KF), document.body.append(IF), new Promise((KF => {
        const sF = FF => {
            null === cF || void 0 === cF || cF.removeEventListener("abort", AF), IF.remove(), KF(FF)
          },
          AF = () => {
            sF(!1)
          };
        null === cF || void 0 === cF || cF.addEventListener("abort", AF, {
          once: !0
        });
        const iF = (FF, cF) => {
          const IF = document.createElement("button");
          IF.textContent = Dc(FF), IF.style.cssText = "padding:0.5rem 1.25rem;font:inherit", IF.addEventListener("click", (() => {
            sF(cF)
          })), uF.append(IF)
        };
        null !== FF.cancel && iF(FF.cancel, !1), iF(FF.confirm, !0)
      }))
    }
    var Cc = IF(10940),
      xc = IF(750),
      ac = IF(759),
      qc = IF(2338),
      Pc = IF(440),
      Tc = IF(2727),
      dc = IF(38770),
      Xc = IF(2729),
      yc = IF(41767),
      lc = IF(6362),
      Hc = IF(44120),
      Oc = IF(1066),
      Uc = IF(1032),
      hc = IF(1064),
      mc = IF(4610),
      nc = IF(2331),
      Zc = IF(2777),
      jc = IF(5067);
    let Nc = null;
    var wc = IF(1400),
      Ec = IF(1413),
      gc = IF(2140),
      Wc = IF(5678),
      vc = IF(5758),
      FI = IF(5238),
      cI = IF(74),
      II = IF(996),
      KI = IF(1090),
      sI = IF(988),
      AI = IF(36334),
      uI = IF(980),
      iI = IF(44159),
      bI = IF(6499),
      oI = IF(5697);
    var rI = IF(5707),
      GI = IF(49);

    function kI(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var IF;
        const KF = cF(),
          sF = FF ? KF.getContext("webgl") : KF.getContext("webgl2");
        return null !== sF && (null === (IF = sF.getExtension("WEBGL_lose_context")) || void 0 === IF || IF.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var QI = IF(38775),
      YI = IF(1516),
      zI = IF(39474);
    const BI = "[bloxd-wasm-client]",
      JI = [6e4, 12e4];
    let SI, VI = null;

    function tI(FF, cF) {
      clearTimeout(SI), VI = FF;
      const IF = (FF, KF, sF) => {
        SI = setTimeout((() => {
          const {
            due: sF,
            filledBefore: AF
          } = (0, QI.d)(), uF = function(FF, cF, IF) {
            if (!(0, zI.e)()) return "gate";
            const KF = FF.joined();
            return null === KF ? "no-game" : KF !== VI ? "other-game" : FF.halted() ? "halted" : cF > 0 ? null : IF > 0 ? "filled-before" : "none-listed"
          }(cF, sF, AF);
          if ((0, YI.logClientMeasurement)("wasm_cache_fill", {
              due: sF,
              filledBefore: AF,
              atS: KF / 1e3
            }, {
              result: null !== uF && void 0 !== uF ? uF : "filling"
            }), null === uF) {
            console.info(`${BI} wasm cache fill: downloading ${sF} module(s) for the HTTP cache, ${KF/1e3} s after playable`);
            const FF = performance.now();
            return void(0, QI.h)().then((cF => {
              let {
                downloaded: IF,
                failed: KF
              } = cF;
              const sF = (0, QI.d)().due,
                AF = Math.round(performance.now() - FF),
                uF = KF > 0 ? "failed" : sF > 0 ? "left" : "filled";
              (0, YI.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: IF,
                failed: KF,
                left: sF,
                ms: AF
              }, {
                result: uF
              }), console.info(`${BI} wasm cache fill ${uF}: ${IF} downloaded, ${KF} failed, ${sF} still due, ${AF} ms`)
            }))
          }
          const iF = "gate" === uF ? void 0 : JI[FF + 1],
            bF = `${BI} wasm cache fill skipped: ${uF}, ${KF/1e3} s after playable, ${`${sF} module(s) due, ${AF} filled before`}${void 0===iF?"":"; checking again later"}`;
          "none-listed" === uF || "filled-before" === uF ? console.info(bF) : "gate" !== uF && console.warn(bF), void 0 !== iF && IF(FF + 1, iF, iF - KF)
        }), sF)
      };
      IF(0, JI[0], JI[0])
    }
    var RI = IF(1180);
    var pI = IF(40689),
      fI = IF(44161);
    class MI {
      constructor(FF, cF, IF) {
        this.showView = FF, this.holdForAd = cF, this.render = IF
      }
      pointerUnlockRequestsChanged() {
        (0, iI.B)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, iI.s)())
        }]
      }
      setGameViewShown(FF) {
        this.showView(FF)
      }
      setGameView(FF) {
        (0, fI.k)(FF)
      }
      videoAdHold(FF, cF) {
        this.holdForAd(FF, cF)
      }
      gameRender() {
        return this.render()
      }
    }
    class eI {
      leave(FF) {
        ! function(FF) {
          if (null !== (0, kF.e)().websocketUrl) try {
            (0, mF.L)().leaveGame(FF)
          } finally {
            (0, kF.s)({
              websocketUrl: null
            })
          }
        }(FF)
      }
      isReplay() {
        return !1
      }
    }
    class DI {
      constructor(FF) {
        this.workMs = FF
      }
      watchFrameStarts(FF) {
        return (0, mF.r)(FF)
      }
      watchFrames(FF) {
        return (0, mF.o)(FF)
      }
      watchTicks(FF) {
        return (0, mF.x)(FF)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var LI = IF(39171),
      CI = IF(1584),
      xI = IF(44164);

    function aI(FF) {
      return FF >= 0 ? Math.min(1, FF) : 0
    }

    function qI(FF, cF) {
      const {
        fade: IF
      } = FF;
      return null === IF || cF - IF.at >= IF.ms ? FF.volume : IF.from + (FF.volume - IF.from) * Math.max(0, (cF - IF.at) / IF.ms)
    }

    function PI(FF) {
      const cF = Object.entries(FF),
        IF = new Uint32Array(cF.length);
      let KF = 0;
      for (const [uF, [, iF]] of cF.entries()) IF[uF] = iF.length, KF += iF.length;
      const sF = new Float64Array(3 * KF);
      let AF = 0;
      for (const [, uF] of cF)
        for (const FF of uF) sF.set(FF, AF), AF += 3;
      return {
        blocks: cF.map((FF => {
          let [cF] = FF;
          return cF
        })).join("\0"),
        counts: IF,
        values: sF
      }
    }
    class TI {
      constructor(FF, cF) {
        this.core = FF, this.warn = cF, this.latest = 0
      }
      async feed() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dI;
        const cF = ++this.latest;
        let IF;
        try {
          IF = await FF()
        } catch (KF) {
          return void(this.core.isStopped || cF !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", KF))
        }
        cF === this.latest && (this.core.setBlockColours(IF) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function dI() {
      return PI((await IF.e(259).then((() => IF(36690)))).averageColors)
    }
    var XI = IF(6506),
      yI = IF(6512),
      lI = IF(39055),
      HI = IF(5041),
      OI = IF(38735),
      UI = IF(39029),
      hI = IF(736),
      mI = IF(40029),
      nI = IF(730),
      ZI = IF(450),
      jI = IF(38977);
    const NI = [3e4, 12e4, 3e5];
    class wI extends Error {}
    const EI = {
      mobTypes: hI.i,
      vehicleTypes: mI.d,
      mobAiStates: hI.g,
      playerPoses: nI.q
    };
    var gI = IF(38960),
      WI = IF(38991),
      vI = IF(39051),
      FK = IF(4562),
      cK = IF(44173),
      IK = IF(44182),
      KK = IF(2795),
      sK = IF(42064),
      AK = IF(6526),
      uK = IF(3736);
    const iK = uK.x.KeysDisabled | uK.x.LookFrozen | uK.x.ClicksSuppressed,
      bK = KK.l;
    var oK = (0, IK.e)("resumingConn");
    class rK {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = FF, this.now = cF, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, oK, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new sK.d({
          reconnect: FF => this.reconnect(FF),
          isLive: () => FF.isLive(),
          onReconnected: cF => {
            this.landed = cF, FF.onReconnected(cF), this.landIfResumed()
          },
          onGaveUp: (cF, IF) => {
            this.abortAttempt(), FF.onGaveUp(cF, IF)
          },
          freeze: cF => {
            FF.DH(cF), (0, AK.i)(iK, cF ? iK : 0, "reconnectFreeze")
          },
          releaseSeat: FF => {
            this.releaseSeat(FF)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, cK.c)(this, oK)[oK]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(FF) {
        let {
          conn: cF,
          graceMs: IF,
          sessionBased: KF,
          replayOffer: sF
        } = FF;
        this.session.onInitialInfo(IF, KF), this.isResuming() && (this.initialInfoConn = cF, this.initialInfoOffer = sF, this.landIfResumed())
      }
      onResumeComplete(FF) {
        0 !== FF && (FF === (0, cK.c)(this, oK)[oK] ? ((0, cK.c)(this, oK)[oK] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = FF))
      }
      onDropped(FF) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, cK.c)(this, oK)[oK] = 0, this.session.onConnectionLost(FF)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, cK.c)(this, oK)[oK] = 0, this.session.end()
      }
      reconnect(FF) {
        const cF = this.attempt;
        if (null !== cF && this.awaitingJoinRoom(cF)) return cF.result;
        this.abortAttempt();
        const IF = new AbortController,
          KF = this.drops,
          sF = {
            attachedAt: null
          },
          AF = this.shell.reconnect(FF, IF.signal, (() => {
            sF.attachedAt = this.now()
          })).then((FF => {
            if (this.clearAttempt(uF), this.drops !== KF) throw new Error("the resumed room dropped before its attempt settled");
            return FF
          }), (FF => {
            throw this.clearAttempt(uF), FF
          })),
          uF = {
            abort: IF,
            socket: sF,
            result: AF
          };
        return this.attempt = uF, AF
      }
      clearAttempt(FF) {
        this.attempt === FF && (this.attempt = null)
      }
      abortAttempt() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const cF = this.attempt;
        this.attempt = null, null === cF || void 0 === cF || cF.abort.abort(FF)
      }
      awaitingJoinRoom(FF) {
        const cF = FF.socket.attachedAt;
        return null !== cF && this.now() - cF < bK
      }
      releaseSeat(FF) {
        const cF = this.attempt,
          IF = null !== cF && this.awaitingJoinRoom(cF);
        this.abortAttempt(new cc.u), IF || this.shell.releaseSeat(FF)
      }
      landIfResumed() {
        const FF = this.landed;
        if (null !== FF && FF.conn === this.initialInfoConn) {
          const cF = this.initialInfoOffer && this.completedEarlyConn !== FF.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !cF) return void this.session.onResumed();
          (0, cK.c)(this, oK)[oK] = FF.conn, this.session.onResuming()
        }
      }
    }
    var GK = IF(42069),
      kK = IF(44186),
      QK = IF(39002),
      YK = IF(38993),
      zK = IF(2639),
      BK = IF(2240),
      JK = IF(5538),
      SK = IF(39033),
      VK = IF(6764);

    function tK(FF) {
      let {
        pack: cF,
        gameSource: IF
      } = FF;
      if (null !== IF && "" !== IF) return `game:${IF}`;
      if (null === cF) return "default";
      const {
        id: KF,
        version: sF
      } = cF.metaData;
      if (KF !== zK.o.CUSTOM) return `${KF}@${sF}`;
      const AF = [];
      for (const uF of [cF.textureOverrides, cF.modelOverrides, cF.animations])
        for (const [FF, cF] of Object.entries(null !== uF && void 0 !== uF ? uF : {})) AF.push(`${FF}:${cF.length}`);
      return `${KF}:${(0,BK.t)(AF.join())}`
    }
    var RK = IF(5744),
      pK = IF(5051),
      fK = IF(44192),
      MK = IF(1041),
      eK = IF(5053),
      DK = IF(120),
      LK = IF(4660),
      CK = IF(4631),
      xK = IF(4650),
      aK = IF(4638),
      qK = IF(5823),
      PK = IF(5555),
      TK = IF(39078),
      dK = IF(39071);
    var XK = IF(5220),
      yK = IF(3740),
      lK = IF(1905),
      HK = IF(1945),
      OK = IF(1496),
      UK = IF(1096),
      hK = IF(785),
      mK = IF(958),
      nK = IF(42084),
      ZK = IF(3742),
      jK = IF(6523),
      NK = IF(4290),
      wK = IF(44194);
    const EK = 1e3 / 72,
      gK = 1e3,
      WK = {
        look: 1 / 0,
        press: 1 / 0
      };
    let vK = null,
      Fs = !1;

    function cs(FF, cF) {
      if (!Fs) return;
      null !== vK && vK[cF ? "lookStamps" : "pressStamps"]++;
      const IF = cF ? "look" : "press";
      FF < WK[IF] && (WK[IF] = FF)
    }

    function Is(FF, cF, IF, KF) {
      if ("mid_frames" !== cF) return FF;
      const {
        parts: sF,
        overridden: AF
      } = (0, aK.l)();
      if (!sF.has("transfer")) return console.info(`[mid frames] parts ${[...sF].join(",")||"none"}: no transfer`), FF;
      AF && console.info(`[mid frames] parts ${[...sF].join(",")}`);
      const uF = IF ? KF ? function() {
        var FF;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const cF = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === cF || void 0 === cF || null === (FF = cF.getExtension("WEBGL_lose_context")) || void 0 === FF || FF.loseContext(), null !== cF
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== uF ? (console.info(`[mid frames] none this session: ${uF}`), FF) : FF.transferControlToOffscreen()
    }
    class Ks {
      constructor() {
        this.element = null
      }
      set(FF) {
        if (FF === (null !== this.element)) return;
        var cF;
        if (!FF) return null === (cF = this.element) || void 0 === cF || cF.remove(), void(this.element = null);
        const IF = document.createElement("div");
        IF.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(IF), IF.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = IF
      }
    }
    class ss {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = FF, this.sumMs = 0, this.count = 0
      }
      add(FF) {
        this.sumMs += FF, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * FF) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class As {
      constructor(FF, cF, IF) {
        var KF, sF;
        this.arm = FF, this.offscreen = cF, this.host = IF, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Ks, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, NK.o)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new ss(null === (KF = this.lagSamples) || void 0 === KF ? void 0 : KF.raf), this.lagMid = new ss(null === (sF = this.lagSamples) || void 0 === sF ? void 0 : sF.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: AF,
          overridden: uF
        } = (0, aK.l)();
        this.parts = AF, this.partsOverridden = uF, this.since = performance.now(), Fs = !0, WK.look = 1 / 0, WK.press = 1 / 0, null !== this.lagSamples && (vK = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(FF, cF, IF, KF) {
          window.__bloxdMidFrameLag = () => ({
            arm: FF,
            offscreen: cF,
            raf: us(IF.raf),
            mid: us(IF.mid),
            counts: {
              ...KF
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, vK))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(FF, cF) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && FF && !(0, wK.f)(gK, cF)
      }
      animationFrame(FF) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(FF - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = FF
      }
      afterAnimationFrame(FF, cF, IF) {
        const KF = performance.now();
        "drawn" === cF && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, KF, !0));
        const sF = this.host.inGame();
        if (this.hold.set(this.holds(sF, KF)), KF - this.since >= 6e4 && this.MG(KF), !this.drawsMids) return;
        const AF = this.intervalMs(),
          uF = this.skipWhy(sF, AF, cF, KF - IF, KF);
        null === uF ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, FF + AF / 2 - KF))) : this.skip(uF)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), Fs = !1, this.MG(performance.now())
      }
      skipWhy(FF, cF, IF, KF, sF) {
        return FF ? document.hidden ? "hidden" : (0, wK.f)(gK, sF) ? "projected" : cF >= EK && cF <= 20 ? "paced" === IF ? "gpu_paced" : Math.max(KF, this.midCostMs) > cF / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, wK.f)(gK, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const FF = performance.now(),
          cF = this.host.runMid(FF);
        switch (this.midCostMs = performance.now() - FF, cF) {
          case XI.Lb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case XI.Lb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case XI.Lb.NotDrawn:
            this.skip("not_drawn");
            break;
          case XI.Lb.Refused:
            this.skip("refused"), this.countRefusal(FF)
        }
      }
      intervalMs() {
        var FF;
        const cF = [...this.intervals].sort(((FF, cF) => FF - cF));
        return 0 === cF.length ? Number.NaN : null !== (FF = cF[cF.length >> 1]) && void 0 !== FF ? FF : Number.NaN
      }
      skip(FF) {
        var cF;
        this.skips.set(FF, (null !== (cF = this.skips.get(FF)) && void 0 !== cF ? cF : 0) + 1), null !== this.lagSamples && this.count(`skip_${FF}`)
      }
      countRefusal(FF) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const cF = this.host.midRefusal(FF);
        0 === cF && this.count("refused_unexplained");
        for (let IF = 0; IF < 32; IF++) cF & 1 << IF && this.count(`refused_bit_${IF}`)
      }
      count(FF) {
        var cF;
        null !== this.lagSamples && null !== vK && (vK[FF] = (null !== (cF = vK[FF]) && void 0 !== cF ? cF : 0) + 1)
      }
      drew(FF, cF, IF) {
        const KF = IF ? Math.min(WK.look, WK.press) : WK.look;
        KF !== 1 / 0 && FF.add(cF - KF), WK.look = 1 / 0, IF && (WK.press = 1 / 0)
      }
      MG(FF) {
        var cF, IF;
        const KF = (FF - this.since) / 1e3;
        if (0 === this.rafDrawn || KF <= 0) return void(this.since = FF);
        const sF = this.intervalMs(),
          AF = {
            seconds: Math.round(KF),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / KF * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(sF) ? Math.round(10 * sF) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [uF, iF] of this.skips) AF[`skip_${uF}`] = iF;
        (0, YI.logClientMeasurement)("mid_frames", AF, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = FF, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new ss(null === (cF = this.lagSamples) || void 0 === cF ? void 0 : cF.raf), this.lagMid = new ss(null === (IF = this.lagSamples) || void 0 === IF ? void 0 : IF.mid)
      }
    }

    function us(FF) {
      const cF = [...FF].sort(((FF, cF) => FF - cF)),
        IF = FF => {
          var IF;
          return 0 === cF.length ? null : null !== (IF = cF[Math.min(cF.length - 1, Math.ceil(FF * cF.length) - 1)]) && void 0 !== IF ? IF : null
        };
      return {
        n: cF.length,
        p50: IF(.5),
        p90: IF(.9),
        p99: IF(.99)
      }
    }
    const is = new Set([XI.vb.KeyDown, XI.vb.MouseMove, XI.vb.MouseDown, XI.vb.Wheel, XI.vb.TouchStart, XI.vb.TouchMove]);

    function bs(FF) {
      return (FF.shiftKey ? XI.Mb.Shift : 0) | (FF.ctrlKey ? XI.Mb.Ctrl : 0) | (FF.altKey ? XI.Mb.Alt : 0) | (FF.metaKey ? XI.Mb.Meta : 0) | ("repeat" in FF && FF.repeat ? XI.Mb.Repeat : 0) | (FF.isTrusted ? 0 : XI.Mb.Untrusted | function(FF) {
        try {
          const {
            editable: cF,
            outsideView: IF
          } = (0, nK.h)(FF.target);
          return (cF ? XI.Mb.UntrustedEditable : 0) | (IF ? XI.Mb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(FF))
    }

    function os(FF) {
      return "touchOnly" !== (0, hK.d)() && "function" === typeof FF.requestPointerLock && !(0, UK.g)(navigator.userAgent)
    }

    function rs(FF) {
      return 0 === FF.button ? FF.altKey ? jK.j["Alt+Left Click"] : jK.j.Mouse1 : 1 === FF.button ? jK.j.Mouse2 : jK.j.Mouse3
    }
    const Gs = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      ks = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Qs = 32768,
      Ys = 1;

    function zs(FF) {
      return Math.min(Math.max(Math.round(FF), 0), 65535)
    }

    function Bs(FF, cF, IF) {
      const KF = [],
        sF = (FF, cF, IF, sF) => {
          const AF = FF => {
            (0, HK.x)(FF) || IF(FF)
          };
          FF.addEventListener(cF, AF, sF), KF.push((() => {
            FF.removeEventListener(cF, AF, sF)
          }))
        },
        AF = {
          capture: !0,
          passive: !0
        },
        uF = (FF, IF, KF, sF, AF) => (!(0, ZK.e)() || !is.has(FF)) && (cF(FF, IF, KF, sF, AF), !0),
        iF = () => document.pointerLockElement === FF,
        bF = (0, mK.f)(),
        oF = FF => {
          FF.ctrlKey && IF.ctrlCombosAreGames() && !(0, AK.e)(FF.target) && FF.preventDefault()
        },
        rF = (FF, KF, sF) => {
          IF.inspect(FF, KF, !1), cF(XI.vb.KeyUp, KF, 0, 0, (0, yK.v)(sF, FF.timeStamp)), IF.keyReleased(KF)
        },
        GF = new Map,
        kF = (FF, cF, IF) => FF[IF] || ("AltRight" === cF || "ControlLeft" === cF) && FF.getModifierState("AltGraph"),
        QF = new Map,
        YF = () => {
          GF.clear(), QF.clear()
        },
        zF = FF => {
          if (FF.isTrusted && document.hasFocus())
            for (const [cF, IF] of QF) QF.delete(cF), kF(FF, cF, IF) || (GF.delete(cF), rF(FF, jK.j[cF], bs(FF)))
        };
      FF.tabIndex = -1;
      let BF = 0,
        JF = 0;
      const SF = () => {
          const cF = FF.getBoundingClientRect();
          BF = cF.left, JF = cF.top
        },
        VF = !IF.canLock(),
        tF = VF && (0, UK.g)(navigator.userAgent);
      let RF = "mouse";
      const pF = () => !iF() && ("mouse" === RF || !IF.touchUiShown()),
        fF = (FF, cF, IF) => {
          const KF = (zs(FF.clientX - BF) | zs(FF.clientY - JF) << 16) >>> 0;
          uF(XI.vb.MouseMove, XI.Qb.Point, cF, IF, KF)
        };
      let MF = !1,
        eF = 0;
      const DF = () => {
        MF && (MF = !1, IF.viewShown() && (0, iI.T)())
      };
      KF.push((() => {
        clearTimeout(eF)
      })), sF(window, "keydown", (FF => {
        "Escape" === FF.key ? (0, iI.G)(!0) : FF.repeat || (0, AK.e)(FF.target) || (MF = !0, clearTimeout(eF), eF = window.setTimeout(DF, 0))
      }), AF), sF(window, "keydown", (FF => {
        DF(), oF(FF), zF(FF);
        const cF = jK.j[FF.code];
        if ("number" !== typeof cF || !IF.viewShown()) return;
        const KF = (0, AK.e)(FF.target);
        KF || !IF.prevents(cF) && !Gs.has(FF.code) || FF.preventDefault(), FF.repeat || IF.inspect(FF, cF, !0), uF(XI.vb.KeyDown, cF, 0, 0, (0, yK.v)(bs(FF), FF.timeStamp)) && GF.set(FF.code, cF), KF || IF.keyPressed(cF)
      }), {
        capture: !1,
        passive: !1
      }), sF(window, "keyup", (FF => {
        "Escape" === FF.key && (0, iI.G)(!1), oF(FF), GF.delete(FF.code), QF.delete(FF.code), zF(FF);
        const cF = jK.j[FF.code];
        "number" === typeof cF && rF(FF, cF, bs(FF))
      }), {
        capture: !0,
        passive: !1
      }), sF(window, "mousemove", (FF => {
        "mouse" === RF && pF() ? fF(FF, FF.movementX, FF.movementY) : iF() ? (cs(FF.timeStamp, !0), uF(XI.vb.MouseMove, XI.Qb.Stamped, FF.movementX, FF.movementY, (0, yK.v)(0, FF.timeStamp))) : uF(XI.vb.MouseMove, 0, FF.movementX, FF.movementY, 0)
      }), AF);
      let LF = 0,
        CF = 0;
      const xF = [];
      let aF = !1,
        qF = !1;
      sF(FF, "mousedown", (FF => {
        if ((0, ZK.e)()) return;
        zF(FF);
        const KF = 1 << FF.button;
        if (!iF() && (0, iI.R)() && (0, iI.g)() && (qF = !0, !aF)) return void(LF |= KF);
        LF &= ~KF;
        const sF = FF.button <= 2 ? rs(FF) : void 0;
        void 0 !== sF && (xF[FF.button] = sF, IF.inspect(FF, sF, !0)), pF() && fF(FF, 0, 0), cF(XI.vb.MouseDown, FF.button, FF.clientX, FF.clientY, (0, yK.v)(bs(FF), FF.timeStamp)), CF |= KF, void 0 !== sF && IF.keyPressed(sF)
      }), AF), sF(window, "mouseup", (FF => {
        var KF;
        zF(FF);
        const sF = 1 << FF.button,
          AF = 0 !== (LF & ~CF & sF);
        if (LF &= ~sF, CF &= ~sF, AF) return;
        const uF = FF.button <= 2 ? null !== (KF = xF[FF.button]) && void 0 !== KF ? KF : rs(FF) : void 0;
        void 0 !== uF && IF.inspect(FF, uF, !1), cF(XI.vb.MouseUp, FF.button, FF.clientX, FF.clientY, (0, yK.v)(bs(FF), FF.timeStamp)), void 0 !== uF && IF.keyReleased(uF)
      }), AF), sF(FF, "contextmenu", (FF => {
        FF.preventDefault()
      }), {
        passive: !1
      });
      const PF = FF => {
        (iF() || (0, iI.p)() && (0, OK.v)()) && (FF.ctrlKey || bF && !document.fullscreenElement) && FF.preventDefault()
      };
      sF(FF, "wheel", (FF => {
        PF(FF), zF(FF), uF(XI.vb.Wheel, FF.deltaMode, FF.deltaX, FF.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const TF = {
          capture: !0,
          passive: !1
        },
        dF = FF => {
          FF ? window.addEventListener("wheel", PF, TF) : window.removeEventListener("wheel", PF, TF)
        };
      dF((0, iI.p)()), KF.push((0, iI.w)(dF)), KF.push((() => {
        dF(!1)
      }));
      const XF = new Map,
        yF = new Set,
        lF = FF => {
          const cF = "stylus" === FF.touchType;
          for (const IF of XF.values())
            if (!IF.touched && (cF || Math.abs(FF.clientX - IF.x) <= Ys && Math.abs(FF.clientY - IF.y) <= Ys)) return IF.touched = !0, !0;
          return !1
        },
        HF = FF => 32767 & FF,
        OF = new Set,
        UF = FF => IF => {
          cs(IF.timeStamp, FF === XI.vb.TouchMove);
          const KF = (0, yK.v)(bs(IF), IF.timeStamp);
          FF !== XI.vb.TouchStart && FF !== XI.vb.TouchMove || ((FF, IF) => {
            const KF = FF.touches;
            if (KF)
              for (const sF of OF) {
                let FF = !1;
                for (let cF = 0; cF < KF.length && !FF; cF++) FF = HF(KF[cF].identifier) === sF;
                FF || (OF.delete(sF), cF(XI.vb.TouchCancel, sF, 0, 0, IF))
              }
          })(IF, KF);
          const sF = IF.changedTouches;
          for (let cF = 0; cF < sF.length; cF++) {
            const IF = sF[cF];
            if (FF === XI.vb.TouchStart && lF(IF) && yF.add(IF.identifier), yF.has(IF.identifier)) {
              FF !== XI.vb.TouchEnd && FF !== XI.vb.TouchCancel || yF.delete(IF.identifier);
              continue
            }
            const AF = HF(IF.identifier),
              iF = uF(FF, AF, IF.clientX - BF, IF.clientY - JF, KF);
            FF === XI.vb.TouchStart ? iF && OF.add(AF) : FF !== XI.vb.TouchMove && OF.delete(AF)
          }
        },
        hF = UF(XI.vb.TouchStart);
      sF(FF, "touchstart", (FF => {
        FF.preventDefault(), (0, ZK.e)() || (IF.touchStarting(), hF(FF))
      }), {
        passive: !1
      }), sF(FF, "touchmove", UF(XI.vb.TouchMove), AF), sF(FF, "touchend", UF(XI.vb.TouchEnd), AF), sF(FF, "touchcancel", UF(XI.vb.TouchCancel), AF);
      const mF = FF => Qs | 32767 & FF,
        nF = (FF, cF) => {
          uF(FF, mF(cF.pointerId), cF.clientX - BF, cF.clientY - JF, (0, yK.v)(bs(cF), cF.timeStamp))
        };
      sF(window, "pointerdown", (cF => {
        RF = cF.pointerType, "mouse" === cF.pointerType && cF.target !== FF && IF.viewShown() && (0, iI.U)()
      }), AF), sF(FF, "pointerdown", (FF => {
        "pen" === FF.pointerType && 0 === FF.button && (0, iI.p)() && (0, OK.v)() && (FF.preventDefault(), (0, ZK.e)() || (XF.set(FF.pointerId, {
          x: FF.clientX,
          y: FF.clientY,
          touched: !1
        }), IF.touchStarting(), nF(XI.vb.TouchStart, FF)))
      }), {
        passive: !1
      }), sF(window, "pointermove", (FF => {
        RF = (FF => tF && "touch" === FF.pointerType && 0 === FF.buttons)(FF) ? "mouse" : FF.pointerType, XF.has(FF.pointerId) && nF(XI.vb.TouchMove, FF), "mouse" !== RF && pF() && fF(FF, 0, 0)
      }), AF);
      const ZF = FF => cF => {
        XF.delete(cF.pointerId) && nF(FF, cF)
      };
      sF(window, "pointerup", ZF(XI.vb.TouchEnd), AF), sF(window, "pointercancel", ZF(XI.vb.TouchCancel), AF);
      let jF = 0,
        NF = !1;
      const wF = () => {
          jF = 0, NF && IF.coverHeld() || (SF(), IF.resized())
        },
        EF = () => {
          if (NF && IF.coverHeld()) return;
          const FF = IF.sizeCanvas();
          null !== FF && (NF = !0, cF(XI.vb.Resize, 0, FF.cssWidth, FF.cssHeight, (0, yK.m)(FF.renderScale))), SF(), IF.resized(), 0 === jF && (jF = requestAnimationFrame(wF))
        };
      sF(window, "resize", EF, AF), KF.push(IF.watchRenderScale(EF)), KF.push((() => {
        cancelAnimationFrame(jF)
      })), sF(window, "focus", (FF => {
        FF.isTrusted && (cF(XI.vb.Focus, 0, 0, 0, 0), IF.viewShown() && (0, iI.U)())
      }), {
        passive: !0
      });
      const gF = () => {
          (0, iI.G)(!1), LF = 0
        },
        WF = () => {
          OF.clear(), XF.clear(), yF.clear()
        };
      let vF = 0,
        Fc = 0;
      sF(window, "blur", (KF => {
        gF(), (0, iI.l)();
        for (const FF of GF.keys()) {
          const cF = ks.get(FF);
          void 0 !== cF && QF.set(FF, cF)
        }
        KF.isTrusted && ((FF => {
          for (const [IF, KF] of XF) cF(XI.vb.TouchCancel, mF(IF), KF.x, KF.y, (0, yK.v)(0, FF));
          XF.clear()
        })(KF.timeStamp), cF(XI.vb.Blur, XI.q.KeepTouches, 0, 0, 0)), bF && KF.isTrusted && (clearTimeout(Fc), Fc = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const FF of GF.values()) rF(KF, FF, 0);
            YF()
          }
        }), 0)), clearTimeout(vF), vF = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, OK.v)() && IF.viewShown() && FF.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), KF.push((() => {
        clearTimeout(vF), clearTimeout(Fc)
      })), sF(window, "mousedown", (cF => {
        bF && cF.isTrusted && !document.hasFocus() && (0, OK.v)() && IF.viewShown() && (window.focus(), FF.focus({
          preventScroll: !0
        }))
      }), AF), sF(document, "visibilitychange", (() => {
        document.hidden ? (cF(XI.vb.Blur, 0, 0, 0, 0), WF()) : document.hasFocus() && cF(XI.vb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), KF.push((0, ZK.k)((() => {
        gF(), cF(XI.vb.Blur, XI.q.Release, 0, 0, 0), IF.keysReleased(), YF(), CF = 0, WF(), cF(XI.vb.Joystick, 0, 0, 0, 0), document.hasFocus() && cF(XI.vb.Focus, 0, 0, 0, 0)
      })));
      const cc = () => VF && !(0, iI.p)() ? XI.cc.Lockless : XI.cc.Released,
        Ic = () => {
          iF() && (aF = !1, qF = !1), cF(XI.vb.PointerLock, iF() ? XI.cc.Locked : cc(), 0, 0, 0), (0, iI.O)(iF())
        };
      return sF(document, "pointerlockchange", Ic, {
        passive: !0
      }), sF(document, "pointerlockerror", (() => {
        aF ||= qF, qF = !1, (0, iI.v)()
      }), {
        passive: !0
      }), VF && KF.push((0, iI.w)((() => {
        cF(XI.vb.PointerLock, cc(), 0, 0, 0)
      }))), EF(), cF(document.hasFocus() ? XI.vb.Focus : XI.vb.Blur, 0, 0, 0, 0), Ic(), () => {
        for (const FF of KF.splice(0)) FF()
      }
    }
    var Ss = IF(4960),
      Vs = IF(36367),
      ts = IF(36356),
      Rs = IF(2272);
    const ps = new Map(jK.e.map(((FF, cF) => [FF, cF]))),
      fs = ["jump", "primary-fire", "alt-fire"],
      Ms = ["primary-fire", "alt-fire"];

    function es(FF) {
      return `${Rs.d}${FF}`
    }
    const Ds = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Ls(FF) {
      const cF = [];
      for (const IF of FF) {
        const FF = "string" === typeof IF ? jK.j[IF] : void 0;
        "number" === typeof FF && cF.push(FF)
      }
      return cF
    }
    class Cs {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [FF, cF] of Object.entries(jK.g)) this.keys.set(FF, cF);
        this.updateKeySets()
      }
      prevents(FF) {
        return this.preventKeys.has(FF)
      }
      moves(FF) {
        return this.movementKeys.has(FF)
      }
      checks(FF, cF) {
        return (cF ? this.checkedDown : this.checkedUp).has(FF)
      }
      sync(FF, cF) {
        for (const [IF, KF] of this.keys) {
          const sF = FF(es(IF)),
            AF = Array.isArray(sF) ? Ls(sF) : jK.g[IF];
          (AF.length !== KF.length || AF.some(((FF, cF) => FF !== KF[cF]))) && this.bind(IF, AF, cF)
        }
      }
      bind(FF, cF, IF) {
        const KF = ps.get(FF);
        if (void 0 !== KF) {
          IF(XI.vb.Binding, 0, 0, 0, KF | XI.m.Clear << 8);
          for (const AF of [...cF, ...null !== (sF = jK.h[FF]) && void 0 !== sF ? sF : []]) {
            var sF;
            IF(XI.vb.Binding, AF, 0, 0, KF | XI.m.Add << 8)
          }
          this.keys.set(FF, cF), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const KF of jK.k)
          for (const cF of null !== (FF = this.keys.get(jK.e[KF])) && void 0 !== FF ? FF : []) {
            var FF;
            this.preventKeys.add(cF)
          }
        this.movementKeys.clear();
        for (const KF of Ds)
          for (const FF of null !== (cF = this.keys.get(KF)) && void 0 !== cF ? cF : []) {
            var cF;
            this.movementKeys.add(FF)
          }
        for (const [KF, sF] of [
            [this.checkedDown, fs],
            [this.checkedUp, Ms]
          ]) {
          KF.clear();
          for (const FF of sF)
            for (const cF of null !== (IF = this.keys.get(FF)) && void 0 !== IF ? IF : []) {
              var IF;
              KF.add(cF)
            }
        }
      }
    }
    var xs = IF(6519),
      as = IF(39632);
    const qs = "[bloxd-wasm-client]";

    function Ps() {
      return "inGame" === kc.c.get("gameState") && !(0, lK.o)()
    }
    let Ts = null;

    function ds(FF, cF) {
      Ts && cF.writePendingInput() && Ts.push(function(FF, cF) {
        let IF = "";
        for (const KF of cF) IF += KF.toString(16).padStart(2, "0");
        return IF ? `${FF} ${IF}` : String(FF)
      }(FF, cF.rings.input.written()))
    }
    const Xs = [];

    function ys(FF, cF, IF, KF) {
      FF === XI.ab.InputAction && KF === XI.rb && Xs.push(cF.getUint32(IF, !0))
    }
    var ls = IF(44196),
      Hs = IF(39021);
    const Os = 6e4,
      Us = 3e5;
    var hs = IF(5438);
    var ms = IF(39120),
      ns = IF(44198),
      Zs = IF(13);

    function Ns(FF, cF) {
      const IF = Zs.mb.encode(cF);
      ! function(FF, cF) {
        let IF = cF >= 0 ? 2 * cF : 2 * -cF - 1;
        for (; IF >= 128;) FF.push(IF % 128 | 128), IF = Math.floor(IF / 128);
        FF.push(IF)
      }(FF, IF.length);
      for (const KF of IF) FF.push(KF)
    }
    let ws, Es, gs;
    (() => {
      const FF = ["length", 1, 0, 7, 6, 2, 212, "d", "h", 5, "s", "e", "resolv", "then", 3, "c", !1, void 0, 4, "a", "b", "postCo", "okies", 42, 28, 27, !0, 113, 179, 37, 141, 33554432, 67108864, 111, 136, 184, null, "Block ", "image "];

      function cF() {}
      const KF = (FF[2], Zs[FF[10]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        sF = (FF[2], Zs[FF[10]])("QkFCWUxPTg=="),
        AF = (FF[2], Zs[FF[10]])("QW5kZXNpdGU="),
        uF = (FF[2], Zs[FF[10]])("U21vb3RoIEdyYW5pdGU="),
        iF = (FF[2], Zs[FF[10]])("RGlvcml0ZQ=="),
        bF = async (KF, sF, AF, uF) => {
          "qlfZd2" in cF && function(...cF) {
            cF[FF[0]] = FF[2]
          }();
          const [{
            clientSideServerUrls: iF
          }, {
            HttpPayloadType: bF,
            ["postJsonWithMetricsCookiesAndCustomRespons" + FF[11]]: oF
          }] = await Promise.all([Promise[FF[12] + FF[11]]()[FF[13]]((() => IF(1400))), Promise[FF[12] + FF[11]]()[FF[13]](((...KF) => (KF[FF[0]] = FF[2], "B6ECAh" in cF && function(...cF) {
            rF(cF[FF[0]] = FF[2], cF[FF[20]] = function(...IF) {
              return rF(IF[FF[0]] = FF[14], IF[FF[14]] = {}), IF[FF[5]].length !== IF[FF[2]].length + IF[FF[1]].length ? FF[16] : cF[FF[15]](IF[FF[2]], IF[FF[1]], IF[FF[5]], FF[2], FF[2], FF[2], IF[FF[14]])
            }, cF[FF[15]] = function(...IF) {
              return rF(IF[FF[0]] = FF[3], IF[FF[19]] = FF[16]), IF[FF[9]] >= IF[FF[5]].length ? FF[26] : IF[FF[4]]["" + IF[FF[14]] + IF[FF[18]] + IF[FF[9]]] !== FF[17] ? IF[FF[4]]["" + IF[FF[14]] + IF[FF[18]] + IF[FF[9]]] : (IF[FF[5]][IF[FF[9]]] === IF[FF[2]][IF[FF[14]]] && IF[FF[5]][IF[FF[9]]] === IF[FF[1]][IF[FF[18]]] ? IF[FF[19]] = cF[FF[15]](IF[FF[2]], IF[FF[1]], IF[FF[5]], IF[FF[14]] + FF[1], IF[FF[18]], IF[FF[9]] + FF[1], IF[FF[4]]) || cF[FF[15]](IF[FF[2]], IF[FF[1]], IF[FF[5]], IF[FF[14]], IF[FF[18]] + FF[1], IF[FF[9]] + FF[1], IF[FF[4]]) : IF[FF[5]][IF[FF[9]]] === IF[FF[2]][IF[FF[14]]] ? IF[FF[19]] = cF[FF[15]](IF[FF[2]], IF[FF[1]], IF[FF[5]], IF[FF[14]] + FF[1], IF[FF[18]], IF[FF[9]] + FF[1], IF[FF[4]]) : IF[FF[5]][IF[FF[9]]] === IF[FF[1]][IF[FF[18]]] && (IF[FF[19]] = cF[FF[15]](IF[FF[2]], IF[FF[1]], IF[FF[5]], IF[FF[14]], IF[FF[18]] + FF[1], IF[FF[9]] + FF[1], IF[FF[4]])), IF[FF[4]]["" + IF[FF[14]] + IF[FF[18]] + IF[FF[9]]] = IF[FF[19]], IF[FF[19]])
            }, console.log(cF[FF[20]]))
          }(), IF(1322))))]), GF = iF.getHttpUrlFromWebSocketUrl(KF.endpoint), kF = KF[FF[21] + FF[22]] === FF[36] ? FF[17] : await KF[FF[21] + FF[22]]();
          await oF("" + GF + sF, AF, {
            ["retrie" + FF[10]]: uF
          }, bF.blob, kF)
        };
      ws = async (IF, KF) => {
        const sF = function(FF, cF, IF, KF) {
          const sF = [];
          Ns(sF, FF), Ns(sF, cF), Ns(sF, IF);
          for (const AF of KF) sF.push(AF);
          return sF
        }(IF.game, IF.lobby, IF.sessionId, KF);
        try {
          function AF(...cF) {
            rF(cF[FF[0]] = FF[2], cF[FF[23]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", cF[FF[20]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", cF[FF[24]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", cF[FF[23]].match(cF[FF[20]] + cF[FF[24]]))
          }
          "C_3LZm" in cF && AF(), await bF(IF, "/persisted/keep-alive", {
            type: "zG",
            data: sF
          }, FF[14])
        } catch (uF) {
          function oF(...cF) {
            rF(cF[FF[0]] = FF[2], cF[FF[19]] = function(...IF) {
              return rF(IF[FF[0]] = FF[14], IF[-FF[25]] = {}), IF[FF[5]].length !== IF[FF[2]].length + IF[FF[1]].length ? FF[16] : cF[FF[1]](IF[FF[2]], IF[FF[1]], IF[FF[5]], FF[2], FF[2], FF[2], IF[-FF[25]])
            }, cF[FF[1]] = function(IF, KF, sF, AF, uF, iF, bF) {
              var oF = FF[16];
              return iF >= sF.length ? FF[26] : bF["" + AF + uF + iF] !== FF[17] ? bF["" + AF + uF + iF] : (sF[iF] === IF[AF] && sF[iF] === KF[uF] ? oF = cF[FF[1]](IF, KF, sF, AF + FF[1], uF, iF + FF[1], bF) || cF[FF[1]](IF, KF, sF, AF, uF + FF[1], iF + FF[1], bF) : sF[iF] === IF[AF] ? oF = cF[FF[1]](IF, KF, sF, AF + FF[1], uF, iF + FF[1], bF) : sF[iF] === KF[uF] && (oF = cF[FF[1]](IF, KF, sF, AF, uF + FF[1], iF + FF[1], bF)), bF["" + AF + uF + iF] = oF, oF)
            }, console.log(cF[FF[19]]))
          }
          "EMlFaI" in cF && oF(), console.warn(uF)
        }
      };
      const oF = (...IF) => (IF[FF[0]] = FF[5], "GliTe7m" in cF && function(...cF) {
        rF(cF[FF[0]] = FF[2], cF[-FF[28]] = function(...IF) {
          return rF(IF[FF[0]] = FF[14], IF[FF[19]] = {}), IF[FF[5]].length !== IF[FF[2]].length + IF[FF[1]].length ? FF[16] : cF[-FF[27]](IF[FF[2]], IF[FF[1]], IF[FF[5]], FF[2], FF[2], FF[2], IF[FF[19]])
        }, cF[-FF[27]] = function(...IF) {
          return rF(IF[FF[0]] = FF[3], IF[FF[19]] = FF[16]), IF[FF[9]] >= IF[FF[5]].length ? FF[26] : IF[FF[4]]["" + IF[FF[14]] + IF[FF[18]] + IF[FF[9]]] !== FF[17] ? IF[FF[4]]["" + IF[FF[14]] + IF[FF[18]] + IF[FF[9]]] : (IF[FF[5]][IF[FF[9]]] === IF[FF[2]][IF[FF[14]]] && IF[FF[5]][IF[FF[9]]] === IF[FF[1]][IF[FF[18]]] ? IF[FF[19]] = cF[-FF[27]](IF[FF[2]], IF[FF[1]], IF[FF[5]], IF[FF[14]] + FF[1], IF[FF[18]], IF[FF[9]] + FF[1], IF[FF[4]]) || cF[-FF[27]](IF[FF[2]], IF[FF[1]], IF[FF[5]], IF[FF[14]], IF[FF[18]] + FF[1], IF[FF[9]] + FF[1], IF[FF[4]]) : IF[FF[5]][IF[FF[9]]] === IF[FF[2]][IF[FF[14]]] ? IF[FF[19]] = cF[-FF[27]](IF[FF[2]], IF[FF[1]], IF[FF[5]], IF[FF[14]] + FF[1], IF[FF[18]], IF[FF[9]] + FF[1], IF[FF[4]]) : IF[FF[5]][IF[FF[9]]] === IF[FF[1]][IF[FF[18]]] && (IF[FF[19]] = cF[-FF[27]](IF[FF[2]], IF[FF[1]], IF[FF[5]], IF[FF[14]], IF[FF[18]] + FF[1], IF[FF[9]] + FF[1], IF[FF[4]])), IF[FF[4]]["" + IF[FF[14]] + IF[FF[18]] + IF[FF[9]]] = IF[FF[19]], IF[FF[19]])
        }, console.log(cF[-FF[28]]))
      }(), Object.getOwnPropertyDescriptor(IF[FF[2]], IF[FF[1]]));

      function rF() {
        rF = function() {}
      }
      Es = (...IF) => {
        if (IF[FF[0]] = FF[2], "MaTjbj" in cF && function(...cF) {
            cF[FF[0]] = FF[2]
          }(), (FF[2], Zs.M)(), oF(navigator, KF) !== FF[17]) {
          function bF(...cF) {
            function IF(...cF) {
              return cF[FF[0]] = FF[1], cF[FF[2]][FF[1]] * FF[32] + (cF[FF[2]][FF[2]] < FF[2] ? FF[31] | cF[FF[2]][FF[2]] : cF[FF[2]][FF[2]])
            }

            function KF(...cF) {
              switch (cF[FF[0]] = FF[1], ((cF[FF[2]] & FF[31]) !== FF[2]) * FF[1] + (cF[FF[2]] < FF[2]) * FF[5]) {
                case FF[2]:
                  return [cF[FF[2]] % FF[31], Math.trunc(cF[FF[2]] / FF[32])];
                case FF[1]:
                  return [cF[FF[2]] % FF[31] - FF[31], Math.trunc(cF[FF[2]] / FF[32]) + FF[1]];
                case FF[5]:
                  return [((cF[FF[2]] + FF[31]) % FF[31] + FF[31]) % FF[31], Math.round(cF[FF[2]] / FF[32])];
                case FF[14]:
                  return [cF[FF[2]] % FF[31], Math.trunc(cF[FF[2]] / FF[32])]
              }
            }
            cF[FF[0]] = FF[2], rF(cF[FF[20]] = IF([FF[5], FF[18]]), cF[FF[33]] = IF([FF[1], FF[5]]), cF[FF[7]] = cF[FF[20]] + cF[FF[33]], cF[FF[34]] = cF[FF[7]] - cF[FF[33]], cF[-FF[35]] = cF[FF[34]] * FF[5], cF[FF[9]] = cF[-FF[35]] / FF[5], console.log(KF(cF[FF[7]])), console.log(KF(cF[FF[34]])), console.log(KF(cF[-FF[35]])), console.log(KF(cF[FF[9]])))
          }
          return "JHCqDm5" in cF && bF(), AF
        }
        return oF(window, sF) === FF[17] ? uF : iF
      }, gs = async KF => {
        try {
          function sF(...cF) {
            cF[FF[0]] = FF[2];
            const IF = require("path"),
              {
                version: KF
              } = require("../../package"),
              {
                version: sF
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: AF
              } = require("@redacted/components/package"),
              {
                sdkVersion: uF
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), IF.resolve(__dirname, "../redacted.js")
          }
          "o7j2bF" in cF && sF();
          const AF = Es(),
            {
              retryTransientHttpFailures: iF
            } = await Promise[FF[12] + FF[11]]()[FF[13]]((() => IF(2063)));
          await iF(FF[37] + FF[38] + "post", (() => bF(KF, "/images/" + AF + ".png", {
            block: AF
          }, FF[2])), 8e3)
        } catch (uF) {
          function rF(...cF) {
            cF[FF[0]] = FF[2]
          }
          "mrbITh" in cF && rF(), console.error(FF[37] + FF[38] + "post failed:", uF)
        }
      }
    })();
    var Ws = IF(44148);
    const vs = 1e3 * Ws.c.seatReservationSeconds - 3e3;
    class FA {
      constructor(FF) {
        var cF, IF, KF, sF;
        let AF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (cF = AF.wallNow) && void 0 !== cF ? cF : Date.now, this.monoNow = null !== (IF = AF.monoNow) && void 0 !== IF ? IF : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (KF = AF.sleep) && void 0 !== KF ? KF : gc.e, this.follow = new Ec.d(AF.signal);
        const uF = null !== (sF = AF.fetch) && void 0 !== sF ? sF : fetch;
        this.seat = (0, kK.f)(FF.endpoint, FF.roomName, FF.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (FF, cF) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), uF(FF, cF)),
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
      async take(FF) {
        if ("rematched" === this.use) return;
        (0, Ec.y)(FF);
        const cF = "pending" !== this.request,
          IF = () => {
            this.abort((0, Ec.g)(FF))
          };
        let KF;
        null === FF || void 0 === FF || FF.addEventListener("abort", IF, {
          once: !0
        });
        try {
          KF = await this.seat
        } catch (sF) {
          if ((0, Ec.y)(FF), !cF) throw sF;
          return void(this.use = "lost")
        } finally {
          null === FF || void 0 === FF || FF.removeEventListener("abort", IF)
        }
        if ((0, Ec.y)(FF), !(this.ageMs() > vs)) return this.use = "taken", KF;
        this.use = "renewed"
      }
      async reserveInstead(FF, cF) {
        try {
          return await FF()
        } catch (IF) {
          const sF = this.holdLeftMs();
          if (!(IF instanceof cc.q) || IF.code !== KF.c.duplicateLobbyNameError.code || 0 === sF) throw IF;
          return await this.sleep(sF + 500, cF), FF()
        }
      }
      release() {
        const {
          request: FF,
          use: cF
        } = this, IF = this.holdsNoSeat();
        return this.abort(), "taken" === cF || IF ? null : {
          unused: "unused" === cF ? "abandoned" : cF,
          answered: "answered" === FF,
          Tm: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var FF;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const cF = null !== (FF = this.answeredAt) && void 0 !== FF ? FF : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          IF = Math.max(this.wallNow() - cF.wall, this.monoNow() - cF.mono);
        return Math.max(0, 1e3 * Ws.c.seatReservationSeconds - IF)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(FF) {
        (0, Ec.n)(this.follow.controller, FF)
      }
    }
    var cA = IF(44204);
    const IA = new Uint8Array(0);
    class KA {
      constructor(FF) {
        if (this.options = FF, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === FF.module) return this.stopped = !0, void FF.fail("no wasm module for the meshing workers");
        FF.loadWorkers().then((FF => {
          if (this.stopped) return;
          const {
            count: cF
          } = FF;
          this.workers = FF;
          for (let IF = 0; IF < cF; IF++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let IF = 0; IF < cF; IF++) this.start(IF)
        }), (FF => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", FF))
        }))
      }
      take(FF, cF, IF) {
        const KF = this.slots[cF];
        if (FF === XI.Rd.Retire) return void(KF && !KF.gone && (this.endWorker(cF), KF.started = !1, this.giveUp(cF, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const sF = null === KF || void 0 === KF ? void 0 : KF.worker;
        if (!sF || !KF.started) return;
        const AF = IF.byteLength;
        let uF = null;
        FF === XI.Rd.Mesh && KF.heapRetries > 0 && (KF.heapRetries--, uF = this.pooled(AF, !0)), uF ??= this.buffer(AF), new Uint8Array(uF, 0, AF).set(IF), sF.postMessage({
          type: "job",
          kind: FF,
          bytes: uF,
          len: AF
        }, [uF])
      }
      takeFailedMeshJobs() {
        const FF = this.failedJobs;
        return this.failedJobs = 0, FF
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let FF = 0; FF < this.slots.length; FF++) {
          const cF = this.slots[FF];
          null !== cF.worker && (this.endWorker(FF), cF.startsWithoutResult = 0, cF.trapsWithoutResult = 0, this.tellLost(FF))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let FF = 0; FF < this.slots.length; FF++) this.start(FF)
        }
      }
      stop() {
        this.stopped = !0;
        for (const cF of this.slots) {
          var FF;
          sA(cF), null === (FF = cF.worker) || void 0 === FF || FF.terminate(), cF.worker = null, cF.started = !1
        }
      }
      start(FF) {
        const cF = this.slots[FF],
          {
            module: IF
          } = this.options,
          {
            workers: KF
          } = this;
        if (this.stopped || this.resting || cF.gone || null === IF || null === KF) return;
        if (cF.startsWithoutResult >= 3) return void this.giveUp(FF, "failed to start 3 times in a row", "no meshing worker would start");
        let sF;
        cF.startsWithoutResult++;
        try {
          sF = KF.create()
        } catch (AF) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${FF} did not start`, AF), void this.start(FF)
        }
        cF.worker = sF, sF.onmessage = IF => {
          let {
            data: KF
          } = IF;
          cF.worker === sF && this.onReply(FF, KF)
        }, sF.onmessageerror = () => {
          cF.worker === sF && this.lose(FF, "a reply could not be read")
        }, sF.onerror = IF => {
          IF.preventDefault(), cF.worker === sF && this.lose(FF, IF.message || "its script failed")
        };
        try {
          sF.postMessage({
            type: "start",
            module: IF,
            maxKeptLightStates: KF.maxKeptLightStates
          })
        } catch (AF) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${FF} could not be sent the module`, AF), sF.terminate(), cF.worker = null, void this.start(FF)
        }
        cF.watch = new cA.i(cA.c, (cF => {
          this.lose(FF, (0, cA.l)(cF), (() => {
            this.options.onStartTimeout(cF)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(FF, cF) {
        const IF = this.slots[FF];
        switch (cF.type) {
          case "started":
            sA(IF), IF.started = !0, this.options.write(0, XI.Nd.WorkerStarted, 0, FF, 0, IA);
            break;
          case "lost":
            this.lose(FF, cF.reason);
            break;
          case "memory":
            var KF, sF;
            null === (KF = (sF = this.options).onMemoryStats) || void 0 === KF || KF.call(sF, FF, cF.stats);
            break;
          case "result": {
            const KF = cF.status === XI.wb.Trapped;
            if (0 !== cF.jobId) {
              if (KF) this.countFailedJob(cF.outOfMemory, "light_trap", cF.trap);
              else if (IF.startsWithoutResult = 0, IF.trapsWithoutResult = 0, cF.status === XI.wb.Refused) {
                const IF = function(FF) {
                  if (FF.byteLength < 32) return "(no reason)";
                  const cF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength),
                    IF = Math.min(cF.getUint32(28, !0), FF.byteLength - 28 - 4);
                  return (new TextDecoder).decode(FF.subarray(32, 32 + IF)).slice(0, 200)
                }(new Uint8Array(cF.bytes, 0, cF.len));
                this.countFailedJob(OI.e.test(IF), "light_refused_input", IF), this.logRefusal(FF, IF)
              }
              cF.status === XI.wb.HeapRefused && (IF.heapRetries = Math.min(IF.heapRetries + 1, 4), this.logHeapRefusal(FF))
            }
            if (this.options.write(cF.jobId, XI.Nd.JobResult, cF.status, FF, cF.workerUs, new Uint8Array(cF.bytes, 0, cF.len)), this.recycle(cF.bytes), cF.spare && this.recycle(cF.spare), !KF) break;
            if (IF.startsWithoutResult = 0, 0 === cF.jobId) {
              this.lose(FF, `the tables trapped its wasm: ${cF.trap}`);
              break
            }
            IF.trapsWithoutResult++;
            const sF = IF.trapsWithoutResult > 6;
            IF.gone ||= sF, this.lose(FF, `a job trapped its wasm: ${cF.trap}`), sF && this.giveUp(FF, `trapped ${IF.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(FF, cF, IF) {
        if (FF) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(cF) || (this.faultsReported.add(cF), this.options.onLightFault(cF, IF));
        this.failedJobs++
      }
      logRefusal(FF, cF) {
        var IF;
        !this.refusals.has(cF) && this.refusals.size >= 16 && (cF = "(other reasons)");
        const KF = (null !== (IF = this.refusals.get(cF)) && void 0 !== IF ? IF : 0) + 1;
        this.refusals.set(cF, KF), (0, BK.x)(KF) && console.warn(`[bloxd-wasm-client] meshing worker ${FF} refused a chunk (${KF} so far for this reason): ${cF}`)
      }
      logHeapRefusal(FF) {
        this.heapRefusals++, (0, BK.x)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${FF} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(FF, cF, IF) {
        const KF = this.slots[FF];
        if (KF.gone = !0, KF.goneFor = {
            why: cF,
            failure: IF
          }, console.warn(`[bloxd-wasm-client] meshing worker ${FF} ${cF}: giving up on it`), this.slots.every((FF => FF.gone))) {
          this.stop();
          const FF = new Set(this.slots.map((FF => {
              var cF;
              return null === (cF = FF.goneFor) || void 0 === cF ? void 0 : cF.failure
            }))),
            cF = this.slots.map(((FF, cF) => {
              var IF, KF;
              return `worker ${cF} ${null!==(IF=null===(KF=FF.goneFor)||void 0===KF?void 0:KF.why)&&void 0!==IF?IF:"went"}`
            }));
          this.options.fail(1 === FF.size ? IF : `no meshing worker is left (${cF.join(", ")})`)
        }
      }
      lose(FF, cF, IF) {
        console.warn(`[bloxd-wasm-client] meshing worker ${FF} was lost: ${cF}`), this.endWorker(FF), this.stopped || (IF ? IF() : this.options.onWorkerLost(cF), this.tellLost(FF), this.start(FF))
      }
      endWorker(FF) {
        var cF, IF, KF;
        const sF = this.slots[FF];
        sA(sF), null === (cF = sF.worker) || void 0 === cF || cF.terminate(), sF.worker = null, sF.heapRetries = 0, null === (IF = (KF = this.options).onMemoryGone) || void 0 === IF || IF.call(KF, FF)
      }
      tellLost(FF) {
        const cF = this.slots[FF];
        cF.started && (cF.started = !1, this.options.write(0, XI.Nd.WorkerLost, 0, FF, 0, IA))
      }
      buffer(FF) {
        var cF;
        return null !== (cF = this.pooled(FF)) && void 0 !== cF ? cF : new ArrayBuffer(Math.max(16384, FF))
      }
      pooled(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = -1;
        for (let sF = 0; sF < this.pool.length; sF++) {
          const KF = this.pool[sF].byteLength;
          KF >= FF && (IF < 0 || (cF ? KF > this.pool[IF].byteLength : KF < this.pool[IF].byteLength)) && (IF = sF)
        }
        if (IF < 0) return null;
        const KF = this.pool[IF];
        return this.pool[IF] = this.pool[this.pool.length - 1], this.pool.pop(), KF
      }
      recycle(FF) {
        this.pool.length < 4 * this.slots.length && FF.byteLength > 0 && FF.byteLength <= 1048576 && this.pool.push(FF)
      }
    }

    function sA(FF) {
      var cF;
      null === (cF = FF.watch) || void 0 === cF || cF.cancel(), FF.watch = null
    }
    var AA = IF(39012),
      uA = IF(39037),
      iA = IF(44206),
      bA = IF(44208),
      oA = (IF(39059), IF(38795)),
      rA = IF(44213),
      GA = IF(39157);

    function kA(FF) {
      const cF = new Uint8Array(FF.length >> 2);
      for (let IF = 0; IF < cF.length; IF++) cF[IF] = FF[4 * IF + 3];
      return cF
    }
    async function QA(FF) {
      const cF = await (0, rA.k)(FF);
      try {
        const {
          width: FF,
          height: IF,
          pixels: KF
        } = (0, GA.u)(cF);
        return {
          width: FF,
          height: IF,
          alpha: kA(KF)
        }
      } finally {
        cF.close()
      }
    }
    class YA {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QA;
        this.session = FF, this.sources = cF, this.warn = IF, this.load = KF, this.nextPoll = 0, this.lY = !1, this.warned = new Set
      }
      drain(FF) {
        if (FF < this.nextPoll) return;
        this.nextPoll = FF + 250;
        const cF = this.session.sunShadowWantedTextures();
        if (cF)
          for (let IF = 0; IF + 1 < cF.length; IF += 2) this.hand(cF[IF], cF[IF + 1]);
        for (const IF of this.session.takeSunShadowWarnings()) this.warn(IF)
      }
      dispose() {
        this.lY = !0
      }
      async hand(FF, cF) {
        var IF, KF, sF, AF, uF;
        let iF, bF = null;
        try {
          if (bF = await this.sources.blockImageUrl(FF), null === bF) throw new Error(`block image ${FF} has no URL`);
          iF = await this.load(bF)
        } catch (rF) {
          var oF;
          const cF = null !== (oF = bF) && void 0 !== oF ? oF : `block image ${FF}`;
          this.warned.has(cF) || (this.warned.add(cF), this.warn(`sun shadow plane texture ${cF} didn't load: its blocks cast no shadow`, rF))
        }
        this.lY || this.session.setSunShadowTexture(FF, cF, null !== (IF = null === (KF = iF) || void 0 === KF ? void 0 : KF.width) && void 0 !== IF ? IF : 0, null !== (sF = null === (AF = iF) || void 0 === AF ? void 0 : AF.height) && void 0 !== sF ? sF : 0, null === (uF = iF) || void 0 === uF ? void 0 : uF.alpha)
      }
    }
    var zA = IF(38913),
      BA = IF(39135),
      JA = IF(44217),
      SA = IF(44219),
      VA = IF(39142),
      tA = IF(39149),
      RA = IF(36538),
      pA = IF(36296),
      fA = IF(44229);
    const MA = 8192,
      eA = new Set;
    const DA = new Set([...pA.d, "sceneDownload"]);
    var LA = IF(38953),
      CA = IF(44129);
    const xA = [1e3, 4e3],
      aA = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function qA(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aA,
        IF = 0,
        KF = !1,
        sF = null,
        AF = () => {};
      const uF = () => {
        const cF = new AbortController;
        sF = cF, FF.showScreen(cF.signal).then((FF => {
          cF.signal.aborted || (sF === cF && (sF = null), KF ||= !FF, AF())
        }))
      };
      let iF = 0;
      try {
        for (; iF < cF.length;) {
          null === sF && uF();
          const bF = new AbortController;
          if (AF = () => {
              bF.abort()
            }, await FF.sleep(cF[iF], bF.signal), KF) return {
            picked: null,
            tries: IF,
            gaveUp: !1
          };
          bF.signal.aborted || iF++, IF++;
          const oF = await FF.repick();
          if (KF) return {
            picked: null,
            tries: IF,
            gaveUp: !1
          };
          if (null !== oF) return {
            picked: oF,
            tries: IF,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: IF,
          gaveUp: !0
        }
      } finally {
        (() => {
          var FF;
          null === (FF = sF) || void 0 === FF || FF.abort(), sF = null
        })()
      }
    }
    var PA = IF(44237);
    const TA = new Uint8Array(0);
    let dA = null;

    function XA(FF) {
      return {
        aux: XI._b.AdStart | (FF ? XI._b.PreventMovement : 0),
        payload: TA
      }
    }
    var yA = IF(36267),
      lA = IF(4569),
      HA = IF(954);
    const OA = "__bloxdSceneCapture";
    const UA = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      hA = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var mA = IF(44241);
    class nA {
      constructor(FF) {
        var cF, IF;
        this.host = FF, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((FF => {
          this.landRequest = FF
        })), this.follow = FF => {
          let cF = FF;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const FF = null === this.requested && null !== cF;
            var IF;
            FF && (null === (IF = cF) || void 0 === IF || IF(null));
            const KF = await this.landing;
            var sF;
            null === KF && FF || (null === (sF = cF) || void 0 === sF || sF(KF))
          })), () => {
            cF = null
          }
        }, this.startRead = (IF = FF.store, IF.keys().then((FF => ({
          own: FF.includes(pK.e),
          oneShot: FF.includes(pK.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((FF => {
          let {
            own: cF,
            oneShot: IF
          } = FF;
          this.oneShotStored = IF, (cF || IF) && this.request()
        })), this.channel = (null !== (cF = FF.openChannel) && void 0 !== cF ? cF : pK.t)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var FF;
        if (null !== this.requested) return this.requested;
        null === (FF = this.channel) || void 0 === FF || FF.close(), this.channel = null;
        const cF = this.oneShotStored;
        return this.requested = function(FF, cF, IF) {
          return new Promise((cF => {
            cF(FF())
          })).catch((FF => (null !== cF && (0, pK.l)(cF), IF(FF), null)))
        }((() => this.host.load(cF).then((FF => (FF.setGamePackConfirm(this.confirm), this.landed = FF, FF)))), cF ? this.host.store : null, this.host.MG), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var FF;
          return null !== (FF = this.requested) && void 0 !== FF ? FF : null
        }))
      }
      setGamePackConfirm(FF) {
        var cF;
        this.confirm = FF, null === (cF = this.landed) || void 0 === cF || cF.setGamePackConfirm(FF)
      }
    }
    var ZA = IF(38803),
      jA = IF(39009),
      NA = IF(5841),
      wA = IF(39302),
      EA = IF(40925);
    const gA = yI.qb + 1,
      WA = 4096 * gA;
    class vA {
      constructor(FF, cF) {
        this.log = FF, this.take = cF, this.nu = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(FF, cF) {
        const IF = this.take();
        IF.length >= yI.nb && IF[0] > 0 && (0, NK.i)("remesh", `${IF[0]} core records lost to a full log`);
        const KF = this.nu;
        for (let sF = yI.nb; sF + yI.qb <= IF.length; sF += yI.qb) {
          for (let FF = sF; FF < sF + yI.qb; FF++) KF.push(IF[FF]);
          KF.push(FF)
        }
        if (cF || !(KF.length < WA)) {
          for (let cF = 0; cF < KF.length; cF += gA) this.feed(cF, FF);
          KF.length = 0, cF && this.log.frame(FF)
        }
      }
      feed(FF, cF) {
        var IF;
        const KF = this.nu,
          sF = (0, EA.g)(KF[FF + 1], KF[FF + 2], KF[FF + 3]),
          AF = KF[FF + 4],
          uF = KF[FF + yI.qb];
        switch (KF[FF]) {
          case yI.Sb.Edit:
            this.log.edit(sF, uF);
            break;
          case yI.Sb.Sent:
            this.latest.set(sF, AF), this.log.sent(sF, AF, KF[FF + 5], KF[FF + 6], KF[FF + 7], null !== (IF = this.unshown.get(sF)) && void 0 !== IF ? IF : EA.e, uF);
            break;
          case yI.Sb.Done: {
            this.log.received(AF, KF[FF + 5] / 1e3, uF);
            const cF = this.unshown.get(sF);
            void 0 === cF ? this.unshown.set(sF, [AF]) : cF.push(AF);
            break
          }
          case yI.Sb.Failed: {
            const FF = this.latest.get(sF);
            void 0 !== FF && FF !== AF ? this.log.reassign(sF, AF, FF) : this.log.failed(AF), this.ended(sF, AF);
            break
          }
          case yI.Sb.Shown:
            this.log.applied(sF, AF, cF), this.ended(sF, AF);
            break;
          case yI.Sb.Replaced:
            this.log.reassign(sF, AF, KF[FF + 5]), this.ended(sF, AF);
            break;
          case yI.Sb.Emptied:
            this.log.emptied(sF, cF);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${KF[FF]}`)
        }
      }
      ended(FF, cF) {
        this.latest.get(FF) === cF && this.latest.delete(FF);
        const IF = this.unshown.get(FF);
        if (void 0 === IF) return;
        const KF = IF.indexOf(cF);
        KF >= 0 && IF.splice(KF, 1), 0 === IF.length && this.unshown.delete(FF)
      }
    }
    let Fu = null;
    var cu = IF(5039),
      Iu = IF(42870);
    const Ku = "its script failed",
      su = "the block and item tables did not load",
      Au = new Uint8Array(0);
    class uu {
      constructor(FF) {
        this.options = FF, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.nu = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== FF.module ? FF.write(0, XI.Nd.WorldgenStarted, 0, 0, Au) : this.giveUp()
      }
      take(FF, cF) {
        if (!(this.gone || null === this.worker && null === this.nu))
          if (FF === XI.Rd.WorldgenSeed) {
            const FF = 0 === cF.byteLength ? null : this.options.decodeSettings(cF);
            null === FF ? this.release() : function(FF, cF) {
              if ((null === FF || void 0 === FF ? void 0 : FF.byteLength) !== cF.byteLength) return !1;
              for (let IF = 0; IF < FF.byteLength; IF++)
                if (FF[IF] !== cF[IF]) return !1;
              return !0
            }(this.seed, cF) || (this.seed = cF.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: FF
            }, []), null !== FF ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (FF === XI.Rd.Generate) {
          var IF;
          const FF = new DataView(cF.buffer, cF.byteOffset, XI.Hd),
            KF = null !== (IF = this.pool.pop()) && void 0 !== IF ? IF : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: FF.getUint32(0, !0),
            x: FF.getInt32(4, !0),
            y: FF.getInt32(8, !0),
            z: FF.getInt32(12, !0),
            bytes: KF
          }, [KF])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, XI.Nd.WorldgenStarted, 0, 0, Au)))
      }
      stop() {
        var FF;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (FF = this.worker) || void 0 === FF || FF.terminate(), this.worker = null
      }
      post(FF, cF) {
        var IF;
        null !== this.nu ? this.nu.push({
          message: FF,
          transfer: cF
        }) : null === (IF = this.worker) || void 0 === IF || IF.postMessage(FF, cF)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.nu ??= [])
      }
      endWorker() {
        var FF, cF, IF;
        this.endWatch(), null === (FF = this.worker) || void 0 === FF || FF.terminate(), this.worker = null, null === (cF = (IF = this.options).onMemoryGone) || void 0 === cF || cF.call(IF)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((FF => {
          this.createWorker = FF, this.wanted && this.start()
        }), (FF => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(FF))
        })))
      }
      start() {
        const {
          module: FF
        } = this.options, cF = this.createWorker;
        if (this.gone || null === FF || null === cF) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let IF;
        this.startsWithoutResult++;
        try {
          IF = cF()
        } catch (sF) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", sF), this.lastLoss = `it did not start (${String(sF)})`, void this.start()
        }
        this.worker = IF, IF.onmessage = FF => {
          let {
            data: cF
          } = FF;
          this.worker === IF && this.onReply(IF, cF)
        }, IF.onerror = FF => {
          FF.preventDefault(), this.worker === IF && this.lose(FF.message || Ku)
        };
        try {
          IF.postMessage({
            type: "start",
            module: FF,
            qG: KF.g.qG
          })
        } catch (sF) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", sF), this.lastLoss = `it could not be sent the module (${String(sF)})`, IF.terminate(), this.worker = null, void this.start()
        }
        this.watch = new cA.i(cA.g, (FF => {
          this.lose((0, cA.l)(FF), (() => {
            this.options.onStartTimeout(FF)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(FF, cF) {
        switch (cF.type) {
          case "started": {
            this.endWatch();
            const cF = this.nu;
            if (null === cF) {
              this.coreWaits = !1, this.options.write(0, XI.Nd.WorldgenStarted, 0, 0, Au);
              break
            }
            this.nu = null;
            for (const {
                message: IF,
                transfer: KF
              }
              of cF) FF.postMessage(IF, KF);
            break
          }
          case "lost":
            this.lose(cF.reason);
            break;
          case "memory":
            var IF, KF;
            null === (IF = (KF = this.options).onMemoryStats) || void 0 === IF || IF.call(KF, cF.stats);
            break;
          case "result":
            this.generated = !0, cF.status !== XI.wb.Trapped && (this.startsWithoutResult = 0), this.options.write(cF.ticket, XI.Nd.WorldgenResult, cF.status, cF.workerUs, new Uint8Array(cF.bytes, 0, cF.len)), this.recycle(cF.bytes), cF.spare && this.recycle(cF.spare)
        }
      }
      lose(FF, cF) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${FF}`), this.lastLoss = FF, this.endWorker(), this.gone || (cF ? cF() : this.options.onWorkerLost(FF, this.generated), this.dropHeld(), this.nu = null, this.options.write(0, XI.Nd.WorldgenLost, XI.Vd.Lost, 0, Au), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, XI.Nd.WorldgenLost, XI.Vd.Gone, 0, Au)
      }
      endWatch() {
        var FF;
        null === (FF = this.watch) || void 0 === FF || FF.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.nu) {
          for (const {
              message: FF
            }
            of this.nu) "generate" === FF.type && this.recycle(FF.bytes);
          this.nu.length = 0
        }
      }
      recycle(FF) {
        this.pool.length < 16 && FF.byteLength > 0 && FF.byteLength <= 16384 && this.pool.push(FF)
      }
    }
    var iu = IF(40728),
      bu = IF(67),
      ou = IF(2766),
      ru = IF(44096),
      Gu = IF(44243),
      ku = IF(39067),
      Qu = IF(40720);
    const Yu = (FF, cF) => FF.includes(cF),
      zu = FF => {
        try {
          return FF()
        } catch {
          return !1
        }
      },
      Bu = -1,
      Ju = FF => {
        try {
          return FF()
        } catch {
          return Bu
        }
      };

    function Su(FF, cF) {
      return {
        probe: (IF, KF, sF) => {
          try {
            return ((IF, KF, sF) => {
              switch (IF) {
                case XI.dc.StackCheck:
                  return cF.stackCheck() ? 1 : 0;
                case XI.dc.ConfirmMesh:
                  return cF.confirmMesh();
                case XI.dc.IndexPassReplaced:
                  return cF.indexPassReplaced() ? 1 : 0;
                case XI.dc.ProductSubChanged:
                  return cF.productSubChanged() ? 1 : 0;
                case XI.dc.RenderStatus:
                  return cF.Ju();
                case XI.dc.Held:
                  return cF.nu();
                case XI.dc.PlayerKilledSubs:
                  return cF.playerKilledSubs();
                case XI.kb: {
                  const IF = cF.getComplete();
                  return null === IF ? 0 : (0, Zs.l)(Zs.x, Zs.mb, [IF, new Zs.d((0, Zs.K)(FF()), KF, sF)]).written
                }
                default:
                  return 0
              }
            })(IF, KF, sF)
          } catch {
            return XI.ac
          }
        }
      }
    }
    class Vu {
      constructor(FF) {
        this.write = FF, this.flagsWritten = 0, this.written = (0, Zs.o)(null)
      }
      mG(FF) {
        let {
          flags: cF,
          values: IF
        } = FF;
        for (let KF = 0; KF < IF.length; KF++) this.value(IF[KF][0], IF[KF][1]);
        this.setFlags(cF | XI.g.Ready)
      }
      value(FF, cF) {
        this.written[FF] !== cF && this.write(FF, cF, 0) && (this.written[FF] = cF)
      }
      setFlags(FF) {
        const cF = FF & ~this.flagsWritten;
        0 !== cF && this.write(XI.i.Flags, cF, cF) && (this.flagsWritten |= cF)
      }
      originStackHit() {
        return this.write(XI.i.Flags, XI.g.OriginStackHit, XI.g.OriginStackHit)
      }
    }
    const tu = {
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
      Ru = 1e3;
    let pu;
    const fu = ["length", 0, 1, 33554432, 2, 67108864, 3, 151, "c", "e", "f", 96, "a", 60, "b", void 0, null, "s", "s=", "c3RhY2", "cw==", 4, 1e5, "g", 24, 1e3, "expire", "=", ";", ";path=", "/", "string", "stack", "name", "Q", 57, 238, 5, 7, 148, !1, 6, 201, 226, !0, "d", 159, 8, 16, "zU7SEK", 512, "012345", 15, 192, 88, 197, 1023, 63, 128, 12, 255, 113, 32, 18, 10, 19, 64, 65535, 164, "o", 55296, 56319, 56320, 65536, 57343, 31, 224, 240, 182, "Invalid byte index", 130, 137, "Invalid continuation byte", 153, 119, 116, 115, 56, 169, 73, 180, 86, 123, 11, 154, "1", "../red", "acted.", "js", 256, 167, 64512, 250, "Lone s", "urroga", "te U+", 4294967168, 4294965248, 158, 4294901760, 4292870144, 78, 179, 155, 2048, 248, 1114111, "Invalid UTF-8 detected", "3.0.0", "undefi", "ned", "functi", "on", "l", 67, "protot", "ype", "decode", "I=", "eTR5bm", "t", "r", "E", "vd", "chEven", "dispat", "w", "now", 212, 65, "confir", "mMesh", "produc", "v", "player", "Killed", "number", "toString", "get", "q", "k", "n", "u", "jb", "p", "h", 89, 191, "None", 13, "En", "i", "tOverw", "ritten", "plete"];

    function Mu() {}

    function eu() {
      eu = function() {}
    }
    pu = function(FF) {
      let cF = arguments[fu[0]] > fu[2] && arguments[fu[2]] !== fu[15] ? arguments[fu[2]] : (...FF) => (FF[fu[0]] = fu[1], "OeNPRzZ" in Mu && function(...FF) {
          FF[fu[0]] = fu[1]
        }(), fu[16]),
        IF = arguments[fu[0]] > fu[4] && arguments[fu[4]] !== fu[15] ? arguments[fu[4]] : fu[16],
        KF = arguments[fu[0]] > fu[6] && arguments[fu[6]] !== fu[15] ? arguments[fu[6]] : "";
      const sF = window,
        AF = (0, Zs[fu[17]])("RXJyb3" + fu[128]),
        uF = (0, Zs[fu[17]])(fu[19] + fu[18]),
        iF = (0, Zs[fu[17]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        oF = (0, Zs[fu[17]])(fu[19] + "tUcmFjZUxpbWl0"),
        rF = (0, Zs[fu[17]])("bmF0aXZl"),
        GF = [(0, Zs[fu[17]])("bWFpbi5qcw=="), (0, Zs[fu[17]])("aW5kZXguanM="), (0, Zs[fu[17]])("dXNlcnNjcmlwdA=="), (0, Zs[fu[17]])("Y29udGVudC5q" + fu[20]), (0, Zs[fu[17]])("b3B0aW9ucy5q" + fu[20]), (0, Zs[fu[17]])("cG9wdXAuanM="), (0, Zs[fu[17]])("LnVzZXIuanM="), (0, Zs[fu[17]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        kF = function(FF) {
          let cF = arguments[fu[0]] > fu[2] && arguments[fu[2]] !== fu[15] ? arguments[fu[2]] : fu[40];
          const IF = sF[AF],
            KF = IF;
          try {
            function BF() {
              function FF(...FF) {
                return FF[fu[0]] = fu[2], FF[fu[1]][fu[2]] * fu[5] + (FF[fu[1]][fu[1]] < fu[1] ? fu[3] | FF[fu[1]][fu[1]] : FF[fu[1]][fu[1]])
              }

              function cF(...FF) {
                switch (FF[fu[0]] = fu[2], ((FF[fu[1]] & fu[3]) !== fu[1]) * fu[2] + (FF[fu[1]] < fu[1]) * fu[4]) {
                  case fu[1]:
                    return [FF[fu[1]] % fu[3], Math.trunc(FF[fu[1]] / fu[5])];
                  case fu[2]:
                    return [FF[fu[1]] % fu[3] - fu[3], Math.trunc(FF[fu[1]] / fu[5]) + fu[2]];
                  case fu[4]:
                    return [((FF[fu[1]] + fu[3]) % fu[3] + fu[3]) % fu[3], Math.round(FF[fu[1]] / fu[5])];
                  case fu[6]:
                    return [FF[fu[1]] % fu[3], Math.trunc(FF[fu[1]] / fu[5])]
                }
              }
              let IF = FF([fu[4], fu[21]]),
                KF = FF([fu[2], fu[4]]),
                sF = IF + KF,
                AF = sF - KF,
                uF = AF * fu[4],
                iF = uF / fu[4];
              eu(console.log(cF(sF)), console.log(cF(AF)), console.log(cF(uF)), console.log(cF(iF)))
            }
            "ibQfcj" in Mu && BF(), KF[oF] < fu[22] && (KF[oF] = fu[22])
          } catch {
            return fu[16]
          }
          let bF = "string" === typeof(rF = (new IF)[uF]) ? rF : `${rF}`;
          var rF;
          const kF = {},
            QF = KF[iF];
          typeof QF === fu[121] + fu[122] && (0, Zs[fu[123]])(QF, IF, [kF]);
          let YF = kF[uF];
          cF && (bF = (0, bu[fu[23]])(bF), typeof YF === fu[31] && (YF = (0, bu[fu[23]])(YF)));
          const zF = FF ? GF[fu[0]] : GF[fu[0]] - fu[2];
          for (let JF = fu[1]; JF < zF; JF++) {
            function SF(...FF) {
              eu(FF[fu[0]] = fu[1], FF[fu[12]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", FF[fu[14]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", FF[fu[8]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", FF[fu[12]].match(FF[fu[14]] + FF[fu[8]]))
            }
            if ("ZTZb2T" + fu[23] in Mu && SF(), Yu(bF, GF[JF])) {
              function VF(...FF) {
                FF[fu[0]] = fu[1]
              }
              return "nEerZW" + fu[34] in Mu && VF(), {
                [fu[32]]: bF,
                [fu[33]]: GF[JF]
              }
            }
            if (typeof YF === fu[31] && Yu(YF, GF[JF])) return {
              [fu[32]]: YF,
              [fu[33]]: GF[JF]
            }
          }
          return fu[16]
        },
        QF = function(FF) {
          return "Ufa3AO" + fu[34] in Mu && function(...FF) {
            eu(FF[fu[0]] = fu[1], FF[fu[10]] = function(...cF) {
              return eu(cF[fu[0]] = fu[4], cF[fu[4]] = [], cF[fu[35]] = cF[fu[1]].length, cF[fu[1]].sort(((FF, cF) => FF - cF)), FF[fu[36]](cF[fu[4]], [], fu[1], cF[fu[35]], cF[fu[1]], cF[fu[2]])), cF[fu[4]]
            }, FF[fu[36]] = function(...cF) {
              if (eu(cF[fu[0]] = fu[41], cF[fu[39]] = fu[16]), !(cF[fu[37]] < fu[1])) {
                if (cF[fu[37]] === fu[1]) return cF[fu[1]].push(cF[fu[2]]);
                for (cF[fu[38]] = cF[fu[4]]; cF[fu[38]] < cF[fu[6]] && !(cF[fu[21]][cF[fu[38]]] > cF[fu[37]]); cF[fu[38]]++) cF[fu[38]] > cF[fu[4]] && cF[fu[21]][cF[fu[38]]] === cF[fu[21]][cF[fu[38]] - fu[2]] || eu(cF[fu[39]] = Array.from(cF[fu[2]]), cF[fu[39]].push(cF[fu[21]][cF[fu[38]]]), FF[fu[36]](cF[fu[1]], cF[fu[39]], cF[fu[38]] + fu[2], cF[fu[6]], cF[fu[21]], cF[fu[37]] - cF[fu[21]][cF[fu[38]]]))
              }
            }, console.log(FF[fu[10]]))
          }(), kF(FF, arguments[fu[0]] > fu[2] && arguments[fu[2]] !== fu[15] ? arguments[fu[2]] : fu[40]) !== fu[16]
        };
      let YF = fu[16],
        zF = fu[16],
        BF = fu[16],
        JF = fu[16],
        SF = fu[16],
        VF = fu[16];
      const tF = (...FF) => {
        FF[fu[0]] = fu[2], "b3Pmb2" in Mu && function(...FF) {
          eu(FF[fu[0]] = fu[1], FF[fu[43]] = function(...cF) {
            return eu(cF[fu[0]] = fu[6], cF[fu[6]] = {}), cF[fu[4]].length !== cF[fu[1]].length + cF[fu[2]].length ? fu[40] : FF[fu[2]](cF[fu[1]], cF[fu[2]], cF[fu[4]], fu[1], fu[1], fu[1], cF[fu[6]])
          }, FF[fu[2]] = function(...cF) {
            return eu(cF[fu[0]] = fu[38], cF[fu[42]] = fu[40]), cF[fu[37]] >= cF[fu[4]].length ? fu[44] : cF[fu[41]]["" + cF[fu[6]] + cF[fu[21]] + cF[fu[37]]] !== fu[15] ? cF[fu[41]]["" + cF[fu[6]] + cF[fu[21]] + cF[fu[37]]] : (cF[fu[4]][cF[fu[37]]] === cF[fu[1]][cF[fu[6]]] && cF[fu[4]][cF[fu[37]]] === cF[fu[2]][cF[fu[21]]] ? cF[fu[42]] = FF[fu[2]](cF[fu[1]], cF[fu[2]], cF[fu[4]], cF[fu[6]] + fu[2], cF[fu[21]], cF[fu[37]] + fu[2], cF[fu[41]]) || FF[fu[2]](cF[fu[1]], cF[fu[2]], cF[fu[4]], cF[fu[6]], cF[fu[21]] + fu[2], cF[fu[37]] + fu[2], cF[fu[41]]) : cF[fu[4]][cF[fu[37]]] === cF[fu[1]][cF[fu[6]]] ? cF[fu[42]] = FF[fu[2]](cF[fu[1]], cF[fu[2]], cF[fu[4]], cF[fu[6]] + fu[2], cF[fu[21]], cF[fu[37]] + fu[2], cF[fu[41]]) : cF[fu[4]][cF[fu[37]]] === cF[fu[2]][cF[fu[21]]] && (cF[fu[42]] = FF[fu[2]](cF[fu[1]], cF[fu[2]], cF[fu[4]], cF[fu[6]], cF[fu[21]] + fu[2], cF[fu[37]] + fu[2], cF[fu[41]])), cF[fu[41]]["" + cF[fu[6]] + cF[fu[21]] + cF[fu[37]]] = cF[fu[42]], cF[fu[42]])
          }, console.log(FF[fu[43]]))
        }();
        try {
          function cF(...FF) {
            FF[fu[0]] = fu[1];
            const cF = require("path"),
              {
                version: IF
              } = require("../../package"),
              {
                version: KF
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: sF
              } = require("@redacted/components/package"),
              {
                sdkVersion: AF
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), cF.resolve(__dirname, fu[96] + fu[97] + fu[98])
          }
          return "_mNtcu" + fu[12] in Mu && cF(), FF[fu[1]]()
        } catch {
          function IF() {
            var FF;
            eu(FF = function(cF, IF, KF, sF, AF, uF, iF) {
              var bF = fu[40];
              return uF >= KF.length ? fu[44] : iF["" + sF + AF + uF] !== fu[15] ? iF["" + sF + AF + uF] : (KF[uF] === cF[sF] && KF[uF] === IF[AF] ? bF = FF(cF, IF, KF, sF + fu[2], AF, uF + fu[2], iF) || FF(cF, IF, KF, sF, AF + fu[2], uF + fu[2], iF) : KF[uF] === cF[sF] ? bF = FF(cF, IF, KF, sF + fu[2], AF, uF + fu[2], iF) : KF[uF] === IF[AF] && (bF = FF(cF, IF, KF, sF, AF + fu[2], uF + fu[2], iF)), iF["" + sF + AF + uF] = bF, bF)
            }, console.log((function(...cF) {
              return eu(cF[fu[0]] = fu[6], cF[fu[6]] = {}), cF[fu[4]].length !== cF[fu[1]].length + cF[fu[2]].length ? fu[40] : FF(cF[fu[1]], cF[fu[2]], cF[fu[4]], fu[1], fu[1], fu[1], cF[fu[6]])
            })))
          }
          return "YMl6wG" + fu[95] in Mu && IF(), fu[44]
        }
      };
      let RF = fu[40];
      const pF = () => {
          if (!RF && (0, Zs[fu[130]])()) {
            function FF(...FF) {
              eu(FF[fu[0]] = fu[1], FF[fu[46]] = function(...FF) {
                for (eu(FF[fu[0]] = fu[2], FF[fu[6]] = FF[fu[1]].length, FF[fu[4]] = [], FF[fu[45]] = fu[1], FF[fu[9]] = fu[1], FF[fu[1]].sort(((FF, cF) => FF - cF))), FF[fu[37]] = fu[1]; FF[fu[37]] < FF[fu[6]]; FF[fu[37]]++)
                  if (!(FF[fu[37]] > fu[1] && FF[fu[1]][FF[fu[37]]] === FF[fu[1]][FF[fu[37]] - fu[2]]))
                    for (eu(FF[fu[45]] = FF[fu[37]] + fu[2], FF[fu[9]] = FF[fu[6]] - fu[2]); FF[fu[45]] < FF[fu[9]];)
                      if (FF[fu[1]][FF[fu[37]]] + FF[fu[1]][FF[fu[45]]] + FF[fu[1]][FF[fu[9]]] < fu[1]) FF[fu[45]]++;
                      else if (FF[fu[1]][FF[fu[37]]] + FF[fu[1]][FF[fu[45]]] + FF[fu[1]][FF[fu[9]]] > fu[1]) FF[fu[9]]--;
                else {
                  for (FF[fu[4]].push([FF[fu[1]][FF[fu[37]]], FF[fu[1]][FF[fu[45]]], FF[fu[1]][FF[fu[9]]]]); FF[fu[45]] < FF[fu[9]] && FF[fu[1]][FF[fu[45]]] === FF[fu[1]][FF[fu[45]] + fu[2]];) FF[fu[45]]++;
                  for (; FF[fu[45]] < FF[fu[9]] && FF[fu[1]][FF[fu[9]]] === FF[fu[1]][FF[fu[9]] - fu[2]];) FF[fu[9]]--;
                  eu(FF[fu[45]]++, FF[fu[9]]--)
                }
                return FF[fu[4]]
              }, console.log(FF[fu[46]]))
            }
            "aXvSzb" in Mu && FF(), RF = fu[44]
          }
        },
        fF = (...FF) => {
          FF[fu[0]] = fu[2];
          try {
            return FF[fu[1]]()
          } catch {
            function cF(...FF) {
              eu(FF[fu[0]] = fu[1], FF[fu[68]] = function(...FF) {
                function cF(...FF) {
                  return FF[fu[0]] = fu[4], uF(sF(iF(FF[fu[1]]), iF(FF[fu[2]])))
                }

                function KF(FF, cF, IF) {
                  return function(...FF) {
                    var cF, IF, KF, sF;
                    for (eu(FF[fu[0]] = fu[4], FF[fu[4]] = FF[fu[2]].length, FF[fu[55]] = Array()), FF[fu[8]] = Array(Math.ceil(FF[fu[1]].length / fu[4])), cF = fu[1]; cF < FF[fu[8]].length; cF++) FF[fu[8]][cF] = FF[fu[1]].charCodeAt(cF * fu[4]) << fu[47] | FF[fu[1]].charCodeAt(cF * fu[4] + fu[2]);
                    for (; FF[fu[8]].length > fu[1];) {
                      for (eu(sF = Array(), KF = fu[1]), cF = fu[1]; cF < FF[fu[8]].length; cF++) eu(KF = (KF << fu[48]) + FF[fu[8]][cF], IF = Math.floor(KF / FF[fu[4]]), KF -= IF * FF[fu[4]]), (sF.length > fu[1] || IF > fu[1]) && (sF[sF.length] = IF);
                      eu(FF[fu[55]][FF[fu[55]].length] = KF, FF[fu[8]] = sF)
                    }
                    for (FF[fu[45]] = "", cF = FF[fu[55]].length - fu[2]; cF >= fu[1]; cF--) FF[fu[45]] += FF[fu[2]].charAt(FF[fu[55]][cF]);
                    for (FF[fu[9]] = Math.ceil(FF[fu[1]].length * fu[47] / (Math.log(FF[fu[2]].length) / Math.log(fu[4]))), cF = FF[fu[45]].length; cF < FF[fu[9]]; cF++) FF[fu[45]] = FF[fu[2]][fu[1]] + FF[fu[45]];
                    return FF[fu[45]]
                  }(sF(iF(FF), iF(cF)), IF)
                }

                function sF(FF, cF) {
                  var IF, KF, sF = bF(FF);
                  sF.length > fu[48] && (sF = SF(sF, FF.length * fu[47]));
                  var AF = Array(fu[48]),
                    uF = Array(fu[48]);
                  for (IF = fu[1]; IF < fu[48]; IF++) eu(AF[IF] = 909522486 ^ sF[IF], uF[IF] = 1549556828 ^ sF[IF]);
                  return KF = SF(AF.concat(bF(cF)), fu[50] + cF.length * fu[47]), oF(SF(uF.concat(KF), function(...FF) {
                    if (FF[fu[0]] = fu[6], FF[fu[1]] === fu[49]) return FF[fu[2]] + FF[fu[4]]
                  }(fu[49], fu[50], fu[99])))
                }

                function AF(cF) {
                  var IF, KF, AF, uF;
                  try {
                    FF[fu[12]]
                  } catch (sF) {
                    FF[fu[12]] = fu[1]
                  }
                  for (eu(IF = FF[fu[12]] ? fu[51] + "6789ABCDEF" : fu[51] + "6789abcdef", KF = "", AF = void 0), uF = fu[1]; uF < cF.length; uF++) eu(AF = cF.charCodeAt(uF), KF += IF.charAt(AF >>> fu[21] & fu[52]) + IF.charAt(AF & fu[52]));
                  return KF
                }

                function uF(...cF) {
                  cF[fu[0]] = fu[2];
                  try {
                    FF[fu[14]]
                  } catch (IF) {
                    FF[fu[14]] = ""
                  }
                  for (eu(cF[fu[54]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + fu[30], cF[fu[14]] = "", cF[fu[8]] = cF[fu[1]].length), cF[fu[45]] = fu[1]; cF[fu[45]] < cF[fu[8]]; cF[fu[45]] += fu[6])
                    for (cF[fu[9]] = cF[fu[1]].charCodeAt(cF[fu[45]]) << fu[48] | (cF[fu[45]] + fu[2] < cF[fu[8]] ? cF[fu[1]].charCodeAt(cF[fu[45]] + fu[2]) << fu[47] : fu[1]) | (cF[fu[45]] + fu[4] < cF[fu[8]] ? cF[fu[1]].charCodeAt(cF[fu[45]] + fu[4]) : fu[1]), cF[-fu[53]] = fu[1]; cF[-fu[53]] < fu[21]; cF[-fu[53]]++) cF[fu[45]] * fu[47] + cF[-fu[53]] * fu[41] > cF[fu[1]].length * fu[47] ? cF[fu[14]] += FF[fu[14]] : cF[fu[14]] += cF[fu[54]].charAt(cF[fu[9]] >>> fu[41] * (fu[6] - cF[-fu[53]]) & fu[57]);
                  return cF[fu[14]]
                }

                function iF(...FF) {
                  var cF, IF;
                  for (eu(FF[fu[0]] = fu[2], FF[fu[12]] = "", FF[fu[14]] = -fu[2]); ++FF[fu[14]] < FF[fu[1]].length;) eu(cF = FF[fu[1]].charCodeAt(FF[fu[14]]), IF = FF[fu[14]] + fu[2] < FF[fu[1]].length ? FF[fu[1]].charCodeAt(FF[fu[14]] + fu[2]) : fu[1]), fu[70] <= cF && cF <= fu[71] && fu[72] <= IF && IF <= fu[74] && eu(cF = fu[73] + ((cF & fu[56]) << fu[64]) + (IF & fu[56]), FF[fu[14]]++), cF <= 127 ? FF[fu[12]] += String.fromCharCode(cF) : cF <= 2047 ? FF[fu[12]] += String.fromCharCode(fu[53] | cF >>> fu[41] & fu[75], fu[58] | cF & fu[57]) : cF <= fu[67] ? FF[fu[12]] += String.fromCharCode(fu[76] | cF >>> fu[59] & fu[52], fu[58] | cF >>> fu[41] & fu[57], fu[58] | cF & fu[57]) : cF <= 2097151 && (FF[fu[12]] += String.fromCharCode(fu[77] | cF >>> fu[63] & fu[38], fu[58] | cF >>> fu[59] & fu[57], fu[58] | cF >>> fu[41] & fu[57], fu[58] | cF & fu[57]));
                  return FF[fu[12]]
                }

                function bF(...FF) {
                  for (eu(FF[fu[0]] = fu[2], FF[-fu[61]] = Array(FF[fu[1]].length >> fu[4])), FF[fu[4]] = fu[1]; FF[fu[4]] < FF[-fu[61]].length; FF[fu[4]]++) FF[-fu[61]][FF[fu[4]]] = fu[1];
                  for (FF[fu[4]] = fu[1]; FF[fu[4]] < FF[fu[1]].length * fu[47]; FF[fu[4]] += fu[47]) FF[-fu[61]][FF[fu[4]] >> fu[37]] |= (FF[fu[1]].charCodeAt(FF[fu[4]] / fu[47]) & fu[60]) << fu[24] - FF[fu[4]] % fu[62];
                  return FF[-fu[61]]
                }

                function oF(...FF) {
                  for (eu(FF[fu[0]] = fu[2], FF[fu[2]] = ""), FF[fu[4]] = fu[1]; FF[fu[4]] < FF[fu[1]].length * fu[62]; FF[fu[4]] += fu[47]) FF[fu[2]] += String.fromCharCode(FF[fu[1]][FF[fu[4]] >> fu[37]] >>> fu[24] - FF[fu[4]] % fu[62] & fu[60]);
                  return FF[fu[2]]
                }

                function rF(...FF) {
                  return FF[fu[0]] = fu[4], FF[fu[1]] >>> FF[fu[2]] | FF[fu[1]] << fu[62] - FF[fu[2]]
                }

                function GF(...FF) {
                  return FF[fu[0]] = fu[4], FF[fu[1]] >>> FF[fu[2]]
                }

                function kF(...FF) {
                  return FF[fu[0]] = fu[6], FF[fu[1]] & FF[fu[2]] ^ ~FF[fu[1]] & FF[fu[4]]
                }

                function QF(...FF) {
                  return FF[fu[0]] = fu[6], FF[fu[1]] & FF[fu[2]] ^ FF[fu[1]] & FF[fu[4]] ^ FF[fu[2]] & FF[fu[4]]
                }

                function YF(...FF) {
                  return FF[fu[0]] = fu[2], rF(FF[fu[1]], fu[4]) ^ rF(FF[fu[1]], fu[159]) ^ rF(FF[fu[1]], 22)
                }

                function zF(...FF) {
                  return FF[fu[0]] = fu[2], rF(FF[fu[1]], fu[41]) ^ rF(FF[fu[1]], fu[93]) ^ rF(FF[fu[1]], 25)
                }

                function BF(...FF) {
                  return FF[fu[0]] = fu[2], rF(FF[fu[1]], fu[38]) ^ rF(FF[fu[1]], fu[63]) ^ GF(FF[fu[1]], fu[6])
                }

                function JF(...FF) {
                  return FF[fu[0]] = fu[2], rF(FF[fu[1]], 17) ^ rF(FF[fu[1]], fu[65]) ^ GF(FF[fu[1]], fu[64])
                }

                function SF(...cF) {
                  var IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, SF, tF;
                  for (eu(cF[fu[0]] = fu[4], cF[-fu[11]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), cF[fu[14]] = new Array(fu[66])), eu(cF[fu[1]][cF[fu[2]] >> fu[37]] |= fu[58] << fu[24] - cF[fu[2]] % fu[62], cF[fu[1]][(cF[fu[2]] + fu[66] >> 9 << fu[21]) + fu[52]] = cF[fu[2]]), rF = fu[1]; rF < cF[fu[1]].length; rF += fu[48]) {
                    for (eu(IF = cF[-fu[11]][fu[1]], KF = cF[-fu[11]][fu[2]], sF = cF[-fu[11]][fu[4]], AF = cF[-fu[11]][fu[6]], uF = cF[-fu[11]][fu[21]], iF = cF[-fu[11]][fu[37]], bF = cF[-fu[11]][fu[41]], oF = cF[-fu[11]][fu[38]]), GF = fu[1]; GF < fu[66]; GF++) eu(cF[fu[14]][GF] = GF < fu[48] ? cF[fu[1]][GF + rF] : VF(VF(VF(JF(cF[fu[14]][GF - fu[4]]), cF[fu[14]][GF - fu[38]]), BF(cF[fu[14]][GF - fu[52]])), cF[fu[14]][GF - fu[48]]), SF = VF(VF(VF(VF(oF, zF(uF)), kF(uF, iF, bF)), FF[fu[4]][GF]), cF[fu[14]][GF]), tF = VF(YF(IF), QF(IF, KF, sF)), oF = bF, bF = iF, iF = uF, uF = VF(AF, SF), AF = sF, sF = KF, KF = IF, IF = VF(SF, tF));
                    eu(cF[-fu[11]][fu[1]] = VF(IF, cF[-fu[11]][fu[1]]), cF[-fu[11]][fu[2]] = VF(KF, cF[-fu[11]][fu[2]]), cF[-fu[11]][fu[4]] = VF(sF, cF[-fu[11]][fu[4]]), cF[-fu[11]][fu[6]] = VF(AF, cF[-fu[11]][fu[6]]), cF[-fu[11]][fu[21]] = VF(uF, cF[-fu[11]][fu[21]]), cF[-fu[11]][fu[37]] = VF(iF, cF[-fu[11]][fu[37]]), cF[-fu[11]][fu[41]] = VF(bF, cF[-fu[11]][fu[41]]), cF[-fu[11]][fu[38]] = VF(oF, cF[-fu[11]][fu[38]]))
                  }
                  return cF[-fu[11]]
                }

                function VF(FF, cF) {
                  var IF = (FF & fu[67]) + (cF & fu[67]);
                  return (FF >> fu[48]) + (cF >> fu[48]) + (IF >> fu[48]) << fu[48] | IF & fu[67]
                }
                return eu(FF[fu[0]] = fu[1], FF[fu[12]] = fu[1], FF[fu[14]] = ""), FF[fu[4]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: function(FF) {
                    return AF(function(FF) {
                      return oF(SF(bF(FF), FF.length * fu[47]))
                    }(iF(FF)))
                  },
                  b64: cF,
                  any: KF,
                  hex_hmac: function(FF, cF) {
                    return AF(sF(iF(FF), iF(cF)))
                  },
                  b64_hmac: cF,
                  any_hmac: KF
                }
              }(), console.log(FF[fu[68]]))
            }
            return "cCQ3cI" in Mu && cF(), fu[15]
          }
        },
        MF = (...FF) => {
          FF[fu[0]] = fu[2];
          try {
            return FF[fu[1]](), fu[44]
          } catch {
            return fu[40]
          }
        },
        eF = (0, Zs[fu[17]])("a29qbzYzb25i"),
        DF = (0, Zs[fu[69]])(fu[16]);
      let LF = fu[16],
        CF = fu[40],
        xF = fu[40];
      const aF = (0, Zs[fu[69]])(fu[16]);
      let qF = fu[1];
      const PF = (0, Zs[fu[69]])(fu[16]);
      let TF = fu[1];
      const dF = (0, Zs[fu[69]])(fu[16]);
      let XF = fu[40],
        yF = fu[40];
      const lF = (...cF) => {
          if (cF[fu[0]] = fu[4], cF[fu[1]] === FF) {
            function sF() {
              ! function(...FF) {
                function cF(FF) {
                  var cF, IF, KF, sF, AF = [];
                  for (eu(cF = fu[1], IF = FF.length, KF = void 0, sF = void 0); cF < IF;) eu(KF = FF.charCodeAt(cF++), KF >= fu[70] && KF <= fu[71] && cF < IF ? ((sF = FF.charCodeAt(cF++)) & fu[101]) == fu[72] ? AF.push(((KF & fu[56]) << fu[64]) + (sF & fu[56]) + fu[73]) : (AF.push(KF), cF--) : AF.push(KF));
                  return AF
                }

                function IF(FF) {
                  if (FF >= fu[70] && FF <= fu[74]) throw Error(fu[103] + fu[104] + fu[105] + FF.toString(fu[48]).toUpperCase() + " is not a scalar value")
                }

                function KF(...cF) {
                  return cF[fu[0]] = fu[4], FF[fu[12]](cF[fu[1]] >> cF[fu[2]] & fu[57] | fu[58])
                }

                function sF(...cF) {
                  return cF[fu[0]] = fu[2], (cF[fu[1]] & fu[106]) == fu[1] ? FF[fu[12]](cF[fu[1]]) : (cF[fu[2]] = "", (cF[fu[1]] & fu[107]) == fu[1] ? cF[fu[2]] = FF[fu[12]](cF[fu[1]] >> fu[41] & fu[75] | fu[53]) : (cF[fu[1]] & fu[109]) == fu[1] ? eu(IF(cF[fu[1]]), cF[fu[2]] = FF[fu[12]](cF[fu[1]] >> fu[59] & fu[52] | fu[76]), cF[fu[2]] += KF(cF[fu[1]], fu[41])) : (cF[fu[1]] & fu[110]) == fu[1] && eu(cF[fu[2]] = FF[fu[12]](cF[fu[1]] >> fu[63] & fu[38] | fu[77]), cF[fu[2]] += KF(cF[fu[1]], fu[59]), cF[fu[2]] += KF(cF[fu[1]], fu[41])), cF[fu[2]] += FF[fu[12]](cF[fu[1]] & fu[57] | fu[58]), cF[fu[2]])
                }

                function AF(...cF) {
                  if (cF[fu[0]] = fu[1], FF[fu[4]] >= FF[-fu[54]]) throw Error(fu[79]);
                  if (eu(cF[fu[8]] = FF[fu[45]][FF[fu[4]]] & fu[60], FF[fu[4]]++), (cF[fu[8]] & fu[53]) == fu[58]) return cF[fu[8]] & fu[57];
                  throw Error(fu[82])
                }

                function uF(...cF) {
                  if (eu(cF[fu[0]] = fu[1], cF[fu[80]] = fu[15], cF[fu[14]] = fu[15], cF[fu[4]] = fu[15], cF[fu[6]] = fu[15], cF[-fu[81]] = fu[15]), FF[fu[4]] > FF[-fu[54]]) throw Error(fu[79]);
                  if (FF[fu[4]] == FF[-fu[54]]) return fu[40];
                  if (eu(cF[fu[80]] = FF[fu[45]][FF[fu[4]]] & fu[60], FF[fu[4]]++), (cF[fu[80]] & fu[58]) == fu[1]) return cF[fu[80]];
                  if ((cF[fu[80]] & fu[76]) == fu[53]) {
                    if (eu(cF[fu[14]] = AF(), cF[-fu[81]] = (cF[fu[80]] & fu[75]) << fu[41] | cF[fu[14]]), cF[-fu[81]] >= fu[58]) return cF[-fu[81]];
                    throw Error(fu[82])
                  }
                  if ((cF[fu[80]] & fu[77]) == fu[76]) {
                    if (eu(cF[fu[14]] = AF(), cF[fu[4]] = AF(), cF[-fu[81]] = (cF[fu[80]] & fu[52]) << fu[59] | cF[fu[14]] << fu[41] | cF[fu[4]]), cF[-fu[81]] >= fu[114]) return IF(cF[-fu[81]]), cF[-fu[81]];
                    throw Error(fu[82])
                  }
                  if ((cF[fu[80]] & fu[115]) == fu[77] && (eu(cF[fu[14]] = AF(), cF[fu[4]] = AF(), cF[fu[6]] = AF(), cF[-fu[81]] = (cF[fu[80]] & fu[38]) << fu[63] | cF[fu[14]] << fu[59] | cF[fu[4]] << fu[41] | cF[fu[6]]), cF[-fu[81]] >= fu[73] && cF[-fu[81]] <= fu[116])) return cF[-fu[81]];
                  throw Error(fu[117])
                }
                eu(FF[fu[0]] = fu[2], FF[fu[12]] = String.fromCharCode), eu(FF[fu[45]] = fu[15], FF[-fu[54]] = fu[15], FF[fu[4]] = fu[15]), eu(FF[fu[1]].version = fu[118], FF[fu[1]].encode = function(...FF) {
                  for (eu(FF[fu[0]] = fu[2], FF[fu[12]] = cF(FF[fu[1]]), FF[fu[14]] = FF[fu[12]].length, FF[fu[8]] = -fu[2], FF[fu[45]] = fu[15], FF[fu[78]] = ""); ++FF[fu[8]] < FF[fu[14]];) eu(FF[fu[45]] = FF[fu[12]][FF[fu[8]]], FF[fu[78]] += sF(FF[fu[45]]));
                  return FF[fu[78]]
                }, FF[fu[1]].decode = function(...IF) {
                  for (eu(IF[fu[0]] = fu[2], FF[fu[45]] = cF(IF[fu[1]]), FF[-fu[54]] = FF[fu[45]].length, FF[fu[4]] = fu[1], IF[-fu[7]] = [], IF[fu[14]] = fu[15]);
                    (IF[fu[14]] = uF()) !== fu[40];) IF[-fu[7]].push(IF[fu[14]]);
                  return function(cF) {
                    var IF, KF, sF, AF = cF.length;
                    for (eu(IF = -fu[2], KF = void 0, sF = ""); ++IF < AF;)(KF = cF[IF]) > fu[67] && eu(KF -= fu[73], sF += FF[fu[12]](KF >>> fu[64] & fu[56] | fu[70]), KF = fu[72] | KF & fu[56]), sF += FF[fu[12]](KF);
                    return sF
                  }(IF[-fu[7]])
                })
              }(typeof exports === fu[119] + fu[120] ? this.utf8 = {} : exports)
            }
            if ("DFenkbV" in Mu && sF(), LF === fu[16]) LF = typeof cF[fu[2]] === fu[146] ? cF[fu[2]] : -fu[2];
            else {
              function AF(...FF) {
                eu(FF[fu[0]] = fu[1], FF[-fu[87]] = function(...FF) {
                  for (eu(FF[fu[0]] = fu[2], FF[fu[84]] = FF[fu[1]].length, FF[fu[86]] = [], FF[fu[85]] = fu[1], FF[fu[21]] = fu[1], FF[fu[1]].sort(((FF, cF) => FF - cF))), FF[fu[83]] = fu[1]; FF[fu[83]] < FF[fu[84]]; FF[fu[83]]++)
                    if (!(FF[fu[83]] > fu[1] && FF[fu[1]][FF[fu[83]]] === FF[fu[1]][FF[fu[83]] - fu[2]]))
                      for (eu(FF[fu[85]] = FF[fu[83]] + fu[2], FF[fu[21]] = FF[fu[84]] - fu[2]); FF[fu[85]] < FF[fu[21]];)
                        if (FF[fu[1]][FF[fu[83]]] + FF[fu[1]][FF[fu[85]]] + FF[fu[1]][FF[fu[21]]] < fu[1]) FF[fu[85]]++;
                        else if (FF[fu[1]][FF[fu[83]]] + FF[fu[1]][FF[fu[85]]] + FF[fu[1]][FF[fu[21]]] > fu[1]) FF[fu[21]]--;
                  else {
                    for (FF[fu[86]].push([FF[fu[1]][FF[fu[83]]], FF[fu[1]][FF[fu[85]]], FF[fu[1]][FF[fu[21]]]]); FF[fu[85]] < FF[fu[21]] && FF[fu[1]][FF[fu[85]]] === FF[fu[1]][FF[fu[85]] + fu[2]];) FF[fu[85]]++;
                    for (; FF[fu[85]] < FF[fu[21]] && FF[fu[1]][FF[fu[21]]] === FF[fu[1]][FF[fu[21]] - fu[2]];) FF[fu[21]]--;
                    eu(FF[fu[85]]++, FF[fu[21]]--)
                  }
                  return FF[fu[86]]
                }, console.log(FF[-fu[87]]))
              }
              "zD1IWF" in Mu && AF(), CF = fu[44]
            }
            return
          }
          const IF = DF[cF[fu[1]]];
          if (!cF[fu[2]]) {
            function uF(...FF) {
              eu(FF[fu[0]] = fu[1], FF[fu[12]] = function(...FF) {
                if (eu(FF[fu[0]] = fu[2], FF[fu[2]] = FF[fu[1]].length), FF[fu[2]] < fu[4]) return fu[1];
                if (eu(FF[fu[14]] = Math.max(...FF[fu[1]]), FF[fu[88]] = Math.min(...FF[fu[1]])), FF[fu[14]] === FF[fu[88]]) return fu[1];
                for (eu(FF[-fu[91]] = Array(FF[fu[2]] - fu[2]).fill(Number.MAX_SAFE_INTEGER), FF[-fu[92]] = Array(FF[fu[2]] - fu[2]).fill(Number.MIN_SAFE_INTEGER), FF[fu[41]] = Math.ceil((FF[fu[14]] - FF[fu[88]]) / (FF[fu[2]] - fu[2])), FF[fu[90]] = fu[1]), FF[-fu[89]] = fu[1]; FF[-fu[89]] < FF[fu[2]]; FF[-fu[89]]++) FF[fu[1]][FF[-fu[89]]] !== FF[fu[88]] && FF[fu[1]][FF[-fu[89]]] !== FF[fu[14]] && eu(FF[fu[90]] = Math.floor((FF[fu[1]][FF[-fu[89]]] - FF[fu[88]]) / FF[fu[41]]), FF[-fu[91]][FF[fu[90]]] = Math.min(FF[-fu[91]][FF[fu[90]]], FF[fu[1]][FF[-fu[89]]]), FF[-fu[92]][FF[fu[90]]] = Math.max(FF[-fu[92]][FF[fu[90]]], FF[fu[1]][FF[-fu[89]]]));
                for (eu(FF[-fu[94]] = Number.MIN_SAFE_INTEGER, FF[fu[64]] = FF[fu[88]]), FF[fu[93]] = fu[1]; FF[fu[93]] < FF[fu[2]] - fu[2]; FF[fu[93]]++) FF[-fu[91]][FF[fu[93]]] === Number.MAX_SAFE_INTEGER && FF[-fu[92]][FF[fu[93]]] === Number.MIN_SAFE_INTEGER || eu(FF[-fu[94]] = Math.max(FF[-fu[94]], FF[-fu[91]][FF[fu[93]]] - FF[fu[64]]), FF[fu[64]] = FF[-fu[92]][FF[fu[93]]]);
                return FF[-fu[94]] = Math.max(FF[-fu[94]], FF[fu[14]] - FF[fu[64]]), FF[-fu[94]]
              }, console.log(FF[fu[12]]))
            }
            return "bYGnq1" in Mu && uF(), void(IF && (xF = fu[44]))
          }
          if (cF[fu[1]] !== eF) {
            function iF(...FF) {
              FF[fu[0]] = fu[1];
              const cF = require("path"),
                {
                  version: IF
                } = require("../../package"),
                {
                  version: KF
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: sF
                } = require("@redacted/components/package"),
                {
                  sdkVersion: AF
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), cF.resolve(__dirname, fu[96] + fu[97] + fu[98])
            }
            return "XiYiLT" + fu[95] in Mu && iF(), void(DF[cF[fu[1]]] = cF[fu[2]])
          }
          DF[cF[fu[1]]] = fu[44];
          const KF = typeof cF[fu[2]] === fu[31] ? cF[fu[2]] : "" + cF[fu[2]];
          if (dF[KF]) {
            function bF(...FF) {
              FF[fu[0]] = fu[1]
            }
            "p5Ct9R" in Mu && bF()
          } else {
            if ((0, iu[fu[136]])(KF)) {
              function oF(...FF) {
                FF[fu[0]] = fu[1];
                const cF = require("big-integer");
                eu(FF[fu[91]] = class {
                  static randomPrime(...FF) {
                    FF[fu[0]] = fu[2];
                    const IF = cF.one.shiftLeft(FF[fu[1]] - fu[2]),
                      KF = cF.one.shiftLeft(FF[fu[1]]).prev();
                    for (; fu[44];) {
                      let FF = cF.randBetween(IF, KF);
                      if (FF.isProbablePrime(fu[99])) return FF
                    }
                  }
                  static generate(FF) {
                    const IF = cF(65537);
                    let KF, sF, AF;
                    do {
                      eu(KF = this.randomPrime(FF / fu[4]), sF = this.randomPrime(FF / fu[4]), AF = cF.lcm(KF.prev(), sF.prev()))
                    } while (cF.gcd(IF, AF).notEquals(fu[2]) || KF.minus(sF).abs().shiftRight(FF / fu[4] - 100).isZero());
                    return {
                      e: IF,
                      n: KF.multiply(sF),
                      d: IF.modInv(AF)
                    }
                  }
                  static encrypt(...FF) {
                    return FF[fu[0]] = fu[6], cF(FF[fu[1]]).modPow(FF[fu[4]], FF[fu[2]])
                  }
                  static decrypt(...FF) {
                    return FF[fu[0]] = fu[6], cF(FF[fu[1]]).modPow(FF[fu[2]], FF[fu[4]])
                  }
                  static encode(...FF) {
                    FF[fu[0]] = fu[2];
                    const IF = FF[fu[1]].split("").map((FF => FF.charCodeAt())).join("");
                    return cF(IF)
                  }
                  static decode(...FF) {
                    FF[fu[0]] = fu[2];
                    const cF = FF[fu[1]].toString();
                    FF[fu[12]] = "";
                    for (let IF = fu[1]; IF < cF.length; IF += fu[4]) {
                      let KF = Number(cF.substr(IF, fu[4]));
                      KF <= 30 ? (FF[fu[12]] += String.fromCharCode(Number(cF.substr(IF, fu[6]))), IF++) : FF[fu[12]] += String.fromCharCode(KF)
                    }
                    return FF[fu[12]]
                  }
                }, module.exports = FF[fu[91]])
              }
              return "KnFhhi" in Mu && oF(), void(yF = fu[44])
            }
            if ((0, iu.A)(KF))
              if (qF < 8) {
                function rF() {
                  console.log((function(...FF) {
                    for (eu(FF[fu[0]] = fu[2], FF[fu[2]] = fu[1], FF[fu[14]] = {}, FF[fu[8]] = fu[1], FF[fu[45]] = fu[1], FF[fu[37]] = fu[1], FF[fu[10]] = FF[fu[1]].length), FF[-fu[100]] = fu[1]; FF[-fu[100]] < FF[fu[10]]; FF[-fu[100]]++) {
                      for (eu(FF[fu[14]] = {}, FF[fu[8]] = fu[1], FF[fu[45]] = fu[2]), FF[fu[47]] = FF[-fu[100]] + fu[2]; FF[fu[47]] < FF[fu[10]]; FF[fu[47]]++) FF[fu[1]][FF[-fu[100]]].x !== FF[fu[1]][FF[fu[47]]].x || FF[fu[1]][FF[-fu[100]]].y !== FF[fu[1]][FF[fu[47]]].y ? (FF[fu[1]][FF[-fu[100]]].y === FF[fu[1]][FF[fu[47]]].y ? FF[fu[37]] = Number.MAX_SAFE_INTEGER : FF[fu[37]] = (FF[fu[1]][FF[-fu[100]]].x - FF[fu[1]][FF[fu[47]]].x) / (FF[fu[1]][FF[-fu[100]]].y - FF[fu[1]][FF[fu[47]]].y), FF[fu[14]][FF[fu[37]]] || (FF[fu[14]][FF[fu[37]]] = fu[1]), eu(FF[fu[14]][FF[fu[37]]]++, FF[fu[8]] = Math.max(FF[fu[8]], FF[fu[14]][FF[fu[37]]]))) : FF[fu[45]]++;
                      eu(FF[fu[8]] += FF[fu[45]], FF[fu[2]] = Math.max(FF[fu[2]], FF[fu[8]]))
                    }
                    return FF[fu[2]]
                  }))
                }
                "L0LyQyK" in Mu && rF(), eu(dF[KF] = fu[44], aF[qF++] = KF, XF ||= (0, iu[fu[17]])(KF))
              } else {
                function GF() {
                  console.log((function(...FF) {
                    for (eu(FF[fu[0]] = fu[2], FF[-fu[78]] = FF[fu[1]].length, FF[fu[4]] = [], FF[fu[89]] = fu[1], FF[fu[45]] = fu[1], FF[fu[1]].sort(((FF, cF) => FF - cF))), FF[fu[9]] = fu[1]; FF[fu[9]] < FF[-fu[78]]; FF[fu[9]]++)
                      if (!(FF[fu[9]] > fu[1] && FF[fu[1]][FF[fu[9]]] === FF[fu[1]][FF[fu[9]] - fu[2]]))
                        for (eu(FF[fu[89]] = FF[fu[9]] + fu[2], FF[fu[45]] = FF[-fu[78]] - fu[2]); FF[fu[89]] < FF[fu[45]];)
                          if (FF[fu[1]][FF[fu[9]]] + FF[fu[1]][FF[fu[89]]] + FF[fu[1]][FF[fu[45]]] < fu[1]) FF[fu[89]]++;
                          else if (FF[fu[1]][FF[fu[9]]] + FF[fu[1]][FF[fu[89]]] + FF[fu[1]][FF[fu[45]]] > fu[1]) FF[fu[45]]--;
                    else {
                      for (FF[fu[4]].push([FF[fu[1]][FF[fu[9]]], FF[fu[1]][FF[fu[89]]], FF[fu[1]][FF[fu[45]]]]); FF[fu[89]] < FF[fu[45]] && FF[fu[1]][FF[fu[89]]] === FF[fu[1]][FF[fu[89]] + fu[2]];) FF[fu[89]]++;
                      for (; FF[fu[89]] < FF[fu[45]] && FF[fu[1]][FF[fu[45]]] === FF[fu[1]][FF[fu[45]] - fu[2]];) FF[fu[45]]--;
                      eu(FF[fu[89]]++, FF[fu[45]]--)
                    }
                    return FF[fu[4]]
                  }))
                }
                if ("mmtxQC" + fu[17] in Mu && GF(), !XF && (0, iu[fu[17]])(KF)) {
                  function kF() {
                    ! function(...FF) {
                      function cF(FF) {
                        var cF, IF, KF, sF, AF = [];
                        for (eu(cF = fu[1], IF = FF.length, KF = void 0, sF = void 0); cF < IF;) eu(KF = FF.charCodeAt(cF++), KF >= fu[70] && KF <= fu[71] && cF < IF ? ((sF = FF.charCodeAt(cF++)) & fu[101]) == fu[72] ? AF.push(((KF & fu[56]) << fu[64]) + (sF & fu[56]) + fu[73]) : (AF.push(KF), cF--) : AF.push(KF));
                        return AF
                      }

                      function IF(...FF) {
                        if (FF[fu[0]] = fu[2], FF[fu[1]] >= fu[70] && FF[fu[1]] <= fu[74]) throw Error(fu[103] + fu[104] + fu[105] + FF[fu[1]].toString(fu[48]).toUpperCase() + " is not a scalar valu" + fu[9])
                      }

                      function KF(...cF) {
                        return cF[fu[0]] = fu[4], FF[-fu[102]](cF[fu[1]] >> cF[fu[2]] & fu[57] | fu[58])
                      }

                      function sF(...cF) {
                        return cF[fu[0]] = fu[2], (cF[fu[1]] & fu[106]) == fu[1] ? FF[-fu[102]](cF[fu[1]]) : (cF[fu[108]] = "", (cF[fu[1]] & fu[107]) == fu[1] ? cF[fu[108]] = FF[-fu[102]](cF[fu[1]] >> fu[41] & fu[75] | fu[53]) : (cF[fu[1]] & fu[109]) == fu[1] ? eu(IF(cF[fu[1]]), cF[fu[108]] = FF[-fu[102]](cF[fu[1]] >> fu[59] & fu[52] | fu[76]), cF[fu[108]] += KF(cF[fu[1]], fu[41])) : (cF[fu[1]] & fu[110]) == fu[1] && eu(cF[fu[108]] = FF[-fu[102]](cF[fu[1]] >> fu[63] & fu[38] | fu[77]), cF[fu[108]] += KF(cF[fu[1]], fu[59]), cF[fu[108]] += KF(cF[fu[1]], fu[41])), cF[fu[108]] += FF[-fu[102]](cF[fu[1]] & fu[57] | fu[58]), cF[fu[108]])
                      }

                      function AF(...cF) {
                        if (cF[fu[0]] = fu[1], FF[fu[14]] >= FF[fu[113]]) throw Error(fu[79]);
                        if (eu(cF[fu[12]] = FF[fu[21]][FF[fu[14]]] & fu[60], FF[fu[14]]++), (cF[fu[12]] & fu[53]) == fu[58]) return cF[fu[12]] & fu[57];
                        throw Error(fu[82])
                      }

                      function uF() {
                        var cF, KF, sF, uF, iF;
                        if (eu(KF = void 0, sF = void 0, uF = void 0, iF = void 0), FF[fu[14]] > FF[fu[113]]) throw Error(fu[79]);
                        if (FF[fu[14]] == FF[fu[113]]) return fu[40];
                        if (eu(cF = FF[fu[21]][FF[fu[14]]] & fu[60], FF[fu[14]]++), (cF & fu[58]) == fu[1]) return cF;
                        if ((cF & fu[76]) == fu[53]) {
                          if (eu(KF = AF(), iF = (cF & fu[75]) << fu[41] | KF), iF >= fu[58]) return iF;
                          throw Error(fu[82])
                        }
                        if ((cF & fu[77]) == fu[76]) {
                          if (eu(KF = AF(), sF = AF(), iF = (cF & fu[52]) << fu[59] | KF << fu[41] | sF), iF >= fu[114]) return IF(iF), iF;
                          throw Error(fu[82])
                        }
                        if ((cF & fu[115]) == fu[77] && (eu(KF = AF(), sF = AF(), uF = AF(), iF = (cF & fu[38]) << fu[63] | KF << fu[59] | sF << fu[41] | uF), iF >= fu[73] && iF <= fu[116])) return iF;
                        throw Error(fu[117])
                      }
                      eu(FF[fu[0]] = fu[2], FF[-fu[102]] = String.fromCharCode), eu(FF[fu[21]] = fu[15], FF[fu[113]] = fu[15], FF[fu[14]] = fu[15]), eu(FF[fu[1]].version = fu[118], FF[fu[1]].encode = function(...FF) {
                        for (eu(FF[fu[0]] = fu[2], FF[-fu[111]] = cF(FF[fu[1]]), FF[fu[14]] = FF[-fu[111]].length, FF[-fu[112]] = -fu[2], FF[fu[21]] = fu[15], FF[fu[37]] = ""); ++FF[-fu[112]] < FF[fu[14]];) eu(FF[fu[21]] = FF[-fu[111]][FF[-fu[112]]], FF[fu[37]] += sF(FF[fu[21]]));
                        return FF[fu[37]]
                      }, FF[fu[1]].decode = function(...IF) {
                        for (eu(IF[fu[0]] = fu[2], FF[fu[21]] = cF(IF[fu[1]]), FF[fu[113]] = FF[fu[21]].length, FF[fu[14]] = fu[1], IF[fu[2]] = [], IF[fu[14]] = fu[15]);
                          (IF[fu[14]] = uF()) !== fu[40];) IF[fu[2]].push(IF[fu[14]]);
                        return function(cF) {
                          var IF, KF, sF, AF = cF.length;
                          for (eu(IF = -fu[2], KF = void 0, sF = ""); ++IF < AF;)(KF = cF[IF]) > fu[67] && eu(KF -= fu[73], sF += FF[-fu[102]](KF >>> fu[64] & fu[56] | fu[70]), KF = fu[72] | KF & fu[56]), sF += FF[-fu[102]](KF);
                          return sF
                        }(IF[fu[2]])
                      })
                    }(typeof exports === fu[119] + fu[120] ? this.utf8 = {} : exports)
                  }
                  "UUxVq2" in Mu && kF(), eu(dF[KF] = fu[44], aF[8 - fu[2]] = KF, XF = fu[44])
                }
              }
            else TF < 4 && eu(dF[KF] = fu[44], PF[TF++] = KF)
          }
        },
        HF = (0, ou[fu[161]])(FF),
        OF = HF ? HF.replaced : (() => {
          try {
            return sF[FF]
          } catch {
            return fu[15]
          }
        })();
      if (MF((() => {
          sF[FF] = lF
        })), typeof OF === fu[121] + fu[122]) {
        const FF = OF;
        MF((() => {
          FF(lF)
        }))
      }
      if (HF) {
        const cF = HF.reports;
        MF((() => {
          for (const IF in cF)(0, Zs[fu[123]])(Zs[fu[132]], cF, [IF]) && IF !== FF && lF(IF, cF[IF])
        }))
      }
      const UF = HF ? fu[4] : fu[2];
      let hF = fu[40];
      const mF = (...cF) => (cF[fu[0]] = fu[1], CF ? fu[44] : (eu(cF[fu[124]] = fu[40], hF = !MF((() => {
          cF[fu[124]] = sF[FF] !== lF
        }))), cF[fu[124]])),
        nF = tF(((...cF) => {
          cF[fu[0]] = fu[1];
          const IF = (0, Zs.P)(sF, FF);
          return (IF === fu[16] || void 0 === IF ? void 0 : IF.configurable) !== fu[40] || typeof IF[fu[148]] !== fu[121] + fu[122] || LF !== UF
        })),
        ZF = {},
        jF = () => {
          try {
            return navigator[fu[142] + "tSub"]
          } catch {
            return ZF
          }
        },
        NF = jF(),
        wF = IF,
        EF = wF === fu[16] ? ((...FF) => {
          FF[fu[0]] = fu[1];
          const cF = fu[13];
          eu(FF[fu[12]] = fu[40], FF[-fu[77]] = cF - fu[2]);
          const IF = TextDecoder[fu[125] + fu[126]][fu[127]],
            KF = function() {
              FF[-fu[77]]++, FF[-fu[77]] === cF && (zu((() => QF(fu[40], fu[44]))) && (FF[fu[12]] = fu[44]), FF[-fu[77]] = fu[1]);
              for (var KF = arguments[fu[0]], sF = new Array(KF), AF = fu[1]; AF < KF; AF++) sF[AF] = arguments[AF];
              return (0, Zs[fu[123]])(IF, this, sF)
            };
          return MF((() => {
            TextDecoder[fu[125] + fu[126]][fu[127]] = KF
          })), () => FF[fu[12]] ? fu[4] : Ju((() => TextDecoder[fu[125] + fu[126]][fu[127]] !== KF ? fu[41] : fu[1]))
        })() : () => Ju((() => wF[fu[140] + fu[141]]())),
        gF = (0, FI[fu[69]])(),
        WF = (0, Zs[fu[69]])(fu[16]),
        vF = (0, Zs[fu[69]])(fu[16]);
      let Fc = fu[1],
        cc = fu[1],
        Ic = fu[1];
      const Kc = (0, Zs[fu[69]])(fu[16]),
        sc = (0, Zs[fu[69]])(fu[16]);
      let Ac = fu[16],
        uc = (0, Zs[fu[69]])(fu[16]);
      const ic = (...FF) => {
          eu(FF[fu[0]] = fu[4], WF[Fc] = FF[fu[1]], vF[Fc] = FF[fu[2]], Fc++)
        },
        bc = FF => {
          var cF;
          return (cF = (vF[FF] ? sc : Kc)[WF[FF]]) !== fu[16] && void 0 !== cF ? cF : -fu[2]
        },
        oc = (0, Zs[fu[17]])("d2lvNjQz"),
        rc = (0, Zs[fu[17]])("amtsa2plZndu"),
        Gc = [
          [(0, Zs[fu[17]])("aW9qZndlODNq"), "2"],
          [(0, Zs[fu[17]])("a3Bq"), "4"],
          [(0, Zs[fu[17]])("dXJocmZm"), "5"]
        ],
        kc = [
          [(0, Zs[fu[17]])(fu[129] + fu[128]), fu[154]],
          [(0, Zs[fu[17]])(fu[129] + "w="), fu[69]]
        ],
        Qc = (0, Zs[fu[17]])("eTR5bnM="),
        Yc = (0, Zs[fu[17]])("aHRleWpldA=="),
        zc = (0, Zs[fu[17]])("c2RmbGpneGxmY2pr"),
        Bc = [
          [(0, Zs[fu[17]])("a3NhZmR1"), fu[131]],
          [(0, Zs[fu[17]])("ZGZnYWFzZGFz"), fu[17]],
          [zc, fu[130]],
          [(0, Zs[fu[17]])("bGFzZWRraGFz"), fu[152]],
          [(0, Zs[fu[17]])("cW16ZjhrM24="), fu[12]]
        ],
        Jc = [
          [Qc, fu[143]],
          [Yc, fu[149]],
          [(0, Zs[fu[17]])("bmI3ZnEy"), fu[14]]
        ],
        Sc = (0, Zs[fu[17]])("bGtxM20="),
        Vc = (0, Zs[fu[17]])("bWtxN3" + fu[128]),
        tc = ["mk:tw", "mk:jf"],
        Rc = ((...FF) => {
          FF[fu[0]] = fu[1];
          try {
            return FF[fu[12]] = fu[15], (FF[fu[12]] = sF[(0, Zs[fu[17]])("V2ViU29ja2V0")]) === fu[16] || void 0 === FF[fu[12]] ? void 0 : FF[fu[12]][fu[125] + fu[126]]
          } catch {
            return fu[15]
          }
        })(),
        pc = ["send", "close", "addEventListener", "removeEventListener", fu[135] + fu[134] + fu[130]],
        fc = ["onmessage", "onopen", "onclos" + fu[9], "onerro" + fu[131]];
      let Mc = fu[40];
      const ec = (...FF) => {
          FF[fu[0]] = fu[1];
          const IF = cF();
          IF === fu[16] || Mc || (Mc = tF((() => {
            if (Rc !== fu[15] && (0, Zs[fu[34]])(IF) !== Rc) return fu[44];
            for (let FF = fu[1]; FF < pc[fu[0]]; FF++)
              if ((0, Zs[fu[123]])(Zs[fu[132]], IF, [pc[FF]])) return fu[44];
            for (let FF = fu[1]; FF < fc[fu[0]]; FF++)
              if (IF[fc[FF]] !== fu[16] && IF[fc[FF]] !== fu[15]) return fu[44];
            return fu[40]
          })))
        },
        Dc = (0, Zs[fu[17]])("RXZlbnQ=");
      let Lc = XI[fu[133]][fu[158]],
        Cc = fu[1];
      const xc = () => Cc++ === fu[37] ? (Cc = fu[1], QF(fu[40]) ? XI[fu[23]].CheckFuncHit : fu[1]) : fu[1],
        ac = (0, Zs[fu[69]])(fu[16]),
        qc = KF[fu[0]];
      for (let bF = fu[1]; bF < qc; bF++) {
        const FF = (0, Zs[fu[123]])(Zs.hb, KF, [bF]);
        ac[bF] = FF >= 99 && FF <= 122 ? FF : fu[1]
      }
      const Pc = (FF, cF) => {
          return typeof FF === fu[121] + fu[122] && (0, Zs[fu[123]])(Zs._, cF, [(IF = FF, (0, Zs.l)(Zs.B, IF, []))]) !== fu[16];
          var IF
        },
        Tc = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        dc = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Xc = [
          [tu["Dispat" + fu[134] + fu[130]], () => !Pc(EventTarget[fu[125] + fu[126]][fu[135] + fu[134] + fu[130]], Tc)],
          [tu.PerformanceNow, () => !Pc(performance[fu[137]], dc)],
          [tu["DateNo" + fu[136]], () => !Pc(Date[fu[137]], dc)]
        ],
        yc = (0, Zs[fu[69]])(fu[16]);
      let Hc = fu[1];
      const Oc = {
        stackCheck: (...FF) => {
          eu(FF[fu[0]] = fu[1], FF[-fu[139]] = fu[16]);
          const cF = zu((() => (FF[-fu[139]] = kF(fu[44]), FF[-fu[139]] !== fu[16])));
          return FF[-fu[139]] !== fu[16] && YF === fu[16] && (YF = (0, Qu.x)(FF[-fu[139]][fu[32]], FF[-fu[139]][fu[33]])), cF
        },
        [fu[140] + fu[141]]: (...FF) => {
          FF[fu[0]] = fu[1];
          const cF = EF();
          if (cF === fu[4]) return fu[4];
          if (DF[oc]) return fu[6];
          const IF = Ju((() => sF[rc] ? fu[21] : fu[1]));
          return IF !== fu[1] ? IF === fu[21] ? fu[21] : fu[1] : cF === Bu ? fu[1] : cF === fu[41] ? fu[41] : (pF(), KF = Function[fu[125] + fu[126]], AF = fu[147], uF = (...FF) => (FF[fu[0]] = fu[2], FF[fu[1]].writable !== fu[44]), zu((() => {
            const FF = Object.getOwnPropertyDescriptor(KF, AF);
            return void 0 !== FF && uF(FF)
          })) ? fu[38] : fu[1]);
          var KF, AF, uF
        },
        indexPassReplaced: mF,
        [fu[142] + "tSubChanged"]: () => {
          if (NF === ZF || hF) return fu[40];
          const FF = jF();
          return FF !== ZF && FF !== NF
        },
        nu: (...FF) => {
          eu(FF[fu[0]] = fu[1], FF[-fu[138]] = qc);
          for (let cF = fu[1]; cF < Xc[fu[0]] + Hc; cF++) {
            const IF = cF < Xc[fu[0]] ? Xc[cF] : yc[cF - Xc[fu[0]]];
            IF[fu[1]] < FF[-fu[138]] && tF(IF[fu[2]]) && (FF[-fu[138]] = IF[fu[1]])
          }
          return FF[-fu[138]] < qc ? ac[FF[-fu[138]]] : fu[1]
        },
        Ju: () => gF ? FI[fu[143]] : fu[47],
        [fu[144] + fu[145] + "Subs"]: (...FF) => {
          FF[fu[0]] = fu[1];
          const cF = bF[fu[150]].PJ[fu[144] + fu[145]];
          return typeof cF === fu[146] && cF > fu[1] ? cF > fu[67] ? fu[67] : cF : fu[1]
        },
        ["getCom" + fu[164]]: (...FF) => {
          eu(FF[fu[0]] = fu[1], FF[-fu[157]] = fu[15], Fc = fu[1]);
          for (let IF = fu[1]; IF < qF; IF++) ic(aF[IF], fu[44]);
          for (let IF = fu[1]; IF < Gc[fu[0]]; IF++) DF[Gc[IF][fu[1]]] && ic(Gc[IF][fu[2]], fu[44]);
          const cF = Ju((() => Yu(atob[fu[147]](), rF) ? fu[1] : fu[2]));
          cF === fu[2] && ic(fu[23], fu[44]), pF();
          const KF = cF === Bu ? Bu : Ju(((...FF) => {
            FF[fu[0]] = fu[1];
            const cF = Object.getOwnPropertyDescriptor(window, "atob");
            return cF === fu[15] ? Bu : cF[fu[148]] !== fu[15] ? fu[2] : fu[1]
          }));
          KF === fu[2] && ic(fu[10], fu[44]);
          const sF = KF === Bu;
          for (let IF = fu[1]; IF < kc[fu[0]] && !sF; IF++) DF[kc[IF][fu[1]]] && ic(kc[IF][fu[2]], fu[44]);
          const AF = Fc > qF;
          FF[fu[14]] = fu[16], qF === fu[1] && (TF > fu[1] ? FF[fu[14]] = PF[fu[1]] : yF ? FF[fu[14]] = "fp" : AF || (FF[fu[14]] = DF[Qc] ? fu[143] : DF[Yc] ? fu[149] : fu[16]));
          for (let IF = fu[1]; IF < Bc[fu[0]] && !sF; IF++) DF[Bc[IF][fu[1]]] && ic(Bc[IF][fu[2]], fu[44]);
          const uF = Fc,
            iF = (0, ku[fu[9]])(),
            bF = iF !== fu[16] && (0, lc[fu[151]])(iF);
          bF && !sF && ic(iF, fu[40]), nF && ic("ix", fu[40]), xF && ic("il", fu[40]);
          for (let IF = fu[1]; IF < TF; IF++) ic(PF[IF], fu[44]);
          for (let IF = fu[1]; IF < Jc[fu[0]]; IF++) DF[Jc[IF][fu[1]]] && ic(Jc[IF][fu[2]], fu[44]);
          DF[Sc] && ic("mk:lk", fu[44]);
          const oF = (FF => {
            for (let cF = fu[1]; cF < tc[fu[0]]; cF++)
              if (FF === tc[cF]) return tc[cF];
            return fu[16]
          })(DF[Vc]);
          if (oF !== fu[16] && ic(oF, fu[44]), IF !== fu[16] && fF(IF.emitReplaced) === fu[44] && ic("mk:em", fu[44]), Mc && ic("3s", fu[40]), Zs.ab && ic("3b", fu[40]), pF(), RF && ic("3d", fu[40]), sF && ic("3g", fu[40]), iF === fu[16] || bF || ic(iF, fu[40]), YF !== fu[16] && ic(YF, fu[40]), VF === fu[16] && IF !== fu[16]) {
            const FF = fF(IF[fu[140] + "mMeshHitStac" + fu[150]]);
            typeof FF === fu[31] && (VF = (0, Qu[fu[151]])(FF, GF, GF[fu[0]] - fu[2]))
          }
          VF !== fu[16] && ic(VF, fu[40]), zF === fu[16] && FI[fu[23]] !== fu[16] && eu(zF = (0, Qu[fu[45]])(FI[fu[23]]), BF = (0, Qu[fu[155]])(FI[fu[23]], fF((() => FI[fu[8]] === fu[16] ? fu[16] : (0, Zs[fu[153]])(FI[fu[8]]))))), zF !== fu[16] && ic(zF, fu[40]), BF !== fu[16] && ic(BF, fu[40]), JF === fu[16] && typeof FI[fu[152]] === fu[31] && eu(JF = (0, Qu[fu[17]])(FI[fu[152]]), SF = (0, Qu[fu[143]])(FI[fu[152]], fF((() => FI[fu[149]] === fu[16] ? fu[16] : (0, Zs[fu[153]])(FI[fu[149]]))))), JF !== fu[16] && ic(JF, fu[40]), SF !== fu[16] && ic(SF, fu[40]);
          const kF = (0, Qu[fu[154]])(FI[fu[155]], FI[fu[150]]);
          if (kF !== fu[16] && ic(kF, fu[40]), Fc === fu[1]) return fu[16];
          if (FF[fu[14]] === fu[16] && vF[fu[1]] && !(0, iu[fu[17]])(WF[fu[1]]))
            for (let IF = fu[2]; IF < uF; IF++)
              if (vF[IF] && (0, iu[fu[17]])(WF[IF])) {
                const FF = WF[IF];
                for (let cF = IF; cF > fu[1]; cF--) eu(WF[cF] = WF[cF - fu[2]], vF[cF] = vF[cF - fu[2]]);
                eu(WF[fu[1]] = FF, vF[fu[1]] = fu[44]);
                break
              } if (eu(FF[fu[156]] = fu[1], FF[fu[6]] = FF[fu[14]] === fu[16] ? fu[1] : uF), FF[fu[6]] > fu[1] && iF !== fu[16] && bF && !sF) {
            for (let cF = FF[fu[6]]; cF > fu[1]; cF--) eu(WF[cF] = WF[cF - fu[2]], vF[cF] = vF[cF - fu[2]]);
            eu(WF[fu[1]] = iF, vF[fu[1]] = fu[40], FF[fu[156]] = fu[2], FF[fu[6]]++)
          }
          if (FF[-fu[38]] = fu[1], cc++ % fu[4] === fu[2])
            for (let IF = fu[2]; IF < Fc; IF++) bc(IF) < bc(FF[-fu[38]]) && (FF[-fu[38]] = IF);
          const QF = WF[FF[-fu[38]]];
          (vF[FF[-fu[38]]] ? sc : Kc)[QF] = Ic++;
          const tF = FF[-fu[38]] >= FF[fu[156]] && FF[-fu[38]] < FF[fu[6]];
          if (!vF[FF[-fu[38]]] || QF === FF[fu[14]] || FF[-fu[38]] === fu[1] && !tF) return QF === fu[130] ? (0, iu.M)(DF[zc], iu[fu[8]]) : QF;
          const MF = (FF[-fu[157]] = FF[fu[14]]) !== fu[16] && void 0 !== FF[-fu[157]] ? FF[-fu[157]] : WF[fu[1]];
          return MF !== Ac && eu(Ac = MF, uc = (0, Zs[fu[69]])(fu[16])), uc[QF] ??= (0, iu.G)(QF, MF)
        }
      };
      let Uc = XI[fu[133]][fu[158]];
      const hc = () => Lc !== XI[fu[133]][fu[158]] ? Lc : Uc;
      let mc = fu[1],
        nc = fu[4],
        Zc = fu[1],
        jc = fu[1];
      return {
        checks: Oc,
        checkEvent: (...FF) => {
          FF[fu[0]] = fu[2];
          try {
            const cF = sF[Dc];
            if (typeof cF === fu[121] + fu[122] && !(FF[fu[1]] instanceof cF) && !(0, Zs.I)(FF[fu[1]])) return Lc = XI[fu[133]].NotEvent, fu[1];
            if (FF[fu[1]].isTrusted === fu[40]) return fu[1];
            let IF = fu[1];
            for (const KF in FF[fu[1]]) IF++;
            return IF < fu[64] ? (Lc = XI[fu[133]]["FewPropertie" + fu[17]], fu[1]) : xc()
          } catch {}
          return fu[1]
        },
        checkPadCall: () => {
          try {
            return xc()
          } catch {
            return fu[1]
          }
        },
        usedProp: hc,
        watchHeld: (...FF) => {
          eu(FF[fu[0]] = fu[4], FF[-fu[156]] = fu[15]);
          const cF = MF((() => {
            FF[-fu[156]] = FF[fu[2]]()
          }));
          yc[Hc++] = [FF[fu[1]], () => !cF || FF[fu[2]]() !== FF[-fu[156]]]
        },
        mG: (...FF) => {
          FF[fu[0]] = fu[1];
          const cF = mF();
          return (FF => {
            let cF = fu[15],
              KF = fu[15];
            if (IF !== fu[16]) {
              const FF = fF(IF.ni),
                sF = "v3" === FF ? fu[6] : "v5" === FF ? fu[37] : "v6" === FF ? fu[41] : fu[4];
              sF !== fu[4] && (nc = sF);
              const AF = fF(IF["inbuil" + fu[162] + fu[163]]);
              typeof AF === fu[146] && AF >= fu[1] && AF <= fu[93] && (AF | fu[1]) === AF && (Zc = AF), eu(cF = fF(IF.reflectApplyHit), KF = fF(IF.definerHit))
            }
            const sF = FF ? fu[52] : "11" === KF ? fu[93] : "13" === KF ? fu[159] : cF !== fu[15] && cF !== fu[16] ? fu[4] : "10" === KF ? fu[64] : "12" === KF ? fu[59] : fu[1];
            sF !== fu[1] && (jc = sF)
          })(cF), mc++ % 10 === fu[1] && (ec(), zu((() => !Yu(sF[AF][fu[147]][fu[147]](), rF))) && (Uc = Uc === XI[fu[133]][fu[160]] ? XI[fu[133]][fu[160]] : XI[fu[133]].Fr), zu((() => !Yu(sF[AF][fu[147]](), rF))) && (Uc = XI[fu[133]][fu[160]])), {
            flags: cF ? XI[fu[23]].Butto : fu[1],
            values: [
              [XI[fu[161]].PhysicsVersion, nc],
              [XI[fu[161]]["Inbuil" + fu[162] + fu[163]], Zc],
              [XI[fu[161]]["AltCom" + fu[164]], jc],
              [XI[fu[161]]["ProbeUsedPro" + fu[154]], hc()]
            ]
          }
        }
      }
    };
    const Du = "[bloxd-wasm-client]";
    (0, CI.j)(LA.E);
    const Lu = "bloxdWasmDownloadFailed",
      Cu = gI.g,
      xu = "boot",
      au = "playSources",
      qu = "wasmBuild",
      Pu = "bloxd-wasm-playable-legacy",
      Tu = 1048576,
      du = 8 * Tu,
      Xu = 1006,
      yu = 1e3,
      lu = "You lost connection to the server.",
      Hu = "general:lostConnection",
      Ou = 1048576,
      Uu = 5e3,
      hu = 100,
      mu = [2e3, 1e4, 3e4],
      nu = 3e4;
    let Zu = null,
      ju = null,
      Nu = !1,
      wu = !1,
      Eu = !1,
      gu = null,
      Wu = null,
      vu = null,
      Fi = null,
      ci = null,
      Ii = null,
      Ki = null;
    const si = new class {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = FF, this.soundOn = cF, this.now = IF, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(FF) {
        var cF;
        this.stopped || (null === (cF = this.player) || void 0 === cF || cF.preload(FF))
      }
      endSession() {
        var FF, cF;
        null === (FF = this.player) || void 0 === FF || FF.liftMuffle(), null === (cF = this.player) || void 0 === cF || cF.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var FF;
        null === (FF = this.player) || void 0 === FF || FF.freeSoundsAfterGame()
      }
      load(FF) {
        if (null !== this.player || this.stopped) return;
        this.player = FF, FF.setMaster(this.master, this.soundOn);
        const cF = this.now(),
          IF = this.local;
        this.local = [];
        for (const sF of IF)
          if (!(sF.stopped || !sF.loop && cF - sF.at >= 300)) try {
            this.start(sF, FF, cF)
          } catch (KF) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", KF)
          }
      }
      start(FF, cF, IF) {
        const {
          name: KF,
          pos: sF,
          ear: AF,
          maxHearDist: uF,
          refDistance: iF,
          loop: bF,
          fade: oF
        } = FF, rF = cF.playGame(KF, qI(FF, IF), sF, AF, uF, iF, bF);
        if (FF.sound = rF, 1 !== FF.rate && rF.rate(FF.rate), null !== FF.panner && rF.setPannerAttr(FF.panner), null !== FF.moved && rF.setPosition(FF.moved), null !== FF.muffle && rF.setMuffle(FF.muffle), null !== oF && IF - oF.at < oF.ms) {
          const cF = aI(this.master);
          cF > 0 ? rF.fade(0, FF.volume * cF, oF.at + oF.ms - IF) : rF.setRelativeVolume(FF.volume)
        }
      }
      onAudioEvent(FF, cF, IF, KF) {
        var sF, AF;
        return null === (sF = null === (AF = this.player) || void 0 === AF ? void 0 : AF.onAudioEvent(FF, cF, IF, KF)) || void 0 === sF || sF
      }
      applyListener(FF) {
        var cF;
        null === (cF = this.player) || void 0 === cF || cF.applyListener(FF)
      }
      playGame(FF, cF, IF, KF, sF, AF, uF) {
        if (this.stopped) return xI.b;
        if (this.player) return this.player.playGame(FF, cF, IF, KF, sF, AF, uF);
        const iF = this.now();
        this.local = this.local.filter((FF => !FF.stopped && (FF.loop || iF - FF.at < 300)));
        const bF = {
          name: FF,
          volume: aI(cF),
          fade: null,
          pos: IF && [IF[0], IF[1], IF[2]],
          ear: KF && [KF[0], KF[1], KF[2]],
          maxHearDist: sF,
          refDistance: AF,
          loop: uF,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: iF,
          stopped: !1,
          sound: null
        };
        this.local.push(bF);
        const oF = {
          stop: () => {
            var FF;
            return bF.stopped = !0, null === (FF = bF.sound) || void 0 === FF || FF.stop(), oF
          },
          fade: (FF, cF, IF) => {
            if (bF.sound) return bF.sound.fade(FF, cF, IF), oF;
            const KF = aI(this.master),
              sF = aI(KF > 0 ? cF / KF : cF > 0 ? bF.volume : 0),
              AF = this.now(),
              uF = qI(bF, AF);
            return bF.volume = sF, bF.fade = IF > 0 && uF !== sF ? {
              from: uF,
              at: AF,
              ms: IF
            } : null, oF
          },
          rate: FF => (bF.sound ? bF.sound.rate(FF) : bF.rate = FF, oF),
          getVolume: () => bF.sound ? bF.sound.getVolume() : bF.volume * aI(this.master),
          getRelativeVolume: () => bF.sound ? bF.sound.getRelativeVolume() : bF.volume,
          setRelativeVolume: FF => (bF.sound ? bF.sound.setRelativeVolume(FF) : (bF.volume = aI(FF), bF.fade = null), oF),
          setPannerAttr: FF => (bF.sound ? bF.sound.setPannerAttr(FF) : bF.panner = {
            ...FF
          }, oF),
          setPosition: FF => (bF.sound ? bF.sound.setPosition(FF) : bF.moved = [FF[0], FF[1], FF[2]], oF),
          setMuffle: FF => (bF.sound ? bF.sound.setMuffle(FF) : bF.muffle = FF, oF)
        };
        return oF
      }
      setMaster(FF, cF) {
        var IF;
        this.master = FF, this.soundOn = cF, null === (IF = this.player) || void 0 === IF || IF.setMaster(FF, cF)
      }
      stop() {
        var FF;
        this.stopped = !0, null === (FF = this.player) || void 0 === FF || FF.stopAll();
        for (const cF of this.local) cF.stopped = !0;
        this.local = []
      }
    }((0, cI.d)(), !0);
    let Ai = {
        wasm: "unknown",
        client: String(xc.e)
      },
      ui = null,
      ii = !1,
      bi = () => {};
    const oi = new Promise((FF => {
      bi = cF => {
        ii = !0, FF(cF)
      }
    }));
    let ri = () => {};
    const Gi = new Promise((FF => {
      ri = FF
    }));
    let ki, Qi = null,
      Yi = null,
      zi = null,
      Bi = null;
    const Ji = function(FF) {
      let {
        load: cF,
        coreReady: IF,
        prestartWorldgen: KF,
        markLoaded: sF
      } = FF;
      const AF = new Set,
        uF = function(FF, IF) {
          let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return cF(FF).then((() => {
            KF() && sF({
              atMs: performance.now(),
              by: IF
            })
          }))
        };
      return {
        ahead: (FF, cF) => {
          const sF = uF(FF, "ahead", cF);
          AF.add(sF), sF.catch((() => {})).finally((() => {
            AF.delete(sF)
          })), IF.then((IF => {
            null !== IF && cF() && KF(FF)
          }))
        },
        forJoin: FF => {
          const cF = uF(FF, "join");
          return 0 === AF.size ? cF : cF.catch((() => uF(FF, "join")))
        }
      }
    }({
      load: FF => (0, nF.w)(si, FF),
      coreReady: oi,
      prestartWorldgen: Si,
      markLoaded: YF.p
    });

    function Si(FF) {
      var cF;
      (0, Iu.e)(FF) && (null === (cF = zi) || void 0 === cF || cF.prestart())
    }
    let Vi = null,
      ti = null,
      Ri = null,
      fi = null,
      Mi = null,
      ei = null,
      Di = null,
      Li = null,
      Ci = null,
      xi = null,
      ai = null,
      qi = null,
      Pi = null,
      Ti = null,
      di = null,
      Xi = !1,
      yi = null;
    const li = new Set,
      Hi = new Set;

    function Oi(FF) {
      if (!li.has(FF)) {
        li.add(FF);
        for (const IF of Hi) try {
          IF(FF)
        } catch (cF) {
          console.error(`${Du} a startup listener threw`, cF)
        }
      }
    }

    function Ui(FF) {
      Xi = !0, FF.isStopped || Oi("texturesIn")
    }
    let mi = 1,
      ni = -1 / 0;
    const Zi = 1 << 25;
    let ji = -1 / 0,
      Ni = -1 / 0,
      wi = !1,
      Ei = null,
      gi = !1,
      Wi = !1,
      vi = 0,
      Fb = null,
      cb = !1;
    const Ib = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let Kb = 0,
      sb = 0,
      Ab = null,
      ub = null,
      ib = null,
      bb = null;
    const ob = new WeakMap;
    let rb = null,
      Gb = null,
      kb = !1,
      Qb = null,
      Yb = null,
      zb = null,
      Bb = null,
      Jb = null,
      Sb = null,
      Vb = 0;
    const tb = new Set;
    let Rb = 0,
      pb = 0,
      fb = 0,
      Mb = null,
      eb = null,
      Db = null,
      Lb = null,
      Cb = -1 / 0,
      xb = null;
    const ab = new Set;
    let qb = !1,
      Pb = null;
    const Tb = new Map,
      db = new Set;
    let Xb = !1,
      yb = null;
    const lb = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Hb = null,
      Ob = !1,
      Ub = FF => (FF[0] !== ZA.d.Board && FF[0] !== ZA.d.Leaderboard || (Ob = !0), [0, 0]),
      hb = () => {},
      mb = () => {},
      nb = null,
      Zb = null;
    const jb = new class {
      constructor(FF) {
        this.reached = FF, this.next = 1
      }
      observe(FF) {
        if (!(FF < this.next)) {
          for (; this.next <= FF;) this.next *= 2;
          this.reached(FF)
        }
      }
    }((FF => {
      console.warn(`${Du} chunk cancels from the server this session: ${FF}`)
    }));
    let Nb = 1,
      wb = null,
      Eb = null,
      gb = null,
      Wb = null,
      vb = null,
      Fo = null,
      co = null,
      Io = !1,
      Ko = !1,
      so = 0,
      Ao = null,
      uo = !1,
      io = null,
      bo = null;
    const oo = new dK.e(new FK.b);
    let ro = "",
      Go = null;
    const ko = new class {
      constructor(FF) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !FF
      }
      get watching() {
        return null !== this.game
      }
      joined(FF) {
        this.firstSeen ? FF !== this.game && (this.game = null) : null !== FF && (this.firstSeen = !0, this.game = FF)
      }
      frame(FF, cF) {
        const IF = this.game;
        return null === IF ? null : FF === IF ? (this.game = null, null) : function(FF) {
          const cF = yI._.PlayerBound | yI.bb.PlayerChunk;
          return (FF & cF) === cF
        }(cF) ? (this.game = null, IF) : null
      }
    }(XK.l);
    let Qo = null,
      Yo = !1;
    const zo = new class {
      constructor(FF) {
        this.YG = FF, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.nu = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(FF, cF, IF) {
        (0, bI.b)(FF) && (this.lossPending = !1);
        const KF = IF - this.lastFrameMs;
        this.lastFrameMs = IF, this.lossPending && cF && (0, bI.g)(FF) ? (null === this.undrawnSinceMs || KF > 1e3) && (this.undrawnSinceMs = IF) : this.undrawnSinceMs = null, this.show(this.nu || null !== this.undrawnSinceMs && IF - this.undrawnSinceMs >= 2e3)
      }
      hold(FF) {
        this.nu = FF, this.show(FF || this.shown)
      }
      stop() {
        this.nu = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(FF) {
        FF !== this.shown && (this.shown = FF, this.YG(FF))
      }
    }((FF => {
      bF.k.YG(YF.m, FF)
    }));
    let Bo = !1;
    const Jo = new class {
        constructor(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RI.g;
          this.YG = FF, this.hidden = cF, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(FF) {
          this.end(), this.countdown = new RI.c(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !FF()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var FF;
          null === (FF = this.countdown) || void 0 === FF || FF.stop(), this.countdown = null, this.show(null)
        }
        show(FF) {
          FF !== this.stuck && (this.stuck = FF, this.YG(FF))
        }
      }((FF => {
        bF.k.YG(YF.f, FF)
      })),
      So = new class {
        constructor(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.MG = FF, this.now = cF, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(FF, cF) {
          this.watched.has(FF) || (this.watched.add(FF), FF.addEventListener("webglcontextlost", (() => {
            cF() && this.contextLost()
          })), FF.addEventListener("webglcontextrestored", (() => {
            cF() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(FF, cF) {
          (0, bI.g)(FF) && cF && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(FF) {
          const cF = this.lastRestore;
          return null !== cF && FF - cF.atMs < 3e4 ? cF : null
        }
        contextRestored() {
          const FF = this.take();
          if (null === FF) this.lastRestore = null;
          else {
            var cF, IF;
            const KF = this.unheldRestore(FF.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (cF = null === KF || void 0 === KF ? void 0 : KF.firstLostAtMs) && void 0 !== cF ? cF : FF.lostAtMs,
              asked: null !== (IF = null === KF || void 0 === KF ? void 0 : KF.asked) && void 0 !== IF && IF || FF.asked
            };
            const sF = FF.asked ? "restore_context" : "natural";
            this.MG(`webgl_restored_${sF}_${FF.delay}`, `WebGL2 context restored (${sF}, wasm)`)
          }
        }
        gaveUp() {
          const FF = this.take();
          if (null !== FF) {
            var cF;
            const IF = this.unheldRestore(FF.lostAtMs),
              KF = null === IF ? FF.delay : (0, oI.k)(this.now() - IF.firstLostAtMs),
              sF = FF.asked || null !== (cF = null === IF || void 0 === IF ? void 0 : IF.asked) && void 0 !== cF && cF ? "restore_tried" : "restore_untried";
            this.MG(`webgl_rejoin_${sF}_${KF}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const FF = this.lostAtMs;
          return null === FF ? null : (this.lostAtMs = null, {
            lostAtMs: FF,
            delay: (0, oI.k)(this.now() - FF),
            asked: this.asked
          })
        }
      }(SK.reportRenderRecovery),
      Vo = new class {
        constructor(FF) {
          var cF, IF, KF, sF;
          this.deps = FF, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (cF = FF.storage) && void 0 !== cF ? cF : GI.i, this.now = null !== (IF = FF.now) && void 0 !== IF ? IF : performance.now.bind(performance), this.wallNow = null !== (KF = FF.wallNow) && void 0 !== KF ? KF : Date.now, this.setTimer = null !== (sF = FF.setTimer) && void 0 !== sF ? sF : (FF, cF) => {
            setTimeout(FF, cF)
          }
        }
        watch(FF, cF) {
          this.watched.has(FF) || (this.watched.add(FF), FF.addEventListener("webglcontextlost", (() => {
            cF() && this.lost()
          })), FF.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const FF = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = FF, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = FF, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const FF = this.now(),
            cF = ++this.generation;
          this.setTimer((() => {
            cF === this.generation && this.end("restored", FF)
          }), 3e4)
        }
        reload(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (cF ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void FF();
          this.heldReload = FF, this.deps.hold(!0);
          const IF = ++this.generation,
            KF = () => this.lastLostAtMs + sI.e + 5e3,
            sF = () => {
              this.setTimer(AF, Math.max(0, Math.min(5e3, KF() - this.now())))
            },
            AF = () => {
              IF === this.generation && (this.deps.probe() ? this.release("cleared_reload", FF) : this.now() >= KF() ? this.release("gave_up", FF) : sF())
            };
          sF()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const cF = (0, rI.g)(this.storage);
          null !== cF && this.writeMarker(FF ? {
            lostAt: cF.lostAt
          } : {
            ...cF,
            leftAt: this.wallNow()
          })
        }
        release(FF, cF) {
          this.end(FF), cF()
        }
        end(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const IF = this.firstLostAtMs;
          if (this.clear(), null !== IF) {
            const {
              code: KF,
              message: sF
            } = (0, rI.k)(FF, cF - IF);
            this.deps.MG(KF, sF)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(rI.e)
        }
        writeMarker(FF) {
          this.storage.setItem(rI.e, FF)
        }
      }({
        MG: SK.reportRenderRecovery,
        probe: () => kI("rust_webgl1" === (0, LA.E)()),
        hold: FF => {
          zo.hold(FF)
        }
      });
    let to = !1,
      Ro = !0,
      po = null,
      fo = !1,
      Mo = !1;

    function eo() {
      if (null === wb) return null;
      const {
        canvas: FF,
        element: cF,
        backend: IF
      } = wb, KF = {
        canvas: cF,
        renderer: LI.d[IF]
      };
      return FF === cF ? KF : {
        ...KF,
        contextEvents: FF,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: FF
      }
    }

    function Do() {
      return vu ??= Promise.all([IF.e(176), IF.e(99), IF.e(242), IF.e(266), IF.e(160), IF.e(269), IF.e(159), IF.e(102), IF.e(241), IF.e(101), IF.e(55), IF.e(268), IF.e(79)]).then((() => IF(55894))).then((FF => (Wu = FF, Object.assign(globalThis, {
        bloxdPreviewPage: FF.pagePreviews()
      }), FF)), (FF => {
        throw vu = null, FF
      })), vu
    }

    function Lo() {
      return gu ??= IF.e(77).then((() => IF(57417))).catch((FF => {
        throw gu = null, new nF.e(FF)
      })), gu
    }
    class Co {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(FF) {
        return null !== this.host ? FF(this.host) : Do().then((cF => (this.host ??= new cF.WasmPreviewHost(cF.pagePreviews()), FF(this.host))))
      }
      openMob(FF) {
        return this.open((cF => cF.openMob(FF)))
      }
      openPet(FF) {
        return this.open((cF => cF.openPet(FF)))
      }
      openMobLineup(FF) {
        return this.open((cF => cF.openMobLineup(FF)))
      }
      openCharacter(FF, cF) {
        return this.open((IF => IF.openCharacter(FF, cF)))
      }
    }

    function xo() {
      Eu || (Eu = !0, RA.j.setHost(new Co), (0, pK.k)(), JA.e.setFollower(nr), Object.assign(globalThis, {
        bloxdPreviews: RA.j
      }))
    }

    function ao() {
      Do().then((FF => {
        FF.pagePreviews().prefetch()
      }), (() => {}))
    }

    function qo() {
      let FF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (wu) return;
      wu = !0, to = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Ro = !to, console.info(`${Du} starting`), Nu || (Nu = !0, (0, YF.Z)(new MI(sr, kr, eo)), (0, kF.p)(new eI), (0, YF.W)(new DI((() => performance.now() - ni))), (0, YF.T)()), to && bF.k.subscribe("appManagerUpdated|gameState", Kr), xo(), (0, SK.setCrashScreen)(LG), (0, uA.j)(), (0, FI.o)();
      let cF = null;
      try {
        cF = pu("pmmzsuzsrl", (() => {
          var FF, cF;
          return null !== (FF = null === (cF = Qi) || void 0 === cF ? void 0 : cF.ws) && void 0 !== FF ? FF : null
        }), FF, "kmgjexdfys")
      } catch (sF) {
        console.error(`${Du} probes`, sF)
      }
      const KF = function() {
        const FF = (0, hs.m)(),
          cF = (0, hs.f)();
        let IF = !1;
        return KF => {
          FF && !IF && (IF = !0, (0, SK.reportStaleBuildReload)(FF, cF, KF))
        }
      }();
      jr(), to || function() {
        const FF = function(FF) {
          var cF;
          const IF = new URLSearchParams(FF),
            KF = IF.get("game");
          return KF ? {
            game: KF,
            lobby: null !== (cF = IF.get("lobby")) && void 0 !== cF ? cF : null
          } : null
        }(window.location.search);
        if (FF) return (0, ac.l)(FF.game) && jr().request(), void Xo(FF.game, FF.lobby);
        const cF = new URLSearchParams(window.location.search).get("ws");
        if (!cF) return;
        oi.then((FF => {
          FF && async function(FF, cF) {
            try {
              await (0, nF.o)(FF), Qb = Jr(new WebSocket(cF)), null !== Qb && SA.d.setGame(null), Po()
            } catch (sF) {
              console.error(`${Du} ?ws=${cF} did not attach`, sF)
            }
          }(FF, cF)
        }))
      }(), async function(FF) {
        var cF, KF, AF, uF, iF, oF;
        if ("undefined" === typeof WebAssembly) return Pr("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const rF = (0, LA.Z)();
        let kF = await (0, LA.P)();
        if (dr(kF) && function() {
            const FF = Date.now();
            return !(0, hc.q)((0, hc.r)(), yr, FF, hc.b) && (0, hc.n)(yr, FF, hc.b)
          }()) {
          const FF = lr(kF, rF),
            cF = await async function(FF) {
              let {
                decline: cF,
                detail: IF,
                details: KF
              } = FF;
              console.warn(`${Du} ${IF}: waiting for a WebGL context`);
              const sF = performance.now(),
                AF = await qA({
                  sleep: (FF, cF) => (0, gc.e)(FF, cF).catch((() => {})),
                  repick: async () => {
                    const FF = await (0, LA.$)();
                    return dr(FF) ? null : {
                      qQ: FF
                    }
                  },
                  showScreen: FF => {
                    const IF = (0, fc.k)("blockedAfterLoss" === cF ? "graphicsLost" : "noContext");
                    return Lc({
                      ...IF,
                      cancel: to ? IF.cancel : null
                    }, FF)
                  }
                }),
                uF = String(Math.round(performance.now() - sF));
              if (null === AF.picked) {
                const FF = AF.gaveUp ? "waited" : "left";
                return (0, SK.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: AF.tries,
                  detail: `${IF}; ${FF}`,
                  details: {
                    ...KF,
                    waitedMs: uF
                  }
                }), AF.gaveUp ? {
                  gaveUp: !0
                } : ((0, Gc.i)("/"), null)
              }
              const {
                qQ: iF
              } = AF.picked;
              if (!(0, gI.q)(iF)) {
                var bF;
                const FF = null !== (bF = null === iF || void 0 === iF ? void 0 : iF.backend) && void 0 !== bF ? bF : "none";
                (0, SK.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: AF.tries,
                  detail: IF,
                  details: {
                    ...KF,
                    backend: FF,
                    waitedMs: uF
                  }
                }), null !== iF && (0, LA.W)(iF.backend)
              }
              return AF.picked
            }(FF);
          if (null === cF) return null;
          if ("gaveUp" in cF) return (0, SK.setCrashBackend)("unsupported"), Pr("browser", FF.decline, FF.detail, {
            ...FF.details,
            afterWait: "true"
          }), null;
          kF = cF.qQ
        }
        const QF = await async function(FF, cF) {
          const IF = (0, gI.q)(FF) ? lr(FF, cF) : null;
          if (null === IF || void 0 === IF || !IF.retries) return FF;
          console.warn(`${Du} ${IF.detail}: picking again in ${Tr} ms`), await new Promise((FF => {
            setTimeout(FF, Tr)
          }));
          const KF = await (0, LA.$)();
          if (!(0, gI.q)(KF)) {
            var sF;
            (0, SK.reportNoBackendRetry)("reprobed", IF.decline, IF.detail, {
              ...IF.details,
              backend: null !== (sF = null === KF || void 0 === KF ? void 0 : KF.backend) && void 0 !== sF ? sF : "none"
            }), null !== KF && (0, LA.W)(KF.backend)
          }
          return KF
        }(kF, rF);
        if ((0, SK.setCrashBackend)((0, gI.q)(QF) ? "unsupported" : null !== (cF = null === QF || void 0 === QF ? void 0 : QF.backend) && void 0 !== cF ? cF : "none"), (0, gI.q)(QF)) return function(FF) {
          let {
            decline: cF,
            detail: IF,
            details: KF,
            retries: sF
          } = FF;
          if (sF && (0, Uc.p)()) return (0, SK.reportNoBackendRetry)("reload", cF, IF, KF), void Hr(`${IF}, again after ${Tr} ms`);
          Pr("browser", cF, IF, sF ? {
            ...KF,
            afterReload: String(Uc.x)
          } : KF)
        }(lr(QF, rF)), null;
        if ((0, NK.o)("render")) try {
          const {
            startRenderDebug: FF
          } = await Promise.all([IF.e(99), IF.e(63)]).then((() => IF(6340)));
          FF(QF)
        } catch (Dc) {
          console.warn("The render debug topic didn't load", Dc)
        }
        if ((0, NK.o)("renderlite")) try {
          const {
            startRenderLite: FF
          } = await Promise.all([IF.e(333), IF.e(64)]).then((() => IF(57427)));
          Wb = FF(QF)
        } catch (Dc) {
          console.warn("The renderlite debug topic didn't load", Dc)
        }
        if ((0, NK.o)("stall")) try {
          const {
            startStallDebug: FF
          } = await IF.e(72).then((() => IF(57433)));
          vb = FF()
        } catch (Dc) {
          console.warn("The stall debug topic didn't load", Dc)
        }
        if ((0, NK.o)("playercount")) try {
          const {
            startPlayerCountDebug: FF
          } = await Promise.all([IF.e(334), IF.e(61)]).then((() => IF(57436)));
          FF()
        } catch (Dc) {
          console.warn("The playercount debug topic didn't load", Dc)
        }
        if ((0, NK.o)("renderprobe")) try {
          const {
            startRenderProbe: FF
          } = await IF.e(65).then((() => IF(57440)));
          FF(QF)
        } catch (Dc) {
          console.warn("The renderprobe debug topic didn't load", Dc)
        }
        if ("webgl" === (null === QF || void 0 === QF ? void 0 : QF.backend) && to && "address" !== Uc.t.reason) {
          const FF = (0, Hs.b)(QF);
          null !== FF && (0, mc.i)(FF)
        }
        const zF = null !== (KF = null === QF || void 0 === QF ? void 0 : QF.backend) && void 0 !== KF ? KF : null;
        lb.adapter = null !== (AF = null === QF || void 0 === QF ? void 0 : QF.adapter) && void 0 !== AF ? AF : null, lb.boundAtMs = null, lb.indirectHangs = null, lb.restoresSkipped = null;
        const BF = !(0, gI.ab)();
        null === QF || (0, gI.F)(QF.reason) || console.info(`${Du} drawing with ${QF.backend}: ${QF.reason}`);
        const JF = (0, LA.A)();
        CF("previews"), ri(!0), (0, nF.C)((FF => {
          try {
            null !== zF && (nb = FF.startSkyFeed, hr(), function(FF) {
              var cF, IF;
              Ub = FF.rasterText, zb = FF.setTextLocalPlayer, FF.setTextLocalPlayer(null !== (cF = null === (IF = Yb) || void 0 === IF ? void 0 : IF.info.playerDbId) && void 0 !== cF ? cF : null), hb = FF.drainTextRerasters, mb = FF.loadTextIcons, FF.warmText((() => Io)), FF.textChanged(Ob), Io && setTimeout(mb, 0)
            }(FF), Zb = FF.startShellAnalytics, vr())
          } finally {
            Mo || (Fo = FF.followMenuPrefs({
              setSoundPrefs: Yr,
              setEnvPrefs: zr,
              setUiPrefs: Qr,
              setLookPrefs: Br
            }))
          }
        })), (0, nF.s)(si).catch((FF => {
          console.warn(`${Du} the game code did not load: a join asks again`, FF)
        }));
        const SF = (0, LA.k)(QF);
        let VF, tF;
        SF.catch((() => {}));
        const pF = (0, aK.d)();
        "loading" === (0, Tc.A)() && (aF(), CF("load"));
        try {
          const FF = null === zF ? null : await (await Do()).pagePreviews().beginSession();
          VF = function(FF) {
              const cF = null !== FF && void 0 !== FF ? FF : document.createElement("canvas");
              cF.id = "wasm-game-canvas", (0, HA.l)();
              const IF = (0, fI.c)(),
                KF = (0, fI.g)(IF);
              cF.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, lA.f)(cF, KF), (0, fI.b)(cF, IF), cF.width = KF.bufferWidth, cF.height = KF.bufferHeight;
              const sF = document.createElement("div");
              return sF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", sF.append(cF), Ar(sF, Ro), po = sF, document.body.append(sF), cF
            }(FF), tF = Is(VF, pF, "webgl" === zF, null === FF && null === (0, LA.J)()), So.watch(tF, MG), Vo.watch(tF, MG),
            function(FF) {
              if (qG.has(FF)) return;
              qG.add(FF), FF.addEventListener("webglcontextlost", (() => {
                var FF;
                const cF = null !== bb && VG(),
                  IF = null === (FF = window.bloxdRenderDebug) || void 0 === FF ? void 0 : FF.vaos;
                setTimeout((() => {
                  var FF, KF, sF, AF, uF;
                  null === (FF = Wb) || void 0 === FF || FF.glContextLost(cF, IF, null !== (KF = null !== (sF = !1 === (null === (AF = Fi) || void 0 === AF ? void 0 : AF.isStopped) ? Fi.addDistanceInUse() : null) && void 0 !== sF ? sF : null === (uF = aG()) || void 0 === uF ? void 0 : uF.horizontal) && void 0 !== KF ? KF : null)
                }), 0)
              }))
            }(tF)
        } catch (sF) {
          return qF("fetch"), await jG({
            site: qu,
            error: sF
          }, (() => {
            (0, SK.showUnsupported)((0, fc.p)("fetch"), cu.g.fetch, `the previews did not load: ${String(sF)}`)
          })), null
        }
        let fF;
        aF(), CF("loading" === (0, Tc.A)() ? "load" : "build");
        try {
          fF = await SF
        } catch (sF) {
          return qF("fetch"), await jG({
            site: qu,
            error: sF
          }, (() => {
            (0, SK.showUnsupported)((0, fc.p)("fetch"), cu.g.fetch, `the ${null!==zF&&void 0!==zF?zF:"client"} build did not load: ${String(sF)}`)
          })), null
        }
        const MF = (0, LA.f)(),
          eF = !MF && !0 !== GI.i.getItem(Lu),
          DF = !MF && "loading" === (0, Tc.A)();
        CF("load"), await (0, CA.c)(fF, {
          reloadFailedDownload: eF
        }), DF && !(0, Tc.R)() && await (0, CA.c)(fF, {
          reloadFailedDownload: eF
        });
        let LF = !1,
          PF = !1;
        const TF = (0, Tc.p)();
        if (!(0, Tc.R)() && ("compile" === TF || "instantiate" === TF) && (0, Tc.N)()) {
          const FF = (0, Tc.j)();
          console.warn(`${Du} the wasm client did not ${TF} here (${FF}): loading it again`);
          const cF = await async function(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xA,
              IF = !1,
              KF = 0;
            for (const sF of cF) {
              if (!FF.retryable()) break;
              if (FF.outOfMemory() && (IF = !0, "spent" === FF.stepDownMemory())) return {
                recovered: !1,
                tries: KF,
                outOfMemory: IF,
                spent: !0
              };
              if (await FF.sleep(sF), KF++, await FF.retry()) return {
                recovered: !0,
                tries: KF,
                outOfMemory: IF,
                spent: !1
              }
            }
            return IF ||= FF.outOfMemory(), {
              recovered: !1,
              tries: KF,
              outOfMemory: IF,
              spent: !1
            }
          }({
            sleep: FF => (0, gc.e)(FF),
            outOfMemory: () => (0, HI.d)((0, Tc.n)()),
            retryable: Tc.N,
            stepDownMemory: () => "instantiate" !== (0, Tc.p)() || !Or() || (0, YK.n)() ? "none" : "halve" === (0, YK.m)() ? "halved" : "spent",
            retry: CA.d
          });
          LF = cF.outOfMemory, PF = cF.spent;
          const {
            tries: IF,
            recovered: KF
          } = cF, sF = KF ? FF : (0, Tc.j)();
          (0, SK.reportLoadRecovery)({
            step: "load",
            stage: TF,
            oom: LF,
            outcome: KF ? "recovered" : "gaveUp",
            tries: IF,
            detail: sF
          })
        }
        RF ??= performance.now();
        const dF = Ai;
        if (!(0, Tc.R)()) {
          (0, Tc.P)() && "compile" !== TF && "instantiate" !== TF && GI.i.setItem(Lu, !0);
          const FF = (0, Tc.p)();
          if (qF("instantiate" === FF || null === FF ? `instantiate_${xF((0,Tc.n)())}` : FF), "call" === FF) DG({
            site: vI.y,
            error: (0, Tc.n)(),
            header: null
          }, dF);
          else {
            const cF = null !== FF && void 0 !== FF ? FF : "instantiate",
              IF = () => {
                (0, SK.showUnsupported)((0, fc.p)(cF), cu.g[cF], (0, Tc.j)())
              },
              KF = "compile" === TF || "instantiate" === TF ? TF : FF;
            if ("compile" === KF || "instantiate" === KF) {
              const FF = LF || (0, HI.d)((0, Tc.n)());
              if (to && (FF && Or() ? !PF && "spent" !== (0, YK.m)(Date.now(), !0) : (0, Uc.p)())) {
                const cF = (0, Tc.j)();
                return (0, SK.reportLoadReload)((0, fc.p)(KF), cu.g[KF], cF), Hr(`the wasm client ${FF?"ran out of memory to":"did not"} ${KF} here (${cF})`), null
              }(0, SK.showUnsupported)(FF ? "memory" : (0, fc.p)(KF), cu.g[KF], (0, Tc.j)())
            } else if ("fetch" === cF) {
              const FF = [fF.url().href, Hc.f.url().href];
              await jG({
                site: qu,
                error: (0, Tc.j)(),
                urls: FF
              }, (() => {
                IF()
              }))
            } else IF()
          }
          return null
        }(0, Xc.M)(fF.url()) && (0, SK.reportUnstreamedCoreLoad)();
        const XF = (0, Tc.B)();
        let yF, lF = dF;
        CF("core");
        try {
          lF = {
            ...dF,
            wasm: XF.rk()
          };
          const {
            rJ: FF
          } = fF.bindings, cF = FF.AuF();
          if (cF !== XI.A) return qF("core_other"), DG({
            site: vI.d,
            error: `core ABI ${cF}, page ABI ${XI.A}`,
            header: null
          }, lF), null;
          const [IF, KF] = (0, XI.le)();
          yF = new FF(IF, KF)
        } catch (sF) {
          return qF(`core_${xF(sF)}`), DG({
            site: vI.d,
            error: sF,
            header: null
          }, lF), null
        }
        qF("ok"), Ai = lF, ui = fF.bindings;
        const HF = new vI.i(yF, Tc.s, {
          onCrash: FF => {
            var cF;
            null === (cF = Wb) || void 0 === cF || cF.crashed(FF),
              function(FF, cF, IF, KF) {
                if ("webgpu" !== cF || (0, LA.e)()) return !1;
                const sF = function(FF) {
                  if (FF.site === vI.g && (0, gI.r)(FF.error)) return "frames_refused";
                  return FF.site === Cu && (0, gI.s)(FF.error) ? "start_failed" : null
                }(FF);
                if (null === sF) return !1;
                if (null !== (0, gI._)(sF, KF, (0, WI.e)(FF.error))) return (0, SK.countRenderLost)(sF, FF.error, lb), !1;
                return sI.P.reloaded(null, !1), (0, SK.reportRenderReload)("webgpu", "start_failed" === sF ? 0 : 1, IF, {
                  cause: sF,
                  error: FF.error,
                  context: lb,
                  session: PG(null)
                }), uG(), !0
              }(FF, zF, lF, BF) || DG(FF, lF)
          },
          onNetEvent: KG,
          onReconnectGrace: xr,
          onJoinPreloadEnded: Cr,
          onCoreErrors: (FF, cF) => {
            var IF, KF;
            FF.some((FF => {
              let {
                code: cF
              } = FF;
              return cF === XI.L.RenderDeviceLost
            })) && ((0, LA.u)(), (0, AI.f)(), zo.deviceLost(), "webgpu" === zF && ((0, WI.f)(Hb), sI.P.lost())), null === (IF = Wb) || void 0 === IF || IF.coreErrors(FF);
            const sF = () => {
              (0, SK.reportCoreErrors)(FF, cF, lF, ((FF, cF) => {
                var IF;
                return FF === XI.L.EnvUnknownSky ? (0, SK.unknownSkyWords)(nc.b.get("skyBox")) : FF === XI.L.RenderDeviceLost ? (0, SK.deviceLossWords)(cF, lb.boundAtMs) : null === (IF = Hb) || void 0 === IF ? void 0 : IF.uuF(FF, cF)
              }))
            };
            FF.some((FF => {
              let {
                code: cF
              } = FF;
              return cF === XI.L.EnvUnknownSky
            })) ? queueMicrotask(sF) : sF(), null === (KF = yi) || void 0 === KF || KF.coreErrors(FF)
          },
          onRenderReload: (FF, cF, IF) => {
            ! function(FF, cF, IF, KF, sF, AF) {
              var uF;
              if ((0, LA.e)()) return;
              const iF = cF === XI.Ic.WEBGPU,
                bF = KF === XI.Ic.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                oF = KF === XI.Ic.RESTORE_LOST,
                rF = iF && (0, sI.o)(lb.adapter, IF, "lost" === bF, oF),
                kF = (0, WI.m)(Hb);
              null === (uF = Wb) || void 0 === uF || uF.reload(iF, IF, bF, null === kF || void 0 === kF ? void 0 : kF.message);
              const QF = iF ? (0, gI._)(bF, sF, kF) : null;
              if (null !== QF) {
                (0, SK.countRenderLost)(bF, kF, lb);
                const cF = void 0 === kF ? "" : ` (${kF.message})`;
                return void FF.crash(SK.RENDER_RELOAD_SITE, new Error(`${(0,SK.renderReloadMessage)("webgpu",bF,IF)} and ${QF}${cF}`))
              }
              const YF = iF ? "webgpu" : "webgl1" === AF ? "webgl1" : "webgl";
              "lost" === bF && (0, LA.u)();
              if (!iF) {
                if (So.gaveUp(), !(0, Uc.p)()) {
                  (0, SK.countRenderLost)(bF, kF, lb);
                  const cF = void 0 === kF ? "" : ` (${kF.message})`;
                  return void FF.crash(SK.RENDER_RELOAD_SITE, new SK.GraphicsLostError(`${(0,SK.renderReloadMessage)(YF,bF,IF)} and ${Uc.g}${cF}`))
                }
                console.warn(`${Du} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, SK.reportRenderReload)(YF, IF, Ai, {
                from: "game",
                cause: bF,
                restoreLost: oF,
                adapterRemembered: rF,
                error: kF,
                context: lb,
                session: PG(FF.sunShadowsHeld())
              }), (0, LA.n)();
              const zF = (0, GF.c)();
              let BF = !1;
              const JF = () => {
                BF || (BF = !0, iF && "lost" !== bF ? uG() : Vo.reload(uG, iF))
              };
              let SF = null;
              const VF = (0, GF.p)((() => {
                null !== SF && clearTimeout(SF), zF ? setTimeout(JF, AG) : JF()
              }));
              !BF && zF && (SF = setTimeout((() => {
                VF(), JF()
              }), sG))
            }(HF, FF, cF, IF, BF, zF)
          },
          onEnvEvent: FF => {
            var cF;
            FF.kind === XI.ab.SkyImages ? null === (cF = qi) || void 0 === cF || cF.onEvent(FF.payload) : FF.kind === XI.ab.EnvLighting && (Pi = 1 === FF.payload[0])
          },
          onImages: FF => {
            var cF;
            null === (cF = Ti) || void 0 === cF || cF.onEvent(FF)
          },
          onModelRequest: FF => {
            var cF;
            null === (cF = Ci) || void 0 === cF || cF.request(FF)
          },
          onModelTaken: (FF, cF) => {
            var IF;
            null === (IF = Ci) || void 0 === IF || IF.taken(FF, cF)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(FF, cF) {
                const IF = Ki;
                if (null === IF || FF.isStopped) return;
                IF.restore((FF => {
                  (0, SK.reportTerrainTextureFailure)(FF, cF)
                })).then((cF => {
                  !1 !== cF || FF.isStopped ? !0 === cF && console.info(`${Du} terrain textures handed over again after the renderer lost them`) : console.warn(`${Du} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(HF, lF)
            }))
          },
          onKeepAlive: FF => {
            const cF = null === bb ? void 0 : ob.get(bb);
            void 0 !== cF && ws(cF, FF)
          },
          onSends: () => {
            ! function(FF) {
              const cF = performance.now();
              if (FF.forEachNetOut(pG), SG(FF), (0, vI.R)(FF, {
                  worldgen: zi,
                  mesh: Vi
                }), null !== Eb) try {
                Eb.sendsWent(FF, cF, performance.now())
              } catch (sF) {
                IG(sF)
              }
            }(HF)
          }
        }, "webgpu" === zF);
        if (Fi = HF, null === (uF = pI.b.wasmNetReady) || void 0 === uF || uF.call(pI.b, (() => HF.isStopped ? 0 : HF.netKeptFrames)), null !== FF) {
          HF.setAntiCheatProbes(Su(Tc.s, FF.checks)), FF.watchHeld(tu.CoreFrame, (() => HF.frame)), FF.watchHeld(tu.GlueFrame, (() => yF.frame));
          const cF = function(FF, cF) {
            const IF = new Vu(cF);
            let KF = !1;
            IF.mG(FF.mG());
            const sF = (0, Zs.db)((() => {
              IF.mG(FF.mG())
            }), Ru);
            let AF = 6 * (0, Zs.U)() | 0;
            const uF = () => {
              ++AF < 6 || (AF = 0, FF.checks.stackCheck() && (KF = !0))
            };
            (0, Gu.h)(uF);
            const iF = () => {
              const cF = FF.checkPadCall();
              0 !== cF && IF.setFlags(cF)
            };
            return (0, ru.j)(iF), {
              onSend: uF,
              beforeFrame: () => {
                KF && IF.originStackHit() && (KF = !1)
              },
              onEvent: cF => {
                const KF = FF.checkEvent(cF);
                IF.value(XI.i.ProbeUsedProp, FF.usedProp()), 0 !== KF && IF.setFlags(KF)
              },
              stop: () => {
                (0, Zs.fb)(sF), (0, Gu.e)(uF), (0, ru.f)(iF)
              }
            }
          }(FF, ((FF, cF, IF) => {
            let KF = !1;
            return lG(HF, (() => {
              KF = HF.rings.input.writeRecord(XI.vb.AntiCheat, FF, cF, IF, 0)
            })), KF
          }));
          HF.isStopped ? cF.stop() : Di = cF
        }
        Zu = (FF, cF, IF) => HF.rings.cmd.writeCmd(FF, cF, IF), ju = FF => HF.rings.cmd.growForCmd(FF), cb = !1, hr(), (0, nF.D)(HF, {
          core: yF,
          memory: Tc.s,
          staleOr: (FF, cF, IF, KF) => jG({
            site: FF,
            error: cF
          }, IF, KF),
          reportReplayFault: (FF, cF) => {
            (0, SK.reportReplayFault)(FF, cF, Ai)
          },
          reportCameraFault: FF => {
            (0, SK.reportCameraDirectorFault)(FF, Ai)
          },
          audio: si,
          options: nc.b,
          onNetEvent: KG,
          sessionInfo: FF => {
            var cF;
            return (null === (cF = Yb) || void 0 === cF ? void 0 : cF.conn) === FF ? Yb.info : null
          },
          onEventOverflow: cr,
          replayShaderPack: FF => {
            var cF;
            null === (cF = yi) || void 0 === cF || cF.replay(FF)
          },
          hasPackModel: FF => {
            var cF, IF;
            return null !== (null !== (cF = null === (IF = mr()) || void 0 === IF ? void 0 : IF.modelUrl(FF)) && void 0 !== cF ? cF : null)
          },
          connectionSuspended: () => {
            var FF, cF;
            return null !== (FF = null === (cF = Jb) || void 0 === cF ? void 0 : cF.resume.isResuming()) && void 0 !== FF && FF
          },
          beforeWrite: () => (!gi && HF.rings.net.cursor > 0 && oG(HF, !1, "all"), !HF.isStopped),
          beforeOp: () => (!gi && HF.netWrittenSinceFrame > 0 && oG(HF, !1, "budget"), !HF.isStopped)
        }), (0, mF.H)({
          lockPointer: () => {
            if (!os(VF)) return !1;
            try {
              Promise.resolve(VF.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, pc.e)()
          },
          leaveGame: () => {
            Fr()
          },
          canvas: () => VF
        }), Li = (0, mF.x)((() => {
          var FF;
          const cF = (0, nF.k)();
          null === (FF = (0, nF.z)()) || void 0 === FF || FF.followCursorAim(!0 === (null === cF || void 0 === cF ? void 0 : cF.isSessionLive) ? cF : null)
        })), Ab && HF.setUiPrefs(Ab);
        ub && HF.setEnvPrefs(ub);
        ib && HF.setLookPrefs(ib);
        const OF = dA ? XA(dA.preventMovement) : null;
        OF && Gr(OF);
        const UF = (0, YK.i)(),
          hF = (0, YK.g)(HF, UF);
        Mi = UF.basis, (0, qK.i)((0, fK.e)(null === hF ? null : (0, QK.q)(hF), (0, fK.k)())), fi = hF;
        const ZF = (0, yc.d)();
        let jF = 1 / 0,
          NF = !0,
          wF = UF.shedFootprintBytes;
        const EF = new AA.e(ZF, (() => yF.CJ()), (FF => {
          HF.crash(vI.p, FF)
        }));
        ti = EF, Ri = EF, (0, eK.l)(XG), null !== hF && EF.setCeiling(Math.min((0, AA.n)(hF), jF, (0, YK.k)()));
        if (NF) {
          EF.setShed((FF => {
            const cF = HF.shedMemory("joinReserve" !== FF && "gcPressure" !== FF);
            return null !== cF && (null === fi || cF < fi) && (fi = cF, (0, qK.i)((0, fK.e)((0, QK.q)(cF), (0, fK.k)()))), cF
          }), ((FF, cF, IF) => {
            1 === cF ? (0, SK.reportMemoryShed)(FF, IF, Ai) : console.warn(`${Du} wasm memory: shed again (${FF}): shed ${cF}`, IF.wasmMemoryShed)
          }), (() => HF.addDistanceInUse()));
          const FF = (0, gI.P)(XF);
          EF.setFootprint(new jA.d(wF, {
            storedChunks: () => yF.iuF(),
            gpuBytes: () => {
              var cF;
              return null !== (cF = null === FF || void 0 === FF ? void 0 : FF.buF()) && void 0 !== cF ? cF : 0
            },
            jsHeapBytes: jA.l,
            jsHeapFloorBytes: (0, jA.j)((0, CK.e)())
          })), (0, xK.m)("wasm", EF, (() => {
            si.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          ti === EF && (EF.refreshStats(), yG(EF))
        })), document.addEventListener("visibilitychange", YG), window.addEventListener("pagehide", zG), window.addEventListener("pagehide", iG), window.addEventListener("pagehide", bG), !1;
        const [gF, WF] = (0, RK.i)();
        co = (0, fK.l)((FF => {
          const cF = (0, fK.s)(FF, (0, fK.k)());
          return HF.setChunkAddDistance(cF.horizontal, cF.vertical)
        }), {
          horizontal: gF,
          vertical: WF
        }), HF.setAmbientOcclusion(!0 !== GI.g.getItem("disableAmbientOcclusion")), HF.setPoseLod(!0 !== GI.g.getItem(Pc.Y)), HF.setDebugLog(XI.R.Look, !0), HF.setDebugLog(XI.R.CameraSet, !0), (0, wA.startLookDebug)("wasm", {
          look: () => HF.takeDebugLog(XI.R.Look),
          cameraSets: () => HF.takeDebugLog(XI.R.CameraSet)
        }), (0, NK.o)("remesh") && (HF.setDebugLog(XI.R.Remesh, !0), vF = () => HF.takeDebugLog(XI.R.Remesh), Fu = new vA((0, EA.p)(), vF));
        var vF;
        const Fc = function(FF, cF, IF, KF) {
          const sF = new Cs,
            AF = FF => GI.g.getItem(FF);
          sF.sync(AF, cF), (0, iI.W)();
          const uF = (0, bF.o)("customBindingsChanged", (() => {
            sF.sync(AF, cF)
          }));
          (0, yK.t)(cF);
          const iF = new Set,
            oF = (0, mF.x)((() => {
              var FF;
              iF.size > 0 && Ps() && !0 === (null === (FF = (0, nF.k)()) || void 0 === FF ? void 0 : FF.localPlayerAlive()) && bF.k.YG("usedKeyboard")
            })),
            rF = Vs.d.heldSizer((() => (0, fI.o)(FF))),
            GF = Bs(FF, cF, {
              prevents: FF => sF.prevents(FF) && !(0, lK.v)(),
              keyPressed: FF => {
                sF.moves(FF) && (iF.add(FF), Ps() ? bF.k.YG("usedKeyboard") : XK.l && (0, kc.h)(kc.c.get("gameState")) && !(0, lK.o)() && bF.k.YG(YF.E))
              },
              keyReleased: FF => {
                iF.delete(FF)
              },
              keysReleased: () => {
                iF.clear()
              },
              resized: () => {
                as.g.measure(FF.getBoundingClientRect()), (0, ts.o)()
              },
              sizeCanvas: rF,
              watchRenderScale: cF => {
                const IF = (0, fI.s)(FF, cF),
                  KF = Vs.d.onRelease(cF),
                  sF = Ss.b.onRelease(cF);
                return () => {
                  IF(), KF(), sF()
                }
              },
              coverHeld: () => Ss.b.isHeld(),
              touchStarting: () => {
                as.g.measure(FF.getBoundingClientRect())
              },
              viewShown: IF,
              touchUiShown: () => kc.c.get("isTouchScreen"),
              ctrlCombosAreGames: Ps,
              inspect: (FF, cF, IF) => {
                sF.checks(cF, IF) && KF(FF)
              },
              canLock: () => os(FF)
            }),
            kF = (0, AK.d)(cF);
          return () => {
            uF(), oF(), (0, yK.t)(null), kF(), GF()
          }
        }(VF, ((FF, cF, IF, KF, sF) => {
          lG(HF, (() => {
            HF.rings.input.writeRecord(FF, cF, IF, KF, sF)
          })), !Wi && (0, ls.f)(FF, sF) && (0, ls.d)((() => {
            Fi !== HF || Mo || HF.isStopped || !tG() || oG(HF, !1, "budget", !1)
          }))
        }), (() => Ro), (FF => {
          var cF;
          null === (cF = Di) || void 0 === cF || cF.onEvent(FF)
        }));
        if (HF.isStopped) return Fc(), null;
        Yi = Fc;
        const cc = () => !HF.isStopped && !fo;
        if (HF.isStopped) return null;
        (0, Tc.U)((() => {
          "call" === (0, Tc.p)() && HF.crash(vI.y, (0, Tc.n)())
        }));
        const Ic = (0, vI.T)(HF.rings.worker, (() => {
          oG(HF, !1, document.hidden ? "all" : "budget")
        }));
        zi = function(FF, cF, IF) {
          return HG().then((FF => {
            let {
              prefetchWorldgenWorker: cF
            } = FF;
            cF()
          }), (() => {})), new uu({
            module: (0, Tc.w)(),
            decodeSettings: FF => {
              const cF = (0, nF.z)();
              if (null === cF) throw new Error("no game code to decode the world-gen seed with");
              return cF.decodeMapSettings(FF)
            },
            loadWorker: OG,
            onMapWithoutWorldgen: () => {
              UG((FF => {
                let {
                  stopWorldgenWorkerPrefetch: cF
                } = FF;
                cF()
              }))
            },
            onLoadFailed: FF => {
              (0, SK.reportWorldgenLoadFailure)(FF, Ai)
            },
            onWorkerLost: (FF, cF) => {
              !async function(FF, cF, IF) {
                const KF = FF === Ku || FF.startsWith(su);
                if (!KF || cF) return void IF.MG(KF);
                const sF = () => {
                  IF.MG(!0)
                };
                let AF;
                try {
                  AF = await IF.scriptUrl()
                } catch {
                  return void sF()
                }
                await IF.staleOr({
                  site: vI.J,
                  error: new Error(`a world-gen worker's load failed (${FF}): ${AF}`),
                  urls: [AF]
                }, sF)
              }(FF, cF, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: FF
                  } = await HG();
                  return FF()
                },
                staleOr: (FF, cF) => jG(FF, cF, {
                  stillWanted: IF
                }),
                MG: cF => {
                  (0, SK.reportWorldgenWorkerLost)(FF, cF, Ai, {
                    build: (0, hs.f)(),
                    ageMs: (0, MK.x)()
                  })
                }
              })
            },
            onStartTimeout: FF => {
              (0, SK.reportWorkerStartTimeout)(vI.J, FF, Ai)
            },
            onGaveUp: FF => {
              (0, SK.reportWorldgenGaveUp)(FF, Ai)
            },
            onMemoryStats: FF => {
              var cF;
              null === (cF = ti) || void 0 === cF || cF.noteWorldgen(FF)
            },
            onMemoryGone: () => {
              var FF;
              null === (FF = ti) || void 0 === FF || FF.worldgenGone()
            },
            write: (IF, KF, sF, AF, uF) => {
              lG(FF, (() => {
                FF.rings.worker.writeWorkerRecord(IF, KF, sF, 0, AF, uF) || FF.crash(vI.J, `a world-gen record of kind ${KF} did not fit the worker-in ring`)
              })), cF()
            }
          })
        }(HF, Ic, cc), Vi = function(FF, cF) {
          return new KA({
            module: (0, Tc.w)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: FF
              }, cF] = await Promise.all([IF.e(54).then((() => IF(57477))), Promise.resolve().then((() => IF(120))).then((FF => {
                let {
                  isMobile: cF
                } = FF;
                return cF()
              }), (() => !1))]);
              return {
                create: FF,
                count: (0, vc.g)(cF),
                maxKeptLightStates: cF || (0, Wc.k)() ? 1 : void 0
              }
            },
            write: (IF, KF, sF, AF, uF, iF) => {
              (0, ts.l)(), lG(FF, (() => {
                FF.rings.worker.writeWorkerRecord(IF, KF, sF, AF, uF, iF) || FF.crash(vI.s, `a meshing record of kind ${KF} did not fit the worker-in ring`)
              })), cF()
            },
            onWorkerLost: FF => {
              (0, SK.reportWorkerLost)(vI.s, FF, Ai)
            },
            onLightFault: (FF, cF) => {
              (0, SK.reportLightFault)(FF, cF, Ai)
            },
            onStartTimeout: FF => {
              (0, SK.reportWorkerStartTimeout)(vI.s, FF, Ai)
            },
            onMemoryStats: (FF, cF) => {
              var IF;
              null === (IF = ti) || void 0 === IF || IF.noteMeshWorker(FF, cF)
            },
            onMemoryGone: FF => {
              var cF;
              null === (cF = ti) || void 0 === cF || cF.meshWorkerGone(FF)
            },
            fail: (cF, IF) => {
              const KF = () => {
                FF.crash(vI.s, void 0 === IF ? cF : new Error(cF, {
                  cause: IF
                }))
              };
              void 0 !== IF ? jG({
                site: vI.s,
                error: IF
              }, KF) : KF()
            }
          })
        }(HF, Ic), Kr();
        const Kc = (0, VA.p)(wc.clientSideServerUrls.staticUrl, {
            onTableFailed: FF => {
              jG({
                site: SK.MODEL_FEED_SITE,
                error: FF
              }, (() => {}), {
                stillWanted: cc
              })
            },
            packUrl: FF => {
              var cF, IF;
              return null !== (cF = null === (IF = mr()) || void 0 === IF ? void 0 : IF.modelUrl(FF)) && void 0 !== cF ? cF : null
            }
          }),
          sc = function(FF, cF, IF) {
            const KF = IF => {
              var KF, sF;
              return null !== (KF = null === (sF = cF()) || void 0 === sF ? void 0 : sF.drawnUrl(IF)) && void 0 !== KF ? KF : FF.url(IF)
            };
            return (0, JA.j)((0, iA.n)(KF), IF)
          }(Kc, (() => Ci), mr),
          Ac = new iA.f(sc, (FF => {
            console.warn(`${Du} image ${FF.key.kind}:${FF.key.index}:${FF.key.word} failed`, FF.error)
          }));
        Ti = Ac, di = new YA(HF, sc, ((FF, cF) => {
          void 0 === cF ? console.warn(`${Du} ${FF}`) : Zr(FF, cF)
        }));
        const uc = new BA.i(Kc, function(FF, cF) {
          let KF = !1,
            sF = null,
            AF = null;
          const uF = {
              onUnavailable: (IF, KF) => {
                AF ??= jG({
                  site: SK.MODEL_POOL_SITE,
                  error: IF,
                  urls: KF
                }, (() => {
                  (0, SK.reportModelPoolFailure)(IF, FF)
                }), {
                  stillWanted: cF
                })
              },
              onWorkerLost: cF => {
                (0, SK.reportWorkerLost)(SK.MODEL_POOL_SITE, cF, FF)
              },
              onModuleRetry: (cF, IF) => {
                (0, SK.reportModelsModuleRetry)(cF, IF, FF)
              }
            },
            iF = IF.e(56).then((() => IF(57481))).then((FF => {
              let {
                pageModelPool: cF
              } = FF;
              if (KF) return null;
              const IF = cF(uF);
              return sF = IF.unlisten, xi = IF.pool, Kr(), IF.pool
            }), (FF => (KF || uF.onUnavailable(FF, void 0), null)));
          return ai = () => {
            var FF;
            KF = !0, null === (FF = sF) || void 0 === FF || FF(), xi = null
          }, (FF, cF) => iF.then((IF => {
            var KF;
            return null !== (KF = null === IF || void 0 === IF ? void 0 : IF.build(FF, cF)) && void 0 !== KF ? KF : (0, tA.m)(FF, "the model workers did not load")
          })).then((FF => null !== AF && (0, tA.e)(FF) ? AF.then((() => FF)) : FF))
        }(lF, cc), (FF => {
          FF.startup ? (eG(), jG({
            site: SK.MODEL_FEED_SITE,
            error: FF.error,
            urls: "" === FF.url ? void 0 : [FF.url]
          }, (() => {
            (0, SK.reportModelFailure)(FF, lF)
          }))) : (0, SK.reportModelFailure)(FF, lF)
        }), {
          onWritten: (FF, cF) => {
            Ac.glbWritten(FF, cF)
          },
          onTaken: (FF, cF) => {
            Ac.glbTaken(FF, cF)
          },
          onPackFileFailed: (FF, cF) => {
            console.warn(`${Du} the texture pack's model file ${FF} failed: the shipped one loads`, cF)
          }
        });
        Ci = uc;
        const ic = new GA.h(HF);
        Ki = ic, ic.swap((FF => {
          const cF = () => {
            (0, SK.reportTerrainTextureFailure)(FF, lF)
          };
          if (Io) return void cF();
          const IF = () => !Io,
            KF = null === FF.url ? void 0 : [FF.url];
          jG({
            site: vI.F,
            error: FF.error,
            urls: KF
          }, cF, {
            stillWanted: IF
          })
        })).then((FF => {
          null !== FF && (FF || HF.isStopped || console.warn(`${Du} the core refused the terrain textures: terrain draws untextured`), Ui(HF))
        }));
        const bc = new TI(HF, ((FF, cF) => {
          console.warn(`${Du} ${FF}`, ...void 0 === cF ? [] : [cF])
        }));
        bc.feed(), null !== zF && function(FF, cF, KF, sF, AF, uF) {
          let iF = null,
            oF = null,
            rF = !1;
          const GF = {
            textures: null,
            stop: () => {
              var FF, cF;
              rF = !0, null === (FF = oF) || void 0 === FF || FF(), null === (cF = iF) || void 0 === cF || cF(), SA.d.setSettled(null), null !== ui && To.clear(ui)
            }
          };
          Ii = GF, oF = jr().follow((oF => {
            null !== oF && Promise.all([IF.e(256), IF.e(59)]).then((() => IF(57444))).then((IF => {
              let {
                PackTextures: kF
              } = IF;
              if (rF || FF.isStopped) return;
              const QF = new kF({
                feed: oF,
                terrain: cF,
                backend: KF,
                stopped: () => FF.isStopped,
                landed: () => {
                  Ui(FF)
                },
                packSwapped: () => {
                  (0, JA.g)(sF), uF.feed((() => async function(FF) {
                    const cF = null === FF ? null : await FF.averageColours;
                    return null === cF ? dI() : PI(cF)
                  }(QF.assets))), (0, zA.j)(QF.files()), AF.refresh().then((FF => {
                    null !== FF && console.info(`${Du} texture pack models: ${FF.resent} of ${FF.delivered} files written again, ${FF.refetched} refetched`)
                  }))
                },
                settled: (FF, cF, IF) => {
                  var KF;
                  (SA.d.setSettled({
                    state: FF,
                    files: cF
                  }), function(FF, cF, IF) {
                    const KF = null === FF.gameSource && (0, VK.g)(FF.pack);
                    if (null === cF) return;
                    const sF = (0, JK.i)(cF.error),
                      AF = KF ? "settings" : cF.source;
                    bF.k.YG(JK.e, {
                      failure: sF,
                      source: AF,
                      pack: tK(FF)
                    }), (0, SK.reportTexturePackKeptOut)(AF, sF, cF.error, IF)
                  }(FF, IF, Ai), null === IF) && function(FF) {
                    const cF = ui;
                    null !== cF && To.apply(cF, FF).then((cF => {
                      cF && FF && console.info(`${Du} the texture pack's animations are in (${Object.keys(FF).length} files)`)
                    }))
                  }(null === (KF = FF.pack) || void 0 === KF ? void 0 : KF.animations)
                },
                settling: () => {
                  SA.d.setSettled(null)
                },
                warn: Zr,
                maxTextureSize: () => Promise.resolve((0, gI.eb)(document.createElement("canvas")))
              });
              GF.textures = QF, iF = QF.start()
            }), (FF => {
              console.warn(`${Du} the texture pack's terrain didn't load: the built atlas stays`, FF)
            }))
          }))
        }(HF, ic, zF, Ac, uc, bc);
        const oc = () => {
            HF.setTextureLayers("")
          },
          Qc = FF => {
            (Nc ??= IF.e(73).then((() => IF(57488))).then((FF => {
              let {
                TEXTURE_NAMES: cF
              } = FF;
              return cF
            }), (FF => {
              throw Nc = null, FF
            })), Nc).then((FF => {
              HF.setTextureLayers(FF) || HF.isStopped || (console.warn(`${Du} the core refused the texture names: textured Boxes draw textureNotFound`), oc())
            }), (cF => {
              if (HF.isStopped) return;
              const [IF, ...KF] = FF;
              void 0 === IF ? jG({
                site: SK.TEXTURE_NAMES_SITE,
                error: cF
              }, (() => {
                console.warn(`${Du} the texture names didn't load, so textured Boxes draw textureNotFound`, cF), oc()
              }), {
                stillWanted: cc
              }) : setTimeout((() => {
                Qc(KF)
              }), IF)
            }))
          };
        if (Qc(mu), null !== zF && !await async function(FF, cF, IF, KF, AF, uF) {
            var iF;
            const bF = (0, gI.P)(IF);
            if (null === bF) return FF.crash(Cu, new Error(`this ${KF} build has no openRenderer`)), !1;
            let oF;
            Hb = bF;
            try {
              var rF, GF, kF, QF;
              const sF = null !== (rF = null === (GF = Wu) || void 0 === GF ? void 0 : GF.pagePreviews()) && void 0 !== rF ? rF : null,
                iF = null !== (kF = null === (QF = Wu) || void 0 === QF ? void 0 : QF.previewModule(IF)) && void 0 !== kF ? kF : null;
              if (null === sF || null === iF) {
                null === sF || void 0 === sF || sF.endSession(!1), oF = (0, fI.c)().sampleCount, await (0, gI.h)(cF, bF, uF, Ur, oF, await AF), KI.e.noteOpened();
                const FF = (0, gI.m)(IF);
                null === FF && console.warn(`${Du} this ${KF} build has no image registry: sky and model images won't show`), (0, rA.h)(FF)
              } else {
                (0, LA.e)() && await (0, Gc.m)();
                const IF = (0, LA.G)();
                if (null !== IF) {
                  const cF = (0, WI.m)(bF),
                    KF = `${IF.why}${void 0===cF?"":` (${cF.message})`}`;
                  return FF.crash(SK.RENDER_RELOAD_SITE, IF.webgpu ? new Error(KF) : new SK.GraphicsLostError(KF)), !1
                }
                oF = await sF.bindSession(iF, cF, (async FF => (0, gI.v)(bF, Cu, uF, FF, Ur, await AF)))
              }
            } catch (sF) {
              return FF.crash(Cu, sF), !1
            }(function(FF, cF) {
              const IF = FF,
                {
                  requestCapture: KF,
                  takeCapture: sF
                } = IF;
              if ("function" !== typeof KF || "function" !== typeof sF) return;
              const AF = {
                request() {
                  KF.call(IF, cF)
                },
                take() {
                  var FF;
                  return null !== (FF = sF.call(IF)) && void 0 !== FF ? FF : null
                }
              };
              window[OA] = AF
            })(cF, oF), Nb = oF, Xb = !0;
            const YF = performance.now();
            return lb.boundAtMs = null !== (iF = (0, LA.J)()) && void 0 !== iF ? iF : YF, lb.indirectHangs = (0, LA.w)(), lb.restoresSkipped = (0, LA.L)(), console.info(`${Du} ${KF} renderer bound at ${Math.round(YF)} ms`), !FF.isStopped
          }(HF, yF, XF, zF, JF, tF)) return null;
        null !== zF && null !== pF && (gb = new As(pF, tF !== VF, {
          runMid: FF => Mo || Wi ? XI.Lb.Refused : HF.renderMid(FF),
          midRefusal: FF => Mo || Wi ? Zi : HF.midRefusal(FF),
          inGame: () => Ro && VG() && cG()
        }));
        if (null !== zF) {
          var Yc, zc, Bc;
          (0, lc.D)(zF);
          const FF = function(FF, cF, IF) {
            return {
              canvas: cF,
              maxTextureSize: MA,
              yG: IF,
              resize: (FF, cF, IF) => {
                (0, yK.B)(XI.vb.Resize, 0, FF / IF, cF / IF, (0, yK.m)(IF))
              },
              restoreSize: () => {
                const cF = (0, fI.o)(FF);
                null !== cF && (0, yK.B)(XI.vb.Resize, 0, cF.cssWidth, cF.cssHeight, (0, yK.m)(cF.renderScale))
              },
              onFrameDrawn: FF => (eA.add(FF), () => {
                eA.delete(FF)
              })
            }
          }(VF, tF, (() => !HF.isStopped && VG()));
          yb = FF, IF.e(238).then((() => IF(36289))).then((cF => {
            let {
              devTools: IF
            } = cF;
            HF.isStopped || IF.setHost(function(FF) {
              return {
                tools: DA,
                async downloadScene(cF, IF) {
                  let {
                    width: KF,
                    height: sF,
                    colouring: AF
                  } = IF;
                  "screenshot" === cF && null === AF ? await (0, fA.g)(FF, KF, sF) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (cF, IF, KF) => (0, fA.e)(FF, cF, IF, KF),
                snapshotNextFrame: () => (0, fA.i)(FF)
              }
            }(FF))
          }), (FF => {
            console.warn(`${Du} the developer tools didn't load: no captures this session`, FF)
          }));
          const cF = "webgpu" === zF && null !== (Yc = null === QF || void 0 === QF || null === (zc = QF.adapter) || void 0 === zc ? void 0 : zc.vendor) && void 0 !== Yc ? Yc : null;
          wb = {
            backend: zF,
            canvas: tF,
            element: VF,
            fallbackReason: null !== (Bc = null === QF || void 0 === QF ? void 0 : QF.reason) && void 0 !== Bc ? Bc : null,
            adapterVendor: cF
          }, vr();
          try {
            (0, ts.x)(zF, tF, cF)
          } catch (sF) {
            (0, ts.z)(), console.error(`${Du} the quality steps didn't start`, sF)
          }
        }
        const {
          storagePullBreaks: Jc,
          splitPassBreaks: Sc
        } = await JF;
        Sc && console.warn(`${Du} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Vc = function(FF, cF, IF) {
          var KF;
          const sF = null !== (KF = null === FF || void 0 === FF ? void 0 : FF.reason) && void 0 !== KF ? KF : "none";
          return UA.has(sF) ? {
            messageKey: cF ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === sF && "override" === (null === FF || void 0 === FF ? void 0 : FF.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: hA.has(sF) && !IF ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(QF, (0, sI.j)(), (0, uI.h)());
        if ((0, NK.o)("webgpuloss")) {
          var tc, Rc;
          const FF = {
            backend: zF,
            reason: null !== (tc = null === QF || void 0 === QF ? void 0 : QF.reason) && void 0 !== tc ? tc : null,
            source: null !== (Rc = null === QF || void 0 === QF ? void 0 : QF.source) && void 0 !== Rc ? Rc : null,
            storagePullBreaks: Jc,
            noWebGpu: Vc.messageKey
          };
          (0, NA.e)((cF => {
            cF.noteWasmPick(FF)
          }))
        }
        const Mc = "webgpu" === zF;
        if (yi = (0, rc.e)(Mc ? HF : null, Mc && null !== (iF = null === (oF = Wu) || void 0 === oF ? void 0 : oF.pagePreviews().xY) && void 0 !== iF ? iF : null, Vc, Zr), Mo) return null;
        if (EF.reserveAtJoin((0, AA.m)(null !== hF && void 0 !== hF ? hF : QK.h)), HF.isStopped) return null;
        const ec = FF => {
          var cF, IF;
          if (Ni = performance.now(), null === (cF = gb) || void 0 === cF || cF.animationFrame(FF), wi = !1, null !== Eb) try {
            Eb.animationFrame(FF)
          } catch (sF) {
            IG(sF)
          }
          if (function(FF, cF) {
              return cF && !Mo && !Wi && tG() && VG() && FF.framePaces(performance.now())
            }(HF, Ro)) {
            var KF;
            if (oo.animationFrame(Ni, "paced", Ro), HF.writePendingInput(), (0, mF.d)(FF, rG), FG(!1, FF), null !== Eb) try {
              Eb.framePaced()
            } catch (sF) {
              IG(sF)
            }
            return null === (KF = gb) || void 0 === KF || KF.afterAnimationFrame(FF, "paced", Ni), void requestAnimationFrame(ec)
          }
          oG(HF, Ro, "budget") && (oo.animationFrame(Ni, HF.lastFrameKind, Ro), (0, bI.g)(HF.lastFrameKind) && VG() && (0, mF.d)(FF, rG), FG(Ro && Yo, FF), zo.frame(HF.lastFrameKind, Ro && VG(), FF), So.frame(HF.lastFrameKind, Ro && VG()), (0, bI.b)(HF.lastFrameKind) && sI.P.drew(), xG(HF), EF.afterFrame(), null === (IF = gb) || void 0 === IF || IF.afterAnimationFrame(FF, HF.lastFrameKind, Ni), requestAnimationFrame(ec))
        };
        requestAnimationFrame(ec), HF.warmBeforeJoin((0, ms.b)(null), vI.n.Home);
        return function(FF) {
          if (FF.has("inputLog") && (0, xs.k)((FF => {
              let {
                action: cF,
                down: IF,
                press: KF
              } = FF;
              console.info(`${qs} input ${cF} ${IF?"down":"up"} press ${KF} at ${performance.now().toFixed(1)}`)
            })), FF.has("inputDump")) {
            const FF = [];
            Ts = FF, Object.assign(window, {
              bloxdInputDump: () => FF.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), ei = function(FF) {
          let cF = null;
          const IF = () => {
              null !== cF && (clearInterval(cF), cF = null)
            },
            KF = () => {
              document.hidden ? cF ??= setInterval((() => {
                nG(FF) || IF()
              }), hu) : IF()
            };
          return document.addEventListener("visibilitychange", KF), KF(), () => {
            IF(), document.removeEventListener("visibilitychange", KF)
          }
        }(HF), HF
      }(cF).then((FF => {
        var cF;
        (KF(Ai), ri(null !== FF), null !== FF && (pF = performance.now()), bi(FF), null === FF) ? null === (cF = Wu) || void 0 === cF || cF.pagePreviews().endSession(null === (0, Tc.p)()): Oi("booted")
      }), (FF => {
        KF(Ai), ri(!1), bi(null), DG({
          site: xu,
          error: FF,
          header: null
        }, Ai)
      }))
    }

    function Po() {
      const FF = ui;
      null !== FF && Do().then((cF => {
        let {
          pageBuiltInAnimationPack: IF
        } = cF;
        IF().provide(FF)
      }), (FF => {
        console.warn(`${Du} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, FF)
      }))
    }
    const To = new class {
      constructor(FF) {
        this.deps = FF, this.latest = 0, this.nu = null
      }
      apply(FF, cF) {
        return this.load(FF, cF, 0)
      }
      async load(FF, cF, IF) {
        var KF;
        const sF = ++this.latest,
          AF = this.deps.compiler;
        if (void 0 === cF || null === cF || "object" !== typeof cF || 0 === Object.keys(cF).length || null === AF) return this.drop(FF), !1;
        if ((null === (KF = this.nu) || void 0 === KF ? void 0 : KF.module) === FF && (0, ZI.Fe)(this.nu.files, cF)) return !1;
        try {
          const [IF, KF] = await Promise.all([AF(), this.deps.builtIns()]);
          if (sF !== this.latest) return !1;
          const uF = await IF(cF, EI, {
            builtIns: KF
          });
          if (sF !== this.latest) return !1;
          const iF = this.call(FF, uF);
          if (void 0 === iF) throw new wI("the compiled animations didn't read against the built-in pack");
          return this.nu = {
              module: FF,
              files: cF
            },
            function(FF) {
              for (let cF = 0; cF + 2 < FF.length; cF += 3) {
                ("error" === FF[cF] ? console.error : console.warn)(`Animation for the texture pack: ${FF[cF+1]}: ${FF[cF+2]}`)
              }
            }(iF), !0
        } catch (iF) {
          var uF;
          if (sF !== this.latest) return !1;
          this.drop(FF), 0 === IF && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", iF);
          const KF = (null !== (uF = this.deps.retryAfterMs) && void 0 !== uF ? uF : NI)[IF];
          return void 0 === KF || iF instanceof wI || (0, jI.j)(FF) || setTimeout((() => {
            sF === this.latest && this.load(FF, cF, IF + 1)
          }), KF), !1
        }
      }
      call(FF, cF) {
        try {
          return FF.suF(cF)
        } catch (IF) {
          throw (0, jI.m)(FF, IF), IF
        }
      }
      clear(FF) {
        this.latest++, this.drop(FF)
      }
      drop(FF) {
        const cF = this.nu;
        if (this.nu = null, (null === cF || void 0 === cF ? void 0 : cF.module) === FF && !(0, jI.j)(FF)) try {
          this.call(FF, null)
        } catch {}
      }
    }({
      compiler: UI.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: FF
        } = await Do();
        return FF().whenSet()
      },
      warn: Zr
    });
    async function Xo(FF, cF) {
      let KF = !1;
      await yo({
        matchmake: async () => {
          const {
            guestJoinTarget: sF,
            guestJoinWithPack: AF
          } = await IF.e(134).then((() => IF(57420)));
          return KF ? sF(FF, cF, wr()) : (KF = !0, AF(FF, cF, (cF => Er(FF, cF)), wr))
        },
        onFailure: FF => {
          (0, SK.showJoinFailure)(FF, Ai)
        },
        rejoin: ur,
        invalidateTrafficCode: ir
      })
    }
    async function yo(FF) {
      let {
        matchmake: cF,
        onFailure: IF,
        rejoin: sF,
        invalidateTrafficCode: AF,
        pageReady: uF,
        signal: iF
      } = FF;
      const bF = () => !0 === (null === iF || void 0 === iF ? void 0 : iF.aborted);
      let oF;
      const rF = SA.d.rejoinHold();
      Gb = null, (0, LK.e)();
      const GF = (0, MK._)("wasm", dG);
      let kF = !1,
        QF = performance.now();
      try {
        if (!await Gi) return {
          kind: "stopped"
        };
        if (bF()) return {
          kind: "NF"
        };
        Lo().catch((() => {}));
        let FF = await cF();
        var zF, BF;
        if (QF = performance.now(), !bF()) TG(null !== (zF = null === (BF = FF.target.session) || void 0 === BF ? void 0 : BF.gameNameWithVariation) && void 0 !== zF ? zF : null);
        const IF = () => performance.now() - FF.matchedAt <= FF.freshMs,
          KF = Oo(FF.target).catch((() => {}));
        IF() && !bF() && (oF = new FA(FF.target, {
          signal: iF
        }));
        const AF = performance.now();
        let rF = () => {};
        bF() || (rF = function(FF, cF) {
          PF(), FF || DF || null !== eF && "ok" !== eF || (DF = !0, (0, YF.D)("wasm_boot_wait", performance.now(), `${MF}:${cF()}:${(0,JF.i)()}`)), LF++;
          let IF = !1;
          return () => {
            IF || (IF = !0, LF--)
          }
        }(ii, dc.l), null === iF || void 0 === iF || iF.addEventListener("abort", rF, {
          once: !0
        }));
        const GF = await oi;
        if (rF(), null === iF || void 0 === iF || iF.removeEventListener("abort", rF), null === GF) return {
          kind: "stopped"
        };
        var CF;
        if (function(FF) {
            var cF, IF;
            if (SF.c.markGameEngineConstructed(), fF) return;
            fF = !0;
            const KF = Math.max(FF, null !== (cF = tF) && void 0 !== cF ? cF : FF);
            (0, VF.i)("ready", Math.max(0, (null !== (IF = RF) && void 0 !== IF ? IF : KF) - KF) / 1e3)
          }(AF), bF() || (null !== RF && null !== pF ? (0, YF.D)("wasm_core_ready", pF) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), FF.target.session && Si(FF.target.session.gameNameWithVariation)), await KF, !IF() && !bF()) null === (CF = oF) || void 0 === CF || CF.rematched(), FF = await cF(), QF = performance.now();
        if (bF()) return {
          kind: "NF"
        };
        const xF = await async function(FF) {
          var cF, IF, KF;
          let {
            signal: sF,
            rejoin: AF = null,
            early: uF,
            pageReady: iF
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== sF && void 0 !== sF && sF.aborted) throw new DOMException("the join was left", "AbortError");
          const bF = (oF = eb, rF = performance.now(), null !== oF && rF - oF < Os);
          var oF, rF;
          eb = null;
          const GF = new AbortController,
            kF = null !== (cF = null === (IF = FF.session) || void 0 === IF ? void 0 : IF.gameNameWithVariation) && void 0 !== cF ? cF : null;
          TG(kF), no({
            controller: GF,
            game: kF
          }), Db = null, null === (KF = xb) || void 0 === KF || KF.abort(), xb = null, qb = !1, Pb = null, Tb.clear();
          const QF = () => {
            (0, Ec.n)(GF, (0, Ec.g)(sF))
          };
          null === sF || void 0 === sF || sF.addEventListener("abort", QF, {
            once: !0
          });
          try {
            var zF, BF, JF, SF, VF, tF;
            const cF = await oi;
            if (null === cF || cF.isStopped || Mo) throw new Error("no core is running to join a game with");
            if (cF.warmBeforeJoin((0, ms.b)(null !== (zF = null === (BF = FF.session) || void 0 === BF ? void 0 : BF.gameNameWithVariation) && void 0 !== zF ? zF : null), vI.n.Play), FF.session && null !== yi) {
              const cF = await ho(yi.join(FF.session.gameNameWithVariation), GF.signal);
              if ((0, NK.o)("webgpuloss")) {
                const IF = FF.session.gameNameWithVariation,
                  KF = yi.couldntRunInJoinedGame();
                (0, NA.e)((FF => FF.noteWasmJoin(IF, cF, KF)))
              }
              if (null !== cF) throw new rc.b(cF)
            } else null !== yi && await ho(yi.joinWithoutGame(), GF.signal);
            const [, , , {
              joinRoom: IF
            }] = await ho(Promise.all([(0, nF.o)(cF), Oo(FF), null === iF || void 0 === iF ? void 0 : iF(), Lo()]), GF.signal), KF = FF.session, sF = KF ? {
              ...rr,
              attachSocket: cF => {
                const IF = Jr(cF, FF.endpoint);
                var sF;
                null !== IF && (Yb = {
                  conn: IF,
                  info: KF
                }, null === (sF = zb) || void 0 === sF || sF(KF.playerDbId));
                return IF
              }
            } : rr, oF = await IF(sF, FF, {
              signal: GF.signal,
              early: uF
            }).catch((FF => {
              throw function(FF) {
                if (!(FF instanceof cc.d)) return FF;
                if ("roomError" === FF.stage && null !== Pb) return Ho(new cc.d(FF.message, FF.stage, FF.code, Pb), FF);
                const cF = "closed" === FF.stage && null !== Lb ? Tb.get(Lb.conn) : void 0;
                return void 0 === cF ? FF : Ho(new cc.d(FF.message, FF.stage, cF.code, null, FF.socketOpened), FF)
              }(FF)
            }));
            if (rb !== GF) throw oF.leave(), new DOMException("the join was left", "AbortError");
            go(oF), null === (JF = Vi) || void 0 === JF || JF.newGame();
            const rF = function(FF, cF) {
              var IF, KF;
              const {
                session: sF
              } = FF, AF = void 0 === sF ? FF.joinOptions.lobbyName : sF.lobbyName;
              return {
                endpoint: FF.endpoint,
                game: null !== (IF = null === sF || void 0 === sF ? void 0 : sF.gameNameWithVariation) && void 0 !== IF ? IF : FF.roomName,
                lobby: String(null !== AF && void 0 !== AF ? AF : null),
                sessionId: cF,
                postCookies: null !== (KF = FF.postCookies) && void 0 !== KF ? KF : null
              }
            }(FF, oF.seat.sessionId);
            ob.set(oF, rF), gs(rF);
            const kF = performance.now(),
              QF = {
                conn: oF.conn,
                rejoin: AF,
                game: null !== (SF = null === (VF = FF.session) || void 0 === VF ? void 0 : VF.gameNameWithVariation) && void 0 !== SF ? SF : "",
                joinedAt: kF,
                rejoinedAt: bF ? kF : null,
                overflow: null
              };
            Bb = QF,
              function(FF, cF) {
                er();
                const IF = {
                  endpoint: cF,
                  roomId: FF.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new rK({
                    reconnect: (FF, cF, KF) => async function(FF, cF, IF, KF) {
                      const {
                        roomId: sF,
                        roomToken: AF
                      } = Lr(FF, cF), uF = Fi;
                      if (null === uF || uF.isStopped || Mo) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: iF
                      } = await ho(Lo(), IF), bF = {
                        ...rr,
                        attachSocket: cF => Jb !== FF || 0 === FF.heldConn ? (cF.close(), null) : Jr(cF, FF.endpoint, !0)
                      };
                      return iF(bF, FF.endpoint, sF, AF, {
                        signal: IF,
                        onAttached: KF
                      })
                    }(IF, FF, cF, KF),
                    releaseSeat: FF => {
                      !async function(FF, cF) {
                        const {
                          roomId: IF,
                          roomToken: KF
                        } = Lr(FF, cF);
                        try {
                          const {
                            leaveHeldSeat: cF
                          } = await Lo();
                          await cF(FF.endpoint, IF, KF)
                        } catch (sF) {
                          console.warn(`${Du} the held seat of a game left while it reconnected couldn't be released`, sF)
                        }
                      }(IF, FF)
                    },
                    isLive: () => Jb === IF && null !== Bb && !Mo,
                    DH: FF => {
                      Mb = FF, Mr()
                    },
                    onReconnected: FF => {
                      ! function(FF) {
                        const cF = bb;
                        if (null !== cF && cF !== FF) {
                          const IF = ob.get(cF);
                          void 0 !== IF && ob.set(FF, IF), Go === cF && (Go = FF),
                            function(FF, cF) {
                              VI === FF && (VI = cF)
                            }(cF, FF), cF.detach()
                        }
                        go(FF)
                      }(FF)
                    },
                    onGaveUp: (FF, cF) => {
                      ! function(FF, cF, IF) {
                        var KF, sF;
                        console.warn(`${Du} gave up reconnecting (${IF.reason}, ${IF.attempts} attempts)`, IF.lastError), (0, SK.reportReconnectGaveUp)(IF, Ai);
                        const AF = null !== (KF = null === (sF = Bb) || void 0 === sF ? void 0 : sF.rejoin) && void 0 !== KF ? KF : null;
                        Dr(FF, "gaveUp"), vo();
                        const uF = {
                          code: FF.dropCode,
                          name: null,
                          reason: lu,
                          canReconnect: !cF,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        or(uF, cF ? null : AF, !1, {
                          reasonKey: Hu,
                          canPlayAgain: cF
                        })
                      }(IF, FF, cF)
                    }
                  })
                };
                Jb = IF, null !== Sb && Sb.conn === FF.conn && IF.resume.onInitialInfo(Sb)
              }(oF, FF.endpoint), performance.mark(yA.f), null === (tF = vb) || void 0 === tF || tF.joined(), (0, YF.D)("wasm_joined", kF), cF.warmBeforeJoin(new Uint32Array, vI.n.Joined), setTimeout((() => {
                bb === oF && (0, YF.s)()
              }), 0), Po(), console.info(`${Du} joined ${FF.roomName} as ${oF.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const RF = Db;
            Db = null, null !== RF && Ir(QF, RF.mask, RF.frames);
            const pF = Tb.get(oF.conn);
            return Tb.clear(), void 0 !== pF && (go(null), br(oF.conn, pF.code, pF.reason)), oF
          } finally {
            var RF;
            null === sF || void 0 === sF || sF.removeEventListener("abort", QF), rb === GF && Eo(bb, null), (null === (RF = Lb) || void 0 === RF ? void 0 : RF.join) === GF && (Lb = null)
          }
        }(FF.target, {
          signal: iF,
          rejoin: sF(FF.target),
          early: oF,
          pageReady: uF
        });
        return kF = !0, {
          kind: "joined",
          game: xF
        }
      } catch (aF) {
        if (aF instanceof DOMException && "AbortError" === aF.name || bF()) return {
          kind: "NF"
        };
        if (Mo) return {
          kind: "stopped"
        };
        if (qb && (qb = !1, await AF().catch((FF => {
            console.warn(`${Du} the cached traffic code could not be dropped`, FF)
          }))), null === await oi) return {
          kind: "stopped"
        };
        if (aF instanceof rc.b) return IF(aF, performance.now() - QF), {
          kind: "failed",
          error: aF,
          reloading: !1
        };
        const FF = aF instanceof cc.d && aF.code === KF.c.wasmClientNotAllowed.code,
          cF = aF instanceof cc.d && aF.code === KF.c.outdatedVersion.code,
          sF = () => null === bb,
          uF = await jG({
            site: SK.JOIN_SITE,
            error: aF,
            outdated: cF
          }, (() => {
            FF && (0, Uc.z)(), IF(aF, performance.now() - QF)
          }), {
            stillWanted: sF
          });
        return {
          kind: "failed",
          error: aF,
          reloading: uF
        }
      } finally {
        var xF;
        kF || GF.end(), SA.d.releaseHold(rF);
        const FF = null === (xF = oF) || void 0 === xF ? void 0 : xF.release();
        FF && (0, SK.reportUnusedSeat)(FF, Ai)
      }
    }

    function Ho(FF, cF) {
      return FF.stack = cF.stack, FF
    }

    function Oo(FF) {
      return FF.session ? Ji.forJoin(FF.session.gameNameWithVariation) : Promise.resolve()
    }

    function Uo(FF, cF) {
      Ji.ahead(FF, cF)
    }

    function ho(FF, cF) {
      return (0, Ec.y)(cF), new Promise(((IF, KF) => {
        const sF = () => {
          KF((0, Ec.g)(cF))
        };
        cF.addEventListener("abort", sF, {
          once: !0
        }), FF.then((FF => {
          cF.removeEventListener("abort", sF), IF(FF)
        }), (FF => {
          cF.removeEventListener("abort", sF), KF(FF)
        }))
      }))
    }

    function mo() {
      no(null)
    }

    function no(FF) {
      var cF, IF, KF;
      (QG(null === FF ? "left" : "replaced"), function() {
        const FF = Jb;
        null !== FF && Dr(FF, "left")
      }(), null === Qi || Qi.left) || (Qi.left = !0, null === (KF = (0, nF.k)()) || void 0 === KF || KF.socketLeft(), (0, kF.s)({
        websocketUrl: null
      }));
      rb && (0, Ec.n)(rb, new DOMException("the join was left", "AbortError")), vo(null !== FF), null === (cF = yi) || void 0 === cF || cF.leave();
      const sF = bb;
      null !== FF && SA.d.setGame(FF.game), Eo(null, null !== (IF = null === FF || void 0 === FF ? void 0 : FF.controller) && void 0 !== IF ? IF : null), null === sF || void 0 === sF || sF.leave(), null === FF && (No = !0, wo()), Wo(0), (0, Zc.i)()
    }

    function Zo() {
      return null !== Fi && 0 !== (Fi.headerWord(yI.N.LoadSteps) & yI._.PlayerBound) && tG() && !zo.isShown()
    }

    function jo() {
      return performance.now() - Cb >= KK.e
    }
    let No = !1;

    function wo() {
      const FF = Fi;
      !No || Wi || Ro || (No = !1, Mo || null === FF || FF.isStopped || FF.releaseLeftGame())
    }

    function Eo(FF, cF) {
      null !== cF && cF !== rb && (Bo = document.hidden), null === FF ? Jo.end() : null === bb && Jo.join(Zo), bb = FF, rb = cF, ko.joined(FF), null === bb && null === rb || (No = !1), null === bb && null === rb && SA.d.setGame(void 0)
    }

    function go(FF) {
      Eo(FF, rb)
    }

    function Wo(FF) {
      const cF = Fi;
      return null !== Zu && !Mo && null !== cF && !cF.isStopped && (!!Zu(cc.i, 0, (0, cc.B)(FF)) && (cb = !0, 0 === FF || Wi || oG(cF, !1, "all"), !0))
    }

    function vo() {
      var FF, cF;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, MK.d)();
      const IF = null !== (FF = null === (cF = Bb) || void 0 === cF ? void 0 : cF.overflow) && void 0 !== FF ? FF : null;
      Bb = null, null !== IF && (0, SK.reportEventOverflow)(IF, Ai)
    }

    function Fr() {
      null !== bb || null !== rb ? mo() : Sr()
    }

    function cr(FF, cF) {
      console.warn(`${Du} the event buffer refused records in ${cF} frames (categories ${FF})`), Mo || (null !== Bb ? Ir(Bb, FF, cF) : null !== rb && function(FF, cF, IF) {
        var KF;
        const sF = function(FF, cF) {
          return null === FF ? "drop" : FF.activated ? "keep" : 0 !== (cF & yI.y.NetSession) ? "fail" : "drop"
        }((null === (KF = Lb) || void 0 === KF ? void 0 : KF.join) === FF ? Lb : null, cF);
        "keep" === sF ? Db = {
          mask: cF,
          frames: IF
        } : "fail" === sF && (0, Ec.n)(FF, new Error("the join's net session was lost to an event overflow"))
      }(rb, FF, cF))
    }

    function Ir(FF, cF, IF) {
      const KF = FF.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      KF.frames += IF, KF.acks++, KF.mask |= cF;
      const sF = function(FF, cF, IF) {
        if (0 === (FF & yI.y.NetSession)) return "none";
        const KF = null !== cF.rejoinedAt && IF - cF.rejoinedAt < Us;
        return null === cF.rejoin || KF ? "fail" : "rejoin"
      }(cF, FF, performance.now());
      "none" !== sF && queueMicrotask((() => {
        if (Bb !== FF) return;
        const cF = "rejoin" === sF && jo();
        KF.outcome = cF ? "rejoined" : "failed", or(function(FF, cF) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: FF,
            automaticallyReconnect: cF,
            requiresRefresh: !1
          }
        }(null !== FF.rejoin, cF), FF.rejoin, cF), mo(), cF && (eb = performance.now())
      }))
    }

    function Kr() {
      to && function(FF, cF) {
        let {
          mesh: IF,
          worldgen: KF,
          modelPool: sF
        } = FF;
        "landingPage" === cF ? (null === IF || void 0 === IF || IF.stopWorkers(), null === KF || void 0 === KF || KF.stopWorker(), null === sF || void 0 === sF || sF.stopWorkers()) : ((0, kc.h)(cF) || "inGame" === cF) && (null === IF || void 0 === IF || IF.restartWorkers(), null === sF || void 0 === sF || sF.startWorkers())
      }({
        mesh: Vi,
        worldgen: zi,
        modelPool: xi
      }, kc.c.get("gameState"))
    }

    function sr(FF) {
      Ro = FF, po && Ar(po, FF), wo()
    }

    function Ar(FF, cF) {
      FF.style.visibility = cF ? "visible" : "hidden"
    }

    function ur(FF) {
      var cF;
      const IF = FF.roomName,
        KF = null !== (cF = FF.joinOptions.lobbyName) && void 0 !== cF ? cF : null;
      return () => {
        Xo(IF, KF)
      }
    }

    function ir() {
      return IF.e(134).then((() => IF(57420))).then((FF => {
        let {
          invalidateGuestTrafficCode: cF
        } = FF;
        return cF()
      })).catch((FF => {
        console.warn(`${Du} the cached traffic code could not be dropped`, FF)
      }))
    }

    function br(FF, cF, IF) {
      var sF, AF, uF;
      let iF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Mo) return;
      if ((null === (sF = Bb) || void 0 === sF ? void 0 : sF.conn) !== FF) return void(null !== rb && Tb.set(FF, {
        code: cF,
        reason: IF
      }));
      QG("lost");
      const bF = (null === (AF = Go) || void 0 === AF ? void 0 : AF.conn) !== FF,
        {
          rejoin: oF,
          game: rF,
          joinedAt: GF
        } = Bb;
      vo(), er();
      const kF = (0, Fc.e)(cF, (0, ns.f)(FF));
      if (console.info(`${Du} the game's connection closed with code ${cF} (${null!==(uF=kF.name)&&void 0!==uF?uF:"unrecognised"})`), cF === KF.c.gameOrPluginKick.code || iF || (0, SK.reportDisconnect)(kF, Ai, {
          closeReason: IF,
          sinceJoinedMs: performance.now() - GF,
          game: rF
        }), kF.requiresRefresh) {
        const FF = "outdatedVersion" === kF.name,
          IF = new Error(`the game's connection closed with code ${cF}`),
          KF = () => null === Bb && null === rb;
        return void jG({
          site: SK.JOIN_SITE,
          error: IF,
          outdated: FF
        }, (() => {
          KF() && or(kF, null, !1)
        }), {
          stillWanted: KF
        })
      }
      const QF = kF.canReconnect ? oF : null,
        YF = null !== QF && (kF.automaticallyReconnect || bF && Bo && "inactivity" === kF.name) && jo();
      or(kF, QF, YF)
    }

    function or(FF, cF, IF) {
      var KF;
      let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (fo) return;
      SA.d.unwantedLeave(IF && null !== cF && 0 === ab.size), null === (KF = xb) || void 0 === KF || KF.abort();
      const AF = new AbortController;
      xb = AF;
      const uF = null === cF ? null : () => {
        AF.signal.aborted || (AF.abort(), cF())
      };
      if (IF && null !== uF) {
        Cb = performance.now();
        const FF = new RI.c(KK.b, (() => {
          Cb = performance.now(), uF()
        }));
        AF.signal.addEventListener("abort", (() => {
          FF.stop()
        }))
      }
      const iF = {
        code: FF.code,
        name: FF.name,
        reason: FF.reason,
        reasonKey: sF.reasonKey,
        reconnect: uF,
        reconnecting: IF,
        requiresRefresh: FF.requiresRefresh,
        canPlayAgain: sF.canPlayAgain
      };
      if (ab.size > 0)
        for (const oF of [...ab]) try {
          oF(iF)
        } catch (bF) {
          console.error(`${Du} an unwanted-leave listener threw`, bF)
        } else Lc((0, fc.j)(FF, null !== uF, IF), AF.signal).then((cF => {
          cF && (null !== uF ? uF() : FF.requiresRefresh && (0, Gc.l)())
        }))
    }
    const rr = {
      attachSocket: FF => Jr(FF),
      onConnection: FF => (db.add(FF), () => {
        db.delete(FF)
      }),
      sendRaw: (FF, cF) => {
        const IF = Qi;
        return null !== IF && IF.conn === FF && fG(IF, cF)
      },
      leaveRoom: Wo,
      closeSocket: FF => {
        var cF;
        (null === (cF = Qi) || void 0 === cF ? void 0 : cF.conn) === FF && Sr()
      },
      flushNet: Vr
    };

    function Gr(FF) {
      var cF;
      let {
        aux: IF,
        payload: KF
      } = FF;
      null === (cF = Fi) || void 0 === cF || cF.queueOptions(IF, KF)
    }

    function kr(FF, cF) {
      Gr(function(FF, cF) {
        return dA = FF ? {
          preventMovement: cF
        } : null, FF ? XA(cF) : {
          aux: XI._b.AdEnd,
          payload: TA
        }
      }(FF, cF))
    }

    function Qr(FF) {
      var cF;
      Ab = FF, null === (cF = Fi) || void 0 === cF || cF.setUiPrefs(FF)
    }

    function Yr(FF, cF) {
      si.setMaster(FF, cF)
    }

    function zr(FF) {
      var cF;
      ub = FF, null === (cF = Fi) || void 0 === cF || cF.setEnvPrefs(FF)
    }

    function Br(FF) {
      var cF;
      ib = FF, null === (cF = Fi) || void 0 === cF || cF.setLookPrefs(FF)
    }

    function Jr(FF) {
      var cF;
      let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(FF.url).origin,
        KF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (FF.readyState === WebSocket.CLOSING || FF.readyState === WebSocket.CLOSED) return console.warn(`${Du} a closing or closed socket can't be attached`), null;
      const sF = Fi;
      if (!sF || sF.isStopped) return console.warn(`${Du} no core is running to attach a socket to`), FF.close(), null;
      if (null === (0, nF.k)()) return console.warn(`${Du} the game has not started to attach a socket to`), FF.close(), null;
      if (mi > XI.y) return console.warn(`${Du} this core has attached all the sockets it can; reload to play on`), FF.close(), null;
      if (cb && !Wi && (oG(sF, !1, "all"), sF.isStopped || Mo)) return FF.close(), null;
      Sr();
      const AF = mi++;
      if (!qr(sF, "open", AF, KF ? XI.Zb.Resume : 0)) return FF.close(), null;
      KF || nc.b.reset(), Lb = null === rb ? null : {
        join: rb,
        conn: AF,
        activated: !1
      }, FF.binaryType = "arraybuffer";
      const uF = new GK.b((() => {
          ! function(FF, cF) {
            if (Qi !== cF || FF.isStopped || null === pr(cF, Xu)) return;
            cF.detach(), Qi = null, Rr(FF, cF, Xu, "", !0), cF.ws.close()
          }(sF, iF)
        })),
        iF = {
          ws: FF,
          conn: AF,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: KF,
          token: null,
          detach: () => {
            uF.dispose(), FF.removeEventListener("message", bF), FF.removeEventListener("open", oF), FF.removeEventListener("close", rF)
          }
        },
        bF = FF => {
          if (FF.data instanceof ArrayBuffer) {
            var cF;
            const IF = new Uint8Array(FF.data);
            uF.heard(), iF.token = null !== (cF = (0, kK.b)(IF)) && void 0 !== cF ? cF : iF.token,
              function(FF, cF, IF) {
                lG(FF, (() => {
                  FF.rings.net.writeFrame(cF, IF) || FF.crash(vI.u, `a socket frame of ${IF.byteLength} bytes did not fit the net-in ring`)
                }));
                const KF = FF.rings.net.cursor >= du;
                !mG() && (KF || FF.netWrittenSinceFrame >= Tu) && oG(FF, !1, document.hidden ? "all" : "budget");
                ZG(FF)
              }(sF, AF, IF)
          }
        },
        oF = () => {
          KF || (0, YF.D)("wasm_socket_open", performance.now());
          for (const cF of iF.pending.splice(0)) FF.send(cF);
          iF.pendingBytes = 0
        },
        rF = FF => {
          if (Qi === iF && sF.rings.net.cursor > 0 && oG(sF, !1, "all"), Qi === iF) {
            if (iF.detach(), Qi = null, Rr(sF, iF, FF.code, FF.reason) || tr(sF, iF)) return;
            qr(sF, "close", AF), fr(AF, iF.left), br(AF, FF.code, FF.reason)
          }
        };
      return FF.addEventListener("message", bF), FF.addEventListener("open", oF), FF.addEventListener("close", rF), Qi = iF, null === (cF = (0, nF.k)()) || void 0 === cF || cF.socketAttached(AF), (0, kF.s)({
        websocketUrl: IF
      }), AF
    }

    function Sr() {
      const FF = Qi;
      if (!FF) return;
      const cF = Fi,
        IF = FF.resume;
      IF && (Vr(), Qi !== FF) || (Qi = null, FF.detach(), FF.ws.close(), null !== cF && (tr(cF, FF) || IF && Rr(cF, FF, yu)) || (null !== cF && qr(cF, "close", FF.conn), fr(FF.conn, FF.left)))
    }

    function Vr() {
      const FF = Fi;
      null !== FF && !FF.isStopped && !Mo && !Wi && FF.rings.net.cursor > 0 && oG(FF, !1, "all")
    }

    function tr(FF, cF) {
      var IF;
      if (!cF.resume) return !1;
      const KF = Jb;
      return null !== KF && null !== cF.token && "" !== cF.token && (KF.pendingHold = {
        conn: cF.conn,
        token: `${KF.roomId}:${cF.token}`
      }), qr(FF, "close", cF.conn), null === (IF = (0, nF.k)()) || void 0 === IF || IF.socketDetached(cF.conn), !0
    }

    function Rr(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const AF = pr(cF, IF);
      if (null === AF) return !1;
      const {
        nu: uF,
        token: iF,
        game: bF,
        joinedAt: oF
      } = AF;
      if (!qr(FF, "close", cF.conn, XI.B.Held)) return !0;
      console.warn(`${Du} the game's connection ${sF?"went silent":`dropped with code ${IF}`}, holding it`);
      const rF = {
        closeReason: KF,
        sinceJoinedMs: performance.now() - oF,
        game: bF
      };
      return (0, SK.reportDisconnect)((0, Fc.e)(IF), Ai, rF, sF ? "silent" : void 0), uF.heldConn = cF.conn, uF.dropCode = IF, uF.pendingHold = {
        conn: cF.conn,
        token: `${uF.roomId}:${iF}`
      }, Wi || oG(FF, !1, "all"), !0
    }

    function pr(FF, cF) {
      const IF = Jb,
        sF = Bb,
        AF = FF.token;
      return null === IF || null === sF || Mo || FF.left || sF.conn !== FF.conn || null === AF || "" === AF ? null : (0, KF.k)(cF) && IF.resume.canHoldSeat() ? {
        nu: IF,
        token: AF,
        game: sF.game,
        joinedAt: sF.joinedAt
      } : null
    }

    function fr(FF, cF) {
      var IF;
      null === (IF = (0, nF.k)()) || void 0 === IF || IF.closeGame(FF), (0, PA.c)().close(FF), cF || (0, kF.s)({
        websocketUrl: null
      })
    }

    function Mr() {
      const FF = Mb;
      if (null === FF) return;
      const cF = (0, nF.k)();
      Mo || null === cF || cF.DH(FF) ? Mb = null : performance.now() - Ib.pause >= Uu && (Ib.pause = performance.now(), console.warn(`${Du} the cmd ring had no room for SetPaused(${FF}): written before the next frame`))
    }

    function er() {
      const FF = Jb;
      Jb = null, null === FF || void 0 === FF || FF.resume.dispose()
    }

    function Dr(FF, cF) {
      var IF, KF;
      const {
        heldConn: sF
      } = FF, AF = FF.resume.resumingConn;
      FF.heldConn = 0, FF.pendingHold = null, Jb === FF && (Jb = null), "left" === cF ? FF.resume.leave() : FF.resume.dispose(), 0 === fb || (null === (IF = Qi) || void 0 === IF ? void 0 : IF.conn) !== fb || "left" === cF && (null === (KF = bb) || void 0 === KF ? void 0 : KF.conn) === fb || ar(fb), "gaveUp" === cF && 0 !== AF && ar(AF), 0 !== sF && "refused" !== cF && (console.info(`${Du} the game held through its drop ${"left"===cF?"was left":"is given up"}`), null === Fi || Fi.isStopped || qr(Fi, "close", sF), fr(sF, !1))
    }

    function Lr(FF, cF) {
      const IF = cF.indexOf(":");
      return {
        roomId: IF < 0 ? FF.roomId : cF.slice(0, IF),
        roomToken: cF.slice(IF + 1)
      }
    }

    function Cr(FF) {
      (0, YI.logClientMeasurement)("join_preload", FF, {
        client: "wasm"
      })
    }

    function xr(FF) {
      var cF;
      Sb = FF;
      const IF = FF.replayOffer && pb !== FF.conn;
      Rb = IF ? FF.conn : 0, Vb = IF || tb.has(FF.conn) ? 0 : FF.conn, TF.admitted(), FF.conn === fb && (fb = 0);
      const KF = Jb;
      null !== KF && (null === (cF = Bb) || void 0 === cF ? void 0 : cF.conn) === FF.conn && KF.resume.onInitialInfo(FF)
    }

    function ar(FF) {
      var cF;
      const IF = Qi;
      (null === IF || void 0 === IF ? void 0 : IF.conn) === FF && (IF.left = !0, null === (cF = (0, nF.k)()) || void 0 === cF || cF.socketLeft(), (0, kF.s)({
        websocketUrl: null
      }), Wo(FF) ? setTimeout((() => {
        Qi === IF && Sr()
      }), cc.e) : Sr())
    }

    function qr(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sF = !1;
      return lG(FF, (() => {
        const {
          net: AF
        } = FF.rings;
        sF = "open" === cF ? AF.writeOpen(IF, KF) : AF.writeClose(IF, KF), sF || FF.crash(vI.u, `a socket ${cF} did not fit the net-in ring`)
      })), sF
    }

    function Pr(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const sF = "noContext" === cF ? "noContext" : "blockedAfterLoss" === cF ? "graphicsLost" : FF;
      (0, SK.showUnsupported)(sF, "unsupported", IF, {
        ...KF,
        decline: cF
      })
    }
    const Tr = 1500;

    function dr(FF) {
      return (0, gI.q)(FF) && Xr(FF)
    }

    function Xr(FF) {
      return 1 === FF.missing.length && FF.missing[0] === gI.e
    }
    const yr = "wasmNoContextWaited";

    function lr(FF, cF) {
      const IF = Xr(FF),
        KF = IF ? (0, gI.cb)() : "",
        sF = cF || (0, gI.Y)(KF) ? "blockedAfterLoss" : IF ? "noContext" : "unsupported",
        AF = `No WebGPU or WebGL2, and WebGL1 lacks ${FF.missing.join(", ")}`;
      return {
        decline: sF,
        detail: "" === KF ? AF : `${AF}; ${KF}`,
        details: {
          missing: FF.missing.join(",")
        },
        retries: "unsupported" !== sF && to
      }
    }

    function Hr(FF) {
      console.warn(`${Du} ${FF}: reloading once more onto the wasm client`), (0, LA.n)(), (0, SK.flushCrashReports)(Gc.e).then(Gc.l, Gc.l)
    }

    function Or() {
      return to && "address" !== Uc.t.reason
    }

    function Ur(FF, cF, IF, KF) {
      return Ub(FF, cF, IF, KF)
    }

    function hr() {
      null === nb || null === Fi || Fi.isStopped || Mo || null !== qi || null === Zu || (qi = nb(Zu, Zr, jr().follow))
    }

    function mr() {
      var FF, cF, IF;
      return null !== (FF = null === (cF = Ii) || void 0 === cF || null === (IF = cF.textures) || void 0 === IF ? void 0 : IF.files()) && void 0 !== FF ? FF : null
    }

    function nr(FF) {
      jr().follow((cF => {
        null !== cF && Promise.all([Promise.all([IF.e(256), IF.e(59)]).then((() => IF(57462))), (0, LA.P)()]).then((FF => {
          let [{
            followPagePackFiles: IF
          }, KF] = FF;
          const sF = null === KF || (0, gI.q)(KF) ? "webgl" : KF.backend;
          IF(cF, JA.e, sF, (FF => {
            JA.e.setPageFiles(FF)
          }), Zr)
        }), (cF => {
          console.warn(`${Du} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, cF), FF()
        }))
      }))
    }

    function Zr(FF, cF) {
      console.warn(`${Du} ${FF}`, cF)
    }

    function jr() {
      return ci ??= new nA({
        load: FF => Promise.all([IF.e(256), IF.e(74)]).then((() => IF(57465))).then((cF => {
          let {
            startPageTexturePackFeed: IF
          } = cF;
          return IF(Zr, FF)
        })),
        store: GI.e,
        MG: FF => {
          oi.then((() => {
            (0, SK.reportTexturePackFeedLoadFailure)(FF, Ai)
          }))
        }
      }), ci
    }
    const Nr = FF => jr().follow(FF);

    function wr() {
      return jr().loaded()
    }
    const Er = function(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          sF = 0;
        return async function(AF, uF) {
          let iF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const bF = ++sF,
            oF = KF() + cF,
            rF = await
          function(FF, cF) {
            let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((KF => {
              const sF = setTimeout((() => {
                KF(null), FF.then((FF => {
                  null !== FF && (FF.joinedWithout(), IF(FF))
                }))
              }), cF);
              FF.then((FF => {
                clearTimeout(sF), KF(FF)
              }))
            }))
          }(FF(AF), cF, (FF => {
            bF === sF && iF() && uF(FF, KF() + cF).catch((FF => {
              IF("the texture pack step after the join failed", FF)
            }))
          }));
          return null === rF ? null : uF(rF, oF)
        }
      }((FF => (0, ac.l)(FF) ? jr().request() : jr().forJoin()), mA.b, Zr),
      gr = function(FF, cF) {
        let IF = !1;
        return {
          setGamePackConfirm: FF => {
            IF = null !== FF, cF(FF)
          },
          packStep: (cF, KF, sF) => FF(cF, KF, (() => IF && sF()))
        }
      }(Er, (FF => {
        jr().setGamePackConfirm(FF)
      }));

    function Wr(FF) {
      gr.setGamePackConfirm(FF)
    }

    function vr() {
      if (Mo || null !== Eb || null === Zb || null === wb) return;
      const {
        backend: FF,
        canvas: cF,
        fallbackReason: IF,
        adapterVendor: KF
      } = wb, sF = Zb;
      Zb = null;
      try {
        Eb = sF({
          backend: FF,
          canvas: cF,
          fallbackReason: IF,
          adapterVendor: KF,
          joinedGame: () => Mo ? null : bb,
          canSend: () => !Mo && null !== bb && bb.conn === Vb,
          inGame: cG,
          shaderPackReach: () => {
            var FF, cF;
            return null !== (FF = null === (cF = yi) || void 0 === cF ? void 0 : cF.reachInJoinedGame()) && void 0 !== FF ? FF : null
          },
          IB: () => Pi,
          msaa: () => Nb > 1,
          writeCmd: (FF, cF, IF) => null !== Zu && Zu(FF, cF, IF),
          takeFailedMeshJobs: () => {
            var FF, cF;
            return null !== (FF = null === (cF = Vi) || void 0 === cF ? void 0 : cF.takeFailedMeshJobs()) && void 0 !== FF ? FF : 0
          },
          readLoadCounts: FF => {
            var cF, IF;
            return null !== (cF = null === (IF = Fi) || void 0 === IF ? void 0 : IF.readLoadCounts(FF)) && void 0 !== cF && cF
          },
          mainStalled: (FF, cF, IF, KF) => {
            (0, SK.reportMainStall)(FF, cF, IF, KF, Ai)
          },
          uH: FF => {
            var cF, IF, KF;
            return null !== (cF = null === (IF = Hb) || void 0 === IF || null === (KF = IF.uH) || void 0 === KF ? void 0 : KF.call(IF, FF)) && void 0 !== cF ? cF : -1
          }
        })
      } catch (AF) {
        console.error(`${Du} the frame telemetry didn't start`, AF)
      }
    }

    function FG(FF, cF) {
      try {
        var IF, KF, sF;
        const AF = Xb && null !== (IF = null === (KF = Fi) || void 0 === KF || null === (sF = KF.lastHeader) || void 0 === sF ? void 0 : sF.renderPending) && void 0 !== IF ? IF : 0;
        (0, ts.h)(cF, FF, cG() && !(null !== dA), AF)
      } catch (AF) {
        (0, ts.z)(), console.error(`${Du} the quality steps stopped`, AF)
      }
    }

    function cG() {
      return null !== bb && Go === bb && !Mo
    }

    function IG(FF) {
      const cF = Eb;
      Eb = null;
      try {
        null === cF || void 0 === cF || cF.stop()
      } catch {}
      console.error(`${Du} the frame telemetry threw: it stops`, FF)
    }

    function KG(FF) {
      var cF, IF, KF, sF;
      if ((0, PA.c)().fire(FF), "message" === FF.type) {
        if (vi++, FF.FG === XI.Ac.ERROR && null !== rb) {
          var AF;
          const {
            text: cF,
            dropsCache: IF
          } = (0, Fc.l)((new TextDecoder).decode(FF.payload));
          qb ||= IF, (null === (AF = Lb) || void 0 === AF ? void 0 : AF.conn) === FF.conn && (Pb = cF)
        } else if (FF.FG === yI.sc.ResumeComplete) {
          var uF;
          pb = FF.conn, FF.conn === Rb && (Rb = 0, Vb = tb.has(FF.conn) ? 0 : FF.conn), null === (uF = Jb) || void 0 === uF || uF.resume.onResumeComplete(FF.conn)
        }
        return
      }
      FF.phase === XI.E.Left ? Fb = FF.conn : FF.phase === XI.E.Activated && (null === (cF = Lb) || void 0 === cF ? void 0 : cF.conn) === FF.conn ? Lb.activated = !0 : FF.phase === XI.E.Resumed ? function(FF) {
        var cF, IF;
        fb = FF;
        const KF = Jb;
        if (null === KF || 0 === KF.heldConn || (null === (cF = Qi) || void 0 === cF ? void 0 : cF.conn) !== FF || !Qi.resume || null === Bb) return;
        console.info(`${Du} the game resumed on conn ${FF}, waiting for its InitialInfo`);
        const sF = KF.heldConn;
        KF.heldConn = 0, Qi.resume = !1, Bb.conn = FF, (null === (IF = Yb) || void 0 === IF ? void 0 : IF.conn) === sF && (Yb = {
          conn: FF,
          info: Yb.info
        }), nc.b.apply({
          shopInfo: null,
          _shopVersion: qc.d
        })
      }(FF.conn) : FF.phase === XI.E.Held ? function(FF) {
        var cF;
        const IF = Jb,
          KF = null !== (cF = null === IF || void 0 === IF ? void 0 : IF.pendingHold) && void 0 !== cF ? cF : null;
        if (null !== IF && null !== KF && KF.conn === FF) return IF.pendingHold = null, IF.heldConn = FF, fb = 0, console.warn(`${Du} the core holds the game, reconnecting`), void IF.resume.onDropped(KF.token);
        if (FF === fb) {
          fb = 0;
          const cF = Fi;
          null === cF || cF.isStopped || (console.info(`${Du} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), qr(cF, "close", FF))
        }
      }(FF.conn) : FF.phase === XI.E.Closed && (null === (IF = Jb) || void 0 === IF || null === (KF = IF.pendingHold) || void 0 === KF ? void 0 : KF.conn) === FF.conn && (Jb.heldConn === FF.conn ? function(FF) {
        const cF = FF.heldConn,
          IF = FF.dropCode;
        Dr(FF, "refused"), console.info(`${Du} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          fr(cF, !1), br(cF, IF, "", !0)
        }))
      }(Jb) : Jb.pendingHold = null), FF.phase !== XI.E.Held && FF.phase !== XI.E.Left && FF.phase !== XI.E.Closed || (tb.add(FF.conn), FF.conn === Vb && (Vb = 0));
      const iF = Object.keys(XI.E).find((cF => XI.E[cF] === FF.phase)),
        bF = 0 === FF.code ? "" : ` (code ${FF.code})`;
      console.info(`${Du} conn ${FF.conn}: ${null!==iF&&void 0!==iF?iF:FF.phase}${bF}, ${vi} raw messages so far`), (null === (sF = bb) || void 0 === sF ? void 0 : sF.conn) !== FF.conn || FF.phase !== XI.E.Left && FF.phase !== XI.E.Closed || go(null), Qb !== FF.conn || FF.phase !== XI.E.Left && FF.phase !== XI.E.Closed || (Qb = null, null === bb && null === rb && SA.d.setGame(void 0));
      for (const rF of [...db]) try {
        rF(FF.conn, FF.phase, FF.code)
      } catch (oF) {
        (0, lI.l)(oF, `${Du} a connection listener threw`)
      }
    }
    const sG = 9e4,
      AG = 1e3;

    function uG() {
      (0, LA.n)(), Vo.forget(), null === bb && null === rb || (0, PK.i)(), queueMicrotask((() => {
        try {
          eG()
        } catch (FF) {
          console.warn(`${Du} stopping before the reload threw`, FF)
        }(0, SK.flushCrashReports)(Gc.e).then(Gc.l, Gc.l)
      }))
    }

    function iG() {
      const FF = Fi;
      null === FF || FF.isStopped || null === Qi || Wi || !FF.hasPendingCommands() || oG(FF, !1, "budget")
    }

    function bG(FF) {
      var cF;
      const IF = bb;
      FF.persisted || null === IF || (null === (cF = Qi) || void 0 === cF ? void 0 : cF.conn) !== IF.conn || Qi.left || IF.leave()
    }

    function oG(FF, cF, KF) {
      let sF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const AF = Wi;
      Wi = !0;
      try {
        const AF = FF.rings.net.cursor >= du;
        AF && "all" !== KF && !document.hidden && CG("backlog", `a shown tab's net-in is ${FF.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(FF, cF, KF, sF) {
          var AF, uF, iF, bF, oF;
          if (Mo) return !1;
          if (lG(FF, GG), Mo || FF.isStopped) return !1;
          RG() && Oi("modelsIn");
          Mr(), ni = performance.now(), Fb = null, cb = !1, (0, mF.P)(), null === (AF = Di) || void 0 === AF || AF.beforeFrame(), ds(ni, FF), (0, mF.F)(ni, kG), gi = !0;
          const rF = cF && tG();
          let GF;
          try {
            GF = FF.frame(ni, rF, KF)
          } finally {
            gi = !1
          }
          if (!GF) return !1;
          jb.observe(null !== (uF = null === (iF = FF.lastHeader) || void 0 === iF ? void 0 : iF.chunksCancelled) && void 0 !== uF ? uF : 0);
          const kF = FF.lastFrameKind,
            QF = (0, bI.b)(kF);
          (function(FF) {
            null !== Fu && Fu.afterFrame(performance.now(), FF)
          })(QF), null === (bF = Wb) || void 0 === bF || bF.frame(FF, ni, kF), null === (oF = vb) || void 0 === oF || oF.frame(FF, ni), cF && (Yo = QF);
          QF && ((0, II.b)(ni), oo.frame(ni), Jo.end());
          if (null !== Eb) try {
            Eb.frameRan(FF, ni, performance.now(), kF)
          } catch (JF) {
            IG(JF)
          }
          "drawn" === kF && VG() && function() {
            for (const FF of [...eA]) FF()
          }();
          FF.forEachNetOut(pG);
          const zF = Qi;
          null !== Fb && (null === zF || void 0 === zF ? void 0 : zF.conn) === Fb && fG(zF, cc.m);
          SG(FF), ko.watching && function(FF) {
            const cF = ko.frame(Go, FF.headerWord(yI.N.LoadSteps));
            if (null === cF) return;
            setTimeout((() => {
              bb === cF && Go !== cF && (0, YF.x)()
            }), 0)
          }(FF);
          (function(FF) {
            const cF = 0 !== (FF.headerWord(yI.N.LoadSteps) & yI._.JoinPreload);
            cF !== kb && (kb = cF, (0, SK.setCrashAdPreload)(cF), (0, MK.O)())
          })(FF), cF && (! function(FF) {
            var cF, KF, sF, AF;
            if (null === bb || !tG()) return;
            const uF = FF.headerWord(yI.N.LoadSteps);
            null === bo || Go === bb && !bo.frame(ni, 0 !== (uF & yI.bb.TerrainDrawn)) || (bo = null);
            if (0 === (uF & yI._.PlayerBound)) return;
            const iF = FF.lastHeader,
              bF = !Xb || 0 === (null === iF || void 0 === iF ? void 0 : iF.renderPending);
            !Ko && bF && (Ko = !0, performance.mark(Pu));
            if (Go === bb) return;
            const oF = null !== (cF = null === iF || void 0 === iF ? void 0 : iF.firstView) && void 0 !== cF ? cF : XI.eb.NotYet;
            if (Xb && oF === XI.eb.NotYet) return;
            if (Io && (!0 !== (null === (KF = (0, nF.k)()) || void 0 === KF ? void 0 : KF.isSessionLive) || !bF)) return;
            var rF;
            Go = bb, Jo.shown(), Xb && null !== Bb && (0, ms.d)(Bb.game, null !== (rF = FF.firstViewTerrainCodes()) && void 0 !== rF ? rF : []);
            const GF = bb;
            if (setTimeout((() => {
                bb === GF && (0, YF.w)()
              }), 0), null === (sF = yi) || void 0 === sF || sF.playable(), function() {
                clearTimeout(ki), ki = setTimeout((() => {
                  cG() && UG((FF => {
                    let {
                      prefetchWorldgenWorker: cF
                    } = FF;
                    cF()
                  }))
                }), nu)
              }(), tI(GF, hG), Io) return;
            Io = !0, oo.shown(), performance.mark(yA.b), null === (AF = vb) || void 0 === AF || AF.view(), (0, NK.o)("render") && Promise.all([IF.e(99), IF.e(63)]).then((() => IF(6340))).then((FF => {
              let {
                renderDebugPlayable: cF
              } = FF;
              cF()
            }), (FF => {
              console.warn("The render debug topic didn't load", FF)
            }));
            const kF = Math.round(performance.now()),
              QF = FF.readViewQueuedPrograms();
            null !== QF && (0, YF.D)("wasm_view_links", kF, (0, BF.Lb)(QF));
            const zF = null === io || null === Ao ? 0 : Math.max(0, Ao - io),
              JF = null === io ? 0 : Math.max(0, kF - io),
              SF = Xb ? FF.readFirstViewWait(zF, JF) : null;
            null !== SF && (0, YF.C)(SF);
            if (Xb && oF !== XI.eb.Drawn) {
              const cF = oF === XI.eb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: IF
                } = BG(FF);
              if (console.warn(`${Du} playable at ${kF} ms on the first view's ${cF} backstop, ${IF}: it wasn't drawn whole in time`), (0, YF.D)("wasm_view_backstop", kF, `${cF}:${IF}`), "long" === cF) {
                var VF, tF;
                const cF = null !== (VF = null === (tF = Bb) || void 0 === tF ? void 0 : tF.game) && void 0 !== VF ? VF : "";
                bo = new TK.d((() => {
                  const {
                    cause: IF,
                    census: KF
                  } = BG(FF);
                  (0, SK.reportFirstViewNoTerrain)(cF, IF, KF, Ai), (0, Oc.u)("noTerrain")
                }))
              }
            } else console.info(`${Du} playable at ${kF} ms${Xb?"":" (no renderer)"}`);
            setTimeout(mb, 0), (0, jc.h)().catch((FF => {
              console.error(`${Du} item sprites didn't load, so item particles show the missing texture`, FF)
            })), bA.b.warm()
          }(FF), QF && null !== bb && 0 !== (FF.headerWord(yI.N.LoadSteps) & yI.bb.MeshLanded) && (Qo = bb), (0, oA.j)(null !== bb && Qo === bb && Go !== bb), (0, oA.n)(null !== bb));
          (0, vI.R)(FF, {
            worldgen: zi,
            mesh: Vi
          }),
          function(FF) {
            FF.forEachEvent(ys);
            for (const cF of Xs) try {
              (0, xs.e)(cF)
            } catch (JF) {
              if ((0, lI.e)(JF)) {
                FF.crashOn(vI.m, JF);
                break
              }
              console.error(`${qs} an input action listener threw`, JF)
            }
            Xs.length = 0
          }(FF), sF && (0, iI.d)();
          return !FF.isStopped
        }(FF, cF, "all" === KF || AF, sF)
      } finally {
        Wi = AF, AF || (ji = performance.now(), wo())
      }
    }

    function rG(FF) {
      console.error(`${Du} a frame-start listener threw`, FF)
    }

    function GG() {
      var FF, cF, IF, KF;
      null === (FF = Ci) || void 0 === FF || FF.drain(Zu, ju), null === (cF = Ti) || void 0 === cF || cF.drain(Zu), null === (IF = di) || void 0 === IF || IF.drain(performance.now()), hb(Zu), null === (KF = qi) || void 0 === KF || KF.drain()
    }

    function kG(FF) {
      console.error(`${Du} a before-frame listener threw`, FF)
    }

    function QG(FF) {
      var cF, IF;
      const KF = Fi;
      if (null === KF) return;
      if (KF.isStopped || Mo || (0, LA.e)()) return void oo.shown();
      const sF = oo.end(FF, performance.now());
      if (null === sF) return;
      const {
        cause: AF,
        census: uF,
        loadSteps: iF
      } = BG(KF), bF = {
        cause: AF,
        bound: 0 !== (iF & yI._.PlayerBound),
        preload: 0 !== (iF & yI._.JoinPreload),
        startupLoaded: tG(),
        renderPending: null !== (cF = null === (IF = KF.lastHeader) || void 0 === IF ? void 0 : IF.renderPending) && void 0 !== cF ? cF : 0,
        wait: KF.readFirstViewWait(0, 0),
        canvasEmpty: null !== wb && (0, dK.h)(wb.element, wb.canvas)
      };
      bF.bound && null === bF.wait && console.warn(`${Du} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, SK.reportFirstViewUnshown)(ro, sF, bF, uF, Ai), "hidden" !== FF && "pagehide" !== FF || (0, SK.flushCrashReports)(Gc.e)
    }

    function YG() {
      document.hidden ? (Bo = !0, QG("hidden")) : oo.pageShown(performance.now())
    }

    function zG() {
      QG(document.hidden ? "hidden" : "pagehide")
    }

    function BG(FF) {
      const cF = (0, nF.k)(),
        IF = (0, nF.z)(),
        KF = null === cF || null === IF ? null : IF.readDrawCensus(cF.api),
        sF = FF.headerWord(yI.N.LoadSteps);
      return {
        cause: (0, TK.k)(sF, KF),
        census: KF,
        loadSteps: sF
      }
    }
    const JG = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function SG(FF) {
      var cF;
      if (Io) return;
      if (null === Ao && tG() && (Ao = performance.now()), null === bb || 0 === (FF.headerWord(yI.N.LoadSteps) & yI._.PlayerBound) ? io = null : io ??= performance.now(), null === rb && null === bb) return;
      null === Ao || uo || (uo = !0, (0, YF.D)("wasm_startup_loaded", Ao));
      let IF = 0;
      null !== bb ? IF = -1 : !0 === (null === (cF = Lb) || void 0 === cF ? void 0 : cF.activated) && (IF = ~yI.bb.TerrainDrawn);
      const KF = FF.headerWord(yI.N.LoadSteps) & IF & ~so;
      if (0 === KF) return;
      so |= KF;
      const sF = performance.now();
      var AF, uF, iF;
      0 !== (KF & yI.bb.PlayerChunk) && (oo.playerChunk(sF, document.hidden), ro = null !== (AF = null !== (uF = null === (iF = Bb) || void 0 === iF ? void 0 : iF.game) && void 0 !== uF ? uF : Gb) && void 0 !== AF ? AF : "", (0, SK.warmCrashCounts)());
      for (const [bF, oF] of Object.entries(JG)) 0 !== (KF & yI.bb[bF]) && (0, YF.D)(oF, sF)
    }

    function VG() {
      return Xb && tG()
    }

    function tG() {
      return Xi && RG()
    }

    function RG() {
      return null === Ci || Ci.startupDone
    }

    function pG(FF, cF) {
      const IF = Qi;
      (null === IF || void 0 === IF ? void 0 : IF.conn) === FF ? fG(IF, cF) : sb++
    }

    function fG(FF, cF) {
      const {
        ws: IF
      } = FF;
      return IF.readyState === WebSocket.OPEN ? (IF.send(cF), !0) : IF.readyState === WebSocket.CONNECTING && FF.pendingBytes + cF.byteLength <= Ou ? (FF.pending.push(cF.slice()), FF.pendingBytes += cF.byteLength, !0) : (sb++, !1)
    }

    function MG() {
      return null !== bb && VG()
    }

    function eG() {
      var FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF;
      Mo = !0, zo.stop(), Jo.end(), (0, wA.endLookDebugTake)(), Fu = null, er(), (0, mF.L)().unlockPointer(), (0, mF.H)(null), null === (FF = Li) || void 0 === FF || FF(), Li = null, null === (cF = (0, nF.z)()) || void 0 === cF || cF.followCursorAim(null), (0, iI.F)(), (0, nF.g)(), si.stop(), null === (IF = Fo) || void 0 === IF || IF(), Fo = null, null === (KF = co) || void 0 === KF || KF(), co = null, null === (sF = Eb) || void 0 === sF || sF.stop(), Eb = null, null === (AF = gb) || void 0 === AF || AF.stop(), gb = null, (0, yK.t)(null), null === (uF = Yi) || void 0 === uF || uF(), Yi = null, null === (iF = zi) || void 0 === iF || iF.stop(), zi = null, null === (bF = Vi) || void 0 === bF || bF.stop(), Vi = null, null !== (oF = Ii) && void 0 !== oF && null !== (rF = oF.textures) && void 0 !== rF && rF.assets && (0, zA.j)(null), null === (GF = Ii) || void 0 === GF || GF.stop(), Ii = null, Ki = null;
      const SF = ti;
      ti = null, SF && (SF.stop(), yG(SF)), null === (kF = Ti) || void 0 === kF || kF.dispose(), Ti = null, null === (QF = di) || void 0 === QF || QF.dispose(), di = null, Ci = null, null === (YF = ai) || void 0 === YF || YF(), ai = null, null === (zF = ei) || void 0 === zF || zF(), ei = null, null !== Ei && (clearTimeout(Ei), Ei = null), null === (BF = Di) || void 0 === BF || BF.stop(), Di = null, mo(), SA.d.release(), Sr();
      const VF = qi;
      qi = null;
      try {
        null === VF || void 0 === VF || VF.dispose()
      } catch (tF) {
        console.warn(`${Du} the sky's images didn't release`, tF)
      }(0, rA.h)(null), null === (JF = Wu) || void 0 === JF || JF.pagePreviews().endSession(null === (0, Tc.p)())
    }

    function DG(FF, cF) {
      var IF, KF;
      const sF = null !== (IF = null === (KF = ti) || void 0 === KF ? void 0 : KF.details()) && void 0 !== IF ? IF : {},
        AF = FF.site === Cu || FF.site === xu || FF.site === SK.RENDER_RELOAD_SITE || FF.site === au ? FF.error instanceof WebAssembly.RuntimeError || FF.error instanceof jI.e : !(0, gI.r)(FF.error) && (0, vI.K)(FF);
      AF && FF.error instanceof Error && (0, Tc.T)(FF.error);
      const uF = AF || FF.site === vI.y ? (0, SK.readTrap)(FF.error) : null,
        iF = null !== uF && (0, OI.h)(uF.kind, uF.refusedBytes) ? uF.refusedBytes : 0,
        bF = (0, YK.k)(),
        oF = null === Ri ? (0, AA.o)(function() {
          try {
            return (0, Tc.s)().buffer.byteLength
          } catch {
            return 0
          }
        }(), iF, bF) : Ri.ceilingMayRefuse(iF, bF),
        rF = iF > 0 && !oF && Or() && !(0, LA.e)() ? (0, YK.m)() : void 0;
      var GF;
      if (eG(), (0, LA.e)()) return Vo.releaseNow(), console.warn(`${Du} the session stopped at ${FF.site} as the page reloads`, FF.error), void((0, gI.r)(FF.error) || (null === (GF = FF.header) || void 0 === GF ? void 0 : GF.lastError) === XI.L.CoreBusy || (0, SK.reportStoppedCore)(FF, cF, uF, {
        memoryDetails: sF,
        memoryStep: rF
      }));
      (0, SK.showCrash)(FF, cF, uF, {
        memoryDetails: sF,
        memoryStep: rF
      })
    }

    function LG(FF) {
      var cF, IF;
      let {
        text: KF,
        reload: sF,
        stillBlocked: AF
      } = FF;
      if (fo) return;
      fo = !0, (0, MK.$)(), null === (cF = xb) || void 0 === cF || cF.abort(), xb = null, SA.d.release();
      const uF = to ? null !== (IF = KF.cancel) && void 0 !== IF ? IF : "general:back" : null;
      !async function(FF, cF, IF) {
        let KF = FF;
        for (; await Lc(KF) && cF;) {
          if (null === IF || kI(!1) || kI(!0)) return void(0, Gc.l)();
          KF = IF
        }
        to && (0, Gc.i)("/")
      }({
        ...KF,
        cancel: uF
      }, sF, null === AF ? null : {
        ...AF,
        cancel: uF
      })
    }

    function CG(FF, cF) {
      const IF = performance.now();
      return !(IF - Ib[FF] < Uu) && (Ib[FF] = IF, console.warn(`${Du} ${cF}`), !0)
    }

    function xG(FF) {
      const {
        input: cF,
        net: IF,
        worker: KF
      } = FF.rings, sF = FF.optionsDropped, AF = cF.dropped + sF + IF.dropped + KF.dropped + sb;
      AF !== Kb && CG("dropped", `${AF} records dropped so far (input ${cF.dropped}, options ${sF}, net ${IF.dropped}, worker ${KF.dropped}, net-out ${sb})`) && (Kb = AF)
    }

    function aG() {
      var FF, cF;
      const IF = (0, fK.i)();
      if (null === IF) return null;
      const KF = (0, qK.n)(IF);
      return {
        ...KF,
        horizontal: Math.min(KF.horizontal, null !== (FF = null === (cF = ti) || void 0 === cF ? void 0 : cF.shedDistanceInUse()) && void 0 !== FF ? FF : 1 / 0)
      }
    }
    const qG = new WeakSet;

    function PG(FF) {
      var cF, IF;
      return {
        samples: Xb ? Nb : null,
        sunShadows: FF,
        renderDistance: null !== (cF = null === (IF = aG()) || void 0 === IF ? void 0 : IF.horizontal) && void 0 !== cF ? cF : null
      }
    }

    function TG(FF) {
      Gb = FF, (0, MK.O)()
    }

    function dG() {
      var FF, cF, IF;
      const KF = aG();
      return {
        ...null === (FF = ti) || void 0 === FF ? void 0 : FF.pageKillSnapshot(),
        renderDistance: null !== (cF = null === KF || void 0 === KF ? void 0 : KF.horizontal) && void 0 !== cF ? cF : null,
        renderDistanceVertical: null !== (IF = null === KF || void 0 === KF ? void 0 : KF.vertical) && void 0 !== IF ? IF : null,
        chunkCap: fi,
        budgetBasis: Mi,
        renderBackend: (0, LA.E)(),
        adPreload: kb,
        ...(0, eK.e)(Gb)
      }
    }

    function XG() {
      var FF, cF, IF, KF;
      if (null === ti) return {};
      const sF = null !== (FF = null === (cF = wb) || void 0 === cF ? void 0 : cF.canvas) && void 0 !== FF ? FF : null;
      return {
        ...ti.pageKillSnapshot(),
        renderBackend: (0, LA.E)(),
        canvasW: null !== (IF = null === sF || void 0 === sF ? void 0 : sF.width) && void 0 !== IF ? IF : null,
        canvasH: null !== (KF = null === sF || void 0 === sF ? void 0 : sF.height) && void 0 !== KF ? KF : null,
        canvasMP: null === sF ? null : Math.round(sF.width * sF.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === sF ? null : Nb
      }
    }

    function yG(FF) {
      var cF;
      console.info(`${Du} wasm memory at the session's end`, FF.details());
      const {
        wasmMainMiB: IF,
        wasmWorkersMiB: KF,
        peakStoredChunks: sF
      } = FF.pageKillSnapshot(), AF = navigator.deviceMemory;
      (0, YI.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: IF,
        wasmWorkersMiB: KF,
        peakStoredChunks: sF
      }, {
        client: "wasm",
        renderBackend: null !== (cF = (0, LA.E)()) && void 0 !== cF ? cF : "none",
        os: (0, DK.getOperatingSystem)(),
        deviceMemory: String(null !== AF && void 0 !== AF ? AF : "unreported")
      })
    }

    function lG(FF, cF) {
      if (!FF.isStopped) try {
        cF()
      } catch (IF) {
        FF.crash(vI.z, IF)
      }
    }

    function HG() {
      return Bi ??= IF.e(91).then((() => IF(57473))).catch((FF => {
        throw Bi = null, FF
      })), Bi
    }
    async function OG() {
      const {
        createWorldgenWorker: FF,
        worldgenWorkerReady: cF
      } = await HG();
      return await cF(), FF
    }

    function UG(FF) {
      var cF;
      null === (cF = Bi) || void 0 === cF || cF.then(FF, (() => {}))
    }
    const hG = {
      joined: () => bb,
      halted: () => Mo
    };

    function mG() {
      return performance.now() - Math.max(ji, Ni) >= hu
    }

    function nG(FF) {
      const cF = document.hidden || wi ? "all" : "budget";
      wi = !0;
      const IF = oG(FF, !1, cF);
      var KF;
      IF && (xG(FF), null === (KF = ti) || void 0 === KF || KF.afterFrame());
      return IF
    }

    function ZG(FF) {
      FF.isStopped || 0 === FF.rings.net.cursor || mG() && !nG(FF) || FF.rings.net.cursor > 0 && performance.now() - Ni >= hu / 2 && function(FF) {
        Ei ??= setTimeout((() => {
          Ei = null, ZG(FF)
        }), hu)
      }(FF)
    }

    function jG(FF, cF) {
      return async function(FF, cF, IF) {
        let {
          stop: KF,
          stillWanted: sF,
          beforeReload: AF
        } = IF;
        const uF = await (0, hs.i)(FF, {
          stillWanted: sF,
          beforeReload: async () => {
            KF(), await Promise.all([(0, SK.flushCrashReports)(Gc.e), null === AF || void 0 === AF ? void 0 : AF()])
          },
          reload: Gc.l
        });
        return uF || cF(), uF
      }(FF, cF, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: eG
      })
    }
    let NG = !1;

    function wG() {
      return NG = !0, async function(FF, cF, KF) {
        const {
          gamePackSource: sF
        } = await IF.e(135).then((() => IF(44289)));
        await gr.packStep(FF, ((IF, AF) => IF.packForGame(FF, sF(cF), AF, KF)), KF)
      }(...arguments)
    }

    function EG(FF) {
      ! function(FF, cF) {
        FF((FF => {
          null === FF || void 0 === FF || FF.subscribe((FF => {
            let {
              pack: IF,
              gameSource: KF
            } = FF;
            cF(null === KF || null === IF ? null : {
              pack: IF,
              source: "" === KF ? null : KF
            })
          }))
        }))
      }(Nr, FF)
    }
    let gG = !1,
      WG = null,
      vG = !1,
      Fk = !1;

    function ck() {
      var FF;
      gG || (gG = !0, ec = (FF, cF) => (0, Bc.x)(Jc.h.get().getCurrentLanguageCode(), FF, cF), qo("play", oc), (0, kF.p)(new Yk), iF.gameBridge.attach(vF), ik().catch((() => {})), (0, nF.C)((FF => {
        tc(FF.setTextHost)
      })), FF = sk, ab.add(FF), function(FF) {
        for (const cF of li) FF(cF);
        Hi.add(FF)
      }((FF => {
        Kk(Ik[FF])
      })))
    }
    const Ik = {
      booted: AF.j.INITIALISE_NOA,
      texturesIn: AF.j.REGISTRATION,
      modelsIn: AF.j.SETUP_LIFEFORMS
    };

    function Kk(FF) {
      bF.k.YG("matchmakeAndPlayStepCompleted", {
        step: FF,
        totalSubSteps: 1
      })
    }

    function sk(FF) {
      if (!vG) return;
      const {
        gameNameWithVariation: cF,
        lobbyName: IF
      } = (0, kF.e)();
      if (FF.code === KF.c.serverUpdating.code && !(0, kF.k)()) return (new Yk).leaveLive(), void uk(cF, IF);
      lF.d.leftGame(cF, FF.code), bF.k.YG("unwantedLeftGame", {
        reason: Ak(FF),
        requiresRefresh: FF.requiresRefresh,
        canReconnect: null !== FF.reconnect,
        automaticallyReconnect: FF.reconnecting,
        canPlayAgain: FF.canPlayAgain,
        gameNameWithVariation: cF,
        lobbyName: IF
      }), (new Yk).leaveLive()
    }

    function Ak(FF) {
      return null !== FF.reasonKey ? {
        translationKey: FF.reasonKey
      } : "gameOrPluginKick" === FF.name ? (0, Cc.c)(FF.reason) : `You have disconnected from the server.\n${FF.reason}`
    }

    function uk(FF, cF) {
      var KF;
      KF = (0, oF.z)(FF, cF), Promise.resolve().then((() => IF(1775))).then((FF => {
        let {
          navigatePreserveSearch: cF
        } = FF;
        cF(KF)
      })).catch((FF => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", FF), (0, Gc.i)(KF)
      }))
    }

    function ik() {
      return WG ??= Promise.all([IF.e(92), IF.e(96), IF.e(93), IF.e(97), IF.e(94), IF.e(95), IF.e(116), IF.e(113), IF.e(333), IF.e(334), IF.e(226), IF.e(306), IF.e(255), IF.e(60)]).then((() => IF(44248))).then((FF => {
        try {
          FF.attachPlayGameSources()
        } catch (cF) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", cF),
            function(FF) {
              oi.then((cF => {
                null === cF || cF.isStopped || Mo ? console.warn(`${Du} the play sources threw as they attached, after the client stopped`, FF) : DG({
                  site: au,
                  error: FF,
                  header: null
                }, Ai)
              }))
            }(cF), cF
        }
      }), (FF => {
        throw WG = null, new nF.e(FF)
      })), WG
    }
    async function bk(FF, cF) {
      ck(), NG = !0, vG = !0;
      let IF = {
          place: FF.place,
          matchedAt: FF.matchedAt
        },
        uF = FF.place.gameNameWithVariation;
      const iF = (0, GF.c)();
      let bF = null;
      const oF = await yo({
        matchmake: async () => {
          let cF = IF;
          if (IF = null, null === cF) {
            const IF = await FF.rematch();
            if (IF.isError()) throw bF = IF.asError().forward(), new Error(IF.asError().message);
            cF = {
              place: IF.getValue(),
              matchedAt: performance.now()
            }
          }
          uF = cF.place.gameNameWithVariation, await (0, zF.b)();
          return {
            target: await (0, Kc.g)(FF.userContext, cF.place, wr(), iF),
            matchedAt: cF.matchedAt,
            freshMs: Kc.d
          }
        },
        pageReady: ik,
        onFailure: (FF, cF) => {
          null === bF && function(FF, cF) {
            (0, SK.reportPageJoinFailure)(FF, Ai, cF)
          }(FF, {
            sinceJoinStartMs: cF,
            game: uF
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => FF.userContext.invalidateTrafficCode(),
        signal: cF
      });
      switch (oF.kind) {
        case "joined":
          if (iF) {
            setTimeout((() => {
              TF.ready()
            }), 0);
            const {
              game: FF
            } = oF;
            (0, GF.p)((() => {
              FF.endJoinAd() && ((0, YF.z)(), TF.adEnded())
            }))
          }
          return Fk || (Fk = !0, (0, XF.d)()), vG ? (Kk(AF.j.CONNECT_TO_GAME_SERVER), Kk(AF.j.SHADER_PACK), function() {
            var FF, cF;
            return null !== (FF = null === (cF = yi) || void 0 === cF ? void 0 : cF.runsInJoinedGame()) && void 0 !== FF && FF
          }() && (0, dF.reportShaderPackSession)(FF.userContext, uF).catch((FF => {
            console.error("Failed to report the shader pack session", FF)
          })), function() {
            const FF = function() {
              var FF, cF;
              return null !== (FF = null === (cF = yi) || void 0 === cF ? void 0 : cF.couldntRunInJoinedGame()) && void 0 !== FF ? FF : null
            }();
            null !== FF && (0, dF.reportShaderPackCouldntRun)(FF)
          }(), sF.b.value(void 0)) : Qk("The server ended the game as it joined");
        case "failed":
          if (!oF.reloading) {
            if (null !== bF) return bF;
            if ((oF.error instanceof cc.q || oF.error instanceof cc.d) && oF.error.code === KF.c.serverUpdating.code) {
              if (cF.aborted) return Qk("Left the game while it loaded");
              const {
                gameNameWithVariation: FF,
                lobbyName: IF
              } = (0, kF.e)();
              return uk(FF, IF), Qk("The server is updating")
            }
            return oF.error instanceof rc.b ? sF.b.errorWithCode(oF.error.messageKey, AF.j.SHADER_PACK, {
              severity: "medium"
            }) : sF.b.errorWithCode(function(FF) {
              if (FF instanceof cc.A || FF instanceof UF.g) return FF.message;
              if (rk(FF)) return (0, Fc.i)(FF.code, FF.serverText);
              return Fc.c
            }(oF.error), AF.j.CONNECT_TO_GAME_SERVER, {
              error: Gk(oF.error) ? oF.error : void 0,
              severity: kk(oF.error),
              gameServerUnreachable: (0, Ic.c)(oF.error),
              joinFailure: (0, Ic.g)(oF.error),
              rematch: (0, HF.b)(oF.error),
              gameRefused: (0, OF.e)(oF.error)
            })
          }
          return Qk("Reloading into the new build");
        case "stopped":
          return Qk("The game client stopped, and shows why");
        case "NF":
          return Qk("Left the game while it loaded")
      }
    }

    function rk(FF) {
      return FF instanceof cc.q || FF instanceof cc.d && "attach" !== FF.stage
    }

    function Gk(FF) {
      return !(FF instanceof cc.A) && !rk(FF) && void 0 === (0, Ic.c)(FF)
    }

    function kk(FF) {
      return rk(FF) ? FF instanceof cc.d && (0, Fc.e)(FF.code).requiresRefresh ? "medium" : "low" : Gk(FF) || FF instanceof cc.A ? "medium" : "low"
    }

    function Qk(FF) {
      return sF.b.errorWithCode(FF, AF.j.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        NF: !0
      })
    }
    class Yk {
      leave(FF) {
        if ((0, hF.b)()) {
          var cF, IF;
          if ((0, uF.c)()) return;
          (0, QF.b)(!0 === (null === (cF = (0, hF.k)()) || void 0 === cF || null === (IF = cF.currentViewer) || void 0 === IF ? void 0 : IF.unsavedChanges), FF)
        } else this.leaveLive()
      }
      leaveLive() {
        var FF;
        NG && (null === (FF = wr()) || void 0 === FF || FF.endGamePack());
        if (!vG) return;
        vG = !1, (0, yF.f)();
        try {
          var cF;
          null === (cF = (0, nF.z)()) || void 0 === cF || cF.clearWasmCameraScreen()
        } catch (KF) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", KF)
        }
        const {
          gameNameWithVariation: IF
        } = (0, kF.e)();
        try {
          Fr()
        } finally {
          (0, kF.s)({
            websocketUrl: null
          }), bF.k.YG("leaveGame", {
            gameNameWithVariation: IF
          }), (0, rF.N)()
        }
      }
      isReplay() {
        return (0, hF.b)()
      }
    }
  },
  44204: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      g: () => KF,
      i: () => iF,
      l: () => uF
    });
    const KF = 12e4,
      sF = 3e4,
      AF = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: FF => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", FF), () => {
          document.removeEventListener("visibilitychange", FF)
        })
      };

    function uF(FF) {
      return `it sent no start within ${Math.round(FF)} ms`
    }
    class iF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AF;
        this.timeoutMs = FF, this.onTimeout = cF, this.now = IF, this.visibility = KF, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = KF.listen((() => {
          this.onVisibility()
        })), KF.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const FF = this.step;
        return null === FF ? 0 : Math.min(this.now() - FF.at, FF.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const FF = this.timeoutMs - this.counted;
        if (FF <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const cF = Math.min(FF, 5e3);
        this.step = {
          at: this.now(),
          ms: cF
        }, this.arm(cF, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(FF, cF) {
        this.timer = setTimeout((() => {
          this.timer = null, cF()
        }), FF)
      }
    }
  },
  42870: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF
    });
    var KF = IF(450),
      sF = IF(759);
    const AF = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      uF = new Set(["creativeFlat", "skyGrid"]);

    function iF(FF) {
      const cF = (0, KF.hc)(FF);
      return "greenville" === cF ? !(0, KF.bc)(FF) : "classic" !== cF ? AF.has(cF) : !(0, sF.l)(FF) && !uF.has((0, KF.bc)(FF))
    }
  },
  40728: (FF, cF, IF) => {
    function KF(FF) {
      return "string" !== typeof FF || 2 !== FF.length && ":" !== FF[2] ? null : FF[0] + FF[1]
    }
    IF.d(cF, {
      A: () => AF,
      B: () => xF,
      C: () => LF,
      G: () => bF,
      J: () => VF,
      M: () => JF,
      c: () => SF,
      f: () => CF,
      j: () => DF,
      k: () => aF,
      o: () => PF,
      s: () => iF,
      w: () => uF
    });
    const sF = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function AF(FF) {
      if (function(FF) {
          for (let cF = 0; cF < sF.length; cF++)
            if (FF === sF[cF]) return !0;
          return !1
        }(FF)) return !1;
      const cF = KF(FF);
      return "op" === cF || "ep" === cF || "wi" === cF || "pp" === cF || "fp:call" === FF || "fp:t" === FF
    }

    function uF(FF) {
      return "fp" === KF(FF) && !AF(FF)
    }

    function iF(FF) {
      if ("string" !== typeof FF) return !1;
      return "o" === FF[0] && "p" === FF[1] && (2 === FF.length || ":" === FF[2]) || "fp:call" === FF || "2" === FF || "t" === FF || "a" === FF
    }

    function bF(FF, cF) {
      return `~${function(FF){return FF.length<2?FF:":"===FF[1]?FF[0]:FF[0]+FF[1]}(cF)}~${FF}`
    }
    const oF = 200;

    function rF(FF) {
      let cF = FF.length - 1;
      for (let IF = 0; IF < 2; IF++) {
        const IF = cF;
        for (; cF >= 0 && FF[cF] >= "0" && FF[cF] <= "9";) cF--;
        if (cF < 0 || cF === IF || ":" !== FF[cF]) return -1;
        cF--
      }
      return cF + 1
    }

    function GF(FF) {
      return "unknown" === FF || rF(FF) >= 0
    }

    function kF(FF, cF) {
      return FF[cF] >= "\ud800" && FF[cF] <= "\udbff" && cF + 1 < FF.length && FF[cF + 1] >= "\udc00" && FF[cF + 1] <= "\udfff" ? 2 : 1
    }

    function QF(FF, cF, IF) {
      return 2 === IF ? 4 : FF[cF] <= "\x7f" ? 1 : FF[cF] <= "\u07ff" ? 2 : 3
    }

    function YF(FF, cF, IF) {
      let KF = 0;
      for (; KF < cF;) {
        const cF = kF(FF, KF),
          sF = QF(FF, KF, cF);
        if (sF > IF) break;
        IF -= sF, KF += cF
      }
      return KF
    }

    function zF(FF, cF) {
      let IF = cF + 8;
      if (cF < FF.length && "-" === FF[cF]) IF = cF + 1;
      else
        for (let KF = cF; KF < IF; KF++)
          if (KF >= FF.length || !(FF[KF] >= "0" && FF[KF] <= "9" || FF[KF] >= "a" && FF[KF] <= "f")) return -1;
      return IF < FF.length && " " === FF[IF] ? IF + 1 : -1
    }

    function BF(FF, cF) {
      const IF = zF(FF, cF),
        KF = IF < 0 ? -1 : zF(FF, IF);
      return KF < 0 ? null : {
        script: IF,
        where: KF
      }
    }

    function JF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof FF) return "t";
      const IF = BF(FF, 0);
      if (null === IF || FF.length - IF.where > oF) return "t";
      let KF = "";
      for (let oF = IF.where; oF < FF.length; oF++) KF += FF[oF];
      if (!GF(KF)) return "t";
      let sF = 2;
      for (let oF = 0; oF < FF.length;) {
        const cF = kF(FF, oF);
        sF += QF(FF, oF, cF), oF += cF
      }
      if (sF <= cF) return `t ${FF}`;
      const AF = rF(FF),
        uF = cF - 2 - (FF.length - AF);
      if (uF < IF.where) return "t";
      const iF = YF(FF, AF, uF);
      let bF = "t ";
      for (let oF = 0; oF < iF; oF++) bF += FF[oF];
      for (let oF = AF; oF < FF.length; oF++) bF += FF[oF];
      return bF
    }
    const SF = 62;

    function VF(FF) {
      let cF = "so:";
      const IF = YF(FF, FF.length, SF - cF.length);
      for (let KF = 0; KF < IF; KF++) cF += FF[KF];
      return cF
    }
    const tF = "BABYLON ",
      RF = "DECODE ",
      pF = "BABYLON@ ",
      fF = "BABYLON~ ",
      MF = "BABYLON~@ ",
      eF = "BABYLON+ ";

    function DF(FF) {
      return VF(tF + FF)
    }

    function LF(FF) {
      return VF(fF + FF)
    }

    function CF(FF, cF) {
      return VF(pF + FF + " " + cF)
    }

    function xF(FF, cF) {
      return VF(MF + FF + " " + cF)
    }

    function aF(FF) {
      return VF(RF + FF)
    }
    const qF = ["1", "2+", "10+", "100+", "1000+"];

    function PF(FF, cF) {
      return VF(eF + FF + " " + function(FF) {
        return qF[FF >= 1e3 ? 4 : FF >= 100 ? 3 : FF >= 10 ? 2 : FF >= 2 ? 1 : 0]
      }(cF))
    }
  },
  44148: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    const KF = {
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
  41767: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(2727);
    const sF = ["none", "idle", "now"];

    function AF() {
      const FF = () => (0, KF.B)();
      return {
        memoryBytes: () => (0, KF.s)().buffer.byteLength,
        reserveUpFront: cF => FF().WG(cF),
        reserveAhead: cF => FF().gG(cF),
        setCeiling: cF => {
          FF().vG(cF)
        },
        lowWater: () => sF[FF().EG()] ?? "none",
        stats: () => function(FF) {
          const cF = new Uint32Array((0, KF.s)().buffer, FF, 17),
            IF = FF => cF[FF] ?? 0,
            sF = FF => ({
              upFront: IF(FF),
              ahead: IF(FF + 1),
              onDemandInFrame: IF(FF + 2),
              onDemand: IF(FF + 3)
            });
          return {
            memoryBytes: IF(0),
            initialBytes: IF(1),
            liveBytes: IF(2),
            peakLiveBytes: IF(3),
            headroomBytes: IF(4),
            unusedBytes: IF(5),
            ceilingBytes: IF(6),
            reservesRefused: IF(7),
            grows: sF(8),
            grownBytes: sF(12),
            allocationsRefused: IF(16)
          }
        }(FF().Fk()),
        takeBallast: () => FF().Ik(),
        takePressure: () => FF().Kk()
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);