export const id = 83;
export const ids = [83];
export const modules = {
  43222: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      g: () => aU
    });
    const tU = "The world isn't loaded, so no blocks can be seen.",
      aU = "The world isn't loaded, so nothing in it can be seen."
  },
  6263: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => AU
    });
    var tU = FU(22),
      aU = FU(25),
      gU = FU(1565),
      pU = FU(4437);
    const nU = 3e4,
      NU = 1e3;

    function dU() {
      return "visible" === document.visibilityState && "inGame" === tU.d.get("gameState") && (0, gU.C)()
    }

    function AU(UU, uU) {
      (0, pU.s)() || function(UU, uU, FU) {
        let tU = 0;
        const aU = setInterval((() => {
          uU() && (tU += NU, tU >= UU && (clearInterval(aU), FU()))
        }), NU)
      }(nU, dU, (() => {
        uU().then((() => {
          UU(`saved for the player after ${nU/1e3} s of play`), (0, pU.E)(), aU.h.ao("chat", {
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
  36568: (UU, uU, FU) => {
    function tU(UU, uU) {
      return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(uU * UU.length))]
    }

    function aU(UU) {
      return UU.toFixed(1)
    }
    FU.d(uU, {
      d: () => aU,
      h: () => tU
    })
  },
  41275: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU,
      i: () => AU,
      m: () => vU,
      n: () => CU,
      r: () => qU
    });
    var tU = FU(6263),
      aU = FU(36568),
      gU = FU(4437);
    const pU = 20,
      nU = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function NU(UU) {
      return [...UU].sort(((UU, uU) => UU - uU))
    }
    const dU = [];

    function AU(UU, uU, FU) {
      return `${UU},${uU},${FU}`
    }
    class oU {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(UU, uU) {
        var FU;
        const tU = null !== (FU = this.pending.get(UU)) && void 0 !== FU ? FU : [];
        tU.push({
          editAt: uU,
          meshJobId: 0
        }), this.pending.set(UU, tU)
      }
      frame(UU) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, UU - this.lastFrameAt)), this.lastFrameAt = UU, this.frames++, UU - this.windowStart >= 1e3 && this.summarise(UU)
      }
      sent(UU, uU, FU, tU, aU, gU, pU) {
        this.jobs.set(uU, {
          sentAt: pU,
          receivedAt: 0,
          ahead: FU,
          inFlight: tU,
          capacity: aU,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, FU), this.maxCapacity = Math.max(this.maxCapacity, aU);
        for (const NU of null !== (nU = this.pending.get(UU)) && void 0 !== nU ? nU : []) {
          var nU;
          gU.includes(NU.meshJobId) || (NU.meshJobId = uU)
        }
      }
      received(UU, uU, FU) {
        const tU = this.jobs.get(UU);
        void 0 !== tU && (this.roundTrips.push(FU - tU.sentAt), tU.receivedAt = FU, tU.jobMs = uU)
      }
      failed(UU) {
        this.jobs.delete(UU)
      }
      reassign(UU, uU, FU) {
        this.jobs.delete(uU);
        for (const aU of null !== (tU = this.pending.get(UU)) && void 0 !== tU ? tU : []) {
          var tU;
          aU.meshJobId === uU && (aU.meshJobId = FU)
        }
      }
      applied(UU, uU, FU) {
        const tU = this.jobs.get(uU);
        this.jobs.delete(uU), void 0 !== tU && this.show(UU, tU, FU, (UU => UU.meshJobId === uU))
      }
      emptied(UU, uU) {
        const FU = {
          sentAt: uU,
          receivedAt: uU,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(UU, FU, uU, (() => !0))
      }
      show(UU, uU, FU, tU) {
        const aU = this.pending.get(UU);
        if (!aU) return;
        const gU = aU.filter((aU => !tU(aU) || (this.record(UU, aU.editAt, uU, FU), !1)));
        gU.length > 0 ? this.pending.set(UU, gU) : this.pending.delete(UU)
      }
      bo(UU) {
        this.reported += UU, this === KU && this.reported >= pU && null !== xU && (xU(), xU = null)
      }
      record(UU, uU, FU, tU) {
        const aU = {
          totalMs: tU - uU,
          slotMs: FU.sentAt - uU,
          workerMs: FU.receivedAt - FU.sentAt,
          applyMs: tU - FU.receivedAt,
          ahead: FU.ahead,
          inFlight: FU.inFlight,
          capacity: FU.capacity,
          jobMs: FU.jobMs
        };
        if (this.edits[this.nextEdit] = aU, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(aU.totalMs), this.bo(1), aU.totalMs < 100 || ++this.outliers > 5) return;
        const pU = UU => Math.round(UU);
        (0, gU.l)("remesh", `slow edit (${UU}) shown in ${pU(aU.totalMs)} ms: slot ${pU(aU.slotMs)}, worker ${pU(aU.workerMs)} (${aU.ahead} ahead, ${aU.inFlight}/${aU.capacity} in flight; job ${pU(aU.jobMs)}), apply ${pU(aU.applyMs)}`)
      }
      summarise(UU) {
        const uU = (UU - this.windowStart) / 1e3;
        for (const [FU, tU] of this.pending) {
          const uU = tU.filter((uU => UU - uU.editAt <= 1e4));
          this.gaveUp += tU.length - uU.length, this.bo(tU.length - uU.length), uU.length > 0 ? this.pending.set(FU, uU) : this.pending.delete(FU)
        }
        for (const [FU, tU] of this.jobs) UU - tU.sentAt > (tU.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(FU);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const UU = NU(this.roundTrips),
            FU = NU(this.windowEdits),
            tU = Math.max(0, this.outliers - 5);
          (0, gU.l)("remesh", `${Math.round(this.frames/uU)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,aU.h)(UU,.5))} max ${Math.round((0,aU.h)(UU,1))} ms | ${FU.length} edits shown, p50 ${Math.round((0,aU.h)(FU,.5))} max ${Math.round((0,aU.h)(FU,1))} ms${tU>0?`, ${tU} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = UU, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const UU = nU.map((UU => {
          const uU = NU(this.edits.map((uU => uU[UU])));
          return `${UU}: p50 ${Math.round((0,aU.h)(uU,.5))} p90 ${Math.round((0,aU.h)(uU,.9))} max ${Math.round((0,aU.h)(uU,1))}`
        }));
        return [`${this.edits.length} edits`, ...UU].join("\n")
      }
      dump() {
        const UU = this.edits.map((UU => nU.map((uU => Math.round(10 * UU[uU]) / 10)).join(",")));
        return [this.stats(), nU.join(","), ...UU].join("\n")
      }
    }
    class WU {
      constructor(UU, uU) {
        this.log = UU, this.XW = uU
      }
      edit(UU, uU, FU) {
        const [tU, aU, gU] = this.XW.fo.RgU(UU, uU, FU), pU = this.XW.fo.ML.XL(tU, aU, gU);
        pU && pU.kL && this.log.edit(AU(tU, aU, gU), performance.now())
      }
      sent(UU, uU, FU, tU, aU) {
        this.log.sent(AU(UU.i, UU.j, UU.k), uU, FU, tU, aU, dU, performance.now())
      }
      received(UU) {
        this.log.received(UU.meshJobId, UU.jobMs, performance.now())
      }
      failed(UU) {
        this.log.failed(UU)
      }
      applied(UU, uU) {
        this.log.applied(AU(UU.i, UU.j, UU.k), uU, performance.now())
      }
    }
    let KU = null,
      xU = null,
      LU = !1,
      eU = null;

    function bU() {
      return new Promise((UU => {
        null !== KU && KU.reported >= pU ? UU() : xU = UU
      }))
    }

    function qU() {
      const UU = new oU;
      return KU = UU, (0, gU.k)("remesh", (() => UU.dump())), (0, gU.c)("remeshStats", (() => {
        console.log(UU.stats())
      })), LU || (LU = !0, (0, tU.b)((UU => {
        (0, gU.l)("remesh", UU)
      }), bU)), UU
    }

    function CU(UU) {
      const uU = qU();
      eU = new WU(uU, UU), UU.dJ.meshProbe = eU, UU.on("beforeRender", (() => {
        uU.frame(performance.now())
      }))
    }

    function vU(UU, uU, FU) {
      var tU;
      null === (tU = eU) || void 0 === tU || tU.edit(UU, uU, FU)
    }
  },
  36599: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = new Set(["chunkBorders"])
  },
  40105: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      i: () => tU
    });
    const tU = 3,
      aU = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  36814: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      h: () => aU,
      i: () => oU
    });
    var tU = FU(1906);

    function aU(UU) {
      var uU;
      return {
        ...nU.store,
        yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
      }
    }
    const gU = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      pU = {
        ...gU,
        radius: 33,
        target: [0, 3.9, 0]
      },
      nU = {
        player: gU,
        store: pU,
        showcase: {
          ...pU,
          target: [0, 1.9, 0]
        }
      };

    function NU(UU, uU) {
      UU instanceof Promise ? UU.then(uU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : uU(UU)
    }
    class dU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, NU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var uU;
        this.view = UU, null === (uU = this.opened) || void 0 === uU || uU.show(UU)
      }
      resize(UU, uU) {
        var FU;
        this.size = {
          width: UU,
          height: uU
        }, null === (FU = this.opened) || void 0 === FU || FU.resize(UU, uU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class AU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), NU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, uU;
        return null !== (UU = null === (uU = this.opened) || void 0 === uU ? void 0 : uU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, uU) {
        var FU;
        null === (FU = this.opened) || void 0 === FU || FU.setCosmetic(UU, uU)
      }
      setNametag(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.setNametag(UU)
      }
      playEmote(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.playEmote(UU)
      }
      setOrbit(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      async untilDrawn(UU) {
        var uU;
        await this.ready, await (null === (uU = this.opened) || void 0 === uU ? void 0 : uU.untilDrawn(UU))
      }
      resize() {
        for (var UU, uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        this.size = FU, null === (UU = this.opened) || void 0 === UU || UU.resize(...FU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const oU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(UU) {
        return new dU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new dU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new dU(this.current().openMobLineup(UU))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(UU, uU) {
        return new AU(this.current().openCharacter(UU, uU))
      }
    }
  },
  42590: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      reportShaderPackCouldntRun: () => oU,
      reportShaderPackFailedInGame: () => WU,
      reportShaderPackSession: () => KU
    });
    var tU = FU(177),
      aU = FU(209),
      gU = FU(1841),
      pU = FU(2204),
      nU = FU(1849),
      NU = FU(39794),
      dU = FU(763),
      AU = FU(4578);

    function oU(UU) {
      (0, pU.reportClientError)("matchmake_failed", UU, tU.i[tU.i.SHADER_PACK])
    }

    function WU() {
      oU("shaderPack:failedToCompile"), AU.shaderPackPage.loadActive().then((async UU => {
        if (null !== UU && void 0 !== UU && UU.presetCopy) {
          const {
            turnOffFailedPreset: uU
          } = await FU.e(157).then((() => FU(8318)));
          await uU(UU.presetCopy)
        }
      })).catch((UU => {
        console.error("Failed to turn off the shader pack preset", UU)
      }))
    }
    async function KU(UU, uU) {
      var FU;
      const tU = null === (FU = await AU.shaderPackPage.preload()) || void 0 === FU ? void 0 : FU.listing,
        pU = (0, NU.c)();
      tU && null !== pU && await nU.e.reportShaderPackSession(UU, {
        packId: tU.packId,
        sourceHash: tU.sourceHash,
        game: (0, gU.d)(uU, aU.B, "other"),
        playSessionId: pU,
        visitSessionId: (0, dU.getVisitSessionId)()
      })
    }
  },
  36663: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    var tU = FU(1583);

    function aU() {
      var UU, uU;
      return null !== (UU = null === (uU = screen.orientation) || void 0 === uU ? void 0 : uU.type) && void 0 !== UU ? UU : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const gU = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && aU() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = aU(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, tU.OL)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const UU of this.resizers) UU()
          }
        }), 1e3)
      }
      heldSizer(UU) {
        let uU = !1;
        return () => {
          if (uU && this.isHeld()) return null;
          const FU = UU();
          return uU ||= null !== FU, FU
        }
      }
      onRelease(UU) {
        return this.resizers.add(UU), () => {
          this.resizers.delete(UU)
        }
      }
    }
  },
  11004: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      f: () => aU
    });
    let tU = Promise.resolve();

    function aU(UU) {
      tU = UU
    }

    function gU() {
      return tU
    }
  },
  39776: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      e: () => gU
    });
    const tU = 2;

    function aU(UU) {
      var uU;
      return !0 !== (null === UU || void 0 === UU ? void 0 : UU.saveData) && !/2g$/.test(null !== (uU = null === UU || void 0 === UU ? void 0 : UU.effectiveType) && void 0 !== uU ? uU : "")
    }

    function gU() {
      return aU(navigator.connection)
    }

    function pU() {
      return UU = navigator.connection, uU = navigator.hardwareConcurrency, void 0 !== UU && aU(UU) && "cellular" !== UU.type && void 0 !== uU && uU > 0 && uU <= tU;
      var UU, uU
    }
  },
  44628: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      f: () => dU,
      j: () => NU
    });
    var tU = FU(2170);
    const aU = 33177600,
      gU = 3e4;
    let pU = !1;

    function nU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: nU = 1,
        type: NU = "image/png",
        quality: dU
      } = tU;
      return UU.Zo() ? pU ? Promise.reject(new Error("A screenshot is already being taken")) : (pU = !0, new Promise(((tU, AU) => {
        let oU, WU = 2,
          KU = null;
        const xU = () => {
          var uU;
          pU = !1, null === (uU = KU) || void 0 === uU || uU(), clearTimeout(oU);
          try {
            UU.restoreSize()
          } catch (FU) {
            console.error("A screenshot couldn't size the canvas back", FU)
          }
        };
        oU = setTimeout((() => {
          xU(), AU(new Error("No frame was drawn to capture"))
        }), gU);
        try {
          const tU = function(UU, uU, FU) {
            const tU = Math.max(1, UU),
              gU = Math.max(1, uU),
              pU = Math.min(1, FU / Math.max(tU, gU), Math.sqrt(aU / (tU * gU)));
            return {
              width: Math.max(1, Math.floor(tU * pU)),
              height: Math.max(1, Math.floor(gU * pU))
            }
          }(uU, FU, UU.maxTextureSize);
          UU.resize(tU.width, tU.height, nU * tU.width / Math.max(1, uU))
        } catch (LU) {
          return xU(), void AU(LU)
        }
        KU = UU.onFrameDrawn((() => {
          if (WU--, WU > 0) return;
          const {
            canvas: uU
          } = UU, FU = {
            width: uU.width,
            height: uU.height
          };
          try {
            "toBlob" in uU ? uU.toBlob((UU => {
              UU ? tU({
                blob: UU,
                ...FU
              }) : AU(new Error("The canvas gave no image"))
            }), NU, dU) : uU.convertToBlob({
              type: NU,
              quality: dU
            }).then((UU => {
              tU({
                blob: UU,
                ...FU
              })
            }), AU)
          } catch (LU) {
            AU(LU)
          } finally {
            xU()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function NU(UU) {
      return UU.Zo() ? new Promise(((uU, FU) => {
        let tU;
        const aU = UU.onFrameDrawn((() => {
          aU(), clearTimeout(tU), createImageBitmap(UU.canvas).then(uU, FU)
        }));
        tU = setTimeout((() => {
          aU(), FU(new Error("No frame was drawn to take"))
        }), gU)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function dU(UU, uU, FU) {
      try {
        const aU = await nU(UU, uU, FU);
        (0, tU.e)(aU.blob, `bloxd-screenshot-${aU.width}x${aU.height}-${Date.now()}.png`)
      } catch (aU) {
        console.error("Error taking screenshot:", aU)
      }
    }
  },
  41010: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  42552: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    var tU = FU(371),
      aU = FU(147),
      gU = FU(34);

    function pU() {
      gU.g.setItem(tU.Rb, gU.g.getItem(tU.Rb) + 1), (0, aU.is99NightsCrazyGamesBundle)() && gU.g.setItem(tU.Qb, gU.g.getItem(tU.Qb) + 1)
    }
  },
  36631: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;

    function aU() {
      tU = performance.now()
    }

    function gU() {
      return tU
    }
  },
  44458: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => NU
    });
    var tU = FU(43222),
      aU = FU(40105);

    function gU(UU) {
      return {
        current: () => UU,
        watch: () => () => {}
      }
    }

    function pU() {}
    const nU = Object.freeze([0, 0, 0]),
      NU = {
        states: {
          health: gU({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: gU({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: gU({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: gU({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: gU({}),
          creativeVisibility: gU({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: gU(null),
          heldItemAim: gU({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: gU(!1),
          gliderBoostFuel: gU(0),
          flight: gU({
            canFly: !1,
            flying: !1
          }),
          crafting: gU({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: gU({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: gU({}),
          fullInventory: gU(!1),
          crosshairTarget: gU({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: gU(!0),
          freeCamera: gU({
            allowed: !1,
            movesFly: !1
          }),
          replay: gU(null),
          replayEdits: gU(null),
          replayRecorder: gU(aU.e),
          replayVideoExporting: gU(!1)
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
          selectHotbarSlot: pU,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: pU,
          setInventoryOpen: pU,
          changeIronChestPasskey: pU,
          dragReplayCamera: pU,
          applyTemporaryThirdPerson: pU,
          holdEmoteWheel: pU,
          recordFlyingMiddleText: pU,
          focusCrafting: pU,
          craftRecipe: () => ({
            Nd: 0,
            PA: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: pU,
          setShopOpen: pU,
          buyShopItem: pU,
          lobbyManage: pU,
          sendChatMessage: () => !1,
          ignorePlayer: pU,
          reportPlayer: pU,
          reportWorldCodeChat: pU,
          requestDiscordReportKey: pU,
          reportLobbyOrGame: pU,
          playEmote: pU,
          updateMyCosmetic: pU,
          writeOnBoard: pU,
          writeBook: pU,
          writeNameTag: pU,
          setCustomLobbyBlock: pU,
          openIronChest: pU,
          sendCodeCollab: pU,
          clickCodeBlock: pU,
          bindCustomButtonKeys: pU,
          pressCustomButton: pU,
          moveReplayFreecam: pU,
          holdReplayFreecamVertical: pU,
          respawn: pU,
          wakeUp: pU,
          requestLeaderboard: pU,
          completeTask: pU,
          setServerCookie: pU,
          achievementRequest: pU,
          answerUiRequest: pU,
          chooseRewardedAd: pU,
          setCameraZoom: pU,
          setFreeCameraMovesFly: pU,
          setBlockHighlight: pU,
          setCrosshairInteractPrompt: pU,
          setLookSensitivity: pU,
          replayAction: pU,
          setReplayPlaying: pU,
          seekReplay: pU,
          setReplayCameraMode: pU,
          syncReplayCameraMode: pU,
          setReplayCameraKeyframe: pU,
          moveReplayCameraKeyframe: pU,
          deleteReplayCameraKeyframes: pU,
          setReplayPlaybackMark: pU,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: pU,
          exportReplayVideo: pU,
          toggleRecording: pU,
          saveClip: pU,
          setRecorderPrefs: pU,
          setReplayViewerOpen: pU
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => tU.c,
          worldCodeAiGameState: () => tU.g
        },
        lookups: {
          localPos: () => nU,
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
  44467: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      h: () => gU,
      l: () => aU
    });
    let tU = null;

    function aU(UU) {
      tU = UU
    }

    function gU(UU) {
      tU === UU && (tU = null)
    }

    function pU() {
      var UU;
      null === (UU = tU) || void 0 === UU || UU()
    }
  },
  39933: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => AU,
      e: () => WU,
      f: () => bU,
      g: () => dU
    });
    var tU = FU(22),
      aU = FU(3850),
      gU = FU(3855),
      pU = FU(3862),
      nU = FU(4003),
      NU = FU(25);

    function dU(UU, uU) {
      return (!(0, pU.d)() || 0 === UU && 0 === uU) && (0, gU.A)(aU.j.Joystick, 0, UU, uU, 0)
    }
    const AU = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function oU(UU) {
      return UU.classList.contains("TouchKeyHit") && KU() ? null : UU.firstElementChild
    }

    function WU(UU) {
      return UU.classList.contains("TouchKeyHit") && !UU.classList.contains("CanvasZone") ? {
        whole: !KU(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: xU(oU(UU))
      }
    }

    function KU() {
      return document.documentElement.classList.contains(nU.l)
    }

    function xU(UU) {
      return !(UU instanceof HTMLElement) || UU.offsetWidth <= 0 || UU.offsetHeight <= 0 ? null : {
        width: UU.offsetWidth,
        height: UU.offsetHeight
      }
    }

    function LU(UU, uU) {
      const FU = UU => Math.min(65535, Math.round(4 * UU));
      return (FU(UU) | FU(uU) << 16) >>> 0
    }

    function eU(UU) {
      return {
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2,
        radius: Math.min(UU.width, UU.height) / 2
      }
    }
    const bU = new class {
      constructor(UU) {
        this.write = UU, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        uU ? this.elements.set(UU, {
          element: uU,
          hidden: FU
        }) : this.elements.delete(UU), this.measureOne(UU)
      }
      measure() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = UU.left, this.canvasTop = UU.top;
        for (const uU of this.elements.keys()) this.measureOne(uU)
      }
      hitZone(UU, uU) {
        let FU = null,
          tU = 1;
        for (const aU of this.elements.keys()) {
          const gU = this.shown(aU);
          if (!gU) continue;
          const {
            rect: pU,
            element: nU
          } = gU, NU = eU(pU), dU = Math.max(0, pU.width / 2 - NU.radius), AU = Math.max(0, pU.height / 2 - NU.radius), WU = Math.max(0, Math.abs(UU - NU.x) - dU), KU = Math.max(0, Math.abs(uU - NU.y) - AU), LU = nU.firstElementChild;
          let bU = Math.hypot(WU, KU) / NU.radius;
          const qU = xU(oU(nU));
          qU && (bU = Math.min(bU, Math.max(2 * Math.abs(UU - NU.x) / qU.width, 2 * Math.abs(uU - NU.y) / qU.height))), bU < tU && (FU = {
            code: aU,
            element: nU,
            key: LU,
            ...NU
          }, tU = bU)
        }
        return FU
      }
      measureOne(UU) {
        const uU = this.shown(UU);
        if (!uU) return void this.write(aU.j.TouchZone, UU, 0, 0, 0);
        const {
          rect: FU,
          element: tU
        } = uU, gU = eU(FU);
        this.write(aU.j.TouchZone, UU, gU.x - this.canvasLeft, gU.y - this.canvasTop, LU(FU.width, FU.height));
        const pU = xU(oU(tU));
        this.write(aU.j.TouchZone, 256 | UU, 0, 0, pU ? LU(pU.width, pU.height) : 0)
      }
      shown(UU) {
        const uU = this.elements.get(UU),
          FU = tU.d.get("worldPanelHud");
        if (!uU || uU.hidden || "none" === FU) return null;
        const aU = uU.element.getBoundingClientRect();
        return aU.width <= 0 || aU.height <= 0 ? null : {
          rect: aU,
          element: uU.element
        }
      }
    }(gU.A);
    (0, NU.j)(nU.e, (() => {
      bU.measure()
    }))
  },
  44522: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => NU,
      f: () => dU
    });
    var tU = FU(44526),
      aU = FU(42417),
      gU = FU(39786),
      pU = FU(39249),
      nU = FU(39383);
    const NU = tU.b.timeForPlayerToConnect - 1e4;
    async function dU(UU, uU, FU, tU) {
      let NU;
      try {
        NU = await UU.getTrafficCode()
      } catch (xU) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", xU), new nU.y(xU)
      }
      const {
        gameNameWithVariation: dU,
        lobbyName: AU
      } = uU, oU = () => {
        const uU = (0, gU.c)(UU, dU, AU, NU, (UU => {
          var uU;
          return null !== (uU = null === FU || void 0 === FU ? void 0 : FU.isUsingCustomGameTexturePack(UU)) && void 0 !== uU && uU
        }));
        uU.joinOptions.wasmClient = !0;
        const aU = (0, pU.z)();
        return null !== aU && (uU.joinOptions.renderBackend = aU), uU.joinOptions.joinAdHold = tU, uU
      }, {
        roomName: WU,
        joinOptions: KU
      } = oU();
      return {
        endpoint: uU.endpoint,
        roomName: WU,
        joinOptions: KU,
        session: {
          gameNameWithVariation: dU,
          lobbyName: AU,
          playerDbId: UU.whamm
        },
        optionsAfterRefusal: async uU => await (0, aU.d)(UU, uU) ? oU().joinOptions : null
      }
    }
  },
  6665: (UU, uU, FU) => {
    function tU(UU, uU) {
      return pU(UU, uU)
    }

    function aU(UU, uU) {
      return pU(gU(UU), gU(uU))
    }

    function gU(UU) {
      var uU, FU, tU, aU, gU;
      return {
        textureOverrides: null !== (uU = UU.textureOverrides) && void 0 !== uU ? uU : {},
        modelOverrides: null !== (FU = UU.modelOverrides) && void 0 !== FU ? FU : {},
        skyBoxes: null !== (tU = UU.skyBoxes) && void 0 !== tU ? tU : {},
        customCss: null !== (aU = UU.customCss) && void 0 !== aU ? aU : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (gU = UU.animations) && void 0 !== gU ? gU : {}
      }
    }

    function pU(UU, uU) {
      if (UU === uU) return !0;
      if ("object" !== typeof UU || "object" !== typeof uU || null === UU || null === uU || Array.isArray(UU) !== Array.isArray(uU)) return !1;
      const FU = UU,
        tU = uU,
        aU = Object.keys(FU);
      return aU.length === Object.keys(tU).length && aU.every((UU => Object.prototype.hasOwnProperty.call(tU, UU) && pU(FU[UU], tU[UU])))
    }
    FU.d(uU, {
      d: () => aU,
      e: () => tU
    })
  },
  44569: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => sU,
      d: () => vU,
      f: () => LU,
      g: () => xU
    });
    var tU = FU(2273),
      aU = FU(1448),
      gU = FU(42415),
      pU = FU(8166),
      nU = FU(39397),
      NU = FU(39383);
    const dU = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      AU = 3,
      oU = [500, 1500];

    function WU(UU) {
      const uU = new URL(UU);
      return {
        secure: "https:" === uU.protocol || "wss:" === uU.protocol,
        host: uU.host,
        pathname: uU.pathname.replace(/\/+$/, ""),
        search: uU.searchParams.toString()
      }
    }

    function KU(UU, uU, FU) {
      const {
        secure: tU,
        host: aU,
        pathname: gU,
        search: pU
      } = WU(UU);
      return `${tU?"https":"http"}://${aU}${gU}/matchmake/${uU}/${encodeURIComponent(FU)}${pU?`?${pU}`:""}`
    }

    function xU(UU, uU) {
      var FU;
      const tU = null !== (FU = uU.protocol) && void 0 !== FU ? FU : "ws";
      if ("ws" !== tU) throw new Error(`seat reservation asks for the ${tU} transport`);
      const {
        secure: aU,
        host: gU,
        pathname: pU,
        search: nU
      } = WU(UU), NU = new URLSearchParams(nU);
      NU.append("sessionId", uU.sessionId), uU.reconnectionToken && NU.append("reconnectionToken", uU.reconnectionToken);
      return `${aU?"wss":"ws"}://${uU.room.publicAddress||`${gU}${pU}`}/${uU.room.processId}/${uU.room.roomId}?${NU.toString()}`
    }
    async function LU(UU, uU, FU) {
      var nU;
      let dU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const WU = null !== (nU = dU.sleep) && void 0 !== nU ? nU : tU.e,
        xU = new aU.d(dU.signal),
        LU = new pU.e((() => {
          (0, aU.l)(xU.controller, new pU.h("seat"))
        })),
        {
          signal: CU
        } = xU;
      try {
        const tU = await (0, gU.e)((() => async function(UU, uU, FU, tU) {
          var gU;
          const {
            signal: pU,
            sleep: nU
          } = tU, dU = KU(UU, "joinOrCreate", uU), WU = JSON.stringify(FU);
          let xU = null;
          for (let KU = 0; KU < AU; KU++) {
            var LU;
            if (KU > 0) await nU(null !== (LU = oU[KU - 1]) && void 0 !== LU ? LU : 1500, pU);
            let UU;
            (0, aU.r)(pU);
            try {
              UU = await bU(dU, WU, tU)
            } catch (CU) {
              (0, aU.r)(pU), xU = eU(CU);
              continue
            }
            const {
              response: uU,
              answer: FU,
              refusal: gU,
              lost: AU
            } = UU;
            if (null === AU) {
              if (null !== gU) throw qU(gU, FU);
              if (uU.ok && null !== FU && GU(FU)) return FU;
              xU = new NU.u(`seat request answered HTTP ${uU.status}${null===FU?" without JSON":" without a seat"}`, !1, void 0, uU.status)
            } else xU = eU(AU.error)
          }
          throw null !== (gU = xU) && void 0 !== gU ? gU : new NU.u("seat request made no attempt", !1)
        }(UU, uU, FU, {
          ...dU,
          signal: CU,
          sleep: WU
        })), CU, WU);
        return LU.answered(), tU
      } finally {
        LU.stop(), xU.unfollow()
      }
    }

    function eU(UU) {
      return new NU.u(UU instanceof Error ? UU.message : String(UU), !0, UU)
    }
    async function bU(UU, uU, FU) {
      var tU;
      const {
        signal: gU
      } = FU, pU = null !== (tU = FU.fetch) && void 0 !== tU ? tU : fetch, nU = await pU(UU, {
        method: "POST",
        headers: {
          ...dU,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: uU,
        credentials: "include",
        signal: gU
      }), {
        answer: NU,
        lost: AU
      } = await async function(UU) {
        try {
          const uU = await UU.json();
          return {
            answer: "object" === typeof uU && null !== uU ? uU : null,
            lost: null
          }
        } catch (uU) {
          return {
            answer: null,
            lost: uU instanceof SyntaxError ? null : {
              error: uU
            }
          }
        }
      }(nU), oU = null !== NU && "string" === typeof NU.error ? NU.error : null;
      var WU;
      null !== oU && (null === (WU = FU.onRefusal) || void 0 === WU || WU.call(FU));
      return (0, aU.r)(gU), {
        response: nU,
        answer: NU,
        refusal: oU,
        lost: AU
      }
    }

    function qU(UU, uU) {
      return new NU.n(UU, "number" === typeof(null === uU || void 0 === uU ? void 0 : uU.code) ? uU.code : 0, (0, nU.o)(UU).text)
    }
    class CU extends Error {
      constructor(UU, uU) {
        super(UU), this.code = uU, this.name = "SeatHttpError"
      }
    }
    async function vU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: aU,
        answer: gU,
        refusal: pU,
        lost: nU
      } = await bU(KU(UU, "reconnect", uU), JSON.stringify({
        reconnectionToken: FU
      }), tU);
      if (null !== nU) throw nU.error;
      if (!aU.ok) {
        const UU = null !== gU && "number" === typeof gU.code && 0 !== gU.code ? gU.code : aU.status;
        throw new CU(`the seat's reconnect was refused: ${null!==pU&&void 0!==pU?pU:`HTTP ${aU.status}`}`, UU)
      }
      if (null !== pU) throw qU(pU, gU);
      if (null === gU || !GU(gU)) throw new Error("the seat's reconnect answered " + (null === gU ? "without JSON" : "without a seat"));
      return {
        ...gU,
        reconnectionToken: FU
      }
    }
    const iU = 10;

    function sU(UU) {
      if (UU.byteLength < 2 || UU[0] !== iU) return null;
      const uU = 2 + UU[1];
      return uU > UU.byteLength ? null : (new TextDecoder).decode(UU.subarray(2, uU))
    }

    function GU(UU) {
      const uU = UU.room;
      return "string" === typeof UU.sessionId && "object" === typeof uU && null !== uU && "string" === typeof uU.roomId && "string" === typeof uU.processId && "string" === typeof uU.name
    }
  },
  6661: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      f: () => nU
    });
    var tU = FU(2769),
      aU = FU(6665);
    let gU = null;

    function pU(UU) {
      gU = {
        pack: UU.metaData.id === tU.c ? null : UU
      }
    }

    function nU(UU) {
      return !(null === gU || !(0, aU.e)(gU.pack, UU)) && (gU = null, !0)
    }
  },
  39105: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    const tU = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  36576: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      f: () => tU
    });
    const tU = "bloxd-wasm-joined",
      aU = "bloxd-wasm-first-view"
  },
  44511: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      followPageUiPack: () => qW,
      loadGameAheadOfCode: () => dA,
      packForGame: () => bW,
      playWasmGame: () => JW,
      prefetchWasmPreviews: () => uA,
      setGamePackConfirm: () => vo,
      startWasmPlay: () => GW,
      startWasmPreviews: () => UA
    });
    var tU = FU(221),
      aU = FU(1492),
      gU = FU(177),
      pU = FU(42438),
      nU = FU(2400),
      NU = FU(25),
      dU = FU(6259),
      AU = FU(1640),
      oU = FU(2129),
      WU = FU(1646),
      KU = FU(36915),
      xU = FU(1576),
      LU = FU(11004),
      eU = FU(209),
      bU = FU(4736),
      qU = FU(2255),
      CU = FU(4770);
    let vU = null,
      iU = null,
      sU = null,
      GU = !1,
      PU = "previews",
      hU = null,
      EU = !1,
      yU = 0;

    function cU(UU) {
      PU = UU
    }

    function zU(UU) {
      var uU;
      const FU = UU instanceof Error ? UU.name : null;
      return null !== (uU = eU.d.find((UU => UU === FU))) && void 0 !== uU ? uU : "other"
    }

    function JU() {
      vU ??= performance.now()
    }

    function SU(UU) {
      iU ??= performance.now(), hU = UU, yU > 0 && ZU()
    }

    function ZU() {
      null !== iU && null !== hU && (0, xU.x)("wasm_loaded", iU, `${hU}:${(0,bU.j)()}`)
    }
    const jU = {
      ready: () => {
        qU.b.markAdmissionAwaited()
      },
      adEnded: () => {
        qU.b.markJoinAdEnded()
      },
      admitted: () => {
        qU.b.markAdmitted()
      }
    };
    var QU = FU(42590),
      rU = FU(42552),
      IU = FU(39794),
      kU = FU(1849),
      BU = FU(42415),
      MU = FU(10951),
      XU = FU(8166),
      RU = FU(44517),
      fU = FU(6420),
      lU = FU(39375),
      OU = FU(44458),
      TU = FU(44383);
    const HU = {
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

    function mU(UU) {
      const uU = {
        ...OU.e[UU]
      };
      for (const FU of Object.keys(HU[UU])) delete uU[FU];
      return uU
    }

    function wU() {
      var UU, uU;
      return null === (UU = null === (uU = (0, lU.l)()) || void 0 === uU ? void 0 : uU.localPlayerAlive()) || void 0 === UU || UU
    }

    function YU() {
      var UU, uU;
      return null !== (UU = null === (uU = (0, lU.l)()) || void 0 === uU ? void 0 : uU.localDeaths()) && void 0 !== UU ? UU : null
    }
    const VU = {
        current: wU,
        watch: UU => {
          let uU = wU(),
            FU = YU();
          return (0, fU.x)((() => {
            const tU = wU(),
              aU = YU(),
              gU = null !== aU && null !== FU && aU !== FU;
            FU = aU, gU ? (uU || UU(!0), UU(!1), tU && UU(!0), uU = tU) : tU !== uU && (uU = tU, UU(tU))
          }))
        }
      },
      DU = {
        states: {
          ...mU("states"),
          localPlayerAlive: VU
        },
        events: {
          ...mU("events"),
          localPlayerAliveSet: {
            watch: VU.watch
          }
        },
        commands: {
          ...mU("commands"),
          respawn: () => {
            var UU;
            null === (UU = (0, lU.l)()) || void 0 === UU || UU.respawn()
          },
          playEmote: UU => {
            var uU;
            null === (uU = (0, lU.l)()) || void 0 === uU || uU.send(TU.e.PlayEmote, (0, TU.Q)({
              hA: UU
            }))
          },
          applyTemporaryThirdPerson: UU => {
            var uU;
            let {
              durationMs: FU
            } = UU;
            null === (uU = (0, lU.l)()) || void 0 === uU || uU.thirdPersonFor(FU)
          },
          bindCustomButtonKeys: UU => {
            var uU;
            null === (uU = (0, lU.l)()) || void 0 === uU || uU.bindCustomButtonKeys(UU)
          },
          pressCustomButton: UU => {
            var uU;
            let {
              id: FU,
              down: tU
            } = UU;
            null === (uU = (0, lU.l)()) || void 0 === uU || uU.pressCustomButton(FU, tU)
          },
          setLookSensitivity: () => {},
          wakeUp: UU => {
            const uU = (0, TU.Y)({
                Uo: UU
              }),
              FU = () => {
                const UU = (0, lU.l)();
                return !(null !== UU && void 0 !== UU && UU.isSessionLive) || UU.send(TU.e.StopSleeping, uU)
              };
            if (!FU()) {
              const UU = (0, fU.x)((() => {
                FU() && UU()
              }))
            }
          },
          setCameraZoom: UU => {
            var uU;
            null === (uU = (0, lU.l)()) || void 0 === uU || uU.setCameraZoom(UU)
          }
        },
        queries: mU("queries"),
        lookups: {
          ...mU("lookups"),
          cameraZoom: () => {
            var UU, uU;
            return null !== (UU = null === (uU = (0, lU.l)()) || void 0 === uU ? void 0 : uU.cameraZoom()) && void 0 !== UU ? UU : 0
          }
        }
      };
    var Uu = FU(39397),
      uu = FU(39383),
      Fu = FU(39388),
      tu = FU(44522),
      au = FU(1506),
      gu = FU(112),
      pu = FU(6039),
      nu = FU(2887),
      Nu = FU(1384);
    const du = {
      CA: () => (0, au.f)(),
      inbuiltOverwritten: () => pu.c,
      reflectApplyHit: () => Nu.b,
      definerHit: () => gu.currentUrl.c,
      emitReplaced: () => (0, NU.d)(),
      confirmMesh: () => (0, nu.b)(),
      confirmMeshHitStack: () => (0, nu.c)()
    };
    var Au = FU(39399),
      ou = FU(44531);
    var Wu = FU(22),
      Ku = FU(2406),
      xu = FU(2371),
      Lu = FU(2459),
      eu = FU(1424),
      bu = FU(1498),
      qu = FU(39217);

    function Cu() {
      return bu.h.get().getCurrentLanguageCode()
    }

    function vu(UU) {
      const uU = () => {
        UU({
          translate: (UU, uU) => (0, eu.u)(Cu(), UU, uU),
          keyBindingText: UU => {
            const uU = (0, xu.p)(UU, Wu.d.get("isTouchScreen"));
            return null !== uU ? (0, eu.x)(Cu(), uU.translationKey, uU.params) : (0, xu.j)((0, xu.n)(UU))
          },
          socialBadge: Lu.k,
          hiddenNames: Ku.b.shown,
          loadsFontRest: (0, qu.b)(Cu())
        })
      };
      let FU = !1;
      const tU = () => {
        const UU = Cu();
        (0, eu.n)(UU).then((() => {
          FU || UU !== Cu() || uU()
        }))
      };
      let aU = (0, Lu.n)();
      uU(), tU();
      const gU = [(0, bu.i)((() => {
        uU(), tU()
      })), (0, NU.j)("customBindingsChanged", uU), (0, NU.j)("appManagerUpdated|isTouchScreen", uU), (0, Lu.e)((() => {
        const UU = (0, Lu.n)();
        UU !== aU && (aU = UU, uU())
      })), Ku.b.subscribe(uU)];
      return () => {
        FU = !0;
        for (const UU of gU) UU()
      }
    }
    var iu = FU(1429),
      su = FU(5966),
      Gu = FU(39446);
    const Pu = {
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
      wasmScreens: iu.wasmScreens
    };
    let hu = null;

    function Eu(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === hu ? function(UU) {
        var uU, FU;
        let tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [aU, gU] = UU.split(":"), pU = null !== (uU = null === (FU = Pu[aU]) || void 0 === FU ? void 0 : FU[gU]) && void 0 !== uU ? uU : UU;
        return pU.replace(/\{\{(\w+)\}\}/g, ((UU, uU) => {
          var FU;
          return null !== (FU = tU[uU]) && void 0 !== FU ? FU : UU
        }))
      }(UU, uU) : hu(UU, uU)
    }

    function yu(UU, uU) {
      (0, su.e)();
      const FU = document.createElement("div");
      FU.setAttribute("role", "alertdialog"), FU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const tU = document.createElement("div");
      tU.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const aU = document.createElement("h2");
      aU.textContent = Eu(UU.title);
      const gU = document.createElement("p");
      if (gU.textContent = Eu(UU.help, UU.helpValues), gU.style.whiteSpace = "pre-line", tU.append(aU, gU), UU.discordLink) {
        const UU = document.createElement("a");
        UU.href = Gu.b, UU.target = "_blank", UU.rel = "noreferrer", UU.style.color = "#8ab4ff", UU.textContent = Eu("wasmScreens:reportOnDiscord"), tU.append(UU)
      }
      const pU = document.createElement("div");
      return pU.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", tU.append(pU), FU.append(tU), document.body.append(FU), new Promise((tU => {
        const aU = UU => {
            null === uU || void 0 === uU || uU.removeEventListener("abort", gU), FU.remove(), tU(UU)
          },
          gU = () => {
            aU(!1)
          };
        null === uU || void 0 === uU || uU.addEventListener("abort", gU, {
          once: !0
        });
        const nU = (UU, uU) => {
          const FU = document.createElement("button");
          FU.textContent = Eu(UU), FU.style.cssText = "padding:0.5rem 1.25rem;font:inherit", FU.addEventListener("click", (() => {
            aU(uU)
          })), pU.append(FU)
        };
        null !== UU.cancel && nU(UU.cancel, !1), nU(UU.confirm, !0)
      }))
    }
    var cu = FU(10942),
      zu = FU(726),
      Ju = FU(1299),
      Su = FU(2436),
      Zu = FU(371),
      ju = FU(2863),
      Qu = FU(39061),
      ru = FU(2869),
      Iu = FU(42102),
      ku = FU(6279),
      Bu = FU(39068),
      Mu = FU(44484),
      Xu = FU(781),
      Ru = FU(755),
      fu = FU(778),
      lu = FU(4782),
      Ou = FU(2430),
      Tu = FU(2895),
      Hu = FU(5285);
    let mu = null;
    var wu = FU(1437),
      Yu = FU(1448),
      Vu = FU(2273),
      Du = FU(39776),
      UF = FU(5882),
      uF = FU(5952),
      FF = FU(5466),
      tF = FU(50),
      aF = FU(364),
      gF = FU(800),
      pF = FU(359),
      nF = FU(36631),
      NF = FU(349),
      dF = FU(44540),
      AF = FU(6425),
      oF = FU(5902);
    var WF = FU(5911),
      KF = FU(34);

    function xF(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var FU;
        const tU = uU(),
          aU = UU ? tU.getContext("webgl") : tU.getContext("webgl2");
        return null !== aU && (null === (FU = aU.getExtension("WEBGL_lose_context")) || void 0 === FU || FU.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var LF = FU(888);
    var eF = FU(41010),
      bF = FU(44545);
    class qF {
      constructor(UU, uU, FU) {
        this.showView = UU, this.holdForAd = uU, this.render = FU
      }
      pointerUnlockRequestsChanged() {
        (0, dF.x)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, dF.p)())
        }]
      }
      setGameViewShown(UU) {
        this.showView(UU)
      }
      setGameView(UU) {
        (0, bF.j)(UU)
      }
      videoAdHold(UU, uU) {
        this.holdForAd(UU, uU)
      }
      gameRender() {
        return this.render()
      }
    }
    class CF {
      leave(UU) {
        ! function(UU) {
          if (null !== (0, WU.c)().websocketUrl) try {
            (0, fU.G)().leaveGame(UU)
          } finally {
            (0, WU.n)({
              websocketUrl: null
            })
          }
        }(UU)
      }
      isReplay() {
        return !1
      }
    }
    class vF {
      constructor(UU) {
        this.workMs = UU
      }
      watchFrameStarts(UU) {
        return (0, fU.r)(UU)
      }
      watchFrames(UU) {
        return (0, fU.n)(UU)
      }
      watchTicks(UU) {
        return (0, fU.x)(UU)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var iF = FU(39453),
      sF = FU(1648),
      GF = FU(44550);

    function PF(UU) {
      return UU >= 0 ? Math.min(1, UU) : 0
    }

    function hF(UU, uU) {
      const {
        fade: FU
      } = UU;
      return null === FU || uU - FU.at >= FU.ms ? UU.volume : FU.from + (UU.volume - FU.from) * Math.max(0, (uU - FU.at) / FU.ms)
    }

    function EF(UU) {
      const uU = Object.entries(UU),
        FU = new Uint32Array(uU.length);
      let tU = 0;
      for (const [pU, [, nU]] of uU.entries()) FU[pU] = nU.length, tU += nU.length;
      const aU = new Float64Array(3 * tU);
      let gU = 0;
      for (const [, pU] of uU)
        for (const UU of pU) aU.set(UU, gU), gU += 3;
      return {
        blocks: uU.map((UU => {
          let [uU] = UU;
          return uU
        })).join("\0"),
        counts: FU,
        values: aU
      }
    }
    class yF {
      constructor(UU, uU) {
        this.core = UU, this.warn = uU, this.latest = 0
      }
      async feed() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cF;
        const uU = ++this.latest;
        let FU;
        try {
          FU = await UU()
        } catch (tU) {
          return void(this.core.isStopped || uU !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", tU))
        }
        uU === this.latest && (this.core.setBlockColours(FU) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function cF() {
      return EF((await FU.e(259).then((() => FU(36979)))).averageColors)
    }
    var zF = FU(6432),
      JF = FU(6434),
      SF = FU(39343),
      ZF = FU(5235),
      jF = FU(39012),
      QF = FU(39306),
      rF = FU(717),
      IF = FU(40347),
      kF = FU(708),
      BF = FU(384),
      MF = FU(39269);
    const XF = [3e4, 12e4, 3e5];
    class RF extends Error {}
    const fF = {
      mobTypes: rF.q,
      vehicleTypes: IF.d,
      mobAiStates: rF.n,
      playerPoses: kF.t
    };
    var lF = FU(39254),
      OF = FU(39284),
      TF = FU(39340),
      HF = FU(1583),
      mF = FU(4733),
      wF = FU(44556),
      YF = FU(44564),
      VF = FU(2922),
      DF = FU(42409),
      Ut = FU(6451),
      ut = FU(3850);
    const Ft = ut.D.KeysDisabled | ut.D.LookFrozen | ut.D.ClicksSuppressed,
      tt = VF.o;
    var gt = (0, YF.c)("resumingConn");
    class pt {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = UU, this.now = uU, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, gt, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new DF.e({
          reconnect: UU => this.reconnect(UU),
          isLive: () => UU.isLive(),
          onReconnected: uU => {
            this.landed = uU, UU.onReconnected(uU), this.landIfResumed()
          },
          onGaveUp: (uU, FU) => {
            this.abortAttempt(), UU.onGaveUp(uU, FU)
          },
          freeze: uU => {
            UU.pR(uU), (0, Ut.h)(Ft, uU ? Ft : 0, "reconnectFreeze")
          },
          releaseSeat: UU => {
            this.releaseSeat(UU)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, wF.d)(this, gt)[gt]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(UU) {
        let {
          conn: uU,
          graceMs: FU,
          sessionBased: tU,
          replayOffer: aU
        } = UU;
        this.session.onInitialInfo(FU, tU), this.isResuming() && (this.initialInfoConn = uU, this.initialInfoOffer = aU, this.landIfResumed())
      }
      onResumeComplete(UU) {
        0 !== UU && (UU === (0, wF.d)(this, gt)[gt] ? ((0, wF.d)(this, gt)[gt] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = UU))
      }
      onDropped(UU) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, wF.d)(this, gt)[gt] = 0, this.session.onConnectionLost(UU)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, wF.d)(this, gt)[gt] = 0, this.session.end()
      }
      reconnect(UU) {
        const uU = this.attempt;
        if (null !== uU && this.awaitingJoinRoom(uU)) return uU.result;
        this.abortAttempt();
        const FU = new AbortController,
          tU = this.drops,
          aU = {
            attachedAt: null
          },
          gU = this.shell.reconnect(UU, FU.signal, (() => {
            aU.attachedAt = this.now()
          })).then((UU => {
            if (this.clearAttempt(pU), this.drops !== tU) throw new Error("the resumed room dropped before its attempt settled");
            return UU
          }), (UU => {
            throw this.clearAttempt(pU), UU
          })),
          pU = {
            abort: FU,
            socket: aU,
            result: gU
          };
        return this.attempt = pU, gU
      }
      clearAttempt(UU) {
        this.attempt === UU && (this.attempt = null)
      }
      abortAttempt() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const uU = this.attempt;
        this.attempt = null, null === uU || void 0 === uU || uU.abort.abort(UU)
      }
      awaitingJoinRoom(UU) {
        const uU = UU.socket.attachedAt;
        return null !== uU && this.now() - uU < tt
      }
      releaseSeat(UU) {
        const uU = this.attempt,
          FU = null !== uU && this.awaitingJoinRoom(uU);
        this.abortAttempt(new uu.t), FU || this.shell.releaseSeat(UU)
      }
      landIfResumed() {
        const UU = this.landed;
        if (null !== UU && UU.conn === this.initialInfoConn) {
          const uU = this.initialInfoOffer && this.completedEarlyConn !== UU.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !uU) return void this.session.onResumed();
          (0, wF.d)(this, gt)[gt] = UU.conn, this.session.onResuming()
        }
      }
    }
    var nt = FU(42413),
      Nt = FU(44569),
      dt = FU(39293),
      At = FU(39287),
      ot = FU(2769),
      Wt = FU(2358),
      Kt = FU(5764),
      xt = FU(39312),
      Lt = FU(6661);

    function et(UU) {
      let {
        pack: uU,
        gameSource: FU
      } = UU;
      if (null !== FU && "" !== FU) return `game:${FU}`;
      if (null === uU) return "default";
      const {
        id: tU,
        version: aU
      } = uU.metaData;
      if (tU !== ot.o.CUSTOM) return `${tU}@${aU}`;
      const gU = [];
      for (const pU of [uU.textureOverrides, uU.modelOverrides, uU.animations])
        for (const [UU, uU] of Object.entries(null !== pU && void 0 !== pU ? pU : {})) gU.push(`${UU}:${uU.length}`);
      return `${tU}:${(0,Wt.u)(gU.join())}`
    }
    var bt = FU(5940),
      qt = FU(5258),
      Ct = FU(44574),
      vt = FU(757),
      it = FU(5265),
      st = FU(101),
      Gt = FU(4824),
      Pt = FU(4804),
      ht = FU(4815),
      Et = FU(4808),
      yt = FU(6014),
      ct = FU(5775),
      zt = FU(39371),
      Jt = FU(39367);
    var St = FU(5448),
      Zt = FU(3855),
      jt = FU(1999),
      Qt = FU(2060),
      rt = FU(1565),
      It = FU(807),
      kt = FU(121),
      Bt = FU(328),
      Mt = FU(42430),
      Xt = FU(3862),
      Rt = FU(6448),
      ft = FU(4437),
      lt = FU(44580);
    const Ot = 1e3 / 72,
      Tt = 1e3,
      Ht = {
        look: 1 / 0,
        press: 1 / 0
      };
    let mt = null,
      wt = !1;

    function Yt(UU, uU) {
      if (!wt) return;
      null !== mt && mt[uU ? "lookStamps" : "pressStamps"]++;
      const FU = uU ? "look" : "press";
      UU < Ht[FU] && (Ht[FU] = UU)
    }

    function Vt(UU, uU, FU, tU) {
      if ("mid_frames" !== uU) return UU;
      const {
        parts: aU,
        overridden: gU
      } = (0, Et.n)();
      if (!aU.has("transfer")) return console.info(`[mid frames] parts ${[...aU].join(",")||"none"}: no transfer`), UU;
      gU && console.info(`[mid frames] parts ${[...aU].join(",")}`);
      const pU = FU ? tU ? function() {
        var UU;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const uU = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === uU || void 0 === uU || null === (UU = uU.getExtension("WEBGL_lose_context")) || void 0 === UU || UU.loseContext(), null !== uU
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== pU ? (console.info(`[mid frames] none this session: ${pU}`), UU) : UU.transferControlToOffscreen()
    }
    class Dt {
      constructor() {
        this.element = null
      }
      set(UU) {
        if (UU === (null !== this.element)) return;
        var uU;
        if (!UU) return null === (uU = this.element) || void 0 === uU || uU.remove(), void(this.element = null);
        const FU = document.createElement("div");
        FU.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(FU), FU.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = FU
      }
    }
    class Ua {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = UU, this.sumMs = 0, this.count = 0
      }
      add(UU) {
        this.sumMs += UU, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * UU) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class ua {
      constructor(UU, uU, FU) {
        var tU, aU;
        this.arm = UU, this.offscreen = uU, this.host = FU, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Dt, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, ft.q)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Ua(null === (tU = this.lagSamples) || void 0 === tU ? void 0 : tU.raf), this.lagMid = new Ua(null === (aU = this.lagSamples) || void 0 === aU ? void 0 : aU.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: gU,
          overridden: pU
        } = (0, Et.n)();
        this.parts = gU, this.partsOverridden = pU, this.since = performance.now(), wt = !0, Ht.look = 1 / 0, Ht.press = 1 / 0, null !== this.lagSamples && (mt = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(UU, uU, FU, tU) {
          window.__bloxdMidFrameLag = () => ({
            arm: UU,
            offscreen: uU,
            raf: Fa(FU.raf),
            mid: Fa(FU.mid),
            counts: {
              ...tU
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, mt))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(UU, uU) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && UU && !(0, lt.g)(Tt, uU)
      }
      animationFrame(UU) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(UU - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = UU
      }
      afterAnimationFrame(UU, uU, FU) {
        const tU = performance.now();
        "drawn" === uU && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, tU, !0));
        const aU = this.host.inGame();
        if (this.hold.set(this.holds(aU, tU)), tU - this.since >= 6e4 && this.bo(tU), !this.drawsMids) return;
        const gU = this.intervalMs(),
          pU = this.skipWhy(aU, gU, uU, tU - FU, tU);
        null === pU ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, UU + gU / 2 - tU))) : this.skip(pU)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), wt = !1, this.bo(performance.now())
      }
      skipWhy(UU, uU, FU, tU, aU) {
        return UU ? document.hidden ? "hidden" : (0, lt.g)(Tt, aU) ? "projected" : uU >= Ot && uU <= 20 ? "paced" === FU ? "gpu_paced" : Math.max(tU, this.midCostMs) > uU / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, lt.g)(Tt, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const UU = performance.now(),
          uU = this.host.runMid(UU);
        switch (this.midCostMs = performance.now() - UU, uU) {
          case zF.Rb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case zF.Rb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case zF.Rb.NotDrawn:
            this.skip("not_drawn");
            break;
          case zF.Rb.Refused:
            this.skip("refused"), this.countRefusal(UU)
        }
      }
      intervalMs() {
        var UU;
        const uU = [...this.intervals].sort(((UU, uU) => UU - uU));
        return 0 === uU.length ? Number.NaN : null !== (UU = uU[uU.length >> 1]) && void 0 !== UU ? UU : Number.NaN
      }
      skip(UU) {
        var uU;
        this.skips.set(UU, (null !== (uU = this.skips.get(UU)) && void 0 !== uU ? uU : 0) + 1), null !== this.lagSamples && this.count(`skip_${UU}`)
      }
      countRefusal(UU) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const uU = this.host.midRefusal(UU);
        0 === uU && this.count("refused_unexplained");
        for (let FU = 0; FU < 32; FU++) uU & 1 << FU && this.count(`refused_bit_${FU}`)
      }
      count(UU) {
        var uU;
        null !== this.lagSamples && null !== mt && (mt[UU] = (null !== (uU = mt[UU]) && void 0 !== uU ? uU : 0) + 1)
      }
      drew(UU, uU, FU) {
        const tU = FU ? Math.min(Ht.look, Ht.press) : Ht.look;
        tU !== 1 / 0 && UU.add(uU - tU), Ht.look = 1 / 0, FU && (Ht.press = 1 / 0)
      }
      bo(UU) {
        var uU, FU;
        const tU = (UU - this.since) / 1e3;
        if (0 === this.rafDrawn || tU <= 0) return void(this.since = UU);
        const aU = this.intervalMs(),
          gU = {
            seconds: Math.round(tU),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / tU * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(aU) ? Math.round(10 * aU) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [pU, nU] of this.skips) gU[`skip_${pU}`] = nU;
        (0, HF.logClientMeasurement)("mid_frames", gU, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = UU, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Ua(null === (uU = this.lagSamples) || void 0 === uU ? void 0 : uU.raf), this.lagMid = new Ua(null === (FU = this.lagSamples) || void 0 === FU ? void 0 : FU.mid)
      }
    }

    function Fa(UU) {
      const uU = [...UU].sort(((UU, uU) => UU - uU)),
        FU = UU => {
          var FU;
          return 0 === uU.length ? null : null !== (FU = uU[Math.min(uU.length - 1, Math.ceil(UU * uU.length) - 1)]) && void 0 !== FU ? FU : null
        };
      return {
        n: uU.length,
        p50: FU(.5),
        p90: FU(.9),
        p99: FU(.99)
      }
    }
    const ta = new Set([zF.wb.KeyDown, zF.wb.MouseMove, zF.wb.MouseDown, zF.wb.Wheel, zF.wb.TouchStart, zF.wb.TouchMove]);

    function aa(UU) {
      return (UU.shiftKey ? zF.Sb.Shift : 0) | (UU.ctrlKey ? zF.Sb.Ctrl : 0) | (UU.altKey ? zF.Sb.Alt : 0) | (UU.metaKey ? zF.Sb.Meta : 0) | ("repeat" in UU && UU.repeat ? zF.Sb.Repeat : 0) | (UU.isTrusted ? 0 : zF.Sb.Untrusted | function(UU) {
        try {
          const {
            editable: uU,
            outsideView: FU
          } = (0, Mt.e)(UU.target);
          return (uU ? zF.Sb.UntrustedEditable : 0) | (FU ? zF.Sb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(UU))
    }

    function ga(UU) {
      return "touchOnly" !== (0, kt.d)() && "function" === typeof UU.requestPointerLock && !(0, It.f)(navigator.userAgent)
    }

    function pa(UU) {
      return 0 === UU.button ? UU.altKey ? Rt.h["Alt+Left Click"] : Rt.h.Mouse1 : 1 === UU.button ? Rt.h.Mouse2 : Rt.h.Mouse3
    }
    const na = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Na = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      da = 32768,
      Aa = 1;

    function oa(UU) {
      return Math.min(Math.max(Math.round(UU), 0), 65535)
    }

    function Wa(UU, uU, FU) {
      const tU = [],
        aU = (UU, uU, FU, aU) => {
          const gU = UU => {
            (0, Qt.t)(UU) || FU(UU)
          };
          UU.addEventListener(uU, gU, aU), tU.push((() => {
            UU.removeEventListener(uU, gU, aU)
          }))
        },
        gU = {
          capture: !0,
          passive: !0
        },
        pU = (UU, FU, tU, aU, gU) => (!(0, Xt.d)() || !ta.has(UU)) && (uU(UU, FU, tU, aU, gU), !0),
        nU = () => document.pointerLockElement === UU,
        NU = (0, Bt.f)(),
        dU = UU => {
          UU.ctrlKey && FU.ctrlCombosAreGames() && !(0, Ut.f)(UU.target) && UU.preventDefault()
        },
        AU = (UU, tU, aU) => {
          FU.inspect(UU, tU, !1), uU(zF.wb.KeyUp, tU, 0, 0, (0, Zt.t)(aU, UU.timeStamp)), FU.keyReleased(tU)
        },
        oU = new Map,
        WU = (UU, uU, FU) => UU[FU] || ("AltRight" === uU || "ControlLeft" === uU) && UU.getModifierState("AltGraph"),
        KU = new Map,
        xU = () => {
          oU.clear(), KU.clear()
        },
        LU = UU => {
          if (UU.isTrusted && document.hasFocus())
            for (const [uU, FU] of KU) KU.delete(uU), WU(UU, uU, FU) || (oU.delete(uU), AU(UU, Rt.h[uU], aa(UU)))
        };
      UU.tabIndex = -1;
      let eU = 0,
        bU = 0;
      const qU = () => {
          const uU = UU.getBoundingClientRect();
          eU = uU.left, bU = uU.top
        },
        CU = !FU.canLock(),
        vU = CU && (0, It.f)(navigator.userAgent);
      let iU = "mouse";
      const sU = () => !nU() && ("mouse" === iU || !FU.touchUiShown()),
        GU = (UU, uU, FU) => {
          const tU = (oa(UU.clientX - eU) | oa(UU.clientY - bU) << 16) >>> 0;
          pU(zF.wb.MouseMove, zF.Vb.Point, uU, FU, tU)
        };
      let PU = !1,
        hU = 0;
      const EU = () => {
        PU && (PU = !1, FU.viewShown() && (0, dF.P)())
      };
      tU.push((() => {
        clearTimeout(hU)
      })), aU(window, "keydown", (UU => {
        "Escape" === UU.key ? (0, dF.A)(!0) : UU.repeat || (0, Ut.f)(UU.target) || (PU = !0, clearTimeout(hU), hU = window.setTimeout(EU, 0))
      }), gU), aU(window, "keydown", (UU => {
        EU(), dU(UU), LU(UU);
        const uU = Rt.h[UU.code];
        if ("number" !== typeof uU || !FU.viewShown()) return;
        const tU = (0, Ut.f)(UU.target);
        tU || !FU.prevents(uU) && !na.has(UU.code) || UU.preventDefault(), UU.repeat || FU.inspect(UU, uU, !0), pU(zF.wb.KeyDown, uU, 0, 0, (0, Zt.t)(aa(UU), UU.timeStamp)) && oU.set(UU.code, uU), tU || FU.keyPressed(uU)
      }), {
        capture: !1,
        passive: !1
      }), aU(window, "keyup", (UU => {
        "Escape" === UU.key && (0, dF.A)(!1), dU(UU), oU.delete(UU.code), KU.delete(UU.code), LU(UU);
        const uU = Rt.h[UU.code];
        "number" === typeof uU && AU(UU, uU, aa(UU))
      }), {
        capture: !0,
        passive: !1
      }), aU(window, "mousemove", (UU => {
        "mouse" === iU && sU() ? GU(UU, UU.movementX, UU.movementY) : nU() ? (Yt(UU.timeStamp, !0), pU(zF.wb.MouseMove, zF.Vb.Stamped, UU.movementX, UU.movementY, (0, Zt.t)(0, UU.timeStamp))) : pU(zF.wb.MouseMove, 0, UU.movementX, UU.movementY, 0)
      }), gU);
      let yU = 0,
        cU = 0;
      const zU = [];
      let JU = !1,
        SU = !1;
      aU(UU, "mousedown", (UU => {
        if ((0, Xt.d)()) return;
        LU(UU);
        const tU = 1 << UU.button;
        if (!nU() && (0, dF.L)() && (0, dF.f)() && (SU = !0, !JU)) return void(yU |= tU);
        yU &= ~tU;
        const aU = UU.button <= 2 ? pa(UU) : void 0;
        void 0 !== aU && (zU[UU.button] = aU, FU.inspect(UU, aU, !0)), sU() && GU(UU, 0, 0), uU(zF.wb.MouseDown, UU.button, UU.clientX, UU.clientY, (0, Zt.t)(aa(UU), UU.timeStamp)), cU |= tU, void 0 !== aU && FU.keyPressed(aU)
      }), gU), aU(window, "mouseup", (UU => {
        var tU;
        LU(UU);
        const aU = 1 << UU.button,
          gU = 0 !== (yU & ~cU & aU);
        if (yU &= ~aU, cU &= ~aU, gU) return;
        const pU = UU.button <= 2 ? null !== (tU = zU[UU.button]) && void 0 !== tU ? tU : pa(UU) : void 0;
        void 0 !== pU && FU.inspect(UU, pU, !1), uU(zF.wb.MouseUp, UU.button, UU.clientX, UU.clientY, (0, Zt.t)(aa(UU), UU.timeStamp)), void 0 !== pU && FU.keyReleased(pU)
      }), gU), aU(UU, "contextmenu", (UU => {
        UU.preventDefault()
      }), {
        passive: !1
      });
      const ZU = UU => {
        (nU() || (0, dF.n)() && (0, rt.C)()) && (UU.ctrlKey || NU && !document.fullscreenElement) && UU.preventDefault()
      };
      aU(UU, "wheel", (UU => {
        ZU(UU), LU(UU), pU(zF.wb.Wheel, UU.deltaMode, UU.deltaX, UU.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const jU = {
          capture: !0,
          passive: !1
        },
        QU = UU => {
          UU ? window.addEventListener("wheel", ZU, jU) : window.removeEventListener("wheel", ZU, jU)
        };
      QU((0, dF.n)()), tU.push((0, dF.u)(QU)), tU.push((() => {
        QU(!1)
      }));
      const rU = new Map,
        IU = new Set,
        kU = UU => {
          const uU = "stylus" === UU.touchType;
          for (const FU of rU.values())
            if (!FU.touched && (uU || Math.abs(UU.clientX - FU.x) <= Aa && Math.abs(UU.clientY - FU.y) <= Aa)) return FU.touched = !0, !0;
          return !1
        },
        BU = UU => 32767 & UU,
        MU = new Set,
        XU = UU => FU => {
          Yt(FU.timeStamp, UU === zF.wb.TouchMove);
          const tU = (0, Zt.t)(aa(FU), FU.timeStamp);
          UU !== zF.wb.TouchStart && UU !== zF.wb.TouchMove || ((UU, FU) => {
            const tU = UU.touches;
            if (tU)
              for (const aU of MU) {
                let UU = !1;
                for (let uU = 0; uU < tU.length && !UU; uU++) UU = BU(tU[uU].identifier) === aU;
                UU || (MU.delete(aU), uU(zF.wb.TouchCancel, aU, 0, 0, FU))
              }
          })(FU, tU);
          const aU = FU.changedTouches;
          for (let uU = 0; uU < aU.length; uU++) {
            const FU = aU[uU];
            if (UU === zF.wb.TouchStart && kU(FU) && IU.add(FU.identifier), IU.has(FU.identifier)) {
              UU !== zF.wb.TouchEnd && UU !== zF.wb.TouchCancel || IU.delete(FU.identifier);
              continue
            }
            const gU = BU(FU.identifier),
              nU = pU(UU, gU, FU.clientX - eU, FU.clientY - bU, tU);
            UU === zF.wb.TouchStart ? nU && MU.add(gU) : UU !== zF.wb.TouchMove && MU.delete(gU)
          }
        },
        RU = XU(zF.wb.TouchStart);
      aU(UU, "touchstart", (UU => {
        UU.preventDefault(), (0, Xt.d)() || (FU.touchStarting(), RU(UU))
      }), {
        passive: !1
      }), aU(UU, "touchmove", XU(zF.wb.TouchMove), gU), aU(UU, "touchend", XU(zF.wb.TouchEnd), gU), aU(UU, "touchcancel", XU(zF.wb.TouchCancel), gU);
      const fU = UU => da | 32767 & UU,
        lU = (UU, uU) => {
          pU(UU, fU(uU.pointerId), uU.clientX - eU, uU.clientY - bU, (0, Zt.t)(aa(uU), uU.timeStamp))
        };
      aU(window, "pointerdown", (uU => {
        iU = uU.pointerType, "mouse" === uU.pointerType && uU.target !== UU && FU.viewShown() && (0, dF.S)()
      }), gU), aU(UU, "pointerdown", (UU => {
        "pen" === UU.pointerType && 0 === UU.button && (0, dF.n)() && (0, rt.C)() && (UU.preventDefault(), (0, Xt.d)() || (rU.set(UU.pointerId, {
          x: UU.clientX,
          y: UU.clientY,
          touched: !1
        }), FU.touchStarting(), lU(zF.wb.TouchStart, UU)))
      }), {
        passive: !1
      }), aU(window, "pointermove", (UU => {
        iU = (UU => vU && "touch" === UU.pointerType && 0 === UU.buttons)(UU) ? "mouse" : UU.pointerType, rU.has(UU.pointerId) && lU(zF.wb.TouchMove, UU), "mouse" !== iU && sU() && GU(UU, 0, 0)
      }), gU);
      const OU = UU => uU => {
        rU.delete(uU.pointerId) && lU(UU, uU)
      };
      aU(window, "pointerup", OU(zF.wb.TouchEnd), gU), aU(window, "pointercancel", OU(zF.wb.TouchCancel), gU);
      let TU = 0,
        HU = !1;
      const mU = () => {
          TU = 0, HU && FU.coverHeld() || (qU(), FU.resized())
        },
        wU = () => {
          if (HU && FU.coverHeld()) return;
          const UU = FU.sizeCanvas();
          null !== UU && (HU = !0, uU(zF.wb.Resize, 0, UU.cssWidth, UU.cssHeight, (0, Zt.l)(UU.renderScale))), qU(), FU.resized(), 0 === TU && (TU = requestAnimationFrame(mU))
        };
      aU(window, "resize", wU, gU), tU.push(FU.watchRenderScale(wU)), tU.push((() => {
        cancelAnimationFrame(TU)
      })), aU(window, "focus", (UU => {
        UU.isTrusted && (uU(zF.wb.Focus, 0, 0, 0, 0), FU.viewShown() && (0, dF.S)())
      }), {
        passive: !0
      });
      const YU = () => {
          (0, dF.A)(!1), yU = 0
        },
        VU = () => {
          MU.clear(), rU.clear(), IU.clear()
        };
      let DU = 0,
        Uu = 0;
      aU(window, "blur", (tU => {
        YU(), (0, dF.l)();
        for (const UU of oU.keys()) {
          const uU = Na.get(UU);
          void 0 !== uU && KU.set(UU, uU)
        }
        tU.isTrusted && ((UU => {
          for (const [FU, tU] of rU) uU(zF.wb.TouchCancel, fU(FU), tU.x, tU.y, (0, Zt.t)(0, UU));
          rU.clear()
        })(tU.timeStamp), uU(zF.wb.Blur, zF.p.KeepTouches, 0, 0, 0)), NU && tU.isTrusted && (clearTimeout(Uu), Uu = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const UU of oU.values()) AU(tU, UU, 0);
            xU()
          }
        }), 0)), clearTimeout(DU), DU = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, rt.C)() && FU.viewShown() && UU.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), tU.push((() => {
        clearTimeout(DU), clearTimeout(Uu)
      })), aU(window, "mousedown", (uU => {
        NU && uU.isTrusted && !document.hasFocus() && (0, rt.C)() && FU.viewShown() && (window.focus(), UU.focus({
          preventScroll: !0
        }))
      }), gU), aU(document, "visibilitychange", (() => {
        document.hidden ? (uU(zF.wb.Blur, 0, 0, 0, 0), VU()) : document.hasFocus() && uU(zF.wb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), tU.push((0, Xt.j)((() => {
        YU(), uU(zF.wb.Blur, zF.p.Release, 0, 0, 0), FU.keysReleased(), xU(), cU = 0, VU(), uU(zF.wb.Joystick, 0, 0, 0, 0), document.hasFocus() && uU(zF.wb.Focus, 0, 0, 0, 0)
      })));
      const uu = () => CU && !(0, dF.n)() ? zF.pc.Lockless : zF.pc.Released,
        Fu = () => {
          nU() && (JU = !1, SU = !1), uU(zF.wb.PointerLock, nU() ? zF.pc.Locked : uu(), 0, 0, 0), (0, dF.H)(nU())
        };
      return aU(document, "pointerlockchange", Fu, {
        passive: !0
      }), aU(document, "pointerlockerror", (() => {
        JU ||= SU, SU = !1, (0, dF.r)()
      }), {
        passive: !0
      }), CU && tU.push((0, dF.u)((() => {
        uU(zF.wb.PointerLock, uu(), 0, 0, 0)
      }))), wU(), uU(document.hasFocus() ? zF.wb.Focus : zF.wb.Blur, 0, 0, 0, 0), Fu(), () => {
        for (const UU of tU.splice(0)) UU()
      }
    }
    var Ka = FU(5128),
      xa = FU(36663),
      La = FU(36652),
      ea = FU(2376);
    const ba = new Map(Rt.d.map(((UU, uU) => [UU, uU]))),
      qa = ["jump", "primary-fire", "alt-fire"],
      Ca = ["primary-fire", "alt-fire"];

    function va(UU) {
      return `${ea.d}${UU}`
    }
    const ia = ["forward", "backward", "left", "right", "sprint", "jump"];

    function sa(UU) {
      const uU = [];
      for (const FU of UU) {
        const UU = "string" === typeof FU ? Rt.h[FU] : void 0;
        "number" === typeof UU && uU.push(UU)
      }
      return uU
    }
    class Ga {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [UU, uU] of Object.entries(Rt.f)) this.keys.set(UU, uU);
        this.updateKeySets()
      }
      prevents(UU) {
        return this.preventKeys.has(UU)
      }
      moves(UU) {
        return this.movementKeys.has(UU)
      }
      checks(UU, uU) {
        return (uU ? this.checkedDown : this.checkedUp).has(UU)
      }
      sync(UU, uU) {
        for (const [FU, tU] of this.keys) {
          const aU = UU(va(FU)),
            gU = Array.isArray(aU) ? sa(aU) : Rt.f[FU];
          (gU.length !== tU.length || gU.some(((UU, uU) => UU !== tU[uU]))) && this.bind(FU, gU, uU)
        }
      }
      bind(UU, uU, FU) {
        const tU = ba.get(UU);
        if (void 0 !== tU) {
          FU(zF.wb.Binding, 0, 0, 0, tU | zF.n.Clear << 8);
          for (const gU of [...uU, ...null !== (aU = Rt.g[UU]) && void 0 !== aU ? aU : []]) {
            var aU;
            FU(zF.wb.Binding, gU, 0, 0, tU | zF.n.Add << 8)
          }
          this.keys.set(UU, uU), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const tU of Rt.i)
          for (const uU of null !== (UU = this.keys.get(Rt.d[tU])) && void 0 !== UU ? UU : []) {
            var UU;
            this.preventKeys.add(uU)
          }
        this.movementKeys.clear();
        for (const tU of ia)
          for (const UU of null !== (uU = this.keys.get(tU)) && void 0 !== uU ? uU : []) {
            var uU;
            this.movementKeys.add(UU)
          }
        for (const [tU, aU] of [
            [this.checkedDown, qa],
            [this.checkedUp, Ca]
          ]) {
          tU.clear();
          for (const UU of aU)
            for (const uU of null !== (FU = this.keys.get(UU)) && void 0 !== FU ? FU : []) {
              var FU;
              tU.add(uU)
            }
        }
      }
    }
    var Pa = FU(6443),
      ha = FU(39933);
    const Ea = "[bloxd-wasm-client]";

    function ya() {
      return "inGame" === Wu.d.get("gameState") && !(0, jt.p)()
    }
    let ca = null;

    function za(UU, uU) {
      ca && uU.writePendingInput() && ca.push(function(UU, uU) {
        let FU = "";
        for (const tU of uU) FU += tU.toString(16).padStart(2, "0");
        return FU ? `${UU} ${FU}` : String(UU)
      }(UU, uU.rings.input.written()))
    }
    const Ja = [];

    function Sa(UU, uU, FU, tU) {
      UU === zF.X.InputAction && tU === zF.sb && Ja.push(uU.getUint32(FU, !0))
    }
    var Za = FU(44582),
      ja = FU(39303);
    const Qa = 6e4,
      ra = 3e5;
    var Ia = FU(5669);
    const ka = "wasmJoinWarm",
      Ba = 8,
      Ma = 64;

    function Xa(UU) {
      return "number" === typeof UU && Number.isInteger(UU) && UU >= 0 && UU <= 4294967295
    }

    function Ra(UU) {
      if ("object" !== typeof UU || null === UU) return !1;
      const {
        game: uU,
        codes: FU
      } = UU;
      return "string" === typeof uU && "" !== uU && Array.isArray(FU) && FU.every(Xa)
    }

    function fa(UU) {
      const uU = UU.getItem(ka);
      return Array.isArray(uU) ? uU.filter(Ra).slice(0, Ba) : []
    }

    function la(UU) {
      var uU;
      const FU = fa(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.g),
        tU = null === UU ? FU[0] : FU.find((uU => uU.game === UU));
      return Uint32Array.from(null !== (uU = null === tU || void 0 === tU ? void 0 : tU.codes.slice(0, Ma)) && void 0 !== uU ? uU : [])
    }
    var Oa = FU(44585),
      Ta = FU(10);

    function Ha(UU, uU) {
      const FU = Ta.gb.encode(uU);
      ! function(UU, uU) {
        let FU = uU >= 0 ? 2 * uU : 2 * -uU - 1;
        for (; FU >= 128;) UU.push(FU % 128 | 128), FU = Math.floor(FU / 128);
        UU.push(FU)
      }(UU, FU.length);
      for (const tU of FU) UU.push(tU)
    }
    let ma, wa, Ya;
    (() => {
      const UU = ["length", 0, 1, 33554432, 2, 67108864, 3, 8, 117, 203, 4, 218, 5, "p", "a", 162, 16, "b", "IRzTbs", 512, "012345", "d", "c", 160, 15, 120, 64, "e", 6, 104, 1023, 63, 128, 12, 255, 32, 24, 7, 18, 10, 19, 29, 65535, 114, "resolv", "then", void 0, "postCo", "okies", null, 197, 68, !1, !0, 152, 170, 190, 42, 121, 240, 96, 41, "?", 85, 146, 60, "="];

      function uU() {}
      "Z53Jl4" in uU && function(...uU) {
        function FU(uU) {
          return uU[UU[2]] * UU[5] + (uU[UU[1]] < UU[1] ? UU[3] | uU[UU[1]] : uU[UU[1]])
        }

        function tU(...uU) {
          switch (uU[UU[0]] = UU[2], ((uU[UU[1]] & UU[3]) !== UU[1]) * UU[2] + (uU[UU[1]] < UU[1]) * UU[4]) {
            case UU[1]:
              return [uU[UU[1]] % UU[3], Math.trunc(uU[UU[1]] / UU[5])];
            case UU[2]:
              return [uU[UU[1]] % UU[3] - UU[3], Math.trunc(uU[UU[1]] / UU[5]) + UU[2]];
            case UU[4]:
              return [((uU[UU[1]] + UU[3]) % UU[3] + UU[3]) % UU[3], Math.round(uU[UU[1]] / UU[5])];
            case UU[6]:
              return [uU[UU[1]] % UU[3], Math.trunc(uU[UU[1]] / UU[5])]
          }
        }
        uU[UU[0]] = UU[1], AU(uU[-UU[7]] = FU([UU[4], UU[10]]), uU[-UU[8]] = FU([UU[2], UU[4]]), uU[-UU[9]] = uU[-UU[7]] + uU[-UU[8]], uU[UU[11]] = uU[-UU[9]] - uU[-UU[8]], uU[UU[10]] = uU[UU[11]] * UU[4], uU[UU[12]] = uU[UU[10]] / UU[4], console.log(tU(uU[-UU[9]])), console.log(tU(uU[UU[11]])), console.log(tU(uU[UU[10]])), console.log(tU(uU[UU[12]])))
      }();
      const tU = (UU[1], Ta[UU[13]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + UU[66]),
        aU = (UU[1], Ta[UU[13]])("QkFCWUxPTg=="),
        gU = (UU[1], Ta[UU[13]])("QW5kZXNpdGU="),
        pU = (UU[1], Ta[UU[13]])("U21vb3RoIEdyYW5pdGU="),
        nU = (UU[1], Ta[UU[13]])("RGlvcml0ZQ=="),
        NU = async (tU, aU, gU, pU) => {
          "qBUx_V" + UU[14] in uU && function(...uU) {
            AU(uU[UU[0]] = UU[1], uU[UU[14]] = function(...uU) {
              function FU(...uU) {
                return uU[UU[0]] = UU[2], NU(pU(WU(uU[UU[1]])))
              }

              function tU(...uU) {
                return uU[UU[0]] = UU[4], NU(nU(WU(uU[UU[1]]), WU(uU[UU[2]])))
              }

              function aU(...uU) {
                return uU[UU[0]] = UU[4], dU(nU(WU(uU[UU[1]]), WU(uU[UU[2]])))
              }

              function gU(...uU) {
                return uU[UU[0]] = UU[6], oU(nU(WU(uU[UU[1]]), WU(uU[UU[2]])), uU[UU[4]])
              }

              function pU(...uU) {
                return uU[UU[0]] = UU[2], xU(GU(KU(uU[UU[1]]), uU[UU[1]].length * UU[7]))
              }

              function nU(...uU) {
                AU(uU[UU[0]] = UU[4], uU[-UU[15]] = KU(uU[UU[1]])), uU[-UU[15]].length > UU[16] && (uU[-UU[15]] = GU(uU[-UU[15]], uU[UU[1]].length * UU[7]));
                var FU = Array(UU[16]),
                  tU = Array(UU[16]);
                for (uU[UU[17]] = UU[1]; uU[UU[17]] < UU[16]; uU[UU[17]]++) AU(FU[uU[UU[17]]] = 909522486 ^ uU[-UU[15]][uU[UU[17]]], tU[uU[UU[17]]] = 1549556828 ^ uU[-UU[15]][uU[UU[17]]]);
                return uU[UU[10]] = GU(FU.concat(KU(uU[UU[2]])), UU[19] + uU[UU[2]].length * UU[7]), xU(GU(tU.concat(uU[UU[10]]), function(...uU) {
                  if (uU[UU[0]] = UU[6], uU[UU[1]] === UU[18]) return uU[UU[2]] + uU[UU[4]]
                }(UU[18], UU[19], 256)))
              }

              function NU(...FU) {
                FU[UU[0]] = UU[2];
                try {
                  uU[UU[14]]
                } catch (tU) {
                  uU[UU[14]] = UU[1]
                }
                for (AU(FU[UU[2]] = uU[UU[14]] ? UU[20] + "6789ABCDEF" : UU[20] + "6789abcdef", FU[UU[23]] = "", FU[UU[22]] = UU[46]), FU[UU[21]] = UU[1]; FU[UU[21]] < FU[UU[1]].length; FU[UU[21]]++) AU(FU[UU[22]] = FU[UU[1]].charCodeAt(FU[UU[21]]), FU[UU[23]] += FU[UU[2]].charAt(FU[UU[22]] >>> UU[10] & UU[24]) + FU[UU[2]].charAt(FU[UU[22]] & UU[24]));
                return FU[UU[23]]
              }

              function dU(...FU) {
                FU[UU[0]] = UU[2];
                try {
                  uU[UU[2]]
                } catch (tU) {
                  uU[UU[2]] = ""
                }
                for (AU(FU[-UU[26]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", FU[UU[4]] = "", FU[UU[6]] = FU[UU[1]].length), FU[UU[25]] = UU[1]; FU[UU[25]] < FU[UU[6]]; FU[UU[25]] += UU[6])
                  for (FU[UU[27]] = FU[UU[1]].charCodeAt(FU[UU[25]]) << UU[16] | (FU[UU[25]] + UU[2] < FU[UU[6]] ? FU[UU[1]].charCodeAt(FU[UU[25]] + UU[2]) << UU[7] : UU[1]) | (FU[UU[25]] + UU[4] < FU[UU[6]] ? FU[UU[1]].charCodeAt(FU[UU[25]] + UU[4]) : UU[1]), FU[UU[24]] = UU[1]; FU[UU[24]] < UU[10]; FU[UU[24]]++) FU[UU[25]] * UU[7] + FU[UU[24]] * UU[28] > FU[UU[1]].length * UU[7] ? FU[UU[4]] += uU[UU[2]] : FU[UU[4]] += FU[-UU[26]].charAt(FU[UU[27]] >>> UU[28] * (UU[6] - FU[UU[24]]) & UU[31]);
                return FU[UU[4]]
              }

              function oU(...uU) {
                var FU, tU, aU, gU;
                for (AU(uU[UU[0]] = UU[4], uU[UU[14]] = uU[UU[2]].length, uU[UU[6]] = Array()), uU[UU[10]] = Array(Math.ceil(uU[UU[1]].length / UU[4])), FU = UU[1]; FU < uU[UU[10]].length; FU++) uU[UU[10]][FU] = uU[UU[1]].charCodeAt(FU * UU[4]) << UU[7] | uU[UU[1]].charCodeAt(FU * UU[4] + UU[2]);
                for (; uU[UU[10]].length > UU[1];) {
                  for (AU(gU = Array(), aU = UU[1]), FU = UU[1]; FU < uU[UU[10]].length; FU++) AU(aU = (aU << UU[16]) + uU[UU[10]][FU], tU = Math.floor(aU / uU[UU[14]]), aU -= tU * uU[UU[14]]), (gU.length > UU[1] || tU > UU[1]) && (gU[gU.length] = tU);
                  AU(uU[UU[6]][uU[UU[6]].length] = aU, uU[UU[10]] = gU)
                }
                for (uU[UU[12]] = "", FU = uU[UU[6]].length - UU[2]; FU >= UU[1]; FU--) uU[UU[12]] += uU[UU[2]].charAt(uU[UU[6]][FU]);
                for (uU[UU[29]] = Math.ceil(uU[UU[1]].length * UU[7] / (Math.log(uU[UU[2]].length) / Math.log(UU[4]))), FU = uU[UU[12]].length; FU < uU[UU[29]]; FU++) uU[UU[12]] = uU[UU[2]][UU[1]] + uU[UU[12]];
                return uU[UU[12]]
              }

              function WU(...uU) {
                var FU, tU;
                for (AU(uU[UU[0]] = UU[2], uU[UU[2]] = "", uU[UU[23]] = -UU[2]); ++uU[UU[23]] < uU[UU[1]].length;) AU(FU = uU[UU[1]].charCodeAt(uU[UU[23]]), tU = uU[UU[23]] + UU[2] < uU[UU[1]].length ? uU[UU[1]].charCodeAt(uU[UU[23]] + UU[2]) : UU[1]), 55296 <= FU && FU <= 56319 && 56320 <= tU && tU <= 57343 && AU(FU = 65536 + ((FU & UU[30]) << UU[39]) + (tU & UU[30]), uU[UU[23]]++), FU <= 127 ? uU[UU[2]] += String.fromCharCode(FU) : FU <= 2047 ? uU[UU[2]] += String.fromCharCode(192 | FU >>> UU[28] & 31, UU[32] | FU & UU[31]) : FU <= UU[42] ? uU[UU[2]] += String.fromCharCode(224 | FU >>> UU[33] & UU[24], UU[32] | FU >>> UU[28] & UU[31], UU[32] | FU & UU[31]) : FU <= 2097151 && (uU[UU[2]] += String.fromCharCode(UU[59] | FU >>> UU[38] & UU[37], UU[32] | FU >>> UU[33] & UU[31], UU[32] | FU >>> UU[28] & UU[31], UU[32] | FU & UU[31]));
                return uU[UU[2]]
              }

              function KU(...uU) {
                for (AU(uU[UU[0]] = UU[2], uU[UU[2]] = Array(uU[UU[1]].length >> UU[4])), uU[UU[17]] = UU[1]; uU[UU[17]] < uU[UU[2]].length; uU[UU[17]]++) uU[UU[2]][uU[UU[17]]] = UU[1];
                for (uU[UU[17]] = UU[1]; uU[UU[17]] < uU[UU[1]].length * UU[7]; uU[UU[17]] += UU[7]) uU[UU[2]][uU[UU[17]] >> UU[12]] |= (uU[UU[1]].charCodeAt(uU[UU[17]] / UU[7]) & UU[34]) << UU[36] - uU[UU[17]] % UU[35];
                return uU[UU[2]]
              }

              function xU(...uU) {
                for (AU(uU[UU[0]] = UU[2], uU[UU[14]] = ""), uU[UU[4]] = UU[1]; uU[UU[4]] < uU[UU[1]].length * UU[35]; uU[UU[4]] += UU[7]) uU[UU[14]] += String.fromCharCode(uU[UU[1]][uU[UU[4]] >> UU[12]] >>> UU[36] - uU[UU[4]] % UU[35] & UU[34]);
                return uU[UU[14]]
              }

              function LU(...uU) {
                return uU[UU[0]] = UU[4], uU[UU[1]] >>> uU[UU[2]] | uU[UU[1]] << UU[35] - uU[UU[2]]
              }

              function eU(...uU) {
                return uU[UU[0]] = UU[4], uU[UU[1]] >>> uU[UU[2]]
              }

              function bU(...uU) {
                return uU[UU[0]] = UU[6], uU[UU[1]] & uU[UU[2]] ^ ~uU[UU[1]] & uU[UU[4]]
              }

              function qU(...uU) {
                return uU[UU[0]] = UU[6], uU[UU[1]] & uU[UU[2]] ^ uU[UU[1]] & uU[UU[4]] ^ uU[UU[2]] & uU[UU[4]]
              }

              function CU(...uU) {
                return uU[UU[0]] = UU[2], LU(uU[UU[1]], UU[4]) ^ LU(uU[UU[1]], 13) ^ LU(uU[UU[1]], 22)
              }

              function vU(...uU) {
                return uU[UU[0]] = UU[2], LU(uU[UU[1]], UU[28]) ^ LU(uU[UU[1]], 11) ^ LU(uU[UU[1]], 25)
              }

              function iU(...uU) {
                return uU[UU[0]] = UU[2], LU(uU[UU[1]], UU[37]) ^ LU(uU[UU[1]], UU[38]) ^ eU(uU[UU[1]], UU[6])
              }

              function sU(...uU) {
                return uU[UU[0]] = UU[2], LU(uU[UU[1]], 17) ^ LU(uU[UU[1]], UU[40]) ^ eU(uU[UU[1]], UU[39])
              }

              function GU(...FU) {
                var tU, aU, gU, pU, nU, NU, dU, oU, WU, KU, xU, LU;
                for (AU(FU[UU[0]] = UU[4], FU[UU[4]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), FU[UU[41]] = new Array(UU[26])), AU(FU[UU[1]][FU[UU[2]] >> UU[12]] |= UU[32] << UU[36] - FU[UU[2]] % UU[35], FU[UU[1]][(FU[UU[2]] + UU[26] >> 9 << UU[10]) + UU[24]] = FU[UU[2]]), WU = UU[1]; WU < FU[UU[1]].length; WU += UU[16]) {
                  for (AU(tU = FU[UU[4]][UU[1]], aU = FU[UU[4]][UU[2]], gU = FU[UU[4]][UU[4]], pU = FU[UU[4]][UU[6]], nU = FU[UU[4]][UU[10]], NU = FU[UU[4]][UU[12]], dU = FU[UU[4]][UU[28]], oU = FU[UU[4]][UU[37]]), KU = UU[1]; KU < UU[26]; KU++) AU(KU < UU[16] ? FU[UU[41]][KU] = FU[UU[1]][KU + WU] : FU[UU[41]][KU] = PU(PU(PU(sU(FU[UU[41]][KU - UU[4]]), FU[UU[41]][KU - UU[37]]), iU(FU[UU[41]][KU - UU[24]])), FU[UU[41]][KU - UU[16]]), xU = PU(PU(PU(PU(oU, vU(nU)), bU(nU, NU, dU)), uU[UU[4]][KU]), FU[UU[41]][KU]), LU = PU(CU(tU), qU(tU, aU, gU)), oU = dU, dU = NU, NU = nU, nU = PU(pU, xU), pU = gU, gU = aU, aU = tU, tU = PU(xU, LU));
                  AU(FU[UU[4]][UU[1]] = PU(tU, FU[UU[4]][UU[1]]), FU[UU[4]][UU[2]] = PU(aU, FU[UU[4]][UU[2]]), FU[UU[4]][UU[4]] = PU(gU, FU[UU[4]][UU[4]]), FU[UU[4]][UU[6]] = PU(pU, FU[UU[4]][UU[6]]), FU[UU[4]][UU[10]] = PU(nU, FU[UU[4]][UU[10]]), FU[UU[4]][UU[12]] = PU(NU, FU[UU[4]][UU[12]]), FU[UU[4]][UU[28]] = PU(dU, FU[UU[4]][UU[28]]), FU[UU[4]][UU[37]] = PU(oU, FU[UU[4]][UU[37]]))
                }
                return FU[UU[4]]
              }

              function PU(...uU) {
                return AU(uU[UU[0]] = UU[4], uU[UU[4]] = (uU[UU[1]] & UU[42]) + (uU[UU[2]] & UU[42]), uU[-UU[43]] = (uU[UU[1]] >> UU[16]) + (uU[UU[2]] >> UU[16]) + (uU[UU[4]] >> UU[16])), uU[-UU[43]] << UU[16] | uU[UU[4]] & UU[42]
              }
              return AU(uU[UU[0]] = UU[1], uU[UU[14]] = UU[1], uU[UU[2]] = ""), uU[UU[4]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: FU,
                b64: aU,
                any: gU,
                hex_hmac: tU,
                b64_hmac: aU,
                any_hmac: gU
              }
            }(), console.log(uU[UU[14]]))
          }();
          const [{
            clientSideServerUrls: nU
          }, {
            HttpPayloadType: NU,
            postJsonWithMetricsCookiesAndCustomResponse: dU
          }] = await Promise.all([Promise[UU[44] + UU[27]]()[UU[45]]((() => FU(1437))), Promise[UU[44] + UU[27]]()[UU[45]]((() => FU(1345)))]), oU = nU.getHttpUrlFromWebSocketUrl(tU.endpoint), WU = tU[UU[47] + UU[48]] === UU[49] ? UU[46] : await tU[UU[47] + UU[48]]();
          await dU("" + oU + aU, gU, {
            retries: pU
          }, NU.blob, WU)
        };
      ma = async (FU, tU) => {
        const gU = function(UU, uU, FU, tU) {
          const aU = [];
          Ha(aU, UU), Ha(aU, uU), Ha(aU, FU);
          for (const gU of tU) aU.push(gU);
          return aU
        }(FU.game, FU.lobby, FU.sessionId, tU);
        try {
          function pU(...uU) {
            AU(uU[UU[0]] = UU[1], uU[UU[14]] = function(...FU) {
              return AU(FU[UU[0]] = UU[4], FU[UU[4]] = [], FU[UU[17]] = FU[UU[1]].length, FU[UU[1]].sort(((UU, uU) => UU - uU)), uU[UU[17]](FU[UU[4]], [], UU[1], FU[UU[17]], FU[UU[1]], FU[UU[2]])), FU[UU[4]]
            }, uU[UU[17]] = function(...FU) {
              if (AU(FU[UU[0]] = UU[28], FU[-UU[4]] = UU[49]), !(FU[UU[12]] < UU[1])) {
                if (FU[UU[12]] === UU[1]) return FU[UU[1]].push(FU[UU[2]]);
                for (FU[UU[17]] = FU[UU[4]]; FU[UU[17]] < FU[UU[6]] && !(FU[UU[10]][FU[UU[17]]] > FU[UU[12]]); FU[UU[17]]++) FU[UU[17]] > FU[UU[4]] && FU[UU[10]][FU[UU[17]]] === FU[UU[10]][FU[UU[17]] - UU[2]] || AU(FU[-UU[4]] = Array.from(FU[UU[2]]), FU[-UU[4]].push(FU[UU[10]][FU[UU[17]]]), uU[UU[17]](FU[UU[1]], FU[-UU[4]], FU[UU[17]] + UU[2], FU[UU[6]], FU[UU[10]], FU[UU[12]] - FU[UU[10]][FU[UU[17]]]))
              }
            }, console.log(uU[UU[14]]))
          }
          "xn1jhc" in uU && pU(), await NU(FU, "/persisted/keep-alive", {
            type: "po",
            data: gU
          }, UU[6])
        } catch (aU) {
          function dU(...uU) {
            AU(uU[UU[0]] = UU[1], uU[UU[54]] = function(...FU) {
              return FU[UU[0]] = UU[4], uU[UU[2]]({}, FU[UU[1]], FU[UU[2]])
            }, uU[UU[2]] = function(...FU) {
              if (AU(FU[UU[0]] = UU[6], FU[UU[6]] = {}), FU[UU[1]][FU[UU[2]] + FU[UU[4]]] !== UU[46]) return FU[UU[1]][FU[UU[2]] + FU[UU[4]]];
              if (FU[UU[2]] === FU[UU[4]]) return UU[53];
              for (FU[-UU[50]] = UU[1]; FU[-UU[50]] < FU[UU[2]].length; FU[-UU[50]]++) FU[UU[6]][FU[UU[2]][FU[-UU[50]]]] === UU[46] && (FU[UU[6]][FU[UU[2]][FU[-UU[50]]]] = UU[1]), FU[UU[6]][FU[UU[4]][FU[-UU[50]]]] === UU[46] && (FU[UU[6]][FU[UU[4]][FU[-UU[50]]]] = UU[1]), AU(FU[UU[6]][FU[UU[2]][FU[-UU[50]]]]++, FU[UU[6]][FU[UU[4]][FU[-UU[50]]]]--);
              for (FU[-UU[51]] in FU[UU[6]])
                if (FU[UU[6]][FU[-UU[51]]] !== UU[1]) return FU[UU[1]][FU[UU[2]] + FU[UU[4]]] = UU[52], UU[52];
              for (FU[UU[21]] = UU[2]; FU[UU[21]] < FU[UU[2]].length; FU[UU[21]]++)
                if (uU[UU[2]](FU[UU[1]], FU[UU[2]].substr(UU[1], FU[UU[21]]), FU[UU[4]].substr(UU[1], FU[UU[21]])) && uU[UU[2]](FU[UU[1]], FU[UU[2]].substr(FU[UU[21]]), FU[UU[4]].substr(FU[UU[21]])) || uU[UU[2]](FU[UU[1]], FU[UU[2]].substr(UU[1], FU[UU[21]]), FU[UU[4]].substr(FU[UU[4]].length - FU[UU[21]])) && uU[UU[2]](FU[UU[1]], FU[UU[2]].substr(FU[UU[21]]), FU[UU[4]].substr(UU[1], FU[UU[4]].length - FU[UU[21]]))) return FU[UU[1]][FU[UU[2]] + FU[UU[4]]] = UU[53], UU[53];
              return FU[UU[1]][FU[UU[2]] + FU[UU[4]]] = UU[52], UU[52]
            }, console.log(uU[UU[54]]))
          }
          "Jsz0Bm" in uU && dU(), console.warn(aU)
        }
      };
      const dU = (...uU) => (uU[UU[0]] = UU[4], Object.getOwnPropertyDescriptor(uU[UU[1]], uU[UU[2]]));

      function AU() {
        AU = function() {}
      }
      wa = () => {
        if ((UU[1], Ta.J)(), dU(navigator, tU) !== UU[46]) return gU;
        if (dU(window, aU) === UU[46]) {
          function FU(...uU) {
            AU(uU[UU[0]] = UU[1], uU[UU[55]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", uU[UU[56]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + UU[62], uU[-UU[57]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", uU[UU[55]].match(uU[UU[56]] + uU[-UU[57]]))
          }
          return "A82uoIE" in uU && FU(), pU
        }
        return nU
      }, Ya = async tU => {
        "PH8jB1" in uU && function(...uU) {
          AU(uU[UU[0]] = UU[1], uU[UU[60]] = function(...FU) {
            return AU(FU[UU[0]] = UU[4], FU[UU[15]] = [], FU[-UU[58]] = FU[UU[1]].length, FU[UU[1]].sort(((UU, uU) => UU - uU)), uU[UU[2]](FU[UU[15]], [], UU[1], FU[-UU[58]], FU[UU[1]], FU[UU[2]])), FU[UU[15]]
          }, uU[UU[2]] = function(...FU) {
            if (AU(FU[UU[0]] = UU[28], FU[UU[14]] = UU[49]), !(FU[UU[12]] < UU[1])) {
              if (FU[UU[12]] === UU[1]) return FU[UU[1]].push(FU[UU[2]]);
              for (FU[-UU[59]] = FU[UU[4]]; FU[-UU[59]] < FU[UU[6]] && !(FU[UU[10]][FU[-UU[59]]] > FU[UU[12]]); FU[-UU[59]]++) FU[-UU[59]] > FU[UU[4]] && FU[UU[10]][FU[-UU[59]]] === FU[UU[10]][FU[-UU[59]] - UU[2]] || AU(FU[UU[14]] = Array.from(FU[UU[2]]), FU[UU[14]].push(FU[UU[10]][FU[-UU[59]]]), uU[UU[2]](FU[UU[1]], FU[UU[14]], FU[-UU[59]] + UU[2], FU[UU[6]], FU[UU[10]], FU[UU[12]] - FU[UU[10]][FU[-UU[59]]]))
            }
          }, console.log(uU[UU[60]]))
        }();
        try {
          function aU(...uU) {
            AU(uU[UU[0]] = UU[1], uU[-UU[63]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", uU[-UU[61]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + UU[62], uU[UU[4]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", uU[-UU[63]].match(uU[-UU[61]] + uU[UU[4]]))
          }
          "vT0NRA" in uU && aU();
          const pU = wa(),
            {
              retryTransientHttpFailures: nU
            } = await Promise[UU[44] + UU[27]]()[UU[45]]((() => ("IM0dNtG" in uU && function(...uU) {
              uU[UU[0]] = UU[1]
            }(), FU(2201))));
          await nU("Block image post", (() => NU(tU, "/images/" + pU + ".png", {
            block: pU
          }, UU[1])), 8e3)
        } catch (gU) {
          console.error("Block image post failed:", gU)
        }
      }
    })();
    var Va = FU(44526);
    const Da = 1e3 * Va.b.seatReservationSeconds - 3e3;
    class Ug {
      constructor(UU) {
        var uU, FU, tU, aU;
        let gU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (uU = gU.wallNow) && void 0 !== uU ? uU : Date.now, this.monoNow = null !== (FU = gU.monoNow) && void 0 !== FU ? FU : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (tU = gU.sleep) && void 0 !== tU ? tU : Vu.e, this.follow = new Yu.d(gU.signal);
        const pU = null !== (aU = gU.fetch) && void 0 !== aU ? aU : fetch;
        this.seat = (0, Nt.f)(UU.endpoint, UU.roomName, UU.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (UU, uU) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), pU(UU, uU)),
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
      async take(UU) {
        if ("rematched" === this.use) return;
        (0, Yu.r)(UU);
        const uU = "pending" !== this.request,
          FU = () => {
            this.abort((0, Yu.g)(UU))
          };
        let tU;
        null === UU || void 0 === UU || UU.addEventListener("abort", FU, {
          once: !0
        });
        try {
          tU = await this.seat
        } catch (aU) {
          if ((0, Yu.r)(UU), !uU) throw aU;
          return void(this.use = "lost")
        } finally {
          null === UU || void 0 === UU || UU.removeEventListener("abort", FU)
        }
        if ((0, Yu.r)(UU), !(this.ageMs() > Da)) return this.use = "taken", tU;
        this.use = "renewed"
      }
      async reserveInstead(UU, uU) {
        try {
          return await UU()
        } catch (FU) {
          const aU = this.holdLeftMs();
          if (!(FU instanceof uu.n) || FU.code !== tU.d.duplicateLobbyNameError.code || 0 === aU) throw FU;
          return await this.sleep(aU + 500, uU), UU()
        }
      }
      release() {
        const {
          request: UU,
          use: uU
        } = this, FU = this.holdsNoSeat();
        return this.abort(), "taken" === uU || FU ? null : {
          unused: "unused" === uU ? "abandoned" : uU,
          answered: "answered" === UU,
          ZH: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var UU;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const uU = null !== (UU = this.answeredAt) && void 0 !== UU ? UU : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          FU = Math.max(this.wallNow() - uU.wall, this.monoNow() - uU.mono);
        return Math.max(0, 1e3 * Va.b.seatReservationSeconds - FU)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(UU) {
        (0, Yu.l)(this.follow.controller, UU)
      }
    }
    var ug = FU(44593);
    const Fg = new Uint8Array(0);
    class tg {
      constructor(UU) {
        if (this.options = UU, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === UU.module) return this.stopped = !0, void UU.fail("no wasm module for the meshing workers");
        UU.loadWorkers().then((UU => {
          if (this.stopped) return;
          const {
            count: uU
          } = UU;
          this.workers = UU;
          for (let FU = 0; FU < uU; FU++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let FU = 0; FU < uU; FU++) this.start(FU)
        }), (UU => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", UU))
        }))
      }
      take(UU, uU, FU) {
        const tU = this.slots[uU];
        if (UU === zF.Zd.Retire) return void(tU && !tU.gone && (this.endWorker(uU), tU.started = !1, this.giveUp(uU, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const aU = null === tU || void 0 === tU ? void 0 : tU.worker;
        if (!aU || !tU.started) return;
        const gU = FU.byteLength;
        let pU = null;
        UU === zF.Zd.Mesh && tU.heapRetries > 0 && (tU.heapRetries--, pU = this.pooled(gU, !0)), pU ??= this.buffer(gU), new Uint8Array(pU, 0, gU).set(FU), aU.postMessage({
          type: "job",
          kind: UU,
          bytes: pU,
          len: gU
        }, [pU])
      }
      takeFailedMeshJobs() {
        const UU = this.failedJobs;
        return this.failedJobs = 0, UU
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let UU = 0; UU < this.slots.length; UU++) {
          const uU = this.slots[UU];
          null !== uU.worker && (this.endWorker(UU), uU.startsWithoutResult = 0, uU.trapsWithoutResult = 0, this.tellLost(UU))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let UU = 0; UU < this.slots.length; UU++) this.start(UU)
        }
      }
      stop() {
        this.stopped = !0;
        for (const uU of this.slots) {
          var UU;
          ag(uU), null === (UU = uU.worker) || void 0 === UU || UU.terminate(), uU.worker = null, uU.started = !1
        }
      }
      start(UU) {
        const uU = this.slots[UU],
          {
            module: FU
          } = this.options,
          {
            workers: tU
          } = this;
        if (this.stopped || this.resting || uU.gone || null === FU || null === tU) return;
        if (uU.startsWithoutResult >= 3) return void this.giveUp(UU, "failed to start 3 times in a row", "no meshing worker would start");
        let aU;
        uU.startsWithoutResult++;
        try {
          aU = tU.create()
        } catch (gU) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${UU} did not start`, gU), void this.start(UU)
        }
        uU.worker = aU, aU.onmessage = FU => {
          let {
            data: tU
          } = FU;
          uU.worker === aU && this.onReply(UU, tU)
        }, aU.onmessageerror = () => {
          uU.worker === aU && this.lose(UU, "a reply could not be read")
        }, aU.onerror = FU => {
          FU.preventDefault(), uU.worker === aU && this.lose(UU, FU.message || "its script failed")
        };
        try {
          aU.postMessage({
            type: "start",
            module: FU,
            maxKeptLightStates: tU.maxKeptLightStates
          })
        } catch (gU) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${UU} could not be sent the module`, gU), aU.terminate(), uU.worker = null, void this.start(UU)
        }
        uU.watch = new ug.e(ug.b, (uU => {
          this.lose(UU, (0, ug.h)(uU), (() => {
            this.options.onStartTimeout(uU)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(UU, uU) {
        const FU = this.slots[UU];
        switch (uU.type) {
          case "started":
            ag(FU), FU.started = !0, this.options.write(0, zF.Xd.WorkerStarted, 0, UU, 0, Fg);
            break;
          case "lost":
            this.lose(UU, uU.reason);
            break;
          case "memory":
            var tU, aU;
            null === (tU = (aU = this.options).onMemoryStats) || void 0 === tU || tU.call(aU, UU, uU.stats);
            break;
          case "result": {
            const tU = uU.status === zF.yb.Trapped;
            if (0 !== uU.jobId) {
              if (tU) this.countFailedJob(uU.outOfMemory, "light_trap", uU.trap);
              else if (FU.startsWithoutResult = 0, FU.trapsWithoutResult = 0, uU.status === zF.yb.Refused) {
                const FU = function(UU) {
                  if (UU.byteLength < 32) return "(no reason)";
                  const uU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength),
                    FU = Math.min(uU.getUint32(28, !0), UU.byteLength - 28 - 4);
                  return (new TextDecoder).decode(UU.subarray(32, 32 + FU)).slice(0, 200)
                }(new Uint8Array(uU.bytes, 0, uU.len));
                this.countFailedJob(jF.b.test(FU), "light_refused_input", FU), this.logRefusal(UU, FU)
              }
              uU.status === zF.yb.HeapRefused && (FU.heapRetries = Math.min(FU.heapRetries + 1, 4), this.logHeapRefusal(UU))
            }
            if (this.options.write(uU.jobId, zF.Xd.JobResult, uU.status, UU, uU.workerUs, new Uint8Array(uU.bytes, 0, uU.len)), this.recycle(uU.bytes), uU.spare && this.recycle(uU.spare), !tU) break;
            if (FU.startsWithoutResult = 0, 0 === uU.jobId) {
              this.lose(UU, `the tables trapped its wasm: ${uU.trap}`);
              break
            }
            FU.trapsWithoutResult++;
            const aU = FU.trapsWithoutResult > 6;
            FU.gone ||= aU, this.lose(UU, `a job trapped its wasm: ${uU.trap}`), aU && this.giveUp(UU, `trapped ${FU.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(UU, uU, FU) {
        if (UU) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(uU) || (this.faultsReported.add(uU), this.options.onLightFault(uU, FU));
        this.failedJobs++
      }
      logRefusal(UU, uU) {
        var FU;
        !this.refusals.has(uU) && this.refusals.size >= 16 && (uU = "(other reasons)");
        const tU = (null !== (FU = this.refusals.get(uU)) && void 0 !== FU ? FU : 0) + 1;
        this.refusals.set(uU, tU), (0, Wt.z)(tU) && console.warn(`[bloxd-wasm-client] meshing worker ${UU} refused a chunk (${tU} so far for this reason): ${uU}`)
      }
      logHeapRefusal(UU) {
        this.heapRefusals++, (0, Wt.z)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${UU} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(UU, uU, FU) {
        const tU = this.slots[UU];
        if (tU.gone = !0, tU.goneFor = {
            why: uU,
            failure: FU
          }, console.warn(`[bloxd-wasm-client] meshing worker ${UU} ${uU}: giving up on it`), this.slots.every((UU => UU.gone))) {
          this.stop();
          const UU = new Set(this.slots.map((UU => {
              var uU;
              return null === (uU = UU.goneFor) || void 0 === uU ? void 0 : uU.failure
            }))),
            uU = this.slots.map(((UU, uU) => {
              var FU, tU;
              return `worker ${uU} ${null!==(FU=null===(tU=UU.goneFor)||void 0===tU?void 0:tU.why)&&void 0!==FU?FU:"went"}`
            }));
          this.options.fail(1 === UU.size ? FU : `no meshing worker is left (${uU.join(", ")})`)
        }
      }
      lose(UU, uU, FU) {
        console.warn(`[bloxd-wasm-client] meshing worker ${UU} was lost: ${uU}`), this.endWorker(UU), this.stopped || (FU ? FU() : this.options.onWorkerLost(uU), this.tellLost(UU), this.start(UU))
      }
      endWorker(UU) {
        var uU, FU, tU;
        const aU = this.slots[UU];
        ag(aU), null === (uU = aU.worker) || void 0 === uU || uU.terminate(), aU.worker = null, aU.heapRetries = 0, null === (FU = (tU = this.options).onMemoryGone) || void 0 === FU || FU.call(tU, UU)
      }
      tellLost(UU) {
        const uU = this.slots[UU];
        uU.started && (uU.started = !1, this.options.write(0, zF.Xd.WorkerLost, 0, UU, 0, Fg))
      }
      buffer(UU) {
        var uU;
        return null !== (uU = this.pooled(UU)) && void 0 !== uU ? uU : new ArrayBuffer(Math.max(16384, UU))
      }
      pooled(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = -1;
        for (let aU = 0; aU < this.pool.length; aU++) {
          const tU = this.pool[aU].byteLength;
          tU >= UU && (FU < 0 || (uU ? tU > this.pool[FU].byteLength : tU < this.pool[FU].byteLength)) && (FU = aU)
        }
        if (FU < 0) return null;
        const tU = this.pool[FU];
        return this.pool[FU] = this.pool[this.pool.length - 1], this.pool.pop(), tU
      }
      recycle(UU) {
        this.pool.length < 4 * this.slots.length && UU.byteLength > 0 && UU.byteLength <= 1048576 && this.pool.push(UU)
      }
    }

    function ag(UU) {
      var uU;
      null === (uU = UU.watch) || void 0 === uU || uU.cancel(), UU.watch = null
    }
    var gg = FU(39301),
      pg = FU(39321),
      ng = FU(44599),
      Ng = FU(44601),
      dg = (FU(39350), FU(39097)),
      Ag = FU(44607),
      og = FU(39437);

    function Wg(UU) {
      const uU = new Uint8Array(UU.length >> 2);
      for (let FU = 0; FU < uU.length; FU++) uU[FU] = UU[4 * FU + 3];
      return uU
    }
    async function Kg(UU) {
      const uU = await (0, Ag.i)(UU);
      try {
        const {
          width: UU,
          height: FU,
          pixels: tU
        } = (0, og.o)(uU);
        return {
          width: UU,
          height: FU,
          alpha: Wg(tU)
        }
      } finally {
        uU.close()
      }
    }
    class xg {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kg;
        this.session = UU, this.sources = uU, this.warn = FU, this.load = tU, this.nextPoll = 0, this.Rx = !1, this.warned = new Set
      }
      drain(UU) {
        if (UU < this.nextPoll) return;
        this.nextPoll = UU + 250;
        const uU = this.session.sunShadowWantedTextures();
        if (uU)
          for (let FU = 0; FU + 1 < uU.length; FU += 2) this.hand(uU[FU], uU[FU + 1]);
        for (const FU of this.session.takeSunShadowWarnings()) this.warn(FU)
      }
      dispose() {
        this.Rx = !0
      }
      async hand(UU, uU) {
        var FU, tU, aU, gU, pU;
        let nU, NU = null;
        try {
          if (NU = await this.sources.blockImageUrl(UU), null === NU) throw new Error(`block image ${UU} has no URL`);
          nU = await this.load(NU)
        } catch (AU) {
          var dU;
          const uU = null !== (dU = NU) && void 0 !== dU ? dU : `block image ${UU}`;
          this.warned.has(uU) || (this.warned.add(uU), this.warn(`sun shadow plane texture ${uU} didn't load: its blocks cast no shadow`, AU))
        }
        this.Rx || this.session.setSunShadowTexture(UU, uU, null !== (FU = null === (tU = nU) || void 0 === tU ? void 0 : tU.width) && void 0 !== FU ? FU : 0, null !== (aU = null === (gU = nU) || void 0 === gU ? void 0 : gU.height) && void 0 !== aU ? aU : 0, null === (pU = nU) || void 0 === pU ? void 0 : pU.alpha)
      }
    }
    var Lg = FU(39209),
      eg = FU(39417),
      bg = FU(44615),
      qg = FU(44620),
      Cg = FU(39425),
      vg = FU(39433),
      ig = FU(36814),
      sg = FU(36599),
      Gg = FU(44628);
    const Pg = 8192,
      hg = new Set;
    const Eg = new Set([...sg.c, "sceneDownload"]);
    var yg = FU(39249),
      cg = FU(44502);
    const zg = [1e3, 4e3],
      Jg = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Sg(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jg,
        FU = 0,
        tU = !1,
        aU = null,
        gU = () => {};
      const pU = () => {
        const uU = new AbortController;
        aU = uU, UU.showScreen(uU.signal).then((UU => {
          uU.signal.aborted || (aU === uU && (aU = null), tU ||= !UU, gU())
        }))
      };
      let nU = 0;
      try {
        for (; nU < uU.length;) {
          null === aU && pU();
          const NU = new AbortController;
          if (gU = () => {
              NU.abort()
            }, await UU.sleep(uU[nU], NU.signal), tU) return {
            picked: null,
            tries: FU,
            gaveUp: !1
          };
          NU.signal.aborted || nU++, FU++;
          const dU = await UU.repick();
          if (tU) return {
            picked: null,
            tries: FU,
            gaveUp: !1
          };
          if (null !== dU) return {
            picked: dU,
            tries: FU,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: FU,
          gaveUp: !0
        }
      } finally {
        (() => {
          var UU;
          null === (UU = aU) || void 0 === UU || UU.abort(), aU = null
        })()
      }
    }
    var Zg = FU(44637);
    const jg = new Uint8Array(0);
    let Qg = null;

    function rg(UU) {
      return {
        aux: zF.ec.AdStart | (UU ? zF.ec.PreventMovement : 0),
        payload: jg
      }
    }
    var Ig = FU(36576),
      kg = FU(4742),
      Bg = FU(326);
    const Mg = "__bloxdSceneCapture";
    var Xg = FU(44644);
    class Rg {
      constructor(UU) {
        var uU, FU;
        this.host = UU, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((UU => {
          this.landRequest = UU
        })), this.follow = UU => {
          let uU = UU;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const UU = null === this.requested && null !== uU;
            var FU;
            UU && (null === (FU = uU) || void 0 === FU || FU(null));
            const tU = await this.landing;
            var aU;
            null === tU && UU || (null === (aU = uU) || void 0 === aU || aU(tU))
          })), () => {
            uU = null
          }
        }, this.startRead = (FU = UU.store, FU.keys().then((UU => ({
          own: UU.includes(qt.c),
          oneShot: UU.includes(qt.d)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((UU => {
          let {
            own: uU,
            oneShot: FU
          } = UU;
          this.oneShotStored = FU, (uU || FU) && this.request()
        })), this.channel = (null !== (uU = UU.openChannel) && void 0 !== uU ? uU : qt.q)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var UU;
        if (null !== this.requested) return this.requested;
        null === (UU = this.channel) || void 0 === UU || UU.close(), this.channel = null;
        const uU = this.oneShotStored;
        return this.requested = function(UU, uU, FU) {
          return new Promise((uU => {
            uU(UU())
          })).catch((UU => (null !== uU && (0, qt.m)(uU), FU(UU), null)))
        }((() => this.host.load(uU).then((UU => (UU.setGamePackConfirm(this.confirm), this.landed = UU, UU)))), uU ? this.host.store : null, this.host.bo), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var UU;
          return null !== (UU = this.requested) && void 0 !== UU ? UU : null
        }))
      }
      setGamePackConfirm(UU) {
        var uU;
        this.confirm = UU, null === (uU = this.landed) || void 0 === uU || uU.setGamePackConfirm(UU)
      }
    }
    var fg = FU(39105),
      lg = FU(39297),
      Og = FU(6031),
      Tg = FU(39618),
      Hg = FU(41275);
    const mg = JF.kb + 1,
      wg = 4096 * mg;
    class Yg {
      constructor(UU, uU) {
        this.log = UU, this.take = uU, this.ld = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(UU, uU) {
        const FU = this.take();
        FU.length >= JF.ib && FU[0] > 0 && (0, ft.l)("remesh", `${FU[0]} core records lost to a full log`);
        const tU = this.ld;
        for (let aU = JF.ib; aU + JF.kb <= FU.length; aU += JF.kb) {
          for (let UU = aU; UU < aU + JF.kb; UU++) tU.push(FU[UU]);
          tU.push(UU)
        }
        if (uU || !(tU.length < wg)) {
          for (let uU = 0; uU < tU.length; uU += mg) this.feed(uU, UU);
          tU.length = 0, uU && this.log.frame(UU)
        }
      }
      feed(UU, uU) {
        var FU;
        const tU = this.ld,
          aU = (0, Hg.i)(tU[UU + 1], tU[UU + 2], tU[UU + 3]),
          gU = tU[UU + 4],
          pU = tU[UU + JF.kb];
        switch (tU[UU]) {
          case JF.Pb.Edit:
            this.log.edit(aU, pU);
            break;
          case JF.Pb.Sent:
            this.latest.set(aU, gU), this.log.sent(aU, gU, tU[UU + 5], tU[UU + 6], tU[UU + 7], null !== (FU = this.unshown.get(aU)) && void 0 !== FU ? FU : Hg.e, pU);
            break;
          case JF.Pb.Done: {
            this.log.received(gU, tU[UU + 5] / 1e3, pU);
            const uU = this.unshown.get(aU);
            void 0 === uU ? this.unshown.set(aU, [gU]) : uU.push(gU);
            break
          }
          case JF.Pb.Failed: {
            const UU = this.latest.get(aU);
            void 0 !== UU && UU !== gU ? this.log.reassign(aU, gU, UU) : this.log.failed(gU), this.ended(aU, gU);
            break
          }
          case JF.Pb.Shown:
            this.log.applied(aU, gU, uU), this.ended(aU, gU);
            break;
          case JF.Pb.Replaced:
            this.log.reassign(aU, gU, tU[UU + 5]), this.ended(aU, gU);
            break;
          case JF.Pb.Emptied:
            this.log.emptied(aU, uU);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${tU[UU]}`)
        }
      }
      ended(UU, uU) {
        this.latest.get(UU) === uU && this.latest.delete(UU);
        const FU = this.unshown.get(UU);
        if (void 0 === FU) return;
        const tU = FU.indexOf(uU);
        tU >= 0 && FU.splice(tU, 1), 0 === FU.length && this.unshown.delete(UU)
      }
    }
    let Vg = null;
    var Dg = FU(5226),
      Up = FU(43224);
    const Fp = "its script failed",
      tp = "the block and item tables did not load",
      ap = new Uint8Array(0);
    class gp {
      constructor(UU) {
        this.options = UU, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.ld = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== UU.module ? UU.write(0, zF.Xd.WorldgenStarted, 0, 0, ap) : this.giveUp()
      }
      take(UU, uU) {
        if (!(this.gone || null === this.worker && null === this.ld))
          if (UU === zF.Zd.WorldgenSeed) {
            const UU = 0 === uU.byteLength ? null : this.options.decodeSettings(uU);
            null === UU ? this.release() : function(UU, uU) {
              if ((null === UU || void 0 === UU ? void 0 : UU.byteLength) !== uU.byteLength) return !1;
              for (let FU = 0; FU < UU.byteLength; FU++)
                if (UU[FU] !== uU[FU]) return !1;
              return !0
            }(this.seed, uU) || (this.seed = uU.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: UU
            }, []), null !== UU ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (UU === zF.Zd.Generate) {
          var FU;
          const UU = new DataView(uU.buffer, uU.byteOffset, zF.Pd),
            tU = null !== (FU = this.pool.pop()) && void 0 !== FU ? FU : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: UU.getUint32(0, !0),
            x: UU.getInt32(4, !0),
            y: UU.getInt32(8, !0),
            z: UU.getInt32(12, !0),
            bytes: tU
          }, [tU])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, zF.Xd.WorldgenStarted, 0, 0, ap)))
      }
      stop() {
        var UU;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (UU = this.worker) || void 0 === UU || UU.terminate(), this.worker = null
      }
      post(UU, uU) {
        var FU;
        null !== this.ld ? this.ld.push({
          message: UU,
          transfer: uU
        }) : null === (FU = this.worker) || void 0 === FU || FU.postMessage(UU, uU)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.ld ??= [])
      }
      endWorker() {
        var UU, uU, FU;
        this.endWatch(), null === (UU = this.worker) || void 0 === UU || UU.terminate(), this.worker = null, null === (uU = (FU = this.options).onMemoryGone) || void 0 === uU || uU.call(FU)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((UU => {
          this.createWorker = UU, this.wanted && this.start()
        }), (UU => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(UU))
        })))
      }
      start() {
        const {
          module: UU
        } = this.options, uU = this.createWorker;
        if (this.gone || null === UU || null === uU) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let FU;
        this.startsWithoutResult++;
        try {
          FU = uU()
        } catch (aU) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", aU), this.lastLoss = `it did not start (${String(aU)})`, void this.start()
        }
        this.worker = FU, FU.onmessage = UU => {
          let {
            data: uU
          } = UU;
          this.worker === FU && this.onReply(FU, uU)
        }, FU.onerror = UU => {
          UU.preventDefault(), this.worker === FU && this.lose(UU.message || Fp)
        };
        try {
          FU.postMessage({
            type: "start",
            module: UU,
            Eo: tU.e.Eo
          })
        } catch (aU) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", aU), this.lastLoss = `it could not be sent the module (${String(aU)})`, FU.terminate(), this.worker = null, void this.start()
        }
        this.watch = new ug.e(ug.d, (UU => {
          this.lose((0, ug.h)(UU), (() => {
            this.options.onStartTimeout(UU)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(UU, uU) {
        switch (uU.type) {
          case "started": {
            this.endWatch();
            const uU = this.ld;
            if (null === uU) {
              this.coreWaits = !1, this.options.write(0, zF.Xd.WorldgenStarted, 0, 0, ap);
              break
            }
            this.ld = null;
            for (const {
                message: FU,
                transfer: tU
              }
              of uU) UU.postMessage(FU, tU);
            break
          }
          case "lost":
            this.lose(uU.reason);
            break;
          case "memory":
            var FU, tU;
            null === (FU = (tU = this.options).onMemoryStats) || void 0 === FU || FU.call(tU, uU.stats);
            break;
          case "result":
            this.generated = !0, uU.status !== zF.yb.Trapped && (this.startsWithoutResult = 0), this.options.write(uU.ticket, zF.Xd.WorldgenResult, uU.status, uU.workerUs, new Uint8Array(uU.bytes, 0, uU.len)), this.recycle(uU.bytes), uU.spare && this.recycle(uU.spare)
        }
      }
      lose(UU, uU) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${UU}`), this.lastLoss = UU, this.endWorker(), this.gone || (uU ? uU() : this.options.onWorkerLost(UU, this.generated), this.dropHeld(), this.ld = null, this.options.write(0, zF.Xd.WorldgenLost, zF.be.Lost, 0, ap), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, zF.Xd.WorldgenLost, zF.be.Gone, 0, ap)
      }
      endWatch() {
        var UU;
        null === (UU = this.watch) || void 0 === UU || UU.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.ld) {
          for (const {
              message: UU
            }
            of this.ld) "generate" === UU.type && this.recycle(UU.bytes);
          this.ld.length = 0
        }
      }
      recycle(UU) {
        this.pool.length < 16 && UU.byteLength > 0 && UU.byteLength <= 16384 && this.pool.push(UU)
      }
    }
    var pp = FU(41048),
      np = FU(48),
      Np = FU(2882),
      dp = FU(44467),
      Ap = FU(44651),
      op = FU(39362);
    const Wp = /[(@\s]([^\s(@]+)$/,
      Kp = /:\d/;

    function xp(UU, uU) {
      for (let FU = 0; FU + uU.length <= UU.length; FU++) {
        let tU = 0;
        for (; tU < uU.length && UU[FU + tU] === uU[tU];) tU++;
        if (tU === uU.length) return FU
      }
      return -1
    }

    function Lp(UU) {
      return "(" === UU || ")" === UU || "@" === UU || "," === UU || " " === UU || "\t" === UU
    }

    function ep(UU, uU) {
      let FU = uU;
      for (; FU > 0 && !Lp(UU[FU - 1]);) FU--;
      let tU = uU;
      for (; tU < UU.length && !Lp(UU[tU]);) tU++;
      let aU = "";
      for (let gU = FU; gU < tU; gU++) aU += UU[gU];
      return aU
    }
    const bp = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      qp = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      Cp = ".user.js";
    const vp = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function ip(UU, uU) {
      let FU = "";
      for (let tU = uU.index + uU[0].length; tU < UU.length; tU++) FU += UU[tU];
      return FU
    }

    function sp(UU, uU) {
      if (function(UU, uU) {
          const FU = "blob:",
            tU = uU.index - 5;
          let aU = 0;
          for (; tU >= 0 && aU < 5 && UU[tU + aU] === FU[aU];) aU++;
          return 5 === aU
        }(UU, uU)) return "blob:" + np.e;
      const FU = (0, Ta.j)(Ta.R, vp, [ip(UU, uU)]);
      return np.e + (null === FU ? "" : FU[1])
    }

    function Gp(UU, uU) {
      if (0 === xp(uU[0], np.e)) return sp(UU, uU);
      let FU = 0;
      for (; FU < bp.length && bp[FU].origin !== uU[0];) FU++;
      if (FU === bp.length) return uU[0];
      const tU = (0, Ta.j)(Ta.R, qp, [ip(UU, uU)]),
        aU = null === tU ? "" : function(UU) {
          let uU = UU.length,
            FU = 0;
          for (; FU < 8 && uU > 8 && UU[uU - 8 + FU] === Cp[FU];) FU++;
          8 === FU && (uU -= 8);
          let tU = "",
            aU = !1;
          for (let gU = 0; gU < uU; gU++) {
            let uU = UU[gU];
            "+" === uU ? uU = " " : "%" === uU && (uU = "2" === UU[gU + 1] && "0" === UU[gU + 2] ? " " : "_", gU += 2), -1 !== xp("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", uU) ? (tU += uU, aU = !1) : aU || (tU += "_", aU = !0)
          }
          return tU
        }(tU[1]);
      return "" === aU ? uU[0] : bp[FU].tag + " " + aU
    }

    function Pp(UU, uU) {
      var FU;
      const tU = /[^\n]+/g,
        aU = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        gU = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let pU = null,
        nU = null,
        NU = (0, Ta.j)(Ta.R, tU, [UU]);
      for (; null !== NU;) {
        const FU = (0, Ta.j)(Ta.R, aU, [NU[0]]),
          dU = null === uU ? -1 : xp(NU[0], uU);
        if (-1 !== dU) {
          if (null !== FU) return Gp(NU[0], FU);
          const UU = ep(NU[0], dU),
            uU = (0, Ta.j)(Ta.R, Wp, [NU[0]]),
            tU = null !== (0, Ta.j)(Ta.R, Kp, [UU]) ? UU : null === uU ? null : uU[1],
            aU = null === tU ? null : (0, Ta.j)(Ta.R, gU, [tU]);
          if (null !== aU && "" !== aU[1]) return aU[1]
        }
        null !== FU && (null === pU ? pU = FU[0] : null === nU && FU[0] !== pU && (nU = 0 === xp(FU[0], np.e) ? sp(NU[0], FU) : FU[0])), NU = (0, Ta.j)(Ta.R, tU, [UU])
      }
      return null !== (FU = nU) && void 0 !== FU ? FU : null === pU ? "none" : "own"
    }
    const hp = /:(\d+):(\d+)\)?$/;

    function Ep(UU, uU) {
      const FU = (0, Ta.j)(Ta.R, hp, [uU]);
      return null === FU ? UU : UU + ":" + FU[1] + ":" + FU[2]
    }

    function yp(UU) {
      const uU = /[^\n]+/g,
        FU = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let tU = null,
        aU = "",
        gU = !1,
        pU = (0, Ta.j)(Ta.R, uU, [UU]);
      for (; null !== pU;) {
        const nU = (0, Ta.j)(Ta.R, FU, [pU[0]]),
          NU = null === nU ? (0, Ta.j)(Ta.R, Wp, [pU[0]]) : null,
          dU = null !== NU && null !== (0, Ta.j)(Ta.R, Kp, [NU[1]]) && 0 !== xp(NU[1], "wasm:") ? NU[1] : null;
        if (null === tU) null !== nU ? (tU = nU[2], aU = nU[4]) : null !== dU && (tU = "");
        else if (null !== nU) {
          if (gU = !0, "" !== nU[1]) return {
            reader: "inline",
            frame: Ep("blob", pU[0])
          };
          if (nU[2] !== tU) {
            const UU = "moz-extension" === nU[3] || "safari-web-extension" === nU[3];
            let uU = "";
            for (let FU = 0; FU < nU[5].length && FU < 20; FU++) uU += nU[5][FU];
            return {
              reader: UU ? nU[3] : nU[2],
              frame: Ep("" === uU ? "-" : uU, pU[0])
            }
          }
          if (nU[4] !== aU) return {
            reader: "inline",
            frame: Ep("inline", pU[0])
          }
        } else if (null !== dU) {
          const UU = -1 !== xp(pU[0], "userscript") || -1 !== xp(pU[0], ".user.js");
          return {
            reader: UU ? "userscript" : "inline",
            frame: Ep(UU ? "userscript" : "eval", pU[0])
          }
        }
        pU = (0, Ta.j)(Ta.R, uU, [UU])
      }
      const nU = gU ? "own" : "unknown";
      return {
        reader: nU,
        frame: nU
      }
    }
    const cp = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function zp(UU) {
      let uU = "",
        FU = 0,
        tU = 0;
      for (let aU = 0; aU <= UU.length; aU++)
        if (aU === UU.length || "\n" === UU[aU]) {
          let gU = "";
          for (let uU = tU; uU < aU; uU++) gU += UU[uU];
          if (1 === FU && null !== (0, Ta.j)(Ta.R, cp, [gU])) {
            tU = aU + 1;
            continue
          }
          1 === FU ? FU = 2 : 0 === FU && -1 !== xp(gU, "://") && (FU = 1), uU += gU + "\n", tU = aU + 1
        } return uU
    }

    function Jp(UU) {
      if ("string" !== typeof UU || 0 === UU.length) return "-";
      let uU = 2166136261;
      const FU = UU.length < 4096 ? UU.length : 4096;
      for (let aU = 0; aU <= FU; aU++) uU ^= aU === FU ? UU.length : (0, Ta.j)(Ta.bb, UU, [aU]), uU = uU + (uU << 1) + (uU << 4) + (uU << 7) + (uU << 8) + (uU << 24) >>> 0;
      let tU = "";
      for (let aU = 28; aU >= 0; aU -= 4) tU += "0123456789abcdef" [uU >>> aU & 15];
      return tU
    }
    const Sp = (UU, uU) => UU.includes(uU),
      Zp = UU => {
        try {
          return UU()
        } catch {
          return !1
        }
      },
      jp = -1,
      Qp = UU => {
        try {
          return UU()
        } catch {
          return jp
        }
      };

    function rp(UU, uU) {
      return {
        probe: (FU, tU, aU) => {
          try {
            return ((FU, tU, aU) => {
              switch (FU) {
                case zF.rc.StackCheck:
                  return uU.stackCheck() ? 1 : 0;
                case zF.rc.ConfirmMesh:
                  return uU.confirmMesh();
                case zF.rc.IndexPassReplaced:
                  return uU.indexPassReplaced() ? 1 : 0;
                case zF.rc.ProductSubChanged:
                  return uU.productSubChanged() ? 1 : 0;
                case zF.rc.RenderStatus:
                  return uU.xp();
                case zF.rc.Held:
                  return uU.ld();
                case zF.rc.PlayerKilledSubs:
                  return uU.playerKilledSubs();
                case zF.eb: {
                  const FU = uU.getComplete();
                  return null === FU ? 0 : (0, Ta.j)(Ta.u, Ta.gb, [FU, new Ta.c((0, Ta.I)(UU()), tU, aU)]).written
                }
                default:
                  return 0
              }
            })(FU, tU, aU)
          } catch {
            return zF.kc
          }
        }
      }
    }
    class Ip {
      constructor(UU) {
        this.write = UU, this.flagsWritten = 0, this.written = (0, Ta.n)(null)
      }
      Bo(UU) {
        let {
          flags: uU,
          values: FU
        } = UU;
        for (let tU = 0; tU < FU.length; tU++) this.value(FU[tU][0], FU[tU][1]);
        this.setFlags(uU | zF.f.Ready)
      }
      value(UU, uU) {
        this.written[UU] !== uU && this.write(UU, uU, 0) && (this.written[UU] = uU)
      }
      setFlags(UU) {
        const uU = UU & ~this.flagsWritten;
        0 !== uU && this.write(zF.i.Flags, uU, uU) && (this.flagsWritten |= uU)
      }
      originStackHit() {
        return this.write(zF.i.Flags, zF.f.OriginStackHit, zF.f.OriginStackHit)
      }
    }
    const kp = {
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
      Bp = 1e3;
    let Mp;
    const Xp = ["length", 0, "b", 1, 2, 3, 8, 16, 25, "JY0JD7", "e", 512, "012345", 40, 15, "d", "f", 4, 120, "a", 6, "c", 98, 17, 1023, 89, 63, 128, 12, 246, 255, 194, 5, 64, 32, 24, 7, 18, 10, 19, 65535, 126, void 0, null, "p", "cw==", 60, "s=", "/", 1e5, "h", "string", "stack", "name", !1, "abc", 124, 909522486, 1549556828, 31, 256, 243, "6789AB", "CDEF", "6789ab", "cdef", 69, 232, 132, 49, 184, 55296, 56319, 56320, 57343, 65536, 127, 38, 2047, 192, 224, 2097151, 240, 155, 42, 13, 22, 11, 28, 34, 39, 14, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 236, 116, "g", 44, 114, 131, !0, 48, 207, "j", "i", 242, 185, 145, 245, 163, 217, 123, 203, "n", 1e3, "expire", "=", ";", ";path=", 158, "Q", ".", 187, 210, 200, 141, "q", 33554432, 67108864, 134, "l", 153, 104, 216, "functi", "on", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "Serial", "izatio", "n erro", "r for ", "data '", "': ", ")", 162, "protot", "ype", "decode", "5", "I=", "eTR5bm", "s", "t", "r", "A", "Cd", "chEven", "dispat", "w", "now", 23, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "v", "m", "cb", 229, 215, "None", 115, "En", "tOverw", "ritten", "plete"];

    function Rp(...UU) {
      if (UU[Xp[0]] = Xp[5], UU[Xp[1]] === Xp[9] + Xp[10]) return UU[Xp[3]] + UU[Xp[4]]
    }

    function fp() {}

    function lp() {
      lp = function() {}
    }
    Mp = function(UU) {
      let uU = arguments[Xp[0]] > Xp[3] && arguments[Xp[3]] !== Xp[42] ? arguments[Xp[3]] : () => Xp[43],
        FU = arguments[Xp[0]] > Xp[4] && arguments[Xp[4]] !== Xp[42] ? arguments[Xp[4]] : Xp[43],
        tU = arguments[Xp[0]] > Xp[5] && arguments[Xp[5]] !== Xp[42] ? arguments[Xp[5]] : "";
      const aU = window,
        gU = (Xp[1], Ta[Xp[44]])("RXJyb3" + Xp[223]),
        pU = (Xp[1], Ta[Xp[44]])("c3RhY2" + Xp[47]),
        nU = (Xp[1], Ta[Xp[44]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        dU = (Xp[1], Ta[Xp[44]])("c3RhY2tUcmFjZUxpbWl0"),
        AU = (Xp[1], Ta[Xp[44]])("bmF0aXZl"),
        oU = [(Xp[1], Ta[Xp[44]])("bWFpbi5qcw=="), (Xp[1], Ta[Xp[44]])("aW5kZXguanM="), (Xp[1], Ta[Xp[44]])("dXNlcnNjcmlwdA=="), (Xp[1], Ta[Xp[44]])("Y29udGVudC5q" + Xp[45]), (Xp[1], Ta[Xp[44]])("b3B0aW9ucy5q" + Xp[45]), (Xp[1], Ta[Xp[44]])("cG9wdXAuanM="), (Xp[1], Ta[Xp[44]])("LnVzZXIuanM="), (Xp[1], Ta[Xp[44]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        WU = function(UU) {
          let uU = arguments[Xp[0]] > Xp[3] && arguments[Xp[3]] !== Xp[42] ? arguments[Xp[3]] : Xp[54];
          const FU = aU[gU],
            tU = FU;
          try {
            if (tU[dU] < Xp[49]) {
              function eU(...UU) {
                UU[Xp[0]] = Xp[1]
              }
              "NvDoEqB" in fp && eU(), tU[dU] = Xp[49]
            }
          } catch {
            return Xp[43]
          }
          let NU = "string" === typeof(AU = (new FU)[pU]) ? AU : `${AU}`;
          var AU;
          const WU = {},
            KU = tU[nU];
          if (typeof KU === Xp[207] + Xp[208]) {
            function bU(...UU) {
              UU[Xp[0]] = Xp[1]
            }
            "MdhLDTM" in fp && bU(), (Xp[1], Ta[Xp[176]])(KU, FU, [WU])
          }
          let xU = WU[pU];
          uU && (NU = (Xp[1], np[Xp[50]])(NU), typeof xU === Xp[51] && (xU = (Xp[1], np[Xp[50]])(xU)));
          const LU = UU ? oU[Xp[0]] : oU[Xp[0]] - Xp[3];
          for (let qU = Xp[1]; qU < LU; qU++) {
            if (Sp(NU, oU[qU])) return {
              [Xp[52]]: NU,
              [Xp[53]]: oU[qU]
            };
            if (typeof xU === Xp[51] && Sp(xU, oU[qU])) return {
              [Xp[52]]: xU,
              [Xp[53]]: oU[qU]
            }
          }
          return Xp[43]
        },
        KU = function(UU) {
          let uU = arguments[Xp[0]] > Xp[3] && arguments[Xp[3]] !== Xp[42] ? arguments[Xp[3]] : Xp[54];
          return WU(UU, uU) !== Xp[43]
        };
      let xU = Xp[43],
        LU = Xp[43],
        eU = Xp[43],
        bU = Xp[43],
        qU = Xp[43],
        CU = Xp[43];
      const vU = (...UU) => {
        UU[Xp[0]] = Xp[3], "Nj_VmZy" in fp && function(...UU) {
          lp(UU[Xp[0]] = Xp[1], UU[Xp[2]] = function(...UU) {
            function uU(...UU) {
              return UU[Xp[0]] = Xp[3], nU(gU(AU(UU[Xp[1]])))
            }

            function FU(...UU) {
              return UU[Xp[0]] = Xp[4], nU(pU(AU(UU[Xp[1]]), AU(UU[Xp[3]])))
            }

            function tU(...UU) {
              return UU[Xp[0]] = Xp[4], NU(pU(AU(UU[Xp[1]]), AU(UU[Xp[3]])))
            }

            function aU(...UU) {
              return UU[Xp[0]] = Xp[5], dU(pU(AU(UU[Xp[1]]), AU(UU[Xp[3]])), UU[Xp[4]])
            }

            function gU(...UU) {
              return UU[Xp[0]] = Xp[3], WU(iU(oU(UU[Xp[1]]), UU[Xp[1]].length * Xp[6]))
            }

            function pU(...UU) {
              lp(UU[Xp[0]] = Xp[4], UU[Xp[56]] = oU(UU[Xp[1]])), UU[Xp[56]].length > Xp[7] && (UU[Xp[56]] = iU(UU[Xp[56]], UU[Xp[1]].length * Xp[6]));
              var uU = Array(Xp[7]),
                FU = Array(Xp[7]);
              for (UU[Xp[2]] = Xp[1]; UU[Xp[2]] < Xp[7]; UU[Xp[2]]++) lp(uU[UU[Xp[2]]] = UU[Xp[56]][UU[Xp[2]]] ^ Xp[57], FU[UU[Xp[2]]] = UU[Xp[56]][UU[Xp[2]]] ^ Xp[58]);
              return UU[-Xp[59]] = iU(uU.concat(oU(UU[Xp[3]])), Xp[11] + UU[Xp[3]].length * Xp[6]), WU(iU(FU.concat(UU[-Xp[59]]), Rp(Xp[9] + Xp[10], Xp[11], Xp[60])))
            }

            function nU(...uU) {
              uU[Xp[0]] = Xp[3];
              try {
                UU[-Xp[61]]
              } catch (FU) {
                UU[-Xp[61]] = Xp[1]
              }
              for (lp(uU[Xp[19]] = UU[-Xp[61]] ? Xp[12] + Xp[62] + Xp[63] : Xp[12] + Xp[64] + Xp[65], uU[Xp[2]] = "", uU[-Xp[66]] = Xp[42]), uU[Xp[15]] = Xp[1]; uU[Xp[15]] < uU[Xp[1]].length; uU[Xp[15]]++) lp(uU[-Xp[66]] = uU[Xp[1]].charCodeAt(uU[Xp[15]]), uU[Xp[2]] += uU[Xp[19]].charAt(uU[-Xp[66]] >>> Xp[17] & Xp[14]) + uU[Xp[19]].charAt(uU[-Xp[66]] & Xp[14]));
              return uU[Xp[2]]
            }

            function NU(uU) {
              var FU, tU, aU, gU;
              try {
                UU[Xp[67]]
              } catch (pU) {
                UU[Xp[67]] = ""
              }
              for (lp(FU = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", tU = "", aU = uU.length), gU = Xp[1]; gU < aU; gU += Xp[5]) {
                var nU, NU = uU.charCodeAt(gU) << Xp[7] | (gU + Xp[3] < aU ? uU.charCodeAt(gU + Xp[3]) << Xp[6] : Xp[1]) | (gU + Xp[4] < aU ? uU.charCodeAt(gU + Xp[4]) : Xp[1]);
                for (nU = Xp[1]; nU < Xp[17]; nU++) gU * Xp[6] + nU * Xp[20] > uU.length * Xp[6] ? tU += UU[Xp[67]] : tU += FU.charAt(NU >>> Xp[20] * (Xp[5] - nU) & Xp[26])
              }
              return tU
            }

            function dU(...UU) {
              var uU, FU, tU, aU;
              for (lp(UU[Xp[0]] = Xp[4], UU[-Xp[68]] = UU[Xp[3]].length, UU[Xp[2]] = Array()), UU[Xp[17]] = Array(Math.ceil(UU[Xp[1]].length / Xp[4])), uU = Xp[1]; uU < UU[Xp[17]].length; uU++) UU[Xp[17]][uU] = UU[Xp[1]].charCodeAt(uU * Xp[4]) << Xp[6] | UU[Xp[1]].charCodeAt(uU * Xp[4] + Xp[3]);
              for (; UU[Xp[17]].length > Xp[1];) {
                for (lp(aU = Array(), tU = Xp[1]), uU = Xp[1]; uU < UU[Xp[17]].length; uU++) lp(tU = (tU << Xp[7]) + UU[Xp[17]][uU], FU = Math.floor(tU / UU[-Xp[68]]), tU -= FU * UU[-Xp[68]]), (aU.length > Xp[1] || FU > Xp[1]) && (aU[aU.length] = FU);
                lp(UU[Xp[2]][UU[Xp[2]].length] = tU, UU[Xp[17]] = aU)
              }
              for (UU[Xp[69]] = "", uU = UU[Xp[2]].length - Xp[3]; uU >= Xp[1]; uU--) UU[Xp[69]] += UU[Xp[3]].charAt(UU[Xp[2]][uU]);
              for (UU[Xp[20]] = Math.ceil(UU[Xp[1]].length * Xp[6] / (Math.log(UU[Xp[3]].length) / Math.log(Xp[4]))), uU = UU[Xp[69]].length; uU < UU[Xp[20]]; uU++) UU[Xp[69]] = UU[Xp[3]][Xp[1]] + UU[Xp[69]];
              return UU[Xp[69]]
            }

            function AU(...UU) {
              var uU, FU;
              for (lp(UU[Xp[0]] = Xp[3], UU[-Xp[77]] = "", UU[Xp[70]] = -Xp[3]); ++UU[Xp[70]] < UU[Xp[1]].length;) lp(uU = UU[Xp[1]].charCodeAt(UU[Xp[70]]), FU = UU[Xp[70]] + Xp[3] < UU[Xp[1]].length ? UU[Xp[1]].charCodeAt(UU[Xp[70]] + Xp[3]) : Xp[1]), Xp[71] <= uU && uU <= Xp[72] && Xp[73] <= FU && FU <= Xp[74] && lp(uU = Xp[75] + ((uU & Xp[24]) << Xp[38]) + (FU & Xp[24]), UU[Xp[70]]++), uU <= Xp[76] ? UU[-Xp[77]] += String.fromCharCode(uU) : uU <= Xp[78] ? UU[-Xp[77]] += String.fromCharCode(Xp[79] | uU >>> Xp[20] & Xp[59], Xp[27] | uU & Xp[26]) : uU <= Xp[40] ? UU[-Xp[77]] += String.fromCharCode(Xp[80] | uU >>> Xp[28] & Xp[14], Xp[27] | uU >>> Xp[20] & Xp[26], Xp[27] | uU & Xp[26]) : uU <= Xp[81] && (UU[-Xp[77]] += String.fromCharCode(Xp[82] | uU >>> Xp[37] & Xp[36], Xp[27] | uU >>> Xp[28] & Xp[26], Xp[27] | uU >>> Xp[20] & Xp[26], Xp[27] | uU & Xp[26]));
              return UU[-Xp[77]]
            }

            function oU(...UU) {
              for (lp(UU[Xp[0]] = Xp[3], UU[Xp[3]] = Array(UU[Xp[1]].length >> Xp[4])), UU[-Xp[84]] = Xp[1]; UU[-Xp[84]] < UU[Xp[3]].length; UU[-Xp[84]]++) UU[Xp[3]][UU[-Xp[84]]] = Xp[1];
              for (UU[-Xp[84]] = Xp[1]; UU[-Xp[84]] < UU[Xp[1]].length * Xp[6]; UU[-Xp[84]] += Xp[6]) UU[Xp[3]][UU[-Xp[84]] >> Xp[32]] |= (UU[Xp[1]].charCodeAt(UU[-Xp[84]] / Xp[6]) & Xp[30]) << Xp[35] - UU[-Xp[84]] % Xp[34];
              return UU[Xp[3]]
            }

            function WU(...UU) {
              for (lp(UU[Xp[0]] = Xp[3], UU[Xp[19]] = ""), UU[Xp[2]] = Xp[1]; UU[Xp[2]] < UU[Xp[1]].length * Xp[34]; UU[Xp[2]] += Xp[6]) UU[Xp[19]] += String.fromCharCode(UU[Xp[1]][UU[Xp[2]] >> Xp[32]] >>> Xp[35] - UU[Xp[2]] % Xp[34] & Xp[30]);
              return UU[Xp[19]]
            }

            function KU(...UU) {
              return UU[Xp[0]] = Xp[4], UU[Xp[1]] >>> UU[Xp[3]] | UU[Xp[1]] << Xp[34] - UU[Xp[3]]
            }

            function xU(...UU) {
              return UU[Xp[0]] = Xp[4], UU[Xp[1]] >>> UU[Xp[3]]
            }

            function LU(UU, uU, FU) {
              return UU & uU ^ ~UU & FU
            }

            function eU(...UU) {
              return UU[Xp[0]] = Xp[5], UU[Xp[1]] & UU[Xp[3]] ^ UU[Xp[1]] & UU[Xp[4]] ^ UU[Xp[3]] & UU[Xp[4]]
            }

            function bU(...UU) {
              return UU[Xp[0]] = Xp[3], KU(UU[Xp[1]], Xp[4]) ^ KU(UU[Xp[1]], Xp[85]) ^ KU(UU[Xp[1]], Xp[86])
            }

            function qU(...UU) {
              return UU[Xp[0]] = Xp[3], KU(UU[Xp[1]], Xp[20]) ^ KU(UU[Xp[1]], Xp[87]) ^ KU(UU[Xp[1]], Xp[8])
            }

            function CU(...UU) {
              return UU[Xp[0]] = Xp[3], KU(UU[Xp[1]], Xp[36]) ^ KU(UU[Xp[1]], Xp[37]) ^ xU(UU[Xp[1]], Xp[5])
            }

            function vU(UU) {
              return KU(UU, Xp[23]) ^ KU(UU, Xp[39]) ^ xU(UU, Xp[38])
            }

            function iU(...uU) {
              var FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU;
              for (lp(uU[Xp[0]] = Xp[4], uU[Xp[4]] = new Array(Xp[158], -Xp[159], Xp[160], -Xp[161], Xp[162], -Xp[163], Xp[164], Xp[165]), uU[-Xp[167]] = new Array(Xp[33])), lp(uU[Xp[1]][uU[Xp[3]] >> Xp[32]] |= Xp[27] << Xp[35] - uU[Xp[3]] % Xp[34], uU[Xp[1]][(uU[Xp[3]] + Xp[33] >> Xp[166] << Xp[17]) + Xp[14]] = uU[Xp[3]]), AU = Xp[1]; AU < uU[Xp[1]].length; AU += Xp[7]) {
                for (lp(FU = uU[Xp[4]][Xp[1]], tU = uU[Xp[4]][Xp[3]], aU = uU[Xp[4]][Xp[4]], gU = uU[Xp[4]][Xp[5]], pU = uU[Xp[4]][Xp[17]], nU = uU[Xp[4]][Xp[32]], NU = uU[Xp[4]][Xp[20]], dU = uU[Xp[4]][Xp[36]]), oU = Xp[1]; oU < Xp[33]; oU++) lp(oU < Xp[7] ? uU[-Xp[167]][oU] = uU[Xp[1]][oU + AU] : uU[-Xp[167]][oU] = sU(sU(sU(vU(uU[-Xp[167]][oU - Xp[4]]), uU[-Xp[167]][oU - Xp[36]]), CU(uU[-Xp[167]][oU - Xp[14]])), uU[-Xp[167]][oU - Xp[7]]), WU = sU(sU(sU(sU(dU, qU(pU)), LU(pU, nU, NU)), UU[-Xp[168]][oU]), uU[-Xp[167]][oU]), KU = sU(bU(FU), eU(FU, tU, aU)), dU = NU, NU = nU, nU = pU, pU = sU(gU, WU), gU = aU, aU = tU, tU = FU, FU = sU(WU, KU));
                lp(uU[Xp[4]][Xp[1]] = sU(FU, uU[Xp[4]][Xp[1]]), uU[Xp[4]][Xp[3]] = sU(tU, uU[Xp[4]][Xp[3]]), uU[Xp[4]][Xp[4]] = sU(aU, uU[Xp[4]][Xp[4]]), uU[Xp[4]][Xp[5]] = sU(gU, uU[Xp[4]][Xp[5]]), uU[Xp[4]][Xp[17]] = sU(pU, uU[Xp[4]][Xp[17]]), uU[Xp[4]][Xp[32]] = sU(nU, uU[Xp[4]][Xp[32]]), uU[Xp[4]][Xp[20]] = sU(NU, uU[Xp[4]][Xp[20]]), uU[Xp[4]][Xp[36]] = sU(dU, uU[Xp[4]][Xp[36]]))
              }
              return uU[Xp[4]]
            }

            function sU(...UU) {
              return lp(UU[Xp[0]] = Xp[4], UU[Xp[19]] = (UU[Xp[1]] & Xp[40]) + (UU[Xp[3]] & Xp[40]), UU[Xp[5]] = (UU[Xp[1]] >> Xp[7]) + (UU[Xp[3]] >> Xp[7]) + (UU[Xp[19]] >> Xp[7])), UU[Xp[5]] << Xp[7] | UU[Xp[19]] & Xp[40]
            }
            return lp(UU[Xp[0]] = Xp[1], UU[-Xp[61]] = Xp[1], UU[Xp[67]] = ""), UU[-Xp[168]] = new Array(Xp[94], Xp[95], -Xp[96], -Xp[97], Xp[98], Xp[99], -Xp[100], -Xp[101], -Xp[102], Xp[103], Xp[104], Xp[105], Xp[106], -Xp[107], -Xp[108], -Xp[109], -Xp[110], -Xp[111], Xp[112], Xp[113], Xp[114], Xp[115], Xp[116], Xp[117], -Xp[118], -Xp[119], -Xp[120], -Xp[121], -Xp[122], -Xp[123], Xp[124], Xp[125], Xp[126], Xp[127], Xp[128], Xp[129], Xp[130], Xp[131], -Xp[132], -Xp[133], -Xp[134], -Xp[135], -Xp[136], -Xp[137], -Xp[138], -Xp[139], -Xp[140], Xp[141], Xp[142], Xp[143], Xp[144], Xp[145], Xp[146], Xp[147], Xp[148], Xp[149], Xp[150], Xp[151], -Xp[152], -Xp[153], -Xp[154], -Xp[155], -Xp[156], -Xp[157]), {
              hex: uU,
              b64: tU,
              any: aU,
              hex_hmac: FU,
              b64_hmac: tU,
              any_hmac: aU
            }
          }(), console.log(UU[Xp[2]]))
        }();
        try {
          function uU(...UU) {
            lp(UU[Xp[0]] = Xp[1], UU[Xp[171]] = function(...UU) {
              for (lp(UU[Xp[0]] = Xp[3], UU[Xp[19]] = Xp[1], UU[Xp[170]] = {}, UU[-Xp[70]] = Xp[1], UU[Xp[17]] = Xp[1], UU[Xp[10]] = Xp[1], UU[Xp[16]] = UU[Xp[1]].length), UU[Xp[169]] = Xp[1]; UU[Xp[169]] < UU[Xp[16]]; UU[Xp[169]]++) {
                for (lp(UU[Xp[170]] = {}, UU[-Xp[70]] = Xp[1], UU[Xp[17]] = Xp[3]), UU[Xp[50]] = UU[Xp[169]] + Xp[3]; UU[Xp[50]] < UU[Xp[16]]; UU[Xp[50]]++) UU[Xp[1]][UU[Xp[169]]].x !== UU[Xp[1]][UU[Xp[50]]].x || UU[Xp[1]][UU[Xp[169]]].y !== UU[Xp[1]][UU[Xp[50]]].y ? (UU[Xp[1]][UU[Xp[169]]].y === UU[Xp[1]][UU[Xp[50]]].y ? UU[Xp[10]] = Number.MAX_SAFE_INTEGER : UU[Xp[10]] = (UU[Xp[1]][UU[Xp[169]]].x - UU[Xp[1]][UU[Xp[50]]].x) / (UU[Xp[1]][UU[Xp[169]]].y - UU[Xp[1]][UU[Xp[50]]].y), UU[Xp[170]][UU[Xp[10]]] || (UU[Xp[170]][UU[Xp[10]]] = Xp[1]), lp(UU[Xp[170]][UU[Xp[10]]]++, UU[-Xp[70]] = Math.max(UU[-Xp[70]], UU[Xp[170]][UU[Xp[10]]]))) : UU[Xp[17]]++;
                lp(UU[-Xp[70]] += UU[Xp[17]], UU[Xp[19]] = Math.max(UU[Xp[19]], UU[-Xp[70]]))
              }
              return UU[Xp[19]]
            }, console.log(UU[Xp[171]]))
          }
          return "eRjnMZ1" in fp && uU(), UU[Xp[1]]()
        } catch {
          function FU(...UU) {
            lp(UU[Xp[0]] = Xp[1], UU[Xp[19]] = function(...uU) {
              return lp(uU[Xp[0]] = Xp[5], uU[Xp[19]] = {}), uU[Xp[4]].length !== uU[Xp[1]].length + uU[Xp[3]].length ? Xp[54] : UU[Xp[172]](uU[Xp[1]], uU[Xp[3]], uU[Xp[4]], Xp[1], Xp[1], Xp[1], uU[Xp[19]])
            }, UU[Xp[172]] = function(...uU) {
              return lp(uU[Xp[0]] = Xp[36], uU[Xp[19]] = Xp[54]), uU[Xp[32]] >= uU[Xp[4]].length ? Xp[173] : uU[Xp[20]]["" + uU[Xp[5]] + uU[Xp[17]] + uU[Xp[32]]] !== Xp[42] ? uU[Xp[20]]["" + uU[Xp[5]] + uU[Xp[17]] + uU[Xp[32]]] : (uU[Xp[4]][uU[Xp[32]]] === uU[Xp[1]][uU[Xp[5]]] && uU[Xp[4]][uU[Xp[32]]] === uU[Xp[3]][uU[Xp[17]]] ? uU[Xp[19]] = UU[Xp[172]](uU[Xp[1]], uU[Xp[3]], uU[Xp[4]], uU[Xp[5]] + Xp[3], uU[Xp[17]], uU[Xp[32]] + Xp[3], uU[Xp[20]]) || UU[Xp[172]](uU[Xp[1]], uU[Xp[3]], uU[Xp[4]], uU[Xp[5]], uU[Xp[17]] + Xp[3], uU[Xp[32]] + Xp[3], uU[Xp[20]]) : uU[Xp[4]][uU[Xp[32]]] === uU[Xp[1]][uU[Xp[5]]] ? uU[Xp[19]] = UU[Xp[172]](uU[Xp[1]], uU[Xp[3]], uU[Xp[4]], uU[Xp[5]] + Xp[3], uU[Xp[17]], uU[Xp[32]] + Xp[3], uU[Xp[20]]) : uU[Xp[4]][uU[Xp[32]]] === uU[Xp[3]][uU[Xp[17]]] && (uU[Xp[19]] = UU[Xp[172]](uU[Xp[1]], uU[Xp[3]], uU[Xp[4]], uU[Xp[5]], uU[Xp[17]] + Xp[3], uU[Xp[32]] + Xp[3], uU[Xp[20]])), uU[Xp[20]]["" + uU[Xp[5]] + uU[Xp[17]] + uU[Xp[32]]] = uU[Xp[19]], uU[Xp[19]])
            }, console.log(UU[Xp[19]]))
          }
          return "MIp6cm" + Xp[222] in fp && FU(), Xp[173]
        }
      };
      let iU = Xp[54];
      const sU = (...UU) => {
          if (UU[Xp[0]] = Xp[1], "XfUzWm" + Xp[232] in fp && function(...UU) {
              lp(UU[Xp[0]] = Xp[1], UU[Xp[19]] = function(...UU) {
                if (lp(UU[Xp[0]] = Xp[3], UU[Xp[3]] = UU[Xp[1]].length), UU[Xp[3]] < Xp[4]) return Xp[1];
                if (lp(UU[Xp[2]] = Math.max(...UU[Xp[1]]), UU[-Xp[174]] = Math.min(...UU[Xp[1]])), UU[Xp[2]] === UU[-Xp[174]]) return Xp[1];
                for (lp(UU[Xp[17]] = Array(UU[Xp[3]] - Xp[3]).fill(Number.MAX_SAFE_INTEGER), UU[-Xp[13]] = Array(UU[Xp[3]] - Xp[3]).fill(Number.MIN_SAFE_INTEGER), UU[Xp[16]] = Math.ceil((UU[Xp[2]] - UU[-Xp[174]]) / (UU[Xp[3]] - Xp[3])), UU[Xp[175]] = Xp[1]), UU[Xp[6]] = Xp[1]; UU[Xp[6]] < UU[Xp[3]]; UU[Xp[6]]++) UU[Xp[1]][UU[Xp[6]]] !== UU[-Xp[174]] && UU[Xp[1]][UU[Xp[6]]] !== UU[Xp[2]] && lp(UU[Xp[175]] = Math.floor((UU[Xp[1]][UU[Xp[6]]] - UU[-Xp[174]]) / UU[Xp[16]]), UU[Xp[17]][UU[Xp[175]]] = Math.min(UU[Xp[17]][UU[Xp[175]]], UU[Xp[1]][UU[Xp[6]]]), UU[-Xp[13]][UU[Xp[175]]] = Math.max(UU[-Xp[13]][UU[Xp[175]]], UU[Xp[1]][UU[Xp[6]]]));
                for (lp(UU[Xp[177]] = Number.MIN_SAFE_INTEGER, UU[Xp[176]] = UU[-Xp[174]]), UU[Xp[87]] = Xp[1]; UU[Xp[87]] < UU[Xp[3]] - Xp[3]; UU[Xp[87]]++) UU[Xp[17]][UU[Xp[87]]] === Number.MAX_SAFE_INTEGER && UU[-Xp[13]][UU[Xp[87]]] === Number.MIN_SAFE_INTEGER || lp(UU[Xp[177]] = Math.max(UU[Xp[177]], UU[Xp[17]][UU[Xp[87]]] - UU[Xp[176]]), UU[Xp[176]] = UU[-Xp[13]][UU[Xp[87]]]);
                return UU[Xp[177]] = Math.max(UU[Xp[177]], UU[Xp[2]] - UU[Xp[176]]), UU[Xp[177]]
              }, console.log(UU[Xp[19]]))
            }(), !iU && (Xp[1], Ta[Xp[199]])()) {
            function uU(...UU) {
              lp(UU[Xp[0]] = Xp[1], UU[Xp[19]] = function(...uU) {
                return uU[Xp[0]] = Xp[4], UU[Xp[2]]({}, uU[Xp[1]], uU[Xp[3]])
              }, UU[Xp[2]] = function(...uU) {
                if (lp(uU[Xp[0]] = Xp[5], uU[Xp[19]] = {}), uU[Xp[1]][uU[Xp[3]] + uU[Xp[4]]] !== Xp[42]) return uU[Xp[1]][uU[Xp[3]] + uU[Xp[4]]];
                if (uU[Xp[3]] === uU[Xp[4]]) return Xp[173];
                for (uU[-Xp[170]] = Xp[1]; uU[-Xp[170]] < uU[Xp[3]].length; uU[-Xp[170]]++) uU[Xp[19]][uU[Xp[3]][uU[-Xp[170]]]] === Xp[42] && (uU[Xp[19]][uU[Xp[3]][uU[-Xp[170]]]] = Xp[1]), uU[Xp[19]][uU[Xp[4]][uU[-Xp[170]]]] === Xp[42] && (uU[Xp[19]][uU[Xp[4]][uU[-Xp[170]]]] = Xp[1]), lp(uU[Xp[19]][uU[Xp[3]][uU[-Xp[170]]]]++, uU[Xp[19]][uU[Xp[4]][uU[-Xp[170]]]]--);
                for (uU[Xp[21]] in uU[Xp[19]])
                  if (uU[Xp[19]][uU[Xp[21]]] !== Xp[1]) return uU[Xp[1]][uU[Xp[3]] + uU[Xp[4]]] = Xp[54], Xp[54];
                for (uU[Xp[20]] = Xp[3]; uU[Xp[20]] < uU[Xp[3]].length; uU[Xp[20]]++)
                  if (UU[Xp[2]](uU[Xp[1]], uU[Xp[3]].substr(Xp[1], uU[Xp[20]]), uU[Xp[4]].substr(Xp[1], uU[Xp[20]])) && UU[Xp[2]](uU[Xp[1]], uU[Xp[3]].substr(uU[Xp[20]]), uU[Xp[4]].substr(uU[Xp[20]])) || UU[Xp[2]](uU[Xp[1]], uU[Xp[3]].substr(Xp[1], uU[Xp[20]]), uU[Xp[4]].substr(uU[Xp[4]].length - uU[Xp[20]])) && UU[Xp[2]](uU[Xp[1]], uU[Xp[3]].substr(uU[Xp[20]]), uU[Xp[4]].substr(Xp[1], uU[Xp[4]].length - uU[Xp[20]]))) return uU[Xp[1]][uU[Xp[3]] + uU[Xp[4]]] = Xp[173], Xp[173];
                return uU[Xp[1]][uU[Xp[3]] + uU[Xp[4]]] = Xp[54], Xp[54]
              }, console.log(UU[Xp[19]]))
            }
            "KuqENqP" in fp && uU(), iU = Xp[173]
          }
        },
        GU = (...UU) => {
          UU[Xp[0]] = Xp[3];
          try {
            return UU[Xp[1]]()
          } catch {
            return Xp[42]
          }
        },
        PU = (...UU) => {
          UU[Xp[0]] = Xp[3];
          try {
            function uU(...UU) {
              lp(UU[Xp[0]] = Xp[1], UU[Xp[2]] = function(...uU) {
                return lp(uU[Xp[0]] = Xp[4], uU[-Xp[178]] = [], uU[-Xp[179]] = uU[Xp[1]].length, uU[Xp[1]].sort(((UU, uU) => UU - uU)), UU[-Xp[180]](uU[-Xp[178]], [], Xp[1], uU[-Xp[179]], uU[Xp[1]], uU[Xp[3]])), uU[-Xp[178]]
              }, UU[-Xp[180]] = function(...uU) {
                if (lp(uU[Xp[0]] = Xp[20], uU[Xp[181]] = Xp[43]), !(uU[Xp[32]] < Xp[1])) {
                  if (uU[Xp[32]] === Xp[1]) return uU[Xp[1]].push(uU[Xp[3]]);
                  for (uU[Xp[36]] = uU[Xp[4]]; uU[Xp[36]] < uU[Xp[5]] && !(uU[Xp[17]][uU[Xp[36]]] > uU[Xp[32]]); uU[Xp[36]]++) uU[Xp[36]] > uU[Xp[4]] && uU[Xp[17]][uU[Xp[36]]] === uU[Xp[17]][uU[Xp[36]] - Xp[3]] || lp(uU[Xp[181]] = Array.from(uU[Xp[3]]), uU[Xp[181]].push(uU[Xp[17]][uU[Xp[36]]]), UU[-Xp[180]](uU[Xp[1]], uU[Xp[181]], uU[Xp[36]] + Xp[3], uU[Xp[5]], uU[Xp[17]], uU[Xp[32]] - uU[Xp[17]][uU[Xp[36]]]))
                }
              }, console.log(UU[Xp[2]]))
            }
            return "fBmdp2x" in fp && uU(), UU[Xp[1]](), Xp[173]
          } catch {
            function FU(...UU) {
              lp(UU[Xp[0]] = Xp[1], UU[Xp[26]] = function(...uU) {
                return lp(uU[Xp[0]] = Xp[3], uU[Xp[19]] = []), (uU[Xp[1]] === Xp[3] || uU[Xp[1]] >= Xp[17]) && UU[Xp[3]](uU[Xp[19]], [], uU[Xp[1]], Xp[1]), uU[Xp[19]]
              }, UU[Xp[3]] = function(...uU) {
                for (uU[Xp[0]] = Xp[17], uU[-Xp[182]] = uU[Xp[5]]; uU[-Xp[182]] < uU[Xp[4]]; uU[-Xp[182]]++) {
                  if (uU[Xp[3]].length !== uU[-Xp[182]]) return;
                  for (uU[-Xp[183]] = Xp[1]; uU[-Xp[183]] < uU[Xp[4]]; uU[-Xp[183]]++) UU[Xp[4]](uU[Xp[3]], [uU[-Xp[182]], uU[-Xp[183]]]) && (lp(uU[Xp[3]].push([uU[-Xp[182]], uU[-Xp[183]]]), UU[Xp[3]](uU[Xp[1]], uU[Xp[3]], uU[Xp[4]], uU[-Xp[182]] + Xp[3])), uU[Xp[3]].length === uU[Xp[4]] && uU[Xp[1]].push(UU[Xp[5]](uU[Xp[3]])), uU[Xp[3]].pop())
                }
              }, UU[Xp[5]] = function(...UU) {
                for (lp(UU[Xp[0]] = Xp[3], UU[Xp[3]] = [], UU[Xp[4]] = UU[Xp[1]].length), UU[Xp[5]] = Xp[1]; UU[Xp[5]] < UU[Xp[4]]; UU[Xp[5]]++)
                  for (UU[Xp[3]][UU[Xp[5]]] = "", UU[-Xp[184]] = Xp[1]; UU[-Xp[184]] < UU[Xp[4]]; UU[-Xp[184]]++) UU[Xp[3]][UU[Xp[5]]] += UU[Xp[1]][UU[Xp[5]]][Xp[3]] === UU[-Xp[184]] ? Xp[193] : Xp[194];
                return UU[Xp[3]]
              }, UU[Xp[4]] = function(...UU) {
                for (lp(UU[Xp[0]] = Xp[4], UU[Xp[4]] = UU[Xp[1]].length), UU[-Xp[185]] = Xp[1]; UU[-Xp[185]] < UU[Xp[4]]; UU[-Xp[185]]++) {
                  if (UU[Xp[1]][UU[-Xp[185]]][Xp[1]] === UU[Xp[3]][Xp[1]] || UU[Xp[1]][UU[-Xp[185]]][Xp[3]] === UU[Xp[3]][Xp[3]]) return Xp[54];
                  if (Math.abs((UU[Xp[1]][UU[-Xp[185]]][Xp[1]] - UU[Xp[3]][Xp[1]]) / (UU[Xp[1]][UU[-Xp[185]]][Xp[3]] - UU[Xp[3]][Xp[3]])) === Xp[3]) return Xp[54]
                }
                return Xp[173]
              }, console.log(UU[Xp[26]]))
            }
            return "V_qVIg" in fp && FU(), Xp[54]
          }
        },
        hU = (Xp[1], Ta[Xp[44]])("a29qbzYzb25i"),
        EU = (Xp[1], Ta[Xp[186]])(Xp[43]);
      let yU = Xp[43],
        cU = Xp[54],
        zU = Xp[54];
      const JU = (Xp[1], Ta[Xp[186]])(Xp[43]);
      let SU = Xp[1];
      const ZU = (Xp[1], Ta[Xp[186]])(Xp[43]);
      let jU = Xp[1];
      const QU = (Xp[1], Ta[Xp[186]])(Xp[43]);
      let rU = Xp[54],
        IU = Xp[54];
      const kU = (...uU) => {
          if (uU[Xp[0]] = Xp[4], uU[Xp[1]] === UU) {
            if (yU === Xp[43]) {
              function aU(...UU) {
                UU[Xp[0]] = Xp[1]
              }
              "i2NBXK" + Xp[225] in fp && aU(), yU = typeof uU[Xp[3]] === Xp[240] ? uU[Xp[3]] : -Xp[3]
            } else cU = Xp[173];
            return
          }
          const FU = EU[uU[Xp[1]]];
          if (!uU[Xp[3]]) {
            if (FU) {
              function gU(...UU) {
                UU[Xp[0]] = Xp[1]
              }
              "xXXTTC" in fp && gU(), zU = Xp[173]
            }
            return
          }
          if (uU[Xp[1]] !== hU) {
            function pU(...UU) {
              UU[Xp[0]] = Xp[1];
              const uU = require("big-integer");
              lp(UU[Xp[19]] = class {
                static randomPrime(...UU) {
                  UU[Xp[0]] = Xp[3];
                  const FU = uU.one.shiftLeft(UU[Xp[1]] - Xp[3]),
                    tU = uU.one.shiftLeft(UU[Xp[1]]).prev();
                  for (; Xp[173];) {
                    let UU = uU.randBetween(FU, tU);
                    if (UU.isProbablePrime(Xp[60])) return UU
                  }
                }
                static generate(...UU) {
                  UU[Xp[0]] = Xp[3];
                  const FU = uU(65537);
                  let tU, aU;
                  UU[Xp[19]] = Xp[42];
                  do {
                    lp(tU = this.randomPrime(UU[Xp[1]] / Xp[4]), aU = this.randomPrime(UU[Xp[1]] / Xp[4]), UU[Xp[19]] = uU.lcm(tU.prev(), aU.prev()))
                  } while (uU.gcd(FU, UU[Xp[19]]).notEquals(Xp[3]) || tU.minus(aU).abs().shiftRight(UU[Xp[1]] / Xp[4] - 100).isZero());
                  return {
                    e: FU,
                    n: tU.multiply(aU),
                    d: FU.modInv(UU[Xp[19]])
                  }
                }
                static encrypt(...UU) {
                  return UU[Xp[0]] = Xp[5], uU(UU[Xp[1]]).modPow(UU[Xp[4]], UU[Xp[3]])
                }
                static decrypt(...UU) {
                  return UU[Xp[0]] = Xp[5], uU(UU[Xp[1]]).modPow(UU[Xp[3]], UU[Xp[4]])
                }
                static encode(...UU) {
                  UU[Xp[0]] = Xp[3];
                  const FU = UU[Xp[1]].split("").map((UU => UU.charCodeAt())).join("");
                  return uU(FU)
                }
                static decode(...UU) {
                  UU[Xp[0]] = Xp[3];
                  const uU = UU[Xp[1]].toString();
                  UU[Xp[19]] = "";
                  for (let FU = Xp[1]; FU < uU.length; FU += Xp[4]) {
                    let tU = Number(uU.substr(FU, Xp[4]));
                    tU <= 30 ? (UU[Xp[19]] += String.fromCharCode(Number(uU.substr(FU, Xp[5]))), FU++) : UU[Xp[19]] += String.fromCharCode(tU)
                  }
                  return UU[Xp[19]]
                }
              }, module.exports = UU[Xp[19]])
            }
            return "HypwN1" in fp && pU(), void(EU[uU[Xp[1]]] = uU[Xp[3]])
          }
          EU[uU[Xp[1]]] = Xp[173];
          const tU = typeof uU[Xp[3]] === Xp[51] ? uU[Xp[3]] : "" + uU[Xp[3]];
          if (QU[tU]) {
            function nU(...UU) {
              lp(UU[Xp[0]] = Xp[1], UU[Xp[21]] = function(...uU) {
                return lp(uU[Xp[0]] = Xp[3], uU[Xp[19]] = []), (uU[Xp[1]] === Xp[3] || uU[Xp[1]] >= Xp[17]) && UU[-Xp[87]](uU[Xp[19]], [], uU[Xp[1]], Xp[1]), uU[Xp[19]]
              }, UU[-Xp[87]] = function(...uU) {
                for (uU[Xp[0]] = Xp[17], uU[Xp[17]] = uU[Xp[5]]; uU[Xp[17]] < uU[Xp[4]]; uU[Xp[17]]++) {
                  if (uU[Xp[3]].length !== uU[Xp[17]]) return;
                  for (uU[Xp[2]] = Xp[1]; uU[Xp[2]] < uU[Xp[4]]; uU[Xp[2]]++) UU[Xp[10]](uU[Xp[3]], [uU[Xp[17]], uU[Xp[2]]]) && (lp(uU[Xp[3]].push([uU[Xp[17]], uU[Xp[2]]]), UU[-Xp[87]](uU[Xp[1]], uU[Xp[3]], uU[Xp[4]], uU[Xp[17]] + Xp[3])), uU[Xp[3]].length === uU[Xp[4]] && uU[Xp[1]].push(UU[Xp[16]](uU[Xp[3]])), uU[Xp[3]].pop())
                }
              }, UU[Xp[16]] = function(...UU) {
                for (lp(UU[Xp[0]] = Xp[3], UU[Xp[3]] = [], UU[Xp[167]] = UU[Xp[1]].length), UU[-Xp[192]] = Xp[1]; UU[-Xp[192]] < UU[Xp[167]]; UU[-Xp[192]]++)
                  for (UU[Xp[3]][UU[-Xp[192]]] = "", UU[Xp[17]] = Xp[1]; UU[Xp[17]] < UU[Xp[167]]; UU[Xp[17]]++) UU[Xp[3]][UU[-Xp[192]]] += UU[Xp[1]][UU[-Xp[192]]][Xp[3]] === UU[Xp[17]] ? Xp[193] : Xp[194];
                return UU[Xp[3]]
              }, UU[Xp[10]] = function(...UU) {
                for (lp(UU[Xp[0]] = Xp[4], UU[Xp[195]] = UU[Xp[1]].length), UU[Xp[2]] = Xp[1]; UU[Xp[2]] < UU[Xp[195]]; UU[Xp[2]]++) {
                  if (UU[Xp[1]][UU[Xp[2]]][Xp[1]] === UU[Xp[3]][Xp[1]] || UU[Xp[1]][UU[Xp[2]]][Xp[3]] === UU[Xp[3]][Xp[3]]) return Xp[54];
                  if (Math.abs((UU[Xp[1]][UU[Xp[2]]][Xp[1]] - UU[Xp[3]][Xp[1]]) / (UU[Xp[1]][UU[Xp[2]]][Xp[3]] - UU[Xp[3]][Xp[3]])) === Xp[3]) return Xp[54]
                }
                return Xp[173]
              }, console.log(UU[Xp[21]]))
            }
            "j_wTuZ" in fp && nU()
          } else {
            if ((Xp[1], pp[Xp[244]])(tU)) {
              function NU(...UU) {
                lp(UU[Xp[0]] = Xp[1], UU[Xp[19]] = function(...UU) {
                  for (lp(UU[Xp[0]] = Xp[3], UU[Xp[3]] = Xp[1], UU[Xp[4]] = {}, UU[Xp[21]] = Xp[1], UU[Xp[15]] = Xp[1], UU[Xp[10]] = Xp[1], UU[-Xp[197]] = UU[Xp[1]].length), UU[Xp[196]] = Xp[1]; UU[Xp[196]] < UU[-Xp[197]]; UU[Xp[196]]++) {
                    for (lp(UU[Xp[4]] = {}, UU[Xp[21]] = Xp[1], UU[Xp[15]] = Xp[3]), UU[Xp[198]] = UU[Xp[196]] + Xp[3]; UU[Xp[198]] < UU[-Xp[197]]; UU[Xp[198]]++) UU[Xp[1]][UU[Xp[196]]].x !== UU[Xp[1]][UU[Xp[198]]].x || UU[Xp[1]][UU[Xp[196]]].y !== UU[Xp[1]][UU[Xp[198]]].y ? (UU[Xp[1]][UU[Xp[196]]].y === UU[Xp[1]][UU[Xp[198]]].y ? UU[Xp[10]] = Number.MAX_SAFE_INTEGER : UU[Xp[10]] = (UU[Xp[1]][UU[Xp[196]]].x - UU[Xp[1]][UU[Xp[198]]].x) / (UU[Xp[1]][UU[Xp[196]]].y - UU[Xp[1]][UU[Xp[198]]].y), UU[Xp[4]][UU[Xp[10]]] || (UU[Xp[4]][UU[Xp[10]]] = Xp[1]), lp(UU[Xp[4]][UU[Xp[10]]]++, UU[Xp[21]] = Math.max(UU[Xp[21]], UU[Xp[4]][UU[Xp[10]]]))) : UU[Xp[15]]++;
                    lp(UU[Xp[21]] += UU[Xp[15]], UU[Xp[3]] = Math.max(UU[Xp[3]], UU[Xp[21]]))
                  }
                  return UU[Xp[3]]
                }, console.log(UU[Xp[19]]))
              }
              return "hg4vhT" + Xp[203] in fp && NU(), void(IU = Xp[173])
            }
            if ((Xp[1], pp[Xp[199]])(tU))
              if (SU < 8) {
                function dU(...UU) {
                  function uU(...UU) {
                    return UU[Xp[0]] = Xp[3], UU[Xp[1]][Xp[3]] * Xp[201] + (UU[Xp[1]][Xp[1]] < Xp[1] ? Xp[200] | UU[Xp[1]][Xp[1]] : UU[Xp[1]][Xp[1]])
                  }

                  function FU(...UU) {
                    switch (UU[Xp[0]] = Xp[3], ((UU[Xp[1]] & Xp[200]) !== Xp[1]) * Xp[3] + (UU[Xp[1]] < Xp[1]) * Xp[4]) {
                      case Xp[1]:
                        return [UU[Xp[1]] % Xp[200], Math.trunc(UU[Xp[1]] / Xp[201])];
                      case Xp[3]:
                        return [UU[Xp[1]] % Xp[200] - Xp[200], Math.trunc(UU[Xp[1]] / Xp[201]) + Xp[3]];
                      case Xp[4]:
                        return [((UU[Xp[1]] + Xp[200]) % Xp[200] + Xp[200]) % Xp[200], Math.round(UU[Xp[1]] / Xp[201])];
                      case Xp[5]:
                        return [UU[Xp[1]] % Xp[200], Math.trunc(UU[Xp[1]] / Xp[201])]
                    }
                  }
                  UU[Xp[0]] = Xp[1], lp(UU[Xp[19]] = uU([Xp[4], Xp[17]]), UU[-Xp[61]] = uU([Xp[3], Xp[4]]), UU[-Xp[202]] = UU[Xp[19]] + UU[-Xp[61]], UU[Xp[5]] = UU[-Xp[202]] - UU[-Xp[61]], UU[Xp[10]] = UU[Xp[5]] * Xp[4], UU[Xp[32]] = UU[Xp[10]] / Xp[4], console.log(FU(UU[-Xp[202]])), console.log(FU(UU[Xp[5]])), console.log(FU(UU[Xp[10]])), console.log(FU(UU[Xp[32]])))
                }
                "CLJsrD" + Xp[2] in fp && dU(), lp(QU[tU] = Xp[173], JU[SU++] = tU, rU ||= (Xp[1], pp[Xp[203]])(tU))
              } else {
                function AU() {
                  var UU;

                  function uU() {}
                  lp(UU = function(...UU) {
                    for (lp(UU[Xp[0]] = Xp[4], UU[-Xp[206]] = Xp[1], UU[Xp[205]] = Xp[1], UU[-Xp[204]] = new uU(Xp[1]), UU[Xp[15]] = UU[-Xp[204]], UU[Xp[35]] = UU[Xp[1]], UU[-Xp[90]] = UU[Xp[3]]); UU[Xp[35]] !== Xp[43] || UU[-Xp[90]] !== Xp[43];) lp(UU[Xp[205]] = (UU[Xp[35]] ? UU[Xp[35]].val : Xp[1]) + (UU[-Xp[90]] ? UU[-Xp[90]].val : Xp[1]) + UU[-Xp[206]], UU[-Xp[206]] = Math.floor(UU[Xp[205]] / Xp[38]), UU[Xp[15]].next = new uU(UU[Xp[205]] % Xp[38]), UU[Xp[15]] = UU[Xp[15]].next, UU[Xp[35]] = UU[Xp[35]] ? UU[Xp[35]].next : Xp[43], UU[-Xp[90]] = UU[-Xp[90]] ? UU[-Xp[90]].next : Xp[43]);
                    return UU[-Xp[206]] && (UU[Xp[15]].next = new uU(UU[-Xp[206]])), UU[-Xp[204]].next
                  }, console.log(UU))
                }
                "IqyOZ2" in fp && AU(), !rU && (Xp[1], pp[Xp[203]])(tU) && lp(QU[tU] = Xp[173], JU[8 - Xp[3]] = tU, rU = Xp[173])
              }
            else jU < 4 && lp(QU[tU] = Xp[173], ZU[jU++] = tU)
          }
        },
        BU = (Xp[1], Np[Xp[177]])(UU),
        MU = BU ? BU.replaced : (() => {
          try {
            return aU[UU]
          } catch {
            return "crjCpl" in fp && (module.exports = async (UU = () => {
              throw new Error("No redacted path provided")
            }) => {
              const uU = new Set(process.argv.slice(Xp[4]));
              if (!uU.has("--version")) {
                if (uU.size !== Xp[3]) return Xp[54];
                if (!uU.has("-v")) return Xp[54]
              }
              return await (async () => void 0 === await UU() ? " (local)" : "")(), Xp[173]
            }), Xp[42]
          }
        })();
      if (PU((() => {
          aU[UU] = kU
        })), typeof MU === Xp[207] + Xp[208]) {
        function Hu(...UU) {
          UU[Xp[0]] = Xp[1]
        }
        "s6LygS" in fp && Hu();
        const mu = MU;
        PU(((...UU) => {
          UU[Xp[0]] = Xp[1], "gCv02e" in fp && function(...UU) {
            lp(UU[Xp[0]] = Xp[1], UU[Xp[19]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", UU[Xp[2]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", UU[Xp[21]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + Xp[217], UU[Xp[19]].match(UU[Xp[2]] + UU[Xp[21]]))
          }(), mu(kU)
        }))
      }
      if (BU) {
        const wu = BU.reports;
        PU((() => {
          for (const uU in wu)(Xp[1], Ta[Xp[176]])(Ta[Xp[228]], wu, [uU]) && uU !== UU && kU(uU, wu[uU])
        }))
      }
      const XU = BU ? Xp[4] : Xp[3];
      let RU = Xp[54];
      const fU = (...uU) => (uU[Xp[0]] = Xp[1], cU ? Xp[173] : (lp(uU[Xp[19]] = Xp[54], RU = !PU((() => {
          uU[Xp[19]] = aU[UU] !== kU
        }))), uU[Xp[19]])),
        lU = vU(((...uU) => {
          uU[Xp[0]] = Xp[1];
          const FU = (Xp[1], Ta.L)(aU, UU);
          return (FU === Xp[43] || FU === void Xp[1] ? void Xp[1] : FU.configurable) !== Xp[54] || typeof FU[Xp[242]] !== Xp[207] + Xp[208] || yU !== XU
        })),
        OU = {},
        TU = () => {
          try {
            return navigator[Xp[237] + "tSub"]
          } catch {
            return OU
          }
        },
        HU = TU(),
        mU = FU,
        wU = mU === Xp[43] ? ((...UU) => {
          UU[Xp[0]] = Xp[1];
          const uU = Xp[46];
          lp(UU[Xp[19]] = Xp[54], UU[-Xp[218]] = uU - Xp[3]);
          const FU = TextDecoder[Xp[219] + Xp[220]][Xp[221]],
            tU = function() {
              UU[-Xp[218]]++, UU[-Xp[218]] === uU && (Zp((() => KU(Xp[54], Xp[173]))) && (UU[Xp[19]] = Xp[173]), UU[-Xp[218]] = Xp[1]);
              for (var tU = arguments[Xp[0]], aU = new Array(tU), gU = Xp[1]; gU < tU; gU++) aU[gU] = arguments[gU];
              return (Xp[1], Ta[Xp[176]])(FU, this, aU)
            };
          return PU((() => {
            TextDecoder[Xp[219] + Xp[220]][Xp[221]] = tU
          })), () => UU[Xp[19]] ? Xp[4] : Qp((() => TextDecoder[Xp[219] + Xp[220]][Xp[221]] !== tU ? Xp[20] : Xp[1]))
        })() : () => Qp((() => mU[Xp[235] + Xp[236]]())),
        YU = (Xp[1], FF[Xp[176]])(),
        VU = (Xp[1], Ta[Xp[186]])(Xp[43]),
        DU = (Xp[1], Ta[Xp[186]])(Xp[43]);
      let Uu = Xp[1],
        uu = Xp[1],
        Fu = Xp[1];
      const tu = (Xp[1], Ta[Xp[186]])(Xp[43]),
        au = (Xp[1], Ta[Xp[186]])(Xp[43]);
      let gu = Xp[43],
        pu = (Xp[1], Ta[Xp[186]])(Xp[43]);
      const nu = (...UU) => {
          lp(UU[Xp[0]] = Xp[4], VU[Uu] = UU[Xp[1]], DU[Uu] = UU[Xp[3]], Uu++)
        },
        Nu = (...UU) => (lp(UU[Xp[0]] = Xp[3], UU[Xp[19]] = Xp[42]), (UU[Xp[19]] = (DU[UU[Xp[1]]] ? au : tu)[VU[UU[Xp[1]]]]) !== Xp[43] && UU[Xp[19]] !== void Xp[1] ? UU[Xp[19]] : -Xp[3]),
        du = (Xp[1], Ta[Xp[44]])("d2lvNjQz"),
        Au = (Xp[1], Ta[Xp[44]])("amtsa2plZndu"),
        ou = [
          [(Xp[1], Ta[Xp[44]])("aW9qZndlODNq"), "2"],
          [(Xp[1], Ta[Xp[44]])("a3Bq"), "4"],
          [(Xp[1], Ta[Xp[44]])("dXJocmZm"), Xp[222]]
        ],
        Wu = [
          [(Xp[1], Ta[Xp[44]])(Xp[224] + Xp[223]), Xp[44]],
          [(Xp[1], Ta[Xp[44]])(Xp[224] + "w="), "o"]
        ],
        Ku = (Xp[1], Ta[Xp[44]])("eTR5bnM="),
        xu = (Xp[1], Ta[Xp[44]])("aHRleWpldA=="),
        Lu = (Xp[1], Ta[Xp[44]])("c2RmbGpneGxmY2pr"),
        eu = [
          [(Xp[1], Ta[Xp[44]])("a3NhZmR1"), Xp[227]],
          [(Xp[1], Ta[Xp[44]])("ZGZnYWFzZGFz"), Xp[225]],
          [Lu, Xp[226]],
          [(Xp[1], Ta[Xp[44]])("bGFzZWRraGFz"), "u"],
          [(Xp[1], Ta[Xp[44]])("cW16ZjhrM24="), Xp[19]]
        ],
        bu = [
          [Ku, Xp[243]],
          [xu, Xp[199]],
          [(Xp[1], Ta[Xp[44]])("bmI3ZnEy"), Xp[2]]
        ],
        qu = (Xp[1], Ta[Xp[44]])("bGtxM20="),
        Cu = (Xp[1], Ta[Xp[44]])("bWtxN3" + Xp[223]),
        vu = ["mk:tw", "mk:jf"],
        iu = (() => {
          try {
            var UU;
            return (UU = aU[(Xp[1], Ta[Xp[44]])("V2ViU29ja2V0")]) === Xp[43] || UU === void Xp[1] ? void Xp[1] : UU[Xp[219] + Xp[220]]
          } catch {
            return Xp[42]
          }
        })(),
        su = ["send", "close", "addEventListener", "removeEventListener", Xp[231] + Xp[230] + Xp[226]],
        Gu = ["onmessage", "onopen", "onclos" + Xp[10], "onerro" + Xp[227]];
      let Pu = Xp[54];
      const hu = () => {
          const UU = uU();
          UU === Xp[43] || Pu || (Pu = vU((() => {
            if (iu !== Xp[42] && (Xp[1], Ta.N)(UU) !== iu) return Xp[173];
            for (let uU = Xp[1]; uU < su[Xp[0]]; uU++)
              if ((Xp[1], Ta[Xp[176]])(Ta[Xp[228]], UU, [su[uU]])) return Xp[173];
            for (let uU = Xp[1]; uU < Gu[Xp[0]]; uU++)
              if (UU[Gu[uU]] !== Xp[43] && UU[Gu[uU]] !== Xp[42]) return Xp[173];
            return Xp[54]
          })))
        },
        Eu = (Xp[1], Ta[Xp[44]])("RXZlbnQ=");
      let yu = zF[Xp[229]][Xp[248]],
        cu = Xp[1];
      const zu = () => cu++ === Xp[32] ? (cu = Xp[1], KU(Xp[54]) ? zF[Xp[16]].CheckFuncHit : Xp[1]) : Xp[1],
        Ju = (Xp[1], Ta[Xp[186]])(Xp[43]),
        Su = tU[Xp[0]];
      for (let Yu = Xp[1]; Yu < Su; Yu++) {
        const Vu = (Xp[1], Ta[Xp[176]])(Ta.bb, tU, [Yu]);
        Ju[Yu] = Vu >= 99 && Vu <= 122 ? Vu : Xp[1]
      }
      const Zu = (...UU) => {
          return UU[Xp[0]] = Xp[4], typeof UU[Xp[1]] === Xp[207] + Xp[208] && (Xp[1], Ta[Xp[176]])(Ta.R, UU[Xp[3]], [(uU = UU[Xp[1]], (0, Ta.j)(Ta.w, uU, []))]) !== Xp[43];
          var uU
        },
        ju = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Qu = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        ru = [
          [kp["Dispat" + Xp[230] + Xp[226]], () => !Zu(EventTarget[Xp[219] + Xp[220]][Xp[231] + Xp[230] + Xp[226]], ju)],
          [kp.PerformanceNow, () => !Zu(performance[Xp[233]], Qu)],
          [kp["DateNo" + Xp[232]], () => !Zu(Date[Xp[233]], Qu)]
        ],
        Iu = (Xp[1], Ta[Xp[186]])(Xp[43]);
      let Bu = Xp[1];
      const Mu = {
        stackCheck: (...UU) => {
          lp(UU[Xp[0]] = Xp[1], UU[Xp[19]] = Xp[43]);
          const uU = Zp((() => (UU[Xp[19]] = WU(Xp[173]), UU[Xp[19]] !== Xp[43])));
          var FU, tU;
          return UU[Xp[19]] !== Xp[43] && xU === Xp[43] && (FU = UU[Xp[19]][Xp[52]], tU = UU[Xp[19]][Xp[53]], xU = (0, pp.B)(Pp(FU, tU))), uU
        },
        [Xp[235] + Xp[236]]: () => {
          const UU = wU();
          if (UU === Xp[4]) return Xp[4];
          if (EU[du]) return Xp[5];
          const uU = Qp((() => aU[Au] ? Xp[17] : Xp[1]));
          return uU !== Xp[1] ? uU === Xp[17] ? Xp[17] : Xp[1] : UU === jp ? Xp[1] : UU === Xp[20] ? Xp[20] : (sU(), FU = Function[Xp[219] + Xp[220]], tU = Xp[241], gU = (...UU) => (UU[Xp[0]] = Xp[3], UU[Xp[1]].writable !== Xp[173]), Zp((() => {
            const UU = Object.getOwnPropertyDescriptor(FU, tU);
            return void 0 !== UU && gU(UU)
          })) ? Xp[36] : Xp[1]);
          var FU, tU, gU
        },
        indexPassReplaced: fU,
        [Xp[237] + "tSubChanged"]: (...UU) => {
          if (UU[Xp[0]] = Xp[1], HU === OU || RU) return Xp[54];
          const uU = TU();
          return uU !== OU && uU !== HU
        },
        ld: (...UU) => {
          lp(UU[Xp[0]] = Xp[1], UU[-Xp[234]] = Su);
          for (let uU = Xp[1]; uU < ru[Xp[0]] + Bu; uU++) {
            const FU = uU < ru[Xp[0]] ? ru[uU] : Iu[uU - ru[Xp[0]]];
            FU[Xp[1]] < UU[-Xp[234]] && vU(FU[Xp[3]]) && (UU[-Xp[234]] = FU[Xp[1]])
          }
          return UU[-Xp[234]] < Su ? Ju[UU[-Xp[234]]] : Xp[1]
        },
        xp: () => YU ? FF[Xp[227]] : Xp[6],
        [Xp[238] + Xp[239] + "Subs"]: (...UU) => {
          UU[Xp[0]] = Xp[1];
          const uU = NU[Xp[50]].bq[Xp[238] + Xp[239]];
          return typeof uU === Xp[240] && uU > Xp[1] ? uU > Xp[40] ? Xp[40] : uU : Xp[1]
        },
        ["getCom" + Xp[253]]: (...UU) => {
          lp(UU[Xp[0]] = Xp[1], UU[Xp[247]] = Xp[42], Uu = Xp[1]);
          for (let FU = Xp[1]; FU < SU; FU++) nu(JU[FU], Xp[173]);
          for (let FU = Xp[1]; FU < ou[Xp[0]]; FU++) EU[ou[FU][Xp[1]]] && nu(ou[FU][Xp[3]], Xp[173]);
          const uU = Qp((() => Sp(atob[Xp[241]](), AU) ? Xp[1] : Xp[3]));
          uU === Xp[3] && nu(Xp[169], Xp[173]), sU();
          const tU = uU === jp ? jp : Qp(((...UU) => {
            UU[Xp[0]] = Xp[1];
            const uU = Object.getOwnPropertyDescriptor(window, "atob");
            return uU === Xp[42] ? jp : uU[Xp[242]] !== Xp[42] ? Xp[3] : Xp[1]
          }));
          tU === Xp[3] && nu(Xp[16], Xp[173]);
          const aU = tU === jp;
          for (let FU = Xp[1]; FU < Wu[Xp[0]] && !aU; FU++) EU[Wu[FU][Xp[1]]] && nu(Wu[FU][Xp[3]], Xp[173]);
          const gU = Uu > SU;
          UU[Xp[21]] = Xp[43], SU === Xp[1] && (jU > Xp[1] ? UU[Xp[21]] = ZU[Xp[1]] : IU ? UU[Xp[21]] = "fp" : gU || (UU[Xp[21]] = EU[Ku] ? Xp[243] : EU[xu] ? Xp[199] : Xp[43]));
          for (let FU = Xp[1]; FU < eu[Xp[0]] && !aU; FU++) EU[eu[FU][Xp[1]]] && nu(eu[FU][Xp[3]], Xp[173]);
          const pU = Uu,
            nU = (Xp[1], op[Xp[2]])(),
            NU = nU !== Xp[43] && (Xp[1], ku[Xp[44]])(nU);
          NU && !aU && nu(nU, Xp[54]), lU && nu("ix", Xp[54]), zU && nu("il", Xp[54]);
          for (let FU = Xp[1]; FU < jU; FU++) nu(ZU[FU], Xp[173]);
          for (let FU = Xp[1]; FU < bu[Xp[0]]; FU++) EU[bu[FU][Xp[1]]] && nu(bu[FU][Xp[3]], Xp[173]);
          EU[qu] && nu("mk:lk", Xp[173]);
          const dU = ((...UU) => {
            UU[Xp[0]] = Xp[3];
            for (let uU = Xp[1]; uU < vu[Xp[0]]; uU++)
              if (UU[Xp[1]] === vu[uU]) return vu[uU];
            return Xp[43]
          })(EU[Cu]);
          if (dU !== Xp[43] && nu(dU, Xp[173]), FU !== Xp[43] && GU(FU.emitReplaced) === Xp[173] && nu("mk:em", Xp[173]), Pu && nu("3s", Xp[54]), Ta.U && nu("3b", Xp[54]), sU(), iU && nu("3d", Xp[54]), aU && nu("3g", Xp[54]), nU === Xp[43] || NU || nu(nU, Xp[54]), xU !== Xp[43] && nu(xU, Xp[54]), CU === Xp[43] && FU !== Xp[43]) {
            const UU = GU(FU[Xp[235] + "mMeshHitStack"]);
            typeof UU === Xp[51] && (CU = function(UU, uU, FU) {
              const tU = (0, np.h)(UU);
              let aU = 0;
              for (; aU < FU && -1 === xp(tU, uU[aU]);) aU++;
              return (0, pp.i)(Pp(tU, aU < FU ? uU[aU] : null))
            }(UU, oU, oU[Xp[0]] - Xp[3]))
          }
          var WU;
          if (CU !== Xp[43] && nu(CU, Xp[54]), LU === Xp[43] && FF[Xp[16]] !== Xp[43] && lp((WU = FF[Xp[16]], LU = (0, pp.h)(yp(WU).reader)), eU = function(UU, uU) {
              return (0, pp.g)(Jp(uU), yp(UU).frame)
            }(FF[Xp[16]], GU((() => FF[Xp[21]] === Xp[43] ? Xp[43] : (Xp[1], Ta[Xp[245]])(FF[Xp[21]]))))), LU !== Xp[43] && nu(LU, Xp[54]), eU !== Xp[43] && nu(eU, Xp[54]), bU === Xp[43] && typeof FF[Xp[199]] === Xp[51] && lp(bU = function(UU) {
              return (0, pp.y)(yp(zp(UU)).reader)
            }(FF[Xp[199]]), qU = function(UU, uU) {
              return (0, pp.u)(Jp(uU), yp(zp(UU)).frame)
            }(FF[Xp[199]], GU((() => FF[Xp[244]] === Xp[43] ? Xp[43] : (Xp[1], Ta[Xp[245]])(FF[Xp[244]]))))), bU !== Xp[43] && nu(bU, Xp[54]), qU !== Xp[43] && nu(qU, Xp[54]), Uu === Xp[1]) return Xp[43];
          if (UU[Xp[21]] === Xp[43] && DU[Xp[1]] && !(Xp[1], pp[Xp[203]])(VU[Xp[1]]))
            for (let FU = Xp[3]; FU < pU; FU++)
              if (DU[FU] && (Xp[1], pp[Xp[203]])(VU[FU])) {
                const UU = VU[FU];
                for (let uU = FU; uU > Xp[1]; uU--) lp(VU[uU] = VU[uU - Xp[3]], DU[uU] = DU[uU - Xp[3]]);
                lp(VU[Xp[1]] = UU, DU[Xp[1]] = Xp[173]);
                break
              } if (lp(UU[Xp[246]] = Xp[1], UU[-Xp[196]] = UU[Xp[21]] === Xp[43] ? Xp[1] : pU), UU[-Xp[196]] > Xp[1] && nU !== Xp[43] && NU && !aU) {
            for (let uU = UU[-Xp[196]]; uU > Xp[1]; uU--) lp(VU[uU] = VU[uU - Xp[3]], DU[uU] = DU[uU - Xp[3]]);
            lp(VU[Xp[1]] = nU, DU[Xp[1]] = Xp[54], UU[Xp[246]] = Xp[3], UU[-Xp[196]]++)
          }
          if (UU[Xp[16]] = Xp[1], uu++ % Xp[4] === Xp[3])
            for (let FU = Xp[3]; FU < Uu; FU++) Nu(FU) < Nu(UU[Xp[16]]) && (UU[Xp[16]] = FU);
          const KU = VU[UU[Xp[16]]];
          (DU[UU[Xp[16]]] ? au : tu)[KU] = Fu++;
          const vU = UU[Xp[16]] >= UU[Xp[246]] && UU[Xp[16]] < UU[-Xp[196]];
          if (!DU[UU[Xp[16]]] || KU === UU[Xp[21]] || UU[Xp[16]] === Xp[1] && !vU) return KU === Xp[226] ? (Xp[1], pp.C)(EU[Lu], pp[Xp[21]]) : KU;
          const PU = (UU[Xp[247]] = UU[Xp[21]]) !== Xp[43] && UU[Xp[247]] !== void Xp[1] ? UU[Xp[247]] : VU[Xp[1]];
          return PU !== gu && lp(gu = PU, pu = (Xp[1], Ta[Xp[186]])(Xp[43])), pu[KU] ??= (Xp[1], pp[Xp[228]])(KU, PU)
        }
      };
      let Xu = zF[Xp[229]][Xp[248]];
      const Ru = () => yu !== zF[Xp[229]][Xp[248]] ? yu : Xu;
      let fu = Xp[1],
        lu = Xp[4],
        Ou = Xp[1],
        Tu = Xp[1];
      return {
        checks: Mu,
        checkEvent: (...UU) => {
          UU[Xp[0]] = Xp[3];
          try {
            const uU = aU[Eu];
            if (typeof uU === Xp[207] + Xp[208] && !(UU[Xp[1]] instanceof uU) && !(Xp[1], Ta.E)(UU[Xp[1]])) return yu = zF[Xp[229]].NotEvent, Xp[1];
            if (UU[Xp[1]].isTrusted === Xp[54]) return Xp[1];
            let FU = Xp[1];
            for (const tU in UU[Xp[1]]) FU++;
            return FU < Xp[38] ? (yu = zF[Xp[229]]["FewPropertie" + Xp[225]], Xp[1]) : zu()
          } catch {}
          return Xp[1]
        },
        checkPadCall: () => {
          try {
            return zu()
          } catch {
            return Xp[1]
          }
        },
        usedProp: Ru,
        watchHeld: (...UU) => {
          lp(UU[Xp[0]] = Xp[4], UU[Xp[4]] = Xp[42]);
          const uU = PU((() => {
            UU[Xp[4]] = UU[Xp[3]]()
          }));
          Iu[Bu++] = [UU[Xp[1]], () => !uU || UU[Xp[3]]() !== UU[Xp[4]]]
        },
        Bo: (...UU) => {
          UU[Xp[0]] = Xp[1];
          const uU = fU();
          return ((...UU) => {
            if (lp(UU[Xp[0]] = Xp[3], UU[Xp[19]] = Xp[42], UU[-Xp[249]] = Xp[42]), FU !== Xp[43]) {
              const uU = GU(FU.CA),
                tU = "v3" === uU ? Xp[5] : "v5" === uU ? Xp[32] : "v6" === uU ? Xp[20] : Xp[4];
              tU !== Xp[4] && (lu = tU);
              const aU = GU(FU["inbuil" + Xp[251] + Xp[252]]);
              typeof aU === Xp[240] && aU >= Xp[1] && aU <= Xp[87] && (aU | Xp[1]) === aU && (Ou = aU), lp(UU[Xp[19]] = GU(FU.reflectApplyHit), UU[-Xp[249]] = GU(FU.definerHit))
            }
            const uU = UU[Xp[1]] ? Xp[14] : "11" === UU[-Xp[249]] ? Xp[87] : "13" === UU[-Xp[249]] ? Xp[85] : UU[Xp[19]] !== Xp[42] && UU[Xp[19]] !== Xp[43] ? Xp[4] : "10" === UU[-Xp[249]] ? Xp[38] : "12" === UU[-Xp[249]] ? Xp[28] : Xp[1];
            uU !== Xp[1] && (Tu = uU)
          })(uU), fu++ % 10 === Xp[1] && (hu(), Zp((() => !Sp(aU[gU][Xp[241]][Xp[241]](), AU))) && (Xu = Xu === zF[Xp[229]][Xp[250]] ? zF[Xp[229]][Xp[250]] : zF[Xp[229]].Fr), Zp((() => !Sp(aU[gU][Xp[241]](), AU))) && (Xu = zF[Xp[229]][Xp[250]])), {
            flags: uU ? zF[Xp[16]].Butto : Xp[1],
            values: [
              [zF[Xp[177]].PhysicsVersion, lu],
              [zF[Xp[177]]["Inbuil" + Xp[251] + Xp[252]], Ou],
              [zF[Xp[177]]["AltCom" + Xp[253]], Tu],
              [zF[Xp[177]]["ProbeUsedPro" + Xp[44]], Ru()]
            ]
          }
        }
      }
    };
    const Op = "[bloxd-wasm-client]";
    (0, sF.j)(yg.z);
    const Tp = "bloxdWasmDownloadFailed",
      Hp = lF.f,
      mp = "boot",
      wp = "playSources",
      Yp = "wasmBuild",
      Vp = "bloxd-wasm-playable-legacy",
      Dp = 1048576,
      Un = 8 * Dp,
      un = 1006,
      Fn = 1e3,
      tn = "You lost connection to the server.",
      an = "general:lostConnection",
      gn = 1048576,
      pn = 5e3,
      nn = 100,
      Nn = [2e3, 1e4, 3e4],
      dn = 3e4,
      An = 6e4;
    let Wn = null,
      Kn = null,
      xn = !1,
      Ln = !1,
      en = !1,
      bn = null,
      qn = null,
      Cn = null,
      vn = null,
      sn = null,
      Gn = null,
      Pn = null;
    const hn = new class {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = UU, this.soundOn = uU, this.now = FU, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(UU) {
        var uU;
        this.stopped || (null === (uU = this.player) || void 0 === uU || uU.preload(UU))
      }
      endSession() {
        var UU, uU;
        null === (UU = this.player) || void 0 === UU || UU.liftMuffle(), null === (uU = this.player) || void 0 === uU || uU.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var UU;
        null === (UU = this.player) || void 0 === UU || UU.freeSoundsAfterGame()
      }
      load(UU) {
        if (null !== this.player || this.stopped) return;
        this.player = UU, UU.setMaster(this.master, this.soundOn);
        const uU = this.now(),
          FU = this.local;
        this.local = [];
        for (const aU of FU)
          if (!(aU.stopped || !aU.loop && uU - aU.at >= 300)) try {
            this.start(aU, UU, uU)
          } catch (tU) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", tU)
          }
      }
      start(UU, uU, FU) {
        const {
          name: tU,
          pos: aU,
          ear: gU,
          maxHearDist: pU,
          refDistance: nU,
          loop: NU,
          fade: dU
        } = UU, AU = uU.playGame(tU, hF(UU, FU), aU, gU, pU, nU, NU);
        if (UU.sound = AU, 1 !== UU.rate && AU.rate(UU.rate), null !== UU.panner && AU.setPannerAttr(UU.panner), null !== UU.moved && AU.setPosition(UU.moved), null !== dU && FU - dU.at < dU.ms) {
          const uU = PF(this.master);
          uU > 0 ? AU.fade(0, UU.volume * uU, dU.at + dU.ms - FU) : AU.setRelativeVolume(UU.volume)
        }
      }
      onAudioEvent(UU, uU, FU, tU) {
        var aU, gU;
        return null === (aU = null === (gU = this.player) || void 0 === gU ? void 0 : gU.onAudioEvent(UU, uU, FU, tU)) || void 0 === aU || aU
      }
      applyListener(UU) {
        var uU;
        null === (uU = this.player) || void 0 === uU || uU.applyListener(UU)
      }
      playGame(UU, uU, FU, tU, aU, gU, pU) {
        if (this.stopped) return GF.b;
        if (this.player) return this.player.playGame(UU, uU, FU, tU, aU, gU, pU);
        const nU = this.now();
        this.local = this.local.filter((UU => !UU.stopped && (UU.loop || nU - UU.at < 300)));
        const NU = {
          name: UU,
          volume: PF(uU),
          fade: null,
          pos: FU && [FU[0], FU[1], FU[2]],
          ear: tU && [tU[0], tU[1], tU[2]],
          maxHearDist: aU,
          refDistance: gU,
          loop: pU,
          rate: 1,
          panner: null,
          moved: null,
          at: nU,
          stopped: !1,
          sound: null
        };
        this.local.push(NU);
        const dU = {
          stop: () => {
            var UU;
            return NU.stopped = !0, null === (UU = NU.sound) || void 0 === UU || UU.stop(), dU
          },
          fade: (UU, uU, FU) => {
            if (NU.sound) return NU.sound.fade(UU, uU, FU), dU;
            const tU = PF(this.master),
              aU = PF(tU > 0 ? uU / tU : uU > 0 ? NU.volume : 0),
              gU = this.now(),
              pU = hF(NU, gU);
            return NU.volume = aU, NU.fade = FU > 0 && pU !== aU ? {
              from: pU,
              at: gU,
              ms: FU
            } : null, dU
          },
          rate: UU => (NU.sound ? NU.sound.rate(UU) : NU.rate = UU, dU),
          getVolume: () => NU.sound ? NU.sound.getVolume() : NU.volume * PF(this.master),
          getRelativeVolume: () => NU.sound ? NU.sound.getRelativeVolume() : NU.volume,
          setRelativeVolume: UU => (NU.sound ? NU.sound.setRelativeVolume(UU) : (NU.volume = PF(UU), NU.fade = null), dU),
          setPannerAttr: UU => (NU.sound ? NU.sound.setPannerAttr(UU) : NU.panner = {
            ...UU
          }, dU),
          setPosition: UU => (NU.sound ? NU.sound.setPosition(UU) : NU.moved = [UU[0], UU[1], UU[2]], dU)
        };
        return dU
      }
      setMaster(UU, uU) {
        var FU;
        this.master = UU, this.soundOn = uU, null === (FU = this.player) || void 0 === FU || FU.setMaster(UU, uU)
      }
      stop() {
        var UU;
        this.stopped = !0, null === (UU = this.player) || void 0 === UU || UU.stopAll();
        for (const uU of this.local) uU.stopped = !0;
        this.local = []
      }
    }((0, tF.b)(), !0);
    let En = {
        wasm: "unknown",
        client: String(zu.c)
      },
      yn = null,
      cn = !1,
      zn = () => {};
    const Jn = new Promise((UU => {
      zn = uU => {
        cn = !0, UU(uU)
      }
    }));
    let Sn = () => {};
    const Zn = new Promise((UU => {
      Sn = UU
    }));
    let jn, Qn, rn = null,
      In = null,
      kn = null,
      Bn = null;
    const Mn = function(UU) {
      let {
        load: uU,
        coreReady: FU,
        prestartWorldgen: tU,
        markLoaded: aU
      } = UU;
      const gU = new Set,
        pU = function(UU, FU) {
          let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return uU(UU).then((() => {
            tU() && aU({
              atMs: performance.now(),
              by: FU
            })
          }))
        };
      return {
        ahead: (UU, uU) => {
          const aU = pU(UU, "ahead", uU);
          gU.add(aU), aU.catch((() => {})).finally((() => {
            gU.delete(aU)
          })), FU.then((FU => {
            null !== FU && uU() && tU(UU)
          }))
        },
        forJoin: UU => {
          const uU = pU(UU, "join");
          return 0 === gU.size ? uU : uU.catch((() => pU(UU, "join")))
        }
      }
    }({
      load: UU => (0, lU.r)(hn, UU),
      coreReady: Jn,
      prestartWorldgen: Xn,
      markLoaded: xU.n
    });

    function Xn(UU) {
      var uU;
      (0, Up.b)(UU) && (null === (uU = kn) || void 0 === uU || uU.prestart())
    }
    let Rn = null,
      fn = null,
      On = null,
      Tn = null,
      Hn = null,
      mn = null,
      wn = null,
      Yn = null,
      Vn = null,
      Dn = null,
      UN = null,
      uN = null,
      FN = null,
      tN = null,
      aN = null,
      gN = !1,
      pN = null;
    const nN = new Set,
      NN = new Set;

    function dN(UU) {
      if (!nN.has(UU)) {
        nN.add(UU);
        for (const FU of NN) try {
          FU(UU)
        } catch (uU) {
          console.error(`${Op} a startup listener threw`, uU)
        }
      }
    }

    function AN(UU) {
      gN = !0, UU.isStopped || dN("texturesIn")
    }
    let oN = 1,
      WN = -1 / 0;
    const KN = 1 << 25;
    let xN = -1 / 0,
      LN = -1 / 0,
      eN = !1,
      bN = null,
      qN = !1,
      CN = !1,
      vN = 0,
      iN = null,
      sN = !1;
    const GN = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let PN = 0,
      hN = 0,
      EN = null,
      yN = null,
      cN = null,
      zN = null;
    const JN = new WeakMap;
    let SN = null,
      ZN = null,
      jN = !1,
      QN = null,
      rN = null,
      IN = null,
      kN = null,
      BN = null,
      MN = null,
      XN = 0;
    const RN = new Set;
    let fN = 0,
      lN = 0,
      ON = 0,
      TN = null,
      HN = null,
      mN = null,
      wN = null,
      YN = -1 / 0,
      VN = null;
    const DN = new Set;
    let Ud = !1,
      ud = null;
    const Fd = new Map,
      td = new Set;
    let gd = !1,
      pd = null;
    const nd = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Nd = null,
      dd = !1,
      Ad = UU => (UU[0] !== fg.e.Board && UU[0] !== fg.e.Leaderboard || (dd = !0), [0, 0]),
      od = () => {},
      Wd = () => {},
      Kd = null,
      xd = null;
    const Ld = new class {
      constructor(UU) {
        this.reached = UU, this.next = 1
      }
      observe(UU) {
        if (!(UU < this.next)) {
          for (; this.next <= UU;) this.next *= 2;
          this.reached(UU)
        }
      }
    }((UU => {
      console.warn(`${Op} chunk cancels from the server this session: ${UU}`)
    }));
    let ed = 1,
      bd = null,
      qd = null,
      Cd = null,
      vd = null,
      sd = null,
      Gd = null,
      Pd = null,
      hd = !1,
      Ed = !1,
      yd = 0,
      cd = null,
      zd = !1,
      Jd = null,
      Sd = null;
    const Zd = new Jt.b(new mF.b);
    let jd = "",
      Qd = null;
    const rd = new class {
      constructor(UU) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !UU
      }
      get watching() {
        return null !== this.game
      }
      joined(UU) {
        this.firstSeen ? UU !== this.game && (this.game = null) : null !== UU && (this.firstSeen = !0, this.game = UU)
      }
      frame(UU, uU) {
        const FU = this.game;
        return null === FU ? null : UU === FU ? (this.game = null, null) : function(UU) {
          const uU = JF.V.PlayerBound | JF.Z.PlayerChunk;
          return (UU & uU) === uU
        }(uU) ? (this.game = null, FU) : null
      }
    }(St.l);
    let Id = null,
      kd = !1;
    const Bd = new class {
      constructor(UU) {
        this.ao = UU, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.ld = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(UU, uU, FU) {
        (0, AF.c)(UU) && (this.lossPending = !1);
        const tU = FU - this.lastFrameMs;
        this.lastFrameMs = FU, this.lossPending && uU && (0, AF.f)(UU) ? (null === this.undrawnSinceMs || tU > 1e3) && (this.undrawnSinceMs = FU) : this.undrawnSinceMs = null, this.show(this.ld || null !== this.undrawnSinceMs && FU - this.undrawnSinceMs >= 2e3)
      }
      hold(UU) {
        this.ld = UU, this.show(UU || this.shown)
      }
      stop() {
        this.ld = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(UU) {
        UU !== this.shown && (this.shown = UU, this.ao(UU))
      }
    }((UU => {
      NU.h.ao(xU.l, UU)
    }));
    let Md = !1;
    const Xd = new class {
        constructor(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LF.f;
          this.ao = UU, this.hidden = uU, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(UU) {
          this.end(), this.countdown = new LF.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !UU()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var UU;
          null === (UU = this.countdown) || void 0 === UU || UU.stop(), this.countdown = null, this.show(null)
        }
        show(UU) {
          UU !== this.stuck && (this.stuck = UU, this.ao(UU))
        }
      }((UU => {
        NU.h.ao(xU.h, UU)
      })),
      Rd = new class {
        constructor(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.bo = UU, this.now = uU, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(UU, uU) {
          this.watched.has(UU) || (this.watched.add(UU), UU.addEventListener("webglcontextlost", (() => {
            uU() && this.contextLost()
          })), UU.addEventListener("webglcontextrestored", (() => {
            uU() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(UU, uU) {
          (0, AF.f)(UU) && uU && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(UU) {
          const uU = this.lastRestore;
          return null !== uU && UU - uU.atMs < 3e4 ? uU : null
        }
        contextRestored() {
          const UU = this.take();
          if (null === UU) this.lastRestore = null;
          else {
            var uU, FU;
            const tU = this.unheldRestore(UU.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (uU = null === tU || void 0 === tU ? void 0 : tU.firstLostAtMs) && void 0 !== uU ? uU : UU.lostAtMs,
              asked: null !== (FU = null === tU || void 0 === tU ? void 0 : tU.asked) && void 0 !== FU && FU || UU.asked
            };
            const aU = UU.asked ? "restore_context" : "natural";
            this.bo(`webgl_restored_${aU}_${UU.delay}`, `WebGL2 context restored (${aU}, wasm)`)
          }
        }
        gaveUp() {
          const UU = this.take();
          if (null !== UU) {
            var uU;
            const FU = this.unheldRestore(UU.lostAtMs),
              tU = null === FU ? UU.delay : (0, oF.f)(this.now() - FU.firstLostAtMs),
              aU = UU.asked || null !== (uU = null === FU || void 0 === FU ? void 0 : FU.asked) && void 0 !== uU && uU ? "restore_tried" : "restore_untried";
            this.bo(`webgl_rejoin_${aU}_${tU}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const UU = this.lostAtMs;
          return null === UU ? null : (this.lostAtMs = null, {
            lostAtMs: UU,
            delay: (0, oF.f)(this.now() - UU),
            asked: this.asked
          })
        }
      }(xt.reportRenderRecovery),
      fd = new class {
        constructor(UU) {
          var uU, FU, tU, aU;
          this.deps = UU, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (uU = UU.storage) && void 0 !== uU ? uU : KF.i, this.now = null !== (FU = UU.now) && void 0 !== FU ? FU : performance.now.bind(performance), this.wallNow = null !== (tU = UU.wallNow) && void 0 !== tU ? tU : Date.now, this.setTimer = null !== (aU = UU.setTimer) && void 0 !== aU ? aU : (UU, uU) => {
            setTimeout(UU, uU)
          }
        }
        watch(UU, uU) {
          this.watched.has(UU) || (this.watched.add(UU), UU.addEventListener("webglcontextlost", (() => {
            uU() && this.lost()
          })), UU.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const UU = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = UU, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = UU, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const UU = this.now(),
            uU = ++this.generation;
          this.setTimer((() => {
            uU === this.generation && this.end("restored", UU)
          }), 3e4)
        }
        reload(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (uU ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void UU();
          this.heldReload = UU, this.deps.hold(!0);
          const FU = ++this.generation,
            tU = () => this.lastLostAtMs + pF.b + 5e3,
            aU = () => {
              this.setTimer(gU, Math.max(0, Math.min(5e3, tU() - this.now())))
            },
            gU = () => {
              FU === this.generation && (this.deps.probe() ? this.release("cleared_reload", UU) : this.now() >= tU() ? this.release("gave_up", UU) : aU())
            };
          aU()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const uU = (0, WF.d)(this.storage);
          null !== uU && this.writeMarker(UU ? {
            lostAt: uU.lostAt
          } : {
            ...uU,
            leftAt: this.wallNow()
          })
        }
        release(UU, uU) {
          this.end(UU), uU()
        }
        end(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const FU = this.firstLostAtMs;
          if (this.clear(), null !== FU) {
            const {
              code: tU,
              message: aU
            } = (0, WF.i)(UU, uU - FU);
            this.deps.bo(tU, aU)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(WF.c)
        }
        writeMarker(UU) {
          this.storage.setItem(WF.c, UU)
        }
      }({
        bo: xt.reportRenderRecovery,
        probe: () => xF("rust_webgl1" === (0, yg.z)()),
        hold: UU => {
          Bd.hold(UU)
        }
      });
    let ld = !1,
      Od = !0,
      Td = null,
      Hd = !1,
      md = !1;

    function wd() {
      if (null === bd) return null;
      const {
        canvas: UU,
        element: uU,
        backend: FU
      } = bd, tU = {
        canvas: uU,
        renderer: iF.c[FU]
      };
      return UU === uU ? tU : {
        ...tU,
        contextEvents: UU,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: UU
      }
    }

    function Yd() {
      return Cn ??= Promise.all([FU.e(176), FU.e(99), FU.e(242), FU.e(266), FU.e(160), FU.e(269), FU.e(159), FU.e(102), FU.e(241), FU.e(101), FU.e(55), FU.e(268), FU.e(79)]).then((() => FU(56196))).then((UU => (qn = UU, Object.assign(globalThis, {
        bloxdPreviewPage: UU.pagePreviews()
      }), UU)), (UU => {
        throw Cn = null, UU
      })), Cn
    }

    function Vd() {
      return bn ??= FU.e(77).then((() => FU(57647))).catch((UU => {
        throw bn = null, new lU.d(UU)
      })), bn
    }
    class Dd {
      constructor() {
        this.host = null
      }
      open(UU) {
        return null !== this.host ? UU(this.host) : Yd().then((uU => (this.host ??= new uU.WasmPreviewHost(uU.pagePreviews()), UU(this.host))))
      }
      openMob(UU) {
        return this.open((uU => uU.openMob(UU)))
      }
      openPet(UU) {
        return this.open((uU => uU.openPet(UU)))
      }
      openMobLineup(UU) {
        return this.open((uU => uU.openMobLineup(UU)))
      }
      openCharacter(UU, uU) {
        return this.open((FU => FU.openCharacter(UU, uU)))
      }
    }

    function UA() {
      en || (en = !0, ig.i.setHost(new Dd), (0, qt.j)(), bg.i.setFollower(Ko), Object.assign(globalThis, {
        bloxdPreviews: ig.i
      }))
    }

    function uA() {
      Yd().then((UU => {
        UU.pagePreviews().prefetch()
      }), (() => {}))
    }

    function FA() {
      let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Ln) return;
      Ln = !0, ld = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Od = !ld, console.info(`${Op} starting`), xn || (xn = !0, (0, xU.U)(new qF(hA, jA, wd)), (0, WU.k)(new CF), (0, xU.S)(new vF((() => performance.now() - WN))), (0, xU.N)()), ld && NU.h.subscribe("appManagerUpdated|gameState", PA), UA(), (0, xt.setCrashScreen)(Vo), (0, pg.m)(), (0, FF.j)();
      let uU = null;
      try {
        uU = Mp("msc106bks7", (() => {
          var UU, uU;
          return null !== (UU = null === (uU = rn) || void 0 === uU ? void 0 : uU.ws) && void 0 !== UU ? UU : null
        }), UU, "ynvkmdcogq")
      } catch (aU) {
        console.error(`${Op} probes`, aU)
      }
      const tU = function() {
        const UU = (0, Ia.l)(),
          uU = (0, Ia.f)();
        let FU = !1;
        return tU => {
          UU && !FU && (FU = !0, (0, xt.reportStaleBuildReload)(UU, uU, tU))
        }
      }();
      Lo(), ld || function() {
        const UU = function(UU) {
          var uU;
          const FU = new URLSearchParams(UU),
            tU = FU.get("game");
          return tU ? {
            game: tU,
            lobby: null !== (uU = FU.get("lobby")) && void 0 !== uU ? uU : null
          } : null
        }(window.location.search);
        if (UU) return (0, Ju.g)(UU.game) && Lo().request(), void gA(UU.game, UU.lobby);
        const uU = new URLSearchParams(window.location.search).get("ws");
        if (!uU) return;
        Jn.then((UU => {
          UU && async function(UU, uU) {
            try {
              await (0, lU.o)(UU), QN = BA(new WebSocket(uU)), null !== QN && qg.e.setGame(null), tA()
            } catch (aU) {
              console.error(`${Op} ?ws=${uU} did not attach`, aU)
            }
          }(UU, uU)
        }))
      }(), async function(UU) {
        var uU, tU, gU, pU, nU, dU;
        if ("undefined" === typeof WebAssembly) return uo("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const AU = (0, yg.N)();
        let WU = await (0, yg.I)();
        if (to(WU) && function() {
            const UU = Date.now();
            return !(0, fu.q)((0, fu.t)(), go, UU, fu.d) && (0, fu.n)(go, UU, fu.d)
          }()) {
          const UU = po(WU, AU),
            uU = await async function(UU) {
              let {
                decline: uU,
                detail: FU,
                details: tU
              } = UU;
              console.warn(`${Op} ${FU}: waiting for a WebGL context`);
              const aU = performance.now(),
                gU = await Sg({
                  sleep: (UU, uU) => (0, Vu.e)(UU, uU).catch((() => {})),
                  repick: async () => {
                    const UU = await (0, yg.O)();
                    return to(UU) ? null : {
                      hK: UU
                    }
                  },
                  showScreen: UU => {
                    const FU = (0, Gu.g)("blockedAfterLoss" === uU ? "graphicsLost" : "noContext");
                    return yu({
                      ...FU,
                      cancel: ld ? FU.cancel : null
                    }, UU)
                  }
                }),
                pU = String(Math.round(performance.now() - aU));
              if (null === gU.picked) {
                const UU = gU.gaveUp ? "waited" : "left";
                return (0, xt.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: gU.tries,
                  detail: `${FU}; ${UU}`,
                  details: {
                    ...tU,
                    waitedMs: pU
                  }
                }), gU.gaveUp ? {
                  gaveUp: !0
                } : ((0, ou.g)("/"), null)
              }
              const {
                hK: nU
              } = gU.picked;
              if (!(0, lF.r)(nU)) {
                var NU;
                const UU = null !== (NU = null === nU || void 0 === nU ? void 0 : nU.backend) && void 0 !== NU ? NU : "none";
                (0, xt.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: gU.tries,
                  detail: FU,
                  details: {
                    ...tU,
                    backend: UU,
                    waitedMs: pU
                  }
                }), null !== nU && (0, yg.L)(nU.backend)
              }
              return gU.picked
            }(UU);
          if (null === uU) return null;
          if ("gaveUp" in uU) return (0, xt.setCrashBackend)("unsupported"), uo("browser", UU.decline, UU.detail, {
            ...UU.details,
            afterWait: "true"
          }), null;
          WU = uU.hK
        }
        const KU = await async function(UU, uU) {
          const FU = (0, lF.r)(UU) ? po(UU, uU) : null;
          if (null === FU || void 0 === FU || !FU.retries) return UU;
          console.warn(`${Op} ${FU.detail}: picking again in ${Fo} ms`), await new Promise((UU => {
            setTimeout(UU, Fo)
          }));
          const tU = await (0, yg.O)();
          if (!(0, lF.r)(tU)) {
            var aU;
            (0, xt.reportNoBackendRetry)("reprobed", FU.decline, FU.detail, {
              ...FU.details,
              backend: null !== (aU = null === tU || void 0 === tU ? void 0 : tU.backend) && void 0 !== aU ? aU : "none"
            }), null !== tU && (0, yg.L)(tU.backend)
          }
          return tU
        }(WU, AU);
        if ((0, xt.setCrashBackend)((0, lF.r)(KU) ? "unsupported" : null !== (uU = null === KU || void 0 === KU ? void 0 : KU.backend) && void 0 !== uU ? uU : "none"), (0, lF.r)(KU)) return function(UU) {
          let {
            decline: uU,
            detail: FU,
            details: tU,
            retries: aU
          } = UU;
          if (aU && (0, Ru.q)()) return (0, xt.reportNoBackendRetry)("reload", uU, FU, tU), void no(`${FU}, again after ${Fo} ms`);
          uo("browser", uU, FU, aU ? {
            ...tU,
            afterReload: String(Ru.B)
          } : tU)
        }(po(KU, AU)), null;
        if ((0, ft.q)("render")) try {
          const {
            startRenderDebug: UU
          } = await Promise.all([FU.e(99), FU.e(63)]).then((() => FU(6261)));
          UU(KU)
        } catch (Eu) {
          console.warn("The render debug topic didn't load", Eu)
        }
        if ((0, ft.q)("renderlite")) try {
          const {
            startRenderLite: UU
          } = await Promise.all([FU.e(334), FU.e(64)]).then((() => FU(57653)));
          vd = UU(KU)
        } catch (Eu) {
          console.warn("The renderlite debug topic didn't load", Eu)
        }
        if ((0, ft.q)("stall")) try {
          const {
            startStallDebug: UU
          } = await FU.e(72).then((() => FU(57656)));
          sd = UU()
        } catch (Eu) {
          console.warn("The stall debug topic didn't load", Eu)
        }
        if ((0, ft.q)("playercount")) try {
          const {
            startPlayerCountDebug: UU
          } = await Promise.all([FU.e(335), FU.e(61)]).then((() => FU(57659)));
          UU()
        } catch (Eu) {
          console.warn("The playercount debug topic didn't load", Eu)
        }
        if ((0, ft.q)("renderprobe")) try {
          const {
            startRenderProbe: UU
          } = await FU.e(65).then((() => FU(57667)));
          UU(KU)
        } catch (Eu) {
          console.warn("The renderprobe debug topic didn't load", Eu)
        }
        if ("webgl" === (null === KU || void 0 === KU ? void 0 : KU.backend) && ld && "address" !== Ru.x.reason) {
          const UU = (0, ja.c)(KU);
          null !== UU && (0, lu.l)(UU)
        }
        const LU = null !== (tU = null === KU || void 0 === KU ? void 0 : KU.backend) && void 0 !== tU ? tU : null;
        nd.adapter = null !== (gU = null === KU || void 0 === KU ? void 0 : KU.adapter) && void 0 !== gU ? gU : null, nd.boundAtMs = null, nd.indirectHangs = null, nd.restoresSkipped = null;
        const eU = !(0, lF.ab)();
        null === KU || (0, lF.G)(KU.reason) || console.info(`${Op} drawing with ${KU.backend}: ${KU.reason}`);
        const bU = (0, yg.v)();
        cU("previews"), Sn(!0), (0, lU.v)((UU => {
          try {
            null !== LU && (Kd = UU.startSkyFeed, oo(), function(UU) {
              var uU, FU;
              Ad = UU.rasterText, IN = UU.setTextLocalPlayer, UU.setTextLocalPlayer(null !== (uU = null === (FU = rN) || void 0 === FU ? void 0 : FU.info.playerDbId) && void 0 !== uU ? uU : null), od = UU.drainTextRerasters, Wd = UU.loadTextIcons, UU.warmText((() => hd)), UU.textChanged(dd), hd && setTimeout(Wd, 0)
            }(UU), xd = UU.startShellAnalytics, io())
          } finally {
            md || (Gd = UU.followMenuPrefs({
              setSoundPrefs: rA,
              setEnvPrefs: IA,
              setUiPrefs: QA,
              setLookPrefs: kA
            }))
          }
        })), (0, lU.p)(hn).catch((UU => {
          console.warn(`${Op} the game code did not load: a join asks again`, UU)
        }));
        const qU = (0, yg.f)(KU);
        let CU, vU;
        qU.catch((() => {}));
        const sU = (0, Et.c)();
        "loading" === (0, ju.A)() && (JU(), cU("load"));
        try {
          const UU = null === LU ? null : await (await Yd()).pagePreviews().beginSession();
          CU = function(UU) {
              const uU = null !== UU && void 0 !== UU ? UU : document.createElement("canvas");
              uU.id = "wasm-game-canvas", (0, Bg.n)();
              const FU = (0, bF.e)(),
                tU = (0, bF.h)(FU);
              uU.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, kg.h)(uU, tU), (0, bF.c)(uU, FU), uU.width = tU.bufferWidth, uU.height = tU.bufferHeight;
              const aU = document.createElement("div");
              return aU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", aU.append(uU), EA(aU, Od), Td = aU, document.body.append(aU), uU
            }(UU), vU = Vt(CU, sU, "webgl" === LU, null === UU && null === (0, yg.E)()), Rd.watch(vU, mo), fd.watch(vU, mo),
            function(UU) {
              if (FW.has(UU)) return;
              FW.add(UU), UU.addEventListener("webglcontextlost", (() => {
                var UU;
                const uU = null !== zN && Ro(),
                  FU = null === (UU = window.bloxdRenderDebug) || void 0 === UU ? void 0 : UU.vaos;
                setTimeout((() => {
                  var UU, tU, aU, gU, pU;
                  null === (UU = vd) || void 0 === UU || UU.glContextLost(uU, FU, null !== (tU = null !== (aU = !1 === (null === (gU = vn) || void 0 === gU ? void 0 : gU.isStopped) ? vn.addDistanceInUse() : null) && void 0 !== aU ? aU : null === (pU = uW()) || void 0 === pU ? void 0 : pU.horizontal) && void 0 !== tU ? tU : null)
                }), 0)
              }))
            }(vU)
        } catch (aU) {
          return SU("fetch"), await LW({
            site: Yp,
            error: aU
          }, (() => {
            (0, xt.showUnsupported)((0, Gu.q)("fetch"), Dg.c.fetch, `the previews did not load: ${String(aU)}`)
          })), null
        }
        let GU;
        JU(), cU("loading" === (0, ju.A)() ? "load" : "build");
        try {
          GU = await qU
        } catch (aU) {
          return SU("fetch"), await LW({
            site: Yp,
            error: aU
          }, (() => {
            (0, xt.showUnsupported)((0, Gu.q)("fetch"), Dg.c.fetch, `the ${null!==LU&&void 0!==LU?LU:"client"} build did not load: ${String(aU)}`)
          })), null
        }
        const PU = (0, yg.c)(),
          hU = !PU && !0 !== KF.i.getItem(Tp),
          EU = !PU && "loading" === (0, ju.A)();
        cU("load"), await (0, cg.b)(GU, {
          reloadFailedDownload: hU
        }), EU && !(0, ju.Q)() && await (0, cg.b)(GU, {
          reloadFailedDownload: hU
        });
        let yU = !1,
          ZU = !1;
        const jU = (0, ju.q)();
        if (!(0, ju.Q)() && ("compile" === jU || "instantiate" === jU) && (0, ju.K)()) {
          const UU = (0, ju.j)();
          console.warn(`${Op} the wasm client did not ${jU} here (${UU}): loading it again`);
          const uU = await async function(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zg,
              FU = !1,
              tU = 0;
            for (const aU of uU) {
              if (!UU.retryable()) break;
              if (UU.outOfMemory() && (FU = !0, "spent" === UU.stepDownMemory())) return {
                recovered: !1,
                tries: tU,
                outOfMemory: FU,
                spent: !0
              };
              if (await UU.sleep(aU), tU++, await UU.retry()) return {
                recovered: !0,
                tries: tU,
                outOfMemory: FU,
                spent: !1
              }
            }
            return FU ||= UU.outOfMemory(), {
              recovered: !1,
              tries: tU,
              outOfMemory: FU,
              spent: !1
            }
          }({
            sleep: UU => (0, Vu.e)(UU),
            outOfMemory: () => (0, ZF.e)((0, ju.n)()),
            retryable: ju.K,
            stepDownMemory: () => "instantiate" !== (0, ju.q)() || !No() || (0, At.p)() ? "none" : "halve" === (0, At.o)() ? "halved" : "spent",
            retry: cg.c
          });
          yU = uU.outOfMemory, ZU = uU.spent;
          const {
            tries: FU,
            recovered: tU
          } = uU, aU = tU ? UU : (0, ju.j)();
          (0, xt.reportLoadRecovery)({
            step: "load",
            stage: jU,
            oom: yU,
            outcome: tU ? "recovered" : "gaveUp",
            tries: FU,
            detail: aU
          })
        }
        iU ??= performance.now();
        const QU = En;
        if (!(0, ju.Q)()) {
          (0, ju.M)() && "compile" !== jU && "instantiate" !== jU && KF.i.setItem(Tp, !0);
          const UU = (0, ju.q)();
          if (SU("instantiate" === UU || null === UU ? `instantiate_${zU((0,ju.n)())}` : UU), "call" === UU) Yo({
            site: TF.s,
            error: (0, ju.n)(),
            header: null
          }, QU);
          else {
            const uU = null !== UU && void 0 !== UU ? UU : "instantiate",
              FU = () => {
                (0, xt.showUnsupported)((0, Gu.q)(uU), Dg.c[uU], (0, ju.j)())
              },
              tU = "compile" === jU || "instantiate" === jU ? jU : UU;
            if ("compile" === tU || "instantiate" === tU) {
              const UU = yU || (0, ZF.e)((0, ju.n)());
              if (ld && (UU && No() ? !ZU && "spent" !== (0, At.o)(Date.now(), !0) : (0, Ru.q)())) {
                const uU = (0, ju.j)();
                return (0, xt.reportLoadReload)((0, Gu.q)(tU), Dg.c[tU], uU), no(`the wasm client ${UU?"ran out of memory to":"did not"} ${tU} here (${uU})`), null
              }(0, xt.showUnsupported)(UU ? "memory" : (0, Gu.q)(tU), Dg.c[tU], (0, ju.j)())
            } else if ("fetch" === uU) {
              const UU = [GU.url().href, Mu.h.url().href];
              await LW({
                site: Yp,
                error: (0, ju.j)(),
                urls: UU
              }, (() => {
                FU()
              }))
            } else FU()
          }
          return null
        }(0, ru.T)(GU.url()) && (0, xt.reportUnstreamedCoreLoad)();
        const rU = (0, ju.C)();
        let IU, kU = QU;
        cU("core");
        try {
          kU = {
            ...QU,
            wasm: rU.pW()
          };
          const {
            Kb: UU
          } = GU.bindings, uU = UU.TgU();
          if (uU !== zF.C) return SU("core_other"), Yo({
            site: TF.d,
            error: `core ABI ${uU}, page ABI ${zF.C}`,
            header: null
          }, kU), null;
          const [FU, tU] = (0, zF.te)();
          IU = new UU(FU, tU)
        } catch (aU) {
          return SU(`core_${zU(aU)}`), Yo({
            site: TF.d,
            error: aU,
            header: null
          }, kU), null
        }
        SU("ok"), En = kU, yn = GU.bindings;
        const BU = new TF.j(IU, ju.v, {
          onCrash: UU => {
            var uU;
            null === (uU = vd) || void 0 === uU || uU.crashed(UU),
              function(UU, uU, FU, tU) {
                if ("webgpu" !== uU || (0, yg.b)()) return !1;
                const aU = function(UU) {
                  if (UU.site === TF.h && (0, lF.s)(UU.error)) return "frames_refused";
                  return UU.site === Hp && (0, lF.w)(UU.error) ? "start_failed" : null
                }(UU);
                if (null === aU) return !1;
                if (null !== (0, lF.$)(aU, tU, (0, OF.d)(UU.error))) return (0, xt.countRenderLost)(aU, UU.error, nd), !1;
                return pF.J.reloaded(null, !1), (0, xt.reportRenderReload)("webgpu", "start_failed" === aU ? 0 : 1, FU, {
                  cause: aU,
                  error: UU.error,
                  context: nd,
                  session: tW(null)
                }), co(), !0
              }(UU, LU, kU, eU) || Yo(UU, kU)
          },
          onNetEvent: ho,
          onReconnectGrace: VA,
          onJoinPreloadEnded: YA,
          onCoreErrors: (UU, uU) => {
            var FU, tU;
            UU.some((UU => {
              let {
                code: uU
              } = UU;
              return uU === zF.J.RenderDeviceLost
            })) && ((0, yg.r)(), (0, nF.h)(), Bd.deviceLost(), "webgpu" === LU && ((0, OF.e)(Nd), pF.J.lost())), null === (FU = vd) || void 0 === FU || FU.coreErrors(UU);
            const aU = () => {
              (0, xt.reportCoreErrors)(UU, uU, kU, ((UU, uU) => {
                var FU;
                return UU === zF.J.EnvUnknownSky ? (0, xt.unknownSkyWords)(Ou.d.get("skyBox")) : UU === zF.J.RenderDeviceLost ? (0, xt.deviceLossWords)(uU, nd.boundAtMs) : null === (FU = Nd) || void 0 === FU ? void 0 : FU.HgU(UU, uU)
              }))
            };
            UU.some((UU => {
              let {
                code: uU
              } = UU;
              return uU === zF.J.EnvUnknownSky
            })) ? queueMicrotask(aU) : aU(), null === (tU = pN) || void 0 === tU || tU.coreErrors(UU)
          },
          onRenderReload: (UU, uU, FU) => {
            ! function(UU, uU, FU, tU, aU, gU) {
              var pU;
              if ((0, yg.b)()) return;
              const nU = uU === zF._c.WEBGPU,
                NU = tU === zF._c.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                dU = tU === zF._c.RESTORE_LOST,
                AU = nU && (0, pF.r)(nd.adapter, FU, "lost" === NU, dU),
                WU = (0, OF.i)(Nd);
              null === (pU = vd) || void 0 === pU || pU.reload(nU, FU, NU, null === WU || void 0 === WU ? void 0 : WU.message);
              const KU = nU ? (0, lF.$)(NU, aU, WU) : null;
              if (null !== KU) {
                (0, xt.countRenderLost)(NU, WU, nd);
                const uU = void 0 === WU ? "" : ` (${WU.message})`;
                return void UU.crash(xt.RENDER_RELOAD_SITE, new Error(`${(0,xt.renderReloadMessage)("webgpu",NU,FU)} and ${KU}${uU}`))
              }
              const xU = nU ? "webgpu" : "webgl1" === gU ? "webgl1" : "webgl";
              "lost" === NU && (0, yg.r)();
              if (!nU) {
                if (Rd.gaveUp(), !(0, Ru.q)()) {
                  (0, xt.countRenderLost)(NU, WU, nd);
                  const uU = void 0 === WU ? "" : ` (${WU.message})`;
                  return void UU.crash(xt.RENDER_RELOAD_SITE, new xt.GraphicsLostError(`${(0,xt.renderReloadMessage)(xU,NU,FU)} and ${Ru.c}${uU}`))
                }
                console.warn(`${Op} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, xt.reportRenderReload)(xU, FU, En, {
                from: "game",
                cause: NU,
                restoreLost: dU,
                adapterRemembered: AU,
                error: WU,
                context: nd,
                session: tW(UU.sunShadowsHeld())
              }), (0, yg.m)();
              const LU = (0, oU.e)();
              let eU = !1;
              const bU = () => {
                eU || (eU = !0, nU && "lost" !== NU ? co() : fd.reload(co, nU))
              };
              let qU = null;
              const CU = (0, oU.n)((() => {
                null !== qU && clearTimeout(qU), LU ? setTimeout(bU, yo) : bU()
              }));
              !eU && LU && (qU = setTimeout((() => {
                CU(), bU()
              }), Eo))
            }(BU, UU, uU, FU, eU, LU)
          },
          onEnvEvent: UU => {
            var uU;
            UU.kind === zF.X.SkyImages ? null === (uU = uN) || void 0 === uU || uU.onEvent(UU.payload) : UU.kind === zF.X.EnvLighting && (FN = 1 === UU.payload[0])
          },
          onImages: UU => {
            var uU;
            null === (uU = tN) || void 0 === uU || uU.onEvent(UU)
          },
          onModelRequest: UU => {
            var uU;
            null === (uU = Vn) || void 0 === uU || uU.request(UU)
          },
          onModelTaken: (UU, uU) => {
            var FU;
            null === (FU = Vn) || void 0 === FU || FU.taken(UU, uU)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(UU, uU) {
                const FU = Pn;
                if (null === FU || UU.isStopped) return;
                FU.restore((UU => {
                  (0, xt.reportTerrainTextureFailure)(UU, uU)
                })).then((uU => {
                  !1 !== uU || UU.isStopped ? !0 === uU && console.info(`${Op} terrain textures handed over again after the renderer lost them`) : console.warn(`${Op} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(BU, kU)
            }))
          },
          onKeepAlive: UU => {
            const uU = null === zN ? void 0 : JN.get(zN);
            void 0 !== uU && ma(uU, UU)
          },
          onSends: () => {
            ! function(UU) {
              const uU = performance.now();
              if (UU.forEachNetOut(To), Xo(UU), (0, TF.K)(UU, {
                  worldgen: kn,
                  mesh: Rn
                }), null !== qd) try {
                qd.sendsWent(UU, uU, performance.now())
              } catch (aU) {
                Po(aU)
              }
            }(BU)
          }
        }, "webgpu" === LU);
        if (vn = BU, null === (pU = eF.c.wasmNetReady) || void 0 === pU || pU.call(eF.c, (() => BU.isStopped ? 0 : BU.netKeptFrames)), null !== UU) {
          BU.setAntiCheatProbes(rp(ju.v, UU.checks)), UU.watchHeld(kp.CoreFrame, (() => BU.frame)), UU.watchHeld(kp.GlueFrame, (() => IU.frame));
          const uU = function(UU, uU) {
            const FU = new Ip(uU);
            let tU = !1;
            FU.Bo(UU.Bo());
            const aU = (0, Ta.Y)((() => {
              FU.Bo(UU.Bo())
            }), Bp);
            let gU = 6 * (0, Ta.O)() | 0;
            const pU = () => {
              ++gU < 6 || (gU = 0, UU.checks.stackCheck() && (tU = !0))
            };
            (0, Ap.j)(pU);
            const nU = () => {
              const uU = UU.checkPadCall();
              0 !== uU && FU.setFlags(uU)
            };
            return (0, dp.l)(nU), {
              onSend: pU,
              beforeFrame: () => {
                tU && FU.originStackHit() && (tU = !1)
              },
              onEvent: uU => {
                const tU = UU.checkEvent(uU);
                FU.value(zF.i.ProbeUsedProp, UU.usedProp()), 0 !== tU && FU.setFlags(tU)
              },
              stop: () => {
                (0, Ta.$)(aU), (0, Ap.h)(pU), (0, dp.h)(nU)
              }
            }
          }(UU, ((UU, uU, FU) => {
            let tU = !1;
            return NW(BU, (() => {
              tU = BU.rings.input.writeRecord(zF.wb.AntiCheat, UU, uU, FU, 0)
            })), tU
          }));
          BU.isStopped ? uU.stop() : wn = uU
        }
        Wn = (UU, uU, FU) => BU.rings.cmd.writeCmd(UU, uU, FU), Kn = UU => BU.rings.cmd.growForCmd(UU), sN = !1, oo(), (0, lU.w)(BU, {
          core: IU,
          memory: ju.v,
          staleOr: (UU, uU, FU, tU) => LW({
            site: UU,
            error: uU
          }, FU, tU),
          reportReplayFault: (UU, uU) => {
            (0, xt.reportReplayFault)(UU, uU, En)
          },
          reportCameraFault: UU => {
            (0, xt.reportCameraDirectorFault)(UU, En)
          },
          audio: hn,
          options: Ou.d,
          onNetEvent: ho,
          sessionInfo: UU => {
            var uU;
            return (null === (uU = rN) || void 0 === uU ? void 0 : uU.conn) === UU ? rN.info : null
          },
          onEventOverflow: sA,
          replayShaderPack: UU => {
            var uU;
            null === (uU = pN) || void 0 === uU || uU.replay(UU)
          },
          hasPackModel: UU => {
            var uU, FU;
            return null !== (null !== (uU = null === (FU = Wo()) || void 0 === FU ? void 0 : FU.modelUrl(UU)) && void 0 !== uU ? uU : null)
          },
          connectionSuspended: () => {
            var UU, uU;
            return null !== (UU = null === (uU = BN) || void 0 === uU ? void 0 : uU.resume.isResuming()) && void 0 !== UU && UU
          },
          beforeWrite: () => (!qN && BU.rings.net.cursor > 0 && So(BU, !1, "all"), !BU.isStopped),
          beforeOp: () => (!qN && BU.netWrittenSinceFrame > 0 && So(BU, !1, "budget"), !BU.isStopped)
        }), (0, fU.E)({
          lockPointer: () => {
            if (!ga(CU)) return !1;
            try {
              Promise.resolve(CU.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, su.e)()
          },
          leaveGame: () => {
            iA()
          },
          canvas: () => CU
        }), Yn = (0, fU.x)((() => {
          var UU;
          const uU = (0, lU.l)();
          null === (UU = (0, lU.t)()) || void 0 === UU || UU.followCursorAim(!0 === (null === uU || void 0 === uU ? void 0 : uU.isSessionLive) ? uU : null)
        })), EN && BU.setUiPrefs(EN);
        yN && BU.setEnvPrefs(yN);
        cN && BU.setLookPrefs(cN);
        const MU = Qg ? rg(Qg.preventMovement) : null;
        MU && ZA(MU);
        const XU = (0, At.i)(),
          RU = (0, At.d)(BU, XU);
        Hn = XU.basis, (0, yt.j)((0, Ct.c)(null === RU ? null : (0, dt.n)(RU), (0, Ct.j)())), Tn = RU;
        const OU = (0, Iu.e)();
        let TU = 1 / 0,
          HU = !0,
          mU = XU.shedFootprintBytes;
        const wU = new gg.c(OU, (() => IU.zb()), (UU => {
          BU.crash(TF.o, UU)
        }));
        fn = wU, On = wU, (0, it.m)(pW), null !== RU && wU.setCeiling(Math.min((0, gg.s)(RU), TU, (0, At.k)()));
        if (HU) {
          wU.setShed((UU => {
            const uU = BU.shedMemory("joinReserve" !== UU && "gcPressure" !== UU);
            return null !== uU && (null === Tn || uU < Tn) && (Tn = uU, (0, yt.j)((0, Ct.c)((0, dt.n)(uU), (0, Ct.j)()))), uU
          }), ((UU, uU, FU) => {
            1 === uU ? (0, xt.reportMemoryShed)(UU, FU, En) : console.warn(`${Op} wasm memory: shed again (${UU}): shed ${uU}`, FU.wasmMemoryShed)
          }), (() => BU.addDistanceInUse()));
          const UU = (0, lF.S)(rU);
          wU.setFootprint(new lg.b(mU, {
            storedChunks: () => IU.mgU(),
            gpuBytes: () => {
              var uU;
              return null !== (uU = null === UU || void 0 === UU ? void 0 : UU.wgU()) && void 0 !== uU ? uU : 0
            },
            jsHeapBytes: lg.k,
            jsHeapFloorBytes: (0, lg.j)((0, Pt.b)())
          })), (0, ht.h)("wasm", wU, (() => {
            hn.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          fn === wU && (wU.refreshStats(), nW(wU))
        })), document.addEventListener("visibilitychange", Io), window.addEventListener("pagehide", ko), window.addEventListener("pagehide", zo), window.addEventListener("pagehide", Jo), !1;
        const [YU, VU] = (0, bt.f)();
        Pd = (0, Ct.n)((UU => {
          const uU = (0, Ct.q)(UU, (0, Ct.j)());
          return BU.setChunkAddDistance(uU.horizontal, uU.vertical)
        }), {
          horizontal: YU,
          vertical: VU
        }), BU.setAmbientOcclusion(!0 !== KF.g.getItem("disableAmbientOcclusion")), BU.setPoseLod(!0 !== KF.g.getItem(Zu.ab)), BU.setDebugLog(zF.N.Look, !0), BU.setDebugLog(zF.N.CameraSet, !0), (0, Tg.startLookDebug)("wasm", {
          look: () => BU.takeDebugLog(zF.N.Look),
          cameraSets: () => BU.takeDebugLog(zF.N.CameraSet)
        }), (0, ft.q)("remesh") && (BU.setDebugLog(zF.N.Remesh, !0), DU = () => BU.takeDebugLog(zF.N.Remesh), Vg = new Yg((0, Hg.r)(), DU));
        var DU;
        const Uu = function(UU, uU, FU, tU) {
          const aU = new Ga,
            gU = UU => KF.g.getItem(UU);
          aU.sync(gU, uU), (0, dF.T)();
          const pU = (0, NU.j)("customBindingsChanged", (() => {
            aU.sync(gU, uU)
          }));
          (0, Zt.r)(uU);
          const nU = new Set,
            dU = (0, fU.x)((() => {
              var UU;
              nU.size > 0 && ya() && !0 === (null === (UU = (0, lU.l)()) || void 0 === UU ? void 0 : UU.localPlayerAlive()) && NU.h.ao("usedKeyboard")
            })),
            AU = xa.d.heldSizer((() => (0, bF.n)(UU))),
            oU = Wa(UU, uU, {
              prevents: UU => aU.prevents(UU) && !(0, jt.D)(),
              keyPressed: UU => {
                aU.moves(UU) && (nU.add(UU), ya() ? NU.h.ao("usedKeyboard") : St.l && (0, Wu.h)(Wu.d.get("gameState")) && !(0, jt.p)() && NU.h.ao(xU.y))
              },
              keyReleased: UU => {
                nU.delete(UU)
              },
              keysReleased: () => {
                nU.clear()
              },
              resized: () => {
                ha.f.measure(UU.getBoundingClientRect()), (0, La.r)()
              },
              sizeCanvas: AU,
              watchRenderScale: uU => {
                const FU = (0, bF.r)(UU, uU),
                  tU = xa.d.onRelease(uU),
                  aU = Ka.c.onRelease(uU);
                return () => {
                  FU(), tU(), aU()
                }
              },
              coverHeld: () => Ka.c.isHeld(),
              touchStarting: () => {
                ha.f.measure(UU.getBoundingClientRect())
              },
              viewShown: FU,
              touchUiShown: () => Wu.d.get("isTouchScreen"),
              ctrlCombosAreGames: ya,
              inspect: (UU, uU, FU) => {
                aU.checks(uU, FU) && tU(UU)
              },
              canLock: () => ga(UU)
            }),
            WU = (0, Ut.b)(uU);
          return () => {
            pU(), dU(), (0, Zt.r)(null), WU(), oU()
          }
        }(CU, ((UU, uU, FU, tU, aU) => {
          NW(BU, (() => {
            BU.rings.input.writeRecord(UU, uU, FU, tU, aU)
          })), !CN && (0, Za.c)(UU, aU) && (0, Za.b)((() => {
            vn !== BU || md || BU.isStopped || !fo() || So(BU, !1, "budget", !1)
          }))
        }), (() => Od), (UU => {
          var uU;
          null === (uU = wn) || void 0 === uU || uU.onEvent(UU)
        }));
        if (BU.isStopped) return Uu(), null;
        In = Uu;
        const uu = () => !BU.isStopped && !Hd;
        if (BU.isStopped) return null;
        (0, ju.W)((() => {
          "call" === (0, ju.q)() && BU.crash(TF.s, (0, ju.n)())
        }));
        const Fu = (0, TF.N)(BU.rings.worker, (() => {
          So(BU, !1, document.hidden ? "all" : "budget")
        }));
        kn = function(UU, uU, FU) {
          return dW().then((UU => {
            let {
              prefetchWorldgenWorker: uU
            } = UU;
            uU()
          }), (() => {})), new gp({
            module: (0, ju.y)(),
            decodeSettings: UU => {
              const uU = (0, lU.t)();
              if (null === uU) throw new Error("no game code to decode the world-gen seed with");
              return uU.decodeMapSettings(UU)
            },
            loadWorker: AW,
            onMapWithoutWorldgen: () => {
              oW((UU => {
                let {
                  stopWorldgenWorkerPrefetch: uU
                } = UU;
                uU()
              }))
            },
            onLoadFailed: UU => {
              (0, xt.reportWorldgenLoadFailure)(UU, En)
            },
            onWorkerLost: (UU, uU) => {
              !async function(UU, uU, FU) {
                const tU = UU === Fp || UU.startsWith(tp);
                if (!tU || uU) return void FU.bo(tU);
                const aU = () => {
                  FU.bo(!0)
                };
                let gU;
                try {
                  gU = await FU.scriptUrl()
                } catch {
                  return void aU()
                }
                await FU.staleOr({
                  site: TF.E,
                  error: new Error(`a world-gen worker's load failed (${UU}): ${gU}`),
                  urls: [gU]
                }, aU)
              }(UU, uU, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: UU
                  } = await dW();
                  return UU()
                },
                staleOr: (UU, uU) => LW(UU, uU, {
                  stillWanted: FU
                }),
                bo: uU => {
                  (0, xt.reportWorldgenWorkerLost)(UU, uU, En, {
                    build: (0, Ia.f)(),
                    ageMs: (0, vt.C)()
                  })
                }
              })
            },
            onStartTimeout: UU => {
              (0, xt.reportWorkerStartTimeout)(TF.E, UU, En)
            },
            onGaveUp: UU => {
              (0, xt.reportWorldgenGaveUp)(UU, En)
            },
            onMemoryStats: UU => {
              var uU;
              null === (uU = fn) || void 0 === uU || uU.noteWorldgen(UU)
            },
            onMemoryGone: () => {
              var UU;
              null === (UU = fn) || void 0 === UU || UU.worldgenGone()
            },
            write: (FU, tU, aU, gU, pU) => {
              NW(UU, (() => {
                UU.rings.worker.writeWorkerRecord(FU, tU, aU, 0, gU, pU) || UU.crash(TF.E, `a world-gen record of kind ${tU} did not fit the worker-in ring`)
              })), uU()
            }
          })
        }(BU, Fu, uu), Rn = function(UU, uU) {
          return new tg({
            module: (0, ju.y)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: UU
              }, uU] = await Promise.all([FU.e(54).then((() => FU(57709))), Promise.resolve().then((() => FU(101))).then((UU => {
                let {
                  isMobile: uU
                } = UU;
                return uU()
              }), (() => !1))]);
              return {
                create: UU,
                count: (0, uF.f)(uU),
                maxKeptLightStates: uU || (0, UF.i)() ? 1 : void 0
              }
            },
            write: (FU, tU, aU, gU, pU, nU) => {
              (0, La.o)(), NW(UU, (() => {
                UU.rings.worker.writeWorkerRecord(FU, tU, aU, gU, pU, nU) || UU.crash(TF.p, `a meshing record of kind ${tU} did not fit the worker-in ring`)
              })), uU()
            },
            onWorkerLost: UU => {
              (0, xt.reportWorkerLost)(TF.p, UU, En)
            },
            onLightFault: (UU, uU) => {
              (0, xt.reportLightFault)(UU, uU, En)
            },
            onStartTimeout: UU => {
              (0, xt.reportWorkerStartTimeout)(TF.p, UU, En)
            },
            onMemoryStats: (UU, uU) => {
              var FU;
              null === (FU = fn) || void 0 === FU || FU.noteMeshWorker(UU, uU)
            },
            onMemoryGone: UU => {
              var uU;
              null === (uU = fn) || void 0 === uU || uU.meshWorkerGone(UU)
            },
            fail: (uU, FU) => {
              const tU = () => {
                UU.crash(TF.p, void 0 === FU ? uU : new Error(uU, {
                  cause: FU
                }))
              };
              void 0 !== FU ? LW({
                site: TF.p,
                error: FU
              }, tU) : tU()
            }
          })
        }(BU, Fu), PA();
        const tu = (0, Cg.t)(wu.clientSideServerUrls.staticUrl, {
            onTableFailed: UU => {
              LW({
                site: xt.MODEL_FEED_SITE,
                error: UU
              }, (() => {}), {
                stillWanted: uu
              })
            },
            packUrl: UU => {
              var uU, FU;
              return null !== (uU = null === (FU = Wo()) || void 0 === FU ? void 0 : FU.modelUrl(UU)) && void 0 !== uU ? uU : null
            }
          }),
          au = function(UU, uU, FU) {
            const tU = FU => {
              var tU, aU;
              return null !== (tU = null === (aU = uU()) || void 0 === aU ? void 0 : aU.drawnUrl(FU)) && void 0 !== tU ? tU : UU.url(FU)
            };
            return (0, bg.p)((0, ng.p)(tU), FU)
          }(tu, (() => Vn), Wo),
          gu = new ng.h(au, (UU => {
            console.warn(`${Op} image ${UU.key.kind}:${UU.key.index}:${UU.key.word} failed`, UU.error)
          }));
        tN = gu, aN = new xg(BU, au, ((UU, uU) => {
          void 0 === uU ? console.warn(`${Op} ${UU}`) : xo(UU, uU)
        }));
        const pu = new eg.f(tu, function(UU, uU) {
          let tU = !1,
            aU = null,
            gU = null;
          const pU = {
              onUnavailable: (FU, tU) => {
                gU ??= LW({
                  site: xt.MODEL_POOL_SITE,
                  error: FU,
                  urls: tU
                }, (() => {
                  (0, xt.reportModelPoolFailure)(FU, UU)
                }), {
                  stillWanted: uU
                })
              },
              onWorkerLost: uU => {
                (0, xt.reportWorkerLost)(xt.MODEL_POOL_SITE, uU, UU)
              },
              onModuleRetry: (uU, FU) => {
                (0, xt.reportModelsModuleRetry)(uU, FU, UU)
              }
            },
            nU = FU.e(56).then((() => FU(57712))).then((UU => {
              let {
                pageModelPool: uU
              } = UU;
              if (tU) return null;
              const FU = uU(pU);
              return aU = FU.unlisten, Dn = FU.pool, PA(), FU.pool
            }), (UU => (tU || pU.onUnavailable(UU, void 0), null)));
          return UN = () => {
            var UU;
            tU = !0, null === (UU = aU) || void 0 === UU || UU(), Dn = null
          }, (UU, uU) => nU.then((FU => {
            var tU;
            return null !== (tU = null === FU || void 0 === FU ? void 0 : FU.build(UU, uU)) && void 0 !== tU ? tU : (0, vg.s)(UU, "the model workers did not load")
          })).then((UU => null !== gU && (0, vg.i)(UU) ? gU.then((() => UU)) : UU))
        }(kU, uu), (UU => {
          UU.startup ? (wo(), LW({
            site: xt.MODEL_FEED_SITE,
            error: UU.error,
            urls: "" === UU.url ? void 0 : [UU.url]
          }, (() => {
            (0, xt.reportModelFailure)(UU, kU)
          }))) : (0, xt.reportModelFailure)(UU, kU)
        }), {
          onWritten: (UU, uU) => {
            gu.glbWritten(UU, uU)
          },
          onTaken: (UU, uU) => {
            gu.glbTaken(UU, uU)
          },
          onPackFileFailed: (UU, uU) => {
            console.warn(`${Op} the texture pack's model file ${UU} failed: the shipped one loads`, uU)
          }
        });
        Vn = pu;
        const nu = new og.g(BU);
        Pn = nu, nu.swap((UU => {
          const uU = () => {
            (0, xt.reportTerrainTextureFailure)(UU, kU)
          };
          if (hd) return void uU();
          const FU = () => !hd,
            tU = null === UU.url ? void 0 : [UU.url];
          LW({
            site: TF.A,
            error: UU.error,
            urls: tU
          }, uU, {
            stillWanted: FU
          })
        })).then((UU => {
          null !== UU && (UU || BU.isStopped || console.warn(`${Op} the core refused the terrain textures: terrain draws untextured`), AN(BU))
        }));
        const Nu = new yF(BU, ((UU, uU) => {
          console.warn(`${Op} ${UU}`, ...void 0 === uU ? [] : [uU])
        }));
        Nu.feed(), null !== LU && function(UU, uU, tU, aU, gU, pU) {
          let nU = null,
            dU = null,
            AU = !1;
          const oU = {
            textures: null,
            stop: () => {
              var UU, uU;
              AU = !0, null === (UU = dU) || void 0 === UU || UU(), null === (uU = nU) || void 0 === uU || uU(), qg.e.setSettled(null), null !== yn && aA.clear(yn)
            }
          };
          Gn = oU, dU = Lo().follow((dU => {
            null !== dU && Promise.all([FU.e(256), FU.e(59)]).then((() => FU(57675))).then((FU => {
              let {
                PackTextures: WU
              } = FU;
              if (AU || UU.isStopped) return;
              const KU = new WU({
                feed: dU,
                terrain: uU,
                backend: tU,
                stopped: () => UU.isStopped,
                landed: () => {
                  AN(UU)
                },
                packSwapped: () => {
                  (0, bg.m)(aU), pU.feed((() => async function(UU) {
                    const uU = null === UU ? null : await UU.averageColours;
                    return null === uU ? cF() : EF(uU)
                  }(KU.assets))), (0, Lg.l)(KU.files()), gU.refresh().then((UU => {
                    null !== UU && console.info(`${Op} texture pack models: ${UU.resent} of ${UU.delivered} files written again, ${UU.refetched} refetched`)
                  }))
                },
                settled: (UU, uU, FU) => {
                  var tU;
                  (qg.e.setSettled({
                    state: UU,
                    files: uU
                  }), function(UU, uU, FU) {
                    const tU = null === UU.gameSource && (0, Lt.f)(UU.pack);
                    if (null === uU) return;
                    const aU = (0, Kt.i)(uU.error),
                      gU = tU ? "settings" : uU.source;
                    NU.h.ao(Kt.b, {
                      failure: aU,
                      source: gU,
                      pack: et(UU)
                    }), (0, xt.reportTexturePackKeptOut)(gU, aU, uU.error, FU)
                  }(UU, FU, En), null === FU) && function(UU) {
                    const uU = yn;
                    null !== uU && aA.apply(uU, UU).then((uU => {
                      uU && UU && console.info(`${Op} the texture pack's animations are in (${Object.keys(UU).length} files)`)
                    }))
                  }(null === (tU = UU.pack) || void 0 === tU ? void 0 : tU.animations)
                },
                settling: () => {
                  qg.e.setSettled(null)
                },
                warn: xo,
                maxTextureSize: () => Promise.resolve((0, lF.ib)(document.createElement("canvas")))
              });
              oU.textures = KU, nU = KU.start()
            }), (UU => {
              console.warn(`${Op} the texture pack's terrain didn't load: the built atlas stays`, UU)
            }))
          }))
        }(BU, nu, LU, gu, pu, Nu);
        const du = () => {
            BU.setTextureLayers("")
          },
          Ku = UU => {
            (mu ??= FU.e(73).then((() => FU(57716))).then((UU => {
              let {
                TEXTURE_NAMES: uU
              } = UU;
              return uU
            }), (UU => {
              throw mu = null, UU
            })), mu).then((UU => {
              BU.setTextureLayers(UU) || BU.isStopped || (console.warn(`${Op} the core refused the texture names: textured Boxes draw textureNotFound`), du())
            }), (uU => {
              if (BU.isStopped) return;
              const [FU, ...tU] = UU;
              void 0 === FU ? LW({
                site: xt.TEXTURE_NAMES_SITE,
                error: uU
              }, (() => {
                console.warn(`${Op} the texture names didn't load, so textured Boxes draw textureNotFound`, uU), du()
              }), {
                stillWanted: uu
              }) : setTimeout((() => {
                Ku(tU)
              }), FU)
            }))
          };
        if (Ku(Nn), null !== LU && !await async function(UU, uU, FU, tU, gU, pU) {
            var nU;
            const NU = (0, lF.S)(FU);
            if (null === NU) return UU.crash(Hp, new Error(`this ${tU} build has no openRenderer`)), !1;
            let dU;
            Nd = NU;
            try {
              var AU, oU, WU, KU;
              const aU = null !== (AU = null === (oU = qn) || void 0 === oU ? void 0 : oU.pagePreviews()) && void 0 !== AU ? AU : null,
                nU = null !== (WU = null === (KU = qn) || void 0 === KU ? void 0 : KU.previewModule(FU)) && void 0 !== WU ? WU : null;
              if (null === aU || null === nU) {
                null === aU || void 0 === aU || aU.endSession(!1), dU = (0, bF.e)().sampleCount, await (0, lF.i)(uU, NU, pU, Ao, dU, await gU), gF.b.noteOpened();
                const UU = (0, lF.n)(FU);
                null === UU && console.warn(`${Op} this ${tU} build has no image registry: sky and model images won't show`), (0, Ag.e)(UU)
              } else {
                (0, yg.b)() && await (0, ou.l)();
                const FU = (0, yg.A)();
                if (null !== FU) {
                  const uU = (0, OF.i)(NU),
                    tU = `${FU.why}${void 0===uU?"":` (${uU.message})`}`;
                  return UU.crash(xt.RENDER_RELOAD_SITE, FU.webgpu ? new Error(tU) : new xt.GraphicsLostError(tU)), !1
                }
                dU = await aU.bindSession(nU, uU, (async UU => (0, lF.A)(NU, Hp, pU, UU, Ao, await gU)))
              }
            } catch (aU) {
              return UU.crash(Hp, aU), !1
            }(function(UU, uU) {
              const FU = UU,
                {
                  requestCapture: tU,
                  takeCapture: aU
                } = FU;
              if ("function" !== typeof tU || "function" !== typeof aU) return;
              const gU = {
                request() {
                  tU.call(FU, uU)
                },
                take() {
                  var UU;
                  return null !== (UU = aU.call(FU)) && void 0 !== UU ? UU : null
                }
              };
              window[Mg] = gU
            })(uU, dU), ed = dU, gd = !0;
            const xU = performance.now();
            return nd.boundAtMs = null !== (nU = (0, yg.E)()) && void 0 !== nU ? nU : xU, nd.indirectHangs = (0, yg.t)(), nd.restoresSkipped = (0, yg.G)(), console.info(`${Op} ${tU} renderer bound at ${Math.round(xU)} ms`), !UU.isStopped
          }(BU, IU, rU, LU, bU, vU)) return null;
        null !== LU && null !== sU && (Cd = new ua(sU, vU !== CU, {
          runMid: UU => md || CN ? zF.Rb.Refused : BU.renderMid(UU),
          midRefusal: UU => md || CN ? KN : BU.midRefusal(UU),
          inGame: () => Od && Ro() && Go()
        }));
        if (null !== LU) {
          var xu, Lu, eu;
          (0, ku.F)(LU);
          const UU = function(UU, uU, FU) {
            return {
              canvas: uU,
              maxTextureSize: Pg,
              Zo: FU,
              resize: (UU, uU, FU) => {
                (0, Zt.A)(zF.wb.Resize, 0, UU / FU, uU / FU, (0, Zt.l)(FU))
              },
              restoreSize: () => {
                const uU = (0, bF.n)(UU);
                null !== uU && (0, Zt.A)(zF.wb.Resize, 0, uU.cssWidth, uU.cssHeight, (0, Zt.l)(uU.renderScale))
              },
              onFrameDrawn: UU => (hg.add(UU), () => {
                hg.delete(UU)
              })
            }
          }(CU, vU, (() => !BU.isStopped && Ro()));
          pd = UU, FU.e(238).then((() => FU(36597))).then((uU => {
            let {
              devTools: FU
            } = uU;
            BU.isStopped || FU.setHost(function(UU) {
              return {
                tools: Eg,
                async downloadScene(uU, FU) {
                  let {
                    width: tU,
                    height: aU,
                    colouring: gU
                  } = FU;
                  "screenshot" === uU && null === gU ? await (0, Gg.f)(UU, tU, aU) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (uU, FU, tU) => (0, Gg.d)(UU, uU, FU, tU),
                snapshotNextFrame: () => (0, Gg.j)(UU)
              }
            }(UU))
          }), (UU => {
            console.warn(`${Op} the developer tools didn't load: no captures this session`, UU)
          }));
          const uU = "webgpu" === LU && null !== (xu = null === KU || void 0 === KU || null === (Lu = KU.adapter) || void 0 === Lu ? void 0 : Lu.vendor) && void 0 !== xu ? xu : null;
          bd = {
            backend: LU,
            canvas: vU,
            element: CU,
            fallbackReason: null !== (eu = null === KU || void 0 === KU ? void 0 : KU.reason) && void 0 !== eu ? eu : null,
            adapterVendor: uU
          }, io();
          try {
            (0, La.E)(LU, vU, uU)
          } catch (aU) {
            (0, La.F)(), console.error(`${Op} the quality steps didn't start`, aU)
          }
        }
        const {
          storagePullBreaks: bu,
          splitPassBreaks: qu
        } = await bU;
        qu && console.warn(`${Op} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Cu = (0, Au.e)(KU, (0, pF.m)(), (0, NF.g)());
        if ((0, ft.q)("webgpuloss")) {
          var vu, iu;
          const UU = {
            backend: LU,
            reason: null !== (vu = null === KU || void 0 === KU ? void 0 : KU.reason) && void 0 !== vu ? vu : null,
            source: null !== (iu = null === KU || void 0 === KU ? void 0 : KU.source) && void 0 !== iu ? iu : null,
            storagePullBreaks: bu,
            noWebGpu: Cu.messageKey
          };
          (0, Og.c)((uU => {
            uU.noteWasmPick(UU)
          }))
        }
        const Pu = "webgpu" === LU;
        if (pN = (0, Au.g)(Pu ? BU : null, Pu && null !== (nU = null === (dU = qn) || void 0 === dU ? void 0 : dU.pagePreviews().Zx) && void 0 !== nU ? nU : null, Cu, xo), md) return null;
        if (wU.reserveAtJoin((0, gg.o)(null !== RU && void 0 !== RU ? RU : dt.g)), BU.isStopped) return null;
        const hu = UU => {
          var uU, FU;
          if (LN = performance.now(), null === (uU = Cd) || void 0 === uU || uU.animationFrame(UU), eN = !1, null !== qd) try {
            qd.animationFrame(UU)
          } catch (aU) {
            Po(aU)
          }
          if (function(UU, uU) {
              return uU && !md && !CN && fo() && Ro() && UU.framePaces(performance.now())
            }(BU, Od)) {
            var tU;
            if (Zd.animationFrame(LN, "paced", Od), BU.writePendingInput(), (0, fU.e)(UU, Zo), so(!1, UU), null !== qd) try {
              qd.framePaced()
            } catch (aU) {
              Po(aU)
            }
            return null === (tU = Cd) || void 0 === tU || tU.afterAnimationFrame(UU, "paced", LN), void requestAnimationFrame(hu)
          }
          So(BU, Od, "budget") && (Zd.animationFrame(LN, BU.lastFrameKind, Od), (0, AF.f)(BU.lastFrameKind) && Ro() && (0, fU.e)(UU, Zo), so(Od && kd, UU), Bd.frame(BU.lastFrameKind, Od && Ro(), UU), Rd.frame(BU.lastFrameKind, Od && Ro()), (0, AF.c)(BU.lastFrameKind) && pF.J.drew(), UW(BU), wU.afterFrame(), null === (FU = Cd) || void 0 === FU || FU.afterAnimationFrame(UU, BU.lastFrameKind, LN), requestAnimationFrame(hu))
        };
        requestAnimationFrame(hu), BU.warmBeforeJoin(la(null), TF.n.Home);
        return function(UU) {
          if (UU.has("inputLog") && (0, Pa.j)((UU => {
              let {
                action: uU,
                down: FU,
                press: tU
              } = UU;
              console.info(`${Ea} input ${uU} ${FU?"down":"up"} press ${tU} at ${performance.now().toFixed(1)}`)
            })), UU.has("inputDump")) {
            const UU = [];
            ca = UU, Object.assign(window, {
              bloxdInputDump: () => UU.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), mn = function(UU) {
          let uU = null;
          const FU = () => {
              null !== uU && (clearInterval(uU), uU = null)
            },
            tU = () => {
              document.hidden ? uU ??= setInterval((() => {
                KW(UU) || FU()
              }), nn) : FU()
            };
          return document.addEventListener("visibilitychange", tU), tU(), () => {
            FU(), document.removeEventListener("visibilitychange", tU)
          }
        }(BU), BU
      }(uU).then((UU => {
        var uU;
        (tU(En), Sn(null !== UU), null !== UU && (sU = performance.now()), zn(UU), null === UU) ? null === (uU = qn) || void 0 === uU || uU.pagePreviews().endSession(null === (0, ju.q)()): dN("booted")
      }), (UU => {
        tU(En), Sn(!1), zn(null), Yo({
          site: mp,
          error: UU,
          header: null
        }, En)
      }))
    }

    function tA() {
      const UU = yn;
      null !== UU && Yd().then((uU => {
        let {
          pageBuiltInAnimationPack: FU
        } = uU;
        FU().provide(UU)
      }), (UU => {
        console.warn(`${Op} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, UU)
      }))
    }
    const aA = new class {
      constructor(UU) {
        this.deps = UU, this.latest = 0, this.ld = null
      }
      apply(UU, uU) {
        return this.load(UU, uU, 0)
      }
      async load(UU, uU, FU) {
        var tU;
        const aU = ++this.latest,
          gU = this.deps.compiler;
        if (void 0 === uU || null === uU || "object" !== typeof uU || 0 === Object.keys(uU).length || null === gU) return this.drop(UU), !1;
        if ((null === (tU = this.ld) || void 0 === tU ? void 0 : tU.module) === UU && (0, BF.oe)(this.ld.files, uU)) return !1;
        try {
          const [FU, tU] = await Promise.all([gU(), this.deps.builtIns()]);
          if (aU !== this.latest) return !1;
          const pU = await FU(uU, fF, {
            builtIns: tU
          });
          if (aU !== this.latest) return !1;
          const nU = this.call(UU, pU);
          if (void 0 === nU) throw new RF("the compiled animations didn't read against the built-in pack");
          return this.ld = {
              module: UU,
              files: uU
            },
            function(UU) {
              for (let uU = 0; uU + 2 < UU.length; uU += 3) {
                ("error" === UU[uU] ? console.error : console.warn)(`Animation for the texture pack: ${UU[uU+1]}: ${UU[uU+2]}`)
              }
            }(nU), !0
        } catch (nU) {
          var pU;
          if (aU !== this.latest) return !1;
          this.drop(UU), 0 === FU && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", nU);
          const tU = (null !== (pU = this.deps.retryAfterMs) && void 0 !== pU ? pU : XF)[FU];
          return void 0 === tU || nU instanceof RF || (0, MF.g)(UU) || setTimeout((() => {
            aU === this.latest && this.load(UU, uU, FU + 1)
          }), tU), !1
        }
      }
      call(UU, uU) {
        try {
          return UU.lgU(uU)
        } catch (FU) {
          throw (0, MF.j)(UU, FU), FU
        }
      }
      clear(UU) {
        this.latest++, this.drop(UU)
      }
      drop(UU) {
        const uU = this.ld;
        if (this.ld = null, (null === uU || void 0 === uU ? void 0 : uU.module) === UU && !(0, MF.g)(UU)) try {
          this.call(UU, null)
        } catch {}
      }
    }({
      compiler: QF.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: UU
        } = await Yd();
        return UU().whenSet()
      },
      warn: xo
    });
    async function gA(UU, uU) {
      let tU = !1;
      await pA({
        matchmake: async () => {
          const {
            guestJoinTarget: aU,
            guestJoinWithPack: gU
          } = await FU.e(134).then((() => FU(57649)));
          return tU ? aU(UU, uU, bo()) : (tU = !0, gU(UU, uU, (uU => qo(UU, uU)), bo))
        },
        onFailure: UU => {
          (0, xt.showJoinFailure)(UU, En)
        },
        rejoin: yA,
        invalidateTrafficCode: cA
      })
    }
    async function pA(UU) {
      let {
        matchmake: uU,
        onFailure: FU,
        rejoin: aU,
        invalidateTrafficCode: gU,
        pageReady: pU,
        signal: nU
      } = UU;
      const NU = () => !0 === (null === nU || void 0 === nU ? void 0 : nU.aborted);
      let dU;
      const AU = qg.e.rejoinHold();
      ZN = null, (0, Gt.f)();
      const oU = (0, vt.db)("wasm", gW);
      let WU = !1,
        KU = performance.now();
      try {
        if (!await Zn) return {
          kind: "stopped"
        };
        if (NU()) return {
          kind: "oU"
        };
        Vd().catch((() => {}));
        let UU = await uU();
        var LU, eU;
        if (KU = performance.now(), !NU()) aW(null !== (LU = null === (eU = UU.target.session) || void 0 === eU ? void 0 : eU.gameNameWithVariation) && void 0 !== LU ? LU : null);
        const FU = () => performance.now() - UU.matchedAt <= UU.freshMs,
          tU = NA(UU.target).catch((() => {}));
        FU() && !NU() && (dU = new Ug(UU.target, {
          signal: nU
        }));
        const gU = performance.now();
        let AU = () => {};
        NU() || (AU = function(UU, uU) {
          ZU(), UU || EU || null !== hU && "ok" !== hU || (EU = !0, (0, xU.x)("wasm_boot_wait", performance.now(), `${PU}:${uU()}:${(0,bU.j)()}`)), yU++;
          let FU = !1;
          return () => {
            FU || (FU = !0, yU--)
          }
        }(cn, Qu.j), null === nU || void 0 === nU || nU.addEventListener("abort", AU, {
          once: !0
        }));
        const oU = await Jn;
        if (AU(), null === nU || void 0 === nU || nU.removeEventListener("abort", AU), null === oU) return {
          kind: "stopped"
        };
        var cU;
        if (function(UU) {
            var uU, FU;
            if (qU.b.markGameEngineConstructed(), GU) return;
            GU = !0;
            const tU = Math.max(UU, null !== (uU = vU) && void 0 !== uU ? uU : UU);
            (0, CU.f)("ready", Math.max(0, (null !== (FU = iU) && void 0 !== FU ? FU : tU) - tU) / 1e3)
          }(gU), NU() || (null !== iU && null !== sU ? (0, xU.x)("wasm_core_ready", sU) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), UU.target.session && Xn(UU.target.session.gameNameWithVariation)), await tU, !FU() && !NU()) null === (cU = dU) || void 0 === cU || cU.rematched(), UU = await uU(), KU = performance.now();
        if (NU()) return {
          kind: "oU"
        };
        const zU = await async function(UU) {
          var uU, FU, tU;
          let {
            signal: aU,
            rejoin: gU = null,
            early: pU,
            pageReady: nU
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== aU && void 0 !== aU && aU.aborted) throw new DOMException("the join was left", "AbortError");
          const NU = (dU = HN, AU = performance.now(), null !== dU && AU - dU < Qa);
          var dU, AU;
          HN = null;
          const oU = new AbortController,
            WU = null !== (uU = null === (FU = UU.session) || void 0 === FU ? void 0 : FU.gameNameWithVariation) && void 0 !== uU ? uU : null;
          aW(WU), WA({
            controller: oU,
            game: WU
          }), mN = null, null === (tU = VN) || void 0 === tU || tU.abort(), VN = null, Ud = !1, ud = null, Fd.clear();
          const KU = () => {
            (0, Yu.l)(oU, (0, Yu.g)(aU))
          };
          null === aU || void 0 === aU || aU.addEventListener("abort", KU, {
            once: !0
          });
          try {
            var LU, eU, bU, qU, CU, vU;
            const uU = await Jn;
            if (null === uU || uU.isStopped || md) throw new Error("no core is running to join a game with");
            if (uU.warmBeforeJoin(la(null !== (LU = null === (eU = UU.session) || void 0 === eU ? void 0 : eU.gameNameWithVariation) && void 0 !== LU ? LU : null), TF.n.Play), UU.session && null !== pN) {
              const uU = await AA(pN.join(UU.session.gameNameWithVariation), oU.signal);
              if ((0, ft.q)("webgpuloss")) {
                const FU = UU.session.gameNameWithVariation,
                  tU = pN.couldntRunInJoinedGame();
                (0, Og.c)((UU => UU.noteWasmJoin(FU, uU, tU)))
              }
              if (null !== uU) throw new Au.d(uU)
            }
            const [, , , {
              joinRoom: FU
            }] = await AA(Promise.all([(0, lU.o)(uU), NA(UU), null === nU || void 0 === nU ? void 0 : nU(), Vd()]), oU.signal), tU = UU.session, aU = tU ? {
              ...SA,
              attachSocket: uU => {
                const FU = BA(uU, UU.endpoint);
                var aU;
                null !== FU && (rN = {
                  conn: FU,
                  info: tU
                }, null === (aU = IN) || void 0 === aU || aU(tU.playerDbId));
                return FU
              }
            } : SA, dU = await FU(aU, UU, {
              signal: oU.signal,
              early: pU
            }).catch((UU => {
              throw function(UU) {
                if (!(UU instanceof uu.e)) return UU;
                if ("roomError" === UU.stage && null !== ud) return nA(new uu.e(UU.message, UU.stage, UU.code, ud), UU);
                const uU = "closed" === UU.stage && null !== wN ? Fd.get(wN.conn) : void 0;
                return void 0 === uU ? UU : nA(new uu.e(UU.message, UU.stage, uU.code, null, UU.socketOpened), UU)
              }(UU)
            }));
            if (SN !== oU) throw dU.leave(), new DOMException("the join was left", "AbortError");
            qA(dU), null === (bU = Rn) || void 0 === bU || bU.newGame();
            const AU = function(UU, uU) {
              var FU, tU;
              const {
                session: aU
              } = UU, gU = void 0 === aU ? UU.joinOptions.lobbyName : aU.lobbyName;
              return {
                endpoint: UU.endpoint,
                game: null !== (FU = null === aU || void 0 === aU ? void 0 : aU.gameNameWithVariation) && void 0 !== FU ? FU : UU.roomName,
                lobby: String(null !== gU && void 0 !== gU ? gU : null),
                sessionId: uU,
                postCookies: null !== (tU = UU.postCookies) && void 0 !== tU ? tU : null
              }
            }(UU, dU.seat.sessionId);
            JN.set(dU, AU), Ya(AU);
            const WU = performance.now(),
              KU = {
                conn: dU.conn,
                rejoin: gU,
                game: null !== (qU = null === (CU = UU.session) || void 0 === CU ? void 0 : CU.gameNameWithVariation) && void 0 !== qU ? qU : "",
                joinedAt: WU,
                rejoinedAt: NU ? WU : null,
                overflow: null
              };
            kN = KU,
              function(UU, uU) {
                HA();
                const FU = {
                  endpoint: uU,
                  roomId: UU.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new pt({
                    reconnect: (UU, uU, tU) => async function(UU, uU, FU, tU) {
                      const {
                        roomId: aU,
                        roomToken: gU
                      } = wA(UU, uU), pU = vn;
                      if (null === pU || pU.isStopped || md) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: nU
                      } = await AA(Vd(), FU), NU = {
                        ...SA,
                        attachSocket: uU => BN !== UU || 0 === UU.heldConn ? (uU.close(), null) : BA(uU, UU.endpoint, !0)
                      };
                      return nU(NU, UU.endpoint, aU, gU, {
                        signal: FU,
                        onAttached: tU
                      })
                    }(FU, UU, uU, tU),
                    releaseSeat: UU => {
                      !async function(UU, uU) {
                        const {
                          roomId: FU,
                          roomToken: tU
                        } = wA(UU, uU);
                        try {
                          const {
                            leaveHeldSeat: uU
                          } = await Vd();
                          await uU(UU.endpoint, FU, tU)
                        } catch (aU) {
                          console.warn(`${Op} the held seat of a game left while it reconnected couldn't be released`, aU)
                        }
                      }(FU, UU)
                    },
                    isLive: () => BN === FU && null !== kN && !md,
                    pR: UU => {
                      TN = UU, TA()
                    },
                    onReconnected: UU => {
                      ! function(UU) {
                        const uU = zN;
                        if (null !== uU && uU !== UU) {
                          const FU = JN.get(uU);
                          void 0 !== FU && JN.set(UU, FU), Qd === uU && (Qd = UU), uU.detach()
                        }
                        qA(UU)
                      }(UU)
                    },
                    onGaveUp: (UU, uU) => {
                      ! function(UU, uU, FU) {
                        var tU, aU;
                        console.warn(`${Op} gave up reconnecting (${FU.reason}, ${FU.attempts} attempts)`, FU.lastError), (0, xt.reportReconnectGaveUp)(FU, En);
                        const gU = null !== (tU = null === (aU = kN) || void 0 === aU ? void 0 : aU.rejoin) && void 0 !== tU ? tU : null;
                        mA(UU, "gaveUp"), vA();
                        const pU = {
                          code: UU.dropCode,
                          name: null,
                          reason: tn,
                          canReconnect: !uU,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        JA(pU, uU ? null : gU, !1, {
                          reasonKey: an,
                          canPlayAgain: uU
                        })
                      }(FU, UU, uU)
                    }
                  })
                };
                BN = FU, null !== MN && MN.conn === UU.conn && FU.resume.onInitialInfo(MN)
              }(dU, UU.endpoint), performance.mark(Ig.f), null === (vU = sd) || void 0 === vU || vU.joined(), (0, xU.x)("wasm_joined", WU), uU.warmBeforeJoin(new Uint32Array, TF.n.Joined), setTimeout((() => {
                zN === dU && (0, xU.q)()
              }), 0), tA(), console.info(`${Op} joined ${UU.roomName} as ${dU.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const iU = mN;
            mN = null, null !== iU && GA(KU, iU.mask, iU.frames);
            const sU = Fd.get(dU.conn);
            return Fd.clear(), void 0 !== sU && (qA(null), zA(dU.conn, sU.code, sU.reason)), dU
          } finally {
            var iU;
            null === aU || void 0 === aU || aU.removeEventListener("abort", KU), SN === oU && bA(zN, null), (null === (iU = wN) || void 0 === iU ? void 0 : iU.join) === oU && (wN = null)
          }
        }(UU.target, {
          signal: nU,
          rejoin: aU(UU.target),
          early: dU,
          pageReady: pU
        });
        return WU = !0, {
          kind: "joined",
          game: zU
        }
      } catch (JU) {
        if (JU instanceof DOMException && "AbortError" === JU.name || NU()) return {
          kind: "oU"
        };
        if (md) return {
          kind: "stopped"
        };
        if (Ud && (Ud = !1, await gU().catch((UU => {
            console.warn(`${Op} the cached traffic code could not be dropped`, UU)
          }))), null === await Jn) return {
          kind: "stopped"
        };
        if (JU instanceof Au.d) return FU(JU, performance.now() - KU), {
          kind: "failed",
          error: JU,
          reloading: !1
        };
        const UU = JU instanceof uu.e && JU.code === tU.d.wasmClientNotAllowed.code,
          uU = JU instanceof uu.e && JU.code === tU.d.outdatedVersion.code,
          aU = () => null === zN,
          pU = await LW({
            site: xt.JOIN_SITE,
            error: JU,
            outdated: uU
          }, (() => {
            UU && (0, Ru.F)(), FU(JU, performance.now() - KU)
          }), {
            stillWanted: aU
          });
        return {
          kind: "failed",
          error: JU,
          reloading: pU
        }
      } finally {
        var zU;
        WU || oU.end(), qg.e.releaseHold(AU);
        const UU = null === (zU = dU) || void 0 === zU ? void 0 : zU.release();
        UU && (0, xt.reportUnusedSeat)(UU, En)
      }
    }

    function nA(UU, uU) {
      return UU.stack = uU.stack, UU
    }

    function NA(UU) {
      return UU.session ? Mn.forJoin(UU.session.gameNameWithVariation) : Promise.resolve()
    }

    function dA(UU, uU) {
      Mn.ahead(UU, uU)
    }

    function AA(UU, uU) {
      return (0, Yu.r)(uU), new Promise(((FU, tU) => {
        const aU = () => {
          tU((0, Yu.g)(uU))
        };
        uU.addEventListener("abort", aU, {
          once: !0
        }), UU.then((UU => {
          uU.removeEventListener("abort", aU), FU(UU)
        }), (UU => {
          uU.removeEventListener("abort", aU), tU(UU)
        }))
      }))
    }

    function oA() {
      WA(null)
    }

    function WA(UU) {
      var uU, FU, tU;
      (ro(null === UU ? "left" : "replaced"), function() {
        const UU = BN;
        null !== UU && mA(UU, "left")
      }(), null === rn || rn.left) || (rn.left = !0, null === (tU = (0, lU.l)()) || void 0 === tU || tU.socketLeft(), (0, WU.n)({
        websocketUrl: null
      }));
      SN && (0, Yu.l)(SN, new DOMException("the join was left", "AbortError")), vA(null !== UU), null === (uU = pN) || void 0 === uU || uU.leave();
      const aU = zN;
      null !== UU && qg.e.setGame(UU.game), bA(null, null !== (FU = null === UU || void 0 === UU ? void 0 : UU.controller) && void 0 !== FU ? FU : null), null === aU || void 0 === aU || aU.leave(), null === UU && (LA = !0, eA()), CA(0), (0, Tu.d)()
    }

    function KA() {
      return null !== vn && 0 !== (vn.headerWord(JF.K.LoadSteps) & JF.V.PlayerBound) && fo() && !Bd.isShown()
    }

    function xA() {
      return performance.now() - YN >= VF.g
    }
    let LA = !1;

    function eA() {
      const UU = vn;
      !LA || CN || Od || (LA = !1, md || null === UU || UU.isStopped || UU.releaseLeftGame())
    }

    function bA(UU, uU) {
      null !== uU && uU !== SN && (Md = document.hidden), null === UU ? Xd.end() : null === zN && Xd.join(KA), zN = UU, SN = uU, rd.joined(UU), null === zN && null === SN || (LA = !1), null === zN && null === SN && qg.e.setGame(void 0)
    }

    function qA(UU) {
      bA(UU, SN)
    }

    function CA(UU) {
      const uU = vn;
      return null !== Wn && !md && null !== uU && !uU.isStopped && (!!Wn(uu.h, 0, (0, uu.B)(UU)) && (sN = !0, 0 === UU || CN || So(uU, !1, "all"), !0))
    }

    function vA() {
      var UU, uU;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, vt.g)();
      const FU = null !== (UU = null === (uU = kN) || void 0 === uU ? void 0 : uU.overflow) && void 0 !== UU ? UU : null;
      kN = null, null !== FU && (0, xt.reportEventOverflow)(FU, En)
    }

    function iA() {
      null !== zN || null !== SN ? oA() : MA()
    }

    function sA(UU, uU) {
      console.warn(`${Op} the event buffer refused records in ${uU} frames (categories ${UU})`), md || (null !== kN ? GA(kN, UU, uU) : null !== SN && function(UU, uU, FU) {
        var tU;
        const aU = function(UU, uU) {
          return null === UU ? "drop" : UU.activated ? "keep" : 0 !== (uU & JF.A.NetSession) ? "fail" : "drop"
        }((null === (tU = wN) || void 0 === tU ? void 0 : tU.join) === UU ? wN : null, uU);
        "keep" === aU ? mN = {
          mask: uU,
          frames: FU
        } : "fail" === aU && (0, Yu.l)(UU, new Error("the join's net session was lost to an event overflow"))
      }(SN, UU, uU))
    }

    function GA(UU, uU, FU) {
      const tU = UU.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      tU.frames += FU, tU.acks++, tU.mask |= uU;
      const aU = function(UU, uU, FU) {
        if (0 === (UU & JF.A.NetSession)) return "none";
        const tU = null !== uU.rejoinedAt && FU - uU.rejoinedAt < ra;
        return null === uU.rejoin || tU ? "fail" : "rejoin"
      }(uU, UU, performance.now());
      "none" !== aU && queueMicrotask((() => {
        if (kN !== UU) return;
        const uU = "rejoin" === aU && xA();
        tU.outcome = uU ? "rejoined" : "failed", JA(function(UU, uU) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: UU,
            automaticallyReconnect: uU,
            requiresRefresh: !1
          }
        }(null !== UU.rejoin, uU), UU.rejoin, uU), oA(), uU && (HN = performance.now())
      }))
    }

    function PA() {
      ld && function(UU, uU) {
        let {
          mesh: FU,
          worldgen: tU,
          modelPool: aU
        } = UU;
        "landingPage" === uU ? (null === FU || void 0 === FU || FU.stopWorkers(), null === tU || void 0 === tU || tU.stopWorker(), null === aU || void 0 === aU || aU.stopWorkers()) : ((0, Wu.h)(uU) || "inGame" === uU) && (null === FU || void 0 === FU || FU.restartWorkers(), null === aU || void 0 === aU || aU.startWorkers())
      }({
        mesh: Rn,
        worldgen: kn,
        modelPool: Dn
      }, Wu.d.get("gameState"))
    }

    function hA(UU) {
      Od = UU, Td && EA(Td, UU), eA()
    }

    function EA(UU, uU) {
      UU.style.visibility = uU ? "visible" : "hidden"
    }

    function yA(UU) {
      var uU;
      const FU = UU.roomName,
        tU = null !== (uU = UU.joinOptions.lobbyName) && void 0 !== uU ? uU : null;
      return () => {
        gA(FU, tU)
      }
    }

    function cA() {
      return FU.e(134).then((() => FU(57649))).then((UU => {
        let {
          invalidateGuestTrafficCode: uU
        } = UU;
        return uU()
      })).catch((UU => {
        console.warn(`${Op} the cached traffic code could not be dropped`, UU)
      }))
    }

    function zA(UU, uU, FU) {
      var aU, gU, pU;
      let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (md) return;
      if ((null === (aU = kN) || void 0 === aU ? void 0 : aU.conn) !== UU) return void(null !== SN && Fd.set(UU, {
        code: uU,
        reason: FU
      }));
      ro("lost");
      const NU = (null === (gU = Qd) || void 0 === gU ? void 0 : gU.conn) !== UU,
        {
          rejoin: dU,
          game: AU,
          joinedAt: oU
        } = kN;
      vA(), HA();
      const WU = (0, Uu.g)(uU, (0, Oa.d)(UU));
      if (console.info(`${Op} the game's connection closed with code ${uU} (${null!==(pU=WU.name)&&void 0!==pU?pU:"unrecognised"})`), uU === tU.d.gameOrPluginKick.code || nU || (0, xt.reportDisconnect)(WU, En, {
          closeReason: FU,
          sinceJoinedMs: performance.now() - oU,
          game: AU
        }), WU.requiresRefresh) {
        const UU = "outdatedVersion" === WU.name,
          FU = new Error(`the game's connection closed with code ${uU}`),
          tU = () => null === kN && null === SN;
        return void LW({
          site: xt.JOIN_SITE,
          error: FU,
          outdated: UU
        }, (() => {
          tU() && JA(WU, null, !1)
        }), {
          stillWanted: tU
        })
      }
      const KU = WU.canReconnect ? dU : null,
        xU = null !== KU && (WU.automaticallyReconnect || NU && Md && "inactivity" === WU.name) && xA();
      JA(WU, KU, xU)
    }

    function JA(UU, uU, FU) {
      var tU;
      let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Hd) return;
      qg.e.unwantedLeave(FU && null !== uU && 0 === DN.size), null === (tU = VN) || void 0 === tU || tU.abort();
      const gU = new AbortController;
      VN = gU;
      const pU = null === uU ? null : () => {
        gU.signal.aborted || (gU.abort(), uU())
      };
      if (FU && null !== pU) {
        YN = performance.now();
        const UU = new LF.b(VF.d, (() => {
          YN = performance.now(), pU()
        }));
        gU.signal.addEventListener("abort", (() => {
          UU.stop()
        }))
      }
      const nU = {
        code: UU.code,
        name: UU.name,
        reason: UU.reason,
        reasonKey: aU.reasonKey,
        reconnect: pU,
        reconnecting: FU,
        requiresRefresh: UU.requiresRefresh,
        canPlayAgain: aU.canPlayAgain
      };
      if (DN.size > 0)
        for (const dU of [...DN]) try {
          dU(nU)
        } catch (NU) {
          console.error(`${Op} an unwanted-leave listener threw`, NU)
        } else yu((0, Gu.e)(UU, null !== pU, FU), gU.signal).then((uU => {
          uU && (null !== pU ? pU() : UU.requiresRefresh && (0, ou.h)())
        }))
    }
    const SA = {
      attachSocket: UU => BA(UU),
      onConnection: UU => (td.add(UU), () => {
        td.delete(UU)
      }),
      sendRaw: (UU, uU) => {
        const FU = rn;
        return null !== FU && FU.conn === UU && Ho(FU, uU)
      },
      leaveRoom: CA,
      closeSocket: UU => {
        var uU;
        (null === (uU = rn) || void 0 === uU ? void 0 : uU.conn) === UU && MA()
      },
      flushNet: XA
    };

    function ZA(UU) {
      var uU;
      let {
        aux: FU,
        payload: tU
      } = UU;
      null === (uU = vn) || void 0 === uU || uU.queueOptions(FU, tU)
    }

    function jA(UU, uU) {
      ZA(function(UU, uU) {
        return Qg = UU ? {
          preventMovement: uU
        } : null, UU ? rg(uU) : {
          aux: zF.ec.AdEnd,
          payload: jg
        }
      }(UU, uU))
    }

    function QA(UU) {
      var uU;
      EN = UU, null === (uU = vn) || void 0 === uU || uU.setUiPrefs(UU)
    }

    function rA(UU, uU) {
      hn.setMaster(UU, uU)
    }

    function IA(UU) {
      var uU;
      yN = UU, null === (uU = vn) || void 0 === uU || uU.setEnvPrefs(UU)
    }

    function kA(UU) {
      var uU;
      cN = UU, null === (uU = vn) || void 0 === uU || uU.setLookPrefs(UU)
    }

    function BA(UU) {
      var uU;
      let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(UU.url).origin,
        tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (UU.readyState === WebSocket.CLOSING || UU.readyState === WebSocket.CLOSED) return console.warn(`${Op} a closing or closed socket can't be attached`), null;
      const aU = vn;
      if (!aU || aU.isStopped) return console.warn(`${Op} no core is running to attach a socket to`), UU.close(), null;
      if (null === (0, lU.l)()) return console.warn(`${Op} the game has not started to attach a socket to`), UU.close(), null;
      if (oN > zF.y) return console.warn(`${Op} this core has attached all the sockets it can; reload to play on`), UU.close(), null;
      if (sN && !CN && (So(aU, !1, "all"), aU.isStopped || md)) return UU.close(), null;
      MA();
      const gU = oN++;
      if (!Uo(aU, "open", gU, tU ? zF.cc.Resume : 0)) return UU.close(), null;
      tU || Ou.d.reset(), wN = null === SN ? null : {
        join: SN,
        conn: gU,
        activated: !1
      }, UU.binaryType = "arraybuffer";
      const pU = new nt.b((() => {
          ! function(UU, uU) {
            if (rn !== uU || UU.isStopped || null === lA(uU, un)) return;
            uU.detach(), rn = null, fA(UU, uU, un, "", !0), uU.ws.close()
          }(aU, nU)
        })),
        nU = {
          ws: UU,
          conn: gU,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: tU,
          token: null,
          detach: () => {
            pU.dispose(), UU.removeEventListener("message", NU), UU.removeEventListener("open", dU), UU.removeEventListener("close", AU)
          }
        },
        NU = UU => {
          if (UU.data instanceof ArrayBuffer) {
            var uU;
            const FU = new Uint8Array(UU.data);
            pU.heard(), nU.token = null !== (uU = (0, Nt.c)(FU)) && void 0 !== uU ? uU : nU.token,
              function(UU, uU, FU) {
                NW(UU, (() => {
                  UU.rings.net.writeFrame(uU, FU) || UU.crash(TF.r, `a socket frame of ${FU.byteLength} bytes did not fit the net-in ring`)
                }));
                const tU = UU.rings.net.cursor >= Un;
                !WW() && (tU || UU.netWrittenSinceFrame >= Dp) && So(UU, !1, document.hidden ? "all" : "budget");
                xW(UU)
              }(aU, gU, FU)
          }
        },
        dU = () => {
          tU || (0, xU.x)("wasm_socket_open", performance.now());
          for (const uU of nU.pending.splice(0)) UU.send(uU);
          nU.pendingBytes = 0
        },
        AU = UU => {
          if (rn === nU && aU.rings.net.cursor > 0 && So(aU, !1, "all"), rn === nU) {
            if (nU.detach(), rn = null, fA(aU, nU, UU.code, UU.reason) || RA(aU, nU)) return;
            Uo(aU, "close", gU), OA(gU, nU.left), zA(gU, UU.code, UU.reason)
          }
        };
      return UU.addEventListener("message", NU), UU.addEventListener("open", dU), UU.addEventListener("close", AU), rn = nU, null === (uU = (0, lU.l)()) || void 0 === uU || uU.socketAttached(gU), (0, WU.n)({
        websocketUrl: FU
      }), gU
    }

    function MA() {
      const UU = rn;
      if (!UU) return;
      const uU = vn,
        FU = UU.resume;
      FU && (XA(), rn !== UU) || (rn = null, UU.detach(), UU.ws.close(), null !== uU && (RA(uU, UU) || FU && fA(uU, UU, Fn)) || (null !== uU && Uo(uU, "close", UU.conn), OA(UU.conn, UU.left)))
    }

    function XA() {
      const UU = vn;
      null !== UU && !UU.isStopped && !md && !CN && UU.rings.net.cursor > 0 && So(UU, !1, "all")
    }

    function RA(UU, uU) {
      var FU;
      if (!uU.resume) return !1;
      const tU = BN;
      return null !== tU && null !== uU.token && "" !== uU.token && (tU.pendingHold = {
        conn: uU.conn,
        token: `${tU.roomId}:${uU.token}`
      }), Uo(UU, "close", uU.conn), null === (FU = (0, lU.l)()) || void 0 === FU || FU.socketDetached(uU.conn), !0
    }

    function fA(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const gU = lA(uU, FU);
      if (null === gU) return !1;
      const {
        ld: pU,
        token: nU,
        game: NU,
        joinedAt: dU
      } = gU;
      if (!Uo(UU, "close", uU.conn, zF.E.Held)) return !0;
      console.warn(`${Op} the game's connection ${aU?"went silent":`dropped with code ${FU}`}, holding it`);
      const AU = {
        closeReason: tU,
        sinceJoinedMs: performance.now() - dU,
        game: NU
      };
      return (0, xt.reportDisconnect)((0, Uu.g)(FU), En, AU, aU ? "silent" : void 0), pU.heldConn = uU.conn, pU.dropCode = FU, pU.pendingHold = {
        conn: uU.conn,
        token: `${pU.roomId}:${nU}`
      }, CN || So(UU, !1, "all"), !0
    }

    function lA(UU, uU) {
      const FU = BN,
        aU = kN,
        gU = UU.token;
      return null === FU || null === aU || md || UU.left || aU.conn !== UU.conn || null === gU || "" === gU ? null : (0, tU.g)(uU) && FU.resume.canHoldSeat() ? {
        ld: FU,
        token: gU,
        game: aU.game,
        joinedAt: aU.joinedAt
      } : null
    }

    function OA(UU, uU) {
      var FU;
      null === (FU = (0, lU.l)()) || void 0 === FU || FU.closeGame(UU), (0, Zg.b)().close(UU), uU || (0, WU.n)({
        websocketUrl: null
      })
    }

    function TA() {
      const UU = TN;
      if (null === UU) return;
      const uU = (0, lU.l)();
      md || null === uU || uU.pR(UU) ? TN = null : performance.now() - GN.pause >= pn && (GN.pause = performance.now(), console.warn(`${Op} the cmd ring had no room for SetPaused(${UU}): written before the next frame`))
    }

    function HA() {
      const UU = BN;
      BN = null, null === UU || void 0 === UU || UU.resume.dispose()
    }

    function mA(UU, uU) {
      var FU, tU;
      const {
        heldConn: aU
      } = UU, gU = UU.resume.resumingConn;
      UU.heldConn = 0, UU.pendingHold = null, BN === UU && (BN = null), "left" === uU ? UU.resume.leave() : UU.resume.dispose(), 0 === ON || (null === (FU = rn) || void 0 === FU ? void 0 : FU.conn) !== ON || "left" === uU && (null === (tU = zN) || void 0 === tU ? void 0 : tU.conn) === ON || DA(ON), "gaveUp" === uU && 0 !== gU && DA(gU), 0 !== aU && "refused" !== uU && (console.info(`${Op} the game held through its drop ${"left"===uU?"was left":"is given up"}`), null === vn || vn.isStopped || Uo(vn, "close", aU), OA(aU, !1))
    }

    function wA(UU, uU) {
      const FU = uU.indexOf(":");
      return {
        roomId: FU < 0 ? UU.roomId : uU.slice(0, FU),
        roomToken: uU.slice(FU + 1)
      }
    }

    function YA(UU) {
      (0, HF.logClientMeasurement)("join_preload", UU, {
        client: "wasm"
      })
    }

    function VA(UU) {
      var uU;
      MN = UU;
      const FU = UU.replayOffer && lN !== UU.conn;
      fN = FU ? UU.conn : 0, XN = FU || RN.has(UU.conn) ? 0 : UU.conn, jU.admitted(), UU.conn === ON && (ON = 0);
      const tU = BN;
      null !== tU && (null === (uU = kN) || void 0 === uU ? void 0 : uU.conn) === UU.conn && tU.resume.onInitialInfo(UU)
    }

    function DA(UU) {
      var uU;
      const FU = rn;
      (null === FU || void 0 === FU ? void 0 : FU.conn) === UU && (FU.left = !0, null === (uU = (0, lU.l)()) || void 0 === uU || uU.socketLeft(), (0, WU.n)({
        websocketUrl: null
      }), CA(UU) ? setTimeout((() => {
        rn === FU && MA()
      }), uu.f) : MA())
    }

    function Uo(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aU = !1;
      return NW(UU, (() => {
        const {
          net: gU
        } = UU.rings;
        aU = "open" === uU ? gU.writeOpen(FU, tU) : gU.writeClose(FU, tU), aU || UU.crash(TF.r, `a socket ${uU} did not fit the net-in ring`)
      })), aU
    }

    function uo(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const aU = "noContext" === uU ? "noContext" : "blockedAfterLoss" === uU ? "graphicsLost" : UU;
      (0, xt.showUnsupported)(aU, "unsupported", FU, {
        ...tU,
        decline: uU
      })
    }
    const Fo = 1500;

    function to(UU) {
      return (0, lF.r)(UU) && ao(UU)
    }

    function ao(UU) {
      return 1 === UU.missing.length && UU.missing[0] === lF.d
    }
    const go = "wasmNoContextWaited";

    function po(UU, uU) {
      const FU = ao(UU),
        tU = FU ? (0, lF.eb)() : "",
        aU = uU || (0, lF._)(tU) ? "blockedAfterLoss" : FU ? "noContext" : "unsupported",
        gU = `No WebGPU or WebGL2, and WebGL1 lacks ${UU.missing.join(", ")}`;
      return {
        decline: aU,
        detail: "" === tU ? gU : `${gU}; ${tU}`,
        details: {
          missing: UU.missing.join(",")
        },
        retries: "unsupported" !== aU && ld
      }
    }

    function no(UU) {
      console.warn(`${Op} ${UU}: reloading once more onto the wasm client`), (0, yg.m)(), (0, xt.flushCrashReports)(ou.c).then(ou.h, ou.h)
    }

    function No() {
      return ld && "address" !== Ru.x.reason
    }

    function Ao(UU, uU, FU, tU) {
      return Ad(UU, uU, FU, tU)
    }

    function oo() {
      null === Kd || null === vn || vn.isStopped || md || null !== uN || null === Wn || (uN = Kd(Wn, xo, Lo().follow))
    }

    function Wo() {
      var UU, uU, FU;
      return null !== (UU = null === (uU = Gn) || void 0 === uU || null === (FU = uU.textures) || void 0 === FU ? void 0 : FU.files()) && void 0 !== UU ? UU : null
    }

    function Ko(UU) {
      Lo().follow((uU => {
        null !== uU && Promise.all([Promise.all([FU.e(256), FU.e(59)]).then((() => FU(57691))), (0, yg.I)()]).then((UU => {
          let [{
            followPagePackFiles: FU
          }, tU] = UU;
          const aU = null === tU || (0, lF.r)(tU) ? "webgl" : tU.backend;
          FU(uU, bg.i, aU, (UU => {
            bg.i.setPageFiles(UU)
          }), xo)
        }), (uU => {
          console.warn(`${Op} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, uU), UU()
        }))
      }))
    }

    function xo(UU, uU) {
      console.warn(`${Op} ${UU}`, uU)
    }

    function Lo() {
      return sn ??= new Rg({
        load: UU => Promise.all([FU.e(256), FU.e(74)]).then((() => FU(57698))).then((uU => {
          let {
            startPageTexturePackFeed: FU
          } = uU;
          return FU(xo, UU)
        })),
        store: KF.e,
        bo: UU => {
          Jn.then((() => {
            (0, xt.reportTexturePackFeedLoadFailure)(UU, En)
          }))
        }
      }), sn
    }
    const eo = UU => Lo().follow(UU);

    function bo() {
      return Lo().loaded()
    }
    const qo = function(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          aU = 0;
        return async function(gU, pU) {
          let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const NU = ++aU,
            dU = tU() + uU,
            AU = await
          function(UU, uU) {
            let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((tU => {
              const aU = setTimeout((() => {
                tU(null), UU.then((UU => {
                  null !== UU && (UU.joinedWithout(), FU(UU))
                }))
              }), uU);
              UU.then((UU => {
                clearTimeout(aU), tU(UU)
              }))
            }))
          }(UU(gU), uU, (UU => {
            NU === aU && nU() && pU(UU, tU() + uU).catch((UU => {
              FU("the texture pack step after the join failed", UU)
            }))
          }));
          return null === AU ? null : pU(AU, dU)
        }
      }((UU => (0, Ju.g)(UU) ? Lo().request() : Lo().forJoin()), Xg.d, xo),
      Co = function(UU, uU) {
        let FU = !1;
        return {
          setGamePackConfirm: UU => {
            FU = null !== UU, uU(UU)
          },
          packStep: (uU, tU, aU) => UU(uU, tU, (() => FU && aU()))
        }
      }(qo, (UU => {
        Lo().setGamePackConfirm(UU)
      }));

    function vo(UU) {
      Co.setGamePackConfirm(UU)
    }

    function io() {
      if (md || null !== qd || null === xd || null === bd) return;
      const {
        backend: UU,
        canvas: uU,
        fallbackReason: FU,
        adapterVendor: tU
      } = bd, aU = xd;
      xd = null;
      try {
        qd = aU({
          backend: UU,
          canvas: uU,
          fallbackReason: FU,
          adapterVendor: tU,
          joinedGame: () => md ? null : zN,
          canSend: () => !md && null !== zN && zN.conn === XN,
          inGame: Go,
          shaderPackReach: () => {
            var UU, uU;
            return null !== (UU = null === (uU = pN) || void 0 === uU ? void 0 : uU.reachInJoinedGame()) && void 0 !== UU ? UU : null
          },
          te: () => FN,
          msaa: () => ed > 1,
          writeCmd: (UU, uU, FU) => null !== Wn && Wn(UU, uU, FU),
          takeFailedMeshJobs: () => {
            var UU, uU;
            return null !== (UU = null === (uU = Rn) || void 0 === uU ? void 0 : uU.takeFailedMeshJobs()) && void 0 !== UU ? UU : 0
          },
          readLoadCounts: UU => {
            var uU, FU;
            return null !== (uU = null === (FU = vn) || void 0 === FU ? void 0 : FU.readLoadCounts(UU)) && void 0 !== uU && uU
          },
          mainStalled: (UU, uU, FU, tU) => {
            (0, xt.reportMainStall)(UU, uU, FU, tU, En)
          },
          FX: UU => {
            var uU, FU, tU;
            return null !== (uU = null === (FU = Nd) || void 0 === FU || null === (tU = FU.FX) || void 0 === tU ? void 0 : tU.call(FU, UU)) && void 0 !== uU ? uU : -1
          }
        })
      } catch (gU) {
        console.error(`${Op} the frame telemetry didn't start`, gU)
      }
    }

    function so(UU, uU) {
      try {
        var FU, tU, aU;
        const gU = gd && null !== (FU = null === (tU = vn) || void 0 === tU || null === (aU = tU.lastHeader) || void 0 === aU ? void 0 : aU.renderPending) && void 0 !== FU ? FU : 0;
        (0, La.k)(uU, UU, Go() && !(null !== Qg), gU)
      } catch (gU) {
        (0, La.F)(), console.error(`${Op} the quality steps stopped`, gU)
      }
    }

    function Go() {
      return null !== zN && Qd === zN && !md
    }

    function Po(UU) {
      const uU = qd;
      qd = null;
      try {
        null === uU || void 0 === uU || uU.stop()
      } catch {}
      console.error(`${Op} the frame telemetry threw: it stops`, UU)
    }

    function ho(UU) {
      var uU, FU, tU, aU;
      if ((0, Zg.b)().fire(UU), "message" === UU.type) {
        if (vN++, UU.QN === zF.Kc.ERROR && null !== SN) {
          var gU;
          const {
            text: uU,
            dropsCache: FU
          } = (0, Uu.o)((new TextDecoder).decode(UU.payload));
          Ud ||= FU, (null === (gU = wN) || void 0 === gU ? void 0 : gU.conn) === UU.conn && (ud = uU)
        } else if (UU.QN === JF.nc.ResumeComplete) {
          var pU;
          lN = UU.conn, UU.conn === fN && (fN = 0, XN = RN.has(UU.conn) ? 0 : UU.conn), null === (pU = BN) || void 0 === pU || pU.resume.onResumeComplete(UU.conn)
        }
        return
      }
      UU.phase === zF.F.Left ? iN = UU.conn : UU.phase === zF.F.Activated && (null === (uU = wN) || void 0 === uU ? void 0 : uU.conn) === UU.conn ? wN.activated = !0 : UU.phase === zF.F.Resumed ? function(UU) {
        var uU, FU;
        ON = UU;
        const tU = BN;
        if (null === tU || 0 === tU.heldConn || (null === (uU = rn) || void 0 === uU ? void 0 : uU.conn) !== UU || !rn.resume || null === kN) return;
        console.info(`${Op} the game resumed on conn ${UU}, waiting for its InitialInfo`);
        const aU = tU.heldConn;
        tU.heldConn = 0, rn.resume = !1, kN.conn = UU, (null === (FU = rN) || void 0 === FU ? void 0 : FU.conn) === aU && (rN = {
          conn: UU,
          info: rN.info
        }), Ou.d.apply({
          shopInfo: null,
          _shopVersion: Su.e
        })
      }(UU.conn) : UU.phase === zF.F.Held ? function(UU) {
        var uU;
        const FU = BN,
          tU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.pendingHold) && void 0 !== uU ? uU : null;
        if (null !== FU && null !== tU && tU.conn === UU) return FU.pendingHold = null, FU.heldConn = UU, ON = 0, console.warn(`${Op} the core holds the game, reconnecting`), void FU.resume.onDropped(tU.token);
        if (UU === ON) {
          ON = 0;
          const uU = vn;
          null === uU || uU.isStopped || (console.info(`${Op} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Uo(uU, "close", UU))
        }
      }(UU.conn) : UU.phase === zF.F.Closed && (null === (FU = BN) || void 0 === FU || null === (tU = FU.pendingHold) || void 0 === tU ? void 0 : tU.conn) === UU.conn && (BN.heldConn === UU.conn ? function(UU) {
        const uU = UU.heldConn,
          FU = UU.dropCode;
        mA(UU, "refused"), console.info(`${Op} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          OA(uU, !1), zA(uU, FU, "", !0)
        }))
      }(BN) : BN.pendingHold = null), UU.phase !== zF.F.Held && UU.phase !== zF.F.Left && UU.phase !== zF.F.Closed || (RN.add(UU.conn), UU.conn === XN && (XN = 0));
      const nU = Object.keys(zF.F).find((uU => zF.F[uU] === UU.phase)),
        NU = 0 === UU.code ? "" : ` (code ${UU.code})`;
      console.info(`${Op} conn ${UU.conn}: ${null!==nU&&void 0!==nU?nU:UU.phase}${NU}, ${vN} raw messages so far`), (null === (aU = zN) || void 0 === aU ? void 0 : aU.conn) !== UU.conn || UU.phase !== zF.F.Left && UU.phase !== zF.F.Closed || qA(null), QN !== UU.conn || UU.phase !== zF.F.Left && UU.phase !== zF.F.Closed || (QN = null, null === zN && null === SN && qg.e.setGame(void 0));
      for (const AU of [...td]) try {
        AU(UU.conn, UU.phase, UU.code)
      } catch (dU) {
        (0, SF.m)(dU, `${Op} a connection listener threw`)
      }
    }
    const Eo = 9e4,
      yo = 1e3;

    function co() {
      (0, yg.m)(), fd.forget(), null === zN && null === SN || (0, ct.g)(), queueMicrotask((() => {
        try {
          wo()
        } catch (UU) {
          console.warn(`${Op} stopping before the reload threw`, UU)
        }(0, xt.flushCrashReports)(ou.c).then(ou.h, ou.h)
      }))
    }

    function zo() {
      const UU = vn;
      null === UU || UU.isStopped || null === rn || CN || !UU.hasPendingCommands() || So(UU, !1, "budget")
    }

    function Jo(UU) {
      var uU;
      const FU = zN;
      UU.persisted || null === FU || (null === (uU = rn) || void 0 === uU ? void 0 : uU.conn) !== FU.conn || rn.left || FU.leave()
    }

    function So(UU, uU, tU) {
      let aU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const gU = CN;
      CN = !0;
      try {
        const gU = UU.rings.net.cursor >= Un;
        gU && "all" !== tU && !document.hidden && Do("backlog", `a shown tab's net-in is ${UU.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(UU, uU, tU, aU) {
          var gU, pU, nU, NU, dU;
          if (md) return !1;
          if (NW(UU, jo), md || UU.isStopped) return !1;
          Oo() && dN("modelsIn");
          TA(), WN = performance.now(), iN = null, sN = !1, (0, fU.J)(), null === (gU = wn) || void 0 === gU || gU.beforeFrame(), za(WN, UU), (0, fU.C)(WN, Qo), qN = !0;
          const AU = uU && fo();
          let oU;
          try {
            oU = UU.frame(WN, AU, tU)
          } finally {
            qN = !1
          }
          if (!oU) return !1;
          Ld.observe(null !== (pU = null === (nU = UU.lastHeader) || void 0 === nU ? void 0 : nU.chunksCancelled) && void 0 !== pU ? pU : 0);
          const WU = UU.lastFrameKind,
            KU = (0, AF.c)(WU);
          (function(UU) {
            null !== Vg && Vg.afterFrame(performance.now(), UU)
          })(KU), null === (NU = vd) || void 0 === NU || NU.frame(UU, WN, WU), null === (dU = sd) || void 0 === dU || dU.frame(UU, WN), uU && (kd = KU);
          KU && ((0, aF.b)(WN), Zd.frame(WN), Xd.end());
          if (null !== qd) try {
            qd.frameRan(UU, WN, performance.now(), WU)
          } catch (bU) {
            Po(bU)
          }
          "drawn" === WU && Ro() && function() {
            for (const UU of [...hg]) UU()
          }();
          UU.forEachNetOut(To);
          const LU = rn;
          null !== iN && (null === LU || void 0 === LU ? void 0 : LU.conn) === iN && Ho(LU, uu.k);
          Xo(UU), rd.watching && function(UU) {
            const uU = rd.frame(Qd, UU.headerWord(JF.K.LoadSteps));
            if (null === uU) return;
            setTimeout((() => {
              zN === uU && Qd !== uU && (0, xU.s)()
            }), 0)
          }(UU);
          (function(UU) {
            const uU = 0 !== (UU.headerWord(JF.K.LoadSteps) & JF.V.JoinPreload);
            uU !== jN && (jN = uU, (0, xt.setCrashAdPreload)(uU), (0, vt.T)())
          })(UU), uU && (! function(UU) {
            var uU, tU, aU, gU;
            if (null === zN || !fo()) return;
            const pU = UU.headerWord(JF.K.LoadSteps);
            null === Sd || Qd === zN && !Sd.frame(WN, 0 !== (pU & JF.Z.TerrainDrawn)) || (Sd = null);
            if (0 === (pU & JF.V.PlayerBound)) return;
            const nU = UU.lastHeader,
              NU = !gd || 0 === (null === nU || void 0 === nU ? void 0 : nU.renderPending);
            !Ed && NU && (Ed = !0, performance.mark(Vp));
            if (Qd === zN) return;
            const dU = null !== (uU = null === nU || void 0 === nU ? void 0 : nU.firstView) && void 0 !== uU ? uU : zF.Z.NotYet;
            if (gd && dU === zF.Z.NotYet) return;
            if (hd && (!0 !== (null === (tU = (0, lU.l)()) || void 0 === tU ? void 0 : tU.isSessionLive) || !NU)) return;
            var AU;
            Qd = zN, Xd.shown(), gd && null !== kN && function(UU, uU) {
              let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KF.g;
              const tU = Array.from(uU).filter(Xa).slice(0, Ma);
              if ("" === UU || 0 === tU.length) return;
              const aU = fa(FU).filter((uU => uU.game !== UU));
              FU.setItem(ka, [{
                game: UU,
                codes: tU
              }, ...aU].slice(0, Ba))
            }(kN.game, null !== (AU = UU.firstViewTerrainCodes()) && void 0 !== AU ? AU : []);
            const oU = zN;
            if (setTimeout((() => {
                zN === oU && (0, xU.r)()
              }), 0), null === (aU = pN) || void 0 === aU || aU.playable(), function() {
                clearTimeout(jn), jn = setTimeout((() => {
                  Go() && oW((UU => {
                    let {
                      prefetchWorldgenWorker: uU
                    } = UU;
                    uU()
                  }))
                }), dn)
              }(), function() {
                clearTimeout(Qn), Qn = setTimeout((() => {
                  Go() && (0, Du.b)() && (0, Bu.e)()
                }), An)
              }(), hd) return;
            hd = !0, Zd.shown(), performance.mark(Ig.d), null === (gU = sd) || void 0 === gU || gU.view(), (0, ft.q)("render") && Promise.all([FU.e(99), FU.e(63)]).then((() => FU(6261))).then((UU => {
              let {
                renderDebugPlayable: uU
              } = UU;
              uU()
            }), (UU => {
              console.warn("The render debug topic didn't load", UU)
            }));
            const WU = Math.round(performance.now()),
              KU = UU.readViewQueuedPrograms();
            null !== KU && (0, xU.x)("wasm_view_links", WU, (0, eU.Lb)(KU));
            const LU = null === Jd || null === cd ? 0 : Math.max(0, cd - Jd),
              bU = null === Jd ? 0 : Math.max(0, WU - Jd),
              qU = gd ? UU.readFirstViewWait(LU, bU) : null;
            null !== qU && (0, xU.w)(qU);
            if (gd && dU !== zF.Z.Drawn) {
              const uU = dU === zF.Z.HeldBackstop ? "held_draws" : "long",
                {
                  cause: FU
                } = Bo(UU);
              if (console.warn(`${Op} playable at ${WU} ms on the first view's ${uU} backstop, ${FU}: it wasn't drawn whole in time`), (0, xU.x)("wasm_view_backstop", WU, `${uU}:${FU}`), "long" === uU) {
                var CU, vU;
                const uU = null !== (CU = null === (vU = kN) || void 0 === vU ? void 0 : vU.game) && void 0 !== CU ? CU : "";
                Sd = new zt.c((() => {
                  const {
                    cause: FU,
                    census: tU
                  } = Bo(UU);
                  (0, xt.reportFirstViewNoTerrain)(uU, FU, tU, En), (0, Xu.y)("noTerrain")
                }))
              }
            } else console.info(`${Op} playable at ${WU} ms${gd?"":" (no renderer)"}`);
            setTimeout(Wd, 0), (0, Hu.g)().catch((UU => {
              console.error(`${Op} item sprites didn't load, so item particles show the missing texture`, UU)
            })), Ng.b.warm()
          }(UU), KU && null !== zN && 0 !== (UU.headerWord(JF.K.LoadSteps) & JF.Z.MeshLanded) && (Id = zN), (0, dg.h)(null !== zN && Id === zN && Qd !== zN), (0, dg.i)(null !== zN));
          (0, TF.K)(UU, {
            worldgen: kn,
            mesh: Rn
          }),
          function(UU) {
            UU.forEachEvent(Sa);
            for (const uU of Ja) try {
              (0, Pa.b)(uU)
            } catch (bU) {
              if ((0, SF.h)(bU)) {
                UU.crashOn(TF.l, bU);
                break
              }
              console.error(`${Ea} an input action listener threw`, bU)
            }
            Ja.length = 0
          }(UU), aU && (0, dF.c)();
          return !UU.isStopped
        }(UU, uU, "all" === tU || gU, aU)
      } finally {
        CN = gU, gU || (xN = performance.now(), eA())
      }
    }

    function Zo(UU) {
      console.error(`${Op} a frame-start listener threw`, UU)
    }

    function jo() {
      var UU, uU, FU, tU;
      null === (UU = Vn) || void 0 === UU || UU.drain(Wn, Kn), null === (uU = tN) || void 0 === uU || uU.drain(Wn), null === (FU = aN) || void 0 === FU || FU.drain(performance.now()), od(Wn), null === (tU = uN) || void 0 === tU || tU.drain()
    }

    function Qo(UU) {
      console.error(`${Op} a before-frame listener threw`, UU)
    }

    function ro(UU) {
      var uU, FU;
      const tU = vn;
      if (null === tU) return;
      if (tU.isStopped || md || (0, yg.b)()) return void Zd.shown();
      const aU = Zd.end(UU, performance.now());
      if (null === aU) return;
      const {
        cause: gU,
        census: pU,
        loadSteps: nU
      } = Bo(tU), NU = {
        cause: gU,
        bound: 0 !== (nU & JF.V.PlayerBound),
        preload: 0 !== (nU & JF.V.JoinPreload),
        startupLoaded: fo(),
        renderPending: null !== (uU = null === (FU = tU.lastHeader) || void 0 === FU ? void 0 : FU.renderPending) && void 0 !== uU ? uU : 0,
        wait: tU.readFirstViewWait(0, 0),
        canvasEmpty: null !== bd && (0, Jt.d)(bd.element, bd.canvas)
      };
      NU.bound && null === NU.wait && console.warn(`${Op} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, xt.reportFirstViewUnshown)(jd, aU, NU, pU, En), "hidden" !== UU && "pagehide" !== UU || (0, xt.flushCrashReports)(ou.c)
    }

    function Io() {
      document.hidden ? (Md = !0, ro("hidden")) : Zd.pageShown(performance.now())
    }

    function ko() {
      ro(document.hidden ? "hidden" : "pagehide")
    }

    function Bo(UU) {
      const uU = (0, lU.l)(),
        FU = (0, lU.t)(),
        tU = null === uU || null === FU ? null : FU.readDrawCensus(uU.api),
        aU = UU.headerWord(JF.K.LoadSteps);
      return {
        cause: (0, zt.j)(aU, tU),
        census: tU,
        loadSteps: aU
      }
    }
    const Mo = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function Xo(UU) {
      var uU;
      if (hd) return;
      if (null === cd && fo() && (cd = performance.now()), null === zN || 0 === (UU.headerWord(JF.K.LoadSteps) & JF.V.PlayerBound) ? Jd = null : Jd ??= performance.now(), null === SN && null === zN) return;
      null === cd || zd || (zd = !0, (0, xU.x)("wasm_startup_loaded", cd));
      let FU = 0;
      null !== zN ? FU = -1 : !0 === (null === (uU = wN) || void 0 === uU ? void 0 : uU.activated) && (FU = ~JF.Z.TerrainDrawn);
      const tU = UU.headerWord(JF.K.LoadSteps) & FU & ~yd;
      if (0 === tU) return;
      yd |= tU;
      const aU = performance.now();
      var gU, pU, nU;
      0 !== (tU & JF.Z.PlayerChunk) && (Zd.playerChunk(aU, document.hidden), jd = null !== (gU = null !== (pU = null === (nU = kN) || void 0 === nU ? void 0 : nU.game) && void 0 !== pU ? pU : ZN) && void 0 !== gU ? gU : "", (0, xt.warmCrashCounts)());
      for (const [NU, dU] of Object.entries(Mo)) 0 !== (tU & JF.Z[NU]) && (0, xU.x)(dU, aU)
    }

    function Ro() {
      return gd && fo()
    }

    function fo() {
      return gN && Oo()
    }

    function Oo() {
      return null === Vn || Vn.startupDone
    }

    function To(UU, uU) {
      const FU = rn;
      (null === FU || void 0 === FU ? void 0 : FU.conn) === UU ? Ho(FU, uU) : hN++
    }

    function Ho(UU, uU) {
      const {
        ws: FU
      } = UU;
      return FU.readyState === WebSocket.OPEN ? (FU.send(uU), !0) : FU.readyState === WebSocket.CONNECTING && UU.pendingBytes + uU.byteLength <= gn ? (UU.pending.push(uU.slice()), UU.pendingBytes += uU.byteLength, !0) : (hN++, !1)
    }

    function mo() {
      return null !== zN && Ro()
    }

    function wo() {
      var UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU;
      md = !0, Bd.stop(), Xd.end(), (0, Tg.endLookDebugTake)(), Vg = null, HA(), (0, fU.G)().unlockPointer(), (0, fU.E)(null), null === (UU = Yn) || void 0 === UU || UU(), Yn = null, null === (uU = (0, lU.t)()) || void 0 === uU || uU.followCursorAim(null), (0, dF.y)(), (0, lU.h)(), hn.stop(), null === (FU = Gd) || void 0 === FU || FU(), Gd = null, null === (tU = Pd) || void 0 === tU || tU(), Pd = null, null === (aU = qd) || void 0 === aU || aU.stop(), qd = null, null === (gU = Cd) || void 0 === gU || gU.stop(), Cd = null, (0, Zt.r)(null), null === (pU = In) || void 0 === pU || pU(), In = null, null === (nU = kn) || void 0 === nU || nU.stop(), kn = null, null === (NU = Rn) || void 0 === NU || NU.stop(), Rn = null, null !== (dU = Gn) && void 0 !== dU && null !== (AU = dU.textures) && void 0 !== AU && AU.assets && (0, Lg.l)(null), null === (oU = Gn) || void 0 === oU || oU.stop(), Gn = null, Pn = null;
      const qU = fn;
      fn = null, qU && (qU.stop(), nW(qU)), null === (WU = tN) || void 0 === WU || WU.dispose(), tN = null, null === (KU = aN) || void 0 === KU || KU.dispose(), aN = null, Vn = null, null === (xU = UN) || void 0 === xU || xU(), UN = null, null === (LU = mn) || void 0 === LU || LU(), mn = null, null !== bN && (clearTimeout(bN), bN = null), null === (eU = wn) || void 0 === eU || eU.stop(), wn = null, oA(), qg.e.release(), MA();
      const CU = uN;
      uN = null;
      try {
        null === CU || void 0 === CU || CU.dispose()
      } catch (vU) {
        console.warn(`${Op} the sky's images didn't release`, vU)
      }(0, Ag.e)(null), null === (bU = qn) || void 0 === bU || bU.pagePreviews().endSession(null === (0, ju.q)())
    }

    function Yo(UU, uU) {
      var FU, tU;
      const aU = null !== (FU = null === (tU = fn) || void 0 === tU ? void 0 : tU.details()) && void 0 !== FU ? FU : {},
        gU = UU.site === Hp || UU.site === mp || UU.site === xt.RENDER_RELOAD_SITE || UU.site === wp ? UU.error instanceof WebAssembly.RuntimeError || UU.error instanceof MF.b : !(0, lF.s)(UU.error) && (0, TF.G)(UU);
      gU && UU.error instanceof Error && (0, ju.U)(UU.error);
      const pU = gU || UU.site === TF.s ? (0, xt.readTrap)(UU.error) : null,
        nU = null !== pU && (0, jF.e)(pU.kind, pU.refusedBytes) ? pU.refusedBytes : 0,
        NU = (0, At.k)(),
        dU = null === On ? (0, gg.t)(function() {
          try {
            return (0, ju.v)().buffer.byteLength
          } catch {
            return 0
          }
        }(), nU, NU) : On.ceilingMayRefuse(nU, NU),
        AU = nU > 0 && !dU && No() && !(0, yg.b)() ? (0, At.o)() : void 0;
      var oU;
      if (wo(), (0, yg.b)()) return fd.releaseNow(), console.warn(`${Op} the session stopped at ${UU.site} as the page reloads`, UU.error), void((0, lF.s)(UU.error) || (null === (oU = UU.header) || void 0 === oU ? void 0 : oU.lastError) === zF.J.CoreBusy || (0, xt.reportStoppedCore)(UU, uU, pU, {
        memoryDetails: aU,
        memoryStep: AU
      }));
      (0, xt.showCrash)(UU, uU, pU, {
        memoryDetails: aU,
        memoryStep: AU
      })
    }

    function Vo(UU) {
      var uU, FU;
      let {
        text: tU,
        reload: aU,
        stillBlocked: gU
      } = UU;
      if (Hd) return;
      Hd = !0, (0, vt.fb)(), null === (uU = VN) || void 0 === uU || uU.abort(), VN = null, qg.e.release();
      const pU = ld ? null !== (FU = tU.cancel) && void 0 !== FU ? FU : "general:back" : null;
      !async function(UU, uU, FU) {
        let tU = UU;
        for (; await yu(tU) && uU;) {
          if (null === FU || xF(!1) || xF(!0)) return void(0, ou.h)();
          tU = FU
        }
        ld && (0, ou.g)("/")
      }({
        ...tU,
        cancel: pU
      }, aU, null === gU ? null : {
        ...gU,
        cancel: pU
      })
    }

    function Do(UU, uU) {
      const FU = performance.now();
      return !(FU - GN[UU] < pn) && (GN[UU] = FU, console.warn(`${Op} ${uU}`), !0)
    }

    function UW(UU) {
      const {
        input: uU,
        net: FU,
        worker: tU
      } = UU.rings, aU = UU.optionsDropped, gU = uU.dropped + aU + FU.dropped + tU.dropped + hN;
      gU !== PN && Do("dropped", `${gU} records dropped so far (input ${uU.dropped}, options ${aU}, net ${FU.dropped}, worker ${tU.dropped}, net-out ${hN})`) && (PN = gU)
    }

    function uW() {
      var UU, uU;
      const FU = (0, Ct.g)();
      if (null === FU) return null;
      const tU = (0, yt.o)(FU);
      return {
        ...tU,
        horizontal: Math.min(tU.horizontal, null !== (UU = null === (uU = fn) || void 0 === uU ? void 0 : uU.shedDistanceInUse()) && void 0 !== UU ? UU : 1 / 0)
      }
    }
    const FW = new WeakSet;

    function tW(UU) {
      var uU, FU;
      return {
        samples: gd ? ed : null,
        sunShadows: UU,
        renderDistance: null !== (uU = null === (FU = uW()) || void 0 === FU ? void 0 : FU.horizontal) && void 0 !== uU ? uU : null
      }
    }

    function aW(UU) {
      ZN = UU, (0, vt.T)()
    }

    function gW() {
      var UU, uU, FU;
      const tU = uW();
      return {
        ...null === (UU = fn) || void 0 === UU ? void 0 : UU.pageKillSnapshot(),
        renderDistance: null !== (uU = null === tU || void 0 === tU ? void 0 : tU.horizontal) && void 0 !== uU ? uU : null,
        renderDistanceVertical: null !== (FU = null === tU || void 0 === tU ? void 0 : tU.vertical) && void 0 !== FU ? FU : null,
        chunkCap: Tn,
        budgetBasis: Hn,
        renderBackend: (0, yg.z)(),
        adPreload: jN,
        ...(0, it.e)(ZN)
      }
    }

    function pW() {
      var UU, uU, FU, tU;
      if (null === fn) return {};
      const aU = null !== (UU = null === (uU = bd) || void 0 === uU ? void 0 : uU.canvas) && void 0 !== UU ? UU : null;
      return {
        ...fn.pageKillSnapshot(),
        renderBackend: (0, yg.z)(),
        canvasW: null !== (FU = null === aU || void 0 === aU ? void 0 : aU.width) && void 0 !== FU ? FU : null,
        canvasH: null !== (tU = null === aU || void 0 === aU ? void 0 : aU.height) && void 0 !== tU ? tU : null,
        canvasMP: null === aU ? null : Math.round(aU.width * aU.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === aU ? null : ed
      }
    }

    function nW(UU) {
      var uU;
      console.info(`${Op} wasm memory at the session's end`, UU.details());
      const {
        wasmMainMiB: FU,
        wasmWorkersMiB: tU,
        peakStoredChunks: aU
      } = UU.pageKillSnapshot(), gU = navigator.deviceMemory;
      (0, HF.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: FU,
        wasmWorkersMiB: tU,
        peakStoredChunks: aU
      }, {
        client: "wasm",
        renderBackend: null !== (uU = (0, yg.z)()) && void 0 !== uU ? uU : "none",
        os: (0, st.getOperatingSystem)(),
        deviceMemory: String(null !== gU && void 0 !== gU ? gU : "unreported")
      })
    }

    function NW(UU, uU) {
      if (!UU.isStopped) try {
        uU()
      } catch (FU) {
        UU.crash(TF.t, FU)
      }
    }

    function dW() {
      return Bn ??= FU.e(91).then((() => FU(57704))).catch((UU => {
        throw Bn = null, UU
      })), Bn
    }
    async function AW() {
      const {
        createWorldgenWorker: UU,
        worldgenWorkerReady: uU
      } = await dW();
      return await uU(), UU
    }

    function oW(UU) {
      var uU;
      null === (uU = Bn) || void 0 === uU || uU.then(UU, (() => {}))
    }

    function WW() {
      return performance.now() - Math.max(xN, LN) >= nn
    }

    function KW(UU) {
      const uU = document.hidden || eN ? "all" : "budget";
      eN = !0;
      const FU = So(UU, !1, uU);
      var tU;
      FU && (UW(UU), null === (tU = fn) || void 0 === tU || tU.afterFrame());
      return FU
    }

    function xW(UU) {
      UU.isStopped || 0 === UU.rings.net.cursor || WW() && !KW(UU) || UU.rings.net.cursor > 0 && performance.now() - LN >= nn / 2 && function(UU) {
        bN ??= setTimeout((() => {
          bN = null, xW(UU)
        }), nn)
      }(UU)
    }

    function LW(UU, uU) {
      return async function(UU, uU, FU) {
        let {
          stop: tU,
          stillWanted: aU,
          beforeReload: gU
        } = FU;
        const pU = await (0, Ia.i)(UU, {
          stillWanted: aU,
          beforeReload: async () => {
            tU(), await Promise.all([(0, xt.flushCrashReports)(ou.c), null === gU || void 0 === gU ? void 0 : gU()])
          },
          reload: ou.h
        });
        return pU || uU(), pU
      }(UU, uU, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: wo
      })
    }
    let eW = !1;

    function bW() {
      return eW = !0, async function(UU, uU, tU) {
        const {
          gamePackSource: aU
        } = await FU.e(135).then((() => FU(44686)));
        await Co.packStep(UU, ((FU, gU) => FU.packForGame(UU, aU(uU), gU, tU)), tU)
      }(...arguments)
    }

    function qW(UU) {
      ! function(UU, uU) {
        UU((UU => {
          null === UU || void 0 === UU || UU.subscribe((UU => {
            let {
              pack: FU,
              gameSource: tU
            } = UU;
            uU(null === tU || null === FU ? null : {
              pack: FU,
              source: "" === tU ? null : tU
            })
          }))
        }))
      }(eo, UU)
    }
    let CW = !1,
      vW = null,
      iW = !1,
      sW = !1;

    function GW() {
      var UU;
      CW || (CW = !0, hu = (UU, uU) => (0, eu.x)(bu.h.get().getCurrentLanguageCode(), UU, uU), FA("play", du), (0, WU.k)(new rW), nU.gameBridge.attach(DU), zW().catch((() => {})), (0, lU.v)((UU => {
        vu(UU.setTextHost)
      })), UU = EW, DN.add(UU), function(UU) {
        for (const uU of nN) UU(uU);
        NN.add(UU)
      }((UU => {
        hW(PW[UU])
      })))
    }
    const PW = {
      booted: gU.i.INITIALISE_NOA,
      texturesIn: gU.i.REGISTRATION,
      modelsIn: gU.i.SETUP_LIFEFORMS
    };

    function hW(UU) {
      NU.h.ao("matchmakeAndPlayStepCompleted", {
        step: UU,
        totalSubSteps: 1
      })
    }

    function EW(UU) {
      if (!iW) return;
      const {
        gameNameWithVariation: uU,
        lobbyName: FU
      } = (0, WU.c)();
      if (UU.code === tU.d.serverUpdating.code) return (new rW).leaveLive(), void cW(uU, FU);
      kU.e.leftGame(uU, UU.code), NU.h.ao("unwantedLeftGame", {
        reason: yW(UU),
        requiresRefresh: UU.requiresRefresh,
        canReconnect: null !== UU.reconnect,
        automaticallyReconnect: UU.reconnecting,
        canPlayAgain: UU.canPlayAgain,
        gameNameWithVariation: uU,
        lobbyName: FU
      }), (new rW).leaveLive()
    }

    function yW(UU) {
      return null !== UU.reasonKey ? {
        translationKey: UU.reasonKey
      } : "gameOrPluginKick" === UU.name ? (0, cu.e)(UU.reason) : `You have disconnected from the server.\n${UU.reason}`
    }

    function cW(UU, uU) {
      var tU;
      tU = (0, dU.K)(UU, uU), Promise.resolve().then((() => FU(1862))).then((UU => {
        let {
          navigatePreserveSearch: uU
        } = UU;
        uU(tU)
      })).catch((UU => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", UU), (0, ou.g)(tU)
      }))
    }

    function zW() {
      return vW ??= Promise.all([FU.e(92), FU.e(96), FU.e(93), FU.e(97), FU.e(94), FU.e(95), FU.e(116), FU.e(113), FU.e(334), FU.e(335), FU.e(226), FU.e(307), FU.e(255), FU.e(60)]).then((() => FU(44653))).then((UU => {
        try {
          UU.attachPlayGameSources()
        } catch (uU) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", uU),
            function(UU) {
              Jn.then((uU => {
                null === uU || uU.isStopped || md ? console.warn(`${Op} the play sources threw as they attached, after the client stopped`, UU) : Yo({
                  site: wp,
                  error: UU,
                  header: null
                }, En)
              }))
            }(uU), uU
        }
      }), (UU => {
        throw vW = null, new lU.d(UU)
      })), vW
    }
    async function JW(UU, uU) {
      GW(), eW = !0, iW = !0;
      let FU = {
          place: UU.place,
          matchedAt: UU.matchedAt
        },
        pU = UU.place.gameNameWithVariation;
      const nU = (0, oU.e)();
      let NU = null;
      const dU = await pA({
        matchmake: async () => {
          let uU = FU;
          if (FU = null, null === uU) {
            const FU = await UU.rematch();
            if (FU.isError()) throw NU = FU.asError().forward(), new Error(FU.asError().message);
            uU = {
              place: FU.getValue(),
              matchedAt: performance.now()
            }
          }
          pU = uU.place.gameNameWithVariation, await (0, LU.e)();
          return {
            target: await (0, tu.f)(UU.userContext, uU.place, bo(), nU),
            matchedAt: uU.matchedAt,
            freshMs: tu.b
          }
        },
        pageReady: zW,
        onFailure: (UU, uU) => {
          null === NU && function(UU, uU) {
            (0, xt.reportPageJoinFailure)(UU, En, uU)
          }(UU, {
            sinceJoinStartMs: uU,
            game: pU
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => UU.userContext.invalidateTrafficCode(),
        signal: uU
      });
      switch (dU.kind) {
        case "joined":
          if (nU) {
            setTimeout((() => {
              jU.ready()
            }), 0);
            const {
              game: UU
            } = dU;
            (0, oU.n)((() => {
              UU.endJoinAd() && ((0, xU.t)(), jU.adEnded())
            }))
          }
          return sW || (sW = !0, (0, rU.d)()), iW ? (hW(gU.i.CONNECT_TO_GAME_SERVER), hW(gU.i.SHADER_PACK), function() {
            var UU, uU;
            return null !== (UU = null === (uU = pN) || void 0 === uU ? void 0 : uU.runsInJoinedGame()) && void 0 !== UU && UU
          }() && (0, QU.reportShaderPackSession)(UU.userContext, pU).catch((UU => {
            console.error("Failed to report the shader pack session", UU)
          })), function() {
            const UU = function() {
              var UU, uU;
              return null !== (UU = null === (uU = pN) || void 0 === uU ? void 0 : uU.couldntRunInJoinedGame()) && void 0 !== UU ? UU : null
            }();
            null !== UU && (0, QU.reportShaderPackCouldntRun)(UU)
          }(), aU.e.value(void 0)) : QW("The server ended the game as it joined");
        case "failed":
          if (!dU.reloading) {
            if (null !== NU) return NU;
            if ((dU.error instanceof uu.n || dU.error instanceof uu.e) && dU.error.code === tU.d.serverUpdating.code) {
              if (uU.aborted) return QW("Left the game while it loaded");
              const {
                gameNameWithVariation: UU,
                lobbyName: FU
              } = (0, WU.c)();
              return cW(UU, FU), QW("The server is updating")
            }
            return dU.error instanceof Au.d ? aU.e.errorWithCode(dU.error.messageKey, gU.i.SHADER_PACK, {
              severity: "medium"
            }) : aU.e.errorWithCode(function(UU) {
              if (UU instanceof uu.y || UU instanceof XU.h) return UU.message;
              if (SW(UU)) return (0, Uu.k)(UU.code, UU.serverText);
              return Uu.e
            }(dU.error), gU.i.CONNECT_TO_GAME_SERVER, {
              error: ZW(dU.error) ? dU.error : void 0,
              severity: jW(dU.error),
              gameServerUnreachable: (0, Fu.c)(dU.error),
              joinFailure: (0, Fu.k)(dU.error),
              rematch: (0, BU.b)(dU.error),
              gameRefused: (0, MU.c)(dU.error)
            })
          }
          return QW("Reloading into the new build");
        case "stopped":
          return QW("The game client stopped, and shows why");
        case "oU":
          return QW("Left the game while it loaded")
      }
    }

    function SW(UU) {
      return UU instanceof uu.n || UU instanceof uu.e && "attach" !== UU.stage
    }

    function ZW(UU) {
      return !(UU instanceof uu.y) && !SW(UU) && void 0 === (0, Fu.c)(UU)
    }

    function jW(UU) {
      return SW(UU) ? UU instanceof uu.e && (0, Uu.g)(UU.code).requiresRefresh ? "medium" : "low" : ZW(UU) || UU instanceof uu.y ? "medium" : "low"
    }

    function QW(UU) {
      return aU.e.errorWithCode(UU, gU.i.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        oU: !0
      })
    }
    class rW {
      leave(UU) {
        if ((0, RU.d)()) {
          var uU, FU;
          if ((0, pU.b)()) return;
          (0, KU.e)(!0 === (null === (uU = (0, RU.k)()) || void 0 === uU || null === (FU = uU.currentViewer) || void 0 === FU ? void 0 : FU.unsavedChanges), UU)
        } else this.leaveLive()
      }
      leaveLive() {
        var UU;
        eW && (null === (UU = bo()) || void 0 === UU || UU.endGamePack());
        if (!iW) return;
        iW = !1, (0, IU.g)();
        try {
          var uU;
          null === (uU = (0, lU.t)()) || void 0 === uU || uU.clearWasmCameraScreen()
        } catch (tU) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", tU)
        }
        const {
          gameNameWithVariation: FU
        } = (0, WU.c)();
        try {
          iA()
        } finally {
          (0, WU.n)({
            websocketUrl: null
          }), NU.h.ao("leaveGame", {
            gameNameWithVariation: FU
          }), (0, AU.P)()
        }
      }
      isReplay() {
        return (0, RU.d)()
      }
    }
  },
  44593: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      d: () => tU,
      e: () => nU,
      h: () => pU
    });
    const tU = 12e4,
      aU = 3e4,
      gU = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: UU => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", UU), () => {
          document.removeEventListener("visibilitychange", UU)
        })
      };

    function pU(UU) {
      return `it sent no start within ${Math.round(UU)} ms`
    }
    class nU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gU;
        this.timeoutMs = UU, this.onTimeout = uU, this.now = FU, this.visibility = tU, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = tU.listen((() => {
          this.onVisibility()
        })), tU.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const UU = this.step;
        return null === UU ? 0 : Math.min(this.now() - UU.at, UU.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const UU = this.timeoutMs - this.counted;
        if (UU <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const uU = Math.min(UU, 5e3);
        this.step = {
          at: this.now(),
          ms: uU
        }, this.arm(uU, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(UU, uU) {
        this.timer = setTimeout((() => {
          this.timer = null, uU()
        }), UU)
      }
    }
  },
  43224: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU
    });
    var tU = FU(384),
      aU = FU(1299);
    const gU = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      pU = new Set(["creativeFlat", "skyGrid"]);

    function nU(UU) {
      const uU = (0, tU.Yb)(UU);
      return "greenville" === uU ? !(0, tU.Ub)(UU) : "classic" !== uU ? gU.has(uU) : !(0, aU.g)(UU) && !pU.has((0, tU.Ub)(UU))
    }
  },
  41048: (UU, uU, FU) => {
    function tU(UU) {
      return "string" !== typeof UU || 2 !== UU.length && ":" !== UU[2] ? null : UU[0] + UU[1]
    }
    FU.d(uU, {
      A: () => NU,
      B: () => CU,
      C: () => bU,
      c: () => qU,
      g: () => yU,
      h: () => hU,
      i: () => zU,
      l: () => nU,
      m: () => pU,
      q: () => gU,
      u: () => cU,
      y: () => EU
    });
    const aU = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function gU(UU) {
      if (function(UU) {
          for (let uU = 0; uU < aU.length; uU++)
            if (UU === aU[uU]) return !0;
          return !1
        }(UU)) return !1;
      const uU = tU(UU);
      return "op" === uU || "ep" === uU || "wi" === uU || "pp" === uU || "fp:call" === UU || "fp:t" === UU
    }

    function pU(UU) {
      return "fp" === tU(UU) && !gU(UU)
    }

    function nU(UU) {
      if ("string" !== typeof UU) return !1;
      return "o" === UU[0] && "p" === UU[1] && (2 === UU.length || ":" === UU[2]) || "fp:call" === UU || "2" === UU || "t" === UU || "a" === UU
    }

    function NU(UU, uU) {
      return `~${function(UU){return UU.length<2?UU:":"===UU[1]?UU[0]:UU[0]+UU[1]}(uU)}~${UU}`
    }
    const dU = 200;

    function AU(UU) {
      let uU = UU.length - 1;
      for (let FU = 0; FU < 2; FU++) {
        const FU = uU;
        for (; uU >= 0 && UU[uU] >= "0" && UU[uU] <= "9";) uU--;
        if (uU < 0 || uU === FU || ":" !== UU[uU]) return -1;
        uU--
      }
      return uU + 1
    }

    function oU(UU) {
      return "unknown" === UU || AU(UU) >= 0
    }

    function WU(UU, uU) {
      return UU[uU] >= "\ud800" && UU[uU] <= "\udbff" && uU + 1 < UU.length && UU[uU + 1] >= "\udc00" && UU[uU + 1] <= "\udfff" ? 2 : 1
    }

    function KU(UU, uU, FU) {
      return 2 === FU ? 4 : UU[uU] <= "\x7f" ? 1 : UU[uU] <= "\u07ff" ? 2 : 3
    }

    function xU(UU, uU, FU) {
      let tU = 0;
      for (; tU < uU;) {
        const uU = WU(UU, tU),
          aU = KU(UU, tU, uU);
        if (aU > FU) break;
        FU -= aU, tU += uU
      }
      return tU
    }

    function LU(UU, uU) {
      let FU = uU + 8;
      if (uU < UU.length && "-" === UU[uU]) FU = uU + 1;
      else
        for (let tU = uU; tU < FU; tU++)
          if (tU >= UU.length || !(UU[tU] >= "0" && UU[tU] <= "9" || UU[tU] >= "a" && UU[tU] <= "f")) return -1;
      return FU < UU.length && " " === UU[FU] ? FU + 1 : -1
    }

    function eU(UU, uU) {
      const FU = LU(UU, uU),
        tU = FU < 0 ? -1 : LU(UU, FU);
      return tU < 0 ? null : {
        script: FU,
        where: tU
      }
    }

    function bU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof UU) return "t";
      const FU = eU(UU, 0);
      if (null === FU || UU.length - FU.where > dU) return "t";
      let tU = "";
      for (let dU = FU.where; dU < UU.length; dU++) tU += UU[dU];
      if (!oU(tU)) return "t";
      let aU = 2;
      for (let dU = 0; dU < UU.length;) {
        const uU = WU(UU, dU);
        aU += KU(UU, dU, uU), dU += uU
      }
      if (aU <= uU) return `t ${UU}`;
      const gU = AU(UU),
        pU = uU - 2 - (UU.length - gU);
      if (pU < FU.where) return "t";
      const nU = xU(UU, gU, pU);
      let NU = "t ";
      for (let dU = 0; dU < nU; dU++) NU += UU[dU];
      for (let dU = gU; dU < UU.length; dU++) NU += UU[dU];
      return NU
    }
    const qU = 62;

    function CU(UU) {
      let uU = "so:";
      const FU = xU(UU, UU.length, qU - uU.length);
      for (let tU = 0; tU < FU; tU++) uU += UU[tU];
      return uU
    }
    const vU = "BABYLON ",
      iU = "DECODE ",
      sU = "BABYLON@ ",
      GU = "BABYLON~ ",
      PU = "BABYLON~@ ";

    function hU(UU) {
      return CU(vU + UU)
    }

    function EU(UU) {
      return CU(GU + UU)
    }

    function yU(UU, uU) {
      return CU(sU + UU + " " + uU)
    }

    function cU(UU, uU) {
      return CU(PU + UU + " " + uU)
    }

    function zU(UU) {
      return CU(iU + UU)
    }
  },
  44526: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    const tU = {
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
  42102: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(2863);
    const aU = ["none", "idle", "now"];

    function gU() {
      const UU = () => (0, tU.C)();
      return {
        memoryBytes: () => (0, tU.v)().buffer.byteLength,
        reserveUpFront: uU => UU().wo(uU),
        reserveAhead: uU => UU().Ho(uU),
        setCeiling: uU => {
          UU().Yo(uU)
        },
        lowWater: () => aU[UU().Oo()] ?? "none",
        stats: () => function(UU) {
          const uU = new Uint32Array((0, tU.v)().buffer, UU, 17),
            FU = UU => uU[UU] ?? 0,
            aU = UU => ({
              upFront: FU(UU),
              ahead: FU(UU + 1),
              onDemandInFrame: FU(UU + 2),
              onDemand: FU(UU + 3)
            });
          return {
            memoryBytes: FU(0),
            initialBytes: FU(1),
            liveBytes: FU(2),
            peakLiveBytes: FU(3),
            headroomBytes: FU(4),
            unusedBytes: FU(5),
            ceilingBytes: FU(6),
            reservesRefused: FU(7),
            grows: aU(8),
            grownBytes: aU(12),
            allocationsRefused: FU(16)
          }
        }(UU().Vo()),
        takeBallast: () => UU().Do(),
        takePressure: () => UU().UW()
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);