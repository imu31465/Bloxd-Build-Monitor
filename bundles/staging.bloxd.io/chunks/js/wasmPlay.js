export const id = 77;
export const ids = [77, 133, 134, 155];
export const modules = {
  41939: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      c: () => aC
    });
    const oC = "The world isn't loaded, so no blocks can be seen.",
      aC = "The world isn't loaded, so nothing in it can be seen."
  },
  5798: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC
    });
    var oC = lC(22),
      aC = lC(29),
      PC = lC(1438),
      AC = lC(4101);
    const KC = 3e4,
      LC = 1e3;

    function vC() {
      return "visible" === document.visibilityState && "inGame" === oC.e.get("gameState") && (0, PC.z)()
    }

    function bC(CC, DC) {
      (0, AC.v)() || function(CC, DC, lC) {
        let oC = 0;
        const aC = setInterval((() => {
          DC() && (oC += LC, oC >= CC && (clearInterval(aC), lC()))
        }), LC)
      }(KC, vC, (() => {
        DC().then((() => {
          CC(`saved for the player after ${KC/1e3} s of play`), (0, AC.F)(), aC.h.zb("chat", {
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
  35660: (CC, DC, lC) => {
    function oC(CC, DC) {
      return 0 === CC.length ? 0 : CC[Math.min(CC.length - 1, Math.floor(DC * CC.length))]
    }

    function aC(CC) {
      return CC.toFixed(1)
    }
    lC.d(DC, {
      b: () => aC,
      c: () => oC
    })
  },
  40037: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => vC,
      e: () => bC,
      i: () => EC,
      l: () => RC,
      p: () => XC
    });
    var oC = lC(5798),
      aC = lC(35660),
      PC = lC(4101);
    const AC = 20,
      KC = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "mc", "jobMs"];

    function LC(CC) {
      return [...CC].sort(((CC, DC) => CC - DC))
    }
    const vC = [];

    function bC(CC, DC, lC) {
      return `${CC},${DC},${lC}`
    }
    class cC {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(CC, DC) {
        var lC;
        const oC = null !== (lC = this.pending.get(CC)) && void 0 !== lC ? lC : [];
        oC.push({
          editAt: DC,
          meshJobId: 0
        }), this.pending.set(CC, oC)
      }
      frame(CC) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, CC - this.lastFrameAt)), this.lastFrameAt = CC, this.frames++, CC - this.windowStart >= 1e3 && this.summarise(CC)
      }
      sent(CC, DC, lC, oC, aC, PC, AC) {
        this.jobs.set(DC, {
          sentAt: AC,
          receivedAt: 0,
          ahead: lC,
          inFlight: oC,
          mc: aC,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, lC), this.maxCapacity = Math.max(this.maxCapacity, aC);
        for (const LC of null !== (KC = this.pending.get(CC)) && void 0 !== KC ? KC : []) {
          var KC;
          PC.includes(LC.meshJobId) || (LC.meshJobId = DC)
        }
      }
      received(CC, DC, lC) {
        const oC = this.jobs.get(CC);
        void 0 !== oC && (this.roundTrips.push(lC - oC.sentAt), oC.receivedAt = lC, oC.jobMs = DC)
      }
      failed(CC) {
        this.jobs.delete(CC)
      }
      reassign(CC, DC, lC) {
        this.jobs.delete(DC);
        for (const aC of null !== (oC = this.pending.get(CC)) && void 0 !== oC ? oC : []) {
          var oC;
          aC.meshJobId === DC && (aC.meshJobId = lC)
        }
      }
      applied(CC, DC, lC) {
        const oC = this.jobs.get(DC);
        this.jobs.delete(DC), void 0 !== oC && this.show(CC, oC, lC, (CC => CC.meshJobId === DC))
      }
      emptied(CC, DC) {
        const lC = {
          sentAt: DC,
          receivedAt: DC,
          ahead: 0,
          inFlight: 0,
          mc: 0,
          jobMs: 0
        };
        this.show(CC, lC, DC, (() => !0))
      }
      show(CC, DC, lC, oC) {
        const aC = this.pending.get(CC);
        if (!aC) return;
        const PC = aC.filter((aC => !oC(aC) || (this.record(CC, aC.editAt, DC, lC), !1)));
        PC.length > 0 ? this.pending.set(CC, PC) : this.pending.delete(CC)
      }
      Pc(CC) {
        this.reported += CC, this === kC && this.reported >= AC && null !== QC && (QC(), QC = null)
      }
      record(CC, DC, lC, oC) {
        const aC = {
          totalMs: oC - DC,
          slotMs: lC.sentAt - DC,
          workerMs: lC.receivedAt - lC.sentAt,
          applyMs: oC - lC.receivedAt,
          ahead: lC.ahead,
          inFlight: lC.inFlight,
          mc: lC.mc,
          jobMs: lC.jobMs
        };
        if (this.edits[this.nextEdit] = aC, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(aC.totalMs), this.Pc(1), aC.totalMs < 100 || ++this.outliers > 5) return;
        const AC = CC => Math.round(CC);
        (0, PC.m)("remesh", `slow edit (${CC}) shown in ${AC(aC.totalMs)} ms: slot ${AC(aC.slotMs)}, worker ${AC(aC.workerMs)} (${aC.ahead} ahead, ${aC.inFlight}/${aC.mc} in flight; job ${AC(aC.jobMs)}), apply ${AC(aC.applyMs)}`)
      }
      summarise(CC) {
        const DC = (CC - this.windowStart) / 1e3;
        for (const [lC, oC] of this.pending) {
          const DC = oC.filter((DC => CC - DC.editAt <= 1e4));
          this.gaveUp += oC.length - DC.length, this.Pc(oC.length - DC.length), DC.length > 0 ? this.pending.set(lC, DC) : this.pending.delete(lC)
        }
        for (const [lC, oC] of this.jobs) CC - oC.sentAt > (oC.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(lC);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const CC = LC(this.roundTrips),
            lC = LC(this.windowEdits),
            oC = Math.max(0, this.outliers - 5);
          (0, PC.m)("remesh", `${Math.round(this.frames/DC)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,aC.c)(CC,.5))} max ${Math.round((0,aC.c)(CC,1))} ms | ${lC.length} edits shown, p50 ${Math.round((0,aC.c)(lC,.5))} max ${Math.round((0,aC.c)(lC,1))} ms${oC>0?`, ${oC} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = CC, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const CC = KC.map((CC => {
          const DC = LC(this.edits.map((DC => DC[CC])));
          return `${CC}: p50 ${Math.round((0,aC.c)(DC,.5))} p90 ${Math.round((0,aC.c)(DC,.9))} max ${Math.round((0,aC.c)(DC,1))}`
        }));
        return [`${this.edits.length} edits`, ...CC].join("\n")
      }
      dump() {
        const CC = this.edits.map((CC => KC.map((DC => Math.round(10 * CC[DC]) / 10)).join(",")));
        return [this.stats(), KC.join(","), ...CC].join("\n")
      }
    }
    class hC {
      constructor(CC, DC) {
        this.log = CC, this.sh = DC
      }
      edit(CC, DC, lC) {
        const [oC, aC, PC] = this.sh.Zc.ZaC(CC, DC, lC), AC = this.sh.Zc.wr.ur(oC, aC, PC);
        AC && AC.Er && this.log.edit(bC(oC, aC, PC), performance.now())
      }
      sent(CC, DC, lC, oC, aC) {
        this.log.sent(bC(CC.i, CC.j, CC.k), DC, lC, oC, aC, vC, performance.now())
      }
      received(CC) {
        this.log.received(CC.meshJobId, CC.jobMs, performance.now())
      }
      failed(CC) {
        this.log.failed(CC)
      }
      applied(CC, DC) {
        this.log.applied(bC(CC.i, CC.j, CC.k), DC, performance.now())
      }
    }
    let kC = null,
      QC = null,
      rC = !1,
      yC = null;

    function iC() {
      return new Promise((CC => {
        null !== kC && kC.reported >= AC ? CC() : QC = CC
      }))
    }

    function XC() {
      const CC = new cC;
      return kC = CC, (0, PC.j)("remesh", (() => CC.dump())), (0, PC.c)("remeshStats", (() => {
        console.log(CC.stats())
      })), rC || (rC = !0, (0, oC.e)((CC => {
        (0, PC.m)("remesh", CC)
      }), iC)), CC
    }

    function RC(CC) {
      const DC = XC();
      yC = new hC(DC, CC), CC.sZ.meshProbe = yC, CC.on("beforeRender", (() => {
        DC.frame(performance.now())
      }))
    }

    function EC(CC, DC, lC) {
      var oC;
      null === (oC = yC) || void 0 === oC || oC.edit(CC, DC, lC)
    }
  },
  35696: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    const oC = new Set(["chunkBorders"])
  },
  38862: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      e: () => oC
    });
    const oC = 3,
      aC = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  35903: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      d: () => aC,
      h: () => cC
    });
    var oC = lC(1811);

    function aC(CC) {
      var DC;
      return {
        ...KC.store,
        yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
      }
    }
    const PC = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      AC = {
        ...PC,
        radius: 33,
        target: [0, 3.9, 0]
      },
      KC = {
        player: PC,
        store: AC,
        showcase: {
          ...AC,
          target: [0, 1.9, 0]
        }
      };

    function LC(CC, DC) {
      CC instanceof Promise ? CC.then(DC).catch((CC => {
        console.error("Couldn't open the preview", CC)
      })) : DC(CC)
    }
    class vC {
      constructor(CC) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, LC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
        }))
      }
      show(CC) {
        var DC;
        this.view = CC, null === (DC = this.opened) || void 0 === DC || DC.show(CC)
      }
      resize(CC, DC) {
        var lC;
        this.size = {
          width: CC,
          height: DC
        }, null === (lC = this.opened) || void 0 === lC || lC.resize(CC, DC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    class bC {
      constructor(CC) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), LC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var CC, DC;
        return null !== (CC = null === (DC = this.opened) || void 0 === DC ? void 0 : DC.isReady()) && void 0 !== CC && CC
      }
      setCosmetic(CC, DC) {
        var lC;
        null === (lC = this.opened) || void 0 === lC || lC.setCosmetic(CC, DC)
      }
      setNametag(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.setNametag(CC)
      }
      playEmote(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.playEmote(CC)
      }
      setOrbit(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.setOrbit(CC)
      }
      resetCamera() {
        var CC;
        null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
      }
      async untilDrawn(CC) {
        var DC;
        await this.ready, await (null === (DC = this.opened) || void 0 === DC ? void 0 : DC.untilDrawn(CC))
      }
      resize() {
        for (var CC, DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        this.size = lC, null === (CC = this.opened) || void 0 === CC || CC.resize(...lC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    const cC = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(CC) {
        this.host = CC
      }
      setDefaultHost(CC) {
        this.makeDefault = CC
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(CC) {
        return new vC(this.current().openMob(CC))
      }
      openPet(CC) {
        return new vC(this.current().openPet(CC))
      }
      openMobLineup(CC) {
        return new vC(this.current().openMobLineup(CC))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(CC, DC) {
        return new bC(this.current().openCharacter(CC, DC))
      }
    }
  },
  6198: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC.k,
      g: () => aC,
      i: () => oC.u
    });
    var oC = lC(6206);
    const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
      strict: CC,
      program: DC
    })))))
  },
  41335: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      ShaderPackPage: () => LC,
      harnessShaderPackMode: () => hC,
      setHarnessUrlShaderPack: () => cC,
      shaderPackPage: () => bC
    });
    var oC = lC(125),
      aC = lC(46),
      PC = (lC(4968), lC(6198), lC(4965)),
      AC = lC(7893);
    lC(7869);
    const KC = {
      status: "none"
    };
    class LC {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
      }
      preload() {
        if (null === this.stored) {
          if ((0, PC.k)(oC.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), vC().then((CC => {
            CC && aC.i.removeItem(PC.e)
          })), this.stored;
          this.prefetchHint() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, PC.h)(oC.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const CC = await this.load();
        return "active" === CC.status ? CC.pack : null
      }
      load() {
        return this.pagePack ??= this.read().catch((CC => (console.error("Failed to load the shader pack", CC), KC))).then((CC => (this.resolved ??= CC, CC))), this.pagePack
      }
      hasNone() {
        var CC;
        return "none" === (null === (CC = this.resolved) || void 0 === CC ? void 0 : CC.status)
      }
      block(CC) {
        this.resolved = {
          status: "blocked",
          messageKey: CC,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      compiler() {
        return this.compiling ??= Promise.all([lC.e(92), lC.e(153), lC.e(159)]).then((() => lC(54607))).then((CC => (CC.prefetchCompiler(), CC))), this.compiling
      }
      async readStored() {
        const CC = await vC();
        return CC && this.compiler().then((CC => CC.reconcileHint())).catch((CC => {
          console.error("Failed to correct the shader pack hint", CC)
        })), CC
      }
      async read() {
        const CC = await this.preload();
        return CC ? (await this.compiler()).compilePagePack(CC) : KC
      }
    }
    async function vC() {
      if (!(0, PC.n)(oC.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const CC = await (0, AC.h)(!0);
        return CC || aC.i.setItem(PC.e, !1), CC
      } catch (CC) {
        return console.error("Failed to read the stored shader pack", CC), aC.i.removeItem(PC.e), null
      }
    }
    const bC = new LC;

    function cC(CC, DC) {}

    function hC() {
      return null
    }
  },
  41377: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => cC,
      f: () => hC
    });
    var oC = lC(191),
      aC = lC(216),
      PC = lC(1735),
      AC = lC(2033),
      KC = lC(1750),
      LC = lC(38623),
      vC = lC(748),
      bC = lC(41335);

    function cC(CC) {
      (0, AC.reportClientError)("matchmake_failed", CC, oC.k[oC.k.SHADER_PACK])
    }
    async function hC(CC, DC) {
      var lC;
      const oC = null === (lC = await bC.shaderPackPage.preload()) || void 0 === lC ? void 0 : lC.listing,
        AC = (0, LC.b)();
      oC && null !== AC && await KC.e.reportShaderPackSession(CC, {
        packId: oC.packId,
        sourceHash: oC.sourceHash,
        game: (0, PC.g)(DC, aC.E, "other"),
        playSessionId: AC,
        visitSessionId: (0, vC.getVisitSessionId)()
      })
    }
  },
  7893: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      h: () => PC
    });
    var oC = lC(46);
    const aC = "shaderPack";
    async function PC() {
      var CC;
      let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (CC = await oC.h.getItem(aC, DC)) && void 0 !== CC ? CC : null
    }
  },
  7869: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      loadShaderPackTextures: () => AC,
      shaderPackTextures: () => KC
    });
    var oC = lC(6206);
    let aC = null,
      PC = null;

    function AC() {
      return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: DC,
          textureNameToIndex: lC,
          textureAnimationData: PC
        } = CC;
        return aC ??= (0, oC.m)(lC, PC, DC), aC
      })), PC
    }

    function KC() {
      if (null === aC) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aC
    }
  },
  35755: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(1458);

    function aC() {
      var CC, DC;
      return null !== (CC = null === (DC = screen.orientation) || void 0 === DC ? void 0 : DC.type) && void 0 !== CC ? CC : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const PC = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && aC() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = aC(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, oC.sr)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const CC of this.resizers) CC()
          }
        }), 1e3)
      }
      heldSizer(CC) {
        let DC = !1;
        return () => {
          if (DC && this.isHeld()) return null;
          const lC = CC();
          return DC ||= null !== lC, lC
        }
      }
      onRelease(CC) {
        return this.resizers.add(CC), () => {
          this.resizers.delete(CC)
        }
      }
    }
  },
  10385: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      f: () => aC
    });
    let oC = Promise.resolve();

    function aC(CC) {
      oC = CC
    }

    function PC() {
      return oC
    }
  },
  43324: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      f: () => vC,
      g: () => LC
    });
    var oC = lC(2022);
    const aC = 33177600,
      PC = 3e4;
    let AC = !1;

    function KC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: KC = 1,
        type: LC = "image/png",
        quality: vC
      } = oC;
      return CC.Rc() ? AC ? Promise.reject(new Error("A screenshot is already being taken")) : (AC = !0, new Promise(((oC, bC) => {
        let cC, hC = 2,
          kC = null;
        const QC = () => {
          var DC;
          AC = !1, null === (DC = kC) || void 0 === DC || DC(), clearTimeout(cC);
          try {
            CC.restoreSize()
          } catch (lC) {
            console.error("A screenshot couldn't size the canvas back", lC)
          }
        };
        cC = setTimeout((() => {
          QC(), bC(new Error("No frame was drawn to capture"))
        }), PC);
        try {
          const oC = function(CC, DC, lC) {
            const oC = Math.max(1, CC),
              PC = Math.max(1, DC),
              AC = Math.min(1, lC / Math.max(oC, PC), Math.sqrt(aC / (oC * PC)));
            return {
              width: Math.max(1, Math.floor(oC * AC)),
              height: Math.max(1, Math.floor(PC * AC))
            }
          }(DC, lC, CC.maxTextureSize);
          CC.resize(oC.width, oC.height, KC * oC.width / Math.max(1, DC))
        } catch (rC) {
          return QC(), void bC(rC)
        }
        kC = CC.onFrameDrawn((() => {
          if (hC--, hC > 0) return;
          const {
            canvas: DC
          } = CC, lC = {
            width: DC.width,
            height: DC.height
          };
          try {
            "toBlob" in DC ? DC.toBlob((CC => {
              CC ? oC({
                blob: CC,
                ...lC
              }) : bC(new Error("The canvas gave no image"))
            }), LC, vC) : DC.convertToBlob({
              type: LC,
              quality: vC
            }).then((CC => {
              oC({
                blob: CC,
                ...lC
              })
            }), bC)
          } catch (rC) {
            bC(rC)
          } finally {
            QC()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function LC(CC) {
      return CC.Rc() ? new Promise(((DC, lC) => {
        let oC;
        const aC = CC.onFrameDrawn((() => {
          aC(), clearTimeout(oC), createImageBitmap(CC.canvas).then(DC, lC)
        }));
        oC = setTimeout((() => {
          aC(), lC(new Error("No frame was drawn to take"))
        }), PC)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function vC(CC, DC, lC) {
      try {
        const aC = await KC(CC, DC, lC);
        (0, oC.d)(aC.blob, `bloxd-screenshot-${aC.width}x${aC.height}-${Date.now()}.png`)
      } catch (aC) {
        console.error("Error taking screenshot:", aC)
      }
    }
  },
  39776: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    const oC = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  41278: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(368),
      aC = lC(157),
      PC = lC(46);

    function AC() {
      PC.i.setItem(oC.Hb, PC.i.getItem(oC.Hb) + 1), (0, aC.is99NightsCrazyGamesBundle)() && PC.i.setItem(oC.Fb, PC.i.getItem(oC.Fb) + 1)
    }
  },
  35722: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      g: () => aC
    });
    let oC = null;

    function aC() {
      oC = performance.now()
    }

    function PC() {
      return oC
    }
  },
  43234: (CC, DC, lC) => {
    lC.d(DC, {
      C: () => zC,
      D: () => qC,
      H: () => UC,
      J: () => eC,
      M: () => ZC,
      O: () => WC,
      P: () => HC,
      T: () => dC,
      d: () => mC,
      h: () => FC,
      k: () => BC,
      l: () => fC,
      o: () => sC,
      p: () => SC,
      t: () => tC,
      u: () => TC,
      y: () => IC,
      z: () => MC
    });
    var oC = lC(1642),
      aC = lC(29),
      PC = lC(1438),
      AC = lC(3533),
      KC = lC(5949),
      LC = lC(5912),
      vC = lC(4939);
    let bC, cC = !1,
      hC = !1,
      kC = !1,
      QC = !1;
    const rC = 1300,
      yC = 3e3;
    let iC = 0,
      XC = !1,
      RC = !1,
      EC = 0;
    const xC = 2;
    let nC = !1,
      wC = !1;
    const uC = new Set,
      jC = new Set;

    function SC() {
      return cC
    }

    function BC() {
      return RC
    }

    function sC() {
      return wC
    }

    function ZC() {
      return (0, PC.z)() && !wC
    }

    function UC(CC) {
      let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (CC !== wC) {
        wC = CC;
        for (const CC of [...jC]) CC(wC);
        DC && HC()
      }
    }

    function TC(CC) {
      return jC.add(CC), () => {
        jC.delete(CC)
      }
    }

    function dC() {
      (0, KC.h)(AC.v.Menu, (0, PC.z)() ? 0 : AC.v.Menu)
    }

    function MC() {
      RC = !1, EC = 0, dC(), HC()
    }

    function IC(CC) {
      return uC.add(CC), () => {
        uC.delete(CC)
      }
    }

    function eC(CC) {
      hC = !1, CC !== cC && (cC = CC, QC = !1, clearTimeout(bC), kC = !cC && nC, cC ? (XC = !1, RC = !1, EC = 0) : ZC() && !nC && (RC = !0), nC = !1, cC && !ZC() && gC(), YC(), kC && HC())
    }

    function qC(CC) {
      CC !== XC && (XC = CC, CC || HC())
    }

    function tC() {
      hC = !1, QC || !0 !== (0, vC.l)() || (QC = !0, clearTimeout(bC), bC = setTimeout(JC, rC))
    }

    function FC() {
      return (!hC || performance.now() - iC > yC) && (hC = (0, LC.F)().lockPointer(), iC = performance.now()), hC
    }

    function JC() {
      OC() && VC() && FC()
    }

    function OC() {
      return ZC() && !cC && !XC && !(0, oC.i)()
    }

    function VC() {
      return kC && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, vC.d)()
    }

    function HC() {
      ZC() ? OC() && !RC && VC() && FC() : cC && !nC && gC()
    }

    function WC() {
      RC ? (0, vC.h)() ? GC() : EC = xC : HC()
    }

    function mC() {
      EC > 0 && 0 === --EC && GC()
    }

    function fC() {
      EC = 0
    }

    function GC() {
      OC() && !0 === (0, vC.l)() && FC()
    }

    function gC() {
      nC = !0, (0, LC.F)().unlockPointer()
    }

    function zC() {
      hC = !1, kC = !1, QC = !1, clearTimeout(bC), XC = !1, RC = !1, EC = 0, nC = !1;
      const CC = cC;
      cC = !1, CC && YC()
    }

    function YC() {
      for (const CC of [...uC]) CC(cC);
      aC.h.zb("pointerLockUpdate", cC)
    }
  },
  43212: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => hC,
      g: () => KC,
      h: () => cC,
      l: () => vC,
      o: () => AC,
      s: () => bC,
      v: () => LC
    });
    let oC = null,
      aC = null,
      PC = null;

    function AC(CC) {
      oC = CC
    }

    function KC() {
      return oC
    }

    function LC(CC) {
      aC = CC
    }

    function vC() {
      return aC
    }

    function bC(CC) {
      PC = CC
    }

    function cC() {
      return PC
    }

    function hC() {
      var CC, DC;
      return !0 === (null === (CC = aC) || void 0 === CC || null === (DC = CC.currentViewer) || void 0 === DC ? void 0 : DC.inPlayback)
    }
  },
  43171: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => LC
    });
    var oC = lC(41939),
      aC = lC(38862);

    function PC(CC) {
      return {
        current: () => CC,
        watch: () => () => {}
      }
    }

    function AC() {}
    const KC = Object.freeze([0, 0, 0]),
      LC = {
        states: {
          health: PC({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: PC({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: PC({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: PC({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: PC({}),
          creativeVisibility: PC({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: PC(null),
          heldItemAim: PC({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: PC(!1),
          gliderBoostFuel: PC(0),
          flight: PC({
            canFly: !1,
            flying: !1
          }),
          crafting: PC({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: PC({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: PC({}),
          fullInventory: PC(!1),
          crosshairTarget: PC({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: PC(!0),
          freeCamera: PC({
            allowed: !1,
            movesFly: !1
          }),
          replay: PC(null),
          replayEdits: PC(null),
          replayRecorder: PC(aC.c),
          replayVideoExporting: PC(!1)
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
          selectHotbarSlot: AC,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: AC,
          setInventoryOpen: AC,
          changeIronChestPasskey: AC,
          dragReplayCamera: AC,
          applyTemporaryThirdPerson: AC,
          holdEmoteWheel: AC,
          recordFlyingMiddleText: AC,
          focusCrafting: AC,
          craftRecipe: () => ({
            jK: 0,
            LL: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: AC,
          setShopOpen: AC,
          buyShopItem: AC,
          lobbyManage: AC,
          sendChatMessage: () => !1,
          ignorePlayer: AC,
          reportPlayer: AC,
          reportWorldCodeChat: AC,
          requestDiscordReportKey: AC,
          reportLobbyOrGame: AC,
          playEmote: AC,
          updateMyCosmetic: AC,
          writeOnBoard: AC,
          writeBook: AC,
          writeNameTag: AC,
          setCustomLobbyBlock: AC,
          openIronChest: AC,
          sendCodeCollab: AC,
          clickCodeBlock: AC,
          bindCustomButtonKeys: AC,
          pressCustomButton: AC,
          moveReplayFreecam: AC,
          holdReplayFreecamVertical: AC,
          respawn: AC,
          wakeUp: AC,
          requestLeaderboard: AC,
          completeTask: AC,
          setServerCookie: AC,
          answerUiRequest: AC,
          chooseRewardedAd: AC,
          setCameraZoom: AC,
          setFreeCameraMovesFly: AC,
          setBlockHighlight: AC,
          setCrosshairInteractPrompt: AC,
          setLookSensitivity: AC,
          replayAction: AC,
          setReplayPlaying: AC,
          seekReplay: AC,
          setReplayCameraMode: AC,
          syncReplayCameraMode: AC,
          setReplayCameraKeyframe: AC,
          moveReplayCameraKeyframe: AC,
          deleteReplayCameraKeyframes: AC,
          setReplayPlaybackMark: AC,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: AC,
          exportReplayVideo: AC,
          toggleRecording: AC,
          saveClip: AC,
          setRecorderPrefs: AC,
          setReplayViewerOpen: AC
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => oC.b,
          worldCodeAiGameState: () => oC.c
        },
        lookups: {
          localPos: () => KC,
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
  43174: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      g: () => PC,
      i: () => aC
    });
    let oC = null;

    function aC(CC) {
      oC = CC
    }

    function PC(CC) {
      oC === CC && (oC = null)
    }

    function AC() {
      var CC;
      null === (CC = oC) || void 0 === CC || CC()
    }
  },
  38749: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => bC,
      d: () => hC,
      h: () => iC,
      j: () => vC
    });
    var oC = lC(22),
      aC = lC(3533),
      PC = lC(3541),
      AC = lC(3545),
      KC = lC(3691),
      LC = lC(29);

    function vC(CC, DC) {
      return (!(0, AC.c)() || 0 === CC && 0 === DC) && (0, PC.o)(aC.f.Joystick, 0, CC, DC, 0)
    }
    const bC = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function cC(CC) {
      return CC.classList.contains("TouchKeyHit") && kC() ? null : CC.firstElementChild
    }

    function hC(CC) {
      return CC.classList.contains("TouchKeyHit") && !CC.classList.contains("CanvasZone") ? {
        whole: !kC(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: QC(cC(CC))
      }
    }

    function kC() {
      return document.documentElement.classList.contains(KC.k)
    }

    function QC(CC) {
      return !(CC instanceof HTMLElement) || CC.offsetWidth <= 0 || CC.offsetHeight <= 0 ? null : {
        width: CC.offsetWidth,
        height: CC.offsetHeight
      }
    }

    function rC(CC, DC) {
      const lC = CC => Math.min(65535, Math.round(4 * CC));
      return (lC(CC) | lC(DC) << 16) >>> 0
    }

    function yC(CC) {
      return {
        x: CC.left + CC.width / 2,
        y: CC.top + CC.height / 2,
        radius: Math.min(CC.width, CC.height) / 2
      }
    }
    const iC = new class {
      constructor(CC) {
        this.write = CC, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        DC ? this.elements.set(CC, {
          element: DC,
          hidden: lC
        }) : this.elements.delete(CC), this.measureOne(CC)
      }
      measure() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = CC.left, this.canvasTop = CC.top;
        for (const DC of this.elements.keys()) this.measureOne(DC)
      }
      hitZone(CC, DC) {
        let lC = null,
          oC = 1;
        for (const aC of this.elements.keys()) {
          const PC = this.shown(aC);
          if (!PC) continue;
          const {
            rect: AC,
            element: KC
          } = PC, LC = yC(AC), vC = Math.max(0, AC.width / 2 - LC.radius), bC = Math.max(0, AC.height / 2 - LC.radius), hC = Math.max(0, Math.abs(CC - LC.x) - vC), kC = Math.max(0, Math.abs(DC - LC.y) - bC), rC = KC.firstElementChild;
          let iC = Math.hypot(hC, kC) / LC.radius;
          const XC = QC(cC(KC));
          XC && (iC = Math.min(iC, Math.max(2 * Math.abs(CC - LC.x) / XC.width, 2 * Math.abs(DC - LC.y) / XC.height))), iC < oC && (lC = {
            code: aC,
            element: KC,
            key: rC,
            ...LC
          }, oC = iC)
        }
        return lC
      }
      measureOne(CC) {
        const DC = this.shown(CC);
        if (!DC) return void this.write(aC.f.TouchZone, CC, 0, 0, 0);
        const {
          rect: lC,
          element: oC
        } = DC, PC = yC(lC);
        this.write(aC.f.TouchZone, CC, PC.x - this.canvasLeft, PC.y - this.canvasTop, rC(lC.width, lC.height));
        const AC = QC(cC(oC));
        this.write(aC.f.TouchZone, 256 | CC, 0, 0, AC ? rC(AC.width, AC.height) : 0)
      }
      shown(CC) {
        const DC = this.elements.get(CC),
          lC = oC.e.get("worldPanelHud");
        if (!DC || DC.hidden || "none" === lC) return null;
        const aC = DC.element.getBoundingClientRect();
        return aC.width <= 0 || aC.height <= 0 ? null : {
          rect: aC,
          element: DC.element
        }
      }
    }(PC.o);
    (0, LC.j)(KC.f, (() => {
      iC.measure()
    }))
  },
  43220: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC,
      f: () => vC
    });
    var oC = lC(43223),
      aC = lC(41170),
      PC = lC(38617),
      AC = lC(38179),
      KC = lC(38320);
    const LC = oC.e.timeForPlayerToConnect - 1e4;
    async function vC(CC, DC, lC, oC) {
      let LC;
      try {
        LC = await CC.getTrafficCode()
      } catch (QC) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", QC), new KC.C(QC)
      }
      const {
        gameNameWithVariation: vC,
        lobbyName: bC
      } = DC, cC = () => {
        const DC = (0, PC.g)(CC, vC, bC, LC, (CC => {
          var DC;
          return null !== (DC = null === lC || void 0 === lC ? void 0 : lC.isUsingCustomGameTexturePack(CC)) && void 0 !== DC && DC
        }));
        DC.joinOptions.wasmClient = !0;
        const aC = (0, AC.E)();
        return null !== aC && (DC.joinOptions.renderBackend = aC), DC.joinOptions.joinAdHold = oC, DC
      }, {
        roomName: hC,
        joinOptions: kC
      } = cC();
      return {
        endpoint: DC.endpoint,
        roomName: hC,
        joinOptions: kC,
        session: {
          gameNameWithVariation: vC,
          lobbyName: bC,
          playerDbId: CC.whamm
        },
        optionsAfterRefusal: async DC => await (0, aC.c)(CC, DC) ? cC().joinOptions : null
      }
    }
  },
  6228: (CC, DC, lC) => {
    function oC(CC, DC) {
      return aC(CC, DC)
    }

    function aC(CC, DC) {
      if (CC === DC) return !0;
      if ("object" !== typeof CC || "object" !== typeof DC || null === CC || null === DC || Array.isArray(CC) !== Array.isArray(DC)) return !1;
      const lC = CC,
        oC = DC,
        PC = Object.keys(lC);
      return PC.length === Object.keys(oC).length && PC.every((CC => Object.prototype.hasOwnProperty.call(oC, CC) && aC(lC[CC], oC[CC])))
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  43265: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => nC,
      h: () => EC,
      l: () => rC,
      n: () => QC
    });
    var oC = lC(2096),
      aC = lC(1331),
      PC = lC(41161),
      AC = lC(38277),
      KC = lC(38334),
      LC = lC(38320);
    const vC = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      bC = 3,
      cC = [500, 1500];

    function hC(CC) {
      const DC = new URL(CC);
      return {
        secure: "https:" === DC.protocol || "wss:" === DC.protocol,
        host: DC.host,
        pathname: DC.pathname.replace(/\/+$/, ""),
        search: DC.searchParams.toString()
      }
    }

    function kC(CC, DC, lC) {
      const {
        secure: oC,
        host: aC,
        pathname: PC,
        search: AC
      } = hC(CC);
      return `${oC?"https":"http"}://${aC}${PC}/matchmake/${DC}/${encodeURIComponent(lC)}${AC?`?${AC}`:""}`
    }

    function QC(CC, DC) {
      var lC;
      const oC = null !== (lC = DC.protocol) && void 0 !== lC ? lC : "ws";
      if ("ws" !== oC) throw new Error(`seat reservation asks for the ${oC} transport`);
      const {
        secure: aC,
        host: PC,
        pathname: AC,
        search: KC
      } = hC(CC), LC = new URLSearchParams(KC);
      LC.append("sessionId", DC.sessionId), DC.reconnectionToken && LC.append("reconnectionToken", DC.reconnectionToken);
      return `${aC?"wss":"ws"}://${DC.room.publicAddress||`${PC}${AC}`}/${DC.room.processId}/${DC.room.roomId}?${LC.toString()}`
    }
    async function rC(CC, DC, lC) {
      var KC;
      let vC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const hC = null !== (KC = vC.sleep) && void 0 !== KC ? KC : oC.b,
        QC = new aC.e(vC.signal),
        rC = new AC.c((() => {
          (0, aC.l)(QC.controller, new AC.d("seat"))
        })),
        {
          signal: RC
        } = QC;
      try {
        const oC = await (0, PC.d)((() => async function(CC, DC, lC, oC) {
          var PC;
          const {
            signal: AC,
            sleep: KC
          } = oC, vC = kC(CC, "joinOrCreate", DC), hC = JSON.stringify(lC);
          let QC = null;
          for (let kC = 0; kC < bC; kC++) {
            var rC;
            if (kC > 0) await KC(null !== (rC = cC[kC - 1]) && void 0 !== rC ? rC : 1500, AC);
            let CC;
            (0, aC.s)(AC);
            try {
              CC = await iC(vC, hC, oC)
            } catch (RC) {
              (0, aC.s)(AC), QC = yC(RC);
              continue
            }
            const {
              response: DC,
              answer: lC,
              refusal: PC,
              lost: bC
            } = CC;
            if (null === bC) {
              if (null !== PC) throw XC(PC, lC);
              if (DC.ok && null !== lC && wC(lC)) return lC;
              QC = new LC.y(`seat request answered HTTP ${DC.status}${null===lC?" without JSON":" without a seat"}`, !1, void 0, DC.status)
            } else QC = yC(bC.error)
          }
          throw null !== (PC = QC) && void 0 !== PC ? PC : new LC.y("seat request made no attempt", !1)
        }(CC, DC, lC, {
          ...vC,
          signal: RC,
          sleep: hC
        })), RC, hC);
        return rC.answered(), oC
      } finally {
        rC.stop(), QC.unfollow()
      }
    }

    function yC(CC) {
      return new LC.y(CC instanceof Error ? CC.message : String(CC), !0, CC)
    }
    async function iC(CC, DC, lC) {
      var oC;
      const {
        signal: PC
      } = lC, AC = null !== (oC = lC.fetch) && void 0 !== oC ? oC : fetch, KC = await AC(CC, {
        method: "POST",
        headers: {
          ...vC,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: DC,
        credentials: "include",
        signal: PC
      }), {
        answer: LC,
        lost: bC
      } = await async function(CC) {
        try {
          const DC = await CC.json();
          return {
            answer: "object" === typeof DC && null !== DC ? DC : null,
            lost: null
          }
        } catch (DC) {
          return {
            answer: null,
            lost: DC instanceof SyntaxError ? null : {
              error: DC
            }
          }
        }
      }(KC), cC = null !== LC && "string" === typeof LC.error ? LC.error : null;
      var hC;
      null !== cC && (null === (hC = lC.onRefusal) || void 0 === hC || hC.call(lC));
      return (0, aC.s)(PC), {
        response: KC,
        answer: LC,
        refusal: cC,
        lost: bC
      }
    }

    function XC(CC, DC) {
      return new LC.q(CC, "number" === typeof(null === DC || void 0 === DC ? void 0 : DC.code) ? DC.code : 0, (0, KC.m)(CC).text)
    }
    class RC extends Error {
      constructor(CC, DC) {
        super(CC), this.code = DC, this.name = "SeatHttpError"
      }
    }
    async function EC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: aC,
        answer: PC,
        refusal: AC,
        lost: KC
      } = await iC(kC(CC, "reconnect", DC), JSON.stringify({
        reconnectionToken: lC
      }), oC);
      if (null !== KC) throw KC.error;
      if (!aC.ok) {
        const CC = null !== PC && "number" === typeof PC.code && 0 !== PC.code ? PC.code : aC.status;
        throw new RC(`the seat's reconnect was refused: ${null!==AC&&void 0!==AC?AC:`HTTP ${aC.status}`}`, CC)
      }
      if (null !== AC) throw XC(AC, PC);
      if (null === PC || !wC(PC)) throw new Error("the seat's reconnect answered " + (null === PC ? "without JSON" : "without a seat"));
      return {
        ...PC,
        reconnectionToken: lC
      }
    }
    const xC = 10;

    function nC(CC) {
      if (CC.byteLength < 2 || CC[0] !== xC) return null;
      const DC = 2 + CC[1];
      return DC > CC.byteLength ? null : (new TextDecoder).decode(CC.subarray(2, DC))
    }

    function wC(CC) {
      const DC = CC.room;
      return "string" === typeof CC.sessionId && "object" === typeof DC && null !== DC && "string" === typeof DC.roomId && "string" === typeof DC.processId && "string" === typeof DC.name
    }
  },
  43111: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => EC,
      D: () => xC,
      H: () => yC,
      I: () => SC,
      J: () => TC,
      K: () => QC,
      N: () => MC,
      R: () => XC,
      U: () => iC,
      X: () => RC,
      Y: () => nC,
      b: () => aC,
      c: () => dC,
      f: () => UC,
      h: () => kC,
      k: () => rC,
      m: () => sC,
      p: () => uC,
      t: () => BC,
      u: () => jC,
      w: () => wC,
      y: () => ZC
    });
    var oC = lC(3153);
    const aC = {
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

    function PC(CC, DC) {
      return !ArrayBuffer.isView(CC) || CC instanceof DataView ? Array.isArray(CC) ? CC.map((CC => DC(CC))) : CC : Array.from(CC, (CC => DC(CC)))
    }

    function AC(CC) {
      if ("string" !== typeof CC) return CC;
      for (let DC = 0; DC < CC.length; DC++) {
        const lC = CC.charCodeAt(DC);
        if (lC >= 55296 && lC <= 57343) return LC.decode(KC.encode(CC))
      }
      return CC
    }
    const KC = new TextEncoder,
      LC = new TextDecoder;

    function vC(CC) {
      return CC
    }
    let bC;

    function cC(CC) {
      return null === CC || "object" !== typeof CC ? CC : [AC(CC.policy), AC(CC.kA)]
    }

    function hC(CC) {
      return null === CC || "object" !== typeof CC ? CC : [PC(CC.RC, vC), PC(CC.qA, vC)]
    }

    function kC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.IA), AC(DC.eA)];
      var DC
    }

    function QC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [DC.id, DC.PL];
      var DC
    }

    function rC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [DC.pC, AC(DC.CD), DC.DD, AC(DC.aD), DC.LD, DC.vD, DC.SK, AC(DC.BK), AC(DC.sK)];
      var DC
    }

    function yC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [PC(DC.EK, vC), DC.xK];
      var DC
    }

    function iC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [PC(DC.XA, (CC => AC(CC))), AC(DC.RA), DC.EA];
      var DC
    }

    function XC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [PC(DC.bK, vC), AC(DC.cK), AC(DC.hK), DC.kK];
      var DC
    }

    function RC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.BD), AC(DC.sD)];
      var DC
    }

    function EC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.cA)];
      var DC
    }

    function xC(CC) {
      return AC(CC)
    }

    function nC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.nL), AC(DC.wL), AC(DC.policy), AC(DC.kA), PC(DC.uL, (CC => AC(CC)))];
      var DC
    }

    function wC(CC) {
      return cC(CC)
    }

    function uC(CC) {
      return cC(CC)
    }

    function jC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.nK)];
      var DC
    }

    function SC(CC) {
      return CC
    }

    function BC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.OA), AC(DC.VA)];
      var DC
    }

    function sC(CC) {
      return AC(CC)
    }

    function ZC(CC) {
      return hC(CC)
    }

    function UC(CC) {
      return hC(CC)
    }

    function TC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.WK)];
      var DC
    }

    function dC(CC) {
      return (bC ??= (0, oC.h)().map((CC => CC.name)), bC).map((DC => {
        return "string" === typeof(lC = CC[DC]) ? AC(lC) : PC(lC, vC);
        var lC
      }))
    }

    function MC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [DC.iL, DC.XL, DC.RL];
      var DC
    }
  },
  6222: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      d: () => KC
    });
    var oC = lC(2479),
      aC = lC(6228);
    let PC = null;

    function AC(CC) {
      PC = {
        pack: CC.metaData.id === oC.b ? null : CC
      }
    }

    function KC(CC) {
      return !(null === PC || !(0, aC.e)(PC.pack, CC)) && (PC = null, !0)
    }
  },
  35663: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      f: () => oC
    });
    const oC = "bloxd-wasm-joined",
      aC = "bloxd-wasm-first-view"
  },
  43210: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      followPageUiPack: () => Ch,
      loadGameAheadOfCode: () => fv,
      packForGame: () => pc,
      playWasmGame: () => hh,
      prefetchWasmPreviews: () => tv,
      setGamePackConfirm: () => oc,
      startWasmPlay: () => Ph,
      startWasmPreviews: () => qv
    });
    var oC = lC(226),
      aC = lC(1378),
      PC = lC(191),
      AC = lC(41185),
      KC = lC(2215),
      LC = lC(29),
      vC = lC(5786),
      bC = lC(1523),
      cC = lC(1980),
      hC = lC(1541),
      kC = lC(35948),
      QC = lC(1450),
      rC = lC(10385),
      yC = lC(216),
      iC = lC(4156),
      XC = lC(2088),
      RC = lC(4194);
    let EC = null,
      xC = null,
      nC = null,
      wC = !1,
      uC = "previews",
      jC = null,
      SC = !1,
      BC = 0;

    function sC(CC) {
      uC = CC
    }

    function ZC(CC) {
      var DC;
      const lC = CC instanceof Error ? CC.name : null;
      return null !== (DC = yC.c.find((CC => CC === lC))) && void 0 !== DC ? DC : "other"
    }

    function UC() {
      EC ??= performance.now()
    }

    function TC(CC) {
      xC ??= performance.now(), jC = CC, BC > 0 && dC()
    }

    function dC() {
      null !== xC && null !== jC && (0, QC.F)("wasm_loaded", xC, `${jC}:${(0,iC.o)()}`)
    }
    const MC = {
      ready: () => {
        XC.b.markAdmissionAwaited()
      },
      adEnded: () => {
        XC.b.markJoinAdEnded()
      },
      admitted: () => {
        XC.b.markAdmitted()
      }
    };
    var IC = lC(41377),
      eC = lC(41278),
      qC = lC(38623),
      tC = lC(1750),
      FC = lC(41161),
      JC = lC(10335),
      OC = lC(38277),
      VC = lC(43212),
      HC = lC(5912),
      WC = lC(38313),
      mC = lC(43171),
      fC = lC(43111);
    const GC = {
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

    function gC(CC) {
      const DC = {
        ...mC.c[CC]
      };
      for (const lC of Object.keys(GC[CC])) delete DC[lC];
      return DC
    }

    function zC() {
      var CC, DC;
      return null === (CC = null === (DC = (0, WC.h)()) || void 0 === DC ? void 0 : DC.localPlayerAlive()) || void 0 === CC || CC
    }

    function YC() {
      var CC, DC;
      return null !== (CC = null === (DC = (0, WC.h)()) || void 0 === DC ? void 0 : DC.localDeaths()) && void 0 !== CC ? CC : null
    }
    const NC = {
        current: zC,
        watch: CC => {
          let DC = zC(),
            lC = YC();
          return (0, HC.v)((() => {
            const oC = zC(),
              aC = YC(),
              PC = null !== aC && null !== lC && aC !== lC;
            lC = aC, PC ? (DC || CC(!0), CC(!1), oC && CC(!0), DC = oC) : oC !== DC && (DC = oC, CC(oC))
          }))
        }
      },
      pC = {
        states: {
          ...gC("states"),
          localPlayerAlive: NC
        },
        events: {
          ...gC("events"),
          localPlayerAliveSet: {
            watch: NC.watch
          }
        },
        commands: {
          ...gC("commands"),
          respawn: () => {
            var CC;
            null === (CC = (0, WC.h)()) || void 0 === CC || CC.respawn()
          },
          playEmote: CC => {
            var DC;
            null === (DC = (0, WC.h)()) || void 0 === DC || DC.send(fC.b.PlayEmote, (0, fC.B)({
              cA: CC
            }))
          },
          applyTemporaryThirdPerson: CC => {
            var DC;
            let {
              durationMs: lC
            } = CC;
            null === (DC = (0, WC.h)()) || void 0 === DC || DC.thirdPersonFor(lC)
          },
          bindCustomButtonKeys: CC => {
            var DC;
            null === (DC = (0, WC.h)()) || void 0 === DC || DC.bindCustomButtonKeys(CC)
          },
          pressCustomButton: CC => {
            var DC;
            let {
              id: lC,
              down: oC
            } = CC;
            null === (DC = (0, WC.h)()) || void 0 === DC || DC.pressCustomButton(lC, oC)
          },
          setLookSensitivity: () => {},
          wakeUp: CC => {
            const DC = (0, fC.J)({
                WK: CC
              }),
              lC = () => {
                const CC = (0, WC.h)();
                return !(null !== CC && void 0 !== CC && CC.isSessionLive) || CC.send(fC.b.StopSleeping, DC)
              };
            if (!lC()) {
              const CC = (0, HC.v)((() => {
                lC() && CC()
              }))
            }
          },
          setCameraZoom: CC => {
            var DC;
            null === (DC = (0, WC.h)()) || void 0 === DC || DC.setCameraZoom(CC)
          }
        },
        queries: gC("queries"),
        lookups: {
          ...gC("lookups"),
          cameraZoom: () => {
            var CC, DC;
            return null !== (CC = null === (DC = (0, WC.h)()) || void 0 === DC ? void 0 : DC.cameraZoom()) && void 0 !== CC ? CC : 0
          }
        }
      };
    var CD = lC(38334),
      DD = lC(38320),
      lD = lC(38323),
      oD = lC(43220),
      aD = lC(1393),
      PD = lC(137),
      AD = lC(5573),
      KD = lC(2611),
      LD = lC(1278);
    const vD = {
      Hb: () => (0, aD.f)(),
      inbuiltOverwritten: () => AD.i,
      reflectApplyHit: () => LD.b,
      definerHit: () => PD.currentUrl.c,
      emitReplaced: () => (0, LC.d)(),
      confirmMesh: () => (0, KD.c)(),
      confirmMeshHitStack: () => (0, KD.g)()
    };
    var bD = lC(38337),
      cD = lC(43231);
    var hD = lC(22),
      kD = lC(2220),
      QD = lC(2282),
      rD = lC(1887),
      yD = lC(2329),
      iD = lC(1312),
      XD = lC(1386),
      RD = lC(38156);

    function ED() {
      return XD.e.get().getCurrentLanguageCode()
    }

    function xD(CC) {
      const DC = () => {
        CC({
          translate: (CC, DC) => (0, iD.w)(ED(), CC, DC),
          keyBindingText: CC => {
            const DC = (0, QD.u)(CC, hD.e.get("isTouchScreen"));
            return null !== DC ? (0, iD.A)(ED(), DC.translationKey, DC.params) : (0, QD.n)((0, QD.q)(CC))
          },
          isFriend: yD.e,
          hiddenNames: kD.e.shown,
          loadsFontRest: (0, RD.d)(ED())
        })
      };
      let lC = !1;
      const oC = () => {
          const CC = ED();
          (0, iD.n)(CC).then((() => {
            lC || CC !== ED() || DC()
          }))
        },
        aC = () => rD.d.getSocialState().friends.map((CC => CC.name.toLowerCase())).sort().join(" ");
      let PC = aC();
      DC(), oC();
      const AC = [(0, XD.i)((() => {
        DC(), oC()
      })), (0, LC.j)("customBindingsChanged", DC), (0, LC.j)("appManagerUpdated|isTouchScreen", DC), (0, yD.d)((() => {
        const CC = aC();
        CC !== PC && (PC = CC, DC())
      })), kD.e.subscribe(DC)];
      return () => {
        lC = !0;
        for (const CC of AC) CC()
      }
    }
    var nD = lC(1319),
      wD = lC(5494),
      uD = lC(38369);
    const jD = {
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
      wasmScreens: nD.wasmScreens
    };
    let SD = null;

    function BD(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === SD ? function(CC) {
        var DC, lC;
        let oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [aC, PC] = CC.split(":"), AC = null !== (DC = null === (lC = jD[aC]) || void 0 === lC ? void 0 : lC[PC]) && void 0 !== DC ? DC : CC;
        return AC.replace(/\{\{(\w+)\}\}/g, ((CC, DC) => {
          var lC;
          return null !== (lC = oC[DC]) && void 0 !== lC ? lC : CC
        }))
      }(CC, DC) : SD(CC, DC)
    }

    function sD(CC, DC) {
      (0, wD.d)();
      const lC = document.createElement("div");
      lC.setAttribute("role", "alertdialog"), lC.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const oC = document.createElement("div");
      oC.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const aC = document.createElement("h2");
      aC.textContent = BD(CC.title);
      const PC = document.createElement("p");
      if (PC.textContent = BD(CC.help, CC.helpValues), PC.style.whiteSpace = "pre-line", oC.append(aC, PC), CC.discordLink) {
        const CC = document.createElement("a");
        CC.href = uD.b, CC.target = "_blank", CC.rel = "noreferrer", CC.style.color = "#8ab4ff", CC.textContent = BD("wasmScreens:reportOnDiscord"), oC.append(CC)
      }
      const AC = document.createElement("div");
      return AC.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", oC.append(AC), lC.append(oC), document.body.append(lC), new Promise((oC => {
        const aC = CC => {
            null === DC || void 0 === DC || DC.removeEventListener("abort", PC), lC.remove(), oC(CC)
          },
          PC = () => {
            aC(!1)
          };
        null === DC || void 0 === DC || DC.addEventListener("abort", PC, {
          once: !0
        });
        const KC = (CC, DC) => {
          const lC = document.createElement("button");
          lC.textContent = BD(CC), lC.style.cssText = "padding:0.5rem 1.25rem;font:inherit", lC.addEventListener("click", (() => {
            aC(DC)
          })), AC.append(lC)
        };
        null !== CC.cancel && KC(CC.cancel, !1), KC(CC.confirm, !0)
      }))
    }
    var ZD = lC(10321),
      UD = lC(710),
      TD = lC(1180),
      dD = lC(2243),
      MD = lC(368),
      ID = lC(2567),
      eD = lC(38019),
      qD = lC(2571),
      tD = lC(40863),
      FD = lC(5801),
      JD = lC(43191),
      OD = lC(775),
      VD = lC(728),
      HD = lC(766),
      WD = lC(4215),
      mD = lC(2238),
      fD = lC(2617),
      GD = lC(4731);
    let gD = null;
    var zD = lC(1321),
      YD = lC(1331),
      ND = lC(2096),
      pD = lC(5414),
      Cl = lC(5477),
      Dl = lC(4956),
      ll = lC(72),
      ol = lC(361),
      al = lC(359),
      Pl = lC(35722),
      Al = lC(346),
      Kl = lC(43234),
      Ll = lC(5920),
      vl = lC(5434);
    var bl = lC(5448),
      cl = lC(46);

    function hl(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var lC;
        const oC = DC(),
          aC = CC ? oC.getContext("webgl") : oC.getContext("webgl2");
        return null !== aC && (null === (lC = aC.getExtension("WEBGL_lose_context")) || void 0 === lC || lC.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var kl = lC(1907);
    var Ql = lC(39776),
      rl = lC(43240);
    class yl {
      constructor(CC, DC, lC) {
        this.showView = CC, this.holdForAd = DC, this.render = lC
      }
      pointerUnlockRequestsChanged() {
        (0, Kl.z)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, Kl.p)())
        }]
      }
      setGameViewShown(CC) {
        this.showView(CC)
      }
      setGameView(CC) {
        (0, rl.n)(CC)
      }
      videoAdHold(CC, DC) {
        this.holdForAd(CC, DC)
      }
      gameRender() {
        return this.render()
      }
    }
    class il {
      leave(CC) {
        ! function(CC) {
          if (null !== (0, hC.e)().websocketUrl) try {
            (0, HC.F)().leaveGame(CC)
          } finally {
            (0, hC.r)({
              websocketUrl: null
            })
          }
        }(CC)
      }
      isReplay() {
        return !1
      }
    }
    class Xl {
      constructor(CC) {
        this.workMs = CC
      }
      watchFrameStarts(CC) {
        return (0, HC.p)(CC)
      }
      watchFrames(CC) {
        return (0, HC.m)(CC)
      }
      watchTicks(CC) {
        return (0, HC.v)(CC)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Rl = lC(38373),
      El = lC(1550),
      xl = lC(43247);

    function nl(CC) {
      return CC >= 0 ? Math.min(1, CC) : 0
    }

    function wl(CC, DC) {
      const {
        fade: lC
      } = CC;
      return null === lC || DC - lC.at >= lC.ms ? CC.volume : lC.from + (CC.volume - lC.from) * Math.max(0, (DC - lC.at) / lC.ms)
    }

    function ul(CC) {
      const DC = Object.entries(CC),
        lC = new Uint32Array(DC.length);
      let oC = 0;
      for (const [AC, [, KC]] of DC.entries()) lC[AC] = KC.length, oC += KC.length;
      const aC = new Float64Array(3 * oC);
      let PC = 0;
      for (const [, AC] of DC)
        for (const CC of AC) aC.set(CC, PC), PC += 3;
      return {
        blocks: DC.map((CC => {
          let [DC] = CC;
          return DC
        })).join("\0"),
        counts: lC,
        values: aC
      }
    }
    class jl {
      constructor(CC, DC) {
        this.core = CC, this.warn = DC, this.latest = 0
      }
      async feed() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sl;
        const DC = ++this.latest;
        let lC;
        try {
          lC = await CC()
        } catch (oC) {
          return void(this.core.isStopped || DC !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", oC))
        }
        DC === this.latest && (this.core.setBlockColours(lC) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Sl() {
      return ul((await lC.e(239).then((() => lC(36008)))).averageColors)
    }
    var Bl = lC(5928),
      sl = lC(5932),
      Zl = lC(38286),
      Ul = lC(4688),
      Tl = lC(37977),
      dl = lC(38254),
      Ml = lC(693),
      Il = lC(39108),
      el = lC(684),
      ql = lC(382),
      tl = lC(38202);
    const Fl = [3e4, 12e4, 3e5];
    class Jl extends Error {}
    const Ol = {
      mobTypes: Ml.m,
      vehicleTypes: Il.c,
      mobAiStates: Ml.k,
      playerPoses: el.r
    };
    var Vl = lC(38188),
      Hl = lC(38213),
      Wl = lC(38282),
      ml = lC(1458),
      fl = lC(4150),
      Gl = lC(43255),
      gl = lC(43260),
      zl = lC(2636),
      Yl = lC(41146),
      Nl = lC(5949),
      pl = lC(3533);
    const Co = pl.v.KeysDisabled | pl.v.LookFrozen | pl.v.ClicksSuppressed,
      Do = zl.j;
    var oo = (0, gl.e)("resumingConn");
    class ao {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = CC, this.now = DC, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, oo, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Yl.e({
          reconnect: CC => this.reconnect(CC),
          isLive: () => CC.isLive(),
          onReconnected: DC => {
            this.landed = DC, CC.onReconnected(DC), this.landIfResumed()
          },
          onGaveUp: (DC, lC) => {
            this.abortAttempt(), CC.onGaveUp(DC, lC)
          },
          freeze: DC => {
            CC.vJ(DC), (0, Nl.h)(Co, DC ? Co : 0, "reconnectFreeze")
          },
          releaseSeat: CC => {
            this.releaseSeat(CC)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Gl.d)(this, oo)[oo]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(CC) {
        let {
          conn: DC,
          graceMs: lC,
          sessionBased: oC,
          replayOffer: aC
        } = CC;
        this.session.onInitialInfo(lC, oC), this.isResuming() && (this.initialInfoConn = DC, this.initialInfoOffer = aC, this.landIfResumed())
      }
      onResumeComplete(CC) {
        0 !== CC && (CC === (0, Gl.d)(this, oo)[oo] ? ((0, Gl.d)(this, oo)[oo] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = CC))
      }
      onDropped(CC) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Gl.d)(this, oo)[oo] = 0, this.session.onConnectionLost(CC)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Gl.d)(this, oo)[oo] = 0, this.session.end()
      }
      reconnect(CC) {
        const DC = this.attempt;
        if (null !== DC && this.awaitingJoinRoom(DC)) return DC.result;
        this.abortAttempt();
        const lC = new AbortController,
          oC = this.drops,
          aC = {
            attachedAt: null
          },
          PC = this.shell.reconnect(CC, lC.signal, (() => {
            aC.attachedAt = this.now()
          })).then((CC => {
            if (this.clearAttempt(AC), this.drops !== oC) throw new Error("the resumed room dropped before its attempt settled");
            return CC
          }), (CC => {
            throw this.clearAttempt(AC), CC
          })),
          AC = {
            abort: lC,
            socket: aC,
            result: PC
          };
        return this.attempt = AC, PC
      }
      clearAttempt(CC) {
        this.attempt === CC && (this.attempt = null)
      }
      abortAttempt() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const DC = this.attempt;
        this.attempt = null, null === DC || void 0 === DC || DC.abort.abort(CC)
      }
      awaitingJoinRoom(CC) {
        const DC = CC.socket.attachedAt;
        return null !== DC && this.now() - DC < Do
      }
      releaseSeat(CC) {
        const DC = this.attempt,
          lC = null !== DC && this.awaitingJoinRoom(DC);
        this.abortAttempt(new DD.w), lC || this.shell.releaseSeat(CC)
      }
      landIfResumed() {
        const CC = this.landed;
        if (null !== CC && CC.conn === this.initialInfoConn) {
          const DC = this.initialInfoOffer && this.completedEarlyConn !== CC.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !DC) return void this.session.onResumed();
          (0, Gl.d)(this, oo)[oo] = CC.conn, this.session.onResuming()
        }
      }
    }
    var Po = lC(41153),
      Ao = lC(43265),
      Ko = lC(38229),
      Lo = lC(38221),
      vo = lC(2479),
      bo = lC(2178),
      co = lC(5291),
      ho = lC(38257),
      ko = lC(6222);

    function Qo(CC) {
      let {
        pack: DC,
        gameSource: lC
      } = CC;
      if (null !== lC && "" !== lC) return `game:${lC}`;
      if (null === DC) return "default";
      const {
        id: oC,
        version: aC
      } = DC.metaData;
      if (oC !== vo.p.CUSTOM) return `${oC}@${aC}`;
      const PC = [];
      for (const AC of [DC.textureOverrides, DC.modelOverrides, DC.animations])
        for (const [CC, DC] of Object.entries(null !== AC && void 0 !== AC ? AC : {})) PC.push(`${CC}:${DC.length}`);
      return `${oC}:${(0,bo.A)(PC.join())}`
    }
    var ro = lC(5466),
      yo = lC(4711),
      io = lC(43269),
      Xo = lC(732),
      Ro = lC(4713),
      Eo = lC(125),
      xo = lC(4264),
      no = lC(4232),
      wo = lC(4249),
      uo = lC(4237),
      jo = lC(5551),
      So = lC(5302),
      Bo = lC(38309),
      so = lC(38305);
    var Zo = lC(4930),
      Uo = lC(3541),
      To = lC(1885),
      Mo = lC(1920),
      Io = lC(1438),
      eo = lC(789),
      qo = lC(141),
      to = lC(328),
      Fo = lC(41178),
      Jo = lC(3545),
      Oo = lC(5943),
      Vo = lC(4101),
      Ho = lC(43271);
    const Wo = 1e3 / 72,
      mo = 1e3,
      fo = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Go = null,
      go = !1;

    function zo(CC, DC) {
      if (!go) return;
      null !== Go && Go[DC ? "lookStamps" : "pressStamps"]++;
      const lC = DC ? "look" : "press";
      CC < fo[lC] && (fo[lC] = CC)
    }

    function Yo(CC, DC, lC, oC) {
      if ("mid_frames" !== DC) return CC;
      const {
        parts: aC,
        overridden: PC
      } = (0, uo.k)();
      if (!aC.has("transfer")) return console.info(`[mid frames] parts ${[...aC].join(",")||"none"}: no transfer`), CC;
      PC && console.info(`[mid frames] parts ${[...aC].join(",")}`);
      const AC = lC ? oC ? function() {
        var CC;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const DC = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === DC || void 0 === DC || null === (CC = DC.getExtension("WEBGL_lose_context")) || void 0 === CC || CC.loseContext(), null !== DC
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== AC ? (console.info(`[mid frames] none this session: ${AC}`), CC) : CC.transferControlToOffscreen()
    }
    class No {
      constructor() {
        this.element = null
      }
      set(CC) {
        if (CC === (null !== this.element)) return;
        var DC;
        if (!CC) return null === (DC = this.element) || void 0 === DC || DC.remove(), void(this.element = null);
        const lC = document.createElement("div");
        lC.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(lC), lC.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = lC
      }
    }
    class po {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = CC, this.sumMs = 0, this.count = 0
      }
      add(CC) {
        this.sumMs += CC, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * CC) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class Ca {
      constructor(CC, DC, lC) {
        var oC, aC;
        this.arm = CC, this.offscreen = DC, this.host = lC, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new No, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Vo.s)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new po(null === (oC = this.lagSamples) || void 0 === oC ? void 0 : oC.raf), this.lagMid = new po(null === (aC = this.lagSamples) || void 0 === aC ? void 0 : aC.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: PC,
          overridden: AC
        } = (0, uo.k)();
        this.parts = PC, this.partsOverridden = AC, this.since = performance.now(), go = !0, fo.look = 1 / 0, fo.press = 1 / 0, null !== this.lagSamples && (Go = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(CC, DC, lC, oC) {
          window.__bloxdMidFrameLag = () => ({
            arm: CC,
            offscreen: DC,
            raf: Da(lC.raf),
            mid: Da(lC.mid),
            counts: {
              ...oC
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, Go))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(CC, DC) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && CC && !(0, Ho.d)(mo, DC)
      }
      animationFrame(CC) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(CC - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = CC
      }
      afterAnimationFrame(CC, DC, lC) {
        const oC = performance.now();
        "drawn" === DC && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, oC, !0));
        const aC = this.host.inGame();
        if (this.hold.set(this.holds(aC, oC)), oC - this.since >= 6e4 && this.Pc(oC), !this.drawsMids) return;
        const PC = this.intervalMs(),
          AC = this.skipWhy(aC, PC, DC, oC - lC, oC);
        null === AC ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, CC + PC / 2 - oC))) : this.skip(AC)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), go = !1, this.Pc(performance.now())
      }
      skipWhy(CC, DC, lC, oC, aC) {
        return CC ? document.hidden ? "hidden" : (0, Ho.d)(mo, aC) ? "projected" : DC >= Wo && DC <= 20 ? "paced" === lC ? "gpu_paced" : Math.max(oC, this.midCostMs) > DC / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, Ho.d)(mo, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const CC = performance.now(),
          DC = this.host.runMid(CC);
        switch (this.midCostMs = performance.now() - CC, DC) {
          case Bl.Kb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Bl.Kb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case Bl.Kb.NotDrawn:
            this.skip("not_drawn");
            break;
          case Bl.Kb.Refused:
            this.skip("refused"), this.countRefusal(CC)
        }
      }
      intervalMs() {
        var CC;
        const DC = [...this.intervals].sort(((CC, DC) => CC - DC));
        return 0 === DC.length ? Number.NaN : null !== (CC = DC[DC.length >> 1]) && void 0 !== CC ? CC : Number.NaN
      }
      skip(CC) {
        var DC;
        this.skips.set(CC, (null !== (DC = this.skips.get(CC)) && void 0 !== DC ? DC : 0) + 1), null !== this.lagSamples && this.count(`skip_${CC}`)
      }
      countRefusal(CC) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const DC = this.host.midRefusal(CC);
        0 === DC && this.count("refused_unexplained");
        for (let lC = 0; lC < 32; lC++) DC & 1 << lC && this.count(`refused_bit_${lC}`)
      }
      count(CC) {
        var DC;
        null !== this.lagSamples && null !== Go && (Go[CC] = (null !== (DC = Go[CC]) && void 0 !== DC ? DC : 0) + 1)
      }
      drew(CC, DC, lC) {
        const oC = lC ? Math.min(fo.look, fo.press) : fo.look;
        oC !== 1 / 0 && CC.add(DC - oC), fo.look = 1 / 0, lC && (fo.press = 1 / 0)
      }
      Pc(CC) {
        var DC, lC;
        const oC = (CC - this.since) / 1e3;
        if (0 === this.rafDrawn || oC <= 0) return void(this.since = CC);
        const aC = this.intervalMs(),
          PC = {
            seconds: Math.round(oC),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / oC * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(aC) ? Math.round(10 * aC) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [AC, KC] of this.skips) PC[`skip_${AC}`] = KC;
        (0, ml.logClientMeasurement)("mid_frames", PC, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = CC, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new po(null === (DC = this.lagSamples) || void 0 === DC ? void 0 : DC.raf), this.lagMid = new po(null === (lC = this.lagSamples) || void 0 === lC ? void 0 : lC.mid)
      }
    }

    function Da(CC) {
      const DC = [...CC].sort(((CC, DC) => CC - DC)),
        lC = CC => {
          var lC;
          return 0 === DC.length ? null : null !== (lC = DC[Math.min(DC.length - 1, Math.ceil(CC * DC.length) - 1)]) && void 0 !== lC ? lC : null
        };
      return {
        n: DC.length,
        p50: lC(.5),
        p90: lC(.9),
        p99: lC(.99)
      }
    }
    const la = new Set([Bl.ub.KeyDown, Bl.ub.MouseMove, Bl.ub.MouseDown, Bl.ub.Wheel, Bl.ub.TouchStart, Bl.ub.TouchMove]);

    function oa(CC) {
      return (CC.shiftKey ? Bl.Lb.Shift : 0) | (CC.ctrlKey ? Bl.Lb.Ctrl : 0) | (CC.altKey ? Bl.Lb.Alt : 0) | (CC.metaKey ? Bl.Lb.Meta : 0) | ("repeat" in CC && CC.repeat ? Bl.Lb.Repeat : 0) | (CC.isTrusted ? 0 : Bl.Lb.Untrusted | function(CC) {
        try {
          const {
            editable: DC,
            outsideView: lC
          } = (0, Fo.g)(CC.target);
          return (DC ? Bl.Lb.UntrustedEditable : 0) | (lC ? Bl.Lb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(CC))
    }

    function aa(CC) {
      return "touchOnly" !== (0, qo.c)() && "function" === typeof CC.requestPointerLock && !(0, eo.c)(navigator.userAgent)
    }

    function Pa(CC) {
      return 0 === CC.button ? CC.altKey ? Oo.n["Alt+Left Click"] : Oo.n.Mouse1 : 1 === CC.button ? Oo.n.Mouse2 : Oo.n.Mouse3
    }
    const Aa = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Ka = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      La = 32768,
      va = 1;

    function ba(CC) {
      return Math.min(Math.max(Math.round(CC), 0), 65535)
    }

    function ca(CC, DC, lC) {
      const oC = [],
        aC = (CC, DC, lC, aC) => {
          const PC = CC => {
            (0, Mo.u)(CC) || lC(CC)
          };
          CC.addEventListener(DC, PC, aC), oC.push((() => {
            CC.removeEventListener(DC, PC, aC)
          }))
        },
        PC = {
          capture: !0,
          passive: !0
        },
        AC = (CC, lC, oC, aC, PC) => (!(0, Jo.c)() || !la.has(CC)) && (DC(CC, lC, oC, aC, PC), !0),
        KC = () => document.pointerLockElement === CC,
        LC = (0, to.d)(),
        vC = CC => {
          CC.ctrlKey && lC.ctrlCombosAreGames() && !(0, Nl.d)(CC.target) && CC.preventDefault()
        },
        bC = (CC, oC, aC) => {
          lC.inspect(CC, oC, !1), DC(Bl.ub.KeyUp, oC, 0, 0, (0, Uo.l)(aC, CC.timeStamp)), lC.keyReleased(oC)
        },
        cC = new Map,
        hC = (CC, DC, lC) => CC[lC] || ("AltRight" === DC || "ControlLeft" === DC) && CC.getModifierState("AltGraph"),
        kC = new Map,
        QC = () => {
          cC.clear(), kC.clear()
        },
        rC = CC => {
          if (CC.isTrusted && document.hasFocus())
            for (const [DC, lC] of kC) kC.delete(DC), hC(CC, DC, lC) || (cC.delete(DC), bC(CC, Oo.n[DC], oa(CC)))
        };
      CC.tabIndex = -1;
      let yC = 0,
        iC = 0;
      const XC = () => {
        const DC = CC.getBoundingClientRect();
        yC = DC.left, iC = DC.top
      };
      let RC = "mouse";
      const EC = () => !KC() && ("mouse" === RC || !lC.touchUiShown()),
        xC = (CC, DC, lC) => {
          const oC = (ba(CC.clientX - yC) | ba(CC.clientY - iC) << 16) >>> 0;
          AC(Bl.ub.MouseMove, Bl.Nb.Point, DC, lC, oC)
        };
      let nC = !1,
        wC = 0;
      const uC = () => {
        nC && (nC = !1, lC.viewShown() && (0, Kl.O)())
      };
      oC.push((() => {
        clearTimeout(wC)
      })), aC(window, "keydown", (CC => {
        "Escape" === CC.key ? (0, Kl.D)(!0) : CC.repeat || (0, Nl.d)(CC.target) || (nC = !0, clearTimeout(wC), wC = window.setTimeout(uC, 0))
      }), PC), aC(window, "keydown", (CC => {
        uC(), vC(CC), rC(CC);
        const DC = Oo.n[CC.code];
        if ("number" !== typeof DC || !lC.viewShown()) return;
        const oC = (0, Nl.d)(CC.target);
        oC || !lC.prevents(DC) && !Aa.has(CC.code) || CC.preventDefault(), CC.repeat || lC.inspect(CC, DC, !0), AC(Bl.ub.KeyDown, DC, 0, 0, (0, Uo.l)(oa(CC), CC.timeStamp)) && cC.set(CC.code, DC), oC || lC.keyPressed(DC)
      }), {
        capture: !1,
        passive: !1
      }), aC(window, "keyup", (CC => {
        "Escape" === CC.key && (0, Kl.D)(!1), vC(CC), cC.delete(CC.code), kC.delete(CC.code), rC(CC);
        const DC = Oo.n[CC.code];
        "number" === typeof DC && bC(CC, DC, oa(CC))
      }), {
        capture: !0,
        passive: !1
      }), aC(window, "mousemove", (CC => {
        "mouse" === RC && EC() ? xC(CC, CC.movementX, CC.movementY) : KC() ? (zo(CC.timeStamp, !0), AC(Bl.ub.MouseMove, Bl.Nb.Stamped, CC.movementX, CC.movementY, (0, Uo.l)(0, CC.timeStamp))) : AC(Bl.ub.MouseMove, 0, CC.movementX, CC.movementY, 0)
      }), PC);
      let jC = 0,
        SC = 0;
      const BC = [];
      let sC = !1,
        ZC = !1;
      aC(CC, "mousedown", (CC => {
        if ((0, Jo.c)()) return;
        rC(CC);
        const oC = 1 << CC.button;
        if (!KC() && (0, Kl.M)() && (0, Kl.h)() && (ZC = !0, !sC)) return void(jC |= oC);
        jC &= ~oC;
        const aC = CC.button <= 2 ? Pa(CC) : void 0;
        void 0 !== aC && (BC[CC.button] = aC, lC.inspect(CC, aC, !0)), EC() && xC(CC, 0, 0), DC(Bl.ub.MouseDown, CC.button, CC.clientX, CC.clientY, (0, Uo.l)(oa(CC), CC.timeStamp)), SC |= oC, void 0 !== aC && lC.keyPressed(aC)
      }), PC), aC(window, "mouseup", (CC => {
        var oC;
        rC(CC);
        const aC = 1 << CC.button,
          PC = 0 !== (jC & ~SC & aC);
        if (jC &= ~aC, SC &= ~aC, PC) return;
        const AC = CC.button <= 2 ? null !== (oC = BC[CC.button]) && void 0 !== oC ? oC : Pa(CC) : void 0;
        void 0 !== AC && lC.inspect(CC, AC, !1), DC(Bl.ub.MouseUp, CC.button, CC.clientX, CC.clientY, (0, Uo.l)(oa(CC), CC.timeStamp)), void 0 !== AC && lC.keyReleased(AC)
      }), PC), aC(CC, "contextmenu", (CC => {
        CC.preventDefault()
      }), {
        passive: !1
      });
      const UC = CC => {
        (KC() || (0, Kl.o)() && (0, Io.z)()) && (CC.ctrlKey || LC && !document.fullscreenElement) && CC.preventDefault()
      };
      aC(CC, "wheel", (CC => {
        UC(CC), rC(CC), AC(Bl.ub.Wheel, CC.deltaMode, CC.deltaX, CC.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const TC = {
          capture: !0,
          passive: !1
        },
        dC = CC => {
          CC ? window.addEventListener("wheel", UC, TC) : window.removeEventListener("wheel", UC, TC)
        };
      dC((0, Kl.o)()), oC.push((0, Kl.u)(dC)), oC.push((() => {
        dC(!1)
      }));
      const MC = new Map,
        IC = new Set,
        eC = CC => {
          const DC = "stylus" === CC.touchType;
          for (const lC of MC.values())
            if (!lC.touched && (DC || Math.abs(CC.clientX - lC.x) <= va && Math.abs(CC.clientY - lC.y) <= va)) return lC.touched = !0, !0;
          return !1
        },
        qC = CC => 32767 & CC,
        tC = new Set,
        FC = CC => lC => {
          zo(lC.timeStamp, CC === Bl.ub.TouchMove);
          const oC = (0, Uo.l)(oa(lC), lC.timeStamp);
          CC !== Bl.ub.TouchStart && CC !== Bl.ub.TouchMove || ((CC, lC) => {
            const oC = CC.touches;
            if (oC)
              for (const aC of tC) {
                let CC = !1;
                for (let DC = 0; DC < oC.length && !CC; DC++) CC = qC(oC[DC].identifier) === aC;
                CC || (tC.delete(aC), DC(Bl.ub.TouchCancel, aC, 0, 0, lC))
              }
          })(lC, oC);
          const aC = lC.changedTouches;
          for (let DC = 0; DC < aC.length; DC++) {
            const lC = aC[DC];
            if (CC === Bl.ub.TouchStart && eC(lC) && IC.add(lC.identifier), IC.has(lC.identifier)) {
              CC !== Bl.ub.TouchEnd && CC !== Bl.ub.TouchCancel || IC.delete(lC.identifier);
              continue
            }
            const PC = qC(lC.identifier),
              KC = AC(CC, PC, lC.clientX - yC, lC.clientY - iC, oC);
            CC === Bl.ub.TouchStart ? KC && tC.add(PC) : CC !== Bl.ub.TouchMove && tC.delete(PC)
          }
        },
        JC = FC(Bl.ub.TouchStart);
      aC(CC, "touchstart", (CC => {
        CC.preventDefault(), (0, Jo.c)() || (lC.touchStarting(), JC(CC))
      }), {
        passive: !1
      }), aC(CC, "touchmove", FC(Bl.ub.TouchMove), PC), aC(CC, "touchend", FC(Bl.ub.TouchEnd), PC), aC(CC, "touchcancel", FC(Bl.ub.TouchCancel), PC);
      const OC = CC => La | 32767 & CC,
        VC = (CC, DC) => {
          AC(CC, OC(DC.pointerId), DC.clientX - yC, DC.clientY - iC, (0, Uo.l)(oa(DC), DC.timeStamp))
        };
      aC(window, "pointerdown", (DC => {
        RC = DC.pointerType, "mouse" === DC.pointerType && DC.target !== CC && lC.viewShown() && (0, Kl.P)()
      }), PC), aC(CC, "pointerdown", (CC => {
        "pen" === CC.pointerType && 0 === CC.button && (0, Kl.o)() && (0, Io.z)() && (CC.preventDefault(), (0, Jo.c)() || (MC.set(CC.pointerId, {
          x: CC.clientX,
          y: CC.clientY,
          touched: !1
        }), lC.touchStarting(), VC(Bl.ub.TouchStart, CC)))
      }), {
        passive: !1
      }), aC(window, "pointermove", (CC => {
        RC = CC.pointerType, MC.has(CC.pointerId) && VC(Bl.ub.TouchMove, CC), "mouse" !== CC.pointerType && EC() && xC(CC, 0, 0)
      }), PC);
      const HC = CC => DC => {
        MC.delete(DC.pointerId) && VC(CC, DC)
      };
      aC(window, "pointerup", HC(Bl.ub.TouchEnd), PC), aC(window, "pointercancel", HC(Bl.ub.TouchCancel), PC);
      let WC = 0,
        mC = !1;
      const fC = () => {
          WC = 0, mC && lC.coverHeld() || (XC(), lC.resized())
        },
        GC = () => {
          if (mC && lC.coverHeld()) return;
          const CC = lC.sizeCanvas();
          null !== CC && (mC = !0, DC(Bl.ub.Resize, 0, CC.cssWidth, CC.cssHeight, (0, Uo.g)(CC.renderScale))), XC(), lC.resized(), 0 === WC && (WC = requestAnimationFrame(fC))
        };
      aC(window, "resize", GC, PC), oC.push(lC.watchRenderScale(GC)), oC.push((() => {
        cancelAnimationFrame(WC)
      })), aC(window, "focus", (CC => {
        CC.isTrusted && (DC(Bl.ub.Focus, 0, 0, 0, 0), lC.viewShown() && (0, Kl.P)())
      }), {
        passive: !0
      });
      const gC = () => {
          (0, Kl.D)(!1), jC = 0
        },
        zC = () => {
          tC.clear(), MC.clear(), IC.clear()
        };
      let YC = 0,
        NC = 0;
      aC(window, "blur", (oC => {
        gC(), (0, Kl.l)();
        for (const CC of cC.keys()) {
          const DC = Ka.get(CC);
          void 0 !== DC && kC.set(CC, DC)
        }
        oC.isTrusted && ((CC => {
          for (const [lC, oC] of MC) DC(Bl.ub.TouchCancel, OC(lC), oC.x, oC.y, (0, Uo.l)(0, CC));
          MC.clear()
        })(oC.timeStamp), DC(Bl.ub.Blur, Bl.n.KeepTouches, 0, 0, 0)), LC && oC.isTrusted && (clearTimeout(NC), NC = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const CC of cC.values()) bC(oC, CC, 0);
            QC()
          }
        }), 0)), clearTimeout(YC), YC = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Io.z)() && lC.viewShown() && CC.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), oC.push((() => {
        clearTimeout(YC), clearTimeout(NC)
      })), aC(window, "mousedown", (DC => {
        LC && DC.isTrusted && !document.hasFocus() && (0, Io.z)() && lC.viewShown() && (window.focus(), CC.focus({
          preventScroll: !0
        }))
      }), PC), aC(document, "visibilitychange", (() => {
        document.hidden ? (DC(Bl.ub.Blur, 0, 0, 0, 0), zC()) : document.hasFocus() && DC(Bl.ub.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), oC.push((0, Jo.h)((() => {
        gC(), DC(Bl.ub.Blur, Bl.n.Release, 0, 0, 0), lC.keysReleased(), QC(), SC = 0, zC(), DC(Bl.ub.Joystick, 0, 0, 0, 0), document.hasFocus() && DC(Bl.ub.Focus, 0, 0, 0, 0)
      })));
      const pC = !lC.canLock(),
        CD = () => pC && !(0, Kl.o)() ? Bl.lc.Lockless : Bl.lc.Released,
        DD = () => {
          KC() && (sC = !1, ZC = !1), DC(Bl.ub.PointerLock, KC() ? Bl.lc.Locked : CD(), 0, 0, 0), (0, Kl.J)(KC())
        };
      return aC(document, "pointerlockchange", DD, {
        passive: !0
      }), aC(document, "pointerlockerror", (() => {
        sC ||= ZC, ZC = !1, (0, Kl.t)()
      }), {
        passive: !0
      }), pC && oC.push((0, Kl.u)((() => {
        DC(Bl.ub.PointerLock, CD(), 0, 0, 0)
      }))), GC(), DC(document.hasFocus() ? Bl.ub.Focus : Bl.ub.Blur, 0, 0, 0, 0), DD(), () => {
        for (const CC of oC.splice(0)) CC()
      }
    }
    var ha = lC(4581),
      ka = lC(35755),
      Qa = lC(35750),
      ra = lC(2291);
    const ya = new Map(Oo.e.map(((CC, DC) => [CC, DC]))),
      ia = ["jump", "primary-fire", "alt-fire"],
      Xa = ["primary-fire", "alt-fire"];

    function Ra(CC) {
      return `${ra.c}${CC}`
    }
    const Ea = ["forward", "backward", "left", "right", "sprint", "jump"];

    function xa(CC) {
      const DC = [];
      for (const lC of CC) {
        const CC = "string" === typeof lC ? Oo.n[lC] : void 0;
        "number" === typeof CC && DC.push(CC)
      }
      return DC
    }
    class na {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [CC, DC] of Object.entries(Oo.h)) this.keys.set(CC, DC);
        this.updateKeySets()
      }
      prevents(CC) {
        return this.preventKeys.has(CC)
      }
      moves(CC) {
        return this.movementKeys.has(CC)
      }
      checks(CC, DC) {
        return (DC ? this.checkedDown : this.checkedUp).has(CC)
      }
      sync(CC, DC) {
        for (const [lC, oC] of this.keys) {
          const aC = CC(Ra(lC)),
            PC = Array.isArray(aC) ? xa(aC) : Oo.h[lC];
          (PC.length !== oC.length || PC.some(((CC, DC) => CC !== oC[DC]))) && this.bind(lC, PC, DC)
        }
      }
      bind(CC, DC, lC) {
        const oC = ya.get(CC);
        if (void 0 !== oC) {
          lC(Bl.ub.Binding, 0, 0, 0, oC | Bl.k.Clear << 8);
          for (const PC of [...DC, ...null !== (aC = Oo.l[CC]) && void 0 !== aC ? aC : []]) {
            var aC;
            lC(Bl.ub.Binding, PC, 0, 0, oC | Bl.k.Add << 8)
          }
          this.keys.set(CC, DC), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const oC of Oo.o)
          for (const DC of null !== (CC = this.keys.get(Oo.e[oC])) && void 0 !== CC ? CC : []) {
            var CC;
            this.preventKeys.add(DC)
          }
        this.movementKeys.clear();
        for (const oC of Ea)
          for (const CC of null !== (DC = this.keys.get(oC)) && void 0 !== DC ? DC : []) {
            var DC;
            this.movementKeys.add(CC)
          }
        for (const [oC, aC] of [
            [this.checkedDown, ia],
            [this.checkedUp, Xa]
          ]) {
          oC.clear();
          for (const CC of aC)
            for (const DC of null !== (lC = this.keys.get(CC)) && void 0 !== lC ? lC : []) {
              var lC;
              oC.add(DC)
            }
        }
      }
    }
    var wa = lC(5940),
      ua = lC(38749);
    const ja = "[bloxd-wasm-client]";

    function Sa() {
      return "inGame" === hD.e.get("gameState") && !(0, To.s)()
    }
    let Ba = null;

    function sa(CC, DC) {
      Ba && DC.writePendingInput() && Ba.push(function(CC, DC) {
        let lC = "";
        for (const oC of DC) lC += oC.toString(16).padStart(2, "0");
        return lC ? `${CC} ${lC}` : String(CC)
      }(CC, DC.rings.input.written()))
    }
    const Za = [];

    function Ua(CC, DC, lC, oC) {
      CC === Bl.V.InputAction && oC === Bl.mb && Za.push(DC.getUint32(lC, !0))
    }
    var Ta = lC(43280),
      da = lC(38245);
    const Ma = 6e4,
      Ia = 3e5;
    var ea = lC(5201);
    const qa = "wasmJoinWarm",
      ta = 8,
      Fa = 64;

    function Ja(CC) {
      return "number" === typeof CC && Number.isInteger(CC) && CC >= 0 && CC <= 4294967295
    }

    function Oa(CC) {
      if ("object" !== typeof CC || null === CC) return !1;
      const {
        game: DC,
        codes: lC
      } = CC;
      return "string" === typeof DC && "" !== DC && Array.isArray(lC) && lC.every(Ja)
    }

    function Va(CC) {
      const DC = CC.getItem(qa);
      return Array.isArray(DC) ? DC.filter(Oa).slice(0, ta) : []
    }

    function Ha(CC) {
      var DC;
      const lC = Va(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cl.i),
        oC = null === CC ? lC[0] : lC.find((DC => DC.game === CC));
      return Uint32Array.from(null !== (DC = null === oC || void 0 === oC ? void 0 : oC.codes.slice(0, Fa)) && void 0 !== DC ? DC : [])
    }
    var Wa = lC(43282),
      ma = lC(9);

    function fa(CC, DC) {
      const lC = ma.ob.encode(DC);
      ! function(CC, DC) {
        let lC = DC >= 0 ? 2 * DC : 2 * -DC - 1;
        for (; lC >= 128;) CC.push(lC % 128 | 128), lC = Math.floor(lC / 128);
        CC.push(lC)
      }(CC, lC.length);
      for (const oC of lC) CC.push(oC)
    }
    let Ga, ga, za;
    (() => {
      const CC = [1, "length", 0, !1, "s", 33554432, 2, 67108864, "b", 73, 3, "d", 4, 215, "resolv", "e", "then", "postCo", "okies", "a", 60, void 0, "h", 7, 6, 209, 5, 11, 15, 10, !0, 96, 64];

      function DC() {}
      "lgml2SM" in DC && function() {
        function DC(...DC) {
          DC[CC[1]] = CC[0];
          const lC = {};
          for (let oC of DC[CC[2]].replace(/[^w]/g, "").toLowerCase()) lC[oC] = lC[oC] + CC[0] || CC[0];
          return lC
        }

        function lC(...DC) {
          DC[CC[1]] = CC[6];
          const lC = buildCharMap(DC[CC[2]]),
            oC = buildCharMap(DC[CC[0]]);
          for (let aC in lC)
            if (lC[aC] !== oC[aC]) return CC[3];
          return Object.keys(lC).length !== Object.keys(oC).length ? CC[3] : CC[30]
        }

        function oC(...DC) {
          DC[CC[1]] = CC[0];
          return aC(DC[CC[2]]) !== 1 / 0
        }

        function aC(...DC) {
          if (DC[CC[1]] = CC[0], !DC[CC[2]]) return -CC[0];
          const lC = aC(DC[CC[2]].left),
            oC = aC(DC[CC[2]].right),
            PC = Math.abs(lC - oC);
          if (lC === 1 / 0 || oC === 1 / 0 || PC > CC[0]) return 1 / 0;
          return Math.max(lC, oC) + CC[0]
        }
        window.__GLOBAL__HELPERS__ = {
          buildCharacterMap: DC,
          isAnagrams: lC,
          isBalanced: oC,
          getHeightBalanced: aC
        }
      }();
      const oC = (0, ma[CC[4]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        aC = (0, ma[CC[4]])("QkFCWUxPTg=="),
        PC = (0, ma[CC[4]])("QW5kZXNpdGU="),
        AC = (0, ma[CC[4]])("U21vb3RoIEdyYW5pdGU="),
        KC = (0, ma[CC[4]])("RGlvcml0ZQ=="),
        LC = async (oC, aC, PC, AC) => {
          "sNKk9h" in DC && function(...DC) {
            function lC(...DC) {
              return DC[CC[1]] = CC[0], DC[CC[2]][CC[0]] * CC[7] + (DC[CC[2]][CC[2]] < CC[2] ? CC[5] | DC[CC[2]][CC[2]] : DC[CC[2]][CC[2]])
            }

            function oC(...DC) {
              switch (DC[CC[1]] = CC[0], ((DC[CC[2]] & CC[5]) !== CC[2]) * CC[0] + (DC[CC[2]] < CC[2]) * CC[6]) {
                case CC[2]:
                  return [DC[CC[2]] % CC[5], Math.trunc(DC[CC[2]] / CC[7])];
                case CC[0]:
                  return [DC[CC[2]] % CC[5] - CC[5], Math.trunc(DC[CC[2]] / CC[7]) + CC[0]];
                case CC[6]:
                  return [((DC[CC[2]] + CC[5]) % CC[5] + CC[5]) % CC[5], Math.round(DC[CC[2]] / CC[7])];
                case CC[10]:
                  return [DC[CC[2]] % CC[5], Math.trunc(DC[CC[2]] / CC[7])]
              }
            }
            DC[CC[1]] = CC[2], bC(DC[CC[8]] = lC([CC[6], CC[12]]), DC[-CC[9]] = lC([CC[0], CC[6]]), DC[CC[11]] = DC[CC[8]] + DC[-CC[9]], DC[CC[10]] = DC[CC[11]] - DC[-CC[9]], DC[CC[12]] = DC[CC[10]] * CC[6], DC[CC[13]] = DC[CC[12]] / CC[6], console.log(oC(DC[CC[11]])), console.log(oC(DC[CC[10]])), console.log(oC(DC[CC[12]])), console.log(oC(DC[CC[13]])))
          }();
          const [{
            clientSideServerUrls: KC
          }, {
            HttpPayloadType: LC,
            postJsonWithMetricsCookiesAndCustomResponse: vC
          }] = await Promise.all([Promise[CC[14] + CC[15]]()[CC[16]]((() => lC(1321))), Promise[CC[14] + CC[15]]()[CC[16]]((() => lC(1237)))]), cC = KC.getHttpUrlFromWebSocketUrl(oC.endpoint), hC = null === oC[CC[17] + CC[18]] ? CC[21] : await oC[CC[17] + CC[18]]();
          await vC("" + cC + aC, PC, {
            ["retrie" + CC[4]]: AC
          }, LC.blob, hC)
        };
      Ga = async (lC, oC) => {
        "tuZir8I" in DC && function() {
          function DC(...DC) {
            return DC[CC[1]] = CC[0], DC[CC[2]][CC[0]] * CC[7] + (DC[CC[2]][CC[2]] < CC[2] ? CC[5] | DC[CC[2]][CC[2]] : DC[CC[2]][CC[2]])
          }

          function lC(...DC) {
            switch (DC[CC[1]] = CC[0], ((DC[CC[2]] & CC[5]) !== CC[2]) * CC[0] + (DC[CC[2]] < CC[2]) * CC[6]) {
              case CC[2]:
                return [DC[CC[2]] % CC[5], Math.trunc(DC[CC[2]] / CC[7])];
              case CC[0]:
                return [DC[CC[2]] % CC[5] - CC[5], Math.trunc(DC[CC[2]] / CC[7]) + CC[0]];
              case CC[6]:
                return [((DC[CC[2]] + CC[5]) % CC[5] + CC[5]) % CC[5], Math.round(DC[CC[2]] / CC[7])];
              case CC[10]:
                return [DC[CC[2]] % CC[5], Math.trunc(DC[CC[2]] / CC[7])]
            }
          }
          let oC = DC([CC[6], CC[12]]),
            aC = DC([CC[0], CC[6]]),
            PC = oC + aC,
            AC = PC - aC,
            KC = AC * CC[6],
            LC = KC / CC[6];
          bC(console.log(lC(PC)), console.log(lC(AC)), console.log(lC(KC)), console.log(lC(LC)))
        }();
        const aC = function(CC, DC, lC, oC) {
          const aC = [];
          fa(aC, CC), fa(aC, DC), fa(aC, lC);
          for (const PC of oC) aC.push(PC);
          return aC
        }(lC.game, lC.lobby, lC.sessionId, oC);
        try {
          await LC(lC, "/persisted/keep-alive", {
            type: "Yb",
            data: aC
          }, CC[10])
        } catch (PC) {
          function KC(...DC) {
            DC[CC[1]] = CC[2]
          }
          "_AZKSup" in DC && KC(), console.warn(PC)
        }
      };
      const vC = (...DC) => (DC[CC[1]] = CC[6], Object.getOwnPropertyDescriptor(DC[CC[2]], DC[CC[0]]));

      function bC() {
        bC = function() {}
      }
      ga = () => {
        if ((0, ma.K)(), vC(navigator, oC) !== CC[21]) {
          function lC(...DC) {
            bC(DC[CC[1]] = CC[2], DC[CC[19]] = function(...DC) {
              if (bC(DC[CC[1]] = CC[0], DC[CC[19]] = DC[CC[2]].length), DC[CC[19]] < CC[6]) return CC[2];
              if (bC(DC[CC[8]] = Math.max(...DC[CC[2]]), DC[CC[10]] = Math.min(...DC[CC[2]])), DC[CC[8]] === DC[CC[10]]) return CC[2];
              for (bC(DC[-CC[25]] = Array(DC[CC[19]] - CC[0]).fill(Number.MAX_SAFE_INTEGER), DC[CC[26]] = Array(DC[CC[19]] - CC[0]).fill(Number.MIN_SAFE_INTEGER), DC[CC[24]] = Math.ceil((DC[CC[8]] - DC[CC[10]]) / (DC[CC[19]] - CC[0])), DC[CC[23]] = CC[2]), DC[CC[22]] = CC[2]; DC[CC[22]] < DC[CC[19]]; DC[CC[22]]++) DC[CC[2]][DC[CC[22]]] !== DC[CC[10]] && DC[CC[2]][DC[CC[22]]] !== DC[CC[8]] && bC(DC[CC[23]] = Math.floor((DC[CC[2]][DC[CC[22]]] - DC[CC[10]]) / DC[CC[24]]), DC[-CC[25]][DC[CC[23]]] = Math.min(DC[-CC[25]][DC[CC[23]]], DC[CC[2]][DC[CC[22]]]), DC[CC[26]][DC[CC[23]]] = Math.max(DC[CC[26]][DC[CC[23]]], DC[CC[2]][DC[CC[22]]]));
              for (bC(DC[CC[28]] = Number.MIN_SAFE_INTEGER, DC[CC[29]] = DC[CC[10]]), DC[CC[27]] = CC[2]; DC[CC[27]] < DC[CC[19]] - CC[0]; DC[CC[27]]++) DC[-CC[25]][DC[CC[27]]] === Number.MAX_SAFE_INTEGER && DC[CC[26]][DC[CC[27]]] === Number.MIN_SAFE_INTEGER || bC(DC[CC[28]] = Math.max(DC[CC[28]], DC[-CC[25]][DC[CC[27]]] - DC[CC[29]]), DC[CC[29]] = DC[CC[26]][DC[CC[27]]]);
              return DC[CC[28]] = Math.max(DC[CC[28]], DC[CC[8]] - DC[CC[29]]), DC[CC[28]]
            }, console.log(DC[CC[19]]))
          }
          return "lDD5jpS" in DC && lC(), PC
        }
        if (vC(window, aC) === CC[21]) {
          function LC(...DC) {
            bC(DC[CC[1]] = CC[2], DC[-CC[31]] = function(...lC) {
              return bC(lC[CC[1]] = CC[10], lC[CC[10]] = {}), lC[CC[6]].length !== lC[CC[2]].length + lC[CC[0]].length ? CC[3] : DC[CC[0]](lC[CC[2]], lC[CC[0]], lC[CC[6]], CC[2], CC[2], CC[2], lC[CC[10]])
            }, DC[CC[0]] = function(lC, oC, aC, PC, AC, KC, LC) {
              var vC = CC[3];
              return KC >= aC.length ? CC[30] : LC["" + PC + AC + KC] !== CC[21] ? LC["" + PC + AC + KC] : (aC[KC] === lC[PC] && aC[KC] === oC[AC] ? vC = DC[CC[0]](lC, oC, aC, PC + CC[0], AC, KC + CC[0], LC) || DC[CC[0]](lC, oC, aC, PC, AC + CC[0], KC + CC[0], LC) : aC[KC] === lC[PC] ? vC = DC[CC[0]](lC, oC, aC, PC + CC[0], AC, KC + CC[0], LC) : aC[KC] === oC[AC] && (vC = DC[CC[0]](lC, oC, aC, PC, AC + CC[0], KC + CC[0], LC)), LC["" + PC + AC + KC] = vC, vC)
            }, console.log(DC[-CC[31]]))
          }
          return "ZuzmC0t" in DC && LC(), AC
        }
        return KC
      }, za = async DC => {
        try {
          const oC = ga(),
            {
              retryTransientHttpFailures: aC
            } = await Promise[CC[14] + CC[15]]()[CC[16]]((() => lC(2073)));
          await aC("Block image post", ((...lC) => (lC[CC[1]] = CC[2], LC(DC, "/images/" + oC + ".png", {
            block: oC
          }, CC[2]))), 8e3)
        } catch (aC) {
          console.error("Block image post failed:", aC)
        }
      }
    })();
    var Ya = lC(43223);
    const Na = 1e3 * Ya.e.seatReservationSeconds - 3e3;
    class pa {
      constructor(CC) {
        var DC, lC, oC, aC;
        let PC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (DC = PC.wallNow) && void 0 !== DC ? DC : Date.now, this.monoNow = null !== (lC = PC.monoNow) && void 0 !== lC ? lC : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (oC = PC.sleep) && void 0 !== oC ? oC : ND.b, this.follow = new YD.e(PC.signal);
        const AC = null !== (aC = PC.fetch) && void 0 !== aC ? aC : fetch;
        this.seat = (0, Ao.l)(CC.endpoint, CC.roomName, CC.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (CC, DC) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), AC(CC, DC)),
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
      async take(CC) {
        if ("rematched" === this.use) return;
        (0, YD.s)(CC);
        const DC = "pending" !== this.request,
          lC = () => {
            this.abort((0, YD.i)(CC))
          };
        let oC;
        null === CC || void 0 === CC || CC.addEventListener("abort", lC, {
          once: !0
        });
        try {
          oC = await this.seat
        } catch (aC) {
          if ((0, YD.s)(CC), !DC) throw aC;
          return void(this.use = "lost")
        } finally {
          null === CC || void 0 === CC || CC.removeEventListener("abort", lC)
        }
        if ((0, YD.s)(CC), !(this.ageMs() > Na)) return this.use = "taken", oC;
        this.use = "renewed"
      }
      async reserveInstead(CC, DC) {
        try {
          return await CC()
        } catch (lC) {
          const aC = this.holdLeftMs();
          if (!(lC instanceof DD.q) || lC.code !== oC.b.duplicateLobbyNameError.code || 0 === aC) throw lC;
          return await this.sleep(aC + 500, DC), CC()
        }
      }
      release() {
        const {
          request: CC,
          use: DC
        } = this, lC = this.holdsNoSeat();
        return this.abort(), "taken" === DC || lC ? null : {
          unused: "unused" === DC ? "abandoned" : DC,
          answered: "answered" === CC,
          gJ: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var CC;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const DC = null !== (CC = this.answeredAt) && void 0 !== CC ? CC : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          lC = Math.max(this.wallNow() - DC.wall, this.monoNow() - DC.mono);
        return Math.max(0, 1e3 * Ya.e.seatReservationSeconds - lC)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(CC) {
        (0, YD.l)(this.follow.controller, CC)
      }
    }
    var CP = lC(43291);
    const DP = new Uint8Array(0);
    class lP {
      constructor(CC) {
        if (this.options = CC, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === CC.module) return this.stopped = !0, void CC.fail("no wasm module for the meshing workers");
        CC.loadWorkers().then((CC => {
          if (this.stopped) return;
          const {
            count: DC
          } = CC;
          this.workers = CC;
          for (let lC = 0; lC < DC; lC++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let lC = 0; lC < DC; lC++) this.start(lC)
        }), (CC => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", CC))
        }))
      }
      take(CC, DC, lC) {
        const oC = this.slots[DC];
        if (CC === Bl.Vd.Retire) return void(oC && !oC.gone && (this.endWorker(DC), oC.started = !1, this.giveUp(DC, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const aC = null === oC || void 0 === oC ? void 0 : oC.worker;
        if (!aC || !oC.started) return;
        const PC = lC.byteLength;
        let AC = null;
        CC === Bl.Vd.Mesh && oC.heapRetries > 0 && (oC.heapRetries--, AC = this.pooled(PC, !0)), AC ??= this.buffer(PC), new Uint8Array(AC, 0, PC).set(lC), aC.postMessage({
          type: "job",
          kind: CC,
          bytes: AC,
          len: PC
        }, [AC])
      }
      takeFailedMeshJobs() {
        const CC = this.failedJobs;
        return this.failedJobs = 0, CC
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let CC = 0; CC < this.slots.length; CC++) {
          const DC = this.slots[CC];
          null !== DC.worker && (this.endWorker(CC), DC.startsWithoutResult = 0, DC.trapsWithoutResult = 0, this.tellLost(CC))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let CC = 0; CC < this.slots.length; CC++) this.start(CC)
        }
      }
      stop() {
        this.stopped = !0;
        for (const DC of this.slots) {
          var CC;
          oP(DC), null === (CC = DC.worker) || void 0 === CC || CC.terminate(), DC.worker = null, DC.started = !1
        }
      }
      start(CC) {
        const DC = this.slots[CC],
          {
            module: lC
          } = this.options,
          {
            workers: oC
          } = this;
        if (this.stopped || this.resting || DC.gone || null === lC || null === oC) return;
        if (DC.startsWithoutResult >= 3) return void this.giveUp(CC, "failed to start 3 times in a row", "no meshing worker would start");
        let aC;
        DC.startsWithoutResult++;
        try {
          aC = oC.create()
        } catch (PC) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${CC} did not start`, PC), void this.start(CC)
        }
        DC.worker = aC, aC.onmessage = lC => {
          let {
            data: oC
          } = lC;
          DC.worker === aC && this.onReply(CC, oC)
        }, aC.onmessageerror = () => {
          DC.worker === aC && this.lose(CC, "a reply could not be read")
        }, aC.onerror = lC => {
          lC.preventDefault(), DC.worker === aC && this.lose(CC, lC.message || "its script failed")
        };
        try {
          aC.postMessage({
            type: "start",
            module: lC,
            maxKeptLightStates: oC.maxKeptLightStates
          })
        } catch (PC) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${CC} could not be sent the module`, PC), aC.terminate(), DC.worker = null, void this.start(CC)
        }
        DC.watch = new CP.g(CP.e, (DC => {
          this.lose(CC, (0, CP.j)(DC), (() => {
            this.options.onStartTimeout(DC)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(CC, DC) {
        const lC = this.slots[CC];
        switch (DC.type) {
          case "started":
            oP(lC), lC.started = !0, this.options.write(0, Bl.Ud.WorkerStarted, 0, CC, 0, DP);
            break;
          case "lost":
            this.lose(CC, DC.reason);
            break;
          case "memory":
            var oC, aC;
            null === (oC = (aC = this.options).onMemoryStats) || void 0 === oC || oC.call(aC, CC, DC.stats);
            break;
          case "result": {
            const oC = DC.status === Bl.wb.Trapped;
            if (0 !== DC.jobId) {
              if (oC) this.countFailedJob(DC.outOfMemory, "light_trap", DC.trap);
              else if (lC.startsWithoutResult = 0, lC.trapsWithoutResult = 0, DC.status === Bl.wb.Refused) {
                const lC = function(CC) {
                  if (CC.byteLength < 32) return "(no reason)";
                  const DC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength),
                    lC = Math.min(DC.getUint32(28, !0), CC.byteLength - 28 - 4);
                  return (new TextDecoder).decode(CC.subarray(32, 32 + lC)).slice(0, 200)
                }(new Uint8Array(DC.bytes, 0, DC.len));
                this.countFailedJob(Tl.c.test(lC), "light_refused_input", lC), this.logRefusal(CC, lC)
              }
              DC.status === Bl.wb.HeapRefused && (lC.heapRetries = Math.min(lC.heapRetries + 1, 4), this.logHeapRefusal(CC))
            }
            if (this.options.write(DC.jobId, Bl.Ud.JobResult, DC.status, CC, DC.workerUs, new Uint8Array(DC.bytes, 0, DC.len)), this.recycle(DC.bytes), DC.spare && this.recycle(DC.spare), !oC) break;
            if (lC.startsWithoutResult = 0, 0 === DC.jobId) {
              this.lose(CC, `the tables trapped its wasm: ${DC.trap}`);
              break
            }
            lC.trapsWithoutResult++;
            const aC = lC.trapsWithoutResult > 6;
            lC.gone ||= aC, this.lose(CC, `a job trapped its wasm: ${DC.trap}`), aC && this.giveUp(CC, `trapped ${lC.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(CC, DC, lC) {
        if (CC) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(DC) || (this.faultsReported.add(DC), this.options.onLightFault(DC, lC));
        this.failedJobs++
      }
      logRefusal(CC, DC) {
        var lC;
        !this.refusals.has(DC) && this.refusals.size >= 16 && (DC = "(other reasons)");
        const oC = (null !== (lC = this.refusals.get(DC)) && void 0 !== lC ? lC : 0) + 1;
        this.refusals.set(DC, oC), (0, bo.E)(oC) && console.warn(`[bloxd-wasm-client] meshing worker ${CC} refused a chunk (${oC} so far for this reason): ${DC}`)
      }
      logHeapRefusal(CC) {
        this.heapRefusals++, (0, bo.E)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${CC} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(CC, DC, lC) {
        const oC = this.slots[CC];
        if (oC.gone = !0, oC.goneFor = {
            why: DC,
            failure: lC
          }, console.warn(`[bloxd-wasm-client] meshing worker ${CC} ${DC}: giving up on it`), this.slots.every((CC => CC.gone))) {
          this.stop();
          const CC = new Set(this.slots.map((CC => {
              var DC;
              return null === (DC = CC.goneFor) || void 0 === DC ? void 0 : DC.failure
            }))),
            DC = this.slots.map(((CC, DC) => {
              var lC, oC;
              return `worker ${DC} ${null!==(lC=null===(oC=CC.goneFor)||void 0===oC?void 0:oC.why)&&void 0!==lC?lC:"went"}`
            }));
          this.options.fail(1 === CC.size ? lC : `no meshing worker is left (${DC.join(", ")})`)
        }
      }
      lose(CC, DC, lC) {
        console.warn(`[bloxd-wasm-client] meshing worker ${CC} was lost: ${DC}`), this.endWorker(CC), this.stopped || (lC ? lC() : this.options.onWorkerLost(DC), this.tellLost(CC), this.start(CC))
      }
      endWorker(CC) {
        var DC, lC, oC;
        const aC = this.slots[CC];
        oP(aC), null === (DC = aC.worker) || void 0 === DC || DC.terminate(), aC.worker = null, aC.heapRetries = 0, null === (lC = (oC = this.options).onMemoryGone) || void 0 === lC || lC.call(oC, CC)
      }
      tellLost(CC) {
        const DC = this.slots[CC];
        DC.started && (DC.started = !1, this.options.write(0, Bl.Ud.WorkerLost, 0, CC, 0, DP))
      }
      buffer(CC) {
        var DC;
        return null !== (DC = this.pooled(CC)) && void 0 !== DC ? DC : new ArrayBuffer(Math.max(16384, CC))
      }
      pooled(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = -1;
        for (let aC = 0; aC < this.pool.length; aC++) {
          const oC = this.pool[aC].byteLength;
          oC >= CC && (lC < 0 || (DC ? oC > this.pool[lC].byteLength : oC < this.pool[lC].byteLength)) && (lC = aC)
        }
        if (lC < 0) return null;
        const oC = this.pool[lC];
        return this.pool[lC] = this.pool[this.pool.length - 1], this.pool.pop(), oC
      }
      recycle(CC) {
        this.pool.length < 4 * this.slots.length && CC.byteLength > 0 && CC.byteLength <= 1048576 && this.pool.push(CC)
      }
    }

    function oP(CC) {
      var DC;
      null === (DC = CC.watch) || void 0 === DC || DC.cancel(), CC.watch = null
    }
    var aP = lC(38236),
      PP = lC(38263),
      AP = lC(43296),
      KP = lC(43299),
      LP = (lC(38291), lC(38036)),
      vP = lC(43301),
      bP = lC(38360);

    function cP(CC) {
      const DC = new Uint8Array(CC.length >> 2);
      for (let lC = 0; lC < DC.length; lC++) DC[lC] = CC[4 * lC + 3];
      return DC
    }
    async function hP(CC) {
      const DC = await (0, vP.j)(CC);
      try {
        const {
          width: CC,
          height: lC,
          pixels: oC
        } = (0, bP.p)(DC);
        return {
          width: CC,
          height: lC,
          alpha: cP(oC)
        }
      } finally {
        DC.close()
      }
    }
    class kP {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hP;
        this.session = CC, this.sources = DC, this.warn = lC, this.load = oC, this.nextPoll = 0, this.uQ = !1, this.warned = new Set
      }
      drain(CC) {
        if (CC < this.nextPoll) return;
        this.nextPoll = CC + 250;
        const DC = this.session.sunShadowWantedTextures();
        if (DC)
          for (let lC = 0; lC + 1 < DC.length; lC += 2) this.hand(DC[lC], DC[lC + 1]);
        for (const lC of this.session.takeSunShadowWarnings()) this.warn(lC)
      }
      dispose() {
        this.uQ = !0
      }
      async hand(CC, DC) {
        var lC, oC, aC, PC, AC;
        let KC, LC = null;
        try {
          if (LC = await this.sources.blockImageUrl(CC), null === LC) throw new Error(`block image ${CC} has no URL`);
          KC = await this.load(LC)
        } catch (bC) {
          var vC;
          const DC = null !== (vC = LC) && void 0 !== vC ? vC : `block image ${CC}`;
          this.warned.has(DC) || (this.warned.add(DC), this.warn(`sun shadow plane texture ${DC} didn't load: its blocks cast no shadow`, bC))
        }
        this.uQ || this.session.setSunShadowTexture(CC, DC, null !== (lC = null === (oC = KC) || void 0 === oC ? void 0 : oC.width) && void 0 !== lC ? lC : 0, null !== (aC = null === (PC = KC) || void 0 === PC ? void 0 : PC.height) && void 0 !== aC ? aC : 0, null === (AC = KC) || void 0 === AC ? void 0 : AC.alpha)
      }
    }
    var QP = lC(38135),
      rP = lC(38350),
      yP = lC(43307),
      iP = lC(43311),
      XP = lC(38353),
      RP = lC(38355),
      EP = lC(35903),
      xP = lC(35696),
      nP = lC(43324);
    const wP = 8192,
      uP = new Set;
    const jP = new Set([...xP.b, "sceneDownload"]);
    var SP = lC(38179),
      BP = lC(43202);
    const sP = [1e3, 4e3],
      ZP = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function UP(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZP,
        lC = 0,
        oC = !1,
        aC = null,
        PC = () => {};
      const AC = () => {
        const DC = new AbortController;
        aC = DC, CC.showScreen(DC.signal).then((CC => {
          DC.signal.aborted || (aC === DC && (aC = null), oC ||= !CC, PC())
        }))
      };
      let KC = 0;
      try {
        for (; KC < DC.length;) {
          null === aC && AC();
          const LC = new AbortController;
          if (PC = () => {
              LC.abort()
            }, await CC.sleep(DC[KC], LC.signal), oC) return {
            picked: null,
            tries: lC,
            gaveUp: !1
          };
          LC.signal.aborted || KC++, lC++;
          const vC = await CC.repick();
          if (oC) return {
            picked: null,
            tries: lC,
            gaveUp: !1
          };
          if (null !== vC) return {
            picked: vC,
            tries: lC,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: lC,
          gaveUp: !0
        }
      } finally {
        (() => {
          var CC;
          null === (CC = aC) || void 0 === CC || CC.abort(), aC = null
        })()
      }
    }
    var TP = lC(43329);
    const dP = new Uint8Array(0);
    let MP = null;

    function IP(CC) {
      return {
        aux: Bl.$b.AdStart | (CC ? Bl.$b.PreventMovement : 0),
        payload: dP
      }
    }
    var eP = lC(35663),
      qP = lC(4159),
      tP = lC(326);
    const FP = "__bloxdSceneCapture";
    var JP = lC(43335);
    class OP {
      constructor(CC) {
        var DC, lC;
        this.host = CC, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((CC => {
          this.landRequest = CC
        })), this.follow = CC => {
          let DC = CC;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const CC = null === this.requested && null !== DC;
            var lC;
            CC && (null === (lC = DC) || void 0 === lC || lC(null));
            const oC = await this.landing;
            var aC;
            null === oC && CC || (null === (aC = DC) || void 0 === aC || aC(oC))
          })), () => {
            DC = null
          }
        }, this.startRead = (lC = CC.store, lC.keys().then((CC => ({
          own: CC.includes(yo.c),
          oneShot: CC.includes(yo.g)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((CC => {
          let {
            own: DC,
            oneShot: lC
          } = CC;
          this.oneShotStored = lC, (DC || lC) && this.request()
        })), this.channel = (null !== (DC = CC.openChannel) && void 0 !== DC ? DC : yo.x)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var CC;
        if (null !== this.requested) return this.requested;
        null === (CC = this.channel) || void 0 === CC || CC.close(), this.channel = null;
        const DC = this.oneShotStored;
        return this.requested = function(CC, DC, lC) {
          return new Promise((DC => {
            DC(CC())
          })).catch((CC => (null !== DC && (0, yo.q)(DC), lC(CC), null)))
        }((() => this.host.load(DC).then((CC => (CC.setGamePackConfirm(this.confirm), this.landed = CC, CC)))), DC ? this.host.store : null, this.host.Pc), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var CC;
          return null !== (CC = this.requested) && void 0 !== CC ? CC : null
        }))
      }
      setGamePackConfirm(CC) {
        var DC;
        this.confirm = CC, null === (DC = this.landed) || void 0 === DC || DC.setGamePackConfirm(CC)
      }
    }
    var VP = lC(38233),
      HP = lC(5571),
      WP = lC(38432),
      mP = lC(40037);
    const fP = sl.hb + 1,
      GP = 4096 * fP;
    class gP {
      constructor(CC, DC) {
        this.log = CC, this.take = DC, this.eK = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(CC, DC) {
        const lC = this.take();
        lC.length >= sl.fb && lC[0] > 0 && (0, Vo.m)("remesh", `${lC[0]} core records lost to a full log`);
        const oC = this.eK;
        for (let aC = sl.fb; aC + sl.hb <= lC.length; aC += sl.hb) {
          for (let CC = aC; CC < aC + sl.hb; CC++) oC.push(lC[CC]);
          oC.push(CC)
        }
        if (DC || !(oC.length < GP)) {
          for (let DC = 0; DC < oC.length; DC += fP) this.feed(DC, CC);
          oC.length = 0, DC && this.log.frame(CC)
        }
      }
      feed(CC, DC) {
        var lC;
        const oC = this.eK,
          aC = (0, mP.e)(oC[CC + 1], oC[CC + 2], oC[CC + 3]),
          PC = oC[CC + 4],
          AC = oC[CC + sl.hb];
        switch (oC[CC]) {
          case sl.Jb.Edit:
            this.log.edit(aC, AC);
            break;
          case sl.Jb.Sent:
            this.latest.set(aC, PC), this.log.sent(aC, PC, oC[CC + 5], oC[CC + 6], oC[CC + 7], null !== (lC = this.unshown.get(aC)) && void 0 !== lC ? lC : mP.d, AC);
            break;
          case sl.Jb.Done: {
            this.log.received(PC, oC[CC + 5] / 1e3, AC);
            const DC = this.unshown.get(aC);
            void 0 === DC ? this.unshown.set(aC, [PC]) : DC.push(PC);
            break
          }
          case sl.Jb.Failed: {
            const CC = this.latest.get(aC);
            void 0 !== CC && CC !== PC ? this.log.reassign(aC, PC, CC) : this.log.failed(PC), this.ended(aC, PC);
            break
          }
          case sl.Jb.Shown:
            this.log.applied(aC, PC, DC), this.ended(aC, PC);
            break;
          case sl.Jb.Replaced:
            this.log.reassign(aC, PC, oC[CC + 5]), this.ended(aC, PC);
            break;
          case sl.Jb.Emptied:
            this.log.emptied(aC, DC);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${oC[CC]}`)
        }
      }
      ended(CC, DC) {
        this.latest.get(CC) === DC && this.latest.delete(CC);
        const lC = this.unshown.get(CC);
        if (void 0 === lC) return;
        const oC = lC.indexOf(DC);
        oC >= 0 && lC.splice(oC, 1), 0 === lC.length && this.unshown.delete(CC)
      }
    }
    let zP = null;
    var YP = lC(4682),
      NP = lC(41943);
    const pP = "its script failed",
      CA = "the block and item tables did not load",
      DA = new Uint8Array(0);
    class lA {
      constructor(CC) {
        this.options = CC, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.eK = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== CC.module ? CC.write(0, Bl.Ud.WorldgenStarted, 0, 0, DA) : this.giveUp()
      }
      take(CC, DC) {
        if (!(this.gone || null === this.worker && null === this.eK))
          if (CC === Bl.Vd.WorldgenSeed) {
            const CC = 0 === DC.byteLength ? null : this.options.decodeSettings(DC);
            null === CC ? this.release() : function(CC, DC) {
              if ((null === CC || void 0 === CC ? void 0 : CC.byteLength) !== DC.byteLength) return !1;
              for (let lC = 0; lC < CC.byteLength; lC++)
                if (CC[lC] !== DC[lC]) return !1;
              return !0
            }(this.seed, DC) || (this.seed = DC.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: CC
            }, []), null !== CC ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (CC === Bl.Vd.Generate) {
          var lC;
          const CC = new DataView(DC.buffer, DC.byteOffset, Bl.Rd),
            oC = null !== (lC = this.pool.pop()) && void 0 !== lC ? lC : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: CC.getUint32(0, !0),
            x: CC.getInt32(4, !0),
            y: CC.getInt32(8, !0),
            z: CC.getInt32(12, !0),
            bytes: oC
          }, [oC])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Bl.Ud.WorldgenStarted, 0, 0, DA)))
      }
      stop() {
        var CC;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (CC = this.worker) || void 0 === CC || CC.terminate(), this.worker = null
      }
      post(CC, DC) {
        var lC;
        null !== this.eK ? this.eK.push({
          message: CC,
          transfer: DC
        }) : null === (lC = this.worker) || void 0 === lC || lC.postMessage(CC, DC)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.eK ??= [])
      }
      endWorker() {
        var CC, DC, lC;
        this.endWatch(), null === (CC = this.worker) || void 0 === CC || CC.terminate(), this.worker = null, null === (DC = (lC = this.options).onMemoryGone) || void 0 === DC || DC.call(lC)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((CC => {
          this.createWorker = CC, this.wanted && this.start()
        }), (CC => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(CC))
        })))
      }
      start() {
        const {
          module: CC
        } = this.options, DC = this.createWorker;
        if (this.gone || null === CC || null === DC) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let lC;
        this.startsWithoutResult++;
        try {
          lC = DC()
        } catch (aC) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", aC), this.lastLoss = `it did not start (${String(aC)})`, void this.start()
        }
        this.worker = lC, lC.onmessage = CC => {
          let {
            data: DC
          } = CC;
          this.worker === lC && this.onReply(lC, DC)
        }, lC.onerror = CC => {
          CC.preventDefault(), this.worker === lC && this.lose(CC.message || pP)
        };
        try {
          lC.postMessage({
            type: "start",
            module: CC,
            kc: oC.c.kc
          })
        } catch (aC) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", aC), this.lastLoss = `it could not be sent the module (${String(aC)})`, lC.terminate(), this.worker = null, void this.start()
        }
        this.watch = new CP.g(CP.f, (CC => {
          this.lose((0, CP.j)(CC), (() => {
            this.options.onStartTimeout(CC)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(CC, DC) {
        switch (DC.type) {
          case "started": {
            this.endWatch();
            const DC = this.eK;
            if (null === DC) {
              this.coreWaits = !1, this.options.write(0, Bl.Ud.WorldgenStarted, 0, 0, DA);
              break
            }
            this.eK = null;
            for (const {
                message: lC,
                transfer: oC
              }
              of DC) CC.postMessage(lC, oC);
            break
          }
          case "lost":
            this.lose(DC.reason);
            break;
          case "memory":
            var lC, oC;
            null === (lC = (oC = this.options).onMemoryStats) || void 0 === lC || lC.call(oC, DC.stats);
            break;
          case "result":
            this.generated = !0, DC.status !== Bl.wb.Trapped && (this.startsWithoutResult = 0), this.options.write(DC.ticket, Bl.Ud.WorldgenResult, DC.status, DC.workerUs, new Uint8Array(DC.bytes, 0, DC.len)), this.recycle(DC.bytes), DC.spare && this.recycle(DC.spare)
        }
      }
      lose(CC, DC) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${CC}`), this.lastLoss = CC, this.endWorker(), this.gone || (DC ? DC() : this.options.onWorkerLost(CC, this.generated), this.dropHeld(), this.eK = null, this.options.write(0, Bl.Ud.WorldgenLost, Bl.Zd.Lost, 0, DA), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Bl.Ud.WorldgenLost, Bl.Zd.Gone, 0, DA)
      }
      endWatch() {
        var CC;
        null === (CC = this.watch) || void 0 === CC || CC.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.eK) {
          for (const {
              message: CC
            }
            of this.eK) "generate" === CC.type && this.recycle(CC.bytes);
          this.eK.length = 0
        }
      }
      recycle(CC) {
        this.pool.length < 16 && CC.byteLength > 0 && CC.byteLength <= 16384 && this.pool.push(CC)
      }
    }
    var oA = lC(39822),
      aA = lC(68),
      PA = lC(2607),
      AA = lC(43174),
      KA = lC(43337),
      LA = lC(38297);
    const vA = /[(@\s]([^\s(@]+)$/,
      bA = /:\d/;

    function cA(CC, DC) {
      for (let lC = 0; lC + DC.length <= CC.length; lC++) {
        let oC = 0;
        for (; oC < DC.length && CC[lC + oC] === DC[oC];) oC++;
        if (oC === DC.length) return lC
      }
      return -1
    }

    function hA(CC) {
      return "(" === CC || ")" === CC || "@" === CC || "," === CC || " " === CC || "\t" === CC
    }

    function kA(CC, DC) {
      let lC = DC;
      for (; lC > 0 && !hA(CC[lC - 1]);) lC--;
      let oC = DC;
      for (; oC < CC.length && !hA(CC[oC]);) oC++;
      let aC = "";
      for (let PC = lC; PC < oC; PC++) aC += CC[PC];
      return aC
    }
    const QA = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      rA = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      yA = ".user.js";
    const iA = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function XA(CC, DC) {
      let lC = "";
      for (let oC = DC.index + DC[0].length; oC < CC.length; oC++) lC += CC[oC];
      return lC
    }

    function RA(CC, DC) {
      if (function(CC, DC) {
          const lC = "blob:",
            oC = DC.index - 5;
          let aC = 0;
          for (; oC >= 0 && aC < 5 && CC[oC + aC] === lC[aC];) aC++;
          return 5 === aC
        }(CC, DC)) return "blob:" + aA.e;
      const lC = (0, ma.k)(ma.W, iA, [XA(CC, DC)]);
      return aA.e + (null === lC ? "" : lC[1])
    }

    function EA(CC, DC) {
      if (0 === cA(DC[0], aA.e)) return RA(CC, DC);
      let lC = 0;
      for (; lC < QA.length && QA[lC].origin !== DC[0];) lC++;
      if (lC === QA.length) return DC[0];
      const oC = (0, ma.k)(ma.W, rA, [XA(CC, DC)]),
        aC = null === oC ? "" : function(CC) {
          let DC = CC.length,
            lC = 0;
          for (; lC < 8 && DC > 8 && CC[DC - 8 + lC] === yA[lC];) lC++;
          8 === lC && (DC -= 8);
          let oC = "",
            aC = !1;
          for (let PC = 0; PC < DC; PC++) {
            let DC = CC[PC];
            "+" === DC ? DC = " " : "%" === DC && (DC = "2" === CC[PC + 1] && "0" === CC[PC + 2] ? " " : "_", PC += 2), -1 !== cA("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", DC) ? (oC += DC, aC = !1) : aC || (oC += "_", aC = !0)
          }
          return oC
        }(oC[1]);
      return "" === aC ? DC[0] : QA[lC].tag + " " + aC
    }

    function xA(CC, DC) {
      var lC;
      const oC = /[^\n]+/g,
        aC = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        PC = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let AC = null,
        KC = null,
        LC = (0, ma.k)(ma.W, oC, [CC]);
      for (; null !== LC;) {
        const lC = (0, ma.k)(ma.W, aC, [LC[0]]),
          vC = null === DC ? -1 : cA(LC[0], DC);
        if (-1 !== vC) {
          if (null !== lC) return EA(LC[0], lC);
          const CC = kA(LC[0], vC),
            DC = (0, ma.k)(ma.W, vA, [LC[0]]),
            oC = null !== (0, ma.k)(ma.W, bA, [CC]) ? CC : null === DC ? null : DC[1],
            aC = null === oC ? null : (0, ma.k)(ma.W, PC, [oC]);
          if (null !== aC && "" !== aC[1]) return aC[1]
        }
        null !== lC && (null === AC ? AC = lC[0] : null === KC && lC[0] !== AC && (KC = 0 === cA(lC[0], aA.e) ? RA(LC[0], lC) : lC[0])), LC = (0, ma.k)(ma.W, oC, [CC])
      }
      return null !== (lC = KC) && void 0 !== lC ? lC : null === AC ? "none" : "own"
    }
    const nA = /:(\d+):(\d+)\)?$/;

    function wA(CC, DC) {
      const lC = (0, ma.k)(ma.W, nA, [DC]);
      return null === lC ? CC : CC + ":" + lC[1] + ":" + lC[2]
    }

    function uA(CC) {
      const DC = /[^\n]+/g,
        lC = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let oC = null,
        aC = "",
        PC = !1,
        AC = (0, ma.k)(ma.W, DC, [CC]);
      for (; null !== AC;) {
        const KC = (0, ma.k)(ma.W, lC, [AC[0]]),
          LC = null === KC ? (0, ma.k)(ma.W, vA, [AC[0]]) : null,
          vC = null !== LC && null !== (0, ma.k)(ma.W, bA, [LC[1]]) && 0 !== cA(LC[1], "wasm:") ? LC[1] : null;
        if (null === oC) null !== KC ? (oC = KC[2], aC = KC[4]) : null !== vC && (oC = "");
        else if (null !== KC) {
          if (PC = !0, "" !== KC[1]) return {
            reader: "inline",
            frame: wA("blob", AC[0])
          };
          if (KC[2] !== oC) {
            const CC = "moz-extension" === KC[3] || "safari-web-extension" === KC[3];
            let DC = "";
            for (let lC = 0; lC < KC[5].length && lC < 20; lC++) DC += KC[5][lC];
            return {
              reader: CC ? KC[3] : KC[2],
              frame: wA("" === DC ? "-" : DC, AC[0])
            }
          }
          if (KC[4] !== aC) return {
            reader: "inline",
            frame: wA("inline", AC[0])
          }
        } else if (null !== vC) {
          const CC = -1 !== cA(AC[0], "userscript") || -1 !== cA(AC[0], ".user.js");
          return {
            reader: CC ? "userscript" : "inline",
            frame: wA(CC ? "userscript" : "eval", AC[0])
          }
        }
        AC = (0, ma.k)(ma.W, DC, [CC])
      }
      const KC = PC ? "own" : "unknown";
      return {
        reader: KC,
        frame: KC
      }
    }

    function jA(CC, DC) {
      return (0, oA.g)(function(CC) {
        if ("string" !== typeof CC || 0 === CC.length) return "-";
        let DC = 2166136261;
        const lC = CC.length < 4096 ? CC.length : 4096;
        for (let aC = 0; aC <= lC; aC++) DC ^= aC === lC ? CC.length : (0, ma.k)(ma.hb, CC, [aC]), DC = DC + (DC << 1) + (DC << 4) + (DC << 7) + (DC << 8) + (DC << 24) >>> 0;
        let oC = "";
        for (let aC = 28; aC >= 0; aC -= 4) oC += "0123456789abcdef" [DC >>> aC & 15];
        return oC
      }(DC), uA(CC).frame)
    }
    const SA = (CC, DC) => CC.includes(DC),
      BA = CC => {
        try {
          return CC()
        } catch {
          return !1
        }
      },
      sA = -1,
      ZA = CC => {
        try {
          return CC()
        } catch {
          return sA
        }
      };

    function UA(CC, DC) {
      return {
        probe: (lC, oC, aC) => {
          try {
            return ((lC, oC, aC) => {
              switch (lC) {
                case Bl.nc.StackCheck:
                  return DC.stackCheck() ? 1 : 0;
                case Bl.nc.ConfirmMesh:
                  return DC.confirmMesh();
                case Bl.nc.IndexPassReplaced:
                  return DC.indexPassReplaced() ? 1 : 0;
                case Bl.nc.ProductSubChanged:
                  return DC.productSubChanged() ? 1 : 0;
                case Bl.nc.RenderStatus:
                  return DC.CK();
                case Bl.nc.Held:
                  return DC.eK();
                case Bl.nc.PlayerKilledSubs:
                  return DC.playerKilledSubs();
                case Bl.bb: {
                  const lC = DC.getComplete();
                  return null === lC ? 0 : (0, ma.k)(ma.x, ma.ob, [lC, new ma.c((0, ma.I)(CC()), oC, aC)]).written
                }
                default:
                  return 0
              }
            })(lC, oC, aC)
          } catch {
            return Bl.ec
          }
        }
      }
    }
    class TA {
      constructor(CC) {
        this.write = CC, this.flagsWritten = 0, this.written = (0, ma.o)(null)
      }
      jc(CC) {
        let {
          flags: DC,
          values: lC
        } = CC;
        for (let oC = 0; oC < lC.length; oC++) this.value(lC[oC][0], lC[oC][1]);
        this.setFlags(DC | Bl.d.Ready)
      }
      value(CC, DC) {
        this.written[CC] !== DC && this.write(CC, DC, 0) && (this.written[CC] = DC)
      }
      setFlags(CC) {
        const DC = CC & ~this.flagsWritten;
        0 !== DC && this.write(Bl.g.Flags, DC, DC) && (this.flagsWritten |= DC)
      }
      originStackHit() {
        return this.write(Bl.g.Flags, Bl.d.OriginStackHit, Bl.d.OriginStackHit)
      }
    }
    const dA = {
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
      MA = 1e3;
    let IA;
    const eA = ["length", 0, 3, 2, 1, void 0, 33554432, 67108864, "d", "g", "h", 73, null, "s", "c3RhY2", "cw==", !1, 1e5, "f", 249, 60, 4, "s=", "string", "stack", "name", "a", ")", "c", "No redacted path provided", "--version", "-v", " (stan", "dalone", " (loca", "l)", !0, "b", 5, 1023, 88, 76, 65536, 173, 10, 55296, 56320, 178, 6, 12, 63, 128, 219, 184, "e", 192, "Invalid byte index", 255, 224, 143, 31, "Invalid continuation byte", 240, 15, 115, 7, 18, "(c=ak(<~F$VU'", "9f)~><&85dBPL", "-module/from", "?", "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];cas", "e T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-19", "9)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144", 80, "o", 242, 194, 125, "k", 191, 56319, 64512, 37, 65535, 213, 29, 57343, "Lone s", "urroga", "te U+", 16, 4294967168, 4294965248, 4294901760, 4292870144, 100, 212, 2048, 248, 1114111, "Invalid UTF-8 detected", "3.0.0", "undefi", "ned", 8, 223, "YYmgsB", 512, "012345", 187, 123, 233, 27, 206, 101, 225, 89, 24, 32, 52, 19, 64, 45, 81, 207, 228, 132, "functi", "on", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", 75, "': ", 54, 144, 158, 172, 121, 208, 209, 58, 116, "protot", "ype", "decode", "I=", "p", "eTR5bm", "r", "v", "t", "My", "check", "codes", "count", "E", "Hd", "chEven", "dispat", "now", 48, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "q", "y", "u", "None", 11, 13, "En", "tOverw", "ritten", "plete"];

    function qA() {}

    function tA() {
      tA = function() {}
    }
    IA = function(CC) {
      let DC = arguments[eA[0]] > eA[4] && arguments[eA[4]] !== eA[5] ? arguments[eA[4]] : (...CC) => (CC[eA[0]] = eA[1], "nAfekr" in qA && function(...CC) {
          function DC(...CC) {
            return CC[eA[0]] = eA[4], CC[eA[1]][eA[4]] * eA[7] + (CC[eA[1]][eA[1]] < eA[1] ? eA[6] | CC[eA[1]][eA[1]] : CC[eA[1]][eA[1]])
          }

          function lC(...CC) {
            switch (CC[eA[0]] = eA[4], ((CC[eA[1]] & eA[6]) !== eA[1]) * eA[4] + (CC[eA[1]] < eA[1]) * eA[3]) {
              case eA[1]:
                return [CC[eA[1]] % eA[6], Math.trunc(CC[eA[1]] / eA[7])];
              case eA[4]:
                return [CC[eA[1]] % eA[6] - eA[6], Math.trunc(CC[eA[1]] / eA[7]) + eA[4]];
              case eA[3]:
                return [((CC[eA[1]] + eA[6]) % eA[6] + eA[6]) % eA[6], Math.round(CC[eA[1]] / eA[7])];
              case eA[2]:
                return [CC[eA[1]] % eA[6], Math.trunc(CC[eA[1]] / eA[7])]
            }
          }
          CC[eA[0]] = eA[1], tA(CC[eA[8]] = DC([eA[3], eA[21]]), CC[eA[4]] = DC([eA[4], eA[3]]), CC[eA[3]] = CC[eA[8]] + CC[eA[4]], CC[eA[9]] = CC[eA[3]] - CC[eA[4]], CC[eA[10]] = CC[eA[9]] * eA[3], CC[-eA[11]] = CC[eA[10]] / eA[3], console.log(lC(CC[eA[3]])), console.log(lC(CC[eA[9]])), console.log(lC(CC[eA[10]])), console.log(lC(CC[-eA[11]])))
        }(), eA[12]),
        lC = arguments[eA[0]] > eA[3] && arguments[eA[3]] !== eA[5] ? arguments[eA[3]] : eA[12],
        oC = arguments[eA[0]] > eA[2] && arguments[eA[2]] !== eA[5] ? arguments[eA[2]] : "";
      const aC = window,
        PC = (eA[1], ma[eA[13]])("RXJyb3" + eA[146]),
        AC = (eA[1], ma[eA[13]])(eA[14] + eA[22]),
        KC = (eA[1], ma[eA[13]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        vC = (eA[1], ma[eA[13]])(eA[14] + "tUcmFjZUxpbWl0"),
        bC = (eA[1], ma[eA[13]])("bmF0aXZl"),
        cC = [(eA[1], ma[eA[13]])("bWFpbi5qcw=="), (eA[1], ma[eA[13]])("aW5kZXguanM="), (eA[1], ma[eA[13]])("dXNlcnNjcmlwdA=="), (eA[1], ma[eA[13]])("Y29udGVudC5q" + eA[15]), (eA[1], ma[eA[13]])("b3B0aW9ucy5q" + eA[15]), (eA[1], ma[eA[13]])("cG9wdXAuanM="), (eA[1], ma[eA[13]])("LnVzZXIuanM="), (eA[1], ma[eA[13]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        hC = function(CC) {
          "mOyVkEz" in qA && (module.exports = async (CC = () => {
            throw new Error(eA[29])
          }) => {
            const DC = new Set(process.argv.slice(eA[3]));
            if (!DC.has(eA[30])) {
              if (DC.size !== eA[4]) return eA[16];
              if (!DC.has(eA[31])) return eA[16]
            }
            return await (async (DC, lC) => lC === await CC() ? eA[34] + eA[35] : "")(), eA[36]
          });
          let DC = arguments[eA[0]] > eA[4] && arguments[eA[4]] !== eA[5] ? arguments[eA[4]] : eA[16];
          const lC = aC[PC],
            oC = lC;
          oC[vC] < eA[17] && (oC[vC] = eA[17]);
          let LC = "string" === typeof(bC = (new lC)[AC]) ? bC : `${bC}`;
          var bC;
          const hC = {},
            kC = oC[KC];
          typeof kC === eA[128] + eA[129] && (eA[1], ma[eA[79]])(kC, lC, [hC]);
          let QC = hC[AC];
          DC && (LC = (eA[1], aA[eA[18]])(LC), typeof QC === eA[23] && (QC = (eA[1], aA[eA[18]])(QC)));
          const rC = CC ? cC[eA[0]] : cC[eA[0]] - eA[4];
          for (let yC = eA[1]; yC < rC; yC++) {
            if (SA(LC, cC[yC])) {
              function iC(...CC) {
                CC[eA[0]] = eA[1]
              }
              return "RPuXT2" in qA && iC(), {
                [eA[24]]: LC,
                [eA[25]]: cC[yC]
              }
            }
            if (typeof QC === eA[23] && SA(QC, cC[yC])) {
              function XC(...CC) {
                CC[eA[0]] = eA[1]
              }
              return "AK3_jO" in qA && XC(), {
                [eA[24]]: QC,
                [eA[25]]: cC[yC]
              }
            }
          }
          return eA[12]
        },
        kC = function(CC) {
          "wN3Li6" + eA[149] in qA && function(...CC) {
            tA(CC[eA[0]] = eA[1], CC[eA[26]] = eA[67] + eA[68] + eA[69], CC[eA[4]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + eA[70], CC[eA[28]] = eA[71] + eA[72] + eA[73] + eA[27], CC[eA[26]].match(CC[eA[4]] + CC[eA[28]]))
          }();
          let DC = arguments[eA[0]] > eA[4] && arguments[eA[4]] !== eA[5] ? arguments[eA[4]] : eA[16];
          return hC(CC, DC) !== eA[12]
        };
      let QC = eA[12],
        rC = eA[12],
        yC = eA[12],
        iC = eA[12];
      const XC = (...CC) => {
        CC[eA[0]] = eA[4], "N2elqcT" in qA && (module.exports = async (CC = () => {
          throw new Error(eA[29])
        }) => {
          const DC = new Set(process.argv.slice(eA[3]));
          if (!DC.has(eA[30])) {
            if (DC.size !== eA[4]) return eA[16];
            if (!DC.has(eA[31])) return eA[16]
          }
          return await (async (DC, lC) => lC === await CC() ? eA[34] + eA[35] : "")(), eA[36]
        });
        try {
          return CC[eA[1]]()
        } catch {
          function DC(...CC) {
            CC[eA[0]] = eA[1]
          }
          return "ZBGaM1" + eA[171] in qA && DC(), eA[36]
        }
      };
      let RC = eA[16];
      const EC = () => {
          !RC && (eA[1], ma[eA[150]])() && (RC = eA[36])
        },
        xC = (...CC) => {
          CC[eA[0]] = eA[4], "gyEXldN" in qA && function() {
            ! function(...CC) {
              function DC(...CC) {
                for (tA(CC[eA[0]] = eA[4], CC[eA[26]] = [], CC[eA[37]] = eA[1], CC[eA[2]] = CC[eA[1]].length, CC[eA[21]] = eA[5], CC[eA[38]] = eA[5]); CC[eA[37]] < CC[eA[2]];) tA(CC[eA[21]] = CC[eA[1]].charCodeAt(CC[eA[37]]++), CC[eA[21]] >= eA[45] && CC[eA[21]] <= eA[81] && CC[eA[37]] < CC[eA[2]] ? (CC[eA[38]] = CC[eA[1]].charCodeAt(CC[eA[37]]++), (CC[eA[38]] & eA[82]) == eA[46] ? CC[eA[26]].push(((CC[eA[21]] & eA[39]) << eA[44]) + (CC[eA[38]] & eA[39]) + eA[42]) : (CC[eA[26]].push(CC[eA[21]]), CC[eA[37]]--)) : CC[eA[26]].push(CC[eA[21]]));
                return CC[eA[26]]
              }

              function lC(...DC) {
                for (tA(DC[eA[0]] = eA[4], DC[eA[4]] = DC[eA[1]].length, DC[-eA[40]] = -eA[4], DC[-eA[41]] = eA[5], DC[eA[21]] = ""); ++DC[-eA[40]] < DC[eA[4]];) DC[-eA[41]] = DC[eA[1]][DC[-eA[40]]], DC[-eA[41]] > eA[84] && tA(DC[-eA[41]] -= eA[42], DC[eA[21]] += CC[-eA[43]](DC[-eA[41]] >>> eA[44] & eA[39] | eA[45]), DC[-eA[41]] = eA[46] | DC[-eA[41]] & eA[39]), DC[eA[21]] += CC[-eA[43]](DC[-eA[41]]);
                return DC[eA[21]]
              }

              function oC(...CC) {
                if (CC[eA[0]] = eA[4], CC[eA[1]] >= eA[45] && CC[eA[1]] <= eA[87]) throw Error(eA[88] + eA[89] + eA[90] + CC[eA[1]].toString(eA[91]).toUpperCase() + " is not a scalar value")
              }

              function aC(...DC) {
                return DC[eA[0]] = eA[3], CC[-eA[43]](DC[eA[1]] >> DC[eA[4]] & eA[50] | eA[51])
              }

              function PC(...DC) {
                return DC[eA[0]] = eA[4], (DC[eA[1]] & eA[92]) == eA[1] ? CC[-eA[43]](DC[eA[1]]) : (DC[-eA[47]] = "", (DC[eA[1]] & eA[93]) == eA[1] ? DC[-eA[47]] = CC[-eA[43]](DC[eA[1]] >> eA[48] & eA[60] | eA[55]) : (DC[eA[1]] & eA[94]) == eA[1] ? tA(oC(DC[eA[1]]), DC[-eA[47]] = CC[-eA[43]](DC[eA[1]] >> eA[49] & eA[63] | eA[58]), DC[-eA[47]] += aC(DC[eA[1]], eA[48])) : (DC[eA[1]] & eA[95]) == eA[1] && tA(DC[-eA[47]] = CC[-eA[43]](DC[eA[1]] >> eA[66] & eA[65] | eA[62]), DC[-eA[47]] += aC(DC[eA[1]], eA[49]), DC[-eA[47]] += aC(DC[eA[1]], eA[48])), DC[-eA[47]] += CC[-eA[43]](DC[eA[1]] & eA[50] | eA[51]), DC[-eA[47]])
              }

              function AC(...CC) {
                for (tA(CC[eA[0]] = eA[4], CC[eA[26]] = DC(CC[eA[1]]), CC[-eA[52]] = CC[eA[26]].length, CC[eA[28]] = -eA[4], CC[eA[53]] = eA[5], CC[eA[54]] = ""); ++CC[eA[28]] < CC[-eA[52]];) tA(CC[eA[53]] = CC[eA[26]][CC[eA[28]]], CC[eA[54]] += PC(CC[eA[53]]));
                return CC[eA[54]]
              }

              function KC(...DC) {
                if (DC[eA[0]] = eA[1], CC[eA[37]] >= CC[eA[2]]) throw Error(eA[56]);
                if (tA(DC[eA[28]] = CC[eA[21]][CC[eA[37]]] & eA[57], CC[eA[37]]++), (DC[eA[28]] & eA[55]) == eA[51]) return DC[eA[28]] & eA[50];
                throw Error(eA[61])
              }

              function LC(...DC) {
                if (tA(DC[eA[0]] = eA[1], DC[-eA[4]] = eA[5], DC[eA[59]] = eA[5], DC[eA[28]] = eA[5], DC[-eA[64]] = eA[5], DC[eA[54]] = eA[5]), CC[eA[37]] > CC[eA[2]]) throw Error(eA[56]);
                if (CC[eA[37]] == CC[eA[2]]) return eA[16];
                if (tA(DC[-eA[4]] = CC[eA[21]][CC[eA[37]]] & eA[57], CC[eA[37]]++), (DC[-eA[4]] & eA[51]) == eA[1]) return DC[-eA[4]];
                if ((DC[-eA[4]] & eA[58]) == eA[55]) {
                  if (tA(DC[eA[59]] = KC(), DC[eA[54]] = (DC[-eA[4]] & eA[60]) << eA[48] | DC[eA[59]]), DC[eA[54]] >= eA[51]) return DC[eA[54]];
                  throw Error(eA[61])
                }
                if ((DC[-eA[4]] & eA[62]) == eA[58]) {
                  if (tA(DC[eA[59]] = KC(), DC[eA[28]] = KC(), DC[eA[54]] = (DC[-eA[4]] & eA[63]) << eA[49] | DC[eA[59]] << eA[48] | DC[eA[28]]), DC[eA[54]] >= eA[98]) return oC(DC[eA[54]]), DC[eA[54]];
                  throw Error(eA[61])
                }
                if ((DC[-eA[4]] & eA[99]) == eA[62] && (tA(DC[eA[59]] = KC(), DC[eA[28]] = KC(), DC[-eA[64]] = KC(), DC[eA[54]] = (DC[-eA[4]] & eA[65]) << eA[66] | DC[eA[59]] << eA[49] | DC[eA[28]] << eA[48] | DC[-eA[64]]), DC[eA[54]] >= eA[42] && DC[eA[54]] <= eA[100])) return DC[eA[54]];
                throw Error(eA[101])
              }

              function vC(...oC) {
                for (tA(oC[eA[0]] = eA[4], CC[eA[21]] = DC(oC[eA[1]]), CC[eA[2]] = CC[eA[21]].length, CC[eA[37]] = eA[1], oC[eA[4]] = [], oC[eA[3]] = eA[5]);
                  (oC[eA[3]] = LC()) !== eA[16];) oC[eA[4]].push(oC[eA[3]]);
                return lC(oC[eA[4]])
              }
              tA(CC[eA[0]] = eA[4], CC[-eA[43]] = String.fromCharCode), tA(CC[eA[21]] = eA[5], CC[eA[2]] = eA[5], CC[eA[37]] = eA[5]), tA(CC[eA[1]].version = eA[102], CC[eA[1]].encode = AC, CC[eA[1]].decode = vC)
            }(typeof exports === eA[103] + eA[104] ? this.utf8 = {} : exports)
          }();
          try {
            return CC[eA[1]]()
          } catch {
            return eA[5]
          }
        },
        nC = (...CC) => {
          CC[eA[0]] = eA[4];
          try {
            function DC(...CC) {
              tA(CC[eA[0]] = eA[1], CC[eA[37]] = eA[67] + eA[68] + eA[69], CC[-eA[74]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + eA[70], CC[eA[8]] = eA[71] + eA[72] + eA[73] + eA[27], CC[eA[37]].match(CC[-eA[74]] + CC[eA[8]]))
            }
            return "aCls5r" + eA[13] in qA && DC(), CC[eA[1]](), eA[36]
          } catch {
            return eA[16]
          }
        },
        wC = (eA[1], ma[eA[13]])("a29qbzYzb25i"),
        uC = (eA[1], ma[eA[75]])(eA[12]);
      let jC = eA[12],
        SC = eA[16],
        BC = eA[16];
      const sC = (eA[1], ma[eA[75]])(eA[12]);
      let ZC = eA[1];
      const UC = (eA[1], ma[eA[75]])(eA[12]);
      let TC = eA[1];
      const dC = (eA[1], ma[eA[75]])(eA[12]);
      let MC = eA[16],
        IC = eA[16];
      const eC = (...DC) => {
          if (DC[eA[0]] = eA[3], DC[eA[1]] === CC) {
            function PC(...CC) {
              tA(CC[eA[0]] = eA[1], CC[-eA[78]] = function(...DC) {
                return DC[eA[0]] = eA[3], CC[-eA[76]]({}, DC[eA[1]], DC[eA[4]])
              }, CC[-eA[76]] = function(...DC) {
                if (tA(DC[eA[0]] = eA[2], DC[-eA[62]] = {}), DC[eA[1]][DC[eA[4]] + DC[eA[3]]] !== eA[5]) return DC[eA[1]][DC[eA[4]] + DC[eA[3]]];
                if (DC[eA[4]] === DC[eA[3]]) return eA[36];
                for (DC[eA[21]] = eA[1]; DC[eA[21]] < DC[eA[4]].length; DC[eA[21]]++) DC[-eA[62]][DC[eA[4]][DC[eA[21]]]] === eA[5] && (DC[-eA[62]][DC[eA[4]][DC[eA[21]]]] = eA[1]), DC[-eA[62]][DC[eA[3]][DC[eA[21]]]] === eA[5] && (DC[-eA[62]][DC[eA[3]][DC[eA[21]]]] = eA[1]), tA(DC[-eA[62]][DC[eA[4]][DC[eA[21]]]]++, DC[-eA[62]][DC[eA[3]][DC[eA[21]]]]--);
                for (DC[eA[38]] in DC[-eA[62]])
                  if (DC[-eA[62]][DC[eA[38]]] !== eA[1]) return DC[eA[1]][DC[eA[4]] + DC[eA[3]]] = eA[16], eA[16];
                for (DC[eA[77]] = eA[4]; DC[eA[77]] < DC[eA[4]].length; DC[eA[77]]++)
                  if (CC[-eA[76]](DC[eA[1]], DC[eA[4]].substr(eA[1], DC[eA[77]]), DC[eA[3]].substr(eA[1], DC[eA[77]])) && CC[-eA[76]](DC[eA[1]], DC[eA[4]].substr(DC[eA[77]]), DC[eA[3]].substr(DC[eA[77]])) || CC[-eA[76]](DC[eA[1]], DC[eA[4]].substr(eA[1], DC[eA[77]]), DC[eA[3]].substr(DC[eA[3]].length - DC[eA[77]])) && CC[-eA[76]](DC[eA[1]], DC[eA[4]].substr(DC[eA[77]]), DC[eA[3]].substr(eA[1], DC[eA[3]].length - DC[eA[77]]))) return DC[eA[1]][DC[eA[4]] + DC[eA[3]]] = eA[36], eA[36];
                return DC[eA[1]][DC[eA[4]] + DC[eA[3]]] = eA[16], eA[16]
              }, console.log(CC[-eA[78]]))
            }
            if ("KDizuux" in qA && PC(), jC === eA[12]) {
              function AC() {
                ! function(...CC) {
                  function DC(...CC) {
                    for (tA(CC[eA[0]] = eA[4], CC[eA[4]] = [], CC[-eA[80]] = eA[1], CC[eA[28]] = CC[eA[1]].length, CC[eA[21]] = eA[5], CC[eA[54]] = eA[5]); CC[-eA[80]] < CC[eA[28]];) tA(CC[eA[21]] = CC[eA[1]].charCodeAt(CC[-eA[80]]++), CC[eA[21]] >= eA[45] && CC[eA[21]] <= eA[81] && CC[-eA[80]] < CC[eA[28]] ? (CC[eA[54]] = CC[eA[1]].charCodeAt(CC[-eA[80]]++), (CC[eA[54]] & eA[82]) == eA[46] ? CC[eA[4]].push(((CC[eA[21]] & eA[39]) << eA[44]) + (CC[eA[54]] & eA[39]) + eA[42]) : (CC[eA[4]].push(CC[eA[21]]), CC[-eA[80]]--)) : CC[eA[4]].push(CC[eA[21]]));
                    return CC[eA[4]]
                  }

                  function lC(...CC) {
                    if (CC[eA[0]] = eA[4], CC[eA[1]] >= eA[45] && CC[eA[1]] <= eA[87]) throw Error(eA[88] + eA[89] + eA[90] + CC[eA[1]].toString(eA[91]).toUpperCase() + " is not a scalar valu" + eA[54])
                  }

                  function oC(...DC) {
                    return DC[eA[0]] = eA[3], CC[eA[86]](DC[eA[1]] >> DC[eA[4]] & eA[50] | eA[51])
                  }

                  function aC(...DC) {
                    return DC[eA[0]] = eA[4], (DC[eA[1]] & eA[92]) == eA[1] ? CC[eA[86]](DC[eA[1]]) : (DC[eA[26]] = "", (DC[eA[1]] & eA[93]) == eA[1] ? DC[eA[26]] = CC[eA[86]](DC[eA[1]] >> eA[48] & eA[60] | eA[55]) : (DC[eA[1]] & eA[94]) == eA[1] ? tA(lC(DC[eA[1]]), DC[eA[26]] = CC[eA[86]](DC[eA[1]] >> eA[49] & eA[63] | eA[58]), DC[eA[26]] += oC(DC[eA[1]], eA[48])) : (DC[eA[1]] & eA[95]) == eA[1] && tA(DC[eA[26]] = CC[eA[86]](DC[eA[1]] >> eA[66] & eA[65] | eA[62]), DC[eA[26]] += oC(DC[eA[1]], eA[49]), DC[eA[26]] += oC(DC[eA[1]], eA[48])), DC[eA[26]] += CC[eA[86]](DC[eA[1]] & eA[50] | eA[51]), DC[eA[26]])
                  }

                  function PC(...DC) {
                    if (DC[eA[0]] = eA[1], CC[eA[3]] >= CC[eA[96]]) throw Error(eA[56]);
                    if (tA(DC[eA[37]] = CC[eA[21]][CC[eA[3]]] & eA[57], CC[eA[3]]++), (DC[eA[37]] & eA[55]) == eA[51]) return DC[eA[37]] & eA[50];
                    throw Error(eA[61])
                  }

                  function AC(...DC) {
                    if (tA(DC[eA[0]] = eA[1], DC[eA[26]] = eA[5], DC[eA[37]] = eA[5], DC[eA[28]] = eA[5], DC[eA[2]] = eA[5], DC[-eA[97]] = eA[5]), CC[eA[3]] > CC[eA[96]]) throw Error(eA[56]);
                    if (CC[eA[3]] == CC[eA[96]]) return eA[16];
                    if (tA(DC[eA[26]] = CC[eA[21]][CC[eA[3]]] & eA[57], CC[eA[3]]++), (DC[eA[26]] & eA[51]) == eA[1]) return DC[eA[26]];
                    if ((DC[eA[26]] & eA[58]) == eA[55]) {
                      if (tA(DC[eA[37]] = PC(), DC[-eA[97]] = (DC[eA[26]] & eA[60]) << eA[48] | DC[eA[37]]), DC[-eA[97]] >= eA[51]) return DC[-eA[97]];
                      throw Error(eA[61])
                    }
                    if ((DC[eA[26]] & eA[62]) == eA[58]) {
                      if (tA(DC[eA[37]] = PC(), DC[eA[28]] = PC(), DC[-eA[97]] = (DC[eA[26]] & eA[63]) << eA[49] | DC[eA[37]] << eA[48] | DC[eA[28]]), DC[-eA[97]] >= eA[98]) return lC(DC[-eA[97]]), DC[-eA[97]];
                      throw Error(eA[61])
                    }
                    if ((DC[eA[26]] & eA[99]) == eA[62] && (tA(DC[eA[37]] = PC(), DC[eA[28]] = PC(), DC[eA[2]] = PC(), DC[-eA[97]] = (DC[eA[26]] & eA[65]) << eA[66] | DC[eA[37]] << eA[49] | DC[eA[28]] << eA[48] | DC[eA[2]]), DC[-eA[97]] >= eA[42] && DC[-eA[97]] <= eA[100])) return DC[-eA[97]];
                    throw Error(eA[101])
                  }
                  tA(CC[eA[0]] = eA[4], CC[eA[86]] = String.fromCharCode), tA(CC[eA[21]] = eA[5], CC[eA[96]] = eA[5], CC[eA[3]] = eA[5]), tA(CC[eA[1]].version = eA[102], CC[eA[1]].encode = function(...CC) {
                    for (tA(CC[eA[0]] = eA[4], CC[eA[4]] = DC(CC[eA[1]]), CC[eA[37]] = CC[eA[4]].length, CC[eA[28]] = -eA[4], CC[eA[21]] = eA[5], CC[eA[38]] = ""); ++CC[eA[28]] < CC[eA[37]];) tA(CC[eA[21]] = CC[eA[4]][CC[eA[28]]], CC[eA[38]] += aC(CC[eA[21]]));
                    return CC[eA[38]]
                  }, CC[eA[1]].decode = function(...lC) {
                    for (tA(lC[eA[0]] = eA[4], CC[eA[21]] = DC(lC[eA[1]]), CC[eA[96]] = CC[eA[21]].length, CC[eA[3]] = eA[1], lC[eA[4]] = [], lC[-eA[55]] = eA[5]);
                      (lC[-eA[55]] = AC()) !== eA[16];) lC[eA[4]].push(lC[-eA[55]]);
                    return function(...DC) {
                      for (tA(DC[eA[0]] = eA[4], DC[eA[26]] = DC[eA[1]].length, DC[eA[83]] = -eA[4], DC[eA[28]] = eA[5], DC[-eA[85]] = ""); ++DC[eA[83]] < DC[eA[26]];) DC[eA[28]] = DC[eA[1]][DC[eA[83]]], DC[eA[28]] > eA[84] && tA(DC[eA[28]] -= eA[42], DC[-eA[85]] += CC[eA[86]](DC[eA[28]] >>> eA[44] & eA[39] | eA[45]), DC[eA[28]] = eA[46] | DC[eA[28]] & eA[39]), DC[-eA[85]] += CC[eA[86]](DC[eA[28]]);
                      return DC[-eA[85]]
                    }(lC[eA[4]])
                  })
                }(typeof exports === eA[103] + eA[104] ? this.utf8 = {} : exports)
              }
              "YAkmdw" + eA[79] in qA && AC(), jC = typeof DC[eA[4]] === eA[167] ? DC[eA[4]] : -eA[4]
            } else SC = eA[36];
            return
          }
          const lC = uC[DC[eA[1]]];
          if (!DC[eA[4]]) {
            function KC(...CC) {
              tA(CC[eA[0]] = eA[1], CC[-eA[123]] = function(...CC) {
                function DC(...CC) {
                  return CC[eA[0]] = eA[3], AC(aC(KC(CC[eA[1]]), KC(CC[eA[4]])))
                }

                function lC(...CC) {
                  return CC[eA[0]] = eA[2],
                    function(...CC) {
                      var DC, lC, oC, aC;
                      for (tA(CC[eA[0]] = eA[3], CC[eA[3]] = CC[eA[4]].length, CC[eA[2]] = Array()), CC[-eA[113]] = Array(Math.ceil(CC[eA[1]].length / eA[3])), DC = eA[1]; DC < CC[-eA[113]].length; DC++) CC[-eA[113]][DC] = CC[eA[1]].charCodeAt(DC * eA[3]) << eA[105] | CC[eA[1]].charCodeAt(DC * eA[3] + eA[4]);
                      for (; CC[-eA[113]].length > eA[1];) {
                        for (tA(aC = Array(), oC = eA[1]), DC = eA[1]; DC < CC[-eA[113]].length; DC++) tA(oC = (oC << eA[91]) + CC[-eA[113]][DC], lC = Math.floor(oC / CC[eA[3]]), oC -= lC * CC[eA[3]]), (aC.length > eA[1] || lC > eA[1]) && (aC[aC.length] = lC);
                        tA(CC[eA[2]][CC[eA[2]].length] = oC, CC[-eA[113]] = aC)
                      }
                      for (CC[eA[8]] = "", DC = CC[eA[2]].length - eA[4]; DC >= eA[1]; DC--) CC[eA[8]] += CC[eA[4]].charAt(CC[eA[2]][DC]);
                      for (CC[eA[114]] = Math.ceil(CC[eA[1]].length * eA[105] / (Math.log(CC[eA[4]].length) / Math.log(eA[3]))), DC = CC[eA[8]].length; DC < CC[eA[114]]; DC++) CC[eA[8]] = CC[eA[4]][eA[1]] + CC[eA[8]];
                      return CC[eA[8]]
                    }(aC(KC(CC[eA[1]]), KC(CC[eA[4]])), CC[eA[3]])
                }

                function aC(...CC) {
                  tA(CC[eA[0]] = eA[3], CC[eA[26]] = LC(CC[eA[1]])), CC[eA[26]].length > eA[91] && (CC[eA[26]] = XC(CC[eA[26]], CC[eA[1]].length * eA[105]));
                  var DC = Array(eA[91]),
                    lC = Array(eA[91]);
                  for (CC[eA[37]] = eA[1]; CC[eA[37]] < eA[91]; CC[eA[37]]++) tA(DC[CC[eA[37]]] = 909522486 ^ CC[eA[26]][CC[eA[37]]], lC[CC[eA[37]]] = 1549556828 ^ CC[eA[26]][CC[eA[37]]]);
                  return CC[-eA[106]] = XC(DC.concat(LC(CC[eA[4]])), eA[108] + CC[eA[4]].length * eA[105]), vC(XC(lC.concat(CC[-eA[106]]), function(...CC) {
                    if (CC[eA[0]] = eA[2], CC[eA[1]] === eA[107]) return CC[eA[4]] + CC[eA[3]]
                  }(eA[107], eA[108], 256)))
                }

                function PC(...DC) {
                  DC[eA[0]] = eA[4];
                  try {
                    CC[eA[26]]
                  } catch (oC) {
                    CC[eA[26]] = eA[1]
                  }
                  for (tA(DC[eA[4]] = CC[eA[26]] ? eA[109] + "6789ABCDEF" : eA[109] + "6789abcdef", DC[eA[3]] = "", DC[eA[110]] = eA[5]), DC[eA[8]] = eA[1]; DC[eA[8]] < DC[eA[1]].length; DC[eA[8]]++) tA(DC[eA[110]] = DC[eA[1]].charCodeAt(DC[eA[8]]), DC[eA[3]] += DC[eA[4]].charAt(DC[eA[110]] >>> eA[21] & eA[63]) + DC[eA[4]].charAt(DC[eA[110]] & eA[63]));
                  return DC[eA[3]]
                }

                function AC(...DC) {
                  DC[eA[0]] = eA[4];
                  try {
                    CC[eA[4]]
                  } catch (oC) {
                    CC[eA[4]] = ""
                  }
                  for (tA(DC[-eA[112]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", DC[eA[37]] = "", DC[eA[28]] = DC[eA[1]].length), DC[eA[8]] = eA[1]; DC[eA[8]] < DC[eA[28]]; DC[eA[8]] += eA[2])
                    for (DC[eA[99]] = DC[eA[1]].charCodeAt(DC[eA[8]]) << eA[91] | (DC[eA[8]] + eA[4] < DC[eA[28]] ? DC[eA[1]].charCodeAt(DC[eA[8]] + eA[4]) << eA[105] : eA[1]) | (DC[eA[8]] + eA[3] < DC[eA[28]] ? DC[eA[1]].charCodeAt(DC[eA[8]] + eA[3]) : eA[1]), DC[eA[111]] = eA[1]; DC[eA[111]] < eA[21]; DC[eA[111]]++) DC[eA[8]] * eA[105] + DC[eA[111]] * eA[48] > DC[eA[1]].length * eA[105] ? DC[eA[37]] += CC[eA[4]] : DC[eA[37]] += DC[-eA[112]].charAt(DC[eA[99]] >>> eA[48] * (eA[2] - DC[eA[111]]) & eA[50]);
                  return DC[eA[37]]
                }

                function KC(...CC) {
                  var DC, lC;
                  for (tA(CC[eA[0]] = eA[4], CC[eA[4]] = "", CC[eA[3]] = -eA[4]); ++CC[eA[3]] < CC[eA[1]].length;) tA(DC = CC[eA[1]].charCodeAt(CC[eA[3]]), lC = CC[eA[3]] + eA[4] < CC[eA[1]].length ? CC[eA[1]].charCodeAt(CC[eA[3]] + eA[4]) : eA[1]), eA[45] <= DC && DC <= eA[81] && eA[46] <= lC && lC <= eA[87] && tA(DC = eA[42] + ((DC & eA[39]) << eA[44]) + (lC & eA[39]), CC[eA[3]]++), DC <= 127 ? CC[eA[4]] += String.fromCharCode(DC) : DC <= 2047 ? CC[eA[4]] += String.fromCharCode(eA[55] | DC >>> eA[48] & eA[60], eA[51] | DC & eA[50]) : DC <= eA[84] ? CC[eA[4]] += String.fromCharCode(eA[58] | DC >>> eA[49] & eA[63], eA[51] | DC >>> eA[48] & eA[50], eA[51] | DC & eA[50]) : DC <= 2097151 && (CC[eA[4]] += String.fromCharCode(eA[62] | DC >>> eA[66] & eA[65], eA[51] | DC >>> eA[49] & eA[50], eA[51] | DC >>> eA[48] & eA[50], eA[51] | DC & eA[50]));
                  return CC[eA[4]]
                }

                function LC(...CC) {
                  for (tA(CC[eA[0]] = eA[4], CC[eA[117]] = Array(CC[eA[1]].length >> eA[3])), CC[eA[37]] = eA[1]; CC[eA[37]] < CC[eA[117]].length; CC[eA[37]]++) CC[eA[117]][CC[eA[37]]] = eA[1];
                  for (CC[eA[37]] = eA[1]; CC[eA[37]] < CC[eA[1]].length * eA[105]; CC[eA[37]] += eA[105]) CC[eA[117]][CC[eA[37]] >> eA[38]] |= (CC[eA[1]].charCodeAt(CC[eA[37]] / eA[105]) & eA[57]) << eA[118] - CC[eA[37]] % eA[119];
                  return CC[eA[117]]
                }

                function vC(...CC) {
                  for (tA(CC[eA[0]] = eA[4], CC[-eA[120]] = ""), CC[eA[3]] = eA[1]; CC[eA[3]] < CC[eA[1]].length * eA[119]; CC[eA[3]] += eA[105]) CC[-eA[120]] += String.fromCharCode(CC[eA[1]][CC[eA[3]] >> eA[38]] >>> eA[118] - CC[eA[3]] % eA[119] & eA[57]);
                  return CC[-eA[120]]
                }

                function bC(...CC) {
                  return CC[eA[0]] = eA[3], CC[eA[1]] >>> CC[eA[4]] | CC[eA[1]] << eA[119] - CC[eA[4]]
                }

                function cC(...CC) {
                  return CC[eA[0]] = eA[3], CC[eA[1]] >>> CC[eA[4]]
                }

                function hC(...CC) {
                  return CC[eA[0]] = eA[2], CC[eA[1]] & CC[eA[4]] ^ ~CC[eA[1]] & CC[eA[3]]
                }

                function kC(...CC) {
                  return CC[eA[0]] = eA[2], CC[eA[1]] & CC[eA[4]] ^ CC[eA[1]] & CC[eA[3]] ^ CC[eA[4]] & CC[eA[3]]
                }

                function QC(...CC) {
                  return CC[eA[0]] = eA[4], bC(CC[eA[1]], eA[3]) ^ bC(CC[eA[1]], eA[175]) ^ bC(CC[eA[1]], 22)
                }

                function rC(...CC) {
                  return CC[eA[0]] = eA[4], bC(CC[eA[1]], eA[48]) ^ bC(CC[eA[1]], eA[174]) ^ bC(CC[eA[1]], 25)
                }

                function yC(...CC) {
                  return CC[eA[0]] = eA[4], bC(CC[eA[1]], eA[65]) ^ bC(CC[eA[1]], eA[66]) ^ cC(CC[eA[1]], eA[2])
                }

                function iC(...CC) {
                  return CC[eA[0]] = eA[4], bC(CC[eA[1]], 17) ^ bC(CC[eA[1]], eA[121]) ^ cC(CC[eA[1]], eA[44])
                }

                function XC(...DC) {
                  var lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, XC, EC;
                  for (tA(DC[eA[0]] = eA[3], DC[eA[3]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), DC[eA[2]] = new Array(eA[122])), tA(DC[eA[1]][DC[eA[4]] >> eA[38]] |= eA[51] << eA[118] - DC[eA[4]] % eA[119], DC[eA[1]][(DC[eA[4]] + eA[122] >> 9 << eA[21]) + eA[63]] = DC[eA[4]]), bC = eA[1]; bC < DC[eA[1]].length; bC += eA[91]) {
                    for (tA(lC = DC[eA[3]][eA[1]], oC = DC[eA[3]][eA[4]], aC = DC[eA[3]][eA[3]], PC = DC[eA[3]][eA[2]], AC = DC[eA[3]][eA[21]], KC = DC[eA[3]][eA[38]], LC = DC[eA[3]][eA[48]], vC = DC[eA[3]][eA[65]]), cC = eA[1]; cC < eA[122]; cC++) tA(cC < eA[91] ? DC[eA[2]][cC] = DC[eA[1]][cC + bC] : DC[eA[2]][cC] = RC(RC(RC(iC(DC[eA[2]][cC - eA[3]]), DC[eA[2]][cC - eA[65]]), yC(DC[eA[2]][cC - eA[63]])), DC[eA[2]][cC - eA[91]]), XC = RC(RC(RC(RC(vC, rC(AC)), hC(AC, KC, LC)), CC[eA[28]][cC]), DC[eA[2]][cC]), EC = RC(QC(lC), kC(lC, oC, aC)), vC = LC, LC = KC, KC = AC, AC = RC(PC, XC), PC = aC, aC = oC, oC = lC, lC = RC(XC, EC));
                    tA(DC[eA[3]][eA[1]] = RC(lC, DC[eA[3]][eA[1]]), DC[eA[3]][eA[4]] = RC(oC, DC[eA[3]][eA[4]]), DC[eA[3]][eA[3]] = RC(aC, DC[eA[3]][eA[3]]), DC[eA[3]][eA[2]] = RC(PC, DC[eA[3]][eA[2]]), DC[eA[3]][eA[21]] = RC(AC, DC[eA[3]][eA[21]]), DC[eA[3]][eA[38]] = RC(KC, DC[eA[3]][eA[38]]), DC[eA[3]][eA[48]] = RC(LC, DC[eA[3]][eA[48]]), DC[eA[3]][eA[65]] = RC(vC, DC[eA[3]][eA[65]]))
                  }
                  return DC[eA[3]]
                }

                function RC(...CC) {
                  return tA(CC[eA[0]] = eA[3], CC[eA[26]] = (CC[eA[1]] & eA[84]) + (CC[eA[4]] & eA[84]), CC[eA[2]] = (CC[eA[1]] >> eA[91]) + (CC[eA[4]] >> eA[91]) + (CC[eA[26]] >> eA[91])), CC[eA[2]] << eA[91] | CC[eA[26]] & eA[84]
                }
                return tA(CC[eA[0]] = eA[1], CC[eA[26]] = eA[1], CC[eA[4]] = ""), CC[eA[28]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: function(...CC) {
                    return CC[eA[0]] = eA[4], PC(function(...CC) {
                      return CC[eA[0]] = eA[4], vC(XC(LC(CC[eA[1]]), CC[eA[1]].length * eA[105]))
                    }(KC(CC[eA[1]])))
                  },
                  b64: DC,
                  any: lC,
                  hex_hmac: function(...CC) {
                    return CC[eA[0]] = eA[3], PC(aC(KC(CC[eA[1]]), KC(CC[eA[4]])))
                  },
                  b64_hmac: DC,
                  any_hmac: lC
                }
              }(), console.log(CC[-eA[123]]))
            }
            if ("L62gCE" in qA && KC(), lC) {
              function LC(...CC) {
                function DC(...CC) {
                  if (CC[eA[0]] = eA[4], !CC[eA[1]]) return -eA[4];
                  const lC = DC(CC[eA[1]].left),
                    oC = DC(CC[eA[1]].right),
                    aC = Math.abs(lC - oC);
                  if (lC === 1 / 0 || oC === 1 / 0 || aC > eA[4]) return 1 / 0;
                  return Math.max(lC, oC) + eA[4]
                }
                CC[eA[0]] = eA[1], window.__GLOBAL__HELPERS__ = {
                  buildCharacterMap: function(...CC) {
                    CC[eA[0]] = eA[4];
                    const DC = {};
                    for (let lC of CC[eA[1]].replace(/[^w]/g, "").toLowerCase()) DC[lC] = DC[lC] + eA[4] || eA[4];
                    return DC
                  },
                  isAnagrams: function(...CC) {
                    CC[eA[0]] = eA[3];
                    const DC = buildCharMap(CC[eA[1]]),
                      lC = buildCharMap(CC[eA[4]]);
                    for (let oC in DC)
                      if (DC[oC] !== lC[oC]) return eA[16];
                    return Object.keys(DC).length !== Object.keys(lC).length ? eA[16] : eA[36]
                  },
                  isBalanced: function(...CC) {
                    return CC[eA[0]] = eA[4], DC(CC[eA[1]]) !== 1 / 0
                  },
                  getHeightBalanced: DC
                }
              }
              "hYSYrs" + eA[75] in qA && LC(), BC = eA[36]
            }
            return
          }
          if (DC[eA[1]] !== wC) return void(uC[DC[eA[1]]] = DC[eA[4]]);
          uC[DC[eA[1]]] = eA[36];
          const aC = typeof DC[eA[4]] === eA[23] ? DC[eA[4]] : "" + DC[eA[4]];
          if (!dC[aC])
            if ((eA[1], oA[eA[147]])(aC)) IC = eA[36];
            else if ((eA[1], oA[eA[13]])(aC)) ZC < 8 ? tA(dC[aC] = eA[36], sC[ZC++] = aC, MC ||= (eA[1], oA[eA[75]])(aC)) : !MC && (eA[1], oA[eA[75]])(aC) && tA(dC[aC] = eA[36], sC[8 - eA[4]] = aC, MC = eA[36]);
          else {
            function vC(...CC) {
              tA(CC[eA[0]] = eA[1], CC[-eA[126]] = function(...CC) {
                for (tA(CC[eA[0]] = eA[4], CC[eA[4]] = CC[eA[1]].length, CC[eA[125]] = [], CC[eA[121]] = eA[1], CC[eA[124]] = eA[1], CC[eA[1]].sort(((CC, DC) => CC - DC))), CC[eA[54]] = eA[1]; CC[eA[54]] < CC[eA[4]]; CC[eA[54]]++)
                  if (!(CC[eA[54]] > eA[1] && CC[eA[1]][CC[eA[54]]] === CC[eA[1]][CC[eA[54]] - eA[4]]))
                    for (tA(CC[eA[121]] = CC[eA[54]] + eA[4], CC[eA[124]] = CC[eA[4]] - eA[4]); CC[eA[121]] < CC[eA[124]];)
                      if (CC[eA[1]][CC[eA[54]]] + CC[eA[1]][CC[eA[121]]] + CC[eA[1]][CC[eA[124]]] < eA[1]) CC[eA[121]]++;
                      else if (CC[eA[1]][CC[eA[54]]] + CC[eA[1]][CC[eA[121]]] + CC[eA[1]][CC[eA[124]]] > eA[1]) CC[eA[124]]--;
                else {
                  for (CC[eA[125]].push([CC[eA[1]][CC[eA[54]]], CC[eA[1]][CC[eA[121]]], CC[eA[1]][CC[eA[124]]]]); CC[eA[121]] < CC[eA[124]] && CC[eA[1]][CC[eA[121]]] === CC[eA[1]][CC[eA[121]] + eA[4]];) CC[eA[121]]++;
                  for (; CC[eA[121]] < CC[eA[124]] && CC[eA[1]][CC[eA[124]]] === CC[eA[1]][CC[eA[124]] - eA[4]];) CC[eA[124]]--;
                  tA(CC[eA[121]]++, CC[eA[124]]--)
                }
                return CC[eA[125]]
              }, console.log(CC[-eA[126]]))
            }
            "uJ0wu5D" in qA && vC(), TC < 4 && tA(dC[aC] = eA[36], UC[TC++] = aC)
          }
        },
        qC = (eA[1], PA[eA[18]])(CC),
        tC = qC ? qC.replaced : (() => {
          [][eA[0]] = eA[1], "UslMKe" in qA && function(...CC) {
            var DC;
            tA(CC[eA[0]] = eA[1], DC = function(...CC) {
              tA(CC[eA[0]] = eA[4], this.mc = CC[eA[1]], this.length = eA[1], this.map = {}, this.head = eA[12], this.tail = eA[12])
            }, DC.prototype.get = function(...CC) {
              var DC;
              return tA(CC[eA[0]] = eA[4], DC = this.map[CC[eA[1]]]), DC ? (this.remove(DC), this.insert(DC.key, DC.val), DC.val) : -eA[4]
            }, DC.prototype.put = function(...CC) {
              tA(CC[eA[0]] = eA[3], this.map[CC[eA[1]]] ? (this.remove(this.map[CC[eA[1]]]), this.insert(CC[eA[1]], CC[eA[4]])) : this.length === this.mc ? (this.remove(this.head), this.insert(CC[eA[1]], CC[eA[4]])) : (this.insert(CC[eA[1]], CC[eA[4]]), this.length++))
            }, DC.prototype.remove = function(...CC) {
              tA(CC[eA[0]] = eA[4], CC[eA[4]] = CC[eA[1]].prev, CC[eA[3]] = CC[eA[1]].next), CC[eA[3]] && (CC[eA[3]].prev = CC[eA[4]]), CC[eA[4]] && (CC[eA[4]].next = CC[eA[3]]), this.head === CC[eA[1]] && (this.head = CC[eA[3]]), this.tail === CC[eA[1]] && (this.tail = CC[eA[4]]), delete this.map[CC[eA[1]].key]
            }, DC.prototype.insert = function(...CC) {
              tA(CC[eA[0]] = eA[3], CC[-eA[127]] = new List(CC[eA[1]], CC[eA[4]]), this.tail ? (this.tail.next = CC[-eA[127]], CC[-eA[127]].prev = this.tail, this.tail = CC[-eA[127]]) : (this.tail = CC[-eA[127]], this.head = CC[-eA[127]]), this.map[CC[eA[1]]] = CC[-eA[127]])
            }, console.log(DC))
          }();
          try {
            return aC[CC]
          } catch {
            return eA[5]
          }
        })();
      if (nC((() => {
          aC[CC] = eC
        })), typeof tC === eA[128] + eA[129]) {
        function GD(...CC) {
          CC[eA[0]] = eA[1]
        }
        "KqyB4f" in qA && GD();
        const gD = tC;
        nC(((...CC) => {
          CC[eA[0]] = eA[1], "SIrBqp" in qA && function(...CC) {
            tA(CC[eA[0]] = eA[1], CC[eA[26]] = function(...CC) {
              for (tA(CC[eA[0]] = eA[4], CC[eA[134]] = CC[eA[1]].length, CC[eA[3]] = [], CC[eA[28]] = eA[1]), CC[eA[76]] = eA[1]; CC[eA[76]] < CC[eA[134]]; CC[eA[76]]++) CC[eA[3]].push(CC[eA[76]] !== eA[1] && CC[eA[1]][CC[eA[76]]] > CC[eA[1]][CC[eA[76]] - eA[4]] ? CC[eA[3]][CC[eA[76]] - eA[4]] + eA[4] : eA[4]);
              for (CC[eA[54]] = CC[eA[134]] - eA[4]; CC[eA[54]] >= eA[1]; CC[eA[54]]--) CC[eA[54]] !== CC[eA[134]] - eA[4] && CC[eA[1]][CC[eA[54]]] > CC[eA[1]][CC[eA[54]] + eA[4]] && (CC[eA[3]][CC[eA[54]]] = Math.max(CC[eA[3]][CC[eA[54]]], CC[eA[3]][CC[eA[54]] + eA[4]] + eA[4])), CC[eA[28]] += CC[eA[3]][CC[eA[54]]];
              return CC[eA[28]]
            }, console.log(CC[eA[26]]))
          }(), gD(eC)
        }))
      }
      if (qC) {
        function zD(...CC) {
          tA(CC[eA[0]] = eA[1], CC[-eA[137]] = function(...CC) {
            for (tA(CC[eA[0]] = eA[4], CC[eA[4]] = CC[eA[1]].length, CC[eA[37]] = [], CC[-eA[136]] = eA[1]), CC[eA[21]] = eA[1]; CC[eA[21]] < CC[eA[4]]; CC[eA[21]]++) CC[eA[37]].push(CC[eA[21]] !== eA[1] && CC[eA[1]][CC[eA[21]]] > CC[eA[1]][CC[eA[21]] - eA[4]] ? CC[eA[37]][CC[eA[21]] - eA[4]] + eA[4] : eA[4]);
            for (CC[eA[135]] = CC[eA[4]] - eA[4]; CC[eA[135]] >= eA[1]; CC[eA[135]]--) CC[eA[135]] !== CC[eA[4]] - eA[4] && CC[eA[1]][CC[eA[135]]] > CC[eA[1]][CC[eA[135]] + eA[4]] && (CC[eA[37]][CC[eA[135]]] = Math.max(CC[eA[37]][CC[eA[135]]], CC[eA[37]][CC[eA[135]] + eA[4]] + eA[4])), CC[-eA[136]] += CC[eA[37]][CC[eA[135]]];
            return CC[-eA[136]]
          }, console.log(CC[-eA[137]]))
        }
        "yPUhfU" + eA[75] in qA && zD();
        const YD = qC.reports;
        nC((() => {
          for (const DC in YD)(eA[1], ma[eA[79]])(ma[eA[156]], YD, [DC]) && DC !== CC && eC(DC, YD[DC])
        }))
      }
      const FC = qC ? eA[3] : eA[4];
      let JC = eA[16];
      const OC = (...DC) => (DC[eA[0]] = eA[1], "FgKKzN" in qA && function(...CC) {
          function DC(...CC) {
            return CC[eA[0]] = eA[4], CC[eA[1]][eA[4]] * eA[7] + (CC[eA[1]][eA[1]] < eA[1] ? eA[6] | CC[eA[1]][eA[1]] : CC[eA[1]][eA[1]])
          }

          function lC(...CC) {
            switch (CC[eA[0]] = eA[4], ((CC[eA[1]] & eA[6]) !== eA[1]) * eA[4] + (CC[eA[1]] < eA[1]) * eA[3]) {
              case eA[1]:
                return [CC[eA[1]] % eA[6], Math.trunc(CC[eA[1]] / eA[7])];
              case eA[4]:
                return [CC[eA[1]] % eA[6] - eA[6], Math.trunc(CC[eA[1]] / eA[7]) + eA[4]];
              case eA[3]:
                return [((CC[eA[1]] + eA[6]) % eA[6] + eA[6]) % eA[6], Math.round(CC[eA[1]] / eA[7])];
              case eA[2]:
                return [CC[eA[1]] % eA[6], Math.trunc(CC[eA[1]] / eA[7])]
            }
          }
          CC[eA[0]] = eA[1], tA(CC[-eA[138]] = DC([eA[3], eA[21]]), CC[eA[4]] = DC([eA[4], eA[3]]), CC[eA[28]] = CC[-eA[138]] + CC[eA[4]], CC[-eA[139]] = CC[eA[28]] - CC[eA[4]], CC[eA[21]] = CC[-eA[139]] * eA[3], CC[-eA[140]] = CC[eA[21]] / eA[3], console.log(lC(CC[eA[28]])), console.log(lC(CC[-eA[139]])), console.log(lC(CC[eA[21]])), console.log(lC(CC[-eA[140]])))
        }(), SC ? eA[36] : (tA(DC[eA[141]] = eA[16], JC = !nC((() => {
          DC[eA[141]] = aC[CC] !== eC
        }))), DC[eA[141]])),
        VC = XC(((...DC) => {
          DC[eA[0]] = eA[1];
          const lC = (eA[1], ma.O)(aC, CC);
          return (lC === eA[12] || lC === void eA[1] ? void eA[1] : lC.configurable) !== eA[16] || typeof lC[eA[169]] !== eA[128] + eA[129] || jC !== FC
        })),
        HC = {},
        WC = () => {
          try {
            return navigator[eA[164] + "tSub"]
          } catch {
            return HC
          }
        },
        mC = WC(),
        fC = lC,
        GC = fC === eA[12] ? ((...CC) => {
          CC[eA[0]] = eA[1];
          const DC = eA[20];
          tA(CC[eA[26]] = eA[16], CC[-eA[142]] = DC - eA[4]);
          const lC = TextDecoder[eA[143] + eA[144]][eA[145]],
            oC = function() {
              CC[-eA[142]]++, CC[-eA[142]] === DC && (BA((() => kC(eA[16], eA[36]))) && (CC[eA[26]] = eA[36]), CC[-eA[142]] = eA[1]);
              for (var oC = arguments[eA[0]], aC = new Array(oC), PC = eA[1]; PC < oC; PC++) aC[PC] = arguments[PC];
              return (eA[1], ma[eA[79]])(lC, this, aC)
            };
          return nC((() => {
            TextDecoder[eA[143] + eA[144]][eA[145]] = oC
          })), () => CC[eA[26]] ? eA[3] : ZA((() => TextDecoder[eA[143] + eA[144]][eA[145]] !== oC ? eA[48] : eA[1]))
        })() : () => ZA((() => fC[eA[162] + eA[163]]())),
        gC = (eA[1], Dl[eA[10]])(),
        zC = (eA[1], ma[eA[75]])(eA[12]),
        YC = (eA[1], ma[eA[75]])(eA[12]);
      let NC = eA[1],
        pC = eA[1],
        CD = eA[1];
      const DD = (eA[1], ma[eA[75]])(eA[12]),
        lD = (eA[1], ma[eA[75]])(eA[12]);
      let oD = eA[12],
        aD = (eA[1], ma[eA[75]])(eA[12]);
      const PD = (...CC) => {
          tA(CC[eA[0]] = eA[3], zC[NC] = CC[eA[1]], YC[NC] = CC[eA[4]], NC++)
        },
        AD = (...CC) => (tA(CC[eA[0]] = eA[4], CC[eA[26]] = eA[5]), (CC[eA[26]] = (YC[CC[eA[1]]] ? lD : DD)[zC[CC[eA[1]]]]) !== eA[12] && CC[eA[26]] !== void eA[1] ? CC[eA[26]] : -eA[4]),
        KD = (eA[1], ma[eA[13]])("d2lvNjQz"),
        LD = (eA[1], ma[eA[13]])("amtsa2plZndu"),
        vD = [
          [(eA[1], ma[eA[13]])("aW9qZndlODNq"), "2"],
          [(eA[1], ma[eA[13]])("a3Bq"), "4"],
          [(eA[1], ma[eA[13]])("dXJocmZm"), "5"]
        ],
        bD = [
          [(eA[1], ma[eA[13]])(eA[148] + eA[146]), eA[147]],
          [(eA[1], ma[eA[13]])(eA[148] + "w="), eA[75]]
        ],
        cD = (eA[1], ma[eA[13]])("eTR5bnM="),
        hD = (eA[1], ma[eA[13]])("aHRleWpldA=="),
        kD = (eA[1], ma[eA[13]])("c2RmbGpneGxmY2pr"),
        QD = [
          [(eA[1], ma[eA[13]])("a3NhZmR1"), eA[149]],
          [(eA[1], ma[eA[13]])("ZGZnYWFzZGFz"), eA[13]],
          [kD, eA[151]],
          [(eA[1], ma[eA[13]])("bGFzZWRraGFz"), eA[172]],
          [(eA[1], ma[eA[13]])("cW16ZjhrM24="), eA[26]]
        ],
        rD = [
          [cD, eA[150]],
          [hD, eA[170]],
          [(eA[1], ma[eA[13]])("bmI3ZnEy"), eA[37]]
        ],
        yD = [{
          [eA[25]]: (eA[1], ma[eA[13]])("dHE3bn" + eA[152]),
          [eA[153]]: eA[151],
          [eA[154]]: (eA[1], ma[eA[75]])(eA[12]),
          [eA[155]]: -eA[4]
        }, {
          [eA[25]]: (eA[1], ma[eA[13]])("cHE3bn" + eA[152]),
          [eA[153]]: eA[147],
          [eA[154]]: (eA[1], ma[eA[75]])(eA[12]),
          [eA[155]]: -eA[4]
        }],
        iD = (eA[1], ma[eA[75]])(eA[12]),
        XD = (eA[1], ma[eA[13]])("bGtxM20="),
        RD = (eA[1], ma[eA[13]])("bWtxN3" + eA[146]),
        ED = ["mk:tw", "mk:jf"],
        xD = ((...CC) => {
          CC[eA[0]] = eA[1];
          try {
            return CC[eA[26]] = eA[5], (CC[eA[26]] = aC[(eA[1], ma[eA[13]])("V2ViU29ja2V0")]) === eA[12] || CC[eA[26]] === void eA[1] ? void eA[1] : CC[eA[26]][eA[143] + eA[144]]
          } catch {
            return eA[5]
          }
        })(),
        nD = ["send", "close", "addEventListener", "removeEventListener", eA[159] + eA[158] + eA[151]],
        wD = ["onmessage", "onopen", "onclos" + eA[54], "onerro" + eA[149]];
      let uD = eA[16];
      const jD = (...CC) => {
          CC[eA[0]] = eA[1];
          const lC = DC();
          lC === eA[12] || uD || (uD = XC((() => {
            if (xD !== eA[5] && (eA[1], ma.S)(lC) !== xD) return eA[36];
            for (let CC = eA[1]; CC < nD[eA[0]]; CC++)
              if ((eA[1], ma[eA[79]])(ma[eA[156]], lC, [nD[CC]])) return eA[36];
            for (let CC = eA[1]; CC < wD[eA[0]]; CC++)
              if (lC[wD[CC]] !== eA[12] && lC[wD[CC]] !== eA[5]) return eA[36];
            return eA[16]
          })))
        },
        SD = (eA[1], ma[eA[13]])("RXZlbnQ=");
      let BD = Bl[eA[157]][eA[173]],
        sD = eA[1];
      const ZD = () => sD++ === eA[38] ? (sD = eA[1], kC(eA[16]) ? Bl[eA[8]].CheckFuncHit : eA[1]) : eA[1],
        UD = (eA[1], ma[eA[75]])(eA[12]),
        TD = oC[eA[0]];
      for (let ND = eA[1]; ND < TD; ND++) {
        const pD = (eA[1], ma[eA[79]])(ma.hb, oC, [ND]);
        UD[ND] = pD >= 99 && pD <= 122 ? pD : eA[1]
      }
      const dD = (...CC) => {
          return CC[eA[0]] = eA[3], typeof CC[eA[1]] === eA[128] + eA[129] && (eA[1], ma[eA[79]])(ma.W, CC[eA[4]], [(DC = CC[eA[1]], (0, ma.k)(ma.B, DC, []))]) !== eA[12];
          var DC
        },
        MD = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        ID = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        eD = [
          [dA["Dispat" + eA[158] + eA[151]], () => !dD(EventTarget[eA[143] + eA[144]][eA[159] + eA[158] + eA[151]], MD)],
          [dA.PerformanceNow, () => !dD(performance[eA[160]], ID)],
          [dA.DateNow, () => !dD(Date[eA[160]], ID)]
        ],
        qD = (eA[1], ma[eA[75]])(eA[12]);
      let tD = eA[1];
      const JD = {
        stackCheck: (...CC) => {
          tA(CC[eA[0]] = eA[1], CC[-eA[48]] = eA[12]);
          const DC = BA((() => (CC[-eA[48]] = hC(eA[36]), CC[-eA[48]] !== eA[12])));
          var lC, oC;
          return CC[-eA[48]] !== eA[12] && QC === eA[12] && (lC = CC[-eA[48]][eA[24]], oC = CC[-eA[48]][eA[25]], QC = (0, oA.x)(xA(lC, oC))), DC
        },
        [eA[162] + eA[163]]: (...CC) => {
          CC[eA[0]] = eA[1];
          const DC = GC();
          if (DC === eA[3]) return eA[3];
          if (uC[KD]) return eA[2];
          const lC = ZA((() => aC[LD] ? eA[21] : eA[1]));
          return lC !== eA[1] ? lC === eA[21] ? eA[21] : eA[1] : DC === sA ? eA[1] : DC === eA[48] ? eA[48] : (EC(), oC = Function[eA[143] + eA[144]], PC = eA[168], AC = (...CC) => (CC[eA[0]] = eA[4], CC[eA[1]].writable !== eA[36]), BA((() => {
            const CC = Object.getOwnPropertyDescriptor(oC, PC);
            return void 0 !== CC && AC(CC)
          })) ? eA[65] : eA[1]);
          var oC, PC, AC
        },
        indexPassReplaced: OC,
        [eA[164] + "tSubChanged"]: (...CC) => {
          if (CC[eA[0]] = eA[1], mC === HC || JC) return eA[16];
          const DC = WC();
          return DC !== HC && DC !== mC
        },
        eK: (...CC) => {
          tA(CC[eA[0]] = eA[1], CC[-eA[161]] = TD);
          for (let DC = eA[1]; DC < eD[eA[0]] + tD; DC++) {
            const lC = DC < eD[eA[0]] ? eD[DC] : qD[DC - eD[eA[0]]];
            lC[eA[1]] < CC[-eA[161]] && XC(lC[eA[4]]) && (CC[-eA[161]] = lC[eA[1]])
          }
          return CC[-eA[161]] < TD ? UD[CC[-eA[161]]] : eA[1]
        },
        CK: () => gC ? Dl.i : eA[105],
        [eA[165] + eA[166] + "Subs"]: (...CC) => {
          CC[eA[0]] = eA[1];
          const DC = LC[eA[10]].BX[eA[165] + eA[166]];
          return typeof DC === eA[167] && DC > eA[1] ? DC > eA[84] ? eA[84] : DC : eA[1]
        },
        ["getCom" + eA[179]]: (...CC) => {
          tA(CC[eA[0]] = eA[1], CC[-eA[49]] = eA[5], NC = eA[1]);
          for (let lC = eA[1]; lC < ZC; lC++) PD(sC[lC], eA[36]);
          for (let lC = eA[1]; lC < vD[eA[0]]; lC++) uC[vD[lC][eA[1]]] && PD(vD[lC][eA[4]], eA[36]);
          const DC = ZA((() => SA(atob[eA[168]](), bC) ? eA[1] : eA[4]));
          DC === eA[4] && PD(eA[9], eA[36]), EC();
          const oC = DC === sA ? sA : ZA(((...CC) => {
            CC[eA[0]] = eA[1];
            const DC = Object.getOwnPropertyDescriptor(window, "atob");
            return DC === eA[5] ? sA : DC[eA[169]] !== eA[5] ? eA[4] : eA[1]
          }));
          oC === eA[4] && PD(eA[18], eA[36]);
          const aC = oC === sA;
          for (let lC = eA[1]; lC < bD[eA[0]] && !aC; lC++) uC[bD[lC][eA[1]]] && PD(bD[lC][eA[4]], eA[36]);
          const PC = NC > ZC;
          CC[eA[37]] = eA[12], ZC === eA[1] && (TC > eA[1] ? CC[eA[37]] = UC[eA[1]] : IC ? CC[eA[37]] = "fp" : PC || (CC[eA[37]] = uC[cD] ? eA[150] : uC[hD] ? eA[170] : eA[12]));
          for (let lC = eA[1]; lC < QD[eA[0]] && !aC; lC++) uC[QD[lC][eA[1]]] && PD(QD[lC][eA[4]], eA[36]);
          const AC = NC,
            KC = (eA[1], LA[eA[28]])(),
            LC = KC !== eA[12] && (eA[1], FD[eA[75]])(KC);
          LC && !aC && PD(KC, eA[16]), VC && PD("ix", eA[16]), BC && PD("il", eA[16]);
          for (let lC = eA[1]; lC < TC; lC++) PD(UC[lC], eA[36]);
          for (let lC = eA[1]; lC < rD[eA[0]]; lC++) uC[rD[lC][eA[1]]] && PD(rD[lC][eA[4]], eA[36]);
          uC[XD] && PD("mk:lk", eA[36]);
          const vC = ((...CC) => {
            CC[eA[0]] = eA[4];
            for (let DC = eA[1]; DC < ED[eA[0]]; DC++)
              if (CC[eA[1]] === ED[DC]) return ED[DC];
            return eA[12]
          })(uC[RD]);
          if (vC !== eA[12] && PD(vC, eA[36]), lC !== eA[12] && xC(lC.emitReplaced) === eA[36] && PD("mk:em", eA[36]), uD && PD("3s", eA[16]), ma.Y && PD("3b", eA[16]), EC(), RC && PD("3d", eA[16]), aC && PD("3g", eA[16]), KC === eA[12] || LC || PD(KC, eA[16]), QC !== eA[12] && PD(QC, eA[16]), iC === eA[12] && lC !== eA[12]) {
            const CC = xC(lC[eA[162] + "mMeshHitStac" + eA[79]]);
            typeof CC === eA[23] && (iC = function(CC, DC, lC) {
              const oC = (0, aA.f)(CC);
              let aC = 0;
              for (; aC < lC && -1 === cA(oC, DC[aC]);) aC++;
              return (0, oA.l)(xA(oC, aC < lC ? DC[aC] : null))
            }(CC, cC, cC[eA[0]] - eA[4]))
          }
          var hC;
          if (iC !== eA[12] && PD(iC, eA[16]), rC === eA[12] && Dl[eA[54]] !== eA[12] && tA((hC = Dl[eA[54]], rC = (0, oA.j)(uA(hC).reader)), yC = jA(Dl[eA[54]], xC((() => Dl[eA[28]] === eA[12] ? eA[12] : (eA[1], ma.kb)(Dl[eA[28]]))))), rC !== eA[12] && PD(rC, eA[16]), yC !== eA[12] && PD(yC, eA[16]), NC === eA[1]) return eA[12];
          for (let lC = eA[1]; lC < yD[eA[0]]; lC++) {
            const CC = yD[lC];
            if (CC[eA[155]] < eA[1]) {
              const DC = uC[CC[eA[25]]];
              if (!DC) continue;
              CC[eA[155]] = (eA[1], oA[eA[150]])(CC[eA[153]], DC, CC[eA[154]]);
              for (let lC = eA[1]; lC < CC[eA[155]]; lC++) iD[CC[eA[154]][lC]] = eA[1]
            }
            for (let DC = eA[1]; DC < CC[eA[155]]; DC++) iD[CC[eA[154]][DC]] < oA[eA[28]] && PD(CC[eA[154]][DC], eA[16])
          }
          if (CC[eA[37]] === eA[12] && YC[eA[1]] && !(eA[1], oA[eA[75]])(zC[eA[1]]))
            for (let lC = eA[4]; lC < AC; lC++)
              if (YC[lC] && (eA[1], oA[eA[75]])(zC[lC])) {
                const CC = zC[lC];
                for (let DC = lC; DC > eA[1]; DC--) tA(zC[DC] = zC[DC - eA[4]], YC[DC] = YC[DC - eA[4]]);
                tA(zC[eA[1]] = CC, YC[eA[1]] = eA[36]);
                break
              } if (tA(CC[eA[28]] = eA[1], CC[eA[2]] = CC[eA[37]] === eA[12] ? eA[1] : AC), CC[eA[2]] > eA[1] && KC !== eA[12] && LC && !aC) {
            for (let DC = CC[eA[2]]; DC > eA[1]; DC--) tA(zC[DC] = zC[DC - eA[4]], YC[DC] = YC[DC - eA[4]]);
            tA(zC[eA[1]] = KC, YC[eA[1]] = eA[16], CC[eA[28]] = eA[4], CC[eA[2]]++)
          }
          if (CC[eA[54]] = eA[1], pC++ % eA[3] === eA[4])
            for (let lC = eA[4]; lC < NC; lC++) AD(lC) < AD(CC[eA[54]]) && (CC[eA[54]] = lC);
          const kC = zC[CC[eA[54]]];
          (YC[CC[eA[54]]] ? lD : DD)[kC] = CD++, YC[CC[eA[54]]] || iD[kC] === eA[5] || iD[kC]++;
          const XC = CC[eA[54]] >= CC[eA[28]] && CC[eA[54]] < CC[eA[2]];
          if (!YC[CC[eA[54]]] || kC === CC[eA[37]] || CC[eA[54]] === eA[1] && !XC) return kC === eA[151] ? (eA[1], oA[eA[171]])(uC[kD], oA[eA[54]]) : kC;
          const nC = (CC[-eA[49]] = CC[eA[37]]) !== eA[12] && CC[-eA[49]] !== void eA[1] ? CC[-eA[49]] : zC[eA[1]];
          return nC !== oD && tA(oD = nC, aD = (eA[1], ma[eA[75]])(eA[12])), aD[kC] ??= (eA[1], oA[eA[172]])(kC, nC)
        }
      };
      let OD = Bl[eA[157]][eA[173]];
      const VD = () => BD !== Bl[eA[157]][eA[173]] ? BD : OD;
      let HD = eA[1],
        WD = eA[3],
        mD = eA[1],
        fD = eA[1];
      return {
        checks: JD,
        checkEvent: (...CC) => {
          CC[eA[0]] = eA[4];
          try {
            const DC = aC[SD];
            if (typeof DC === eA[128] + eA[129] && !(CC[eA[1]] instanceof DC) && !(eA[1], ma.H)(CC[eA[1]])) return BD = Bl[eA[157]].NotEvent, eA[1];
            if (CC[eA[1]].isTrusted === eA[16]) return eA[1];
            let lC = eA[1];
            for (const oC in CC[eA[1]]) lC++;
            return lC < eA[44] ? (BD = Bl[eA[157]]["FewPropertie" + eA[13]], eA[1]) : ZD()
          } catch {}
          return eA[1]
        },
        checkPadCall: () => {
          try {
            return ZD()
          } catch {
            return eA[1]
          }
        },
        usedProp: VD,
        watchHeld: (...CC) => {
          tA(CC[eA[0]] = eA[3], CC[eA[3]] = eA[5]);
          const DC = nC((() => {
            CC[eA[3]] = CC[eA[4]]()
          }));
          qD[tD++] = [CC[eA[1]], () => !DC || CC[eA[4]]() !== CC[eA[3]]]
        },
        jc: (...CC) => {
          CC[eA[0]] = eA[1];
          const DC = OC();
          return ((...CC) => {
            if (tA(CC[eA[0]] = eA[4], CC[eA[26]] = eA[5], CC[eA[3]] = eA[5]), lC !== eA[12]) {
              const DC = xC(lC.Hb),
                oC = "v3" === DC ? eA[2] : "v5" === DC ? eA[38] : "v6" === DC ? eA[48] : eA[3];
              oC !== eA[3] && (WD = oC);
              const aC = xC(lC["inbuil" + eA[177] + eA[178]]);
              typeof aC === eA[167] && aC >= eA[1] && aC <= eA[174] && (aC | eA[1]) === aC && (mD = aC), tA(CC[eA[26]] = xC(lC.reflectApplyHit), CC[eA[3]] = xC(lC.definerHit))
            }
            const DC = CC[eA[1]] ? eA[63] : "11" === CC[eA[3]] ? eA[174] : "13" === CC[eA[3]] ? eA[175] : CC[eA[26]] !== eA[5] && CC[eA[26]] !== eA[12] ? eA[3] : "10" === CC[eA[3]] ? eA[44] : "12" === CC[eA[3]] ? eA[49] : eA[1];
            DC !== eA[1] && (fD = DC)
          })(DC), HD++ % 10 === eA[1] && (jD(), BA((() => !SA(aC[PC][eA[168]][eA[168]](), bC))) && (OD = OD === Bl[eA[157]][eA[176]] ? Bl[eA[157]][eA[176]] : Bl[eA[157]].Fr), BA((() => !SA(aC[PC][eA[168]](), bC))) && (OD = Bl[eA[157]][eA[176]])), {
            flags: DC ? Bl[eA[8]].Butto : eA[1],
            values: [
              [Bl[eA[9]].PhysicsVersion, WD],
              [Bl[eA[9]]["Inbuil" + eA[177] + eA[178]], mD],
              [Bl[eA[9]]["AltCom" + eA[179]], fD],
              [Bl[eA[9]]["ProbeUsedPro" + eA[147]], VD()]
            ]
          }
        }
      }
    };
    const FA = "[bloxd-wasm-client]";
    (0, El.n)(SP.E);
    const JA = "bloxdWasmDownloadFailed",
      OA = Vl.h,
      VA = "boot",
      HA = "playSources",
      WA = "wasmBuild",
      mA = "bloxd-wasm-playable-legacy",
      fA = 1048576,
      GA = 8 * fA,
      gA = 1006,
      zA = 1e3,
      YA = "You lost connection to the server.",
      NA = "general:lostConnection",
      pA = 1048576,
      CK = 5e3,
      DK = 100,
      lK = [2e3, 1e4, 3e4],
      oK = 3e4;
    let aK = null,
      PK = null,
      AK = !1,
      KK = !1,
      LK = !1,
      vK = null,
      bK = null,
      cK = null,
      hK = null,
      kK = null,
      QK = null,
      rK = null;
    const yK = new class {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = CC, this.soundOn = DC, this.now = lC, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(CC) {
        var DC;
        this.stopped || (null === (DC = this.player) || void 0 === DC || DC.preload(CC))
      }
      endSession() {
        var CC, DC;
        null === (CC = this.player) || void 0 === CC || CC.liftMuffle(), null === (DC = this.player) || void 0 === DC || DC.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var CC;
        null === (CC = this.player) || void 0 === CC || CC.freeSoundsAfterGame()
      }
      load(CC) {
        if (null !== this.player || this.stopped) return;
        this.player = CC, CC.setMaster(this.master, this.soundOn);
        const DC = this.now(),
          lC = this.local;
        this.local = [];
        for (const aC of lC)
          if (!(aC.stopped || !aC.loop && DC - aC.at >= 300)) try {
            this.start(aC, CC, DC)
          } catch (oC) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", oC)
          }
      }
      start(CC, DC, lC) {
        const {
          name: oC,
          pos: aC,
          ear: PC,
          maxHearDist: AC,
          refDistance: KC,
          loop: LC,
          fade: vC
        } = CC, bC = DC.playGame(oC, wl(CC, lC), aC, PC, AC, KC, LC);
        if (CC.sound = bC, 1 !== CC.rate && bC.rate(CC.rate), null !== CC.panner && bC.setPannerAttr(CC.panner), null !== CC.moved && bC.setPosition(CC.moved), null !== vC && lC - vC.at < vC.ms) {
          const DC = nl(this.master);
          DC > 0 ? bC.fade(0, CC.volume * DC, vC.at + vC.ms - lC) : bC.setRelativeVolume(CC.volume)
        }
      }
      onAudioEvent(CC, DC, lC, oC) {
        var aC, PC;
        return null === (aC = null === (PC = this.player) || void 0 === PC ? void 0 : PC.onAudioEvent(CC, DC, lC, oC)) || void 0 === aC || aC
      }
      applyListener(CC) {
        var DC;
        null === (DC = this.player) || void 0 === DC || DC.applyListener(CC)
      }
      playGame(CC, DC, lC, oC, aC, PC, AC) {
        if (this.stopped) return xl.e;
        if (this.player) return this.player.playGame(CC, DC, lC, oC, aC, PC, AC);
        const KC = this.now();
        this.local = this.local.filter((CC => !CC.stopped && (CC.loop || KC - CC.at < 300)));
        const LC = {
          name: CC,
          volume: nl(DC),
          fade: null,
          pos: lC && [lC[0], lC[1], lC[2]],
          ear: oC && [oC[0], oC[1], oC[2]],
          maxHearDist: aC,
          refDistance: PC,
          loop: AC,
          rate: 1,
          panner: null,
          moved: null,
          at: KC,
          stopped: !1,
          sound: null
        };
        this.local.push(LC);
        const vC = {
          stop: () => {
            var CC;
            return LC.stopped = !0, null === (CC = LC.sound) || void 0 === CC || CC.stop(), vC
          },
          fade: (CC, DC, lC) => {
            if (LC.sound) return LC.sound.fade(CC, DC, lC), vC;
            const oC = nl(this.master),
              aC = nl(oC > 0 ? DC / oC : DC > 0 ? LC.volume : 0),
              PC = this.now(),
              AC = wl(LC, PC);
            return LC.volume = aC, LC.fade = lC > 0 && AC !== aC ? {
              from: AC,
              at: PC,
              ms: lC
            } : null, vC
          },
          rate: CC => (LC.sound ? LC.sound.rate(CC) : LC.rate = CC, vC),
          getVolume: () => LC.sound ? LC.sound.getVolume() : LC.volume * nl(this.master),
          getRelativeVolume: () => LC.sound ? LC.sound.getRelativeVolume() : LC.volume,
          setRelativeVolume: CC => (LC.sound ? LC.sound.setRelativeVolume(CC) : (LC.volume = nl(CC), LC.fade = null), vC),
          setPannerAttr: CC => (LC.sound ? LC.sound.setPannerAttr(CC) : LC.panner = {
            ...CC
          }, vC),
          setPosition: CC => (LC.sound ? LC.sound.setPosition(CC) : LC.moved = [CC[0], CC[1], CC[2]], vC)
        };
        return vC
      }
      setMaster(CC, DC) {
        var lC;
        this.master = CC, this.soundOn = DC, null === (lC = this.player) || void 0 === lC || lC.setMaster(CC, DC)
      }
      stop() {
        var CC;
        this.stopped = !0, null === (CC = this.player) || void 0 === CC || CC.stopAll();
        for (const DC of this.local) DC.stopped = !0;
        this.local = []
      }
    }((0, ll.e)(), !0);
    let iK = {
        wasm: "unknown",
        client: String(UD.c)
      },
      XK = null,
      RK = !1,
      EK = () => {};
    const xK = new Promise((CC => {
      EK = DC => {
        RK = !0, CC(DC)
      }
    }));
    let nK = () => {};
    const wK = new Promise((CC => {
      nK = CC
    }));
    let uK, jK = null,
      SK = null,
      BK = null,
      sK = null;
    const ZK = function(CC) {
      let {
        load: DC,
        coreReady: lC,
        prestartWorldgen: oC,
        markLoaded: aC
      } = CC;
      const PC = new Set,
        AC = function(CC, lC) {
          let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return DC(CC).then((() => {
            oC() && aC({
              atMs: performance.now(),
              by: lC
            })
          }))
        };
      return {
        ahead: (CC, DC) => {
          const aC = AC(CC, "ahead", DC);
          PC.add(aC), aC.catch((() => {})).finally((() => {
            PC.delete(aC)
          })), lC.then((lC => {
            null !== lC && DC() && oC(CC)
          }))
        },
        forJoin: CC => {
          const DC = AC(CC, "join");
          return 0 === PC.size ? DC : DC.catch((() => AC(CC, "join")))
        }
      }
    }({
      load: CC => (0, WC.p)(yK, CC),
      coreReady: xK,
      prestartWorldgen: UK,
      markLoaded: QC.r
    });

    function UK(CC) {
      var DC;
      (0, NP.d)(CC) && (null === (DC = BK) || void 0 === DC || DC.prestart())
    }
    let TK = null,
      dK = null,
      MK = null,
      IK = null,
      eK = null,
      qK = null,
      tK = null,
      FK = null,
      JK = null,
      OK = null,
      VK = null,
      HK = null,
      WK = null,
      mK = null,
      fK = null,
      GK = !1,
      gK = null;
    const zK = new Set,
      YK = new Set;

    function NK(CC) {
      if (!zK.has(CC)) {
        zK.add(CC);
        for (const lC of YK) try {
          lC(CC)
        } catch (DC) {
          console.error(`${FA} a startup listener threw`, DC)
        }
      }
    }

    function pK(CC) {
      GK = !0, CC.isStopped || NK("texturesIn")
    }
    let CL = 1,
      DL = -1 / 0;
    const lL = 1 << 25;
    let oL = -1 / 0,
      aL = -1 / 0,
      PL = !1,
      AL = null,
      KL = !1,
      LL = !1,
      vL = 0,
      bL = null,
      cL = !1;
    const hL = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let kL = 0,
      QL = 0,
      rL = null,
      yL = null,
      iL = null,
      XL = null;
    const RL = new WeakMap;
    let EL = null,
      xL = null,
      nL = !1,
      wL = null,
      uL = null,
      jL = null,
      SL = null,
      BL = null,
      sL = null,
      ZL = 0;
    const UL = new Set;
    let TL = 0,
      dL = 0,
      ML = 0,
      IL = null,
      eL = null,
      qL = null,
      tL = null,
      FL = -1 / 0,
      JL = null;
    const OL = new Set;
    let VL = !1,
      HL = null;
    const WL = new Map,
      mL = new Set;
    let fL = !1;
    const GL = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let gL = null,
      zL = () => [0, 0],
      YL = () => {},
      NL = () => {},
      pL = null,
      Cv = null;
    const Dv = new class {
      constructor(CC) {
        this.reached = CC, this.next = 1
      }
      observe(CC) {
        if (!(CC < this.next)) {
          for (; this.next <= CC;) this.next *= 2;
          this.reached(CC)
        }
      }
    }((CC => {
      console.warn(`${FA} chunk cancels from the server this session: ${CC}`)
    }));
    let lv = 1,
      ov = null,
      av = null,
      Pv = null,
      Av = null,
      Kv = null,
      Lv = null,
      vv = !1,
      bv = !1,
      cv = 0,
      hv = null,
      kv = !1,
      Qv = null,
      rv = null;
    const yv = new so.d(new fl.e);
    let iv = "",
      Xv = null;
    const Rv = new class {
      constructor(CC) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !CC
      }
      get watching() {
        return null !== this.game
      }
      joined(CC) {
        this.firstSeen ? CC !== this.game && (this.game = null) : null !== CC && (this.firstSeen = !0, this.game = CC)
      }
      frame(CC, DC) {
        const lC = this.game;
        return null === lC ? null : CC === lC ? (this.game = null, null) : function(CC) {
          const DC = sl.X.PlayerBound | sl._.PlayerChunk;
          return (CC & DC) === DC
        }(DC) ? (this.game = null, lC) : null
      }
    }(Zo.k);
    let Ev = null,
      xv = !1;
    const nv = new class {
      constructor(CC) {
        this.zb = CC, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.eK = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(CC, DC, lC) {
        (0, Ll.b)(CC) && (this.lossPending = !1);
        const oC = lC - this.lastFrameMs;
        this.lastFrameMs = lC, this.lossPending && DC && (0, Ll.e)(CC) ? (null === this.undrawnSinceMs || oC > 1e3) && (this.undrawnSinceMs = lC) : this.undrawnSinceMs = null, this.show(this.eK || null !== this.undrawnSinceMs && lC - this.undrawnSinceMs >= 2e3)
      }
      hold(CC) {
        this.eK = CC, this.show(CC || this.shown)
      }
      stop() {
        this.eK = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(CC) {
        CC !== this.shown && (this.shown = CC, this.zb(CC))
      }
    }((CC => {
      LC.h.zb(QC.q, CC)
    }));
    let wv = !1;
    const uv = new class {
        constructor(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kl.g;
          this.zb = CC, this.hidden = DC, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(CC) {
          this.end(), this.countdown = new kl.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !CC()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var CC;
          null === (CC = this.countdown) || void 0 === CC || CC.stop(), this.countdown = null, this.show(null)
        }
        show(CC) {
          CC !== this.stuck && (this.stuck = CC, this.zb(CC))
        }
      }((CC => {
        LC.h.zb(QC.g, CC)
      })),
      jv = new class {
        constructor(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Pc = CC, this.now = DC, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(CC, DC) {
          this.watched.has(CC) || (this.watched.add(CC), CC.addEventListener("webglcontextlost", (() => {
            DC() && this.contextLost()
          })), CC.addEventListener("webglcontextrestored", (() => {
            DC() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(CC, DC) {
          (0, Ll.e)(CC) && DC && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(CC) {
          const DC = this.lastRestore;
          return null !== DC && CC - DC.atMs < 3e4 ? DC : null
        }
        contextRestored() {
          const CC = this.take();
          if (null === CC) this.lastRestore = null;
          else {
            var DC, lC;
            const oC = this.unheldRestore(CC.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (DC = null === oC || void 0 === oC ? void 0 : oC.firstLostAtMs) && void 0 !== DC ? DC : CC.lostAtMs,
              asked: null !== (lC = null === oC || void 0 === oC ? void 0 : oC.asked) && void 0 !== lC && lC || CC.asked
            };
            const aC = CC.asked ? "restore_context" : "natural";
            this.Pc(`webgl_restored_${aC}_${CC.delay}`, `WebGL2 context restored (${aC}, wasm)`)
          }
        }
        gaveUp() {
          const CC = this.take();
          if (null !== CC) {
            var DC;
            const lC = this.unheldRestore(CC.lostAtMs),
              oC = null === lC ? CC.delay : (0, vl.o)(this.now() - lC.firstLostAtMs),
              aC = CC.asked || null !== (DC = null === lC || void 0 === lC ? void 0 : lC.asked) && void 0 !== DC && DC ? "restore_tried" : "restore_untried";
            this.Pc(`webgl_rejoin_${aC}_${oC}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const CC = this.lostAtMs;
          return null === CC ? null : (this.lostAtMs = null, {
            lostAtMs: CC,
            delay: (0, vl.o)(this.now() - CC),
            asked: this.asked
          })
        }
      }(ho.reportRenderRecovery),
      Sv = new class {
        constructor(CC) {
          var DC, lC, oC, aC;
          this.deps = CC, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (DC = CC.storage) && void 0 !== DC ? DC : cl.m, this.now = null !== (lC = CC.now) && void 0 !== lC ? lC : performance.now.bind(performance), this.wallNow = null !== (oC = CC.wallNow) && void 0 !== oC ? oC : Date.now, this.setTimer = null !== (aC = CC.setTimer) && void 0 !== aC ? aC : (CC, DC) => {
            setTimeout(CC, DC)
          }
        }
        watch(CC, DC) {
          this.watched.has(CC) || (this.watched.add(CC), CC.addEventListener("webglcontextlost", (() => {
            DC() && this.lost()
          })), CC.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const CC = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = CC, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = CC, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const CC = this.now(),
            DC = ++this.generation;
          this.setTimer((() => {
            DC === this.generation && this.end("restored", CC)
          }), 3e4)
        }
        reload(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (DC ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void CC();
          this.heldReload = CC, this.deps.hold(!0);
          const lC = ++this.generation,
            oC = () => this.lastLostAtMs + al.e + 5e3,
            aC = () => {
              this.setTimer(PC, Math.max(0, Math.min(5e3, oC() - this.now())))
            },
            PC = () => {
              lC === this.generation && (this.deps.probe() ? this.release("cleared_reload", CC) : this.now() >= oC() ? this.release("gave_up", CC) : aC())
            };
          aC()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const DC = (0, bl.h)(this.storage);
          null !== DC && this.writeMarker(CC ? {
            lostAt: DC.lostAt
          } : {
            ...DC,
            leftAt: this.wallNow()
          })
        }
        release(CC, DC) {
          this.end(CC), DC()
        }
        end(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const lC = this.firstLostAtMs;
          if (this.clear(), null !== lC) {
            const {
              code: oC,
              message: aC
            } = (0, bl.o)(CC, DC - lC);
            this.deps.Pc(oC, aC)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(bl.d)
        }
        writeMarker(CC) {
          this.storage.setItem(bl.d, CC)
        }
      }({
        Pc: ho.reportRenderRecovery,
        probe: () => hl("rust_webgl1" === (0, SP.E)()),
        hold: CC => {
          nv.hold(CC)
        }
      });
    let Bv = !1,
      sv = !0,
      Zv = null,
      Uv = !1,
      Tv = !1;

    function dv() {
      if (null === ov) return null;
      const {
        canvas: CC,
        element: DC,
        backend: lC
      } = ov, oC = {
        canvas: DC,
        renderer: Rl.d[lC]
      };
      return CC === DC ? oC : {
        ...oC,
        contextEvents: CC,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: CC
      }
    }

    function Mv() {
      return cK ??= Promise.all([lC.e(173), lC.e(92), lC.e(227), lC.e(246), lC.e(157), lC.e(154), lC.e(251), lC.e(250), lC.e(226), lC.e(51), lC.e(249), lC.e(73)]).then((() => lC(54161))).then((CC => (bK = CC, Object.assign(globalThis, {
        bloxdPreviewPage: CC.pagePreviews()
      }), CC)), (CC => {
        throw cK = null, CC
      })), cK
    }

    function Iv() {
      return vK ??= lC.e(71).then((() => lC(55438))).catch((CC => {
        throw vK = null, new WC.c(CC)
      })), vK
    }
    class ev {
      constructor() {
        this.host = null
      }
      open(CC) {
        return null !== this.host ? CC(this.host) : Mv().then((DC => (this.host ??= new DC.WasmPreviewHost(DC.pagePreviews()), CC(this.host))))
      }
      openMob(CC) {
        return this.open((DC => DC.openMob(CC)))
      }
      openPet(CC) {
        return this.open((DC => DC.openPet(CC)))
      }
      openMobLineup(CC) {
        return this.open((DC => DC.openMobLineup(CC)))
      }
      openCharacter(CC, DC) {
        return this.open((lC => lC.openCharacter(CC, DC)))
      }
    }

    function qv() {
      LK || (LK = !0, EP.h.setHost(new ev), (0, yo.o)(), yP.d.setFollower(zb), Object.assign(globalThis, {
        bloxdPreviews: EP.h
      }))
    }

    function tv() {
      Mv().then((CC => {
        CC.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Fv() {
      let CC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (KK) return;
      KK = !0, Bv = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), sv = !Bv, console.info(`${FA} starting`), AK || (AK = !0, (0, QC.bb)(new yl(vb, ib, dv)), (0, hC.n)(new il), (0, QC.ab)(new Xl((() => performance.now() - DL))), (0, QC.T)()), Bv && LC.h.subscribe("appManagerUpdated|gameState", Lb), qv(), (0, ho.setCrashScreen)(dc), (0, PP.h)(), (0, Dl.h)();
      let DC = null;
      try {
        DC = IA("hqnp2vl8ecu", (() => {
          var CC, DC;
          return null !== (CC = null === (DC = jK) || void 0 === DC ? void 0 : DC.ws) && void 0 !== CC ? CC : null
        }), CC, "kjpltcfvgw")
      } catch (aC) {
        console.error(`${FA} probes`, aC)
      }
      const oC = function() {
        const CC = (0, ea.m)(),
          DC = (0, ea.g)();
        let lC = !1;
        return oC => {
          CC && !lC && (lC = !0, (0, ho.reportStaleBuildReload)(CC, DC, oC))
        }
      }();
      Nb(), Bv || function() {
        const CC = function(CC) {
          var DC;
          const lC = new URLSearchParams(CC),
            oC = lC.get("game");
          return oC ? {
            game: oC,
            lobby: null !== (DC = lC.get("lobby")) && void 0 !== DC ? DC : null
          } : null
        }(window.location.search);
        if (CC) return (0, TD.l)(CC.game) && Nb().request(), void Vv(CC.game, CC.lobby);
        const DC = new URLSearchParams(window.location.search).get("ws");
        if (!DC) return;
        xK.then((CC => {
          CC && async function(CC, DC) {
            try {
              await (0, WC.k)(CC), wL = nb(new WebSocket(DC)), null !== wL && iP.e.setGame(null), Jv()
            } catch (aC) {
              console.error(`${FA} ?ws=${DC} did not attach`, aC)
            }
          }(CC, DC)
        }))
      }(), async function(CC) {
        var DC, oC, PC, AC, KC, vC;
        if ("undefined" === typeof WebAssembly) return tb("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const bC = (0, SP.S)();
        let hC = await (0, SP.L)();
        if (Jb(hC) && function() {
            const CC = Date.now();
            return !(0, HD.t)((0, HD.w)(), Vb, CC, HD.b) && (0, HD.q)(Vb, CC, HD.b)
          }()) {
          const CC = Hb(hC, bC),
            DC = await async function(CC) {
              let {
                decline: DC,
                detail: lC,
                details: oC
              } = CC;
              console.warn(`${FA} ${lC}: waiting for a WebGL context`);
              const aC = performance.now(),
                PC = await UP({
                  sleep: (CC, DC) => (0, ND.b)(CC, DC).catch((() => {})),
                  repick: async () => {
                    const CC = await (0, SP.W)();
                    return Jb(CC) ? null : {
                      yk: CC
                    }
                  },
                  showScreen: CC => {
                    const lC = (0, uD.f)("blockedAfterLoss" === DC ? "graphicsLost" : "noContext");
                    return sD({
                      ...lC,
                      cancel: Bv ? lC.cancel : null
                    }, CC)
                  }
                }),
                AC = String(Math.round(performance.now() - aC));
              if (null === PC.picked) {
                const CC = PC.gaveUp ? "waited" : "left";
                return (0, ho.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: PC.tries,
                  detail: `${lC}; ${CC}`,
                  details: {
                    ...oC,
                    waitedMs: AC
                  }
                }), PC.gaveUp ? {
                  gaveUp: !0
                } : ((0, cD.f)("/"), null)
              }
              const {
                yk: KC
              } = PC.picked;
              if (!(0, Vl.u)(KC)) {
                var LC;
                const CC = null !== (LC = null === KC || void 0 === KC ? void 0 : KC.backend) && void 0 !== LC ? LC : "none";
                (0, ho.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: PC.tries,
                  detail: lC,
                  details: {
                    ...oC,
                    backend: CC,
                    waitedMs: AC
                  }
                }), null !== KC && (0, SP.Q)(KC.backend)
              }
              return PC.picked
            }(CC);
          if (null === DC) return null;
          if ("gaveUp" in DC) return (0, ho.setCrashBackend)("unsupported"), tb("browser", CC.decline, CC.detail, {
            ...CC.details,
            afterWait: "true"
          }), null;
          hC = DC.yk
        }
        const kC = await async function(CC, DC) {
          const lC = (0, Vl.u)(CC) ? Hb(CC, DC) : null;
          if (null === lC || void 0 === lC || !lC.retries) return CC;
          console.warn(`${FA} ${lC.detail}: picking again in ${Fb} ms`), await new Promise((CC => {
            setTimeout(CC, Fb)
          }));
          const oC = await (0, SP.W)();
          if (!(0, Vl.u)(oC)) {
            var aC;
            (0, ho.reportNoBackendRetry)("reprobed", lC.decline, lC.detail, {
              ...lC.details,
              backend: null !== (aC = null === oC || void 0 === oC ? void 0 : oC.backend) && void 0 !== aC ? aC : "none"
            }), null !== oC && (0, SP.Q)(oC.backend)
          }
          return oC
        }(hC, bC);
        if ((0, ho.setCrashBackend)((0, Vl.u)(kC) ? "unsupported" : null !== (DC = null === kC || void 0 === kC ? void 0 : kC.backend) && void 0 !== DC ? DC : "none"), (0, Vl.u)(kC)) return function(CC) {
          let {
            decline: DC,
            detail: lC,
            details: oC,
            retries: aC
          } = CC;
          if (aC && (0, VD.t)()) return (0, ho.reportNoBackendRetry)("reload", DC, lC, oC), void Wb(`${lC}, again after ${Fb} ms`);
          tb("browser", DC, lC, aC ? {
            ...oC,
            afterReload: String(VD.C)
          } : oC)
        }(Hb(kC, bC)), null;
        if ((0, Vo.s)("render")) try {
          const {
            startRenderDebug: CC
          } = await Promise.all([lC.e(92), lC.e(58)]).then((() => lC(5795)));
          CC(kC)
        } catch (SD) {
          console.warn("The render debug topic didn't load", SD)
        }
        if ((0, Vo.s)("renderlite")) try {
          const {
            startRenderLite: CC
          } = await Promise.all([lC.e(313), lC.e(59)]).then((() => lC(55446)));
          Av = CC(kC)
        } catch (SD) {
          console.warn("The renderlite debug topic didn't load", SD)
        }
        if ((0, Vo.s)("renderprobe")) try {
          const {
            startRenderProbe: CC
          } = await lC.e(60).then((() => lC(55448)));
          CC(kC)
        } catch (SD) {
          console.warn("The renderprobe debug topic didn't load", SD)
        }
        if ("webgl" === (null === kC || void 0 === kC ? void 0 : kC.backend) && Bv && "address" !== VD.y.reason) {
          const CC = (0, da.b)(kC);
          null !== CC && (0, WD.h)(CC)
        }
        const rC = null !== (oC = null === kC || void 0 === kC ? void 0 : kC.backend) && void 0 !== oC ? oC : null;
        GL.adapter = null !== (PC = null === kC || void 0 === kC ? void 0 : kC.adapter) && void 0 !== PC ? PC : null, GL.boundAtMs = null, GL.indirectHangs = null, GL.restoresSkipped = null;
        const yC = !(0, Vl.Z)();
        null === kC || (0, Vl.H)(kC.reason) || console.info(`${FA} drawing with ${kC.backend}: ${kC.reason}`);
        const iC = (0, SP.A)();
        sC("previews"), nK(!0), (0, WC.s)((CC => {
          try {
            null !== rC && (pL = CC.startSkyFeed, Gb(), function(CC) {
              var DC, lC;
              zL = CC.rasterText, jL = CC.setTextLocalPlayer, CC.setTextLocalPlayer(null !== (DC = null === (lC = uL) || void 0 === lC ? void 0 : lC.info.playerDbId) && void 0 !== DC ? DC : null), YL = CC.drainTextRerasters, NL = CC.loadTextIcons, CC.warmText((() => vv)), CC.textChanged(), vv && setTimeout(NL, 0)
            }(CC), Cv = CC.startShellAnalytics, ac())
          } finally {
            Tv || (Kv = CC.followMenuPrefs({
              setSoundPrefs: Rb,
              setEnvPrefs: Eb,
              setUiPrefs: Xb,
              setLookPrefs: xb
            }))
          }
        })), (0, WC.m)(yK).catch((CC => {
          console.warn(`${FA} the game code did not load: a join asks again`, CC)
        }));
        const XC = (0, SP.h)(kC);
        let RC, EC;
        XC.catch((() => {}));
        const nC = (0, uo.b)();
        "loading" === (0, ID.B)() && (UC(), sC("load"));
        try {
          const CC = null === rC ? null : await (await Mv()).pagePreviews().beginSession();
          RC = function(CC) {
              const DC = null !== CC && void 0 !== CC ? CC : document.createElement("canvas");
              DC.id = "wasm-game-canvas", (0, tP.i)();
              const lC = (0, rl.h)(),
                oC = (0, rl.j)(lC);
              DC.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, qP.f)(DC, oC), (0, rl.d)(DC, lC), DC.width = oC.bufferWidth, DC.height = oC.bufferHeight;
              const aC = document.createElement("div");
              return aC.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", aC.append(DC), bb(aC, sv), Zv = aC, document.body.append(aC), DC
            }(CC), EC = Yo(RC, nC, "webgl" === rC, null === CC && null === (0, SP.H)()), jv.watch(EC, Zc), Sv.watch(EC, Zc),
            function(CC) {
              if (qc.has(CC)) return;
              qc.add(CC), CC.addEventListener("webglcontextlost", (() => {
                var CC;
                const DC = null !== XL && uc(),
                  lC = null === (CC = window.bloxdRenderDebug) || void 0 === CC ? void 0 : CC.vaos;
                setTimeout((() => {
                  var CC, oC, aC, PC, AC;
                  null === (CC = Av) || void 0 === CC || CC.glContextLost(DC, lC, null !== (oC = null !== (aC = !1 === (null === (PC = hK) || void 0 === PC ? void 0 : PC.isStopped) ? hK.addDistanceInUse() : null) && void 0 !== aC ? aC : null === (AC = ec()) || void 0 === AC ? void 0 : AC.horizontal) && void 0 !== oC ? oC : null)
                }), 0)
              }))
            }(EC)
        } catch (aC) {
          return TC("fetch"), await Yc({
            site: WA,
            error: aC
          }, (() => {
            (0, ho.showUnsupported)((0, uD.o)("fetch"), YP.f.fetch, `the previews did not load: ${String(aC)}`)
          })), null
        }
        let wC;
        UC(), sC("loading" === (0, ID.B)() ? "load" : "build");
        try {
          wC = await XC
        } catch (aC) {
          return TC("fetch"), await Yc({
            site: WA,
            error: aC
          }, (() => {
            (0, ho.showUnsupported)((0, uD.o)("fetch"), YP.f.fetch, `the ${null!==rC&&void 0!==rC?rC:"client"} build did not load: ${String(aC)}`)
          })), null
        }
        const uC = (0, SP.f)(),
          jC = !uC && !0 !== cl.m.getItem(JA),
          SC = !uC && "loading" === (0, ID.B)();
        sC("load"), await (0, BP.d)(wC, {
          reloadFailedDownload: jC
        }), SC && !(0, ID.U)() && await (0, BP.d)(wC, {
          reloadFailedDownload: jC
        });
        let BC = !1,
          dC = !1;
        const MC = (0, ID.r)();
        if (!(0, ID.U)() && ("compile" === MC || "instantiate" === MC) && (0, ID.Q)()) {
          const CC = (0, ID.j)();
          console.warn(`${FA} the wasm client did not ${MC} here (${CC}): loading it again`);
          const DC = await async function(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sP,
              lC = !1,
              oC = 0;
            for (const aC of DC) {
              if (!CC.retryable()) break;
              if (CC.outOfMemory() && (lC = !0, "spent" === CC.stepDownMemory())) return {
                recovered: !1,
                tries: oC,
                outOfMemory: lC,
                spent: !0
              };
              if (await CC.sleep(aC), oC++, await CC.retry()) return {
                recovered: !0,
                tries: oC,
                outOfMemory: lC,
                spent: !1
              }
            }
            return lC ||= CC.outOfMemory(), {
              recovered: !1,
              tries: oC,
              outOfMemory: lC,
              spent: !1
            }
          }({
            sleep: CC => (0, ND.b)(CC),
            outOfMemory: () => (0, Ul.c)((0, ID.p)()),
            retryable: ID.Q,
            stepDownMemory: () => "instantiate" !== (0, ID.r)() || !mb() || (0, Lo.v)() ? "none" : "halve" === (0, Lo.t)() ? "halved" : "spent",
            retry: BP.g
          });
          BC = DC.outOfMemory, dC = DC.spent;
          const {
            tries: lC,
            recovered: oC
          } = DC, aC = oC ? CC : (0, ID.j)();
          (0, ho.reportLoadRecovery)({
            step: "load",
            stage: MC,
            oom: BC,
            outcome: oC ? "recovered" : "gaveUp",
            tries: lC,
            detail: aC
          })
        }
        xC ??= performance.now();
        const IC = iK;
        if (!(0, ID.U)()) {
          (0, ID.S)() && "compile" !== MC && "instantiate" !== MC && cl.m.setItem(JA, !0);
          const CC = (0, ID.r)();
          if (TC("instantiate" === CC || null === CC ? `instantiate_${ZC((0,ID.p)())}` : CC), "call" === CC) Tc({
            site: Wl.q,
            error: (0, ID.p)(),
            header: null
          }, IC);
          else {
            const DC = null !== CC && void 0 !== CC ? CC : "instantiate",
              lC = () => {
                (0, ho.showUnsupported)((0, uD.o)(DC), YP.f[DC], (0, ID.j)())
              },
              oC = "compile" === MC || "instantiate" === MC ? MC : CC;
            if ("compile" === oC || "instantiate" === oC) {
              const CC = BC || (0, Ul.c)((0, ID.p)());
              if (Bv && (CC && mb() ? !dC && "spent" !== (0, Lo.t)(Date.now(), !0) : (0, VD.t)())) {
                const DC = (0, ID.j)();
                return (0, ho.reportLoadReload)((0, uD.o)(oC), YP.f[oC], DC), Wb(`the wasm client ${CC?"ran out of memory to":"did not"} ${oC} here (${DC})`), null
              }(0, ho.showUnsupported)(CC ? "memory" : (0, uD.o)(oC), YP.f[oC], (0, ID.j)())
            } else if ("fetch" === DC) {
              const CC = [wC.url().href, JD.f.url().href];
              await Yc({
                site: WA,
                error: (0, ID.j)(),
                urls: CC
              }, (() => {
                lC()
              }))
            } else lC()
          }
          return null
        }(0, qD.Y)(wC.url()) && (0, ho.reportUnstreamedCoreLoad)();
        const eC = (0, ID.F)();
        let qC, tC = IC;
        sC("core");
        try {
          tC = {
            ...IC,
            wasm: eC.Vc()
          };
          const {
            ai: CC
          } = wC.bindings, DC = CC.MaC();
          if (DC !== Bl.x) return TC("core_other"), Tc({
            site: Wl.b,
            error: `core ABI ${DC}, page ABI ${Bl.x}`,
            header: null
          }, tC), null;
          const [lC, oC] = (0, Bl.oe)();
          qC = new CC(lC, oC)
        } catch (aC) {
          return TC(`core_${ZC(aC)}`), Tc({
            site: Wl.b,
            error: aC,
            header: null
          }, tC), null
        }
        TC("ok"), iK = tC, XK = wC.bindings;
        const FC = new Wl.f(qC, ID.v, {
          onCrash: CC => {
            var DC;
            null === (DC = Av) || void 0 === DC || DC.crashed(CC),
              function(CC, DC, lC, oC) {
                if ("webgpu" !== DC || (0, SP.e)()) return !1;
                const aC = function(CC) {
                  if (CC.site === Wl.e && (0, Vl.v)(CC.error)) return "frames_refused";
                  return CC.site === OA && (0, Vl.z)(CC.error) ? "start_failed" : null
                }(CC);
                if (null === aC) return !1;
                if (null !== (0, Vl.Y)(aC, oC, (0, Hl.b)(CC.error))) return (0, ho.countRenderLost)(aC, CC.error, GL), !1;
                return al.K.reloaded(null, !1), (0, ho.reportRenderReload)("webgpu", "start_failed" === aC ? 0 : 1, lC, {
                  cause: aC,
                  error: CC.error,
                  context: GL,
                  session: tc(null)
                }), cc(), !0
              }(CC, rC, tC, yC) || Tc(CC, tC)
          },
          onNetEvent: Lc,
          onReconnectGrace: Ib,
          onJoinPreloadEnded: Mb,
          onCoreErrors: (CC, DC) => {
            var lC, oC;
            CC.some((CC => {
              let {
                code: DC
              } = CC;
              return DC === Bl.J.RenderDeviceLost
            })) && ((0, SP.u)(), (0, Pl.g)(), nv.deviceLost(), "webgpu" === rC && ((0, Hl.d)(gL), al.K.lost())), null === (lC = Av) || void 0 === lC || lC.coreErrors(CC);
            const aC = () => {
              (0, ho.reportCoreErrors)(CC, DC, tC, ((CC, DC) => {
                var lC;
                return CC === Bl.J.EnvUnknownSky ? (0, ho.unknownSkyWords)(mD.d.get("skyBox")) : CC === Bl.J.RenderDeviceLost ? (0, ho.deviceLossWords)(DC, GL.boundAtMs) : null === (lC = gL) || void 0 === lC ? void 0 : lC.IaC(CC, DC)
              }))
            };
            CC.some((CC => {
              let {
                code: DC
              } = CC;
              return DC === Bl.J.EnvUnknownSky
            })) ? queueMicrotask(aC) : aC(), null === (oC = gK) || void 0 === oC || oC.coreErrors(CC)
          },
          onRenderReload: (CC, DC, lC) => {
            ! function(CC, DC, lC, oC, aC, PC) {
              var AC;
              if ((0, SP.e)()) return;
              const KC = DC === Bl.Yc.WEBGPU,
                LC = oC === Bl.Yc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                vC = oC === Bl.Yc.RESTORE_LOST,
                bC = KC && (0, al.v)(GL.adapter, lC, "lost" === LC, vC),
                hC = (0, Hl.j)(gL);
              null === (AC = Av) || void 0 === AC || AC.reload(KC, lC, LC, null === hC || void 0 === hC ? void 0 : hC.message);
              const kC = KC ? (0, Vl.Y)(LC, aC, hC) : null;
              if (null !== kC) {
                (0, ho.countRenderLost)(LC, hC, GL);
                const DC = void 0 === hC ? "" : ` (${hC.message})`;
                return void CC.crash(ho.RENDER_RELOAD_SITE, new Error(`${(0,ho.renderReloadMessage)("webgpu",LC,lC)} and ${kC}${DC}`))
              }
              const QC = KC ? "webgpu" : "webgl1" === PC ? "webgl1" : "webgl";
              "lost" === LC && (0, SP.u)();
              if (!KC) {
                if (jv.gaveUp(), !(0, VD.t)()) {
                  (0, ho.countRenderLost)(LC, hC, GL);
                  const DC = void 0 === hC ? "" : ` (${hC.message})`;
                  return void CC.crash(ho.RENDER_RELOAD_SITE, new ho.GraphicsLostError(`${(0,ho.renderReloadMessage)(QC,LC,lC)} and ${VD.d}${DC}`))
                }
                console.warn(`${FA} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, ho.reportRenderReload)(QC, lC, iK, {
                from: "game",
                cause: LC,
                restoreLost: vC,
                adapterRemembered: bC,
                error: hC,
                context: GL,
                session: tc(CC.sunShadowsHeld())
              }), (0, SP.o)();
              const rC = (0, cC.c)();
              let yC = !1;
              const iC = () => {
                yC || (yC = !0, KC && "lost" !== LC ? cc() : Sv.reload(cc, KC))
              };
              let XC = null;
              const RC = (0, cC.l)((() => {
                null !== XC && clearTimeout(XC), rC ? setTimeout(iC, bc) : iC()
              }));
              !yC && rC && (XC = setTimeout((() => {
                RC(), iC()
              }), vc))
            }(FC, CC, DC, lC, yC, rC)
          },
          onEnvEvent: CC => {
            var DC;
            CC.kind === Bl.V.SkyImages ? null === (DC = HK) || void 0 === DC || DC.onEvent(CC.payload) : CC.kind === Bl.V.EnvLighting && (WK = 1 === CC.payload[0])
          },
          onImages: CC => {
            var DC;
            null === (DC = mK) || void 0 === DC || DC.onEvent(CC)
          },
          onModelRequest: CC => {
            var DC;
            null === (DC = JK) || void 0 === DC || DC.request(CC)
          },
          onModelTaken: (CC, DC) => {
            var lC;
            null === (lC = JK) || void 0 === lC || lC.taken(CC, DC)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(CC, DC) {
                const lC = rK;
                if (null === lC || CC.isStopped) return;
                lC.restore((CC => {
                  (0, ho.reportTerrainTextureFailure)(CC, DC)
                })).then((DC => {
                  !1 !== DC || CC.isStopped ? !0 === DC && console.info(`${FA} terrain textures handed over again after the renderer lost them`) : console.warn(`${FA} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(FC, tC)
            }))
          },
          onKeepAlive: CC => {
            const DC = null === XL ? void 0 : RL.get(XL);
            void 0 !== DC && Ga(DC, CC)
          },
          onSends: () => {
            ! function(CC) {
              const DC = performance.now();
              if (CC.forEachNetOut(Bc), wc(CC), (0, Wl.G)(CC, {
                  worldgen: BK,
                  mesh: TK
                }), null !== av) try {
                av.sendsWent(CC, DC, performance.now())
              } catch (aC) {
                Kc(aC)
              }
            }(FC)
          }
        }, "webgpu" === rC);
        if (hK = FC, null === (AC = Ql.b.wasmNetReady) || void 0 === AC || AC.call(Ql.b, (() => FC.isStopped ? 0 : FC.netKeptFrames)), null !== CC) {
          FC.setAntiCheatProbes(UA(ID.v, CC.checks)), CC.watchHeld(dA.CoreFrame, (() => FC.frame)), CC.watchHeld(dA.GlueFrame, (() => qC.frame));
          const DC = function(CC, DC) {
            const lC = new TA(DC);
            let oC = !1;
            lC.jc(CC.jc());
            const aC = (0, ma.ab)((() => {
              lC.jc(CC.jc())
            }), MA);
            let PC = 6 * (0, ma.T)() | 0;
            const AC = () => {
              ++PC < 6 || (PC = 0, CC.checks.stackCheck() && (oC = !0))
            };
            (0, KA.f)(AC);
            const KC = () => {
              const DC = CC.checkPadCall();
              0 !== DC && lC.setFlags(DC)
            };
            return (0, AA.i)(KC), {
              onSend: AC,
              beforeFrame: () => {
                oC && lC.originStackHit() && (oC = !1)
              },
              onEvent: DC => {
                const oC = CC.checkEvent(DC);
                lC.value(Bl.g.ProbeUsedProp, CC.usedProp()), 0 !== oC && lC.setFlags(oC)
              },
              stop: () => {
                (0, ma.db)(aC), (0, KA.e)(AC), (0, AA.g)(KC)
              }
            }
          }(CC, ((CC, DC, lC) => {
            let oC = !1;
            return Hc(FC, (() => {
              oC = FC.rings.input.writeRecord(Bl.ub.AntiCheat, CC, DC, lC, 0)
            })), oC
          }));
          FC.isStopped ? DC.stop() : tK = DC
        }
        aK = (CC, DC, lC) => FC.rings.cmd.writeCmd(CC, DC, lC), PK = CC => FC.rings.cmd.growForCmd(CC), cL = !1, Gb(), (0, WC.u)(FC, {
          core: qC,
          memory: ID.v,
          staleOr: (CC, DC, lC, oC) => Yc({
            site: CC,
            error: DC
          }, lC, oC),
          reportReplayFault: (CC, DC) => {
            (0, ho.reportReplayFault)(CC, DC, iK)
          },
          reportCameraFault: CC => {
            (0, ho.reportCameraDirectorFault)(CC, iK)
          },
          audio: yK,
          options: mD.d,
          onNetEvent: Lc,
          sessionInfo: CC => {
            var DC;
            return (null === (DC = uL) || void 0 === DC ? void 0 : DC.conn) === CC ? uL.info : null
          },
          onEventOverflow: Ab,
          replayShaderPack: CC => {
            var DC;
            null === (DC = gK) || void 0 === DC || DC.replay(CC)
          },
          hasPackModel: CC => {
            var DC, lC;
            return null !== (null !== (DC = null === (lC = gb()) || void 0 === lC ? void 0 : lC.modelUrl(CC)) && void 0 !== DC ? DC : null)
          },
          beforeWrite: () => (!KL && FC.rings.net.cursor > 0 && Qc(FC, !1, "all"), !FC.isStopped),
          beforeOp: () => (!KL && FC.netWrittenSinceFrame > 0 && Qc(FC, !1, "budget"), !FC.isStopped)
        }), (0, HC.C)({
          lockPointer: () => {
            if (!aa(RC)) return !1;
            try {
              Promise.resolve(RC.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, wD.d)()
          },
          leaveGame: () => {
            Pb()
          },
          canvas: () => RC
        }), FK = (0, HC.v)((() => {
          var CC;
          const DC = (0, WC.h)();
          null === (CC = (0, WC.q)()) || void 0 === CC || CC.followCursorAim(!0 === (null === DC || void 0 === DC ? void 0 : DC.isSessionLive) ? DC : null)
        })), rL && FC.setUiPrefs(rL);
        yL && FC.setEnvPrefs(yL);
        iL && FC.setLookPrefs(iL);
        const JC = MP ? IP(MP.preventMovement) : null;
        JC && yb(JC);
        const OC = (0, Lo.l)(),
          VC = (0, Lo.f)(FC, OC);
        eK = OC.basis, (0, jo.k)((0, io.c)(null === VC ? null : (0, Ko.p)(VC), (0, io.g)())), IK = VC;
        const mC = (0, tD.b)();
        let fC = 1 / 0,
          GC = !0,
          gC = OC.shedFootprintBytes;
        const zC = new aP.d(mC, (() => qC.xi()), (CC => {
          FC.crash(Wl.m, CC)
        }));
        dK = zC, MK = zC, (0, Ro.m)(Oc), null !== VC && zC.setCeiling(Math.min((0, aP.p)(VC), fC, (0, Lo.p)()));
        if (GC) {
          zC.setShed((CC => {
            const DC = FC.shedMemory("joinReserve" !== CC && "gcPressure" !== CC);
            return null !== DC && (null === IK || DC < IK) && (IK = DC, (0, jo.k)((0, io.c)((0, Ko.p)(DC), (0, io.g)()))), DC
          }), ((CC, DC, lC) => {
            1 === DC ? (0, ho.reportMemoryShed)(CC, lC, iK) : console.warn(`${FA} wasm memory: shed again (${CC}): shed ${DC}`, lC.wasmMemoryShed)
          }), (() => FC.addDistanceInUse()));
          const CC = (0, Vl.P)(eC);
          zC.setFootprint(new VP.b(gC, {
            storedChunks: () => qC.eaC(),
            gpuBytes: () => {
              var DC;
              return null !== (DC = null === CC || void 0 === CC ? void 0 : CC.qaC()) && void 0 !== DC ? DC : 0
            },
            jsHeapBytes: VP.j,
            jsHeapFloorBytes: (0, VP.f)((0, no.c)())
          })), (0, wo.f)("wasm", zC, (() => {
            yK.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          dK === zC && (zC.refreshStats(), Vc(zC))
        })), document.addEventListener("visibilitychange", Rc), window.addEventListener("pagehide", Ec), window.addEventListener("pagehide", hc), window.addEventListener("pagehide", kc), !1;
        const [YC, NC] = (0, ro.h)();
        Lv = (0, io.i)((CC => {
          const DC = (0, io.m)(CC, (0, io.g)());
          return FC.setChunkAddDistance(DC.horizontal, DC.vertical)
        }), {
          horizontal: YC,
          vertical: NC
        }), FC.setAmbientOcclusion(!0 !== cl.i.getItem("disableAmbientOcclusion")), FC.setPoseLod(!0 !== cl.i.getItem(MD.T)), FC.setDebugLog(Bl.M.Look, !0), FC.setDebugLog(Bl.M.CameraSet, !0), (0, WP.startLookDebug)("wasm", {
          look: () => FC.takeDebugLog(Bl.M.Look),
          cameraSets: () => FC.takeDebugLog(Bl.M.CameraSet)
        }), (0, Vo.s)("remesh") && (FC.setDebugLog(Bl.M.Remesh, !0), pC = () => FC.takeDebugLog(Bl.M.Remesh), zP = new gP((0, mP.p)(), pC));
        var pC;
        const CD = function(CC, DC, lC, oC) {
          const aC = new na,
            PC = CC => cl.i.getItem(CC);
          aC.sync(PC, DC), (0, Kl.T)();
          const AC = (0, LC.j)("customBindingsChanged", (() => {
            aC.sync(PC, DC)
          }));
          (0, Uo.i)(DC);
          const KC = new Set,
            vC = (0, HC.v)((() => {
              var CC;
              KC.size > 0 && Sa() && !0 === (null === (CC = (0, WC.h)()) || void 0 === CC ? void 0 : CC.localPlayerAlive()) && LC.h.zb("usedKeyboard")
            })),
            bC = ka.e.heldSizer((() => (0, rl.o)(CC))),
            cC = ca(CC, DC, {
              prevents: CC => aC.prevents(CC) && !(0, To.A)(),
              keyPressed: CC => {
                aC.moves(CC) && (KC.add(CC), Sa() ? LC.h.zb("usedKeyboard") : Zo.k && (0, hD.g)(hD.e.get("gameState")) && !(0, To.s)() && LC.h.zb(QC.G))
              },
              keyReleased: CC => {
                KC.delete(CC)
              },
              keysReleased: () => {
                KC.clear()
              },
              resized: () => {
                ua.h.measure(CC.getBoundingClientRect()), (0, Qa.i)()
              },
              sizeCanvas: bC,
              watchRenderScale: DC => {
                const lC = (0, rl.p)(CC, DC),
                  oC = ka.e.onRelease(DC),
                  aC = ha.e.onRelease(DC);
                return () => {
                  lC(), oC(), aC()
                }
              },
              coverHeld: () => ha.e.isHeld(),
              touchStarting: () => {
                ua.h.measure(CC.getBoundingClientRect())
              },
              viewShown: lC,
              touchUiShown: () => hD.e.get("isTouchScreen"),
              ctrlCombosAreGames: Sa,
              inspect: (CC, DC, lC) => {
                aC.checks(DC, lC) && oC(CC)
              },
              canLock: () => aa(CC)
            }),
            hC = (0, Nl.c)(DC);
          return () => {
            AC(), vC(), (0, Uo.i)(null), hC(), cC()
          }
        }(RC, ((CC, DC, lC, oC, aC) => {
          Hc(FC, (() => {
            FC.rings.input.writeRecord(CC, DC, lC, oC, aC)
          })), !LL && (0, Ta.g)(CC, aC) && (0, Ta.c)((() => {
            hK !== FC || Tv || FC.isStopped || !jc() || Qc(FC, !1, "budget", !1)
          }))
        }), (() => sv), (CC => {
          var DC;
          null === (DC = tK) || void 0 === DC || DC.onEvent(CC)
        }));
        if (FC.isStopped) return CD(), null;
        SK = CD;
        const DD = () => !FC.isStopped && !Uv;
        if (FC.isStopped) return null;
        (0, ID.Z)((() => {
          "call" === (0, ID.r)() && FC.crash(Wl.q, (0, ID.p)())
        }));
        const lD = (0, Wl.J)(FC.rings.worker, (() => {
          Qc(FC, !1, document.hidden ? "all" : "budget")
        }));
        BK = function(CC, DC, lC) {
          return Wc().then((CC => {
            let {
              prefetchWorldgenWorker: DC
            } = CC;
            DC()
          }), (() => {})), new lA({
            module: (0, ID.y)(),
            decodeSettings: CC => {
              const DC = (0, WC.q)();
              if (null === DC) throw new Error("no game code to decode the world-gen seed with");
              return DC.decodeMapSettings(CC)
            },
            loadWorker: mc,
            onMapWithoutWorldgen: () => {
              fc((CC => {
                let {
                  stopWorldgenWorkerPrefetch: DC
                } = CC;
                DC()
              }))
            },
            onLoadFailed: CC => {
              (0, ho.reportWorldgenLoadFailure)(CC, iK)
            },
            onWorkerLost: (CC, DC) => {
              !async function(CC, DC, lC) {
                const oC = CC === pP || CC.startsWith(CA);
                if (!oC || DC) return void lC.Pc(oC);
                const aC = () => {
                  lC.Pc(!0)
                };
                let PC;
                try {
                  PC = await lC.scriptUrl()
                } catch {
                  return void aC()
                }
                await lC.staleOr({
                  site: Wl.y,
                  error: new Error(`a world-gen worker's load failed (${CC}): ${PC}`),
                  urls: [PC]
                }, aC)
              }(CC, DC, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: CC
                  } = await Wc();
                  return CC()
                },
                staleOr: (CC, DC) => Yc(CC, DC, {
                  stillWanted: lC
                }),
                Pc: DC => {
                  (0, ho.reportWorldgenWorkerLost)(CC, DC, iK, {
                    build: (0, ea.g)(),
                    ageMs: (0, Xo.x)()
                  })
                }
              })
            },
            onStartTimeout: CC => {
              (0, ho.reportWorkerStartTimeout)(Wl.y, CC, iK)
            },
            onGaveUp: CC => {
              (0, ho.reportWorldgenGaveUp)(CC, iK)
            },
            onMemoryStats: CC => {
              var DC;
              null === (DC = dK) || void 0 === DC || DC.noteWorldgen(CC)
            },
            onMemoryGone: () => {
              var CC;
              null === (CC = dK) || void 0 === CC || CC.worldgenGone()
            },
            write: (lC, oC, aC, PC, AC) => {
              Hc(CC, (() => {
                CC.rings.worker.writeWorkerRecord(lC, oC, aC, 0, PC, AC) || CC.crash(Wl.y, `a world-gen record of kind ${oC} did not fit the worker-in ring`)
              })), DC()
            }
          })
        }(FC, lD, DD), TK = function(CC, DC) {
          return new lP({
            module: (0, ID.y)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: CC
              }, DC] = await Promise.all([lC.e(50).then((() => lC(55483))), Promise.resolve().then((() => lC(125))).then((CC => {
                let {
                  isMobile: DC
                } = CC;
                return DC()
              }), (() => !1))]);
              return {
                create: CC,
                count: (0, Cl.d)(DC),
                maxKeptLightStates: DC || (0, pD.n)() ? 1 : void 0
              }
            },
            write: (lC, oC, aC, PC, AC, KC) => {
              (0, Qa.f)(), Hc(CC, (() => {
                CC.rings.worker.writeWorkerRecord(lC, oC, aC, PC, AC, KC) || CC.crash(Wl.o, `a meshing record of kind ${oC} did not fit the worker-in ring`)
              })), DC()
            },
            onWorkerLost: CC => {
              (0, ho.reportWorkerLost)(Wl.o, CC, iK)
            },
            onLightFault: (CC, DC) => {
              (0, ho.reportLightFault)(CC, DC, iK)
            },
            onStartTimeout: CC => {
              (0, ho.reportWorkerStartTimeout)(Wl.o, CC, iK)
            },
            onMemoryStats: (CC, DC) => {
              var lC;
              null === (lC = dK) || void 0 === lC || lC.noteMeshWorker(CC, DC)
            },
            onMemoryGone: CC => {
              var DC;
              null === (DC = dK) || void 0 === DC || DC.meshWorkerGone(CC)
            },
            fail: (DC, lC) => {
              const oC = () => {
                CC.crash(Wl.o, void 0 === lC ? DC : new Error(DC, {
                  cause: lC
                }))
              };
              void 0 !== lC ? Yc({
                site: Wl.o,
                error: lC
              }, oC) : oC()
            }
          })
        }(FC, lD), Lb();
        const oD = (0, XP.s)(zD.clientSideServerUrls.staticUrl, {
            onTableFailed: CC => {
              Yc({
                site: ho.MODEL_FEED_SITE,
                error: CC
              }, (() => {}), {
                stillWanted: DD
              })
            },
            packUrl: CC => {
              var DC, lC;
              return null !== (DC = null === (lC = gb()) || void 0 === lC ? void 0 : lC.modelUrl(CC)) && void 0 !== DC ? DC : null
            }
          }),
          aD = function(CC, DC, lC) {
            const oC = lC => {
              var oC, aC;
              return null !== (oC = null === (aC = DC()) || void 0 === aC ? void 0 : aC.drawnUrl(lC)) && void 0 !== oC ? oC : CC.url(lC)
            };
            return (0, yP.j)((0, AP.p)(oC), lC)
          }(oD, (() => JK), gb),
          PD = new AP.g(aD, (CC => {
            console.warn(`${FA} image ${CC.key.kind}:${CC.key.index}:${CC.key.word} failed`, CC.error)
          }));
        mK = PD, fK = new kP(FC, aD, ((CC, DC) => {
          void 0 === DC ? console.warn(`${FA} ${CC}`) : Yb(CC, DC)
        }));
        const AD = new rP.g(oD, function(CC, DC) {
          let oC = !1,
            aC = null,
            PC = null;
          const AC = {
              onUnavailable: (lC, oC) => {
                PC ??= Yc({
                  site: ho.MODEL_POOL_SITE,
                  error: lC,
                  urls: oC
                }, (() => {
                  (0, ho.reportModelPoolFailure)(lC, CC)
                }), {
                  stillWanted: DC
                })
              },
              onWorkerLost: DC => {
                (0, ho.reportWorkerLost)(ho.MODEL_POOL_SITE, DC, CC)
              },
              onModuleRetry: (DC, lC) => {
                (0, ho.reportModelsModuleRetry)(DC, lC, CC)
              }
            },
            KC = lC.e(52).then((() => lC(55491))).then((CC => {
              let {
                pageModelPool: DC
              } = CC;
              if (oC) return null;
              const lC = DC(AC);
              return aC = lC.unlisten, OK = lC.pool, Lb(), lC.pool
            }), (CC => (oC || AC.onUnavailable(CC, void 0), null)));
          return VK = () => {
            var CC;
            oC = !0, null === (CC = aC) || void 0 === CC || CC(), OK = null
          }, (CC, DC) => KC.then((lC => {
            var oC;
            return null !== (oC = null === lC || void 0 === lC ? void 0 : lC.build(CC, DC)) && void 0 !== oC ? oC : (0, RP.n)(CC, "the model workers did not load")
          })).then((CC => null !== PC && (0, RP.g)(CC) ? PC.then((() => CC)) : CC))
        }(tC, DD), (CC => {
          CC.startup ? (Uc(), Yc({
            site: ho.MODEL_FEED_SITE,
            error: CC.error,
            urls: "" === CC.url ? void 0 : [CC.url]
          }, (() => {
            (0, ho.reportModelFailure)(CC, tC)
          }))) : (0, ho.reportModelFailure)(CC, tC)
        }), {
          onWritten: (CC, DC) => {
            PD.glbWritten(CC, DC)
          },
          onTaken: (CC, DC) => {
            PD.glbTaken(CC, DC)
          },
          onPackFileFailed: (CC, DC) => {
            console.warn(`${FA} the texture pack's model file ${CC} failed: the shipped one loads`, DC)
          }
        });
        JK = AD;
        const KD = new bP.e(FC);
        rK = KD, KD.swap((CC => {
          const DC = () => {
            (0, ho.reportTerrainTextureFailure)(CC, tC)
          };
          if (vv) return void DC();
          const lC = () => !vv,
            oC = null === CC.url ? void 0 : [CC.url];
          Yc({
            site: Wl.v,
            error: CC.error,
            urls: oC
          }, DC, {
            stillWanted: lC
          })
        })).then((CC => {
          null !== CC && (CC || FC.isStopped || console.warn(`${FA} the core refused the terrain textures: terrain draws untextured`), pK(FC))
        }));
        const LD = new jl(FC, ((CC, DC) => {
          console.warn(`${FA} ${CC}`, ...void 0 === DC ? [] : [DC])
        }));
        LD.feed(), null !== rC && function(CC, DC, oC, aC, PC, AC) {
          let KC = null,
            vC = null,
            bC = !1;
          const cC = {
            textures: null,
            stop: () => {
              var CC, DC;
              bC = !0, null === (CC = vC) || void 0 === CC || CC(), null === (DC = KC) || void 0 === DC || DC(), iP.e.setSettled(null), null !== XK && Ov.clear(XK)
            }
          };
          QK = cC, vC = Nb().follow((vC => {
            null !== vC && Promise.all([lC.e(236), lC.e(55)]).then((() => lC(55451))).then((lC => {
              let {
                PackTextures: hC
              } = lC;
              if (bC || CC.isStopped) return;
              const kC = new hC({
                feed: vC,
                terrain: DC,
                backend: oC,
                stopped: () => CC.isStopped,
                landed: () => {
                  pK(CC)
                },
                packSwapped: () => {
                  (0, yP.f)(aC), AC.feed((() => async function(CC) {
                    const DC = null === CC ? null : await CC.averageColours;
                    return null === DC ? Sl() : ul(DC)
                  }(kC.assets))), (0, QP.n)(kC.files()), PC.refresh().then((CC => {
                    null !== CC && console.info(`${FA} texture pack models: ${CC.resent} of ${CC.delivered} files written again, ${CC.refetched} refetched`)
                  }))
                },
                settled: (CC, DC, lC) => {
                  var oC;
                  (iP.e.setSettled({
                    state: CC,
                    files: DC
                  }), function(CC, DC, lC) {
                    const oC = null === CC.gameSource && (0, ko.d)(CC.pack);
                    if (null === DC) return;
                    const aC = (0, co.g)(DC.error),
                      PC = oC ? "settings" : DC.source;
                    LC.h.zb(co.d, {
                      failure: aC,
                      source: PC,
                      pack: Qo(CC)
                    }), (0, ho.reportTexturePackKeptOut)(PC, aC, DC.error, lC)
                  }(CC, lC, iK), null === lC) && function(CC) {
                    const DC = XK;
                    null !== DC && Ov.apply(DC, CC).then((DC => {
                      DC && CC && console.info(`${FA} the texture pack's animations are in (${Object.keys(CC).length} files)`)
                    }))
                  }(null === (oC = CC.pack) || void 0 === oC ? void 0 : oC.animations)
                },
                settling: () => {
                  iP.e.setSettled(null)
                },
                warn: Yb,
                maxTextureSize: () => Promise.resolve((0, Vl.fb)(document.createElement("canvas")))
              });
              cC.textures = kC, KC = kC.start()
            }), (CC => {
              console.warn(`${FA} the texture pack's terrain didn't load: the built atlas stays`, CC)
            }))
          }))
        }(FC, KD, rC, PD, AD, LD);
        const vD = () => {
            FC.setTextureLayers("")
          },
          kD = CC => {
            (gD ??= lC.e(67).then((() => lC(55495))).then((CC => {
              let {
                TEXTURE_NAMES: DC
              } = CC;
              return DC
            }), (CC => {
              throw gD = null, CC
            })), gD).then((CC => {
              FC.setTextureLayers(CC) || FC.isStopped || (console.warn(`${FA} the core refused the texture names: textured Boxes draw textureNotFound`), vD())
            }), (DC => {
              if (FC.isStopped) return;
              const [lC, ...oC] = CC;
              void 0 === lC ? Yc({
                site: ho.TEXTURE_NAMES_SITE,
                error: DC
              }, (() => {
                console.warn(`${FA} the texture names didn't load, so textured Boxes draw textureNotFound`, DC), vD()
              }), {
                stillWanted: DD
              }) : setTimeout((() => {
                kD(oC)
              }), lC)
            }))
          };
        if (kD(lK), null !== rC && !await async function(CC, DC, lC, oC, PC, AC) {
            var KC;
            const LC = (0, Vl.P)(lC);
            if (null === LC) return CC.crash(OA, new Error(`this ${oC} build has no openRenderer`)), !1;
            let vC;
            gL = LC;
            try {
              var bC, cC, hC, kC;
              const aC = null !== (bC = null === (cC = bK) || void 0 === cC ? void 0 : cC.pagePreviews()) && void 0 !== bC ? bC : null,
                KC = null !== (hC = null === (kC = bK) || void 0 === kC ? void 0 : kC.previewModule(lC)) && void 0 !== hC ? hC : null;
              if (null === aC || null === KC) {
                null === aC || void 0 === aC || aC.endSession(!1), vC = (0, rl.h)().sampleCount, await (0, Vl.k)(DC, LC, AC, fb, vC, await PC);
                const CC = (0, Vl.q)(lC);
                null === CC && console.warn(`${FA} this ${oC} build has no image registry: sky and model images won't show`), (0, vP.g)(CC)
              } else {
                (0, SP.e)() && await (0, cD.l)();
                const lC = (0, SP.F)();
                if (null !== lC) {
                  const DC = (0, Hl.j)(LC),
                    oC = `${lC.why}${void 0===DC?"":` (${DC.message})`}`;
                  return CC.crash(ho.RENDER_RELOAD_SITE, lC.webgpu ? new Error(oC) : new ho.GraphicsLostError(oC)), !1
                }
                vC = await aC.bindSession(KC, DC, (async CC => (0, Vl.C)(LC, OA, AC, CC, fb, await PC)))
              }
            } catch (aC) {
              return CC.crash(OA, aC), !1
            }(function(CC, DC) {
              const lC = CC,
                {
                  requestCapture: oC,
                  takeCapture: aC
                } = lC;
              if ("function" !== typeof oC || "function" !== typeof aC) return;
              const PC = {
                request() {
                  oC.call(lC, DC)
                },
                take() {
                  var CC;
                  return null !== (CC = aC.call(lC)) && void 0 !== CC ? CC : null
                }
              };
              window[FP] = PC
            })(DC, vC), lv = vC, fL = !0;
            const QC = performance.now();
            return GL.boundAtMs = null !== (KC = (0, SP.H)()) && void 0 !== KC ? KC : QC, GL.indirectHangs = (0, SP.x)(), GL.restoresSkipped = (0, SP.J)(), console.info(`${FA} ${oC} renderer bound at ${Math.round(QC)} ms`), !CC.isStopped
          }(FC, qC, eC, rC, iC, EC)) return null;
        null !== rC && null !== nC && (Pv = new Ca(nC, EC !== RC, {
          runMid: CC => Tv || LL ? Bl.Kb.Refused : FC.renderMid(CC),
          midRefusal: CC => Tv || LL ? lL : FC.midRefusal(CC),
          inGame: () => sv && uc() && Ac()
        }));
        if (null !== rC) {
          var QD, rD, yD;
          (0, FD.L)(rC);
          const CC = () => !FC.isStopped && uc();
          lC.e(223).then((() => lC(35694))).then((DC => {
            let {
              devTools: lC
            } = DC;
            FC.isStopped || lC.setHost(function(CC) {
              return {
                tools: jP,
                async downloadScene(DC, lC) {
                  let {
                    width: oC,
                    height: aC,
                    colouring: PC
                  } = lC;
                  "screenshot" === DC && null === PC ? await (0, nP.f)(CC, oC, aC) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (DC, lC, oC) => (0, nP.c)(CC, DC, lC, oC),
                snapshotNextFrame: () => (0, nP.g)(CC)
              }
            }(function(CC, DC, lC) {
              return {
                canvas: DC,
                maxTextureSize: wP,
                Rc: lC,
                resize: (CC, DC, lC) => {
                  (0, Uo.o)(Bl.ub.Resize, 0, CC / lC, DC / lC, (0, Uo.g)(lC))
                },
                restoreSize: () => {
                  const DC = (0, rl.o)(CC);
                  null !== DC && (0, Uo.o)(Bl.ub.Resize, 0, DC.cssWidth, DC.cssHeight, (0, Uo.g)(DC.renderScale))
                },
                onFrameDrawn: CC => (uP.add(CC), () => {
                  uP.delete(CC)
                })
              }
            }(RC, EC, CC)))
          }), (CC => {
            console.warn(`${FA} the developer tools didn't load: no captures this session`, CC)
          }));
          const DC = "webgpu" === rC && null !== (QD = null === kC || void 0 === kC || null === (rD = kC.adapter) || void 0 === rD ? void 0 : rD.vendor) && void 0 !== QD ? QD : null;
          ov = {
            backend: rC,
            canvas: EC,
            element: RC,
            fallbackReason: null !== (yD = null === kC || void 0 === kC ? void 0 : kC.reason) && void 0 !== yD ? yD : null,
            adapterVendor: DC
          }, ac();
          try {
            (0, Qa.t)(rC, EC, DC)
          } catch (aC) {
            (0, Qa.v)(), console.error(`${FA} the quality steps didn't start`, aC)
          }
        }
        const {
          storagePullBreaks: iD,
          splitPassBreaks: XD
        } = await iC;
        XD && console.warn(`${FA} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const RD = (0, bD.g)(kC, (0, al.o)(), (0, Al.h)());
        if ((0, Vo.s)("webgpuloss")) {
          var ED, xD;
          const CC = {
            backend: rC,
            reason: null !== (ED = null === kC || void 0 === kC ? void 0 : kC.reason) && void 0 !== ED ? ED : null,
            source: null !== (xD = null === kC || void 0 === kC ? void 0 : kC.source) && void 0 !== xD ? xD : null,
            storagePullBreaks: iD,
            noWebGpu: RD.messageKey
          };
          (0, HP.b)((DC => {
            DC.noteWasmPick(CC)
          }))
        }
        const nD = "webgpu" === rC;
        if (gK = (0, bD.h)(nD ? FC : null, nD && null !== (KC = null === (vC = bK) || void 0 === vC ? void 0 : vC.pagePreviews().yQ) && void 0 !== KC ? KC : null, RD, Yb), Tv) return null;
        if (zC.reserveAtJoin((0, aP.n)(null !== VC && void 0 !== VC ? VC : Ko.h)), FC.isStopped) return null;
        const jD = CC => {
          var DC, lC;
          if (aL = performance.now(), null === (DC = Pv) || void 0 === DC || DC.animationFrame(CC), PL = !1, null !== av) try {
            av.animationFrame(CC)
          } catch (aC) {
            Kc(aC)
          }
          if (function(CC, DC) {
              return DC && !Tv && !LL && jc() && uc() && CC.framePaces(performance.now())
            }(FC, sv)) {
            var oC;
            if (yv.animationFrame(aL, "paced", sv), FC.writePendingInput(), (0, HC.e)(CC, rc), Pc(!1, CC), null !== av) try {
              av.framePaced()
            } catch (aC) {
              Kc(aC)
            }
            return null === (oC = Pv) || void 0 === oC || oC.afterAnimationFrame(CC, "paced", aL), void requestAnimationFrame(jD)
          }
          Qc(FC, sv, "budget") && (yv.animationFrame(aL, FC.lastFrameKind, sv), (0, Ll.e)(FC.lastFrameKind) && uc() && (0, HC.e)(CC, rc), Pc(sv && xv, CC), nv.frame(FC.lastFrameKind, sv && uc(), CC), jv.frame(FC.lastFrameKind, sv && uc()), (0, Ll.b)(FC.lastFrameKind) && al.K.drew(), Ic(FC), zC.afterFrame(), null === (lC = Pv) || void 0 === lC || lC.afterAnimationFrame(CC, FC.lastFrameKind, aL), requestAnimationFrame(jD))
        };
        requestAnimationFrame(jD), FC.warmBeforeJoin(Ha(null), Wl.k.Home);
        return function(CC) {
          if (CC.has("inputLog") && (0, wa.h)((CC => {
              let {
                action: DC,
                down: lC,
                press: oC
              } = CC;
              console.info(`${ja} input ${DC} ${lC?"down":"up"} press ${oC} at ${performance.now().toFixed(1)}`)
            })), CC.has("inputDump")) {
            const CC = [];
            Ba = CC, Object.assign(window, {
              bloxdInputDump: () => CC.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), qK = function(CC) {
          let DC = null;
          const lC = () => {
              null !== DC && (clearInterval(DC), DC = null)
            },
            oC = () => {
              document.hidden ? DC ??= setInterval((() => {
                gc(CC) || lC()
              }), DK) : lC()
            };
          return document.addEventListener("visibilitychange", oC), oC(), () => {
            lC(), document.removeEventListener("visibilitychange", oC)
          }
        }(FC), FC
      }(DC).then((CC => {
        var DC;
        (oC(iK), nK(null !== CC), null !== CC && (nC = performance.now()), EK(CC), null === CC) ? null === (DC = bK) || void 0 === DC || DC.pagePreviews().endSession(null === (0, ID.r)()): NK("booted")
      }), (CC => {
        oC(iK), nK(!1), EK(null), Tc({
          site: VA,
          error: CC,
          header: null
        }, iK)
      }))
    }

    function Jv() {
      const CC = XK;
      null !== CC && Mv().then((DC => {
        let {
          pageBuiltInAnimationPack: lC
        } = DC;
        lC().provide(CC)
      }), (CC => {
        console.warn(`${FA} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, CC)
      }))
    }
    const Ov = new class {
      constructor(CC) {
        this.deps = CC, this.latest = 0, this.eK = null
      }
      apply(CC, DC) {
        return this.load(CC, DC, 0)
      }
      async load(CC, DC, lC) {
        var oC;
        const aC = ++this.latest,
          PC = this.deps.compiler;
        if (void 0 === DC || null === DC || "object" !== typeof DC || 0 === Object.keys(DC).length || null === PC) return this.drop(CC), !1;
        if ((null === (oC = this.eK) || void 0 === oC ? void 0 : oC.module) === CC && (0, ql.ie)(this.eK.files, DC)) return !1;
        try {
          const [lC, oC] = await Promise.all([PC(), this.deps.builtIns()]);
          if (aC !== this.latest) return !1;
          const AC = await lC(DC, Ol, {
            builtIns: oC
          });
          if (aC !== this.latest) return !1;
          const KC = this.call(CC, AC);
          if (void 0 === KC) throw new Jl("the compiled animations didn't read against the built-in pack");
          return this.eK = {
              module: CC,
              files: DC
            },
            function(CC) {
              for (let DC = 0; DC + 2 < CC.length; DC += 3) {
                ("error" === CC[DC] ? console.error : console.warn)(`Animation for the texture pack: ${CC[DC+1]}: ${CC[DC+2]}`)
              }
            }(KC), !0
        } catch (KC) {
          var AC;
          if (aC !== this.latest) return !1;
          this.drop(CC), 0 === lC && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", KC);
          const oC = (null !== (AC = this.deps.retryAfterMs) && void 0 !== AC ? AC : Fl)[lC];
          return void 0 === oC || KC instanceof Jl || (0, tl.k)(CC) || setTimeout((() => {
            aC === this.latest && this.load(CC, DC, lC + 1)
          }), oC), !1
        }
      }
      call(CC, DC) {
        try {
          return CC.TaC(DC)
        } catch (lC) {
          throw (0, tl.n)(CC, lC), lC
        }
      }
      clear(CC) {
        this.latest++, this.drop(CC)
      }
      drop(CC) {
        const DC = this.eK;
        if (this.eK = null, (null === DC || void 0 === DC ? void 0 : DC.module) === CC && !(0, tl.k)(CC)) try {
          this.call(CC, null)
        } catch {}
      }
    }({
      compiler: dl.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: CC
        } = await Mv();
        return CC().whenSet()
      },
      warn: Yb
    });
    async function Vv(CC, DC) {
      let oC = !1;
      await Hv({
        matchmake: async () => {
          const {
            guestJoinTarget: aC,
            guestJoinWithPack: PC
          } = await lC.e(128).then((() => lC(55440)));
          return oC ? aC(CC, DC, Cc()) : (oC = !0, PC(CC, DC, (DC => Dc(CC, DC)), Cc))
        },
        onFailure: CC => {
          (0, ho.showJoinFailure)(CC, iK)
        },
        rejoin: cb,
        invalidateTrafficCode: hb
      })
    }
    async function Hv(CC) {
      let {
        matchmake: DC,
        onFailure: lC,
        rejoin: aC,
        invalidateTrafficCode: PC,
        pageReady: AC,
        signal: KC
      } = CC;
      const LC = () => !0 === (null === KC || void 0 === KC ? void 0 : KC.aborted);
      let vC;
      const bC = iP.e.rejoinHold();
      xL = null, (0, xo.g)();
      const cC = (0, Xo.T)("wasm", Jc);
      let hC = !1,
        kC = performance.now();
      try {
        if (!await wK) return {
          kind: "stopped"
        };
        if (LC()) return {
          kind: "NC"
        };
        Iv().catch((() => {}));
        let CC = await DC();
        var rC, yC;
        if (kC = performance.now(), !LC()) Fc(null !== (rC = null === (yC = CC.target.session) || void 0 === yC ? void 0 : yC.gameNameWithVariation) && void 0 !== rC ? rC : null);
        const lC = () => performance.now() - CC.matchedAt <= CC.freshMs,
          oC = mv(CC.target).catch((() => {}));
        lC() && !LC() && (vC = new pa(CC.target, {
          signal: KC
        }));
        const PC = performance.now();
        let bC = () => {};
        LC() || (bC = function(CC, DC) {
          dC(), CC || SC || null !== jC && "ok" !== jC || (SC = !0, (0, QC.F)("wasm_boot_wait", performance.now(), `${uC}:${DC()}:${(0,iC.o)()}`)), BC++;
          let lC = !1;
          return () => {
            lC || (lC = !0, BC--)
          }
        }(RK, eD.g), null === KC || void 0 === KC || KC.addEventListener("abort", bC, {
          once: !0
        }));
        const cC = await xK;
        if (bC(), null === KC || void 0 === KC || KC.removeEventListener("abort", bC), null === cC) return {
          kind: "stopped"
        };
        var sC;
        if (function(CC) {
            var DC, lC;
            if (XC.b.markGameEngineConstructed(), wC) return;
            wC = !0;
            const oC = Math.max(CC, null !== (DC = EC) && void 0 !== DC ? DC : CC);
            (0, RC.k)("ready", Math.max(0, (null !== (lC = xC) && void 0 !== lC ? lC : oC) - oC) / 1e3)
          }(PC), LC() || (null !== xC && null !== nC ? (0, QC.F)("wasm_core_ready", nC) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), CC.target.session && UK(CC.target.session.gameNameWithVariation)), await oC, !lC() && !LC()) null === (sC = vC) || void 0 === sC || sC.rematched(), CC = await DC(), kC = performance.now();
        if (LC()) return {
          kind: "NC"
        };
        const ZC = await async function(CC) {
          var DC, lC, oC;
          let {
            signal: aC,
            rejoin: PC = null,
            early: AC,
            pageReady: KC
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== aC && void 0 !== aC && aC.aborted) throw new DOMException("the join was left", "AbortError");
          const LC = (vC = eL, bC = performance.now(), null !== vC && bC - vC < Ma);
          var vC, bC;
          eL = null;
          const cC = new AbortController,
            hC = null !== (DC = null === (lC = CC.session) || void 0 === lC ? void 0 : lC.gameNameWithVariation) && void 0 !== DC ? DC : null;
          Fc(hC), zv({
            controller: cC,
            game: hC
          }), qL = null, null === (oC = JL) || void 0 === oC || oC.abort(), JL = null, VL = !1, HL = null, WL.clear();
          const kC = () => {
            (0, YD.l)(cC, (0, YD.i)(aC))
          };
          null === aC || void 0 === aC || aC.addEventListener("abort", kC, {
            once: !0
          });
          try {
            var rC, yC, iC, XC, RC;
            const DC = await xK;
            if (null === DC || DC.isStopped || Tv) throw new Error("no core is running to join a game with");
            if (DC.warmBeforeJoin(Ha(null !== (rC = null === (yC = CC.session) || void 0 === yC ? void 0 : yC.gameNameWithVariation) && void 0 !== rC ? rC : null), Wl.k.Play), CC.session && null !== gK) {
              const DC = await Gv(gK.join(CC.session.gameNameWithVariation), cC.signal);
              if ((0, Vo.s)("webgpuloss")) {
                const lC = CC.session.gameNameWithVariation,
                  oC = gK.couldntRunInJoinedGame();
                (0, HP.b)((CC => CC.noteWasmJoin(lC, DC, oC)))
              }
              if (null !== DC) throw new bD.e(DC)
            }
            const [, , , {
              joinRoom: lC
            }] = await Gv(Promise.all([(0, WC.k)(DC), mv(CC), null === KC || void 0 === KC ? void 0 : KC(), Iv()]), cC.signal), oC = CC.session, aC = oC ? {
              ...rb,
              attachSocket: DC => {
                const lC = nb(DC, CC.endpoint);
                var aC;
                null !== lC && (uL = {
                  conn: lC,
                  info: oC
                }, null === (aC = jL) || void 0 === aC || aC(oC.playerDbId));
                return lC
              }
            } : rb, vC = await lC(aC, CC, {
              signal: cC.signal,
              early: AC
            }).catch((CC => {
              throw function(CC) {
                if (!(CC instanceof DD.e)) return CC;
                if ("roomError" === CC.stage && null !== HL) return Wv(new DD.e(CC.message, CC.stage, CC.code, HL), CC);
                const DC = "closed" === CC.stage && null !== tL ? WL.get(tL.conn) : void 0;
                return void 0 === DC ? CC : Wv(new DD.e(CC.message, CC.stage, DC.code, null, CC.socketOpened), CC)
              }(CC)
            }));
            if (EL !== cC) throw vC.leave(), new DOMException("the join was left", "AbortError");
            lb(vC), null === (iC = TK) || void 0 === iC || iC.newGame();
            const bC = function(CC, DC) {
              var lC, oC;
              const {
                session: aC
              } = CC, PC = void 0 === aC ? CC.joinOptions.lobbyName : aC.lobbyName;
              return {
                endpoint: CC.endpoint,
                game: null !== (lC = null === aC || void 0 === aC ? void 0 : aC.gameNameWithVariation) && void 0 !== lC ? lC : CC.roomName,
                lobby: String(null !== PC && void 0 !== PC ? PC : null),
                sessionId: DC,
                postCookies: null !== (oC = CC.postCookies) && void 0 !== oC ? oC : null
              }
            }(CC, vC.seat.sessionId);
            RL.set(vC, bC), za(bC);
            const hC = performance.now(),
              kC = {
                conn: vC.conn,
                rejoin: PC,
                game: null !== (XC = null === (RC = CC.session) || void 0 === RC ? void 0 : RC.gameNameWithVariation) && void 0 !== XC ? XC : "",
                joinedAt: hC,
                rejoinedAt: LC ? hC : null,
                overflow: null
              };
            SL = kC,
              function(CC, DC) {
                Ub();
                const lC = {
                  endpoint: DC,
                  roomId: CC.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new ao({
                    reconnect: (CC, DC, oC) => async function(CC, DC, lC, oC) {
                      const {
                        roomId: aC,
                        roomToken: PC
                      } = db(CC, DC), AC = hK;
                      if (null === AC || AC.isStopped || Tv) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: KC
                      } = await Gv(Iv(), lC), LC = {
                        ...rb,
                        attachSocket: DC => BL !== CC || 0 === CC.heldConn ? (DC.close(), null) : nb(DC, CC.endpoint, !0)
                      };
                      return KC(LC, CC.endpoint, aC, PC, {
                        signal: lC,
                        onAttached: oC
                      })
                    }(lC, CC, DC, oC),
                    releaseSeat: CC => {
                      !async function(CC, DC) {
                        const {
                          roomId: lC,
                          roomToken: oC
                        } = db(CC, DC);
                        try {
                          const {
                            leaveHeldSeat: DC
                          } = await Iv();
                          await DC(CC.endpoint, lC, oC)
                        } catch (aC) {
                          console.warn(`${FA} the held seat of a game left while it reconnected couldn't be released`, aC)
                        }
                      }(lC, CC)
                    },
                    isLive: () => BL === lC && null !== SL && !Tv,
                    vJ: CC => {
                      IL = CC, Zb()
                    },
                    onReconnected: CC => {
                      ! function(CC) {
                        const DC = XL;
                        if (null !== DC && DC !== CC) {
                          const lC = RL.get(DC);
                          void 0 !== lC && RL.set(CC, lC), Xv === DC && (Xv = CC), DC.detach()
                        }
                        lb(CC)
                      }(CC)
                    },
                    onGaveUp: (CC, DC) => {
                      ! function(CC, DC, lC) {
                        var oC, aC;
                        console.warn(`${FA} gave up reconnecting (${lC.reason}, ${lC.attempts} attempts)`, lC.lastError), (0, ho.reportReconnectGaveUp)(lC, iK);
                        const PC = null !== (oC = null === (aC = SL) || void 0 === aC ? void 0 : aC.rejoin) && void 0 !== oC ? oC : null;
                        Tb(CC, "gaveUp"), ab();
                        const AC = {
                          code: CC.dropCode,
                          name: null,
                          reason: YA,
                          canReconnect: !DC,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Qb(AC, DC ? null : PC, !1, {
                          reasonKey: NA,
                          canPlayAgain: DC
                        })
                      }(lC, CC, DC)
                    }
                  })
                };
                BL = lC, null !== sL && sL.conn === CC.conn && lC.resume.onInitialInfo(sL)
              }(vC, CC.endpoint), performance.mark(eP.f), (0, QC.F)("wasm_joined", hC), DC.warmBeforeJoin(new Uint32Array, Wl.k.Joined), setTimeout((() => {
                XL === vC && (0, QC.s)()
              }), 0), Jv(), console.info(`${FA} joined ${CC.roomName} as ${vC.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const EC = qL;
            qL = null, null !== EC && Kb(kC, EC.mask, EC.frames);
            const xC = WL.get(vC.conn);
            return WL.clear(), void 0 !== xC && (lb(null), kb(vC.conn, xC.code, xC.reason)), vC
          } finally {
            var EC;
            null === aC || void 0 === aC || aC.removeEventListener("abort", kC), EL === cC && Db(XL, null), (null === (EC = tL) || void 0 === EC ? void 0 : EC.join) === cC && (tL = null)
          }
        }(CC.target, {
          signal: KC,
          rejoin: aC(CC.target),
          early: vC,
          pageReady: AC
        });
        return hC = !0, {
          kind: "joined",
          game: ZC
        }
      } catch (UC) {
        if (UC instanceof DOMException && "AbortError" === UC.name || LC()) return {
          kind: "NC"
        };
        if (Tv) return {
          kind: "stopped"
        };
        if (VL && (VL = !1, await PC().catch((CC => {
            console.warn(`${FA} the cached traffic code could not be dropped`, CC)
          }))), null === await xK) return {
          kind: "stopped"
        };
        if (UC instanceof bD.e) return lC(UC, performance.now() - kC), {
          kind: "failed",
          error: UC,
          reloading: !1
        };
        const CC = UC instanceof DD.e && UC.code === oC.b.wasmClientNotAllowed.code,
          DC = UC instanceof DD.e && UC.code === oC.b.outdatedVersion.code,
          aC = () => null === XL,
          AC = await Yc({
            site: ho.JOIN_SITE,
            error: UC,
            outdated: DC
          }, (() => {
            CC && (0, VD.E)(), lC(UC, performance.now() - kC)
          }), {
            stillWanted: aC
          });
        return {
          kind: "failed",
          error: UC,
          reloading: AC
        }
      } finally {
        var ZC;
        hC || cC.end(), iP.e.releaseHold(bC);
        const CC = null === (ZC = vC) || void 0 === ZC ? void 0 : ZC.release();
        CC && (0, ho.reportUnusedSeat)(CC, iK)
      }
    }

    function Wv(CC, DC) {
      return CC.stack = DC.stack, CC
    }

    function mv(CC) {
      return CC.session ? ZK.forJoin(CC.session.gameNameWithVariation) : Promise.resolve()
    }

    function fv(CC, DC) {
      ZK.ahead(CC, DC)
    }

    function Gv(CC, DC) {
      return (0, YD.s)(DC), new Promise(((lC, oC) => {
        const aC = () => {
          oC((0, YD.i)(DC))
        };
        DC.addEventListener("abort", aC, {
          once: !0
        }), CC.then((CC => {
          DC.removeEventListener("abort", aC), lC(CC)
        }), (CC => {
          DC.removeEventListener("abort", aC), oC(CC)
        }))
      }))
    }

    function gv() {
      zv(null)
    }

    function zv(CC) {
      var DC, lC, oC;
      (Xc(null === CC ? "left" : "replaced"), function() {
        const CC = BL;
        null !== CC && Tb(CC, "left")
      }(), null === jK || jK.left) || (jK.left = !0, null === (oC = (0, WC.h)()) || void 0 === oC || oC.socketLeft(), (0, hC.r)({
        websocketUrl: null
      }));
      EL && (0, YD.l)(EL, new DOMException("the join was left", "AbortError")), ab(null !== CC), null === (DC = gK) || void 0 === DC || DC.leave();
      const aC = XL;
      null !== CC && iP.e.setGame(CC.game), Db(null, null !== (lC = null === CC || void 0 === CC ? void 0 : CC.controller) && void 0 !== lC ? lC : null), null === aC || void 0 === aC || aC.leave(), null === CC && (pv = !0, Cb()), ob(0), (0, fD.g)()
    }

    function Yv() {
      return null !== hK && 0 !== (hK.headerWord(sl.J.LoadSteps) & sl.X.PlayerBound) && jc() && !nv.isShown()
    }

    function Nv() {
      return performance.now() - FL >= zl.g
    }
    let pv = !1;

    function Cb() {
      const CC = hK;
      !pv || LL || sv || (pv = !1, Tv || null === CC || CC.isStopped || CC.releaseLeftGame())
    }

    function Db(CC, DC) {
      null !== DC && DC !== EL && (wv = document.hidden), null === CC ? uv.end() : null === XL && uv.join(Yv), XL = CC, EL = DC, Rv.joined(CC), null === XL && null === EL || (pv = !1), null === XL && null === EL && iP.e.setGame(void 0)
    }

    function lb(CC) {
      Db(CC, EL)
    }

    function ob(CC) {
      const DC = hK;
      return null !== aK && !Tv && null !== DC && !DC.isStopped && (!!aK(DD.l, 0, (0, DD.E)(CC)) && (cL = !0, 0 === CC || LL || Qc(DC, !1, "all"), !0))
    }

    function ab() {
      var CC, DC;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Xo.f)();
      const lC = null !== (CC = null === (DC = SL) || void 0 === DC ? void 0 : DC.overflow) && void 0 !== CC ? CC : null;
      SL = null, null !== lC && (0, ho.reportEventOverflow)(lC, iK)
    }

    function Pb() {
      null !== XL || null !== EL ? gv() : wb()
    }

    function Ab(CC, DC) {
      console.warn(`${FA} the event buffer refused records in ${DC} frames (categories ${CC})`), Tv || (null !== SL ? Kb(SL, CC, DC) : null !== EL && function(CC, DC, lC) {
        var oC;
        const aC = function(CC, DC) {
          return null === CC ? "drop" : CC.activated ? "keep" : 0 !== (DC & sl.w.NetSession) ? "fail" : "drop"
        }((null === (oC = tL) || void 0 === oC ? void 0 : oC.join) === CC ? tL : null, DC);
        "keep" === aC ? qL = {
          mask: DC,
          frames: lC
        } : "fail" === aC && (0, YD.l)(CC, new Error("the join's net session was lost to an event overflow"))
      }(EL, CC, DC))
    }

    function Kb(CC, DC, lC) {
      const oC = CC.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      oC.frames += lC, oC.acks++, oC.mask |= DC;
      const aC = function(CC, DC, lC) {
        if (0 === (CC & sl.w.NetSession)) return "none";
        const oC = null !== DC.rejoinedAt && lC - DC.rejoinedAt < Ia;
        return null === DC.rejoin || oC ? "fail" : "rejoin"
      }(DC, CC, performance.now());
      "none" !== aC && queueMicrotask((() => {
        if (SL !== CC) return;
        const DC = "rejoin" === aC && Nv();
        oC.outcome = DC ? "rejoined" : "failed", Qb(function(CC, DC) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: CC,
            automaticallyReconnect: DC,
            requiresRefresh: !1
          }
        }(null !== CC.rejoin, DC), CC.rejoin, DC), gv(), DC && (eL = performance.now())
      }))
    }

    function Lb() {
      Bv && function(CC, DC) {
        let {
          mesh: lC,
          worldgen: oC,
          modelPool: aC
        } = CC;
        "landingPage" === DC ? (null === lC || void 0 === lC || lC.stopWorkers(), null === oC || void 0 === oC || oC.stopWorker(), null === aC || void 0 === aC || aC.stopWorkers()) : ((0, hD.g)(DC) || "inGame" === DC) && (null === lC || void 0 === lC || lC.restartWorkers(), null === aC || void 0 === aC || aC.startWorkers())
      }({
        mesh: TK,
        worldgen: BK,
        modelPool: OK
      }, hD.e.get("gameState"))
    }

    function vb(CC) {
      sv = CC, Zv && bb(Zv, CC), Cb()
    }

    function bb(CC, DC) {
      CC.style.visibility = DC ? "visible" : "hidden"
    }

    function cb(CC) {
      var DC;
      const lC = CC.roomName,
        oC = null !== (DC = CC.joinOptions.lobbyName) && void 0 !== DC ? DC : null;
      return () => {
        Vv(lC, oC)
      }
    }

    function hb() {
      return lC.e(128).then((() => lC(55440))).then((CC => {
        let {
          invalidateGuestTrafficCode: DC
        } = CC;
        return DC()
      })).catch((CC => {
        console.warn(`${FA} the cached traffic code could not be dropped`, CC)
      }))
    }

    function kb(CC, DC, lC) {
      var aC, PC, AC;
      let KC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Tv) return;
      if ((null === (aC = SL) || void 0 === aC ? void 0 : aC.conn) !== CC) return void(null !== EL && WL.set(CC, {
        code: DC,
        reason: lC
      }));
      Xc("lost");
      const LC = (null === (PC = Xv) || void 0 === PC ? void 0 : PC.conn) !== CC,
        {
          rejoin: vC,
          game: bC,
          joinedAt: cC
        } = SL;
      ab(), Ub();
      const hC = (0, CD.f)(DC, (0, Wa.c)(CC));
      if (console.info(`${FA} the game's connection closed with code ${DC} (${null!==(AC=hC.name)&&void 0!==AC?AC:"unrecognised"})`), DC === oC.b.gameOrPluginKick.code || KC || (0, ho.reportDisconnect)(hC, iK, {
          closeReason: lC,
          sinceJoinedMs: performance.now() - cC,
          game: bC
        }), hC.requiresRefresh) {
        const CC = "outdatedVersion" === hC.name,
          lC = new Error(`the game's connection closed with code ${DC}`),
          oC = () => null === SL && null === EL;
        return void Yc({
          site: ho.JOIN_SITE,
          error: lC,
          outdated: CC
        }, (() => {
          oC() && Qb(hC, null, !1)
        }), {
          stillWanted: oC
        })
      }
      const kC = hC.canReconnect ? vC : null,
        QC = null !== kC && (hC.automaticallyReconnect || LC && wv && "inactivity" === hC.name) && Nv();
      Qb(hC, kC, QC)
    }

    function Qb(CC, DC, lC) {
      var oC;
      let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Uv) return;
      iP.e.unwantedLeave(lC && null !== DC && 0 === OL.size), null === (oC = JL) || void 0 === oC || oC.abort();
      const PC = new AbortController;
      JL = PC;
      const AC = null === DC ? null : () => {
        PC.signal.aborted || (PC.abort(), DC())
      };
      if (lC && null !== AC) {
        FL = performance.now();
        const CC = new kl.d(zl.d, (() => {
          FL = performance.now(), AC()
        }));
        PC.signal.addEventListener("abort", (() => {
          CC.stop()
        }))
      }
      const KC = {
        code: CC.code,
        name: CC.name,
        reason: CC.reason,
        reasonKey: aC.reasonKey,
        reconnect: AC,
        reconnecting: lC,
        requiresRefresh: CC.requiresRefresh,
        canPlayAgain: aC.canPlayAgain
      };
      if (OL.size > 0)
        for (const vC of [...OL]) try {
          vC(KC)
        } catch (LC) {
          console.error(`${FA} an unwanted-leave listener threw`, LC)
        } else sD((0, uD.e)(CC, null !== AC, lC), PC.signal).then((DC => {
          DC && (null !== AC ? AC() : CC.requiresRefresh && (0, cD.h)())
        }))
    }
    const rb = {
      attachSocket: CC => nb(CC),
      onConnection: CC => (mL.add(CC), () => {
        mL.delete(CC)
      }),
      sendRaw: (CC, DC) => {
        const lC = jK;
        return null !== lC && lC.conn === CC && sc(lC, DC)
      },
      leaveRoom: ob,
      closeSocket: CC => {
        var DC;
        (null === (DC = jK) || void 0 === DC ? void 0 : DC.conn) === CC && wb()
      },
      flushNet: ub
    };

    function yb(CC) {
      var DC;
      let {
        aux: lC,
        payload: oC
      } = CC;
      null === (DC = hK) || void 0 === DC || DC.queueOptions(lC, oC)
    }

    function ib(CC, DC) {
      yb(function(CC, DC) {
        return MP = CC ? {
          preventMovement: DC
        } : null, CC ? IP(DC) : {
          aux: Bl.$b.AdEnd,
          payload: dP
        }
      }(CC, DC))
    }

    function Xb(CC) {
      var DC;
      rL = CC, null === (DC = hK) || void 0 === DC || DC.setUiPrefs(CC)
    }

    function Rb(CC, DC) {
      yK.setMaster(CC, DC)
    }

    function Eb(CC) {
      var DC;
      yL = CC, null === (DC = hK) || void 0 === DC || DC.setEnvPrefs(CC)
    }

    function xb(CC) {
      var DC;
      iL = CC, null === (DC = hK) || void 0 === DC || DC.setLookPrefs(CC)
    }

    function nb(CC) {
      var DC;
      let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(CC.url).origin,
        oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (CC.readyState === WebSocket.CLOSING || CC.readyState === WebSocket.CLOSED) return console.warn(`${FA} a closing or closed socket can't be attached`), null;
      const aC = hK;
      if (!aC || aC.isStopped) return console.warn(`${FA} no core is running to attach a socket to`), CC.close(), null;
      if (null === (0, WC.h)()) return console.warn(`${FA} the game has not started to attach a socket to`), CC.close(), null;
      if (CL > Bl.v) return console.warn(`${FA} this core has attached all the sockets it can; reload to play on`), CC.close(), null;
      if (cL && !LL && (Qc(aC, !1, "all"), aC.isStopped || Tv)) return CC.close(), null;
      wb();
      const PC = CL++;
      if (!qb(aC, "open", PC, oC ? Bl.Xb.Resume : 0)) return CC.close(), null;
      oC || mD.d.reset(), tL = null === EL ? null : {
        join: EL,
        conn: PC,
        activated: !1
      }, CC.binaryType = "arraybuffer";
      const AC = new Po.e((() => {
          ! function(CC, DC) {
            if (jK !== DC || CC.isStopped || null === Bb(DC, gA)) return;
            DC.detach(), jK = null, Sb(CC, DC, gA, "", !0), DC.ws.close()
          }(aC, KC)
        })),
        KC = {
          ws: CC,
          conn: PC,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: oC,
          token: null,
          detach: () => {
            AC.dispose(), CC.removeEventListener("message", LC), CC.removeEventListener("open", vC), CC.removeEventListener("close", bC)
          }
        },
        LC = CC => {
          if (CC.data instanceof ArrayBuffer) {
            var DC;
            const lC = new Uint8Array(CC.data);
            AC.heard(), KC.token = null !== (DC = (0, Ao.e)(lC)) && void 0 !== DC ? DC : KC.token,
              function(CC, DC, lC) {
                Hc(CC, (() => {
                  CC.rings.net.writeFrame(DC, lC) || CC.crash(Wl.p, `a socket frame of ${lC.byteLength} bytes did not fit the net-in ring`)
                }));
                const oC = CC.rings.net.cursor >= GA;
                !Gc() && (oC || CC.netWrittenSinceFrame >= fA) && Qc(CC, !1, document.hidden ? "all" : "budget");
                zc(CC)
              }(aC, PC, lC)
          }
        },
        vC = () => {
          oC || (0, QC.F)("wasm_socket_open", performance.now());
          for (const DC of KC.pending.splice(0)) CC.send(DC);
          KC.pendingBytes = 0
        },
        bC = CC => {
          if (jK === KC && aC.rings.net.cursor > 0 && Qc(aC, !1, "all"), jK === KC) {
            if (KC.detach(), jK = null, Sb(aC, KC, CC.code, CC.reason) || jb(aC, KC)) return;
            qb(aC, "close", PC), sb(PC, KC.left), kb(PC, CC.code, CC.reason)
          }
        };
      return CC.addEventListener("message", LC), CC.addEventListener("open", vC), CC.addEventListener("close", bC), jK = KC, null === (DC = (0, WC.h)()) || void 0 === DC || DC.socketAttached(PC), (0, hC.r)({
        websocketUrl: lC
      }), PC
    }

    function wb() {
      const CC = jK;
      if (!CC) return;
      const DC = hK,
        lC = CC.resume;
      lC && (ub(), jK !== CC) || (jK = null, CC.detach(), CC.ws.close(), null !== DC && (jb(DC, CC) || lC && Sb(DC, CC, zA)) || (null !== DC && qb(DC, "close", CC.conn), sb(CC.conn, CC.left)))
    }

    function ub() {
      const CC = hK;
      null !== CC && !CC.isStopped && !Tv && !LL && CC.rings.net.cursor > 0 && Qc(CC, !1, "all")
    }

    function jb(CC, DC) {
      var lC;
      if (!DC.resume) return !1;
      const oC = BL;
      return null !== oC && null !== DC.token && "" !== DC.token && (oC.pendingHold = {
        conn: DC.conn,
        token: `${oC.roomId}:${DC.token}`
      }), qb(CC, "close", DC.conn), null === (lC = (0, WC.h)()) || void 0 === lC || lC.socketDetached(DC.conn), !0
    }

    function Sb(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const PC = Bb(DC, lC);
      if (null === PC) return !1;
      const {
        eK: AC,
        token: KC,
        game: LC,
        joinedAt: vC
      } = PC;
      if (!qb(CC, "close", DC.conn, Bl.A.Held)) return !0;
      console.warn(`${FA} the game's connection ${aC?"went silent":`dropped with code ${lC}`}, holding it`);
      const bC = {
        closeReason: oC,
        sinceJoinedMs: performance.now() - vC,
        game: LC
      };
      return (0, ho.reportDisconnect)((0, CD.f)(lC), iK, bC, aC ? "silent" : void 0), AC.heldConn = DC.conn, AC.dropCode = lC, AC.pendingHold = {
        conn: DC.conn,
        token: `${AC.roomId}:${KC}`
      }, LL || Qc(CC, !1, "all"), !0
    }

    function Bb(CC, DC) {
      const lC = BL,
        aC = SL,
        PC = CC.token;
      return null === lC || null === aC || Tv || CC.left || aC.conn !== CC.conn || null === PC || "" === PC ? null : (0, oC.d)(DC) && lC.resume.canHoldSeat() ? {
        eK: lC,
        token: PC,
        game: aC.game,
        joinedAt: aC.joinedAt
      } : null
    }

    function sb(CC, DC) {
      var lC;
      null === (lC = (0, WC.h)()) || void 0 === lC || lC.closeGame(CC), (0, TP.d)().close(CC), DC || (0, hC.r)({
        websocketUrl: null
      })
    }

    function Zb() {
      const CC = IL;
      if (null === CC) return;
      const DC = (0, WC.h)();
      Tv || null === DC || DC.vJ(CC) ? IL = null : performance.now() - hL.pause >= CK && (hL.pause = performance.now(), console.warn(`${FA} the cmd ring had no room for SetPaused(${CC}): written before the next frame`))
    }

    function Ub() {
      const CC = BL;
      BL = null, null === CC || void 0 === CC || CC.resume.dispose()
    }

    function Tb(CC, DC) {
      var lC, oC;
      const {
        heldConn: aC
      } = CC, PC = CC.resume.resumingConn;
      CC.heldConn = 0, CC.pendingHold = null, BL === CC && (BL = null), "left" === DC ? CC.resume.leave() : CC.resume.dispose(), 0 === ML || (null === (lC = jK) || void 0 === lC ? void 0 : lC.conn) !== ML || "left" === DC && (null === (oC = XL) || void 0 === oC ? void 0 : oC.conn) === ML || eb(ML), "gaveUp" === DC && 0 !== PC && eb(PC), 0 !== aC && "refused" !== DC && (console.info(`${FA} the game held through its drop ${"left"===DC?"was left":"is given up"}`), null === hK || hK.isStopped || qb(hK, "close", aC), sb(aC, !1))
    }

    function db(CC, DC) {
      const lC = DC.indexOf(":");
      return {
        roomId: lC < 0 ? CC.roomId : DC.slice(0, lC),
        roomToken: DC.slice(lC + 1)
      }
    }

    function Mb(CC) {
      (0, ml.logClientMeasurement)("join_preload", CC, {
        client: "wasm"
      })
    }

    function Ib(CC) {
      var DC;
      sL = CC;
      const lC = CC.replayOffer && dL !== CC.conn;
      TL = lC ? CC.conn : 0, ZL = lC || UL.has(CC.conn) ? 0 : CC.conn, MC.admitted(), CC.conn === ML && (ML = 0);
      const oC = BL;
      null !== oC && (null === (DC = SL) || void 0 === DC ? void 0 : DC.conn) === CC.conn && oC.resume.onInitialInfo(CC)
    }

    function eb(CC) {
      var DC;
      const lC = jK;
      (null === lC || void 0 === lC ? void 0 : lC.conn) === CC && (lC.left = !0, null === (DC = (0, WC.h)()) || void 0 === DC || DC.socketLeft(), (0, hC.r)({
        websocketUrl: null
      }), ob(CC) ? setTimeout((() => {
        jK === lC && wb()
      }), DD.i) : wb())
    }

    function qb(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aC = !1;
      return Hc(CC, (() => {
        const {
          net: PC
        } = CC.rings;
        aC = "open" === DC ? PC.writeOpen(lC, oC) : PC.writeClose(lC, oC), aC || CC.crash(Wl.p, `a socket ${DC} did not fit the net-in ring`)
      })), aC
    }

    function tb(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const aC = "noContext" === DC ? "noContext" : "blockedAfterLoss" === DC ? "graphicsLost" : CC;
      (0, ho.showUnsupported)(aC, "unsupported", lC, {
        ...oC,
        decline: DC
      })
    }
    const Fb = 1500;

    function Jb(CC) {
      return (0, Vl.u)(CC) && Ob(CC)
    }

    function Ob(CC) {
      return 1 === CC.missing.length && CC.missing[0] === Vl.e
    }
    const Vb = "wasmNoContextWaited";

    function Hb(CC, DC) {
      const lC = Ob(CC),
        oC = lC ? (0, Vl.bb)() : "",
        aC = DC || (0, Vl.X)(oC) ? "blockedAfterLoss" : lC ? "noContext" : "unsupported",
        PC = `No WebGPU or WebGL2, and WebGL1 lacks ${CC.missing.join(", ")}`;
      return {
        decline: aC,
        detail: "" === oC ? PC : `${PC}; ${oC}`,
        details: {
          missing: CC.missing.join(",")
        },
        retries: "unsupported" !== aC && Bv
      }
    }

    function Wb(CC) {
      console.warn(`${FA} ${CC}: reloading once more onto the wasm client`), (0, SP.o)(), (0, ho.flushCrashReports)(cD.c).then(cD.h, cD.h)
    }

    function mb() {
      return Bv && "address" !== VD.y.reason
    }

    function fb(CC, DC, lC, oC) {
      return zL(CC, DC, lC, oC)
    }

    function Gb() {
      null === pL || null === hK || hK.isStopped || Tv || null !== HK || null === aK || (HK = pL(aK, Yb, Nb().follow))
    }

    function gb() {
      var CC, DC, lC;
      return null !== (CC = null === (DC = QK) || void 0 === DC || null === (lC = DC.textures) || void 0 === lC ? void 0 : lC.files()) && void 0 !== CC ? CC : null
    }

    function zb(CC) {
      Nb().follow((DC => {
        null !== DC && Promise.all([Promise.all([lC.e(236), lC.e(55)]).then((() => lC(55471))), (0, SP.L)()]).then((CC => {
          let [{
            followPagePackFiles: lC
          }, oC] = CC;
          const aC = null === oC || (0, Vl.u)(oC) ? "webgl" : oC.backend;
          lC(DC, yP.d, aC, (CC => {
            yP.d.setPageFiles(CC)
          }), Yb)
        }), (DC => {
          console.warn(`${FA} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, DC), CC()
        }))
      }))
    }

    function Yb(CC, DC) {
      console.warn(`${FA} ${CC}`, DC)
    }

    function Nb() {
      return kK ??= new OP({
        load: CC => Promise.all([lC.e(236), lC.e(68)]).then((() => lC(55477))).then((DC => {
          let {
            startPageTexturePackFeed: lC
          } = DC;
          return lC(Yb, CC)
        })),
        store: cl.h,
        Pc: CC => {
          xK.then((() => {
            (0, ho.reportTexturePackFeedLoadFailure)(CC, iK)
          }))
        }
      }), kK
    }
    const pb = CC => Nb().follow(CC);

    function Cc() {
      return Nb().loaded()
    }
    const Dc = function(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          aC = 0;
        return async function(PC, AC) {
          let KC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const LC = ++aC,
            vC = oC() + DC,
            bC = await
          function(CC, DC) {
            let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((oC => {
              const aC = setTimeout((() => {
                oC(null), CC.then((CC => {
                  null !== CC && (CC.joinedWithout(), lC(CC))
                }))
              }), DC);
              CC.then((CC => {
                clearTimeout(aC), oC(CC)
              }))
            }))
          }(CC(PC), DC, (CC => {
            LC === aC && KC() && AC(CC, oC() + DC).catch((CC => {
              lC("the texture pack step after the join failed", CC)
            }))
          }));
          return null === bC ? null : AC(bC, vC)
        }
      }((CC => (0, TD.l)(CC) ? Nb().request() : Nb().forJoin()), JP.b, Yb),
      lc = function(CC, DC) {
        let lC = !1;
        return {
          setGamePackConfirm: CC => {
            lC = null !== CC, DC(CC)
          },
          packStep: (DC, oC, aC) => CC(DC, oC, (() => lC && aC()))
        }
      }(Dc, (CC => {
        Nb().setGamePackConfirm(CC)
      }));

    function oc(CC) {
      lc.setGamePackConfirm(CC)
    }

    function ac() {
      if (Tv || null !== av || null === Cv || null === ov) return;
      const {
        backend: CC,
        canvas: DC,
        fallbackReason: lC,
        adapterVendor: oC
      } = ov, aC = Cv;
      Cv = null;
      try {
        av = aC({
          backend: CC,
          canvas: DC,
          fallbackReason: lC,
          adapterVendor: oC,
          joinedGame: () => Tv ? null : XL,
          canSend: () => !Tv && null !== XL && XL.conn === ZL,
          inGame: Ac,
          shaderPackReach: () => {
            var CC, DC;
            return null !== (CC = null === (DC = gK) || void 0 === DC ? void 0 : DC.reachInJoinedGame()) && void 0 !== CC ? CC : null
          },
          Jr: () => WK,
          msaa: () => lv > 1,
          writeCmd: (CC, DC, lC) => null !== aK && aK(CC, DC, lC),
          takeFailedMeshJobs: () => {
            var CC, DC;
            return null !== (CC = null === (DC = TK) || void 0 === DC ? void 0 : DC.takeFailedMeshJobs()) && void 0 !== CC ? CC : 0
          },
          readLoadCounts: CC => {
            var DC, lC;
            return null !== (DC = null === (lC = hK) || void 0 === lC ? void 0 : lC.readLoadCounts(CC)) && void 0 !== DC && DC
          },
          mainStalled: (CC, DC, lC, oC) => {
            (0, ho.reportMainStall)(CC, DC, lC, oC, iK)
          },
          aJ: CC => {
            var DC, lC, oC;
            return null !== (DC = null === (lC = gL) || void 0 === lC || null === (oC = lC.aJ) || void 0 === oC ? void 0 : oC.call(lC, CC)) && void 0 !== DC ? DC : -1
          }
        })
      } catch (PC) {
        console.error(`${FA} the frame telemetry didn't start`, PC)
      }
    }

    function Pc(CC, DC) {
      try {
        var lC, oC, aC;
        const PC = fL && null !== (lC = null === (oC = hK) || void 0 === oC || null === (aC = oC.lastHeader) || void 0 === aC ? void 0 : aC.renderPending) && void 0 !== lC ? lC : 0;
        (0, Qa.e)(DC, CC, Ac() && !(null !== MP), PC)
      } catch (PC) {
        (0, Qa.v)(), console.error(`${FA} the quality steps stopped`, PC)
      }
    }

    function Ac() {
      return null !== XL && Xv === XL && !Tv
    }

    function Kc(CC) {
      const DC = av;
      av = null;
      try {
        null === DC || void 0 === DC || DC.stop()
      } catch {}
      console.error(`${FA} the frame telemetry threw: it stops`, CC)
    }

    function Lc(CC) {
      var DC, lC, oC, aC;
      if ((0, TP.d)().fire(CC), "message" === CC.type) {
        if (vL++, CC.IA === Bl.Mc.ERROR && null !== EL) {
          var PC;
          const {
            text: DC,
            dropsCache: lC
          } = (0, CD.m)((new TextDecoder).decode(CC.payload));
          VL ||= lC, (null === (PC = tL) || void 0 === PC ? void 0 : PC.conn) === CC.conn && (HL = DC)
        } else if (CC.IA === sl.kc.ResumeComplete) {
          var AC;
          dL = CC.conn, CC.conn === TL && (TL = 0, ZL = UL.has(CC.conn) ? 0 : CC.conn), null === (AC = BL) || void 0 === AC || AC.resume.onResumeComplete(CC.conn)
        }
        return
      }
      CC.phase === Bl.C.Left ? bL = CC.conn : CC.phase === Bl.C.Activated && (null === (DC = tL) || void 0 === DC ? void 0 : DC.conn) === CC.conn ? tL.activated = !0 : CC.phase === Bl.C.Resumed ? function(CC) {
        var DC, lC;
        ML = CC;
        const oC = BL;
        if (null === oC || 0 === oC.heldConn || (null === (DC = jK) || void 0 === DC ? void 0 : DC.conn) !== CC || !jK.resume || null === SL) return;
        console.info(`${FA} the game resumed on conn ${CC}, waiting for its InitialInfo`);
        const aC = oC.heldConn;
        oC.heldConn = 0, jK.resume = !1, SL.conn = CC, (null === (lC = uL) || void 0 === lC ? void 0 : lC.conn) === aC && (uL = {
          conn: CC,
          info: uL.info
        }), mD.d.apply({
          shopInfo: null,
          _shopVersion: dD.e
        })
      }(CC.conn) : CC.phase === Bl.C.Held ? function(CC) {
        var DC;
        const lC = BL,
          oC = null !== (DC = null === lC || void 0 === lC ? void 0 : lC.pendingHold) && void 0 !== DC ? DC : null;
        if (null !== lC && null !== oC && oC.conn === CC) return lC.pendingHold = null, lC.heldConn = CC, ML = 0, console.warn(`${FA} the core holds the game, reconnecting`), void lC.resume.onDropped(oC.token);
        if (CC === ML) {
          ML = 0;
          const DC = hK;
          null === DC || DC.isStopped || (console.info(`${FA} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), qb(DC, "close", CC))
        }
      }(CC.conn) : CC.phase === Bl.C.Closed && (null === (lC = BL) || void 0 === lC || null === (oC = lC.pendingHold) || void 0 === oC ? void 0 : oC.conn) === CC.conn && (BL.heldConn === CC.conn ? function(CC) {
        const DC = CC.heldConn,
          lC = CC.dropCode;
        Tb(CC, "refused"), console.info(`${FA} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          sb(DC, !1), kb(DC, lC, "", !0)
        }))
      }(BL) : BL.pendingHold = null), CC.phase !== Bl.C.Held && CC.phase !== Bl.C.Left && CC.phase !== Bl.C.Closed || (UL.add(CC.conn), CC.conn === ZL && (ZL = 0));
      const KC = Object.keys(Bl.C).find((DC => Bl.C[DC] === CC.phase)),
        LC = 0 === CC.code ? "" : ` (code ${CC.code})`;
      console.info(`${FA} conn ${CC.conn}: ${null!==KC&&void 0!==KC?KC:CC.phase}${LC}, ${vL} raw messages so far`), (null === (aC = XL) || void 0 === aC ? void 0 : aC.conn) !== CC.conn || CC.phase !== Bl.C.Left && CC.phase !== Bl.C.Closed || lb(null), wL !== CC.conn || CC.phase !== Bl.C.Left && CC.phase !== Bl.C.Closed || (wL = null, null === XL && null === EL && iP.e.setGame(void 0));
      for (const bC of [...mL]) try {
        bC(CC.conn, CC.phase, CC.code)
      } catch (vC) {
        (0, Zl.k)(vC, `${FA} a connection listener threw`)
      }
    }
    const vc = 9e4,
      bc = 1e3;

    function cc() {
      (0, SP.o)(), Sv.forget(), null === XL && null === EL || (0, So.e)(), queueMicrotask((() => {
        try {
          Uc()
        } catch (CC) {
          console.warn(`${FA} stopping before the reload threw`, CC)
        }(0, ho.flushCrashReports)(cD.c).then(cD.h, cD.h)
      }))
    }

    function hc() {
      const CC = hK;
      null === CC || CC.isStopped || null === jK || LL || !CC.hasPendingCommands() || Qc(CC, !1, "budget")
    }

    function kc(CC) {
      var DC;
      const lC = XL;
      CC.persisted || null === lC || (null === (DC = jK) || void 0 === DC ? void 0 : DC.conn) !== lC.conn || jK.left || lC.leave()
    }

    function Qc(CC, DC, oC) {
      let aC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const PC = LL;
      LL = !0;
      try {
        const PC = CC.rings.net.cursor >= GA;
        PC && "all" !== oC && !document.hidden && Mc("backlog", `a shown tab's net-in is ${CC.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(CC, DC, oC, aC) {
          var PC, AC, KC, LC;
          if (Tv) return !1;
          if (Hc(CC, yc), Tv || CC.isStopped) return !1;
          Sc() && NK("modelsIn");
          Zb(), DL = performance.now(), bL = null, cL = !1, (0, HC.G)(), null === (PC = tK) || void 0 === PC || PC.beforeFrame(), sa(DL, CC), (0, HC.B)(DL, ic), KL = !0;
          const vC = DC && jc();
          let bC;
          try {
            bC = CC.frame(DL, vC, oC)
          } finally {
            KL = !1
          }
          if (!bC) return !1;
          Dv.observe(null !== (AC = null === (KC = CC.lastHeader) || void 0 === KC ? void 0 : KC.chunksCancelled) && void 0 !== AC ? AC : 0);
          const cC = CC.lastFrameKind,
            hC = (0, Ll.b)(cC);
          (function(CC) {
            null !== zP && zP.afterFrame(performance.now(), CC)
          })(hC), null === (LC = Av) || void 0 === LC || LC.frame(CC, DL, cC), DC && (xv = hC);
          hC && ((0, ol.e)(DL), yv.frame(DL), uv.end());
          if (null !== av) try {
            av.frameRan(CC, DL, performance.now(), cC)
          } catch (rC) {
            Kc(rC)
          }
          "drawn" === cC && uc() && function() {
            for (const CC of [...uP]) CC()
          }();
          CC.forEachNetOut(Bc);
          const kC = jK;
          null !== bL && (null === kC || void 0 === kC ? void 0 : kC.conn) === bL && sc(kC, DD.m);
          wc(CC), Rv.watching && function(CC) {
            const DC = Rv.frame(Xv, CC.headerWord(sl.J.LoadSteps));
            if (null === DC) return;
            setTimeout((() => {
              XL === DC && Xv !== DC && (0, QC.y)()
            }), 0)
          }(CC);
          (function(CC) {
            const DC = 0 !== (CC.headerWord(sl.J.LoadSteps) & sl.X.JoinPreload);
            DC !== nL && (nL = DC, (0, ho.setCrashAdPreload)(DC), (0, Xo.K)())
          })(CC), DC && (! function(CC) {
            var DC, oC, aC;
            if (null === XL || !jc()) return;
            const PC = CC.headerWord(sl.J.LoadSteps);
            null === rv || Xv === XL && !rv.frame(DL, 0 !== (PC & sl._.TerrainDrawn)) || (rv = null);
            if (0 === (PC & sl.X.PlayerBound)) return;
            const AC = CC.lastHeader,
              KC = !fL || 0 === (null === AC || void 0 === AC ? void 0 : AC.renderPending);
            !bv && KC && (bv = !0, performance.mark(mA));
            if (Xv === XL) return;
            const LC = null !== (DC = null === AC || void 0 === AC ? void 0 : AC.firstView) && void 0 !== DC ? DC : Bl.X.NotYet;
            if (fL && LC === Bl.X.NotYet) return;
            if (vv && (!0 !== (null === (oC = (0, WC.h)()) || void 0 === oC ? void 0 : oC.isSessionLive) || !KC)) return;
            var vC;
            Xv = XL, uv.shown(), fL && null !== SL && function(CC, DC) {
              let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cl.i;
              const oC = Array.from(DC).filter(Ja).slice(0, Fa);
              if ("" === CC || 0 === oC.length) return;
              const aC = Va(lC).filter((DC => DC.game !== CC));
              lC.setItem(qa, [{
                game: CC,
                codes: oC
              }, ...aC].slice(0, ta))
            }(SL.game, null !== (vC = CC.firstViewTerrainCodes()) && void 0 !== vC ? vC : []);
            const bC = XL;
            if (setTimeout((() => {
                XL === bC && (0, QC.w)()
              }), 0), null === (aC = gK) || void 0 === aC || aC.playable(), function() {
                clearTimeout(uK), uK = setTimeout((() => {
                  Ac() && fc((CC => {
                    let {
                      prefetchWorldgenWorker: DC
                    } = CC;
                    DC()
                  }))
                }), oK)
              }(), vv) return;
            vv = !0, yv.shown(), performance.mark(eP.e), (0, Vo.s)("render") && Promise.all([lC.e(92), lC.e(58)]).then((() => lC(5795))).then((CC => {
              let {
                renderDebugPlayable: DC
              } = CC;
              DC()
            }), (CC => {
              console.warn("The render debug topic didn't load", CC)
            }));
            const cC = Math.round(performance.now()),
              hC = CC.readViewQueuedPrograms();
            null !== hC && (0, QC.F)("wasm_view_links", cC, (0, yC.Kb)(hC));
            const kC = null === Qv || null === hv ? 0 : Math.max(0, hv - Qv),
              rC = null === Qv ? 0 : Math.max(0, cC - Qv),
              iC = fL ? CC.readFirstViewWait(kC, rC) : null;
            null !== iC && (0, QC.E)(iC);
            if (fL && LC !== Bl.X.Drawn) {
              const DC = LC === Bl.X.HeldBackstop ? "held_draws" : "long",
                {
                  cause: lC
                } = xc(CC);
              if (console.warn(`${FA} playable at ${cC} ms on the first view's ${DC} backstop, ${lC}: it wasn't drawn whole in time`), (0, QC.F)("wasm_view_backstop", cC, `${DC}:${lC}`), "long" === DC) {
                var XC, RC;
                const DC = null !== (XC = null === (RC = SL) || void 0 === RC ? void 0 : RC.game) && void 0 !== XC ? XC : "";
                rv = new Bo.d((() => {
                  const {
                    cause: lC,
                    census: oC
                  } = xc(CC);
                  (0, ho.reportFirstViewNoTerrain)(DC, lC, oC, iK), (0, OD.w)("noTerrain")
                }))
              }
            } else console.info(`${FA} playable at ${cC} ms${fL?"":" (no renderer)"}`);
            setTimeout(NL, 0), (0, GD.e)().catch((CC => {
              console.error(`${FA} item sprites didn't load, so item particles show the missing texture`, CC)
            })), KP.e.warm()
          }(CC), hC && null !== XL && 0 !== (CC.headerWord(sl.J.LoadSteps) & sl._.MeshLanded) && (Ev = XL), (0, LP.h)(null !== XL && Ev === XL && Xv !== XL), (0, LP.l)(null !== XL));
          (0, Wl.G)(CC, {
            worldgen: BK,
            mesh: TK
          }),
          function(CC) {
            CC.forEachEvent(Ua);
            for (const DC of Za) try {
              (0, wa.b)(DC)
            } catch (rC) {
              if ((0, Zl.g)(rC)) {
                CC.crashOn(Wl.i, rC);
                break
              }
              console.error(`${ja} an input action listener threw`, rC)
            }
            Za.length = 0
          }(CC), aC && (0, Kl.d)();
          return !CC.isStopped
        }(CC, DC, "all" === oC || PC, aC)
      } finally {
        LL = PC, PC || (oL = performance.now(), Cb())
      }
    }

    function rc(CC) {
      console.error(`${FA} a frame-start listener threw`, CC)
    }

    function yc() {
      var CC, DC, lC, oC;
      null === (CC = JK) || void 0 === CC || CC.drain(aK, PK), null === (DC = mK) || void 0 === DC || DC.drain(aK), null === (lC = fK) || void 0 === lC || lC.drain(performance.now()), YL(aK), null === (oC = HK) || void 0 === oC || oC.drain()
    }

    function ic(CC) {
      console.error(`${FA} a before-frame listener threw`, CC)
    }

    function Xc(CC) {
      var DC, lC;
      const oC = hK;
      if (null === oC) return;
      if (oC.isStopped || Tv || (0, SP.e)()) return void yv.shown();
      const aC = yv.end(CC, performance.now());
      if (null === aC) return;
      const {
        cause: PC,
        census: AC,
        loadSteps: KC
      } = xc(oC), LC = {
        cause: PC,
        bound: 0 !== (KC & sl.X.PlayerBound),
        preload: 0 !== (KC & sl.X.JoinPreload),
        startupLoaded: jc(),
        renderPending: null !== (DC = null === (lC = oC.lastHeader) || void 0 === lC ? void 0 : lC.renderPending) && void 0 !== DC ? DC : 0,
        wait: oC.readFirstViewWait(0, 0),
        canvasEmpty: null !== ov && (0, so.g)(ov.element, ov.canvas)
      };
      LC.bound && null === LC.wait && console.warn(`${FA} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ho.reportFirstViewUnshown)(iv, aC, LC, AC, iK), "hidden" !== CC && "pagehide" !== CC || (0, ho.flushCrashReports)(cD.c)
    }

    function Rc() {
      document.hidden ? (wv = !0, Xc("hidden")) : yv.pageShown(performance.now())
    }

    function Ec() {
      Xc(document.hidden ? "hidden" : "pagehide")
    }

    function xc(CC) {
      const DC = (0, WC.h)(),
        lC = (0, WC.q)(),
        oC = null === DC || null === lC ? null : lC.readDrawCensus(DC.api),
        aC = CC.headerWord(sl.J.LoadSteps);
      return {
        cause: (0, Bo.p)(aC, oC),
        census: oC,
        loadSteps: aC
      }
    }
    const nc = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function wc(CC) {
      var DC;
      if (vv) return;
      if (null === hv && jc() && (hv = performance.now()), null === XL || 0 === (CC.headerWord(sl.J.LoadSteps) & sl.X.PlayerBound) ? Qv = null : Qv ??= performance.now(), null === EL && null === XL) return;
      null === hv || kv || (kv = !0, (0, QC.F)("wasm_startup_loaded", hv));
      let lC = 0;
      null !== XL ? lC = -1 : !0 === (null === (DC = tL) || void 0 === DC ? void 0 : DC.activated) && (lC = ~sl._.TerrainDrawn);
      const oC = CC.headerWord(sl.J.LoadSteps) & lC & ~cv;
      if (0 === oC) return;
      cv |= oC;
      const aC = performance.now();
      var PC, AC, KC;
      0 !== (oC & sl._.PlayerChunk) && (yv.playerChunk(aC, document.hidden), iv = null !== (PC = null !== (AC = null === (KC = SL) || void 0 === KC ? void 0 : KC.game) && void 0 !== AC ? AC : xL) && void 0 !== PC ? PC : "", (0, ho.warmCrashCounts)());
      for (const [LC, vC] of Object.entries(nc)) 0 !== (oC & sl._[LC]) && (0, QC.F)(vC, aC)
    }

    function uc() {
      return fL && jc()
    }

    function jc() {
      return GK && Sc()
    }

    function Sc() {
      return null === JK || JK.startupDone
    }

    function Bc(CC, DC) {
      const lC = jK;
      (null === lC || void 0 === lC ? void 0 : lC.conn) === CC ? sc(lC, DC) : QL++
    }

    function sc(CC, DC) {
      const {
        ws: lC
      } = CC;
      return lC.readyState === WebSocket.OPEN ? (lC.send(DC), !0) : lC.readyState === WebSocket.CONNECTING && CC.pendingBytes + DC.byteLength <= pA ? (CC.pending.push(DC.slice()), CC.pendingBytes += DC.byteLength, !0) : (QL++, !1)
    }

    function Zc() {
      return null !== XL && uc()
    }

    function Uc() {
      var CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC;
      Tv = !0, nv.stop(), uv.end(), (0, WP.endLookDebugTake)(), zP = null, Ub(), (0, HC.F)().unlockPointer(), (0, HC.C)(null), null === (CC = FK) || void 0 === CC || CC(), FK = null, null === (DC = (0, WC.q)()) || void 0 === DC || DC.followCursorAim(null), (0, Kl.C)(), (0, WC.d)(), yK.stop(), null === (lC = Kv) || void 0 === lC || lC(), Kv = null, null === (oC = Lv) || void 0 === oC || oC(), Lv = null, null === (aC = av) || void 0 === aC || aC.stop(), av = null, null === (PC = Pv) || void 0 === PC || PC.stop(), Pv = null, (0, Uo.i)(null), null === (AC = SK) || void 0 === AC || AC(), SK = null, null === (KC = BK) || void 0 === KC || KC.stop(), BK = null, null === (LC = TK) || void 0 === LC || LC.stop(), TK = null, null !== (vC = QK) && void 0 !== vC && null !== (bC = vC.textures) && void 0 !== bC && bC.assets && (0, QP.n)(null), null === (cC = QK) || void 0 === cC || cC.stop(), QK = null, rK = null;
      const XC = dK;
      dK = null, XC && (XC.stop(), Vc(XC)), null === (hC = mK) || void 0 === hC || hC.dispose(), mK = null, null === (kC = fK) || void 0 === kC || kC.dispose(), fK = null, JK = null, null === (QC = VK) || void 0 === QC || QC(), VK = null, null === (rC = qK) || void 0 === rC || rC(), qK = null, null !== AL && (clearTimeout(AL), AL = null), null === (yC = tK) || void 0 === yC || yC.stop(), tK = null, gv(), iP.e.release(), wb();
      const RC = HK;
      HK = null;
      try {
        null === RC || void 0 === RC || RC.dispose()
      } catch (EC) {
        console.warn(`${FA} the sky's images didn't release`, EC)
      }(0, vP.g)(null), null === (iC = bK) || void 0 === iC || iC.pagePreviews().endSession(null === (0, ID.r)())
    }

    function Tc(CC, DC) {
      var lC, oC;
      const aC = null !== (lC = null === (oC = dK) || void 0 === oC ? void 0 : oC.details()) && void 0 !== lC ? lC : {},
        PC = CC.site === OA || CC.site === VA || CC.site === ho.RENDER_RELOAD_SITE || CC.site === HA ? CC.error instanceof WebAssembly.RuntimeError || CC.error instanceof tl.e : !(0, Vl.v)(CC.error) && (0, Wl.C)(CC);
      PC && CC.error instanceof Error && (0, ID.X)(CC.error);
      const AC = PC || CC.site === Wl.q ? (0, ho.readTrap)(CC.error) : null,
        KC = null !== AC && (0, Tl.e)(AC.kind, AC.refusedBytes) ? AC.refusedBytes : 0,
        LC = (0, Lo.p)(),
        vC = null === MK ? (0, aP.t)(function() {
          try {
            return (0, ID.v)().buffer.byteLength
          } catch {
            return 0
          }
        }(), KC, LC) : MK.ceilingMayRefuse(KC, LC),
        bC = KC > 0 && !vC && mb() && !(0, SP.e)() ? (0, Lo.t)() : void 0;
      var cC;
      if (Uc(), (0, SP.e)()) return Sv.releaseNow(), console.warn(`${FA} the session stopped at ${CC.site} as the page reloads`, CC.error), void((0, Vl.v)(CC.error) || (null === (cC = CC.header) || void 0 === cC ? void 0 : cC.lastError) === Bl.J.CoreBusy || (0, ho.reportStoppedCore)(CC, DC, AC, {
        memoryDetails: aC,
        memoryStep: bC
      }));
      (0, ho.showCrash)(CC, DC, AC, {
        memoryDetails: aC,
        memoryStep: bC
      })
    }

    function dc(CC) {
      var DC, lC;
      let {
        text: oC,
        reload: aC,
        stillBlocked: PC
      } = CC;
      if (Uv) return;
      Uv = !0, (0, Xo.V)(), null === (DC = JL) || void 0 === DC || DC.abort(), JL = null, iP.e.release();
      const AC = Bv ? null !== (lC = oC.cancel) && void 0 !== lC ? lC : "general:back" : null;
      !async function(CC, DC, lC) {
        let oC = CC;
        for (; await sD(oC) && DC;) {
          if (null === lC || hl(!1) || hl(!0)) return void(0, cD.h)();
          oC = lC
        }
        Bv && (0, cD.f)("/")
      }({
        ...oC,
        cancel: AC
      }, aC, null === PC ? null : {
        ...PC,
        cancel: AC
      })
    }

    function Mc(CC, DC) {
      const lC = performance.now();
      return !(lC - hL[CC] < CK) && (hL[CC] = lC, console.warn(`${FA} ${DC}`), !0)
    }

    function Ic(CC) {
      const {
        input: DC,
        net: lC,
        worker: oC
      } = CC.rings, aC = CC.optionsDropped, PC = DC.dropped + aC + lC.dropped + oC.dropped + QL;
      PC !== kL && Mc("dropped", `${PC} records dropped so far (input ${DC.dropped}, options ${aC}, net ${lC.dropped}, worker ${oC.dropped}, net-out ${QL})`) && (kL = PC)
    }

    function ec() {
      var CC, DC;
      const lC = (0, io.e)();
      if (null === lC) return null;
      const oC = (0, jo.n)(lC);
      return {
        ...oC,
        horizontal: Math.min(oC.horizontal, null !== (CC = null === (DC = dK) || void 0 === DC ? void 0 : DC.shedDistanceInUse()) && void 0 !== CC ? CC : 1 / 0)
      }
    }
    const qc = new WeakSet;

    function tc(CC) {
      var DC, lC;
      return {
        samples: fL ? lv : null,
        sunShadows: CC,
        renderDistance: null !== (DC = null === (lC = ec()) || void 0 === lC ? void 0 : lC.horizontal) && void 0 !== DC ? DC : null
      }
    }

    function Fc(CC) {
      xL = CC, (0, Xo.K)()
    }

    function Jc() {
      var CC, DC, lC;
      const oC = ec();
      return {
        ...null === (CC = dK) || void 0 === CC ? void 0 : CC.pageKillSnapshot(),
        renderDistance: null !== (DC = null === oC || void 0 === oC ? void 0 : oC.horizontal) && void 0 !== DC ? DC : null,
        renderDistanceVertical: null !== (lC = null === oC || void 0 === oC ? void 0 : oC.vertical) && void 0 !== lC ? lC : null,
        chunkCap: IK,
        budgetBasis: eK,
        renderBackend: (0, SP.E)(),
        adPreload: nL,
        ...(0, Ro.d)(xL)
      }
    }

    function Oc() {
      var CC, DC, lC, oC;
      if (null === dK) return {};
      const aC = null !== (CC = null === (DC = ov) || void 0 === DC ? void 0 : DC.canvas) && void 0 !== CC ? CC : null;
      return {
        ...dK.pageKillSnapshot(),
        renderBackend: (0, SP.E)(),
        canvasW: null !== (lC = null === aC || void 0 === aC ? void 0 : aC.width) && void 0 !== lC ? lC : null,
        canvasH: null !== (oC = null === aC || void 0 === aC ? void 0 : aC.height) && void 0 !== oC ? oC : null,
        canvasMP: null === aC ? null : Math.round(aC.width * aC.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === aC ? null : lv
      }
    }

    function Vc(CC) {
      var DC;
      console.info(`${FA} wasm memory at the session's end`, CC.details());
      const {
        wasmMainMiB: lC,
        wasmWorkersMiB: oC,
        peakStoredChunks: aC
      } = CC.pageKillSnapshot(), PC = navigator.deviceMemory;
      (0, ml.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: lC,
        wasmWorkersMiB: oC,
        peakStoredChunks: aC
      }, {
        client: "wasm",
        renderBackend: null !== (DC = (0, SP.E)()) && void 0 !== DC ? DC : "none",
        os: (0, Eo.getOperatingSystem)(),
        deviceMemory: String(null !== PC && void 0 !== PC ? PC : "unreported")
      })
    }

    function Hc(CC, DC) {
      if (!CC.isStopped) try {
        DC()
      } catch (lC) {
        CC.crash(Wl.r, lC)
      }
    }

    function Wc() {
      return sK ??= lC.e(85).then((() => lC(55479))).catch((CC => {
        throw sK = null, CC
      })), sK
    }
    async function mc() {
      const {
        createWorldgenWorker: CC,
        worldgenWorkerReady: DC
      } = await Wc();
      return await DC(), CC
    }

    function fc(CC) {
      var DC;
      null === (DC = sK) || void 0 === DC || DC.then(CC, (() => {}))
    }

    function Gc() {
      return performance.now() - Math.max(oL, aL) >= DK
    }

    function gc(CC) {
      const DC = document.hidden || PL ? "all" : "budget";
      PL = !0;
      const lC = Qc(CC, !1, DC);
      var oC;
      lC && (Ic(CC), null === (oC = dK) || void 0 === oC || oC.afterFrame());
      return lC
    }

    function zc(CC) {
      CC.isStopped || 0 === CC.rings.net.cursor || Gc() && !gc(CC) || CC.rings.net.cursor > 0 && performance.now() - aL >= DK / 2 && function(CC) {
        AL ??= setTimeout((() => {
          AL = null, zc(CC)
        }), DK)
      }(CC)
    }

    function Yc(CC, DC) {
      return async function(CC, DC, lC) {
        let {
          stop: oC,
          stillWanted: aC,
          beforeReload: PC
        } = lC;
        const AC = await (0, ea.i)(CC, {
          stillWanted: aC,
          beforeReload: async () => {
            oC(), await Promise.all([(0, ho.flushCrashReports)(cD.c), null === PC || void 0 === PC ? void 0 : PC()])
          },
          reload: cD.h
        });
        return AC || DC(), AC
      }(CC, DC, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Uc
      })
    }
    let Nc = !1;

    function pc() {
      return Nc = !0, async function(CC, DC, oC) {
        const {
          gamePackSource: aC
        } = await lC.e(127).then((() => lC(43390)));
        await lc.packStep(CC, ((lC, PC) => lC.packForGame(CC, aC(DC), PC, oC)), oC)
      }(...arguments)
    }

    function Ch(CC) {
      ! function(CC, DC) {
        CC((CC => {
          null === CC || void 0 === CC || CC.subscribe((CC => {
            let {
              pack: lC,
              gameSource: oC
            } = CC;
            DC(null === oC || null === lC ? null : {
              pack: lC,
              source: "" === oC ? null : oC
            })
          }))
        }))
      }(pb, CC)
    }
    let Dh = !1,
      lh = null,
      oh = !1,
      ah = !1;

    function Ph() {
      var CC;
      Dh || (Dh = !0, SD = (CC, DC) => (0, iD.A)(XD.e.get().getCurrentLanguageCode(), CC, DC), Fv("play", vD), (0, hC.n)(new ih), KC.gameBridge.attach(pC), ch().catch((() => {})), (0, WC.s)((CC => {
        xD(CC.setTextHost)
      })), CC = Lh, OL.add(CC), function(CC) {
        for (const DC of zK) CC(DC);
        YK.add(CC)
      }((CC => {
        Kh(Ah[CC])
      })))
    }
    const Ah = {
      booted: PC.k.INITIALISE_NOA,
      texturesIn: PC.k.REGISTRATION,
      modelsIn: PC.k.SETUP_LIFEFORMS
    };

    function Kh(CC) {
      LC.h.zb("matchmakeAndPlayStepCompleted", {
        step: CC,
        totalSubSteps: 1
      })
    }

    function Lh(CC) {
      if (!oh) return;
      const {
        gameNameWithVariation: DC,
        lobbyName: lC
      } = (0, hC.e)();
      if (CC.code === oC.b.serverUpdating.code) return (new ih).leaveLive(), void bh(DC, lC);
      tC.e.leftGame(DC, CC.code), LC.h.zb("unwantedLeftGame", {
        reason: vh(CC),
        requiresRefresh: CC.requiresRefresh,
        canReconnect: null !== CC.reconnect,
        automaticallyReconnect: CC.reconnecting,
        canPlayAgain: CC.canPlayAgain,
        gameNameWithVariation: DC,
        lobbyName: lC
      }), (new ih).leaveLive()
    }

    function vh(CC) {
      return null !== CC.reasonKey ? {
        translationKey: CC.reasonKey
      } : "gameOrPluginKick" === CC.name ? (0, ZD.c)(CC.reason) : `You have disconnected from the server.\n${CC.reason}`
    }

    function bh(CC, DC) {
      var oC;
      oC = (0, vC.x)(CC, DC), Promise.resolve().then((() => lC(1763))).then((CC => {
        let {
          navigatePreserveSearch: DC
        } = CC;
        DC(oC)
      })).catch((CC => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", CC), (0, cD.f)(oC)
      }))
    }

    function ch() {
      return lh ??= Promise.all([lC.e(86), lC.e(90), lC.e(87), lC.e(88), lC.e(89), lC.e(106), lC.e(103), lC.e(313), lC.e(216), lC.e(287), lC.e(252), lC.e(235), lC.e(56)]).then((() => lC(43341))).then((CC => {
        try {
          CC.attachPlayGameSources()
        } catch (DC) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", DC),
            function(CC) {
              xK.then((DC => {
                null === DC || DC.isStopped || Tv ? console.warn(`${FA} the play sources threw as they attached, after the client stopped`, CC) : Tc({
                  site: HA,
                  error: CC,
                  header: null
                }, iK)
              }))
            }(DC), DC
        }
      }), (CC => {
        throw lh = null, new WC.c(CC)
      })), lh
    }
    async function hh(CC, DC) {
      Ph(), Nc = !0, oh = !0;
      let lC = {
          place: CC.place,
          matchedAt: CC.matchedAt
        },
        AC = CC.place.gameNameWithVariation;
      const KC = (0, cC.c)();
      let LC = null;
      const vC = await Hv({
        matchmake: async () => {
          let DC = lC;
          if (lC = null, null === DC) {
            const lC = await CC.rematch();
            if (lC.isError()) throw LC = lC.asError().forward(), new Error(lC.asError().message);
            DC = {
              place: lC.getValue(),
              matchedAt: performance.now()
            }
          }
          AC = DC.place.gameNameWithVariation, await (0, rC.e)();
          return {
            target: await (0, oD.f)(CC.userContext, DC.place, Cc(), KC),
            matchedAt: DC.matchedAt,
            freshMs: oD.e
          }
        },
        pageReady: ch,
        onFailure: (CC, DC) => {
          null === LC && function(CC, DC) {
            (0, ho.reportPageJoinFailure)(CC, iK, DC)
          }(CC, {
            sinceJoinStartMs: DC,
            game: AC
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => CC.userContext.invalidateTrafficCode(),
        signal: DC
      });
      switch (vC.kind) {
        case "joined":
          if (KC) {
            setTimeout((() => {
              MC.ready()
            }), 0);
            const {
              game: CC
            } = vC;
            (0, cC.l)((() => {
              CC.endJoinAd() && ((0, QC.C)(), MC.adEnded())
            }))
          }
          return ah || (ah = !0, (0, eC.c)()), oh ? (Kh(PC.k.CONNECT_TO_GAME_SERVER), Kh(PC.k.SHADER_PACK), function() {
            var CC, DC;
            return null !== (CC = null === (DC = gK) || void 0 === DC ? void 0 : DC.runsInJoinedGame()) && void 0 !== CC && CC
          }() && (0, IC.f)(CC.userContext, AC).catch((CC => {
            console.error("Failed to report the shader pack session", CC)
          })), function() {
            const CC = function() {
              var CC, DC;
              return null !== (CC = null === (DC = gK) || void 0 === DC ? void 0 : DC.couldntRunInJoinedGame()) && void 0 !== CC ? CC : null
            }();
            null !== CC && (0, IC.b)(CC)
          }(), aC.d.value(void 0)) : yh("The server ended the game as it joined");
        case "failed":
          if (!vC.reloading) {
            if (null !== LC) return LC;
            if ((vC.error instanceof DD.q || vC.error instanceof DD.e) && vC.error.code === oC.b.serverUpdating.code) {
              if (DC.aborted) return yh("Left the game while it loaded");
              const {
                gameNameWithVariation: CC,
                lobbyName: lC
              } = (0, hC.e)();
              return bh(CC, lC), yh("The server is updating")
            }
            return vC.error instanceof bD.e ? aC.d.errorWithCode(vC.error.messageKey, PC.k.SHADER_PACK, {
              severity: "medium"
            }) : aC.d.errorWithCode(function(CC) {
              if (CC instanceof DD.C || CC instanceof OC.d) return CC.message;
              if (kh(CC)) return (0, CD.i)(CC.code, CC.serverText);
              return CD.e
            }(vC.error), PC.k.CONNECT_TO_GAME_SERVER, {
              error: Qh(vC.error) ? vC.error : void 0,
              severity: rh(vC.error),
              gameServerUnreachable: (0, lD.e)(vC.error),
              joinFailure: (0, lD.j)(vC.error),
              rematch: (0, FC.c)(vC.error),
              gameRefused: (0, JC.c)(vC.error)
            })
          }
          return yh("Reloading into the new build");
        case "stopped":
          return yh("The game client stopped, and shows why");
        case "NC":
          return yh("Left the game while it loaded")
      }
    }

    function kh(CC) {
      return CC instanceof DD.q || CC instanceof DD.e && "attach" !== CC.stage
    }

    function Qh(CC) {
      return !(CC instanceof DD.C) && !kh(CC) && void 0 === (0, lD.e)(CC)
    }

    function rh(CC) {
      return kh(CC) ? CC instanceof DD.e && (0, CD.f)(CC.code).requiresRefresh ? "medium" : "low" : Qh(CC) || CC instanceof DD.C ? "medium" : "low"
    }

    function yh(CC) {
      return aC.d.errorWithCode(CC, PC.k.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        NC: !0
      })
    }
    class ih {
      leave(CC) {
        if ((0, VC.d)()) {
          var DC, lC;
          if ((0, AC.b)()) return;
          (0, kC.c)(!0 === (null === (DC = (0, VC.l)()) || void 0 === DC || null === (lC = DC.currentViewer) || void 0 === lC ? void 0 : lC.unsavedChanges), CC)
        } else this.leaveLive()
      }
      leaveLive() {
        var CC;
        Nc && (null === (CC = Cc()) || void 0 === CC || CC.endGamePack());
        if (!oh) return;
        oh = !1, (0, qC.c)();
        try {
          var DC;
          null === (DC = (0, WC.q)()) || void 0 === DC || DC.clearWasmCameraScreen()
        } catch (oC) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", oC)
        }
        const {
          gameNameWithVariation: lC
        } = (0, hC.e)();
        try {
          Pb()
        } finally {
          (0, hC.r)({
            websocketUrl: null
          }), LC.h.zb("leaveGame", {
            gameNameWithVariation: lC
          }), (0, bC.S)()
        }
      }
      isReplay() {
        return (0, VC.d)()
      }
    }
  },
  43291: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      f: () => oC,
      g: () => KC,
      j: () => AC
    });
    const oC = 12e4,
      aC = 3e4,
      PC = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: CC => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", CC), () => {
          document.removeEventListener("visibilitychange", CC)
        })
      };

    function AC(CC) {
      return `it sent no start within ${Math.round(CC)} ms`
    }
    class KC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PC;
        this.timeoutMs = CC, this.onTimeout = DC, this.now = lC, this.visibility = oC, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = oC.listen((() => {
          this.onVisibility()
        })), oC.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const CC = this.step;
        return null === CC ? 0 : Math.min(this.now() - CC.at, CC.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const CC = this.timeoutMs - this.counted;
        if (CC <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const DC = Math.min(CC, 5e3);
        this.step = {
          at: this.now(),
          ms: DC
        }, this.arm(DC, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(CC, DC) {
        this.timer = setTimeout((() => {
          this.timer = null, DC()
        }), CC)
      }
    }
  },
  41943: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC
    });
    var oC = lC(382),
      aC = lC(1180);
    const PC = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      AC = new Set(["creativeFlat", "skyGrid"]);

    function KC(CC) {
      const DC = (0, oC._b)(CC);
      return "greenville" === DC ? !(0, oC.Vb)(CC) : "classic" !== DC ? PC.has(DC) : !(0, aC.l)(CC) && !AC.has((0, oC.Vb)(CC))
    }
  },
  39822: (CC, DC, lC) => {
    function oC(CC) {
      return "string" !== typeof CC || 2 !== CC.length && ":" !== CC[2] ? null : CC[0] + CC[1]
    }
    lC.d(DC, {
      c: () => sC,
      e: () => XC,
      g: () => uC,
      j: () => wC,
      l: () => jC,
      o: () => KC,
      p: () => AC,
      s: () => PC,
      u: () => LC,
      v: () => UC,
      x: () => RC,
      y: () => iC
    });
    const aC = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function PC(CC) {
      if (function(CC) {
          for (let DC = 0; DC < aC.length; DC++)
            if (CC === aC[DC]) return !0;
          return !1
        }(CC)) return !1;
      const DC = oC(CC);
      return "op" === DC || "ep" === DC || "wi" === DC || "pp" === DC || "fp:call" === CC || "fp:t" === CC
    }

    function AC(CC) {
      return "fp" === oC(CC) && !PC(CC)
    }

    function KC(CC) {
      if ("string" !== typeof CC) return !1;
      return "o" === CC[0] && "p" === CC[1] && (2 === CC.length || ":" === CC[2]) || "fp:call" === CC || "2" === CC || "t" === CC || "a" === CC
    }

    function LC(CC, DC) {
      return `~${function(CC){return CC.length<2?CC:":"===CC[1]?CC[0]:CC[0]+CC[1]}(DC)}~${CC}`
    }
    const vC = 200;

    function bC(CC) {
      let DC = CC.length - 1;
      for (let lC = 0; lC < 2; lC++) {
        const lC = DC;
        for (; DC >= 0 && CC[DC] >= "0" && CC[DC] <= "9";) DC--;
        if (DC < 0 || DC === lC || ":" !== CC[DC]) return -1;
        DC--
      }
      return DC + 1
    }

    function cC(CC) {
      return "unknown" === CC || bC(CC) >= 0
    }

    function hC(CC, DC) {
      return CC[DC] >= "\ud800" && CC[DC] <= "\udbff" && DC + 1 < CC.length && CC[DC + 1] >= "\udc00" && CC[DC + 1] <= "\udfff" ? 2 : 1
    }

    function kC(CC, DC, lC) {
      return 2 === lC ? 4 : CC[DC] <= "\x7f" ? 1 : CC[DC] <= "\u07ff" ? 2 : 3
    }

    function QC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      for (; oC < DC;) {
        const DC = hC(CC, oC),
          aC = kC(CC, oC, DC);
        if (aC > lC) break;
        lC -= aC, oC += DC
      }
      return oC
    }

    function rC(CC, DC) {
      let lC = DC + 8;
      if (DC < CC.length && "-" === CC[DC]) lC = DC + 1;
      else
        for (let oC = DC; oC < lC; oC++)
          if (oC >= CC.length || !(CC[oC] >= "0" && CC[oC] <= "9" || CC[oC] >= "a" && CC[oC] <= "f")) return -1;
      return lC < CC.length && " " === CC[lC] ? lC + 1 : -1
    }

    function yC(CC, DC) {
      const lC = rC(CC, DC),
        oC = lC < 0 ? -1 : rC(CC, lC);
      return oC < 0 ? null : {
        script: lC,
        where: oC
      }
    }

    function iC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof CC) return "t";
      const lC = yC(CC, 0);
      if (null === lC || CC.length - lC.where > vC) return "t";
      let oC = "";
      for (let vC = lC.where; vC < CC.length; vC++) oC += CC[vC];
      if (!cC(oC)) return "t";
      let aC = 2;
      for (let vC = 0; vC < CC.length;) {
        const DC = hC(CC, vC);
        aC += kC(CC, vC, DC), vC += DC
      }
      if (aC <= DC) return `t ${CC}`;
      const PC = bC(CC),
        AC = DC - 2 - (CC.length - PC);
      if (AC < lC.where) return "t";
      const KC = QC(CC, PC, AC);
      let LC = "t ";
      for (let vC = 0; vC < KC; vC++) LC += CC[vC];
      for (let vC = PC; vC < CC.length; vC++) LC += CC[vC];
      return LC
    }
    const XC = 62;

    function RC(CC) {
      let DC = "so:";
      const lC = QC(CC, CC.length, XC - DC.length);
      for (let oC = 0; oC < lC; oC++) DC += CC[oC];
      return DC
    }
    const EC = "BABYLON ",
      xC = "DECODE ",
      nC = "BABYLON@ ";

    function wC(CC) {
      return RC(EC + CC)
    }

    function uC(CC, DC) {
      return RC(nC + CC + " " + DC)
    }

    function jC(CC) {
      return RC(xC + CC)
    }
    const SC = "@",
      BC = 5,
      sC = 2,
      ZC = XC - 8;

    function UC(CC, DC, lC) {
      if ("string" !== typeof DC || 0 === DC.length) return 0;
      let oC = 0;
      for (let PC = 0; PC < DC.length && oC < BC; oC++) PC = QC(DC, DC.length, ZC, PC);
      let aC = 0;
      for (let PC = 0; PC < oC; PC++) {
        const AC = QC(DC, DC.length, ZC, aC);
        let KC = `so:${SC}${CC}${PC}${oC} `;
        for (let CC = aC; CC < AC; CC++) KC += DC[CC];
        lC[PC] = KC, aC = AC
      }
      return oC
    }
  },
  43223: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC
    });
    const oC = {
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
  40863: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC
    });
    var oC = lC(2567);
    const aC = ["none", "idle", "now"];

    function PC() {
      const CC = () => (0, oC.F)();
      return {
        memoryBytes: () => (0, oC.v)().buffer.byteLength,
        reserveUpFront: DC => CC().Tc(DC),
        reserveAhead: DC => CC().Uc(DC),
        setCeiling: DC => {
          CC().dc(DC)
        },
        lowWater: () => aC[CC().cc()] ?? "none",
        stats: () => function(CC) {
          const DC = new Uint32Array((0, oC.v)().buffer, CC, 17),
            lC = CC => DC[CC] ?? 0,
            aC = CC => ({
              upFront: lC(CC),
              ahead: lC(CC + 1),
              onDemandInFrame: lC(CC + 2),
              onDemand: lC(CC + 3)
            });
          return {
            memoryBytes: lC(0),
            initialBytes: lC(1),
            liveBytes: lC(2),
            peakLiveBytes: lC(3),
            headroomBytes: lC(4),
            unusedBytes: lC(5),
            ceilingBytes: lC(6),
            reservesRefused: lC(7),
            grows: aC(8),
            grownBytes: aC(12),
            allocationsRefused: lC(16)
          }
        }(CC().Mc()),
        takeBallast: () => CC().Ic(),
        takePressure: () => CC().ec()
      }
    }
  },
  6206: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => bC,
      B: () => hC,
      e: () => KC,
      i: () => AC,
      k: () => oC,
      m: () => rC,
      q: () => cC,
      u: () => aC,
      w: () => PC,
      x: () => vC
    });
    const oC = 5;

    function aC(CC) {
      return CC === oC
    }

    function PC(CC) {
      return [...CC.features]
    }
    const AC = 262144,
      KC = 256,
      LC = 256;

    function vC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
      const DC = [];
      for (const [lC, oC] of Object.entries(CC)) {
        if ("string" !== typeof oC) return `${lC} isn't text.`;
        DC.push({
          path: lC,
          source: oC
        })
      }
      return DC.sort(((CC, DC) => cC(CC.path, DC.path))),
        function(CC) {
          if (0 === CC.length) return "The pack has no .wgsl files.";
          if (CC.length > KC) return `The pack has more than ${KC} .wgsl files.`;
          const DC = new Set;
          for (const {
              path: lC
            }
            of CC) {
            const CC = kC(lC);
            if (null !== CC) return CC;
            if (DC.has(lC)) return `The pack has two files at ${lC}.`;
            DC.add(lC)
          }
          return hC(CC) > AC ? `The pack's .wgsl files are over ${AC/1024} KB in total.` : null
        }(DC) ?? DC
    }

    function bC(CC) {
      const DC = {};
      for (const lC of CC) DC[lC.path] = lC.source;
      return DC
    }

    function cC(CC, DC) {
      return CC < DC ? -1 : CC > DC ? 1 : 0
    }

    function hC(CC) {
      const DC = new TextEncoder;
      let lC = 0;
      for (const {
          source: oC
        }
        of CC) lC += DC.encode(oC).byteLength;
      return lC
    }

    function kC(CC) {
      if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
      if (CC.length > LC) return `A file path is over ${LC} characters.`;
      if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
      return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
    }
    const QC = /^(.*)\[rot\[([1-4])$/;

    function rC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const oC = new Map;
      DC.forEach(((CC, DC) => {
        let {
          numAnimStates: lC,
          animStartIdx: aC
        } = CC;
        for (let PC = 1; PC < lC; PC++) oC.set(aC + PC - 1, DC)
      }));
      const aC = Object.entries(CC),
        PC = new Map;
      for (const [rC, yC] of aC) {
        const CC = QC.exec(rC);
        "1" === CC?.[2] && PC.set(CC[1], yC + 1)
      }
      const AC = CC => {
          const DC = QC.exec(CC);
          return DC && PC.has(DC[1]) ? {
            root: DC[1],
            rotation: Number(DC[2]) - 1
          } : null
        },
        KC = new Set(aC.map((CC => {
          let [DC] = CC;
          return AC(DC)?.root ?? DC
        }))),
        LC = (CC, lC) => {
          const oC = CC.replace(/_?0$/, "");
          return (DC[lC]?.numAnimStates ?? 0) > 1 && !KC.has(oC) ? oC : CC
        },
        vC = new Map;
      for (const [QC, rC] of aC) vC.set(rC, LC(AC(QC)?.root ?? QC, rC));
      const bC = aC.reduce(((CC, DC) => {
          let [, lC] = DC;
          return Math.max(CC, lC + 1)
        }), 0),
        cC = Array.from({
          length: bC
        }, ((CC, DC) => ({
          id: DC + 1,
          rotation: 0
        }))),
        hC = new Map,
        kC = new Map;
      for (const [QC, rC] of aC) {
        const CC = AC(QC),
          DC = oC.get(rC);
        if (void 0 !== DC) {
          const lC = vC.get(DC);
          kC.set(QC, {
            name: QC,
            texture: lC,
            kind: "frame"
          }), CC && !kC.has(CC.root) && kC.set(CC.root, {
            name: CC.root,
            texture: lC,
            kind: "frame"
          });
          continue
        }
        const lC = vC.get(rC),
          aC = CC?.root ?? QC;
        if (lC !== aC && kC.set(aC, {
            name: aC,
            texture: lC,
            kind: "frame"
          }), CC) {
          const DC = PC.get(CC.root);
          cC[rC] = {
            id: DC,
            rotation: CC.rotation
          }, hC.set(lC, DC), kC.set(QC, {
            name: QC,
            texture: lC,
            kind: "rotation"
          })
        } else hC.set(lC, rC + 1)
      }
      for (const QC of hC.keys()) kC.delete(QC);
      for (const [QC, rC] of lC) {
        const CC = hC.get(rC);
        void 0 === CC || hC.has(QC) || (hC.set(QC, CC), kC.delete(QC))
      }
      return {
        named: [...hC].sort(((CC, DC) => {
          let [lC] = CC, [oC] = DC;
          return lC < oC ? -1 : lC > oC ? 1 : 0
        })).map((CC => {
          let [DC, lC] = CC;
          return {
            name: DC,
            id: lC
          }
        })),
        aliases: [...kC.values()],
        layers: cC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);