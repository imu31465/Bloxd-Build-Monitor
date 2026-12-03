export const id = 83;
export const ids = [83];
export const modules = {
  43050: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      g: () => QI
    });
    const WI = "The world isn't loaded, so no blocks can be seen.",
      QI = "The world isn't loaded, so nothing in it can be seen."
  },
  6260: (II, RI, sI) => {
    sI.d(RI, {
      c: () => lI
    });
    var WI = sI(30),
      QI = sI(35),
      TI = sI(1587),
      eI = sI(4371);
    const gI = 3e4,
      MI = 1e3;

    function OI() {
      return "visible" === document.visibilityState && "inGame" === WI.b.get("gameState") && (0, TI.y)()
    }

    function lI(II, RI) {
      (0, eI.z)() || function(II, RI, sI) {
        let WI = 0;
        const QI = setInterval((() => {
          RI() && (WI += MI, WI >= II && (clearInterval(QI), sI()))
        }), MI)
      }(gI, OI, (() => {
        RI().then((() => {
          II(`saved for the player after ${gI/1e3} s of play`), (0, eI.R)(), QI.m.QA("chat", {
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
  36416: (II, RI, sI) => {
    function WI(II, RI) {
      return 0 === II.length ? 0 : II[Math.min(II.length - 1, Math.floor(RI * II.length))]
    }

    function QI(II) {
      return II.toFixed(1)
    }
    sI.d(RI, {
      d: () => QI,
      g: () => WI
    })
  },
  41113: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI,
      d: () => lI,
      g: () => bI,
      k: () => kI,
      o: () => EI
    });
    var WI = sI(6260),
      QI = sI(36416),
      TI = sI(4371);
    const eI = 20,
      gI = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function MI(II) {
      return [...II].sort(((II, RI) => II - RI))
    }
    const OI = [];

    function lI(II, RI, sI) {
      return `${II},${RI},${sI}`
    }
    class AI {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(II, RI) {
        var sI;
        const WI = null !== (sI = this.pending.get(II)) && void 0 !== sI ? sI : [];
        WI.push({
          editAt: RI,
          meshJobId: 0
        }), this.pending.set(II, WI)
      }
      frame(II) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, II - this.lastFrameAt)), this.lastFrameAt = II, this.frames++, II - this.windowStart >= 1e3 && this.summarise(II)
      }
      sent(II, RI, sI, WI, QI, TI, eI) {
        this.jobs.set(RI, {
          sentAt: eI,
          receivedAt: 0,
          ahead: sI,
          inFlight: WI,
          capacity: QI,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, sI), this.maxCapacity = Math.max(this.maxCapacity, QI);
        for (const MI of null !== (gI = this.pending.get(II)) && void 0 !== gI ? gI : []) {
          var gI;
          TI.includes(MI.meshJobId) || (MI.meshJobId = RI)
        }
      }
      received(II, RI, sI) {
        const WI = this.jobs.get(II);
        void 0 !== WI && (this.roundTrips.push(sI - WI.sentAt), WI.receivedAt = sI, WI.jobMs = RI)
      }
      failed(II) {
        this.jobs.delete(II)
      }
      reassign(II, RI, sI) {
        this.jobs.delete(RI);
        for (const QI of null !== (WI = this.pending.get(II)) && void 0 !== WI ? WI : []) {
          var WI;
          QI.meshJobId === RI && (QI.meshJobId = sI)
        }
      }
      applied(II, RI, sI) {
        const WI = this.jobs.get(RI);
        this.jobs.delete(RI), void 0 !== WI && this.show(II, WI, sI, (II => II.meshJobId === RI))
      }
      emptied(II, RI) {
        const sI = {
          sentAt: RI,
          receivedAt: RI,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(II, sI, RI, (() => !0))
      }
      show(II, RI, sI, WI) {
        const QI = this.pending.get(II);
        if (!QI) return;
        const TI = QI.filter((QI => !WI(QI) || (this.record(II, QI.editAt, RI, sI), !1)));
        TI.length > 0 ? this.pending.set(II, TI) : this.pending.delete(II)
      }
      cA(II) {
        this.reported += II, this === zI && this.reported >= eI && null !== JI && (JI(), JI = null)
      }
      record(II, RI, sI, WI) {
        const QI = {
          totalMs: WI - RI,
          slotMs: sI.sentAt - RI,
          workerMs: sI.receivedAt - sI.sentAt,
          applyMs: WI - sI.receivedAt,
          ahead: sI.ahead,
          inFlight: sI.inFlight,
          capacity: sI.capacity,
          jobMs: sI.jobMs
        };
        if (this.edits[this.nextEdit] = QI, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(QI.totalMs), this.cA(1), QI.totalMs < 100 || ++this.outliers > 5) return;
        const eI = II => Math.round(II);
        (0, TI.o)("remesh", `slow edit (${II}) shown in ${eI(QI.totalMs)} ms: slot ${eI(QI.slotMs)}, worker ${eI(QI.workerMs)} (${QI.ahead} ahead, ${QI.inFlight}/${QI.capacity} in flight; job ${eI(QI.jobMs)}), apply ${eI(QI.applyMs)}`)
      }
      summarise(II) {
        const RI = (II - this.windowStart) / 1e3;
        for (const [sI, WI] of this.pending) {
          const RI = WI.filter((RI => II - RI.editAt <= 1e4));
          this.gaveUp += WI.length - RI.length, this.cA(WI.length - RI.length), RI.length > 0 ? this.pending.set(sI, RI) : this.pending.delete(sI)
        }
        for (const [sI, WI] of this.jobs) II - WI.sentAt > (WI.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(sI);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const II = MI(this.roundTrips),
            sI = MI(this.windowEdits),
            WI = Math.max(0, this.outliers - 5);
          (0, TI.o)("remesh", `${Math.round(this.frames/RI)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,QI.g)(II,.5))} max ${Math.round((0,QI.g)(II,1))} ms | ${sI.length} edits shown, p50 ${Math.round((0,QI.g)(sI,.5))} max ${Math.round((0,QI.g)(sI,1))} ms${WI>0?`, ${WI} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = II, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const II = gI.map((II => {
          const RI = MI(this.edits.map((RI => RI[II])));
          return `${II}: p50 ${Math.round((0,QI.g)(RI,.5))} p90 ${Math.round((0,QI.g)(RI,.9))} max ${Math.round((0,QI.g)(RI,1))}`
        }));
        return [`${this.edits.length} edits`, ...II].join("\n")
      }
      dump() {
        const II = this.edits.map((II => gI.map((RI => Math.round(10 * II[RI]) / 10)).join(",")));
        return [this.stats(), gI.join(","), ...II].join("\n")
      }
    }
    class cI {
      constructor(II, RI) {
        this.log = II, this.dc = RI
      }
      edit(II, RI, sI) {
        const [WI, QI, TI] = this.dc.FA.YTI(II, RI, sI), eI = this.dc.FA.Sq.Hq(WI, QI, TI);
        eI && eI.bq && this.log.edit(lI(WI, QI, TI), performance.now())
      }
      sent(II, RI, sI, WI, QI) {
        this.log.sent(lI(II.i, II.j, II.k), RI, sI, WI, QI, OI, performance.now())
      }
      received(II) {
        this.log.received(II.meshJobId, II.jobMs, performance.now())
      }
      failed(II) {
        this.log.failed(II)
      }
      applied(II, RI) {
        this.log.applied(lI(II.i, II.j, II.k), RI, performance.now())
      }
    }
    let zI = null,
      JI = null,
      qI = !1,
      XI = null;

    function wI() {
      return new Promise((II => {
        null !== zI && zI.reported >= eI ? II() : JI = II
      }))
    }

    function EI() {
      const II = new AI;
      return zI = II, (0, TI.l)("remesh", (() => II.dump())), (0, TI.d)("remeshStats", (() => {
        console.log(II.stats())
      })), qI || (qI = !0, (0, WI.c)((II => {
        (0, TI.o)("remesh", II)
      }), wI)), II
    }

    function kI(II) {
      const RI = EI();
      XI = new cI(RI, II), II.NK.meshProbe = XI, II.on("beforeRender", (() => {
        RI.frame(performance.now())
      }))
    }

    function bI(II, RI, sI) {
      var WI;
      null === (WI = XI) || void 0 === WI || WI.edit(II, RI, sI)
    }
  },
  36454: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = new Set(["chunkBorders"])
  },
  39915: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      f: () => WI
    });
    const WI = 3,
      QI = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  36669: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      h: () => QI,
      j: () => AI
    });
    var WI = sI(1976);

    function QI(II) {
      var RI;
      return {
        ...gI.store,
        yaw: gI.store.yaw + (null !== (RI = WI.d[II].previewYaw) && void 0 !== RI ? RI : 0)
      }
    }
    const TI = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      eI = {
        ...TI,
        radius: 33,
        target: [0, 3.9, 0]
      },
      gI = {
        player: TI,
        store: eI,
        showcase: {
          ...eI,
          target: [0, 1.9, 0]
        }
      };

    function MI(II, RI) {
      II instanceof Promise ? II.then(RI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : RI(II)
    }
    class OI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, MI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var RI;
        this.view = II, null === (RI = this.opened) || void 0 === RI || RI.show(II)
      }
      resize(II, RI) {
        var sI;
        this.size = {
          width: II,
          height: RI
        }, null === (sI = this.opened) || void 0 === sI || sI.resize(II, RI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class lI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), MI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, RI;
        return null !== (II = null === (RI = this.opened) || void 0 === RI ? void 0 : RI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, RI) {
        var sI;
        null === (sI = this.opened) || void 0 === sI || sI.setCosmetic(II, RI)
      }
      setNametag(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.setNametag(II)
      }
      playEmote(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.playEmote(II)
      }
      setOrbit(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      async untilDrawn(II) {
        var RI;
        await this.ready, await (null === (RI = this.opened) || void 0 === RI ? void 0 : RI.untilDrawn(II))
      }
      resize() {
        for (var II, RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        this.size = sI, null === (II = this.opened) || void 0 === II || II.resize(...sI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const AI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(II) {
        return new OI(this.current().openMob(II))
      }
      openPet(II) {
        return new OI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new OI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(II, RI) {
        return new lI(this.current().openCharacter(II, RI))
      }
    }
  },
  42451: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      reportShaderPackCouldntRun: () => AI,
      reportShaderPackFailedInGame: () => cI,
      reportShaderPackSession: () => zI
    });
    var WI = sI(197),
      QI = sI(226),
      TI = sI(1881),
      eI = sI(2254),
      gI = sI(1895),
      MI = sI(39601),
      OI = sI(795),
      lI = sI(4503);

    function AI(II) {
      (0, eI.reportClientError)("matchmake_failed", II, WI.k[WI.k.SHADER_PACK])
    }

    function cI() {
      AI("shaderPack:failedToCompile"), lI.shaderPackPage.loadActive().then((async II => {
        if (null !== II && void 0 !== II && II.presetCopy) {
          const {
            turnOffFailedPreset: RI
          } = await sI.e(157).then((() => sI(8421)));
          await RI(II.presetCopy)
        }
      })).catch((II => {
        console.error("Failed to turn off the shader pack preset", II)
      }))
    }
    async function zI(II, RI) {
      var sI;
      const WI = null === (sI = await lI.shaderPackPage.preload()) || void 0 === sI ? void 0 : sI.listing,
        eI = (0, MI.b)();
      WI && null !== eI && await gI.c.reportShaderPackSession(II, {
        packId: WI.packId,
        sourceHash: WI.sourceHash,
        game: (0, TI.d)(RI, QI.B, "other"),
        playSessionId: eI,
        visitSessionId: (0, OI.getVisitSessionId)()
      })
    }
  },
  36521: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(1611);

    function QI() {
      var II, RI;
      return null !== (II = null === (RI = screen.orientation) || void 0 === RI ? void 0 : RI.type) && void 0 !== II ? II : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const TI = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && QI() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = QI(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, WI.rq)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const II of this.resizers) II()
          }
        }), 1e3)
      }
      heldSizer(II) {
        let RI = !1;
        return () => {
          if (RI && this.isHeld()) return null;
          const sI = II();
          return RI ||= null !== sI, sI
        }
      }
      onRelease(II) {
        return this.resizers.add(II), () => {
          this.resizers.delete(II)
        }
      }
    }
  },
  10999: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => QI
    });
    let WI = Promise.resolve();

    function QI(II) {
      WI = II
    }

    function TI() {
      return WI
    }
  },
  39578: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      d: () => TI
    });
    const WI = 2;

    function QI(II) {
      var RI;
      return !0 !== (null === II || void 0 === II ? void 0 : II.saveData) && !/2g$/.test(null !== (RI = null === II || void 0 === II ? void 0 : II.effectiveType) && void 0 !== RI ? RI : "")
    }

    function TI() {
      return QI(navigator.connection)
    }

    function eI() {
      return II = navigator.connection, RI = navigator.hardwareConcurrency, void 0 !== II && QI(II) && "cellular" !== II.type && void 0 !== RI && RI > 0 && RI <= WI;
      var II, RI
    }
  },
  44430: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      f: () => OI,
      i: () => MI
    });
    var WI = sI(2212);
    const QI = 33177600,
      TI = 3e4;
    let eI = !1;

    function gI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: gI = 1,
        type: MI = "image/png",
        quality: OI
      } = WI;
      return II.pA() ? eI ? Promise.reject(new Error("A screenshot is already being taken")) : (eI = !0, new Promise(((WI, lI) => {
        let AI, cI = 2,
          zI = null;
        const JI = () => {
          var RI;
          eI = !1, null === (RI = zI) || void 0 === RI || RI(), clearTimeout(AI);
          try {
            II.restoreSize()
          } catch (sI) {
            console.error("A screenshot couldn't size the canvas back", sI)
          }
        };
        AI = setTimeout((() => {
          JI(), lI(new Error("No frame was drawn to capture"))
        }), TI);
        try {
          const WI = function(II, RI, sI) {
            const WI = Math.max(1, II),
              TI = Math.max(1, RI),
              eI = Math.min(1, sI / Math.max(WI, TI), Math.sqrt(QI / (WI * TI)));
            return {
              width: Math.max(1, Math.floor(WI * eI)),
              height: Math.max(1, Math.floor(TI * eI))
            }
          }(RI, sI, II.maxTextureSize);
          II.resize(WI.width, WI.height, gI * WI.width / Math.max(1, RI))
        } catch (qI) {
          return JI(), void lI(qI)
        }
        zI = II.onFrameDrawn((() => {
          if (cI--, cI > 0) return;
          const {
            canvas: RI
          } = II, sI = {
            width: RI.width,
            height: RI.height
          };
          try {
            "toBlob" in RI ? RI.toBlob((II => {
              II ? WI({
                blob: II,
                ...sI
              }) : lI(new Error("The canvas gave no image"))
            }), MI, OI) : RI.convertToBlob({
              type: MI,
              quality: OI
            }).then((II => {
              WI({
                blob: II,
                ...sI
              })
            }), lI)
          } catch (qI) {
            lI(qI)
          } finally {
            JI()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function MI(II) {
      return II.pA() ? new Promise(((RI, sI) => {
        let WI;
        const QI = II.onFrameDrawn((() => {
          QI(), clearTimeout(WI), createImageBitmap(II.canvas).then(RI, sI)
        }));
        WI = setTimeout((() => {
          QI(), sI(new Error("No frame was drawn to take"))
        }), TI)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function OI(II, RI, sI) {
      try {
        const QI = await gI(II, RI, sI);
        (0, WI.d)(QI.blob, `bloxd-screenshot-${QI.width}x${QI.height}-${Date.now()}.png`)
      } catch (QI) {
        console.error("Error taking screenshot:", QI)
      }
    }
  },
  40868: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  42394: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    var WI = sI(406),
      QI = sI(157),
      TI = sI(43);

    function eI() {
      TI.j.setItem(WI.Zb, TI.j.getItem(WI.Zb) + 1), (0, QI.is99NightsCrazyGamesBundle)() && TI.j.setItem(WI.Vb, TI.j.getItem(WI.Vb) + 1)
    }
  },
  36484: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      h: () => QI
    });
    let WI = null;

    function QI() {
      WI = performance.now()
    }

    function TI() {
      return WI
    }
  },
  44271: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI
    });
    var WI = sI(43050),
      QI = sI(39915);

    function TI(II) {
      return {
        current: () => II,
        watch: () => () => {}
      }
    }

    function eI() {}
    const gI = Object.freeze([0, 0, 0]),
      MI = {
        states: {
          health: TI({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: TI({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: TI({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: TI({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: TI({}),
          creativeVisibility: TI({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: TI(null),
          heldItemAim: TI({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: TI(!1),
          gliderBoostFuel: TI(0),
          flight: TI({
            canFly: !1,
            flying: !1
          }),
          crafting: TI({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: TI({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: TI({}),
          fullInventory: TI(!1),
          crosshairTarget: TI({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: TI(!0),
          freeCamera: TI({
            allowed: !1,
            movesFly: !1
          }),
          replay: TI(null),
          replayEdits: TI(null),
          replayRecorder: TI(QI.b),
          replayVideoExporting: TI(!1)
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
          selectHotbarSlot: eI,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: eI,
          setInventoryOpen: eI,
          changeIronChestPasskey: eI,
          dragReplayCamera: eI,
          applyTemporaryThirdPerson: eI,
          holdEmoteWheel: eI,
          recordFlyingMiddleText: eI,
          focusCrafting: eI,
          craftRecipe: () => ({
            AO: 0,
            Kl: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: eI,
          setShopOpen: eI,
          buyShopItem: eI,
          lobbyManage: eI,
          sendChatMessage: () => !1,
          ignorePlayer: eI,
          reportPlayer: eI,
          reportWorldCodeChat: eI,
          requestDiscordReportKey: eI,
          reportLobbyOrGame: eI,
          playEmote: eI,
          updateMyCosmetic: eI,
          writeOnBoard: eI,
          writeBook: eI,
          writeNameTag: eI,
          setCustomLobbyBlock: eI,
          openIronChest: eI,
          sendCodeCollab: eI,
          clickCodeBlock: eI,
          bindCustomButtonKeys: eI,
          pressCustomButton: eI,
          moveReplayFreecam: eI,
          holdReplayFreecamVertical: eI,
          respawn: eI,
          wakeUp: eI,
          requestLeaderboard: eI,
          completeTask: eI,
          setServerCookie: eI,
          achievementRequest: eI,
          answerUiRequest: eI,
          chooseRewardedAd: eI,
          setCameraZoom: eI,
          setFreeCameraMovesFly: eI,
          setBlockHighlight: eI,
          setCrosshairInteractPrompt: eI,
          setLookSensitivity: eI,
          replayAction: eI,
          setReplayPlaying: eI,
          seekReplay: eI,
          setReplayCameraMode: eI,
          syncReplayCameraMode: eI,
          setReplayCameraKeyframe: eI,
          moveReplayCameraKeyframe: eI,
          deleteReplayCameraKeyframes: eI,
          setReplayPlaybackMark: eI,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: eI,
          exportReplayVideo: eI,
          toggleRecording: eI,
          saveClip: eI,
          setRecorderPrefs: eI,
          setReplayViewerOpen: eI
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => WI.c,
          worldCodeAiGameState: () => WI.g
        },
        lookups: {
          localPos: () => gI,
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
  44273: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      h: () => TI,
      i: () => QI
    });
    let WI = null;

    function QI(II) {
      WI = II
    }

    function TI(II) {
      WI === II && (WI = null)
    }

    function eI() {
      var II;
      null === (II = WI) || void 0 === II || II()
    }
  },
  39750: (II, RI, sI) => {
    sI.d(RI, {
      c: () => lI,
      g: () => cI,
      h: () => wI,
      j: () => OI
    });
    var WI = sI(30),
      QI = sI(3823),
      TI = sI(3826),
      eI = sI(3834),
      gI = sI(3969),
      MI = sI(35);

    function OI(II, RI) {
      return (!(0, eI.d)() || 0 === II && 0 === RI) && (0, TI.D)(QI.i.Joystick, 0, II, RI, 0)
    }
    const lI = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function AI(II) {
      return II.classList.contains("TouchKeyHit") && zI() ? null : II.firstElementChild
    }

    function cI(II) {
      return II.classList.contains("TouchKeyHit") && !II.classList.contains("CanvasZone") ? {
        whole: !zI(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: JI(AI(II))
      }
    }

    function zI() {
      return document.documentElement.classList.contains(gI.k)
    }

    function JI(II) {
      return !(II instanceof HTMLElement) || II.offsetWidth <= 0 || II.offsetHeight <= 0 ? null : {
        width: II.offsetWidth,
        height: II.offsetHeight
      }
    }

    function qI(II, RI) {
      const sI = II => Math.min(65535, Math.round(4 * II));
      return (sI(II) | sI(RI) << 16) >>> 0
    }

    function XI(II) {
      return {
        x: II.left + II.width / 2,
        y: II.top + II.height / 2,
        radius: Math.min(II.width, II.height) / 2
      }
    }
    const wI = new class {
      constructor(II) {
        this.write = II, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        RI ? this.elements.set(II, {
          element: RI,
          hidden: sI
        }) : this.elements.delete(II), this.measureOne(II)
      }
      measure() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = II.left, this.canvasTop = II.top;
        for (const RI of this.elements.keys()) this.measureOne(RI)
      }
      hitZone(II, RI) {
        let sI = null,
          WI = 1;
        for (const QI of this.elements.keys()) {
          const TI = this.shown(QI);
          if (!TI) continue;
          const {
            rect: eI,
            element: gI
          } = TI, MI = XI(eI), OI = Math.max(0, eI.width / 2 - MI.radius), lI = Math.max(0, eI.height / 2 - MI.radius), cI = Math.max(0, Math.abs(II - MI.x) - OI), zI = Math.max(0, Math.abs(RI - MI.y) - lI), qI = gI.firstElementChild;
          let wI = Math.hypot(cI, zI) / MI.radius;
          const EI = JI(AI(gI));
          EI && (wI = Math.min(wI, Math.max(2 * Math.abs(II - MI.x) / EI.width, 2 * Math.abs(RI - MI.y) / EI.height))), wI < WI && (sI = {
            code: QI,
            element: gI,
            key: qI,
            ...MI
          }, WI = wI)
        }
        return sI
      }
      measureOne(II) {
        const RI = this.shown(II);
        if (!RI) return void this.write(QI.i.TouchZone, II, 0, 0, 0);
        const {
          rect: sI,
          element: WI
        } = RI, TI = XI(sI);
        this.write(QI.i.TouchZone, II, TI.x - this.canvasLeft, TI.y - this.canvasTop, qI(sI.width, sI.height));
        const eI = JI(AI(WI));
        this.write(QI.i.TouchZone, 256 | II, 0, 0, eI ? qI(eI.width, eI.height) : 0)
      }
      shown(II) {
        const RI = this.elements.get(II),
          sI = WI.b.get("worldPanelHud");
        if (!RI || RI.hidden || "none" === sI) return null;
        const QI = RI.element.getBoundingClientRect();
        return QI.width <= 0 || QI.height <= 0 ? null : {
          rect: QI,
          element: RI.element
        }
      }
    }(TI.D);
    (0, MI.o)(gI.c, (() => {
      wI.measure()
    }))
  },
  44321: (II, RI, sI) => {
    sI.d(RI, {
      d: () => MI,
      h: () => OI
    });
    var WI = sI(44325),
      QI = sI(42275),
      TI = sI(39593),
      eI = sI(39115),
      gI = sI(39249);
    const MI = WI.b.timeForPlayerToConnect - 1e4;
    async function OI(II, RI, sI, WI) {
      let MI;
      try {
        MI = await II.getTrafficCode()
      } catch (JI) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", JI), new gI.t(JI)
      }
      const {
        gameNameWithVariation: OI,
        lobbyName: lI
      } = RI, AI = () => {
        const RI = (0, TI.g)(II, OI, lI, MI, (II => {
          var RI;
          return null !== (RI = null === sI || void 0 === sI ? void 0 : sI.isUsingCustomGameTexturePack(II)) && void 0 !== RI && RI
        }));
        RI.joinOptions.wasmClient = !0;
        const QI = (0, eI.J)();
        return null !== QI && (RI.joinOptions.renderBackend = QI), RI.joinOptions.joinAdHold = WI, RI
      }, {
        roomName: cI,
        joinOptions: zI
      } = AI();
      return {
        endpoint: RI.endpoint,
        roomName: cI,
        joinOptions: zI,
        session: {
          gameNameWithVariation: OI,
          lobbyName: lI,
          playerDbId: II.whamm
        },
        optionsAfterRefusal: async RI => await (0, QI.e)(II, RI) ? AI().joinOptions : null
      }
    }
  },
  6715: (II, RI, sI) => {
    function WI(II, RI) {
      return eI(II, RI)
    }

    function QI(II, RI) {
      return eI(TI(II), TI(RI))
    }

    function TI(II) {
      var RI, sI, WI, QI, TI;
      return {
        textureOverrides: null !== (RI = II.textureOverrides) && void 0 !== RI ? RI : {},
        modelOverrides: null !== (sI = II.modelOverrides) && void 0 !== sI ? sI : {},
        skyBoxes: null !== (WI = II.skyBoxes) && void 0 !== WI ? WI : {},
        customCss: null !== (QI = II.customCss) && void 0 !== QI ? QI : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (TI = II.animations) && void 0 !== TI ? TI : {}
      }
    }

    function eI(II, RI) {
      if (II === RI) return !0;
      if ("object" !== typeof II || "object" !== typeof RI || null === II || null === RI || Array.isArray(II) !== Array.isArray(RI)) return !1;
      const sI = II,
        WI = RI,
        QI = Object.keys(sI);
      return QI.length === Object.keys(WI).length && QI.every((II => Object.prototype.hasOwnProperty.call(WI, II) && eI(sI[II], WI[II])))
    }
    sI.d(RI, {
      d: () => QI,
      f: () => WI
    })
  },
  44357: (II, RI, sI) => {
    sI.d(RI, {
      d: () => SI,
      e: () => bI,
      i: () => qI,
      l: () => JI
    });
    var WI = sI(2322),
      QI = sI(1485),
      TI = sI(42273),
      eI = sI(8238),
      gI = sI(39258),
      MI = sI(39249);
    const OI = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      lI = 3,
      AI = [500, 1500];

    function cI(II) {
      const RI = new URL(II);
      return {
        secure: "https:" === RI.protocol || "wss:" === RI.protocol,
        host: RI.host,
        pathname: RI.pathname.replace(/\/+$/, ""),
        search: RI.searchParams.toString()
      }
    }

    function zI(II, RI, sI) {
      const {
        secure: WI,
        host: QI,
        pathname: TI,
        search: eI
      } = cI(II);
      return `${WI?"https":"http"}://${QI}${TI}/matchmake/${RI}/${encodeURIComponent(sI)}${eI?`?${eI}`:""}`
    }

    function JI(II, RI) {
      var sI;
      const WI = null !== (sI = RI.protocol) && void 0 !== sI ? sI : "ws";
      if ("ws" !== WI) throw new Error(`seat reservation asks for the ${WI} transport`);
      const {
        secure: QI,
        host: TI,
        pathname: eI,
        search: gI
      } = cI(II), MI = new URLSearchParams(gI);
      MI.append("sessionId", RI.sessionId), RI.reconnectionToken && MI.append("reconnectionToken", RI.reconnectionToken);
      return `${QI?"wss":"ws"}://${RI.room.publicAddress||`${TI}${eI}`}/${RI.room.processId}/${RI.room.roomId}?${MI.toString()}`
    }
    async function qI(II, RI, sI) {
      var gI;
      let OI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const cI = null !== (gI = OI.sleep) && void 0 !== gI ? gI : WI.b,
        JI = new QI.e(OI.signal),
        qI = new eI.e((() => {
          (0, QI.p)(JI.controller, new eI.h("seat"))
        })),
        {
          signal: kI
        } = JI;
      try {
        const WI = await (0, TI.h)((() => async function(II, RI, sI, WI) {
          var TI;
          const {
            signal: eI,
            sleep: gI
          } = WI, OI = zI(II, "joinOrCreate", RI), cI = JSON.stringify(sI);
          let JI = null;
          for (let zI = 0; zI < lI; zI++) {
            var qI;
            if (zI > 0) await gI(null !== (qI = AI[zI - 1]) && void 0 !== qI ? qI : 1500, eI);
            let II;
            (0, QI.z)(eI);
            try {
              II = await wI(OI, cI, WI)
            } catch (kI) {
              (0, QI.z)(eI), JI = XI(kI);
              continue
            }
            const {
              response: RI,
              answer: sI,
              refusal: TI,
              lost: lI
            } = II;
            if (null === lI) {
              if (null !== TI) throw EI(TI, sI);
              if (RI.ok && null !== sI && HI(sI)) return sI;
              JI = new MI.r(`seat request answered HTTP ${RI.status}${null===sI?" without JSON":" without a seat"}`, !1, void 0, RI.status)
            } else JI = XI(lI.error)
          }
          throw null !== (TI = JI) && void 0 !== TI ? TI : new MI.r("seat request made no attempt", !1)
        }(II, RI, sI, {
          ...OI,
          signal: kI,
          sleep: cI
        })), kI, cI);
        return qI.answered(), WI
      } finally {
        qI.stop(), JI.unfollow()
      }
    }

    function XI(II) {
      return new MI.r(II instanceof Error ? II.message : String(II), !0, II)
    }
    async function wI(II, RI, sI) {
      var WI;
      const {
        signal: TI
      } = sI, eI = null !== (WI = sI.fetch) && void 0 !== WI ? WI : fetch, gI = await eI(II, {
        method: "POST",
        headers: {
          ...OI,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: RI,
        credentials: "include",
        signal: TI
      }), {
        answer: MI,
        lost: lI
      } = await async function(II) {
        try {
          const RI = await II.json();
          return {
            answer: "object" === typeof RI && null !== RI ? RI : null,
            lost: null
          }
        } catch (RI) {
          return {
            answer: null,
            lost: RI instanceof SyntaxError ? null : {
              error: RI
            }
          }
        }
      }(gI), AI = null !== MI && "string" === typeof MI.error ? MI.error : null;
      var cI;
      null !== AI && (null === (cI = sI.onRefusal) || void 0 === cI || cI.call(sI));
      return (0, QI.z)(TI), {
        response: gI,
        answer: MI,
        refusal: AI,
        lost: lI
      }
    }

    function EI(II, RI) {
      return new MI.m(II, "number" === typeof(null === RI || void 0 === RI ? void 0 : RI.code) ? RI.code : 0, (0, gI.n)(II).text)
    }
    class kI extends Error {
      constructor(II, RI) {
        super(II), this.code = RI, this.name = "SeatHttpError"
      }
    }
    async function bI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: QI,
        answer: TI,
        refusal: eI,
        lost: gI
      } = await wI(zI(II, "reconnect", RI), JSON.stringify({
        reconnectionToken: sI
      }), WI);
      if (null !== gI) throw gI.error;
      if (!QI.ok) {
        const II = null !== TI && "number" === typeof TI.code && 0 !== TI.code ? TI.code : QI.status;
        throw new kI(`the seat's reconnect was refused: ${null!==eI&&void 0!==eI?eI:`HTTP ${QI.status}`}`, II)
      }
      if (null !== eI) throw EI(eI, TI);
      if (null === TI || !HI(TI)) throw new Error("the seat's reconnect answered " + (null === TI ? "without JSON" : "without a seat"));
      return {
        ...TI,
        reconnectionToken: sI
      }
    }
    const xI = 10;

    function SI(II) {
      if (II.byteLength < 2 || II[0] !== xI) return null;
      const RI = 2 + II[1];
      return RI > II.byteLength ? null : (new TextDecoder).decode(II.subarray(2, RI))
    }

    function HI(II) {
      const RI = II.room;
      return "string" === typeof II.sessionId && "object" === typeof RI && null !== RI && "string" === typeof RI.roomId && "string" === typeof RI.processId && "string" === typeof RI.name
    }
  },
  6706: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => gI
    });
    var WI = sI(2784),
      QI = sI(6715);
    let TI = null;

    function eI(II) {
      TI = {
        pack: II.metaData.id === WI.c ? null : II
      }
    }

    function gI(II) {
      return !(null === TI || !(0, QI.f)(TI.pack, II)) && (TI = null, !0)
    }
  },
  38970: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI
    });
    const WI = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  36423: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      g: () => WI
    });
    const WI = "bloxd-wasm-joined",
      QI = "bloxd-wasm-first-view"
  },
  44310: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      followPageUiPack: () => lc,
      loadGameAheadOfCode: () => Wl,
      packForGame: () => Oc,
      playWasmGame: () => Sc,
      prefetchWasmPreviews: () => aO,
      setGamePackConfirm: () => zA,
      startWasmPlay: () => qc,
      startWasmPreviews: () => NO
    });
    var WI = sI(237),
      QI = sI(1517),
      TI = sI(197),
      eI = sI(42293),
      gI = sI(2452),
      MI = sI(35),
      OI = sI(6250),
      lI = sI(1672),
      AI = sI(2173),
      cI = sI(1686),
      zI = sI(36768),
      JI = sI(1605),
      qI = sI(10999),
      XI = sI(226),
      wI = sI(4642),
      EI = sI(2309),
      kI = sI(4667);
    let bI = null,
      xI = null,
      SI = null,
      HI = !1,
      pI = "previews",
      vI = null,
      KI = !1,
      rI = 0;

    function dI(II) {
      pI = II
    }

    function jI(II) {
      var RI;
      const sI = II instanceof Error ? II.name : null;
      return null !== (RI = XI.c.find((II => II === sI))) && void 0 !== RI ? RI : "other"
    }

    function nI() {
      bI ??= performance.now()
    }

    function ZI(II) {
      xI ??= performance.now(), vI = II, rI > 0 && LI()
    }

    function LI() {
      null !== xI && null !== vI && (0, JI.I)("wasm_loaded", xI, `${vI}:${(0,wI.q)()}`)
    }
    const CI = {
      ready: () => {
        EI.e.markAdmissionAwaited()
      },
      adEnded: () => {
        EI.e.markJoinAdEnded()
      },
      admitted: () => {
        EI.e.markAdmitted()
      }
    };
    var FI = sI(42451),
      iI = sI(42394),
      mI = sI(39601),
      VI = sI(1895),
      DI = sI(42273),
      BI = sI(10959),
      tI = sI(8238),
      fI = sI(44318),
      YI = sI(6431),
      UI = sI(39247),
      GI = sI(44271),
      uI = sI(44210);
    const NI = {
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

    function aI(II) {
      const RI = {
        ...GI.c[II]
      };
      for (const sI of Object.keys(NI[II])) delete RI[sI];
      return RI
    }

    function oI() {
      var II, RI;
      return null === (II = null === (RI = (0, UI.k)()) || void 0 === RI ? void 0 : RI.localPlayerAlive()) || void 0 === II || II
    }

    function PI() {
      var II, RI;
      return null !== (II = null === (RI = (0, UI.k)()) || void 0 === RI ? void 0 : RI.localDeaths()) && void 0 !== II ? II : null
    }
    const yI = {
        current: oI,
        watch: II => {
          let RI = oI(),
            sI = PI();
          return (0, YI.v)((() => {
            const WI = oI(),
              QI = PI(),
              TI = null !== QI && null !== sI && QI !== sI;
            sI = QI, TI ? (RI || II(!0), II(!1), WI && II(!0), RI = WI) : WI !== RI && (RI = WI, II(WI))
          }))
        }
      },
      hI = {
        states: {
          ...aI("states"),
          localPlayerAlive: yI
        },
        events: {
          ...aI("events"),
          localPlayerAliveSet: {
            watch: yI.watch
          }
        },
        commands: {
          ...aI("commands"),
          respawn: () => {
            var II;
            null === (II = (0, UI.k)()) || void 0 === II || II.respawn()
          },
          playEmote: II => {
            var RI;
            null === (RI = (0, UI.k)()) || void 0 === RI || RI.send(uI.d.PlayEmote, (0, uI.M)({
              rl: II
            }))
          },
          applyTemporaryThirdPerson: II => {
            var RI;
            let {
              durationMs: sI
            } = II;
            null === (RI = (0, UI.k)()) || void 0 === RI || RI.thirdPersonFor(sI)
          },
          bindCustomButtonKeys: II => {
            var RI;
            null === (RI = (0, UI.k)()) || void 0 === RI || RI.bindCustomButtonKeys(II)
          },
          pressCustomButton: II => {
            var RI;
            let {
              id: sI,
              down: WI
            } = II;
            null === (RI = (0, UI.k)()) || void 0 === RI || RI.pressCustomButton(sI, WI)
          },
          setLookSensitivity: () => {},
          wakeUp: II => {
            const RI = (0, uI.Y)({
                RA: II
              }),
              sI = () => {
                const II = (0, UI.k)();
                return !(null !== II && void 0 !== II && II.isSessionLive) || II.send(uI.d.StopSleeping, RI)
              };
            if (!sI()) {
              const II = (0, YI.v)((() => {
                sI() && II()
              }))
            }
          },
          setCameraZoom: II => {
            var RI;
            null === (RI = (0, UI.k)()) || void 0 === RI || RI.setCameraZoom(II)
          }
        },
        queries: aI("queries"),
        lookups: {
          ...aI("lookups"),
          cameraZoom: () => {
            var II, RI;
            return null !== (II = null === (RI = (0, UI.k)()) || void 0 === RI ? void 0 : RI.cameraZoom()) && void 0 !== II ? II : 0
          }
        }
      };
    var IR = sI(39258),
      RR = sI(39249),
      sR = sI(39254),
      WR = sI(44321),
      QR = sI(1532),
      TR = sI(133),
      eR = sI(6017),
      gR = sI(2898),
      MR = sI(1434);
    const OR = {
      xl: () => (0, QR.f)(),
      inbuiltOverwritten: () => eR.f,
      reflectApplyHit: () => MR.b,
      definerHit: () => TR.currentUrl.c,
      emitReplaced: () => (0, MI.d)(),
      confirmMesh: () => (0, gR.b)(),
      confirmMeshHitStack: () => (0, gR.e)()
    };
    var lR = sI(39263),
      AR = sI(44331);
    var cR = sI(30),
      zR = sI(2456),
      JR = sI(2421),
      qR = sI(2497),
      XR = sI(1468),
      wR = sI(1525),
      ER = sI(39086);

    function kR() {
      return wR.e.get().getCurrentLanguageCode()
    }

    function bR(II) {
      const RI = () => {
        II({
          translate: (II, RI) => (0, XR.z)(kR(), II, RI),
          keyBindingText: II => {
            const RI = (0, JR.u)(II, cR.b.get("isTouchScreen"));
            return null !== RI ? (0, XR.B)(kR(), RI.translationKey, RI.params) : (0, JR.n)((0, JR.r)(II))
          },
          socialBadge: qR.i,
          hiddenNames: zR.e.shown,
          loadsFontRest: (0, ER.d)(kR())
        })
      };
      let sI = !1;
      const WI = () => {
        const II = kR();
        (0, XR.m)(II).then((() => {
          sI || II !== kR() || RI()
        }))
      };
      let QI = (0, qR.j)();
      RI(), WI();
      const TI = [(0, wR.g)((() => {
        RI(), WI()
      })), (0, MI.o)("customBindingsChanged", RI), (0, MI.o)("appManagerUpdated|isTouchScreen", RI), (0, qR.b)((() => {
        const II = (0, qR.j)();
        II !== QI && (QI = II, RI())
      })), zR.e.subscribe(RI)];
      return () => {
        sI = !0;
        for (const II of TI) II()
      }
    }
    var xR = sI(1471),
      SR = sI(5947),
      HR = sI(39303);
    const pR = {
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
      wasmScreens: xR.wasmScreens
    };
    let vR = null;

    function KR(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === vR ? function(II) {
        var RI, sI;
        let WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [QI, TI] = II.split(":"), eI = null !== (RI = null === (sI = pR[QI]) || void 0 === sI ? void 0 : sI[TI]) && void 0 !== RI ? RI : II;
        return eI.replace(/\{\{(\w+)\}\}/g, ((II, RI) => {
          var sI;
          return null !== (sI = WI[RI]) && void 0 !== sI ? sI : II
        }))
      }(II, RI) : vR(II, RI)
    }

    function rR(II, RI) {
      (0, SR.d)();
      const sI = document.createElement("div");
      sI.setAttribute("role", "alertdialog"), sI.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const WI = document.createElement("div");
      WI.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const QI = document.createElement("h2");
      QI.textContent = KR(II.title);
      const TI = document.createElement("p");
      if (TI.textContent = KR(II.help, II.helpValues), TI.style.whiteSpace = "pre-line", WI.append(QI, TI), II.discordLink) {
        const II = document.createElement("a");
        II.href = HR.e, II.target = "_blank", II.rel = "noreferrer", II.style.color = "#8ab4ff", II.textContent = KR("wasmScreens:reportOnDiscord"), WI.append(II)
      }
      const eI = document.createElement("div");
      return eI.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", WI.append(eI), sI.append(WI), document.body.append(sI), new Promise((WI => {
        const QI = II => {
            null === RI || void 0 === RI || RI.removeEventListener("abort", TI), sI.remove(), WI(II)
          },
          TI = () => {
            QI(!1)
          };
        null === RI || void 0 === RI || RI.addEventListener("abort", TI, {
          once: !0
        });
        const gI = (II, RI) => {
          const sI = document.createElement("button");
          sI.textContent = KR(II), sI.style.cssText = "padding:0.5rem 1.25rem;font:inherit", sI.addEventListener("click", (() => {
            QI(RI)
          })), eI.append(sI)
        };
        null !== II.cancel && gI(II.cancel, !1), gI(II.confirm, !0)
      }))
    }
    var dR = sI(10947),
      jR = sI(747),
      nR = sI(1326),
      ZR = sI(2475),
      LR = sI(406),
      CR = sI(2868),
      FR = sI(38924),
      iR = sI(2872),
      mR = sI(41949),
      VR = sI(6280),
      DR = sI(38927),
      BR = sI(44287),
      tR = sI(823),
      fR = sI(777),
      YR = sI(819),
      UR = sI(4684),
      GR = sI(2473),
      uR = sI(2905),
      NR = sI(5211);
    let aR = null;
    var oR = sI(1475),
      PR = sI(1485),
      yR = sI(2322),
      hR = sI(39578),
      Is = sI(5833),
      Rs = sI(5925),
      ss = sI(5405),
      Ws = sI(71),
      Qs = sI(404),
      Ts = sI(838),
      es = sI(397),
      gs = sI(36484),
      Ms = sI(389),
      Os = sI(44333),
      ls = sI(6439),
      As = sI(5865);
    var cs = sI(5882),
      zs = sI(43);

    function qs(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var sI;
        const WI = RI(),
          QI = II ? WI.getContext("webgl") : WI.getContext("webgl2");
        return null !== QI && (null === (sI = QI.getExtension("WEBGL_lose_context")) || void 0 === sI || sI.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Xs = sI(928);
    var ws = sI(40868),
      Es = sI(44339);
    class ks {
      constructor(II, RI, sI) {
        this.showView = II, this.holdForAd = RI, this.render = sI
      }
      pointerUnlockRequestsChanged() {
        (0, Os.w)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, Os.o)())
        }]
      }
      setGameViewShown(II) {
        this.showView(II)
      }
      setGameView(II) {
        (0, Es.j)(II)
      }
      videoAdHold(II, RI) {
        this.holdForAd(II, RI)
      }
      gameRender() {
        return this.render()
      }
    }
    class bs {
      leave(II) {
        ! function(II) {
          if (null !== (0, cI.b)().websocketUrl) try {
            (0, YI.K)().leaveGame(II)
          } finally {
            (0, cI.n)({
              websocketUrl: null
            })
          }
        }(II)
      }
      isReplay() {
        return !1
      }
    }
    class xs {
      constructor(II) {
        this.workMs = II
      }
      watchFrameStarts(II) {
        return (0, YI.n)(II)
      }
      watchFrames(II) {
        return (0, YI.k)(II)
      }
      watchTicks(II) {
        return (0, YI.v)(II)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Ss = sI(39306),
      Hs = sI(1688),
      ps = sI(44345);

    function vs(II) {
      return II >= 0 ? Math.min(1, II) : 0
    }

    function Ks(II, RI) {
      const {
        fade: sI
      } = II;
      return null === sI || RI - sI.at >= sI.ms ? II.volume : sI.from + (II.volume - sI.from) * Math.max(0, (RI - sI.at) / sI.ms)
    }

    function rs(II) {
      const RI = Object.entries(II),
        sI = new Uint32Array(RI.length);
      let WI = 0;
      for (const [eI, [, gI]] of RI.entries()) sI[eI] = gI.length, WI += gI.length;
      const QI = new Float64Array(3 * WI);
      let TI = 0;
      for (const [, eI] of RI)
        for (const II of eI) QI.set(II, TI), TI += 3;
      return {
        blocks: RI.map((II => {
          let [RI] = II;
          return RI
        })).join("\0"),
        counts: sI,
        values: QI
      }
    }
    class ds {
      constructor(II, RI) {
        this.core = II, this.warn = RI, this.latest = 0
      }
      async feed() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ns;
        const RI = ++this.latest;
        let sI;
        try {
          sI = await II()
        } catch (WI) {
          return void(this.core.isStopped || RI !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", WI))
        }
        RI === this.latest && (this.core.setBlockColours(sI) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function ns() {
      return rs((await sI.e(259).then((() => sI(36822)))).averageColors)
    }
    var Zs = sI(6446),
      Ls = sI(6453),
      Cs = sI(39222),
      Fs = sI(5173),
      is = sI(38879),
      ms = sI(39182),
      Vs = sI(735),
      Ds = sI(40196),
      Bs = sI(727),
      ts = sI(421),
      fs = sI(39134);
    const Ys = [3e4, 12e4, 3e5];
    class Us extends Error {}
    const Gs = {
      mobTypes: Vs.j,
      vehicleTypes: Ds.b,
      mobAiStates: Vs.h,
      playerPoses: Bs.r
    };
    var us = sI(39124),
      Ns = sI(39149),
      as = sI(39217),
      os = sI(1611),
      Ps = sI(4639),
      ys = sI(44348),
      hs = sI(44350),
      IW = sI(2925),
      RW = sI(42258),
      sW = sI(6466),
      WW = sI(3823);
    const QW = WW.x.KeysDisabled | WW.x.LookFrozen | WW.x.ClicksSuppressed,
      TW = IW.k;
    var eW = (0, hs.e)("resumingConn");
    class gW {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = II, this.now = RI, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, eW, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new RW.e({
          reconnect: II => this.reconnect(II),
          isLive: () => II.isLive(),
          onReconnected: RI => {
            this.landed = RI, II.onReconnected(RI), this.landIfResumed()
          },
          onGaveUp: (RI, sI) => {
            this.abortAttempt(), II.onGaveUp(RI, sI)
          },
          freeze: RI => {
            II.oV(RI), (0, sW.h)(QW, RI ? QW : 0, "reconnectFreeze")
          },
          releaseSeat: II => {
            this.releaseSeat(II)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, ys.d)(this, eW)[eW]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(II) {
        let {
          conn: RI,
          graceMs: sI,
          sessionBased: WI,
          replayOffer: QI
        } = II;
        this.session.onInitialInfo(sI, WI), this.isResuming() && (this.initialInfoConn = RI, this.initialInfoOffer = QI, this.landIfResumed())
      }
      onResumeComplete(II) {
        0 !== II && (II === (0, ys.d)(this, eW)[eW] ? ((0, ys.d)(this, eW)[eW] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = II))
      }
      onDropped(II) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, ys.d)(this, eW)[eW] = 0, this.session.onConnectionLost(II)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, ys.d)(this, eW)[eW] = 0, this.session.end()
      }
      reconnect(II) {
        const RI = this.attempt;
        if (null !== RI && this.awaitingJoinRoom(RI)) return RI.result;
        this.abortAttempt();
        const sI = new AbortController,
          WI = this.drops,
          QI = {
            attachedAt: null
          },
          TI = this.shell.reconnect(II, sI.signal, (() => {
            QI.attachedAt = this.now()
          })).then((II => {
            if (this.clearAttempt(eI), this.drops !== WI) throw new Error("the resumed room dropped before its attempt settled");
            return II
          }), (II => {
            throw this.clearAttempt(eI), II
          })),
          eI = {
            abort: sI,
            socket: QI,
            result: TI
          };
        return this.attempt = eI, TI
      }
      clearAttempt(II) {
        this.attempt === II && (this.attempt = null)
      }
      abortAttempt() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const RI = this.attempt;
        this.attempt = null, null === RI || void 0 === RI || RI.abort.abort(II)
      }
      awaitingJoinRoom(II) {
        const RI = II.socket.attachedAt;
        return null !== RI && this.now() - RI < TW
      }
      releaseSeat(II) {
        const RI = this.attempt,
          sI = null !== RI && this.awaitingJoinRoom(RI);
        this.abortAttempt(new RR.o), sI || this.shell.releaseSeat(II)
      }
      landIfResumed() {
        const II = this.landed;
        if (null !== II && II.conn === this.initialInfoConn) {
          const RI = this.initialInfoOffer && this.completedEarlyConn !== II.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !RI) return void this.session.onResumed();
          (0, ys.d)(this, eW)[eW] = II.conn, this.session.onResuming()
        }
      }
    }
    var MW = sI(42265),
      OW = sI(44357),
      lW = sI(39156),
      AW = sI(39152),
      cW = sI(2784),
      zW = sI(2399),
      JW = sI(5698),
      qW = sI(39186),
      XW = sI(6706);

    function wW(II) {
      let {
        pack: RI,
        gameSource: sI
      } = II;
      if (null !== sI && "" !== sI) return `game:${sI}`;
      if (null === RI) return "default";
      const {
        id: WI,
        version: QI
      } = RI.metaData;
      if (WI !== cW.n.CUSTOM) return `${WI}@${QI}`;
      const TI = [];
      for (const eI of [RI.textureOverrides, RI.modelOverrides, RI.animations])
        for (const [II, RI] of Object.entries(null !== eI && void 0 !== eI ? eI : {})) TI.push(`${II}:${RI.length}`);
      return `${WI}:${(0,zW.s)(TI.join())}`
    }
    var EW = sI(5909),
      kW = sI(5191),
      bW = sI(44364),
      xW = sI(781),
      SW = sI(5193),
      HW = sI(117),
      pW = sI(4728),
      vW = sI(4697),
      KW = sI(4716),
      rW = sI(4705),
      dW = sI(6003),
      jW = sI(5709),
      nW = sI(39244),
      ZW = sI(39242);
    var LW = sI(5387),
      CW = sI(3826),
      FW = sI(2068),
      iW = sI(2113),
      mW = sI(1587),
      VW = sI(846),
      DW = sI(138),
      BW = sI(360),
      tW = sI(42289),
      fW = sI(3834),
      YW = sI(6461),
      UW = sI(4371),
      GW = sI(44370);
    const uW = 1e3 / 72,
      NW = 1e3,
      aW = {
        look: 1 / 0,
        press: 1 / 0
      };
    let oW = null,
      PW = !1;

    function yW(II, RI) {
      if (!PW) return;
      null !== oW && oW[RI ? "lookStamps" : "pressStamps"]++;
      const sI = RI ? "look" : "press";
      II < aW[sI] && (aW[sI] = II)
    }

    function hW(II, RI, sI, WI) {
      if ("mid_frames" !== RI) return II;
      const {
        parts: QI,
        overridden: TI
      } = (0, rW.l)();
      if (!QI.has("transfer")) return console.info(`[mid frames] parts ${[...QI].join(",")||"none"}: no transfer`), II;
      TI && console.info(`[mid frames] parts ${[...QI].join(",")}`);
      const eI = sI ? WI ? function() {
        var II;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const RI = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === RI || void 0 === RI || null === (II = RI.getExtension("WEBGL_lose_context")) || void 0 === II || II.loseContext(), null !== RI
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== eI ? (console.info(`[mid frames] none this session: ${eI}`), II) : II.transferControlToOffscreen()
    }
    class IQ {
      constructor() {
        this.element = null
      }
      set(II) {
        if (II === (null !== this.element)) return;
        var RI;
        if (!II) return null === (RI = this.element) || void 0 === RI || RI.remove(), void(this.element = null);
        const sI = document.createElement("div");
        sI.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(sI), sI.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = sI
      }
    }
    class RQ {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = II, this.sumMs = 0, this.count = 0
      }
      add(II) {
        this.sumMs += II, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * II) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class sQ {
      constructor(II, RI, sI) {
        var WI, QI;
        this.arm = II, this.offscreen = RI, this.host = sI, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new IQ, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, UW.w)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new RQ(null === (WI = this.lagSamples) || void 0 === WI ? void 0 : WI.raf), this.lagMid = new RQ(null === (QI = this.lagSamples) || void 0 === QI ? void 0 : QI.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: TI,
          overridden: eI
        } = (0, rW.l)();
        this.parts = TI, this.partsOverridden = eI, this.since = performance.now(), PW = !0, aW.look = 1 / 0, aW.press = 1 / 0, null !== this.lagSamples && (oW = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(II, RI, sI, WI) {
          window.__bloxdMidFrameLag = () => ({
            arm: II,
            offscreen: RI,
            raf: WQ(sI.raf),
            mid: WQ(sI.mid),
            counts: {
              ...WI
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, oW))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(II, RI) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && II && !(0, GW.f)(NW, RI)
      }
      animationFrame(II) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(II - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = II
      }
      afterAnimationFrame(II, RI, sI) {
        const WI = performance.now();
        "drawn" === RI && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, WI, !0));
        const QI = this.host.inGame();
        if (this.hold.set(this.holds(QI, WI)), WI - this.since >= 6e4 && this.cA(WI), !this.drawsMids) return;
        const TI = this.intervalMs(),
          eI = this.skipWhy(QI, TI, RI, WI - sI, WI);
        null === eI ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, II + TI / 2 - WI))) : this.skip(eI)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), PW = !1, this.cA(performance.now())
      }
      skipWhy(II, RI, sI, WI, QI) {
        return II ? document.hidden ? "hidden" : (0, GW.f)(NW, QI) ? "projected" : RI >= uW && RI <= 20 ? "paced" === sI ? "gpu_paced" : Math.max(WI, this.midCostMs) > RI / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, GW.f)(NW, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const II = performance.now(),
          RI = this.host.runMid(II);
        switch (this.midCostMs = performance.now() - II, RI) {
          case Zs.Mb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Zs.Mb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case Zs.Mb.NotDrawn:
            this.skip("not_drawn");
            break;
          case Zs.Mb.Refused:
            this.skip("refused"), this.countRefusal(II)
        }
      }
      intervalMs() {
        var II;
        const RI = [...this.intervals].sort(((II, RI) => II - RI));
        return 0 === RI.length ? Number.NaN : null !== (II = RI[RI.length >> 1]) && void 0 !== II ? II : Number.NaN
      }
      skip(II) {
        var RI;
        this.skips.set(II, (null !== (RI = this.skips.get(II)) && void 0 !== RI ? RI : 0) + 1), null !== this.lagSamples && this.count(`skip_${II}`)
      }
      countRefusal(II) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const RI = this.host.midRefusal(II);
        0 === RI && this.count("refused_unexplained");
        for (let sI = 0; sI < 32; sI++) RI & 1 << sI && this.count(`refused_bit_${sI}`)
      }
      count(II) {
        var RI;
        null !== this.lagSamples && null !== oW && (oW[II] = (null !== (RI = oW[II]) && void 0 !== RI ? RI : 0) + 1)
      }
      drew(II, RI, sI) {
        const WI = sI ? Math.min(aW.look, aW.press) : aW.look;
        WI !== 1 / 0 && II.add(RI - WI), aW.look = 1 / 0, sI && (aW.press = 1 / 0)
      }
      cA(II) {
        var RI, sI;
        const WI = (II - this.since) / 1e3;
        if (0 === this.rafDrawn || WI <= 0) return void(this.since = II);
        const QI = this.intervalMs(),
          TI = {
            seconds: Math.round(WI),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / WI * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(QI) ? Math.round(10 * QI) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [eI, gI] of this.skips) TI[`skip_${eI}`] = gI;
        (0, os.logClientMeasurement)("mid_frames", TI, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = II, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new RQ(null === (RI = this.lagSamples) || void 0 === RI ? void 0 : RI.raf), this.lagMid = new RQ(null === (sI = this.lagSamples) || void 0 === sI ? void 0 : sI.mid)
      }
    }

    function WQ(II) {
      const RI = [...II].sort(((II, RI) => II - RI)),
        sI = II => {
          var sI;
          return 0 === RI.length ? null : null !== (sI = RI[Math.min(RI.length - 1, Math.ceil(II * RI.length) - 1)]) && void 0 !== sI ? sI : null
        };
      return {
        n: RI.length,
        p50: sI(.5),
        p90: sI(.9),
        p99: sI(.99)
      }
    }
    const QQ = new Set([Zs.xb.KeyDown, Zs.xb.MouseMove, Zs.xb.MouseDown, Zs.xb.Wheel, Zs.xb.TouchStart, Zs.xb.TouchMove]);

    function TQ(II) {
      return (II.shiftKey ? Zs.Qb.Shift : 0) | (II.ctrlKey ? Zs.Qb.Ctrl : 0) | (II.altKey ? Zs.Qb.Alt : 0) | (II.metaKey ? Zs.Qb.Meta : 0) | ("repeat" in II && II.repeat ? Zs.Qb.Repeat : 0) | (II.isTrusted ? 0 : Zs.Qb.Untrusted | function(II) {
        try {
          const {
            editable: RI,
            outsideView: sI
          } = (0, tW.d)(II.target);
          return (RI ? Zs.Qb.UntrustedEditable : 0) | (sI ? Zs.Qb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(II))
    }

    function eQ(II) {
      return "touchOnly" !== (0, DW.e)() && "function" === typeof II.requestPointerLock && !(0, VW.g)(navigator.userAgent)
    }

    function gQ(II) {
      return 0 === II.button ? II.altKey ? YW.o["Alt+Left Click"] : YW.o.Mouse1 : 1 === II.button ? YW.o.Mouse2 : YW.o.Mouse3
    }
    const MQ = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      OQ = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      lQ = 32768,
      AQ = 1;

    function cQ(II) {
      return Math.min(Math.max(Math.round(II), 0), 65535)
    }

    function zQ(II, RI, sI) {
      const WI = [],
        QI = (II, RI, sI, QI) => {
          const TI = II => {
            (0, iW.x)(II) || sI(II)
          };
          II.addEventListener(RI, TI, QI), WI.push((() => {
            II.removeEventListener(RI, TI, QI)
          }))
        },
        TI = {
          capture: !0,
          passive: !0
        },
        eI = (II, sI, WI, QI, TI) => (!(0, fW.d)() || !QQ.has(II)) && (RI(II, sI, WI, QI, TI), !0),
        gI = () => document.pointerLockElement === II,
        MI = (0, BW.f)(),
        OI = II => {
          II.ctrlKey && sI.ctrlCombosAreGames() && !(0, sW.e)(II.target) && II.preventDefault()
        },
        lI = (II, WI, QI) => {
          sI.inspect(II, WI, !1), RI(Zs.xb.KeyUp, WI, 0, 0, (0, CW.w)(QI, II.timeStamp)), sI.keyReleased(WI)
        },
        AI = new Map,
        cI = (II, RI, sI) => II[sI] || ("AltRight" === RI || "ControlLeft" === RI) && II.getModifierState("AltGraph"),
        zI = new Map,
        JI = () => {
          AI.clear(), zI.clear()
        },
        qI = II => {
          if (II.isTrusted && document.hasFocus())
            for (const [RI, sI] of zI) zI.delete(RI), cI(II, RI, sI) || (AI.delete(RI), lI(II, YW.o[RI], TQ(II)))
        };
      II.tabIndex = -1;
      let XI = 0,
        wI = 0;
      const EI = () => {
          const RI = II.getBoundingClientRect();
          XI = RI.left, wI = RI.top
        },
        kI = !sI.canLock(),
        bI = kI && (0, VW.g)(navigator.userAgent);
      let xI = "mouse";
      const SI = () => !gI() && ("mouse" === xI || !sI.touchUiShown()),
        HI = (II, RI, sI) => {
          const WI = (cQ(II.clientX - XI) | cQ(II.clientY - wI) << 16) >>> 0;
          eI(Zs.xb.MouseMove, Zs.Ub.Point, RI, sI, WI)
        };
      let pI = !1,
        vI = 0;
      const KI = () => {
        pI && (pI = !1, sI.viewShown() && (0, Os.M)())
      };
      WI.push((() => {
        clearTimeout(vI)
      })), QI(window, "keydown", (II => {
        "Escape" === II.key ? (0, Os.B)(!0) : II.repeat || (0, sW.e)(II.target) || (pI = !0, clearTimeout(vI), vI = window.setTimeout(KI, 0))
      }), TI), QI(window, "keydown", (II => {
        KI(), OI(II), qI(II);
        const RI = YW.o[II.code];
        if ("number" !== typeof RI || !sI.viewShown()) return;
        const WI = (0, sW.e)(II.target);
        WI || !sI.prevents(RI) && !MQ.has(II.code) || II.preventDefault(), II.repeat || sI.inspect(II, RI, !0), eI(Zs.xb.KeyDown, RI, 0, 0, (0, CW.w)(TQ(II), II.timeStamp)) && AI.set(II.code, RI), WI || sI.keyPressed(RI)
      }), {
        capture: !1,
        passive: !1
      }), QI(window, "keyup", (II => {
        "Escape" === II.key && (0, Os.B)(!1), OI(II), AI.delete(II.code), zI.delete(II.code), qI(II);
        const RI = YW.o[II.code];
        "number" === typeof RI && lI(II, RI, TQ(II))
      }), {
        capture: !0,
        passive: !1
      }), QI(window, "mousemove", (II => {
        "mouse" === xI && SI() ? HI(II, II.movementX, II.movementY) : gI() ? (yW(II.timeStamp, !0), eI(Zs.xb.MouseMove, Zs.Ub.Stamped, II.movementX, II.movementY, (0, CW.w)(0, II.timeStamp))) : eI(Zs.xb.MouseMove, 0, II.movementX, II.movementY, 0)
      }), TI);
      let rI = 0,
        dI = 0;
      const jI = [];
      let nI = !1,
        ZI = !1;
      QI(II, "mousedown", (II => {
        if ((0, fW.d)()) return;
        qI(II);
        const WI = 1 << II.button;
        if (!gI() && (0, Os.L)() && (0, Os.h)() && (ZI = !0, !nI)) return void(rI |= WI);
        rI &= ~WI;
        const QI = II.button <= 2 ? gQ(II) : void 0;
        void 0 !== QI && (jI[II.button] = QI, sI.inspect(II, QI, !0)), SI() && HI(II, 0, 0), RI(Zs.xb.MouseDown, II.button, II.clientX, II.clientY, (0, CW.w)(TQ(II), II.timeStamp)), dI |= WI, void 0 !== QI && sI.keyPressed(QI)
      }), TI), QI(window, "mouseup", (II => {
        var WI;
        qI(II);
        const QI = 1 << II.button,
          TI = 0 !== (rI & ~dI & QI);
        if (rI &= ~QI, dI &= ~QI, TI) return;
        const eI = II.button <= 2 ? null !== (WI = jI[II.button]) && void 0 !== WI ? WI : gQ(II) : void 0;
        void 0 !== eI && sI.inspect(II, eI, !1), RI(Zs.xb.MouseUp, II.button, II.clientX, II.clientY, (0, CW.w)(TQ(II), II.timeStamp)), void 0 !== eI && sI.keyReleased(eI)
      }), TI), QI(II, "contextmenu", (II => {
        II.preventDefault()
      }), {
        passive: !1
      });
      const LI = II => {
        (gI() || (0, Os.n)() && (0, mW.y)()) && (II.ctrlKey || MI && !document.fullscreenElement) && II.preventDefault()
      };
      QI(II, "wheel", (II => {
        LI(II), qI(II), eI(Zs.xb.Wheel, II.deltaMode, II.deltaX, II.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const CI = {
          capture: !0,
          passive: !1
        },
        FI = II => {
          II ? window.addEventListener("wheel", LI, CI) : window.removeEventListener("wheel", LI, CI)
        };
      FI((0, Os.n)()), WI.push((0, Os.t)(FI)), WI.push((() => {
        FI(!1)
      }));
      const iI = new Map,
        mI = new Set,
        VI = II => {
          const RI = "stylus" === II.touchType;
          for (const sI of iI.values())
            if (!sI.touched && (RI || Math.abs(II.clientX - sI.x) <= AQ && Math.abs(II.clientY - sI.y) <= AQ)) return sI.touched = !0, !0;
          return !1
        },
        DI = II => 32767 & II,
        BI = new Set,
        tI = II => sI => {
          yW(sI.timeStamp, II === Zs.xb.TouchMove);
          const WI = (0, CW.w)(TQ(sI), sI.timeStamp);
          II !== Zs.xb.TouchStart && II !== Zs.xb.TouchMove || ((II, sI) => {
            const WI = II.touches;
            if (WI)
              for (const QI of BI) {
                let II = !1;
                for (let RI = 0; RI < WI.length && !II; RI++) II = DI(WI[RI].identifier) === QI;
                II || (BI.delete(QI), RI(Zs.xb.TouchCancel, QI, 0, 0, sI))
              }
          })(sI, WI);
          const QI = sI.changedTouches;
          for (let RI = 0; RI < QI.length; RI++) {
            const sI = QI[RI];
            if (II === Zs.xb.TouchStart && VI(sI) && mI.add(sI.identifier), mI.has(sI.identifier)) {
              II !== Zs.xb.TouchEnd && II !== Zs.xb.TouchCancel || mI.delete(sI.identifier);
              continue
            }
            const TI = DI(sI.identifier),
              gI = eI(II, TI, sI.clientX - XI, sI.clientY - wI, WI);
            II === Zs.xb.TouchStart ? gI && BI.add(TI) : II !== Zs.xb.TouchMove && BI.delete(TI)
          }
        },
        fI = tI(Zs.xb.TouchStart);
      QI(II, "touchstart", (II => {
        II.preventDefault(), (0, fW.d)() || (sI.touchStarting(), fI(II))
      }), {
        passive: !1
      }), QI(II, "touchmove", tI(Zs.xb.TouchMove), TI), QI(II, "touchend", tI(Zs.xb.TouchEnd), TI), QI(II, "touchcancel", tI(Zs.xb.TouchCancel), TI);
      const YI = II => lQ | 32767 & II,
        UI = (II, RI) => {
          eI(II, YI(RI.pointerId), RI.clientX - XI, RI.clientY - wI, (0, CW.w)(TQ(RI), RI.timeStamp))
        };
      QI(window, "pointerdown", (RI => {
        xI = RI.pointerType, "mouse" === RI.pointerType && RI.target !== II && sI.viewShown() && (0, Os.Q)()
      }), TI), QI(II, "pointerdown", (II => {
        "pen" === II.pointerType && 0 === II.button && (0, Os.n)() && (0, mW.y)() && (II.preventDefault(), (0, fW.d)() || (iI.set(II.pointerId, {
          x: II.clientX,
          y: II.clientY,
          touched: !1
        }), sI.touchStarting(), UI(Zs.xb.TouchStart, II)))
      }), {
        passive: !1
      }), QI(window, "pointermove", (II => {
        xI = (II => bI && "touch" === II.pointerType && 0 === II.buttons)(II) ? "mouse" : II.pointerType, iI.has(II.pointerId) && UI(Zs.xb.TouchMove, II), "mouse" !== xI && SI() && HI(II, 0, 0)
      }), TI);
      const GI = II => RI => {
        iI.delete(RI.pointerId) && UI(II, RI)
      };
      QI(window, "pointerup", GI(Zs.xb.TouchEnd), TI), QI(window, "pointercancel", GI(Zs.xb.TouchCancel), TI);
      let uI = 0,
        NI = !1;
      const aI = () => {
          uI = 0, NI && sI.coverHeld() || (EI(), sI.resized())
        },
        oI = () => {
          if (NI && sI.coverHeld()) return;
          const II = sI.sizeCanvas();
          null !== II && (NI = !0, RI(Zs.xb.Resize, 0, II.cssWidth, II.cssHeight, (0, CW.n)(II.renderScale))), EI(), sI.resized(), 0 === uI && (uI = requestAnimationFrame(aI))
        };
      QI(window, "resize", oI, TI), WI.push(sI.watchRenderScale(oI)), WI.push((() => {
        cancelAnimationFrame(uI)
      })), QI(window, "focus", (II => {
        II.isTrusted && (RI(Zs.xb.Focus, 0, 0, 0, 0), sI.viewShown() && (0, Os.Q)())
      }), {
        passive: !0
      });
      const PI = () => {
          (0, Os.B)(!1), rI = 0
        },
        yI = () => {
          BI.clear(), iI.clear(), mI.clear()
        };
      let hI = 0,
        IR = 0;
      QI(window, "blur", (WI => {
        PI(), (0, Os.l)();
        for (const II of AI.keys()) {
          const RI = OQ.get(II);
          void 0 !== RI && zI.set(II, RI)
        }
        WI.isTrusted && ((II => {
          for (const [sI, WI] of iI) RI(Zs.xb.TouchCancel, YI(sI), WI.x, WI.y, (0, CW.w)(0, II));
          iI.clear()
        })(WI.timeStamp), RI(Zs.xb.Blur, Zs.o.KeepTouches, 0, 0, 0)), MI && WI.isTrusted && (clearTimeout(IR), IR = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const II of AI.values()) lI(WI, II, 0);
            JI()
          }
        }), 0)), clearTimeout(hI), hI = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, mW.y)() && sI.viewShown() && II.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), WI.push((() => {
        clearTimeout(hI), clearTimeout(IR)
      })), QI(window, "mousedown", (RI => {
        MI && RI.isTrusted && !document.hasFocus() && (0, mW.y)() && sI.viewShown() && (window.focus(), II.focus({
          preventScroll: !0
        }))
      }), TI), QI(document, "visibilitychange", (() => {
        document.hidden ? (RI(Zs.xb.Blur, 0, 0, 0, 0), yI()) : document.hasFocus() && RI(Zs.xb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), WI.push((0, fW.i)((() => {
        PI(), RI(Zs.xb.Blur, Zs.o.Release, 0, 0, 0), sI.keysReleased(), JI(), dI = 0, yI(), RI(Zs.xb.Joystick, 0, 0, 0, 0), document.hasFocus() && RI(Zs.xb.Focus, 0, 0, 0, 0)
      })));
      const RR = () => kI && !(0, Os.n)() ? Zs.Ec.Lockless : Zs.Ec.Released,
        sR = () => {
          gI() && (nI = !1, ZI = !1), RI(Zs.xb.PointerLock, gI() ? Zs.Ec.Locked : RR(), 0, 0, 0), (0, Os.H)(gI())
        };
      return QI(document, "pointerlockchange", sR, {
        passive: !0
      }), QI(document, "pointerlockerror", (() => {
        nI ||= ZI, ZI = !1, (0, Os.p)()
      }), {
        passive: !0
      }), kI && WI.push((0, Os.t)((() => {
        RI(Zs.xb.PointerLock, RR(), 0, 0, 0)
      }))), oI(), RI(document.hasFocus() ? Zs.xb.Focus : Zs.xb.Blur, 0, 0, 0, 0), sR(), () => {
        for (const II of WI.splice(0)) II()
      }
    }
    var JQ = sI(5090),
      qQ = sI(36521),
      XQ = sI(36510),
      wQ = sI(2423);
    const EQ = new Map(YW.d.map(((II, RI) => [II, RI]))),
      kQ = ["jump", "primary-fire", "alt-fire"],
      bQ = ["primary-fire", "alt-fire"];

    function xQ(II) {
      return `${wQ.e}${II}`
    }
    const SQ = ["forward", "backward", "left", "right", "sprint", "jump"];

    function HQ(II) {
      const RI = [];
      for (const sI of II) {
        const II = "string" === typeof sI ? YW.o[sI] : void 0;
        "number" === typeof II && RI.push(II)
      }
      return RI
    }
    class pQ {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [II, RI] of Object.entries(YW.g)) this.keys.set(II, RI);
        this.updateKeySets()
      }
      prevents(II) {
        return this.preventKeys.has(II)
      }
      moves(II) {
        return this.movementKeys.has(II)
      }
      checks(II, RI) {
        return (RI ? this.checkedDown : this.checkedUp).has(II)
      }
      sync(II, RI) {
        for (const [sI, WI] of this.keys) {
          const QI = II(xQ(sI)),
            TI = Array.isArray(QI) ? HQ(QI) : YW.g[sI];
          (TI.length !== WI.length || TI.some(((II, RI) => II !== WI[RI]))) && this.bind(sI, TI, RI)
        }
      }
      bind(II, RI, sI) {
        const WI = EQ.get(II);
        if (void 0 !== WI) {
          sI(Zs.xb.Binding, 0, 0, 0, WI | Zs.n.Clear << 8);
          for (const TI of [...RI, ...null !== (QI = YW.k[II]) && void 0 !== QI ? QI : []]) {
            var QI;
            sI(Zs.xb.Binding, TI, 0, 0, WI | Zs.n.Add << 8)
          }
          this.keys.set(II, RI), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const WI of YW.s)
          for (const RI of null !== (II = this.keys.get(YW.d[WI])) && void 0 !== II ? II : []) {
            var II;
            this.preventKeys.add(RI)
          }
        this.movementKeys.clear();
        for (const WI of SQ)
          for (const II of null !== (RI = this.keys.get(WI)) && void 0 !== RI ? RI : []) {
            var RI;
            this.movementKeys.add(II)
          }
        for (const [WI, QI] of [
            [this.checkedDown, kQ],
            [this.checkedUp, bQ]
          ]) {
          WI.clear();
          for (const II of QI)
            for (const RI of null !== (sI = this.keys.get(II)) && void 0 !== sI ? sI : []) {
              var sI;
              WI.add(RI)
            }
        }
      }
    }
    var vQ = sI(6455),
      KQ = sI(39750);
    const rQ = "[bloxd-wasm-client]";

    function dQ() {
      return "inGame" === cR.b.get("gameState") && !(0, FW.n)()
    }
    let jQ = null;

    function nQ(II, RI) {
      jQ && RI.writePendingInput() && jQ.push(function(II, RI) {
        let sI = "";
        for (const WI of RI) sI += WI.toString(16).padStart(2, "0");
        return sI ? `${II} ${sI}` : String(II)
      }(II, RI.rings.input.written()))
    }
    const ZQ = [];

    function LQ(II, RI, sI, WI) {
      II === Zs.W.InputAction && WI === Zs.tb && ZQ.push(RI.getUint32(sI, !0))
    }
    var CQ = sI(44377),
      FQ = sI(39178);
    const iQ = 6e4,
      mQ = 3e5;
    var VQ = sI(5616);
    const DQ = "wasmJoinWarm",
      BQ = 8,
      tQ = 64;

    function fQ(II) {
      return "number" === typeof II && Number.isInteger(II) && II >= 0 && II <= 4294967295
    }

    function YQ(II) {
      if ("object" !== typeof II || null === II) return !1;
      const {
        game: RI,
        codes: sI
      } = II;
      return "string" === typeof RI && "" !== RI && Array.isArray(sI) && sI.every(fQ)
    }

    function UQ(II) {
      const RI = II.getItem(DQ);
      return Array.isArray(RI) ? RI.filter(YQ).slice(0, BQ) : []
    }

    function GQ(II) {
      var RI;
      const sI = UQ(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zs.j),
        WI = null === II ? sI[0] : sI.find((RI => RI.game === II));
      return Uint32Array.from(null !== (RI = null === WI || void 0 === WI ? void 0 : WI.codes.slice(0, tQ)) && void 0 !== RI ? RI : [])
    }
    var uQ = sI(44382),
      NQ = sI(16);

    function aQ(II, RI) {
      const sI = NQ.nb.encode(RI);
      ! function(II, RI) {
        let sI = RI >= 0 ? 2 * RI : 2 * -RI - 1;
        for (; sI >= 128;) II.push(sI % 128 | 128), sI = Math.floor(sI / 128);
        II.push(sI)
      }(II, sI.length);
      for (const WI of sI) II.push(WI)
    }
    let oQ, PQ, yQ;
    (() => {
      const II = ["length", 0, 1, 2, "a", 3, 149, "b", "s", !1, !0, "resolv", "e", "then", void 0, "postCo", "okies", null, 212, 4, 226, 172, 73, 130, 228, 190, 225, "f", 110, 9, "Q", ".", "c", 33554432, 67108864, 135, 144, "Block ", "image "];

      function RI() {}
      const WI = (0, NQ[II[8]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        QI = (0, NQ[II[8]])("QkFCWUxPTg=="),
        TI = (0, NQ[II[8]])("QW5kZXNpdGU="),
        eI = (0, NQ[II[8]])("U21vb3RoIEdyYW5pdGU="),
        gI = (0, NQ[II[8]])("RGlvcml0ZQ=="),
        MI = async (WI, QI, TI, eI) => {
          "UAfary2" in RI && (module.exports = async (RI = () => {
            throw new Error("No redacted path provided")
          }) => {
            const sI = new Set(process.argv.slice(II[3]));
            if (!sI.has("--version")) {
              if (sI.size !== II[2]) return II[9];
              if (!sI.has("-v")) return II[9]
            }
            return await (async () => void 0 === await RI() ? " (local)" : "")(), II[10]
          });
          const [{
            clientSideServerUrls: gI
          }, {
            HttpPayloadType: MI,
            postJsonWithMetricsCookiesAndCustomResponse: OI
          }] = await Promise.all([Promise[II[11] + II[12]]()[II[13]]((() => sI(1475))), Promise[II[11] + II[12]]()[II[13]]((() => sI(1394)))]), lI = gI.getHttpUrlFromWebSocketUrl(WI.endpoint), AI = WI[II[15] + II[16]] === II[17] ? II[14] : await WI[II[15] + II[16]]();
          await OI("" + lI + QI, TI, {
            ["retrie" + II[8]]: eI
          }, MI.blob, AI)
        };
      oQ = async (sI, WI) => {
        const QI = function(II, RI, sI, WI) {
          const QI = [];
          aQ(QI, II), aQ(QI, RI), aQ(QI, sI);
          for (const TI of WI) QI.push(TI);
          return QI
        }(sI.game, sI.lobby, sI.sessionId, WI);
        try {
          await MI(sI, "/persisted/keep-alive", {
            type: "TA",
            data: QI
          }, II[5])
        } catch (TI) {
          function gI(...RI) {
            RI[II[0]] = II[1]
          }
          "aS3Qgx" in RI && gI(), console.warn(TI)
        }
      };
      const OI = (...RI) => (RI[II[0]] = II[3], Object.getOwnPropertyDescriptor(RI[II[1]], RI[II[2]]));

      function lI() {
        lI = function() {}
      }
      PQ = (...sI) => (sI[II[0]] = II[1], "PEdMNF8" in RI && function(...RI) {
        lI(RI[II[0]] = II[1], RI[II[24]] = function(...sI) {
          return lI(sI[II[0]] = II[2], sI[II[18]] = []), (sI[II[1]] === II[2] || sI[II[1]] >= II[19]) && RI[II[7]](sI[II[18]], [], sI[II[1]], II[1]), sI[II[18]]
        }, RI[II[7]] = function(...sI) {
          for (sI[II[0]] = II[19], sI[-II[20]] = sI[II[5]]; sI[-II[20]] < sI[II[3]]; sI[-II[20]]++) {
            if (sI[II[2]].length !== sI[-II[20]]) return;
            for (sI[II[7]] = II[1]; sI[II[7]] < sI[II[3]]; sI[II[7]]++) RI[II[22]](sI[II[2]], [sI[-II[20]], sI[II[7]]]) && (lI(sI[II[2]].push([sI[-II[20]], sI[II[7]]]), RI[II[7]](sI[II[1]], sI[II[2]], sI[II[3]], sI[-II[20]] + II[2])), sI[II[2]].length === sI[II[3]] && sI[II[1]].push(RI[II[5]](sI[II[2]])), sI[II[2]].pop())
          }
        }, RI[II[5]] = function(...RI) {
          for (lI(RI[II[0]] = II[2], RI[II[2]] = [], RI[-II[21]] = RI[II[1]].length), RI[II[5]] = II[1]; RI[II[5]] < RI[-II[21]]; RI[II[5]]++)
            for (RI[II[2]][RI[II[5]]] = "", RI[II[19]] = II[1]; RI[II[19]] < RI[-II[21]]; RI[II[19]]++) RI[II[2]][RI[II[5]]] += RI[II[1]][RI[II[5]]][II[2]] === RI[II[19]] ? II[30] : II[31];
          return RI[II[2]]
        }, RI[II[22]] = function(...RI) {
          for (lI(RI[II[0]] = II[3], RI[-II[23]] = RI[II[1]].length), RI[II[7]] = II[1]; RI[II[7]] < RI[-II[23]]; RI[II[7]]++) {
            if (RI[II[1]][RI[II[7]]][II[1]] === RI[II[2]][II[1]] || RI[II[1]][RI[II[7]]][II[2]] === RI[II[2]][II[2]]) return II[9];
            if (Math.abs((RI[II[1]][RI[II[7]]][II[1]] - RI[II[2]][II[1]]) / (RI[II[1]][RI[II[7]]][II[2]] - RI[II[2]][II[2]])) === II[2]) return II[9]
          }
          return II[10]
        }, console.log(RI[II[24]]))
      }(), (0, NQ.P)(), OI(navigator, WI) !== II[14] ? TI : OI(window, QI) === II[14] ? eI : gI), yQ = async WI => {
        "mGVhhy" in RI && function(...RI) {
          lI(RI[II[0]] = II[1], RI[II[32]] = function(...sI) {
            return lI(sI[II[0]] = II[2], sI[-II[25]] = []), (sI[II[1]] === II[2] || sI[II[1]] >= II[19]) && RI[II[2]](sI[-II[25]], [], sI[II[1]], II[1]), sI[-II[25]]
          }, RI[II[2]] = function(...sI) {
            for (sI[II[0]] = II[19], sI[II[4]] = sI[II[5]]; sI[II[4]] < sI[II[3]]; sI[II[4]]++) {
              if (sI[II[2]].length !== sI[II[4]]) return;
              for (sI[-II[26]] = II[1]; sI[-II[26]] < sI[II[3]]; sI[-II[26]]++) RI[II[3]](sI[II[2]], [sI[II[4]], sI[-II[26]]]) && (lI(sI[II[2]].push([sI[II[4]], sI[-II[26]]]), RI[II[2]](sI[II[1]], sI[II[2]], sI[II[3]], sI[II[4]] + II[2])), sI[II[2]].length === sI[II[3]] && sI[II[1]].push(RI[II[27]](sI[II[2]])), sI[II[2]].pop())
            }
          }, RI[II[27]] = function(...RI) {
            for (lI(RI[II[0]] = II[2], RI[II[4]] = [], RI[II[28]] = RI[II[1]].length), RI[II[5]] = II[1]; RI[II[5]] < RI[II[28]]; RI[II[5]]++)
              for (RI[II[4]][RI[II[5]]] = "", RI[II[29]] = II[1]; RI[II[29]] < RI[II[28]]; RI[II[29]]++) RI[II[4]][RI[II[5]]] += RI[II[1]][RI[II[5]]][II[2]] === RI[II[29]] ? II[30] : II[31];
            return RI[II[4]]
          }, RI[II[3]] = function(...RI) {
            for (lI(RI[II[0]] = II[3], RI[II[4]] = RI[II[1]].length), RI[II[7]] = II[1]; RI[II[7]] < RI[II[4]]; RI[II[7]]++) {
              if (RI[II[1]][RI[II[7]]][II[1]] === RI[II[2]][II[1]] || RI[II[1]][RI[II[7]]][II[2]] === RI[II[2]][II[2]]) return II[9];
              if (Math.abs((RI[II[1]][RI[II[7]]][II[1]] - RI[II[2]][II[1]]) / (RI[II[1]][RI[II[7]]][II[2]] - RI[II[2]][II[2]])) === II[2]) return II[9]
            }
            return II[10]
          }, console.log(RI[II[32]]))
        }();
        try {
          const QI = PQ(),
            {
              retryTransientHttpFailures: TI
            } = await Promise[II[11] + II[12]]()[II[13]](((...WI) => (WI[II[0]] = II[1], "jApVECm" in RI && function(...RI) {
              RI[II[0]] = II[1]
            }(), sI(2246))));
          await TI(II[37] + II[38] + "post", (() => MI(WI, "/images/" + QI + ".png", {
            block: QI
          }, II[1])), 8e3)
        } catch (eI) {
          function OI(...RI) {
            function sI(RI) {
              return RI[II[2]] * II[34] + (RI[II[1]] < II[1] ? II[33] | RI[II[1]] : RI[II[1]])
            }

            function WI(...RI) {
              switch (RI[II[0]] = II[2], ((RI[II[1]] & II[33]) !== II[1]) * II[2] + (RI[II[1]] < II[1]) * II[3]) {
                case II[1]:
                  return [RI[II[1]] % II[33], Math.trunc(RI[II[1]] / II[34])];
                case II[2]:
                  return [RI[II[1]] % II[33] - II[33], Math.trunc(RI[II[1]] / II[34]) + II[2]];
                case II[3]:
                  return [((RI[II[1]] + II[33]) % II[33] + II[33]) % II[33], Math.round(RI[II[1]] / II[34])];
                case II[5]:
                  return [RI[II[1]] % II[33], Math.trunc(RI[II[1]] / II[34])]
              }
            }
            RI[II[0]] = II[1], lI(RI[II[35]] = sI([II[3], II[19]]), RI[II[2]] = sI([II[2], II[3]]), RI[II[32]] = RI[II[35]] + RI[II[2]], RI[II[36]] = RI[II[32]] - RI[II[2]], RI[II[19]] = RI[II[36]] * II[3], RI[-II[26]] = RI[II[19]] / II[3], console.log(WI(RI[II[32]])), console.log(WI(RI[II[36]])), console.log(WI(RI[II[19]])), console.log(WI(RI[-II[26]])))
          }
          "TqhZJeF" in RI && OI(), console.error(II[37] + II[38] + "post failed:", eI)
        }
      }
    })();
    var hQ = sI(44325);
    const IT = 1e3 * hQ.b.seatReservationSeconds - 3e3;
    class RT {
      constructor(II) {
        var RI, sI, WI, QI;
        let TI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (RI = TI.wallNow) && void 0 !== RI ? RI : Date.now, this.monoNow = null !== (sI = TI.monoNow) && void 0 !== sI ? sI : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (WI = TI.sleep) && void 0 !== WI ? WI : yR.b, this.follow = new PR.e(TI.signal);
        const eI = null !== (QI = TI.fetch) && void 0 !== QI ? QI : fetch;
        this.seat = (0, OW.i)(II.endpoint, II.roomName, II.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (II, RI) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), eI(II, RI)),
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
      async take(II) {
        if ("rematched" === this.use) return;
        (0, PR.z)(II);
        const RI = "pending" !== this.request,
          sI = () => {
            this.abort((0, PR.i)(II))
          };
        let WI;
        null === II || void 0 === II || II.addEventListener("abort", sI, {
          once: !0
        });
        try {
          WI = await this.seat
        } catch (QI) {
          if ((0, PR.z)(II), !RI) throw QI;
          return void(this.use = "lost")
        } finally {
          null === II || void 0 === II || II.removeEventListener("abort", sI)
        }
        if ((0, PR.z)(II), !(this.ageMs() > IT)) return this.use = "taken", WI;
        this.use = "renewed"
      }
      async reserveInstead(II, RI) {
        try {
          return await II()
        } catch (sI) {
          const QI = this.holdLeftMs();
          if (!(sI instanceof RR.m) || sI.code !== WI.e.duplicateLobbyNameError.code || 0 === QI) throw sI;
          return await this.sleep(QI + 500, RI), II()
        }
      }
      release() {
        const {
          request: II,
          use: RI
        } = this, sI = this.holdsNoSeat();
        return this.abort(), "taken" === RI || sI ? null : {
          unused: "unused" === RI ? "abandoned" : RI,
          answered: "answered" === II,
          uB: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var II;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const RI = null !== (II = this.answeredAt) && void 0 !== II ? II : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          sI = Math.max(this.wallNow() - RI.wall, this.monoNow() - RI.mono);
        return Math.max(0, 1e3 * hQ.b.seatReservationSeconds - sI)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(II) {
        (0, PR.p)(this.follow.controller, II)
      }
    }
    var sT = sI(44391);
    const WT = new Uint8Array(0);
    class QT {
      constructor(II) {
        if (this.options = II, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === II.module) return this.stopped = !0, void II.fail("no wasm module for the meshing workers");
        II.loadWorkers().then((II => {
          if (this.stopped) return;
          const {
            count: RI
          } = II;
          this.workers = II;
          for (let sI = 0; sI < RI; sI++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let sI = 0; sI < RI; sI++) this.start(sI)
        }), (II => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", II))
        }))
      }
      take(II, RI, sI) {
        const WI = this.slots[RI];
        if (II === Zs.le.Retire) return void(WI && !WI.gone && (this.endWorker(RI), WI.started = !1, this.giveUp(RI, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const QI = null === WI || void 0 === WI ? void 0 : WI.worker;
        if (!QI || !WI.started) return;
        const TI = sI.byteLength;
        let eI = null;
        II === Zs.le.Mesh && WI.heapRetries > 0 && (WI.heapRetries--, eI = this.pooled(TI, !0)), eI ??= this.buffer(TI), new Uint8Array(eI, 0, TI).set(sI), QI.postMessage({
          type: "job",
          kind: II,
          bytes: eI,
          len: TI
        }, [eI])
      }
      takeFailedMeshJobs() {
        const II = this.failedJobs;
        return this.failedJobs = 0, II
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let II = 0; II < this.slots.length; II++) {
          const RI = this.slots[II];
          null !== RI.worker && (this.endWorker(II), RI.startsWithoutResult = 0, RI.trapsWithoutResult = 0, this.tellLost(II))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let II = 0; II < this.slots.length; II++) this.start(II)
        }
      }
      stop() {
        this.stopped = !0;
        for (const RI of this.slots) {
          var II;
          TT(RI), null === (II = RI.worker) || void 0 === II || II.terminate(), RI.worker = null, RI.started = !1
        }
      }
      start(II) {
        const RI = this.slots[II],
          {
            module: sI
          } = this.options,
          {
            workers: WI
          } = this;
        if (this.stopped || this.resting || RI.gone || null === sI || null === WI) return;
        if (RI.startsWithoutResult >= 3) return void this.giveUp(II, "failed to start 3 times in a row", "no meshing worker would start");
        let QI;
        RI.startsWithoutResult++;
        try {
          QI = WI.create()
        } catch (TI) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${II} did not start`, TI), void this.start(II)
        }
        RI.worker = QI, QI.onmessage = sI => {
          let {
            data: WI
          } = sI;
          RI.worker === QI && this.onReply(II, WI)
        }, QI.onmessageerror = () => {
          RI.worker === QI && this.lose(II, "a reply could not be read")
        }, QI.onerror = sI => {
          sI.preventDefault(), RI.worker === QI && this.lose(II, sI.message || "its script failed")
        };
        try {
          QI.postMessage({
            type: "start",
            module: sI,
            maxKeptLightStates: WI.maxKeptLightStates
          })
        } catch (TI) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${II} could not be sent the module`, TI), QI.terminate(), RI.worker = null, void this.start(II)
        }
        RI.watch = new sT.d(sT.b, (RI => {
          this.lose(II, (0, sT.h)(RI), (() => {
            this.options.onStartTimeout(RI)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(II, RI) {
        const sI = this.slots[II];
        switch (RI.type) {
          case "started":
            TT(sI), sI.started = !0, this.options.write(0, Zs.ke.WorkerStarted, 0, II, 0, WT);
            break;
          case "lost":
            this.lose(II, RI.reason);
            break;
          case "memory":
            var WI, QI;
            null === (WI = (QI = this.options).onMemoryStats) || void 0 === WI || WI.call(QI, II, RI.stats);
            break;
          case "result": {
            const WI = RI.status === Zs.yb.Trapped;
            if (0 !== RI.jobId) {
              if (WI) this.countFailedJob(RI.outOfMemory, "light_trap", RI.trap);
              else if (sI.startsWithoutResult = 0, sI.trapsWithoutResult = 0, RI.status === Zs.yb.Refused) {
                const sI = function(II) {
                  if (II.byteLength < 32) return "(no reason)";
                  const RI = new DataView(II.buffer, II.byteOffset, II.byteLength),
                    sI = Math.min(RI.getUint32(28, !0), II.byteLength - 28 - 4);
                  return (new TextDecoder).decode(II.subarray(32, 32 + sI)).slice(0, 200)
                }(new Uint8Array(RI.bytes, 0, RI.len));
                this.countFailedJob(is.c.test(sI), "light_refused_input", sI), this.logRefusal(II, sI)
              }
              RI.status === Zs.yb.HeapRefused && (sI.heapRetries = Math.min(sI.heapRetries + 1, 4), this.logHeapRefusal(II))
            }
            if (this.options.write(RI.jobId, Zs.ke.JobResult, RI.status, II, RI.workerUs, new Uint8Array(RI.bytes, 0, RI.len)), this.recycle(RI.bytes), RI.spare && this.recycle(RI.spare), !WI) break;
            if (sI.startsWithoutResult = 0, 0 === RI.jobId) {
              this.lose(II, `the tables trapped its wasm: ${RI.trap}`);
              break
            }
            sI.trapsWithoutResult++;
            const QI = sI.trapsWithoutResult > 6;
            sI.gone ||= QI, this.lose(II, `a job trapped its wasm: ${RI.trap}`), QI && this.giveUp(II, `trapped ${sI.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(II, RI, sI) {
        if (II) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(RI) || (this.faultsReported.add(RI), this.options.onLightFault(RI, sI));
        this.failedJobs++
      }
      logRefusal(II, RI) {
        var sI;
        !this.refusals.has(RI) && this.refusals.size >= 16 && (RI = "(other reasons)");
        const WI = (null !== (sI = this.refusals.get(RI)) && void 0 !== sI ? sI : 0) + 1;
        this.refusals.set(RI, WI), (0, zW.v)(WI) && console.warn(`[bloxd-wasm-client] meshing worker ${II} refused a chunk (${WI} so far for this reason): ${RI}`)
      }
      logHeapRefusal(II) {
        this.heapRefusals++, (0, zW.v)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${II} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(II, RI, sI) {
        const WI = this.slots[II];
        if (WI.gone = !0, WI.goneFor = {
            why: RI,
            failure: sI
          }, console.warn(`[bloxd-wasm-client] meshing worker ${II} ${RI}: giving up on it`), this.slots.every((II => II.gone))) {
          this.stop();
          const II = new Set(this.slots.map((II => {
              var RI;
              return null === (RI = II.goneFor) || void 0 === RI ? void 0 : RI.failure
            }))),
            RI = this.slots.map(((II, RI) => {
              var sI, WI;
              return `worker ${RI} ${null!==(sI=null===(WI=II.goneFor)||void 0===WI?void 0:WI.why)&&void 0!==sI?sI:"went"}`
            }));
          this.options.fail(1 === II.size ? sI : `no meshing worker is left (${RI.join(", ")})`)
        }
      }
      lose(II, RI, sI) {
        console.warn(`[bloxd-wasm-client] meshing worker ${II} was lost: ${RI}`), this.endWorker(II), this.stopped || (sI ? sI() : this.options.onWorkerLost(RI), this.tellLost(II), this.start(II))
      }
      endWorker(II) {
        var RI, sI, WI;
        const QI = this.slots[II];
        TT(QI), null === (RI = QI.worker) || void 0 === RI || RI.terminate(), QI.worker = null, QI.heapRetries = 0, null === (sI = (WI = this.options).onMemoryGone) || void 0 === sI || sI.call(WI, II)
      }
      tellLost(II) {
        const RI = this.slots[II];
        RI.started && (RI.started = !1, this.options.write(0, Zs.ke.WorkerLost, 0, II, 0, WT))
      }
      buffer(II) {
        var RI;
        return null !== (RI = this.pooled(II)) && void 0 !== RI ? RI : new ArrayBuffer(Math.max(16384, II))
      }
      pooled(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = -1;
        for (let QI = 0; QI < this.pool.length; QI++) {
          const WI = this.pool[QI].byteLength;
          WI >= II && (sI < 0 || (RI ? WI > this.pool[sI].byteLength : WI < this.pool[sI].byteLength)) && (sI = QI)
        }
        if (sI < 0) return null;
        const WI = this.pool[sI];
        return this.pool[sI] = this.pool[this.pool.length - 1], this.pool.pop(), WI
      }
      recycle(II) {
        this.pool.length < 4 * this.slots.length && II.byteLength > 0 && II.byteLength <= 1048576 && this.pool.push(II)
      }
    }

    function TT(II) {
      var RI;
      null === (RI = II.watch) || void 0 === RI || RI.cancel(), II.watch = null
    }
    var eT = sI(39172),
      gT = sI(39191),
      MT = sI(44398),
      OT = sI(44407),
      lT = (sI(39229), sI(38959)),
      AT = sI(44411),
      cT = sI(39290);

    function zT(II) {
      const RI = new Uint8Array(II.length >> 2);
      for (let sI = 0; sI < RI.length; sI++) RI[sI] = II[4 * sI + 3];
      return RI
    }
    async function JT(II) {
      const RI = await (0, AT.j)(II);
      try {
        const {
          width: II,
          height: sI,
          pixels: WI
        } = (0, cT.o)(RI);
        return {
          width: II,
          height: sI,
          alpha: zT(WI)
        }
      } finally {
        RI.close()
      }
    }
    class qT {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JT;
        this.session = II, this.sources = RI, this.warn = sI, this.load = WI, this.nextPoll = 0, this.pJ = !1, this.warned = new Set
      }
      drain(II) {
        if (II < this.nextPoll) return;
        this.nextPoll = II + 250;
        const RI = this.session.sunShadowWantedTextures();
        if (RI)
          for (let sI = 0; sI + 1 < RI.length; sI += 2) this.hand(RI[sI], RI[sI + 1]);
        for (const sI of this.session.takeSunShadowWarnings()) this.warn(sI)
      }
      dispose() {
        this.pJ = !0
      }
      async hand(II, RI) {
        var sI, WI, QI, TI, eI;
        let gI, MI = null;
        try {
          if (MI = await this.sources.blockImageUrl(II), null === MI) throw new Error(`block image ${II} has no URL`);
          gI = await this.load(MI)
        } catch (lI) {
          var OI;
          const RI = null !== (OI = MI) && void 0 !== OI ? OI : `block image ${II}`;
          this.warned.has(RI) || (this.warned.add(RI), this.warn(`sun shadow plane texture ${RI} didn't load: its blocks cast no shadow`, lI))
        }
        this.pJ || this.session.setSunShadowTexture(II, RI, null !== (sI = null === (WI = gI) || void 0 === WI ? void 0 : WI.width) && void 0 !== sI ? sI : 0, null !== (QI = null === (TI = gI) || void 0 === TI ? void 0 : TI.height) && void 0 !== QI ? QI : 0, null === (eI = gI) || void 0 === eI ? void 0 : eI.alpha)
      }
    }
    var XT = sI(39083),
      wT = sI(39275),
      ET = sI(44417),
      kT = sI(44419),
      bT = sI(39277),
      xT = sI(39286),
      ST = sI(36669),
      HT = sI(36454),
      pT = sI(44430);
    const vT = 8192,
      KT = new Set;
    const rT = new Set([...HT.c, "sceneDownload"]);
    var dT = sI(39115),
      jT = sI(44305);
    const nT = [1e3, 4e3],
      ZT = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function LT(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZT,
        sI = 0,
        WI = !1,
        QI = null,
        TI = () => {};
      const eI = () => {
        const RI = new AbortController;
        QI = RI, II.showScreen(RI.signal).then((II => {
          RI.signal.aborted || (QI === RI && (QI = null), WI ||= !II, TI())
        }))
      };
      let gI = 0;
      try {
        for (; gI < RI.length;) {
          null === QI && eI();
          const MI = new AbortController;
          if (TI = () => {
              MI.abort()
            }, await II.sleep(RI[gI], MI.signal), WI) return {
            picked: null,
            tries: sI,
            gaveUp: !1
          };
          MI.signal.aborted || gI++, sI++;
          const OI = await II.repick();
          if (WI) return {
            picked: null,
            tries: sI,
            gaveUp: !1
          };
          if (null !== OI) return {
            picked: OI,
            tries: sI,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: sI,
          gaveUp: !0
        }
      } finally {
        (() => {
          var II;
          null === (II = QI) || void 0 === II || II.abort(), QI = null
        })()
      }
    }
    var CT = sI(44433);
    const FT = new Uint8Array(0);
    let iT = null;

    function mT(II) {
      return {
        aux: Zs.pc.AdStart | (II ? Zs.pc.PreventMovement : 0),
        payload: FT
      }
    }
    var VT = sI(36423),
      DT = sI(4649),
      BT = sI(357);
    const tT = "__bloxdSceneCapture";
    var fT = sI(44442);
    class YT {
      constructor(II) {
        var RI, sI;
        this.host = II, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((II => {
          this.landRequest = II
        })), this.follow = II => {
          let RI = II;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const II = null === this.requested && null !== RI;
            var sI;
            II && (null === (sI = RI) || void 0 === sI || sI(null));
            const WI = await this.landing;
            var QI;
            null === WI && II || (null === (QI = RI) || void 0 === QI || QI(WI))
          })), () => {
            RI = null
          }
        }, this.startRead = (sI = II.store, sI.keys().then((II => ({
          own: II.includes(kW.d),
          oneShot: II.includes(kW.e)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((II => {
          let {
            own: RI,
            oneShot: sI
          } = II;
          this.oneShotStored = sI, (RI || sI) && this.request()
        })), this.channel = (null !== (RI = II.openChannel) && void 0 !== RI ? RI : kW.n)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var II;
        if (null !== this.requested) return this.requested;
        null === (II = this.channel) || void 0 === II || II.close(), this.channel = null;
        const RI = this.oneShotStored;
        return this.requested = function(II, RI, sI) {
          return new Promise((RI => {
            RI(II())
          })).catch((II => (null !== RI && (0, kW.j)(RI), sI(II), null)))
        }((() => this.host.load(RI).then((II => (II.setGamePackConfirm(this.confirm), this.landed = II, II)))), RI ? this.host.store : null, this.host.cA), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var II;
          return null !== (II = this.requested) && void 0 !== II ? II : null
        }))
      }
      setGamePackConfirm(II) {
        var RI;
        this.confirm = II, null === (RI = this.landed) || void 0 === RI || RI.setGamePackConfirm(II)
      }
    }
    var UT = sI(38970),
      GT = sI(39163),
      uT = sI(6013),
      NT = sI(39416),
      aT = sI(41113);
    const oT = Ls.bb + 1,
      PT = 4096 * oT;
    class yT {
      constructor(II, RI) {
        this.log = II, this.take = RI, this.GO = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(II, RI) {
        const sI = this.take();
        sI.length >= Ls.$ && sI[0] > 0 && (0, UW.o)("remesh", `${sI[0]} core records lost to a full log`);
        const WI = this.GO;
        for (let QI = Ls.$; QI + Ls.bb <= sI.length; QI += Ls.bb) {
          for (let II = QI; II < QI + Ls.bb; II++) WI.push(sI[II]);
          WI.push(II)
        }
        if (RI || !(WI.length < PT)) {
          for (let RI = 0; RI < WI.length; RI += oT) this.feed(RI, II);
          WI.length = 0, RI && this.log.frame(II)
        }
      }
      feed(II, RI) {
        var sI;
        const WI = this.GO,
          QI = (0, aT.d)(WI[II + 1], WI[II + 2], WI[II + 3]),
          TI = WI[II + 4],
          eI = WI[II + Ls.bb];
        switch (WI[II]) {
          case Ls.Fb.Edit:
            this.log.edit(QI, eI);
            break;
          case Ls.Fb.Sent:
            this.latest.set(QI, TI), this.log.sent(QI, TI, WI[II + 5], WI[II + 6], WI[II + 7], null !== (sI = this.unshown.get(QI)) && void 0 !== sI ? sI : aT.c, eI);
            break;
          case Ls.Fb.Done: {
            this.log.received(TI, WI[II + 5] / 1e3, eI);
            const RI = this.unshown.get(QI);
            void 0 === RI ? this.unshown.set(QI, [TI]) : RI.push(TI);
            break
          }
          case Ls.Fb.Failed: {
            const II = this.latest.get(QI);
            void 0 !== II && II !== TI ? this.log.reassign(QI, TI, II) : this.log.failed(TI), this.ended(QI, TI);
            break
          }
          case Ls.Fb.Shown:
            this.log.applied(QI, TI, RI), this.ended(QI, TI);
            break;
          case Ls.Fb.Replaced:
            this.log.reassign(QI, TI, WI[II + 5]), this.ended(QI, TI);
            break;
          case Ls.Fb.Emptied:
            this.log.emptied(QI, RI);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${WI[II]}`)
        }
      }
      ended(II, RI) {
        this.latest.get(II) === RI && this.latest.delete(II);
        const sI = this.unshown.get(II);
        if (void 0 === sI) return;
        const WI = sI.indexOf(RI);
        WI >= 0 && sI.splice(WI, 1), 0 === sI.length && this.unshown.delete(II)
      }
    }
    let hT = null;
    var Ie = sI(5170),
      Re = sI(43059);
    const se = "its script failed",
      We = "the block and item tables did not load",
      Qe = new Uint8Array(0);
    class Te {
      constructor(II) {
        this.options = II, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.GO = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== II.module ? II.write(0, Zs.ke.WorldgenStarted, 0, 0, Qe) : this.giveUp()
      }
      take(II, RI) {
        if (!(this.gone || null === this.worker && null === this.GO))
          if (II === Zs.le.WorldgenSeed) {
            const II = 0 === RI.byteLength ? null : this.options.decodeSettings(RI);
            null === II ? this.release() : function(II, RI) {
              if ((null === II || void 0 === II ? void 0 : II.byteLength) !== RI.byteLength) return !1;
              for (let sI = 0; sI < II.byteLength; sI++)
                if (II[sI] !== RI[sI]) return !1;
              return !0
            }(this.seed, RI) || (this.seed = RI.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: II
            }, []), null !== II ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (II === Zs.le.Generate) {
          var sI;
          const II = new DataView(RI.buffer, RI.byteOffset, Zs.fe),
            WI = null !== (sI = this.pool.pop()) && void 0 !== sI ? sI : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: II.getUint32(0, !0),
            x: II.getInt32(4, !0),
            y: II.getInt32(8, !0),
            z: II.getInt32(12, !0),
            bytes: WI
          }, [WI])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Zs.ke.WorldgenStarted, 0, 0, Qe)))
      }
      stop() {
        var II;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (II = this.worker) || void 0 === II || II.terminate(), this.worker = null
      }
      post(II, RI) {
        var sI;
        null !== this.GO ? this.GO.push({
          message: II,
          transfer: RI
        }) : null === (sI = this.worker) || void 0 === sI || sI.postMessage(II, RI)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.GO ??= [])
      }
      endWorker() {
        var II, RI, sI;
        this.endWatch(), null === (II = this.worker) || void 0 === II || II.terminate(), this.worker = null, null === (RI = (sI = this.options).onMemoryGone) || void 0 === RI || RI.call(sI)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((II => {
          this.createWorker = II, this.wanted && this.start()
        }), (II => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(II))
        })))
      }
      start() {
        const {
          module: II
        } = this.options, RI = this.createWorker;
        if (this.gone || null === II || null === RI) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let sI;
        this.startsWithoutResult++;
        try {
          sI = RI()
        } catch (QI) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", QI), this.lastLoss = `it did not start (${String(QI)})`, void this.start()
        }
        this.worker = sI, sI.onmessage = II => {
          let {
            data: RI
          } = II;
          this.worker === sI && this.onReply(sI, RI)
        }, sI.onerror = II => {
          II.preventDefault(), this.worker === sI && this.lose(II.message || se)
        };
        try {
          sI.postMessage({
            type: "start",
            module: II,
            kA: WI.i.kA
          })
        } catch (QI) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", QI), this.lastLoss = `it could not be sent the module (${String(QI)})`, sI.terminate(), this.worker = null, void this.start()
        }
        this.watch = new sT.d(sT.c, (II => {
          this.lose((0, sT.h)(II), (() => {
            this.options.onStartTimeout(II)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(II, RI) {
        switch (RI.type) {
          case "started": {
            this.endWatch();
            const RI = this.GO;
            if (null === RI) {
              this.coreWaits = !1, this.options.write(0, Zs.ke.WorldgenStarted, 0, 0, Qe);
              break
            }
            this.GO = null;
            for (const {
                message: sI,
                transfer: WI
              }
              of RI) II.postMessage(sI, WI);
            break
          }
          case "lost":
            this.lose(RI.reason);
            break;
          case "memory":
            var sI, WI;
            null === (sI = (WI = this.options).onMemoryStats) || void 0 === sI || sI.call(WI, RI.stats);
            break;
          case "result":
            this.generated = !0, RI.status !== Zs.yb.Trapped && (this.startsWithoutResult = 0), this.options.write(RI.ticket, Zs.ke.WorldgenResult, RI.status, RI.workerUs, new Uint8Array(RI.bytes, 0, RI.len)), this.recycle(RI.bytes), RI.spare && this.recycle(RI.spare)
        }
      }
      lose(II, RI) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${II}`), this.lastLoss = II, this.endWorker(), this.gone || (RI ? RI() : this.options.onWorkerLost(II, this.generated), this.dropHeld(), this.GO = null, this.options.write(0, Zs.ke.WorldgenLost, Zs.oe.Lost, 0, Qe), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Zs.ke.WorldgenLost, Zs.oe.Gone, 0, Qe)
      }
      endWatch() {
        var II;
        null === (II = this.watch) || void 0 === II || II.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.GO) {
          for (const {
              message: II
            }
            of this.GO) "generate" === II.type && this.recycle(II.bytes);
          this.GO.length = 0
        }
      }
      recycle(II) {
        this.pool.length < 16 && II.byteLength > 0 && II.byteLength <= 16384 && this.pool.push(II)
      }
    }
    var ee = sI(40912),
      ge = sI(64),
      Me = sI(2896),
      Oe = sI(44273),
      le = sI(44450),
      Ae = sI(39238);
    const ce = /[(@\s]([^\s(@]+)$/,
      ze = /:\d/;

    function Je(II, RI) {
      for (let sI = 0; sI + RI.length <= II.length; sI++) {
        let WI = 0;
        for (; WI < RI.length && II[sI + WI] === RI[WI];) WI++;
        if (WI === RI.length) return sI
      }
      return -1
    }

    function qe(II) {
      return "(" === II || ")" === II || "@" === II || "," === II || " " === II || "\t" === II
    }

    function Xe(II, RI) {
      let sI = RI;
      for (; sI > 0 && !qe(II[sI - 1]);) sI--;
      let WI = RI;
      for (; WI < II.length && !qe(II[WI]);) WI++;
      let QI = "";
      for (let TI = sI; TI < WI; TI++) QI += II[TI];
      return QI
    }
    const we = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      Ee = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      ke = ".user.js";
    const be = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function xe(II, RI) {
      let sI = "";
      for (let WI = RI.index + RI[0].length; WI < II.length; WI++) sI += II[WI];
      return sI
    }

    function Se(II, RI) {
      if (function(II, RI) {
          const sI = "blob:",
            WI = RI.index - 5;
          let QI = 0;
          for (; WI >= 0 && QI < 5 && II[WI + QI] === sI[QI];) QI++;
          return 5 === QI
        }(II, RI)) return "blob:" + ge.b;
      const sI = (0, NQ.o)(NQ.$, be, [xe(II, RI)]);
      return ge.b + (null === sI ? "" : sI[1])
    }

    function He(II, RI) {
      if (0 === Je(RI[0], ge.b)) return Se(II, RI);
      let sI = 0;
      for (; sI < we.length && we[sI].origin !== RI[0];) sI++;
      if (sI === we.length) return RI[0];
      const WI = (0, NQ.o)(NQ.$, Ee, [xe(II, RI)]),
        QI = null === WI ? "" : function(II) {
          let RI = II.length,
            sI = 0;
          for (; sI < 8 && RI > 8 && II[RI - 8 + sI] === ke[sI];) sI++;
          8 === sI && (RI -= 8);
          let WI = "",
            QI = !1;
          for (let TI = 0; TI < RI; TI++) {
            let RI = II[TI];
            "+" === RI ? RI = " " : "%" === RI && (RI = "2" === II[TI + 1] && "0" === II[TI + 2] ? " " : "_", TI += 2), -1 !== Je("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", RI) ? (WI += RI, QI = !1) : QI || (WI += "_", QI = !0)
          }
          return WI
        }(WI[1]);
      return "" === QI ? RI[0] : we[sI].tag + " " + QI
    }

    function pe(II, RI) {
      var sI;
      const WI = /[^\n]+/g,
        QI = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        TI = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let eI = null,
        gI = null,
        MI = (0, NQ.o)(NQ.$, WI, [II]);
      for (; null !== MI;) {
        const sI = (0, NQ.o)(NQ.$, QI, [MI[0]]),
          OI = null === RI ? -1 : Je(MI[0], RI);
        if (-1 !== OI) {
          if (null !== sI) return He(MI[0], sI);
          const II = Xe(MI[0], OI),
            RI = (0, NQ.o)(NQ.$, ce, [MI[0]]),
            WI = null !== (0, NQ.o)(NQ.$, ze, [II]) ? II : null === RI ? null : RI[1],
            QI = null === WI ? null : (0, NQ.o)(NQ.$, TI, [WI]);
          if (null !== QI && "" !== QI[1]) return QI[1]
        }
        null !== sI && (null === eI ? eI = sI[0] : null === gI && sI[0] !== eI && (gI = 0 === Je(sI[0], ge.b) ? Se(MI[0], sI) : sI[0])), MI = (0, NQ.o)(NQ.$, WI, [II])
      }
      return null !== (sI = gI) && void 0 !== sI ? sI : null === eI ? "none" : "own"
    }
    const ve = /:(\d+):(\d+)\)?$/;

    function Ke(II, RI) {
      const sI = (0, NQ.o)(NQ.$, ve, [RI]);
      return null === sI ? II : II + ":" + sI[1] + ":" + sI[2]
    }

    function re(II) {
      const RI = /[^\n]+/g,
        sI = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let WI = null,
        QI = "",
        TI = !1,
        eI = (0, NQ.o)(NQ.$, RI, [II]);
      for (; null !== eI;) {
        const gI = (0, NQ.o)(NQ.$, sI, [eI[0]]),
          MI = null === gI ? (0, NQ.o)(NQ.$, ce, [eI[0]]) : null,
          OI = null !== MI && null !== (0, NQ.o)(NQ.$, ze, [MI[1]]) && 0 !== Je(MI[1], "wasm:") ? MI[1] : null;
        if (null === WI) null !== gI ? (WI = gI[2], QI = gI[4]) : null !== OI && (WI = "");
        else if (null !== gI) {
          if (TI = !0, "" !== gI[1]) return {
            reader: "inline",
            frame: Ke("blob", eI[0])
          };
          if (gI[2] !== WI) {
            const II = "moz-extension" === gI[3] || "safari-web-extension" === gI[3];
            let RI = "";
            for (let sI = 0; sI < gI[5].length && sI < 20; sI++) RI += gI[5][sI];
            return {
              reader: II ? gI[3] : gI[2],
              frame: Ke("" === RI ? "-" : RI, eI[0])
            }
          }
          if (gI[4] !== QI) return {
            reader: "inline",
            frame: Ke("inline", eI[0])
          }
        } else if (null !== OI) {
          const II = -1 !== Je(eI[0], "userscript") || -1 !== Je(eI[0], ".user.js");
          return {
            reader: II ? "userscript" : "inline",
            frame: Ke(II ? "userscript" : "eval", eI[0])
          }
        }
        eI = (0, NQ.o)(NQ.$, RI, [II])
      }
      const gI = TI ? "own" : "unknown";
      return {
        reader: gI,
        frame: gI
      }
    }
    const de = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function je(II) {
      let RI = "",
        sI = 0,
        WI = 0;
      for (let QI = 0; QI <= II.length; QI++)
        if (QI === II.length || "\n" === II[QI]) {
          let TI = "";
          for (let RI = WI; RI < QI; RI++) TI += II[RI];
          if (1 === sI && null !== (0, NQ.o)(NQ.$, de, [TI])) {
            WI = QI + 1;
            continue
          }
          1 === sI ? sI = 2 : 0 === sI && -1 !== Je(TI, "://") && (sI = 1), RI += TI + "\n", WI = QI + 1
        } return RI
    }

    function ne(II) {
      if ("string" !== typeof II || 0 === II.length) return "-";
      let RI = 2166136261;
      const sI = II.length < 4096 ? II.length : 4096;
      for (let QI = 0; QI <= sI; QI++) RI ^= QI === sI ? II.length : (0, NQ.o)(NQ.kb, II, [QI]), RI = RI + (RI << 1) + (RI << 4) + (RI << 7) + (RI << 8) + (RI << 24) >>> 0;
      let WI = "";
      for (let QI = 28; QI >= 0; QI -= 4) WI += "0123456789abcdef" [RI >>> QI & 15];
      return WI
    }
    const Ze = (II, RI) => II.includes(RI),
      Le = II => {
        try {
          return II()
        } catch {
          return !1
        }
      },
      Ce = -1,
      Fe = II => {
        try {
          return II()
        } catch {
          return Ce
        }
      };

    function ie(II, RI) {
      return {
        probe: (sI, WI, QI) => {
          try {
            return ((sI, WI, QI) => {
              switch (sI) {
                case Zs.Hc.StackCheck:
                  return RI.stackCheck() ? 1 : 0;
                case Zs.Hc.ConfirmMesh:
                  return RI.confirmMesh();
                case Zs.Hc.IndexPassReplaced:
                  return RI.indexPassReplaced() ? 1 : 0;
                case Zs.Hc.ProductSubChanged:
                  return RI.productSubChanged() ? 1 : 0;
                case Zs.Hc.RenderStatus:
                  return RI.pe();
                case Zs.Hc.Held:
                  return RI.GO();
                case Zs.Hc.PlayerKilledSubs:
                  return RI.playerKilledSubs();
                case Zs.gb: {
                  const sI = RI.getComplete();
                  return null === sI ? 0 : (0, NQ.o)(NQ.z, NQ.nb, [sI, new NQ.e((0, NQ.M)(II()), WI, QI)]).written
                }
                default:
                  return 0
              }
            })(sI, WI, QI)
          } catch {
            return Zs.wc
          }
        }
      }
    }
    class me {
      constructor(II) {
        this.write = II, this.flagsWritten = 0, this.written = (0, NQ.q)(null)
      }
      nA(II) {
        let {
          flags: RI,
          values: sI
        } = II;
        for (let WI = 0; WI < sI.length; WI++) this.value(sI[WI][0], sI[WI][1]);
        this.setFlags(RI | Zs.d.Ready)
      }
      value(II, RI) {
        this.written[II] !== RI && this.write(II, RI, 0) && (this.written[II] = RI)
      }
      setFlags(II) {
        const RI = II & ~this.flagsWritten;
        0 !== RI && this.write(Zs.g.Flags, RI, RI) && (this.flagsWritten |= RI)
      }
      originStackHit() {
        return this.write(Zs.g.Flags, Zs.d.OriginStackHit, Zs.d.OriginStackHit)
      }
    }
    const Ve = {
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
      De = 1e3;
    let Be;
    const te = [!1, "length", 1, 2, void 0, null, 3, 0, "s", "c3RhY2", "cw==", "a", 1e5, "b", 4, 230, 61, "c", 112, !0, 218, "string", "d", 232, 5, "f", 56, 94, 44, 154, "k", 9, 38, "stack", "name", 33, 35, 37, 240, "Q", ".", 7, 237, 46, 60, "s=", 100, "q", 86, 49, 90, 6, 123, 133, 219, "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "': ", 33554432, 67108864, 95, 236, 238, "e", 40, "o", 99, 156, 228, 224, 199, 211, 212, 243, "g", 13, 138, "h", 126, "functi", "on", 39, 148, 89, 128, 163, 10, 132, "protot", "ype", "decode", "i", "I=", "eTR5bm", "v", 170, "t", "r", "H", "Sd", "chEven", "dispat", "now", 198, "confir", "mMesh", "produc", "p", "player", "Killed", "number", 65535, "toString", "get", "m", "mb", 192, "B", "None", 151, 11, "En", "tOverw", "ritten", "plete"];

    function fe() {}

    function Ye() {
      Ye = function() {}
    }
    Be = function(II) {
      let RI = arguments[te[1]] > te[2] && arguments[te[2]] !== te[4] ? arguments[te[2]] : () => te[5],
        sI = arguments[te[1]] > te[3] && arguments[te[3]] !== te[4] ? arguments[te[3]] : te[5],
        WI = arguments[te[1]] > te[6] && arguments[te[6]] !== te[4] ? arguments[te[6]] : "";
      const QI = window,
        TI = (0, NQ[te[8]])("RXJyb3" + te[92]),
        eI = (0, NQ[te[8]])(te[9] + te[45]),
        gI = (0, NQ[te[8]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        OI = (0, NQ[te[8]])(te[9] + "tUcmFjZUxpbWl0"),
        lI = (0, NQ[te[8]])("bmF0aXZl"),
        AI = [(0, NQ[te[8]])("bWFpbi5qcw=="), (0, NQ[te[8]])("aW5kZXguanM="), (0, NQ[te[8]])("dXNlcnNjcmlwdA=="), (0, NQ[te[8]])("Y29udGVudC5q" + te[10]), (0, NQ[te[8]])("b3B0aW9ucy5q" + te[10]), (0, NQ[te[8]])("cG9wdXAuanM="), (0, NQ[te[8]])("LnVzZXIuanM="), (0, NQ[te[8]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        cI = function(II) {
          "BumazD" in fe && function(...II) {
            II[te[1]] = te[7]
          }();
          let RI = arguments[te[1]] > te[2] && arguments[te[2]] !== te[4] ? arguments[te[2]] : te[0];
          const sI = QI[TI],
            WI = sI;
          try {
            WI[OI] < te[12] && (WI[OI] = te[12])
          } catch {
            return te[5]
          }
          let MI = "string" === typeof(lI = (new sI)[eI]) ? lI : `${lI}`;
          var lI;
          const cI = {},
            zI = WI[gI];
          typeof zI === te[79] + te[80] && (0, NQ[te[65]])(zI, sI, [cI]);
          let JI = cI[eI];
          if (RI) {
            function XI(...II) {
              Ye(II[te[1]] = te[7], II[te[20]] = function(...RI) {
                return Ye(RI[te[1]] = te[2], RI[te[11]] = []), (RI[te[7]] === te[2] || RI[te[7]] >= te[14]) && II[te[13]](RI[te[11]], [], RI[te[7]], te[7]), RI[te[11]]
              }, II[te[13]] = function(...RI) {
                for (RI[te[1]] = te[14], RI[te[14]] = RI[te[6]]; RI[te[14]] < RI[te[3]]; RI[te[14]]++) {
                  if (RI[te[2]].length !== RI[te[14]]) return;
                  for (RI[te[13]] = te[7]; RI[te[13]] < RI[te[3]]; RI[te[13]]++) II[te[17]](RI[te[2]], [RI[te[14]], RI[te[13]]]) && (Ye(RI[te[2]].push([RI[te[14]], RI[te[13]]]), II[te[13]](RI[te[7]], RI[te[2]], RI[te[3]], RI[te[14]] + te[2])), RI[te[2]].length === RI[te[3]] && RI[te[7]].push(II[te[6]](RI[te[2]])), RI[te[2]].pop())
                }
              }, II[te[6]] = function(...II) {
                for (Ye(II[te[1]] = te[2], II[te[2]] = [], II[te[3]] = II[te[7]].length), II[te[15]] = te[7]; II[te[15]] < II[te[3]]; II[te[15]]++)
                  for (II[te[2]][II[te[15]]] = "", II[te[16]] = te[7]; II[te[16]] < II[te[3]]; II[te[16]]++) II[te[2]][II[te[15]]] += II[te[7]][II[te[15]]][te[2]] === II[te[16]] ? te[39] : te[40];
                return II[te[2]]
              }, II[te[17]] = function(...II) {
                for (Ye(II[te[1]] = te[3], II[-te[18]] = II[te[7]].length), II[te[13]] = te[7]; II[te[13]] < II[-te[18]]; II[te[13]]++) {
                  if (II[te[7]][II[te[13]]][te[7]] === II[te[2]][te[7]] || II[te[7]][II[te[13]]][te[2]] === II[te[2]][te[2]]) return te[0];
                  if (Math.abs((II[te[7]][II[te[13]]][te[7]] - II[te[2]][te[7]]) / (II[te[7]][II[te[13]]][te[2]] - II[te[2]][te[2]])) === te[2]) return te[0]
                }
                return te[19]
              }, console.log(II[te[20]]))
            }
            if ("wTVb89" in fe && XI(), MI = (0, ge[te[25]])(MI), typeof JI === te[21]) {
              function wI(...II) {
                Ye(II[te[1]] = te[7], II[te[13]] = function(...II) {
                  for (Ye(II[te[1]] = te[2], II[te[2]] = II[te[7]].length, II[te[23]] = [], II[te[6]] = te[7]), II[te[22]] = te[7]; II[te[22]] < II[te[2]]; II[te[22]]++) II[te[23]].push(II[te[22]] !== te[7] && II[te[7]][II[te[22]]] > II[te[7]][II[te[22]] - te[2]] ? II[te[23]][II[te[22]] - te[2]] + te[2] : te[2]);
                  for (II[te[24]] = II[te[2]] - te[2]; II[te[24]] >= te[7]; II[te[24]]--) II[te[24]] !== II[te[2]] - te[2] && II[te[7]][II[te[24]]] > II[te[7]][II[te[24]] + te[2]] && (II[te[23]][II[te[24]]] = Math.max(II[te[23]][II[te[24]]], II[te[23]][II[te[24]] + te[2]] + te[2])), II[te[6]] += II[te[23]][II[te[24]]];
                  return II[te[6]]
                }, console.log(II[te[13]]))
              }
              "n4LSOiJ" in fe && wI(), JI = (0, ge[te[25]])(JI)
            }
          }
          const qI = II ? AI[te[1]] : AI[te[1]] - te[2];
          for (let EI = te[7]; EI < qI; EI++) {
            if (Ze(MI, AI[EI])) {
              function kI(...II) {
                Ye(II[te[1]] = te[7], II[te[22]] = function(...II) {
                  if (Ye(II[te[1]] = te[2], II[te[11]] = II[te[7]].length), II[te[11]] < te[3]) return te[7];
                  if (Ye(II[-te[26]] = Math.max(...II[te[7]]), II[te[17]] = Math.min(...II[te[7]])), II[-te[26]] === II[te[17]]) return te[7];
                  for (Ye(II[te[14]] = Array(II[te[11]] - te[2]).fill(Number.MAX_SAFE_INTEGER), II[-te[29]] = Array(II[te[11]] - te[2]).fill(Number.MIN_SAFE_INTEGER), II[te[25]] = Math.ceil((II[-te[26]] - II[te[17]]) / (II[te[11]] - te[2])), II[-te[28]] = te[7]), II[te[27]] = te[7]; II[te[27]] < II[te[11]]; II[te[27]]++) II[te[7]][II[te[27]]] !== II[te[17]] && II[te[7]][II[te[27]]] !== II[-te[26]] && Ye(II[-te[28]] = Math.floor((II[te[7]][II[te[27]]] - II[te[17]]) / II[te[25]]), II[te[14]][II[-te[28]]] = Math.min(II[te[14]][II[-te[28]]], II[te[7]][II[te[27]]]), II[-te[29]][II[-te[28]]] = Math.max(II[-te[29]][II[-te[28]]], II[te[7]][II[te[27]]]));
                  for (Ye(II[te[31]] = Number.MIN_SAFE_INTEGER, II[te[32]] = II[te[17]]), II[te[30]] = te[7]; II[te[30]] < II[te[11]] - te[2]; II[te[30]]++) II[te[14]][II[te[30]]] === Number.MAX_SAFE_INTEGER && II[-te[29]][II[te[30]]] === Number.MIN_SAFE_INTEGER || Ye(II[te[31]] = Math.max(II[te[31]], II[te[14]][II[te[30]]] - II[te[32]]), II[te[32]] = II[-te[29]][II[te[30]]]);
                  return II[te[31]] = Math.max(II[te[31]], II[-te[26]] - II[te[32]]), II[te[31]]
                }, console.log(II[te[22]]))
              }
              return "NKFU8S" + te[117] in fe && kI(), {
                [te[33]]: MI,
                [te[34]]: AI[EI]
              }
            }
            if (typeof JI === te[21] && Ze(JI, AI[EI])) return {
              [te[33]]: JI,
              [te[34]]: AI[EI]
            }
          }
          return te[5]
        },
        zI = function(II) {
          return cI(II, arguments[te[1]] > te[2] && arguments[te[2]] !== te[4] ? arguments[te[2]] : te[0]) !== te[5]
        };
      let JI = te[5],
        qI = te[5],
        XI = te[5],
        wI = te[5],
        EI = te[5],
        kI = te[5];
      const bI = (...II) => {
        II[te[1]] = te[2], "C934VD" in fe && function(...II) {
          Ye(II[te[1]] = te[7], II[te[11]] = function(...RI) {
            return Ye(RI[te[1]] = te[2], RI[te[2]] = []), (RI[te[7]] === te[2] || RI[te[7]] >= te[14]) && II[te[2]](RI[te[2]], [], RI[te[7]], te[7]), RI[te[2]]
          }, II[te[2]] = function(...RI) {
            for (RI[te[1]] = te[14], RI[-te[35]] = RI[te[6]]; RI[-te[35]] < RI[te[3]]; RI[-te[35]]++) {
              if (RI[te[2]].length !== RI[-te[35]]) return;
              for (RI[-te[36]] = te[7]; RI[-te[36]] < RI[te[3]]; RI[-te[36]]++) II[te[17]](RI[te[2]], [RI[-te[35]], RI[-te[36]]]) && (Ye(RI[te[2]].push([RI[-te[35]], RI[-te[36]]]), II[te[2]](RI[te[7]], RI[te[2]], RI[te[3]], RI[-te[35]] + te[2])), RI[te[2]].length === RI[te[3]] && RI[te[7]].push(II[te[22]](RI[te[2]])), RI[te[2]].pop())
            }
          }, II[te[22]] = function(...II) {
            for (Ye(II[te[1]] = te[2], II[-te[38]] = [], II[-te[37]] = II[te[7]].length), II[te[17]] = te[7]; II[te[17]] < II[-te[37]]; II[te[17]]++)
              for (II[-te[38]][II[te[17]]] = "", II[te[22]] = te[7]; II[te[22]] < II[-te[37]]; II[te[22]]++) II[-te[38]][II[te[17]]] += II[te[7]][II[te[17]]][te[2]] === II[te[22]] ? te[39] : te[40];
            return II[-te[38]]
          }, II[te[17]] = function(...II) {
            for (Ye(II[te[1]] = te[3], II[te[3]] = II[te[7]].length), II[te[13]] = te[7]; II[te[13]] < II[te[3]]; II[te[13]]++) {
              if (II[te[7]][II[te[13]]][te[7]] === II[te[2]][te[7]] || II[te[7]][II[te[13]]][te[2]] === II[te[2]][te[2]]) return te[0];
              if (Math.abs((II[te[7]][II[te[13]]][te[7]] - II[te[2]][te[7]]) / (II[te[7]][II[te[13]]][te[2]] - II[te[2]][te[2]])) === te[2]) return te[0]
            }
            return te[19]
          }, console.log(II[te[11]]))
        }();
        try {
          return II[te[7]]()
        } catch {
          function RI(...II) {
            Ye(II[te[1]] = te[7], II[te[42]] = function(...RI) {
              return Ye(RI[te[1]] = te[3], RI[te[11]] = [], RI[te[6]] = RI[te[7]].length, RI[te[7]].sort(((II, RI) => II - RI)), II[te[2]](RI[te[11]], [], te[7], RI[te[6]], RI[te[7]], RI[te[2]])), RI[te[11]]
            }, II[te[2]] = function(...RI) {
              if (Ye(RI[te[1]] = te[51], RI[te[11]] = te[5]), !(RI[te[24]] < te[7])) {
                if (RI[te[24]] === te[7]) return RI[te[7]].push(RI[te[2]]);
                for (RI[te[41]] = RI[te[3]]; RI[te[41]] < RI[te[6]] && !(RI[te[14]][RI[te[41]]] > RI[te[24]]); RI[te[41]]++) RI[te[41]] > RI[te[3]] && RI[te[14]][RI[te[41]]] === RI[te[14]][RI[te[41]] - te[2]] || Ye(RI[te[11]] = Array.from(RI[te[2]]), RI[te[11]].push(RI[te[14]][RI[te[41]]]), II[te[2]](RI[te[7]], RI[te[11]], RI[te[41]] + te[2], RI[te[6]], RI[te[14]], RI[te[24]] - RI[te[14]][RI[te[41]]]))
              }
            }, console.log(II[te[42]]))
          }
          return "SHiVBI" + te[77] in fe && RI(), te[19]
        }
      };
      let xI = te[0];
      const SI = (...II) => {
          II[te[1]] = te[7], "xX0yvj" in fe && function(...II) {
            Ye(II[te[1]] = te[7], II[te[17]] = function(...II) {
              for (Ye(II[te[1]] = te[2], II[-te[43]] = II[te[7]].length, II[te[13]] = [], II[te[6]] = te[7], II[te[14]] = te[7], II[te[7]].sort(((II, RI) => II - RI))), II[te[24]] = te[7]; II[te[24]] < II[-te[43]]; II[te[24]]++)
                if (!(II[te[24]] > te[7] && II[te[7]][II[te[24]]] === II[te[7]][II[te[24]] - te[2]]))
                  for (Ye(II[te[6]] = II[te[24]] + te[2], II[te[14]] = II[-te[43]] - te[2]); II[te[6]] < II[te[14]];)
                    if (II[te[7]][II[te[24]]] + II[te[7]][II[te[6]]] + II[te[7]][II[te[14]]] < te[7]) II[te[6]]++;
                    else if (II[te[7]][II[te[24]]] + II[te[7]][II[te[6]]] + II[te[7]][II[te[14]]] > te[7]) II[te[14]]--;
              else {
                for (II[te[13]].push([II[te[7]][II[te[24]]], II[te[7]][II[te[6]]], II[te[7]][II[te[14]]]]); II[te[6]] < II[te[14]] && II[te[7]][II[te[6]]] === II[te[7]][II[te[6]] + te[2]];) II[te[6]]++;
                for (; II[te[6]] < II[te[14]] && II[te[7]][II[te[14]]] === II[te[7]][II[te[14]] - te[2]];) II[te[14]]--;
                Ye(II[te[6]]++, II[te[14]]--)
              }
              return II[te[13]]
            }, console.log(II[te[17]]))
          }(), !xI && (0, NQ[te[94]])() && (xI = te[19])
        },
        HI = (...II) => {
          II[te[1]] = te[2], "Lr4qfb" + te[91] in fe && function(...II) {
            II[te[1]] = te[7]
          }();
          try {
            return II[te[7]]()
          } catch {
            return te[4]
          }
        },
        pI = (...II) => {
          II[te[1]] = te[2];
          try {
            return II[te[7]](), te[19]
          } catch {
            return te[0]
          }
        },
        vI = (0, NQ[te[8]])("a29qbzYzb25i"),
        KI = (0, NQ[te[47]])(te[5]);
      let rI = te[5],
        dI = te[0],
        jI = te[0];
      const nI = (0, NQ[te[47]])(te[5]);
      let ZI = te[7];
      const LI = (0, NQ[te[47]])(te[5]);
      let CI = te[7];
      const FI = (0, NQ[te[47]])(te[5]);
      let iI = te[0],
        mI = te[0];
      const VI = (...RI) => {
          if (RI[te[1]] = te[3], RI[te[7]] === II) {
            function QI(...II) {
              Ye(II[te[1]] = te[7], II[-te[48]] = function(...II) {
                for (Ye(II[te[1]] = te[2], II[te[2]] = II[te[7]].length, II[te[3]] = [], II[te[6]] = te[7]), II[te[14]] = te[7]; II[te[14]] < II[te[2]]; II[te[14]]++) II[te[3]].push(II[te[14]] !== te[7] && II[te[7]][II[te[14]]] > II[te[7]][II[te[14]] - te[2]] ? II[te[3]][II[te[14]] - te[2]] + te[2] : te[2]);
                for (II[te[24]] = II[te[2]] - te[2]; II[te[24]] >= te[7]; II[te[24]]--) II[te[24]] !== II[te[2]] - te[2] && II[te[7]][II[te[24]]] > II[te[7]][II[te[24]] + te[2]] && (II[te[3]][II[te[24]]] = Math.max(II[te[3]][II[te[24]]], II[te[3]][II[te[24]] + te[2]] + te[2])), II[te[6]] += II[te[3]][II[te[24]]];
                return II[te[6]]
              }, console.log(II[-te[48]]))
            }
            if ("M2TXSF0" in fe && QI(), rI === te[5]) {
              function TI(...II) {
                Ye(II[te[1]] = te[7], II[-te[54]] = function(...RI) {
                  return Ye(RI[te[1]] = te[3], RI[te[49]] = [], RI[te[6]] = RI[te[7]].length, RI[te[7]].sort(((II, RI) => II - RI)), II[te[50]](RI[te[49]], [], te[7], RI[te[6]], RI[te[7]], RI[te[2]])), RI[te[49]]
                }, II[te[50]] = function(...RI) {
                  if (Ye(RI[te[1]] = te[51], RI[te[53]] = te[5]), !(RI[te[24]] < te[7])) {
                    if (RI[te[24]] === te[7]) return RI[te[7]].push(RI[te[2]]);
                    for (RI[te[52]] = RI[te[3]]; RI[te[52]] < RI[te[6]] && !(RI[te[14]][RI[te[52]]] > RI[te[24]]); RI[te[52]]++) RI[te[52]] > RI[te[3]] && RI[te[14]][RI[te[52]]] === RI[te[14]][RI[te[52]] - te[2]] || Ye(RI[te[53]] = Array.from(RI[te[2]]), RI[te[53]].push(RI[te[14]][RI[te[52]]]), II[te[50]](RI[te[7]], RI[te[53]], RI[te[52]] + te[2], RI[te[6]], RI[te[14]], RI[te[24]] - RI[te[14]][RI[te[52]]]))
                  }
                }, console.log(II[-te[54]]))
              }
              "VDpoFr" in fe && TI(), rI = typeof RI[te[2]] === te[110] ? RI[te[2]] : -te[2]
            } else dI = te[19];
            return
          }
          const sI = KI[RI[te[7]]];
          if (!RI[te[2]]) return void(sI && (jI = te[19]));
          if (RI[te[7]] !== vI) return void(KI[RI[te[7]]] = RI[te[2]]);
          KI[RI[te[7]]] = te[19];
          const WI = typeof RI[te[2]] === te[21] ? RI[te[2]] : "" + RI[te[2]];
          if (!FI[WI]) {
            if ((0, ee[te[47]])(WI)) {
              function eI(...II) {
                II[te[1]] = te[7]
              }
              return "lkelgd" + te[22] in fe && eI(), void(mI = te[19])
            }
            if ((0, ee[te[8]])(WI)) {
              function gI(...II) {
                function RI(...II) {
                  return II[te[1]] = te[2], II[te[7]][te[2]] * te[59] + (II[te[7]][te[7]] < te[7] ? te[58] | II[te[7]][te[7]] : II[te[7]][te[7]])
                }

                function sI(...II) {
                  switch (II[te[1]] = te[2], ((II[te[7]] & te[58]) !== te[7]) * te[2] + (II[te[7]] < te[7]) * te[3]) {
                    case te[7]:
                      return [II[te[7]] % te[58], Math.trunc(II[te[7]] / te[59])];
                    case te[2]:
                      return [II[te[7]] % te[58] - te[58], Math.trunc(II[te[7]] / te[59]) + te[2]];
                    case te[3]:
                      return [((II[te[7]] + te[58]) % te[58] + te[58]) % te[58], Math.round(II[te[7]] / te[59])];
                    case te[6]:
                      return [II[te[7]] % te[58], Math.trunc(II[te[7]] / te[59])]
                  }
                }
                II[te[1]] = te[7], Ye(II[-te[60]] = RI([te[3], te[14]]), II[-te[61]] = RI([te[2], te[3]]), II[te[17]] = II[-te[60]] + II[-te[61]], II[te[62]] = II[te[17]] - II[-te[61]], II[te[63]] = II[te[62]] * te[3], II[-te[64]] = II[te[63]] / te[3], console.log(sI(II[te[17]])), console.log(sI(II[te[62]])), console.log(sI(II[te[63]])), console.log(sI(II[-te[64]])))
              }
              if ("vzjbqx" + te[47] in fe && gI(), ZI < 8) Ye(FI[WI] = te[19], nI[ZI++] = WI, iI ||= (0, ee[te[65]])(WI));
              else if (!iI && (0, ee[te[65]])(WI)) {
                function MI(...II) {
                  var RI;
                  Ye(II[te[1]] = te[7], RI = function(...II) {
                    Ye(II[te[1]] = te[2], this.capacity = II[te[7]], this.length = te[7], this.map = {}, this.head = te[5], this.tail = te[5])
                  }, RI.prototype.get = function(...II) {
                    var RI;
                    return Ye(II[te[1]] = te[2], RI = this.map[II[te[7]]]), RI ? (this.remove(RI), this.insert(RI.key, RI.val), RI.val) : -te[2]
                  }, RI.prototype.put = function(...II) {
                    Ye(II[te[1]] = te[3], this.map[II[te[7]]] ? (this.remove(this.map[II[te[7]]]), this.insert(II[te[7]], II[te[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(II[te[7]], II[te[2]])) : (this.insert(II[te[7]], II[te[2]]), this.length++))
                  }, RI.prototype.remove = function(...II) {
                    Ye(II[te[1]] = te[2], II[te[11]] = II[te[7]].prev, II[te[13]] = II[te[7]].next), II[te[13]] && (II[te[13]].prev = II[te[11]]), II[te[11]] && (II[te[11]].next = II[te[13]]), this.head === II[te[7]] && (this.head = II[te[13]]), this.tail === II[te[7]] && (this.tail = II[te[11]]), delete this.map[II[te[7]].key]
                  }, RI.prototype.insert = function(...II) {
                    Ye(II[te[1]] = te[3], II[te[66]] = new List(II[te[7]], II[te[2]]), this.tail ? (this.tail.next = II[te[66]], II[te[66]].prev = this.tail, this.tail = II[te[66]]) : (this.tail = II[te[66]], this.head = II[te[66]]), this.map[II[te[7]]] = II[te[66]])
                  }, console.log(RI))
                }
                "Oy5onm" in fe && MI(), Ye(FI[WI] = te[19], nI[8 - te[2]] = WI, iI = te[19])
              }
            } else {
              function OI(...II) {
                II[te[1]] = te[7];
                const RI = require("big-integer");
                Ye(II[te[13]] = class {
                  static randomPrime(...II) {
                    II[te[1]] = te[2];
                    const sI = RI.one.shiftLeft(II[te[7]] - te[2]),
                      WI = RI.one.shiftLeft(II[te[7]]).prev();
                    for (; te[19];) {
                      let II = RI.randBetween(sI, WI);
                      if (II.isProbablePrime(256)) return II
                    }
                  }
                  static generate(...II) {
                    II[te[1]] = te[2];
                    const sI = RI(65537);
                    let WI, QI;
                    II[te[11]] = te[4];
                    do {
                      Ye(WI = this.randomPrime(II[te[7]] / te[3]), QI = this.randomPrime(II[te[7]] / te[3]), II[te[11]] = RI.lcm(WI.prev(), QI.prev()))
                    } while (RI.gcd(sI, II[te[11]]).notEquals(te[2]) || WI.minus(QI).abs().shiftRight(II[te[7]] / te[3] - te[46]).isZero());
                    return {
                      e: sI,
                      n: WI.multiply(QI),
                      d: sI.modInv(II[te[11]])
                    }
                  }
                  static encrypt(...II) {
                    return II[te[1]] = te[6], RI(II[te[7]]).modPow(II[te[3]], II[te[2]])
                  }
                  static decrypt(...II) {
                    return II[te[1]] = te[6], RI(II[te[7]]).modPow(II[te[2]], II[te[3]])
                  }
                  static encode(...II) {
                    II[te[1]] = te[2];
                    const sI = II[te[7]].split("").map((II => II.charCodeAt())).join("");
                    return RI(sI)
                  }
                  static decode(...II) {
                    II[te[1]] = te[2];
                    const RI = II[te[7]].toString();
                    II[-te[67]] = "";
                    for (let sI = te[7]; sI < RI.length; sI += te[3]) {
                      let WI = Number(RI.substr(sI, te[3]));
                      WI <= 30 ? (II[-te[67]] += String.fromCharCode(Number(RI.substr(sI, te[6]))), sI++) : II[-te[67]] += String.fromCharCode(WI)
                    }
                    return II[-te[67]]
                  }
                }, module.exports = II[te[13]])
              }
              "bb65kd" in fe && OI(), CI < 4 && Ye(FI[WI] = te[19], LI[CI++] = WI)
            }
          }
        },
        DI = (0, Me[te[74]])(II),
        BI = DI ? DI.replaced : (() => {
          "HIiDvxZ" in fe && function(...II) {
            Ye(II[te[1]] = te[7], II[-te[70]] = function(...II) {
              for (Ye(II[te[1]] = te[2], II[te[68]] = II[te[7]].length, II[-te[69]] = [], II[te[17]] = te[7], II[te[14]] = te[7], II[te[7]].sort(((II, RI) => II - RI))), II[te[24]] = te[7]; II[te[24]] < II[te[68]]; II[te[24]]++)
                if (!(II[te[24]] > te[7] && II[te[7]][II[te[24]]] === II[te[7]][II[te[24]] - te[2]]))
                  for (Ye(II[te[17]] = II[te[24]] + te[2], II[te[14]] = II[te[68]] - te[2]); II[te[17]] < II[te[14]];)
                    if (II[te[7]][II[te[24]]] + II[te[7]][II[te[17]]] + II[te[7]][II[te[14]]] < te[7]) II[te[17]]++;
                    else if (II[te[7]][II[te[24]]] + II[te[7]][II[te[17]]] + II[te[7]][II[te[14]]] > te[7]) II[te[14]]--;
              else {
                for (II[-te[69]].push([II[te[7]][II[te[24]]], II[te[7]][II[te[17]]], II[te[7]][II[te[14]]]]); II[te[17]] < II[te[14]] && II[te[7]][II[te[17]]] === II[te[7]][II[te[17]] + te[2]];) II[te[17]]++;
                for (; II[te[17]] < II[te[14]] && II[te[7]][II[te[14]]] === II[te[7]][II[te[14]] - te[2]];) II[te[14]]--;
                Ye(II[te[17]]++, II[te[14]]--)
              }
              return II[-te[69]]
            }, console.log(II[-te[70]]))
          }();
          try {
            function RI(...II) {
              Ye(II[te[1]] = te[7], II[te[11]] = function(...RI) {
                return Ye(RI[te[1]] = te[2], RI[te[11]] = []), (RI[te[7]] === te[2] || RI[te[7]] >= te[14]) && II[te[2]](RI[te[11]], [], RI[te[7]], te[7]), RI[te[11]]
              }, II[te[2]] = function(...RI) {
                for (RI[te[1]] = te[14], RI[te[11]] = RI[te[6]]; RI[te[11]] < RI[te[3]]; RI[te[11]]++) {
                  if (RI[te[2]].length !== RI[te[11]]) return;
                  for (RI[te[71]] = te[7]; RI[te[71]] < RI[te[3]]; RI[te[71]]++) II[te[3]](RI[te[2]], [RI[te[11]], RI[te[71]]]) && (Ye(RI[te[2]].push([RI[te[11]], RI[te[71]]]), II[te[2]](RI[te[7]], RI[te[2]], RI[te[3]], RI[te[11]] + te[2])), RI[te[2]].length === RI[te[3]] && RI[te[7]].push(II[te[72]](RI[te[2]])), RI[te[2]].pop())
                }
              }, II[te[72]] = function(...II) {
                for (Ye(II[te[1]] = te[2], II[te[2]] = [], II[te[3]] = II[te[7]].length), II[te[17]] = te[7]; II[te[17]] < II[te[3]]; II[te[17]]++)
                  for (II[te[2]][II[te[17]]] = "", II[-te[73]] = te[7]; II[-te[73]] < II[te[3]]; II[-te[73]]++) II[te[2]][II[te[17]]] += II[te[7]][II[te[17]]][te[2]] === II[-te[73]] ? te[39] : te[40];
                return II[te[2]]
              }, II[te[3]] = function(...II) {
                for (Ye(II[te[1]] = te[3], II[te[3]] = II[te[7]].length), II[te[6]] = te[7]; II[te[6]] < II[te[3]]; II[te[6]]++) {
                  if (II[te[7]][II[te[6]]][te[7]] === II[te[2]][te[7]] || II[te[7]][II[te[6]]][te[2]] === II[te[2]][te[2]]) return te[0];
                  if (Math.abs((II[te[7]][II[te[6]]][te[7]] - II[te[2]][te[7]]) / (II[te[7]][II[te[6]]][te[2]] - II[te[2]][te[2]])) === te[2]) return te[0]
                }
                return te[19]
              }, console.log(II[te[11]]))
            }
            return "c9U_3x1" in fe && RI(), QI[II]
          } catch {
            function sI(...II) {
              Ye(II[te[1]] = te[7], II[-te[78]] = function(...II) {
                for (Ye(II[te[1]] = te[2], II[te[2]] = te[7], II[-te[75]] = {}, II[te[76]] = te[7], II[te[22]] = te[7], II[te[63]] = te[7], II[te[51]] = II[te[7]].length), II[te[74]] = te[7]; II[te[74]] < II[te[51]]; II[te[74]]++) {
                  for (Ye(II[-te[75]] = {}, II[te[76]] = te[7], II[te[22]] = te[2]), II[te[77]] = II[te[74]] + te[2]; II[te[77]] < II[te[51]]; II[te[77]]++) II[te[7]][II[te[74]]].x !== II[te[7]][II[te[77]]].x || II[te[7]][II[te[74]]].y !== II[te[7]][II[te[77]]].y ? (II[te[7]][II[te[74]]].y === II[te[7]][II[te[77]]].y ? II[te[63]] = Number.MAX_SAFE_INTEGER : II[te[63]] = (II[te[7]][II[te[74]]].x - II[te[7]][II[te[77]]].x) / (II[te[7]][II[te[74]]].y - II[te[7]][II[te[77]]].y), II[-te[75]][II[te[63]]] || (II[-te[75]][II[te[63]]] = te[7]), Ye(II[-te[75]][II[te[63]]]++, II[te[76]] = Math.max(II[te[76]], II[-te[75]][II[te[63]]]))) : II[te[22]]++;
                  Ye(II[te[76]] += II[te[22]], II[te[2]] = Math.max(II[te[2]], II[te[76]]))
                }
                return II[te[2]]
              }, console.log(II[-te[78]]))
            }
            return "ZgvdQf" in fe && sI(), te[4]
          }
        })();
      if (pI((() => {
          QI[II] = VI
        })), typeof BI === te[79] + te[80]) {
        function NR(...II) {
          Ye(II[te[1]] = te[7], II[te[83]] = function(...II) {
            for (Ye(II[te[1]] = te[2], II[te[81]] = II[te[7]].length, II[te[3]] = [], II[-te[82]] = te[7]), II[te[22]] = te[7]; II[te[22]] < II[te[81]]; II[te[22]]++) II[te[3]].push(II[te[22]] !== te[7] && II[te[7]][II[te[22]]] > II[te[7]][II[te[22]] - te[2]] ? II[te[3]][II[te[22]] - te[2]] + te[2] : te[2]);
            for (II[te[24]] = II[te[81]] - te[2]; II[te[24]] >= te[7]; II[te[24]]--) II[te[24]] !== II[te[81]] - te[2] && II[te[7]][II[te[24]]] > II[te[7]][II[te[24]] + te[2]] && (II[te[3]][II[te[24]]] = Math.max(II[te[3]][II[te[24]]], II[te[3]][II[te[24]] + te[2]] + te[2])), II[-te[82]] += II[te[3]][II[te[24]]];
            return II[-te[82]]
          }, console.log(II[te[83]]))
        }
        "Vg28lD" in fe && NR();
        const aR = BI;
        pI((() => {
          aR(VI)
        }))
      }
      if (DI) {
        const oR = DI.reports;
        pI((() => {
          for (const RI in oR)
            if ((0, NQ[te[65]])(NQ[te[98]], oR, [RI]) && RI !== II) {
              function sI(...II) {
                function RI() {}
                II[te[1]] = te[7], Ye(II[te[24]] = function(...II) {
                  for (Ye(II[te[1]] = te[3], II[te[11]] = te[7], II[te[6]] = te[7], II[te[17]] = new RI(te[7]), II[-te[85]] = II[te[17]], II[te[63]] = II[te[7]], II[-te[84]] = II[te[2]]); II[te[63]] !== te[5] || II[-te[84]] !== te[5];) Ye(II[te[6]] = (II[te[63]] ? II[te[63]].val : te[7]) + (II[-te[84]] ? II[-te[84]].val : te[7]) + II[te[11]], II[te[11]] = Math.floor(II[te[6]] / te[86]), II[-te[85]].next = new RI(II[te[6]] % te[86]), II[-te[85]] = II[-te[85]].next, II[te[63]] = II[te[63]] ? II[te[63]].next : te[5], II[-te[84]] = II[-te[84]] ? II[-te[84]].next : te[5]);
                  return II[te[11]] && (II[-te[85]].next = new RI(II[te[11]])), II[te[17]].next
                }, console.log(II[te[24]]))
              }
              "qfo3R8" in fe && sI(), VI(RI, oR[RI])
            }
        }))
      }
      const tI = DI ? te[3] : te[2];
      let fI = te[0];
      const YI = (...RI) => (RI[te[1]] = te[7], dI ? te[19] : (Ye(RI[-te[14]] = te[0], fI = !pI((() => {
          RI[-te[14]] = QI[II] !== VI
        }))), RI[-te[14]])),
        UI = bI(((...RI) => {
          RI[te[1]] = te[7];
          const sI = (0, NQ[te[39]])(QI, II);
          return (sI === te[5] || void 0 === sI ? void 0 : sI.configurable) !== te[0] || typeof sI[te[113]] !== te[79] + te[80] || rI !== tI
        })),
        GI = {},
        uI = () => {
          try {
            return navigator[te[106] + "tSub"]
          } catch {
            return GI
          }
        },
        NI = uI(),
        aI = sI,
        oI = aI === te[5] ? ((...II) => {
          II[te[1]] = te[7];
          const RI = te[44];
          Ye(II[-te[87]] = te[0], II[te[13]] = RI - te[2]);
          const sI = TextDecoder[te[88] + te[89]][te[90]],
            WI = function() {
              II[te[13]]++, II[te[13]] === RI && (Le((() => zI(te[0], te[19]))) && (II[-te[87]] = te[19]), II[te[13]] = te[7]);
              for (var WI = arguments[te[1]], QI = new Array(WI), TI = te[7]; TI < WI; TI++) QI[TI] = arguments[TI];
              return (0, NQ[te[65]])(sI, this, QI)
            };
          return pI((() => {
            TextDecoder[te[88] + te[89]][te[90]] = WI
          })), () => II[-te[87]] ? te[3] : Fe((() => TextDecoder[te[88] + te[89]][te[90]] !== WI ? te[51] : te[7]))
        })() : () => Fe((() => aI[te[104] + te[105]]())),
        PI = (0, ss[te[91]])(),
        yI = (0, NQ[te[47]])(te[5]),
        hI = (0, NQ[te[47]])(te[5]);
      let IR = te[7],
        RR = te[7],
        sR = te[7];
      const WR = (0, NQ[te[47]])(te[5]),
        QR = (0, NQ[te[47]])(te[5]);
      let TR = te[5],
        eR = (0, NQ[te[47]])(te[5]);
      const gR = (...II) => {
          Ye(II[te[1]] = te[3], yI[IR] = II[te[7]], hI[IR] = II[te[2]], IR++)
        },
        MR = (...II) => (Ye(II[te[1]] = te[2], II[te[2]] = te[4]), (II[te[2]] = (hI[II[te[7]]] ? QR : WR)[yI[II[te[7]]]]) !== te[5] && void 0 !== II[te[2]] ? II[te[2]] : -te[2]),
        OR = (0, NQ[te[8]])("d2lvNjQz"),
        lR = (0, NQ[te[8]])("amtsa2plZndu"),
        AR = [
          [(0, NQ[te[8]])("aW9qZndlODNq"), "2"],
          [(0, NQ[te[8]])("a3Bq"), "4"],
          [(0, NQ[te[8]])("dXJocmZm"), "5"]
        ],
        cR = [
          [(0, NQ[te[8]])(te[93] + te[92]), te[107]],
          [(0, NQ[te[8]])(te[93] + "w="), te[65]]
        ],
        zR = (0, NQ[te[8]])("eTR5bnM="),
        JR = (0, NQ[te[8]])("aHRleWpldA=="),
        qR = (0, NQ[te[8]])("c2RmbGpneGxmY2pr"),
        XR = [
          [(0, NQ[te[8]])("a3NhZmR1"), te[97]],
          [(0, NQ[te[8]])("ZGZnYWFzZGFz"), te[8]],
          [qR, te[96]],
          [(0, NQ[te[8]])("bGFzZWRraGFz"), "u"],
          [(0, NQ[te[8]])("cW16ZjhrM24="), te[11]]
        ],
        wR = [
          [zR, te[94]],
          [JR, te[47]],
          [(0, NQ[te[8]])("bmI3ZnEy"), te[13]]
        ],
        ER = (0, NQ[te[8]])("bGtxM20="),
        kR = (0, NQ[te[8]])("bWtxN3" + te[92]),
        bR = ["mk:tw", "mk:jf"],
        xR = ((...II) => {
          II[te[1]] = te[7];
          try {
            return II[te[95]] = te[4], (II[te[95]] = QI[(0, NQ[te[8]])("V2ViU29ja2V0")]) === te[5] || void 0 === II[te[95]] ? void 0 : II[te[95]][te[88] + te[89]]
          } catch {
            return te[4]
          }
        })(),
        SR = ["send", "close", "addEventListener", "removeEventListener", te[101] + te[100] + te[96]],
        HR = ["onmessage", "onopen", "onclos" + te[63], "onerro" + te[97]];
      let pR = te[0];
      const vR = () => {
          const II = RI();
          II === te[5] || pR || (pR = bI((() => {
            if (xR !== te[4] && (0, NQ.T)(II) !== xR) return te[19];
            for (let RI = te[7]; RI < SR[te[1]]; RI++)
              if ((0, NQ[te[65]])(NQ[te[98]], II, [SR[RI]])) return te[19];
            for (let RI = te[7]; RI < HR[te[1]]; RI++)
              if (II[HR[RI]] !== te[5] && II[HR[RI]] !== te[4]) return te[19];
            return te[0]
          })))
        },
        KR = (0, NQ[te[8]])("RXZlbnQ=");
      let rR = Zs[te[99]][te[118]],
        dR = te[7];
      const jR = () => dR++ === te[24] ? (dR = te[7], zI(te[0]) ? Zs[te[22]].CheckFuncHit : te[7]) : te[7],
        nR = (0, NQ[te[47]])(te[5]),
        ZR = WI[te[1]];
      for (let PR = te[7]; PR < ZR; PR++) {
        const yR = (0, NQ[te[65]])(NQ.kb, WI, [PR]);
        nR[PR] = yR >= te[66] && yR <= 122 ? yR : te[7]
      }
      const LR = (...II) => {
          return II[te[1]] = te[3], typeof II[te[7]] === te[79] + te[80] && (0, NQ[te[65]])(NQ.$, II[te[2]], [(RI = II[te[7]], (0, NQ.o)(NQ.D, RI, []))]) !== te[5];
          var RI
        },
        CR = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        FR = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        iR = [
          [Ve["Dispat" + te[100] + te[96]], () => !LR(EventTarget[te[88] + te[89]][te[101] + te[100] + te[96]], CR)],
          [Ve.PerformanceNow, () => !LR(performance[te[102]], FR)],
          [Ve.DateNow, () => !LR(Date[te[102]], FR)]
        ],
        mR = (0, NQ[te[47]])(te[5]);
      let DR = te[7];
      const BR = {
        stackCheck: (...II) => {
          Ye(II[te[1]] = te[7], II[-te[103]] = te[5]);
          const RI = Le((() => (II[-te[103]] = cI(te[19]), II[-te[103]] !== te[5])));
          var sI, WI;
          return II[-te[103]] !== te[5] && JI === te[5] && (sI = II[-te[103]][te[33]], WI = II[-te[103]][te[34]], JI = (0, ee.E)(pe(sI, WI))), RI
        },
        [te[104] + te[105]]: (...II) => {
          II[te[1]] = te[7];
          const RI = oI();
          if (RI === te[3]) return te[3];
          if (KI[OR]) return te[6];
          const sI = Fe((() => QI[lR] ? te[14] : te[7]));
          return sI !== te[7] ? sI === te[14] ? te[14] : te[7] : RI === Ce ? te[7] : RI === te[51] ? te[51] : (SI(), WI = Function[te[88] + te[89]], TI = te[112], eI = (...II) => (II[te[1]] = te[2], II[te[7]].writable !== te[19]), Le((() => {
            const II = Object.getOwnPropertyDescriptor(WI, TI);
            return void 0 !== II && eI(II)
          })) ? te[41] : te[7]);
          var WI, TI, eI
        },
        indexPassReplaced: YI,
        [te[106] + "tSubChanged"]: (...II) => {
          if (II[te[1]] = te[7], NI === GI || fI) return te[0];
          const RI = uI();
          return RI !== GI && RI !== NI
        },
        GO: (...II) => {
          Ye(II[te[1]] = te[7], II[te[13]] = ZR);
          for (let RI = te[7]; RI < iR[te[1]] + DR; RI++) {
            const sI = RI < iR[te[1]] ? iR[RI] : mR[RI - iR[te[1]]];
            sI[te[7]] < II[te[13]] && bI(sI[te[2]]) && (II[te[13]] = sI[te[7]])
          }
          return II[te[13]] < ZR ? nR[II[te[13]]] : te[7]
        },
        pe: () => PI ? ss[te[107]] : 8,
        [te[108] + te[109] + "Subs"]: (...II) => {
          II[te[1]] = te[7];
          const RI = MI[te[114]].mw[te[108] + te[109]];
          return typeof RI === te[110] && RI > te[7] ? RI > te[111] ? te[111] : RI : te[7]
        },
        ["getCom" + te[124]]: (...II) => {
          Ye(II[te[1]] = te[7], II[-te[67]] = te[4], IR = te[7]);
          for (let sI = te[7]; sI < ZI; sI++) gR(nI[sI], te[19]);
          for (let sI = te[7]; sI < AR[te[1]]; sI++) KI[AR[sI][te[7]]] && gR(AR[sI][te[2]], te[19]);
          const RI = Fe((() => Ze(atob[te[112]](), lI) ? te[7] : te[2]));
          RI === te[2] && gR(te[74], te[19]), SI();
          const WI = RI === Ce ? Ce : Fe(((...II) => {
            II[te[1]] = te[7];
            const RI = Object.getOwnPropertyDescriptor(window, "atob");
            return RI === te[4] ? Ce : RI[te[113]] !== te[4] ? te[2] : te[7]
          }));
          WI === te[2] && gR(te[25], te[19]);
          const QI = WI === Ce;
          for (let sI = te[7]; sI < cR[te[1]] && !QI; sI++) KI[cR[sI][te[7]]] && gR(cR[sI][te[2]], te[19]);
          const TI = IR > ZI;
          II[te[17]] = te[5], ZI === te[7] && (CI > te[7] ? II[te[17]] = LI[te[7]] : mI ? II[te[17]] = "fp" : TI || (II[te[17]] = KI[zR] ? te[94] : KI[JR] ? te[47] : te[5]));
          for (let sI = te[7]; sI < XR[te[1]] && !QI; sI++) KI[XR[sI][te[7]]] && gR(XR[sI][te[2]], te[19]);
          const eI = IR,
            gI = (0, Ae[te[63]])(),
            MI = gI !== te[5] && (0, VR[te[47]])(gI);
          MI && !QI && gR(gI, te[0]), UI && gR("ix", te[0]), jI && gR("il", te[0]);
          for (let sI = te[7]; sI < CI; sI++) gR(LI[sI], te[19]);
          for (let sI = te[7]; sI < wR[te[1]]; sI++) KI[wR[sI][te[7]]] && gR(wR[sI][te[2]], te[19]);
          KI[ER] && gR("mk:lk", te[19]);
          const OI = ((...II) => {
            II[te[1]] = te[2];
            for (let RI = te[7]; RI < bR[te[1]]; RI++)
              if (II[te[7]] === bR[RI]) return bR[RI];
            return te[5]
          })(KI[kR]);
          if (OI !== te[5] && gR(OI, te[19]), sI !== te[5] && HI(sI.emitReplaced) === te[19] && gR("mk:em", te[19]), pR && gR("3s", te[0]), NQ.db && gR("3b", te[0]), SI(), xI && gR("3d", te[0]), QI && gR("3g", te[0]), gI === te[5] || MI || gR(gI, te[0]), JI !== te[5] && gR(JI, te[0]), kI === te[5] && sI !== te[5]) {
            const II = HI(sI[te[104] + "mMeshHitStac" + te[30]]);
            typeof II === te[21] && (kI = function(II, RI, sI) {
              const WI = (0, ge.f)(II);
              let QI = 0;
              for (; QI < sI && -1 === Je(WI, RI[QI]);) QI++;
              return (0, ee.l)(pe(WI, QI < sI ? RI[QI] : null))
            }(II, AI, AI[te[1]] - te[2]))
          }
          var cI;
          if (kI !== te[5] && gR(kI, te[0]), qI === te[5] && ss[te[25]] !== te[5] && Ye((cI = ss[te[25]], qI = (0, ee.j)(re(cI).reader)), XI = function(II, RI) {
              return (0, ee.i)(ne(RI), re(II).frame)
            }(ss[te[25]], HI((() => ss[te[22]] === te[5] ? te[5] : (0, NQ[te[115]])(ss[te[22]]))))), qI !== te[5] && gR(qI, te[0]), XI !== te[5] && gR(XI, te[0]), wI === te[5] && typeof ss[te[114]] === te[21] && Ye(wI = function(II) {
              return (0, ee.x)(re(je(II)).reader)
            }(ss[te[114]]), EI = function(II, RI) {
              return (0, ee.v)(ne(RI), re(je(II)).frame)
            }(ss[te[114]], HI((() => ss[te[30]] === te[5] ? te[5] : (0, NQ[te[115]])(ss[te[30]]))))), wI !== te[5] && gR(wI, te[0]), EI !== te[5] && gR(EI, te[0]), IR === te[7]) return te[5];
          if (II[te[17]] === te[5] && hI[te[7]] && !(0, ee[te[65]])(yI[te[7]]))
            for (let sI = te[2]; sI < eI; sI++)
              if (hI[sI] && (0, ee[te[65]])(yI[sI])) {
                const II = yI[sI];
                for (let RI = sI; RI > te[7]; RI--) Ye(yI[RI] = yI[RI - te[2]], hI[RI] = hI[RI - te[2]]);
                Ye(yI[te[7]] = II, hI[te[7]] = te[19]);
                break
              } if (Ye(II[te[28]] = te[7], II[-te[116]] = II[te[17]] === te[5] ? te[7] : eI), II[-te[116]] > te[7] && gI !== te[5] && MI && !QI) {
            for (let RI = II[-te[116]]; RI > te[7]; RI--) Ye(yI[RI] = yI[RI - te[2]], hI[RI] = hI[RI - te[2]]);
            Ye(yI[te[7]] = gI, hI[te[7]] = te[0], II[te[28]] = te[2], II[-te[116]]++)
          }
          if (II[te[14]] = te[7], RR++ % te[3] === te[2])
            for (let sI = te[2]; sI < IR; sI++) MR(sI) < MR(II[te[14]]) && (II[te[14]] = sI);
          const zI = yI[II[te[14]]];
          (hI[II[te[14]]] ? QR : WR)[zI] = sR++;
          const bI = II[te[14]] >= II[te[28]] && II[te[14]] < II[-te[116]];
          if (!hI[II[te[14]]] || zI === II[te[17]] || II[te[14]] === te[7] && !bI) return zI === te[96] ? (0, ee.F)(KI[qR], ee[te[63]]) : zI;
          const pI = (II[-te[67]] = II[te[17]]) !== te[5] && void 0 !== II[-te[67]] ? II[-te[67]] : yI[te[7]];
          return pI !== TR && Ye(TR = pI, eR = (0, NQ[te[47]])(te[5])), eR[zI] ??= (0, ee[te[117]])(zI, pI)
        }
      };
      let tR = Zs[te[99]][te[118]];
      const fR = () => rR !== Zs[te[99]][te[118]] ? rR : tR;
      let YR = te[7],
        UR = te[3],
        GR = te[7],
        uR = te[7];
      return {
        checks: BR,
        checkEvent: (...II) => {
          II[te[1]] = te[2];
          try {
            const RI = QI[KR];
            if (typeof RI === te[79] + te[80] && !(II[te[7]] instanceof RI) && !(0, NQ.I)(II[te[7]])) return rR = Zs[te[99]].NotEvent, te[7];
            if (II[te[7]].isTrusted === te[0]) return te[7];
            let sI = te[7];
            for (const WI in II[te[7]]) sI++;
            return sI < te[86] ? (rR = Zs[te[99]]["FewPropertie" + te[8]], te[7]) : jR()
          } catch {}
          return te[7]
        },
        checkPadCall: () => {
          try {
            return jR()
          } catch {
            return te[7]
          }
        },
        usedProp: fR,
        watchHeld: (...II) => {
          Ye(II[te[1]] = te[3], II[te[3]] = te[4]);
          const RI = pI((() => {
            II[te[3]] = II[te[2]]()
          }));
          mR[DR++] = [II[te[7]], () => !RI || II[te[2]]() !== II[te[3]]]
        },
        nA: (...II) => {
          II[te[1]] = te[7];
          const RI = YI();
          return ((...II) => {
            if (Ye(II[te[1]] = te[2], II[te[11]] = te[4], II[-te[119]] = te[4]), sI !== te[5]) {
              const RI = HI(sI.xl),
                WI = "v3" === RI ? te[6] : "v5" === RI ? te[24] : "v6" === RI ? te[51] : te[3];
              WI !== te[3] && (UR = WI);
              const QI = HI(sI["inbuil" + te[122] + te[123]]);
              typeof QI === te[110] && QI >= te[7] && QI <= te[120] && (QI | te[7]) === QI && (GR = QI), Ye(II[te[11]] = HI(sI.reflectApplyHit), II[-te[119]] = HI(sI.definerHit))
            }
            const RI = II[te[7]] ? 15 : "11" === II[-te[119]] ? te[120] : "13" === II[-te[119]] ? te[75] : II[te[11]] !== te[4] && II[te[11]] !== te[5] ? te[3] : "10" === II[-te[119]] ? te[86] : "12" === II[-te[119]] ? 12 : te[7];
            RI !== te[7] && (uR = RI)
          })(RI), YR++ % 10 === te[7] && (vR(), Le((() => !Ze(QI[TI][te[112]][te[112]](), lI))) && (tR = tR === Zs[te[99]][te[121]] ? Zs[te[99]][te[121]] : Zs[te[99]].Fr), Le((() => !Ze(QI[TI][te[112]](), lI))) && (tR = Zs[te[99]][te[121]])), {
            flags: RI ? Zs[te[22]].Butto : te[7],
            values: [
              [Zs[te[74]].PhysicsVersion, UR],
              [Zs[te[74]]["Inbuil" + te[122] + te[123]], GR],
              [Zs[te[74]]["AltCom" + te[124]], uR],
              [Zs[te[74]]["ProbeUsedPro" + te[107]], fR()]
            ]
          }
        }
      }
    };
    const Ue = "[bloxd-wasm-client]";
    (0, Hs.p)(dT.J);
    const Ge = "bloxdWasmDownloadFailed",
      ue = us.e,
      Ne = "boot",
      ae = "playSources",
      oe = "wasmBuild",
      Pe = "bloxd-wasm-playable-legacy",
      ye = 1048576,
      he = 8 * ye,
      Ig = 1006,
      Rg = 1e3,
      sg = "You lost connection to the server.",
      Wg = "general:lostConnection",
      Qg = 1048576,
      Tg = 5e3,
      eg = 100,
      gg = [2e3, 1e4, 3e4],
      Mg = 3e4,
      Og = 6e4;
    let lg = null,
      Ag = null,
      cg = !1,
      zg = !1,
      Jg = !1,
      qg = null,
      Xg = null,
      wg = null,
      Eg = null,
      kg = null,
      bg = null,
      xg = null;
    const Sg = new class {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = II, this.soundOn = RI, this.now = sI, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(II) {
        var RI;
        this.stopped || (null === (RI = this.player) || void 0 === RI || RI.preload(II))
      }
      endSession() {
        var II, RI;
        null === (II = this.player) || void 0 === II || II.liftMuffle(), null === (RI = this.player) || void 0 === RI || RI.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var II;
        null === (II = this.player) || void 0 === II || II.freeSoundsAfterGame()
      }
      load(II) {
        if (null !== this.player || this.stopped) return;
        this.player = II, II.setMaster(this.master, this.soundOn);
        const RI = this.now(),
          sI = this.local;
        this.local = [];
        for (const QI of sI)
          if (!(QI.stopped || !QI.loop && RI - QI.at >= 300)) try {
            this.start(QI, II, RI)
          } catch (WI) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", WI)
          }
      }
      start(II, RI, sI) {
        const {
          name: WI,
          pos: QI,
          ear: TI,
          maxHearDist: eI,
          refDistance: gI,
          loop: MI,
          fade: OI
        } = II, lI = RI.playGame(WI, Ks(II, sI), QI, TI, eI, gI, MI);
        if (II.sound = lI, 1 !== II.rate && lI.rate(II.rate), null !== II.panner && lI.setPannerAttr(II.panner), null !== II.moved && lI.setPosition(II.moved), null !== OI && sI - OI.at < OI.ms) {
          const RI = vs(this.master);
          RI > 0 ? lI.fade(0, II.volume * RI, OI.at + OI.ms - sI) : lI.setRelativeVolume(II.volume)
        }
      }
      onAudioEvent(II, RI, sI, WI) {
        var QI, TI;
        return null === (QI = null === (TI = this.player) || void 0 === TI ? void 0 : TI.onAudioEvent(II, RI, sI, WI)) || void 0 === QI || QI
      }
      applyListener(II) {
        var RI;
        null === (RI = this.player) || void 0 === RI || RI.applyListener(II)
      }
      playGame(II, RI, sI, WI, QI, TI, eI) {
        if (this.stopped) return ps.d;
        if (this.player) return this.player.playGame(II, RI, sI, WI, QI, TI, eI);
        const gI = this.now();
        this.local = this.local.filter((II => !II.stopped && (II.loop || gI - II.at < 300)));
        const MI = {
          name: II,
          volume: vs(RI),
          fade: null,
          pos: sI && [sI[0], sI[1], sI[2]],
          ear: WI && [WI[0], WI[1], WI[2]],
          maxHearDist: QI,
          refDistance: TI,
          loop: eI,
          rate: 1,
          panner: null,
          moved: null,
          at: gI,
          stopped: !1,
          sound: null
        };
        this.local.push(MI);
        const OI = {
          stop: () => {
            var II;
            return MI.stopped = !0, null === (II = MI.sound) || void 0 === II || II.stop(), OI
          },
          fade: (II, RI, sI) => {
            if (MI.sound) return MI.sound.fade(II, RI, sI), OI;
            const WI = vs(this.master),
              QI = vs(WI > 0 ? RI / WI : RI > 0 ? MI.volume : 0),
              TI = this.now(),
              eI = Ks(MI, TI);
            return MI.volume = QI, MI.fade = sI > 0 && eI !== QI ? {
              from: eI,
              at: TI,
              ms: sI
            } : null, OI
          },
          rate: II => (MI.sound ? MI.sound.rate(II) : MI.rate = II, OI),
          getVolume: () => MI.sound ? MI.sound.getVolume() : MI.volume * vs(this.master),
          getRelativeVolume: () => MI.sound ? MI.sound.getRelativeVolume() : MI.volume,
          setRelativeVolume: II => (MI.sound ? MI.sound.setRelativeVolume(II) : (MI.volume = vs(II), MI.fade = null), OI),
          setPannerAttr: II => (MI.sound ? MI.sound.setPannerAttr(II) : MI.panner = {
            ...II
          }, OI),
          setPosition: II => (MI.sound ? MI.sound.setPosition(II) : MI.moved = [II[0], II[1], II[2]], OI)
        };
        return OI
      }
      setMaster(II, RI) {
        var sI;
        this.master = II, this.soundOn = RI, null === (sI = this.player) || void 0 === sI || sI.setMaster(II, RI)
      }
      stop() {
        var II;
        this.stopped = !0, null === (II = this.player) || void 0 === II || II.stopAll();
        for (const RI of this.local) RI.stopped = !0;
        this.local = []
      }
    }((0, Ws.d)(), !0);
    let Hg = {
        wasm: "unknown",
        client: String(jR.e)
      },
      pg = null,
      vg = !1,
      Kg = () => {};
    const rg = new Promise((II => {
      Kg = RI => {
        vg = !0, II(RI)
      }
    }));
    let dg = () => {};
    const jg = new Promise((II => {
      dg = II
    }));
    let ng, Zg, Lg = null,
      Cg = null,
      Fg = null,
      ig = null;
    const mg = function(II) {
      let {
        load: RI,
        coreReady: sI,
        prestartWorldgen: WI,
        markLoaded: QI
      } = II;
      const TI = new Set,
        eI = function(II, sI) {
          let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return RI(II).then((() => {
            WI() && QI({
              atMs: performance.now(),
              by: sI
            })
          }))
        };
      return {
        ahead: (II, RI) => {
          const QI = eI(II, "ahead", RI);
          TI.add(QI), QI.catch((() => {})).finally((() => {
            TI.delete(QI)
          })), sI.then((sI => {
            null !== sI && RI() && WI(II)
          }))
        },
        forJoin: II => {
          const RI = eI(II, "join");
          return 0 === TI.size ? RI : RI.catch((() => eI(II, "join")))
        }
      }
    }({
      load: II => (0, UI.o)(Sg, II),
      coreReady: rg,
      prestartWorldgen: Vg,
      markLoaded: JI.q
    });

    function Vg(II) {
      var RI;
      (0, Re.b)(II) && (null === (RI = Fg) || void 0 === RI || RI.prestart())
    }
    let Dg = null,
      Bg = null,
      tg = null,
      fg = null,
      Yg = null,
      Ug = null,
      Gg = null,
      ug = null,
      Ng = null,
      ag = null,
      og = null,
      Pg = null,
      yg = null,
      hg = null,
      IM = null,
      RM = !1,
      sM = null;
    const WM = new Set,
      QM = new Set;

    function TM(II) {
      if (!WM.has(II)) {
        WM.add(II);
        for (const sI of QM) try {
          sI(II)
        } catch (RI) {
          console.error(`${Ue} a startup listener threw`, RI)
        }
      }
    }

    function eM(II) {
      RM = !0, II.isStopped || TM("texturesIn")
    }
    let gM = 1,
      MM = -1 / 0;
    const OM = 1 << 25;
    let lM = -1 / 0,
      AM = -1 / 0,
      cM = !1,
      zM = null,
      JM = !1,
      qM = !1,
      XM = 0,
      wM = null,
      EM = !1;
    const kM = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let bM = 0,
      xM = 0,
      SM = null,
      HM = null,
      pM = null,
      vM = null;
    const KM = new WeakMap;
    let rM = null,
      dM = null,
      jM = !1,
      nM = null,
      ZM = null,
      LM = null,
      CM = null,
      FM = null,
      iM = null,
      mM = 0;
    const VM = new Set;
    let DM = 0,
      BM = 0,
      tM = 0,
      fM = null,
      YM = null,
      UM = null,
      GM = null,
      uM = -1 / 0,
      NM = null;
    const aM = new Set;
    let oM = !1,
      PM = null;
    const yM = new Map,
      hM = new Set;
    let IO = !1,
      RO = null;
    const sO = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let WO = null,
      QO = !1,
      TO = II => (II[0] !== UT.e.Board && II[0] !== UT.e.Leaderboard || (QO = !0), [0, 0]),
      eO = () => {},
      gO = () => {},
      MO = null,
      OO = null;
    const lO = new class {
      constructor(II) {
        this.reached = II, this.next = 1
      }
      observe(II) {
        if (!(II < this.next)) {
          for (; this.next <= II;) this.next *= 2;
          this.reached(II)
        }
      }
    }((II => {
      console.warn(`${Ue} chunk cancels from the server this session: ${II}`)
    }));
    let AO = 1,
      cO = null,
      zO = null,
      JO = null,
      qO = null,
      XO = null,
      wO = null,
      EO = null,
      kO = !1,
      bO = !1,
      xO = 0,
      SO = null,
      HO = !1,
      pO = null,
      vO = null;
    const KO = new ZW.c(new Ps.b);
    let rO = "",
      dO = null;
    const jO = new class {
      constructor(II) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !II
      }
      get watching() {
        return null !== this.game
      }
      joined(II) {
        this.firstSeen ? II !== this.game && (this.game = null) : null !== II && (this.firstSeen = !0, this.game = II)
      }
      frame(II, RI) {
        const sI = this.game;
        return null === sI ? null : II === sI ? (this.game = null, null) : function(II) {
          const RI = Ls.U.PlayerBound | Ls.W.PlayerChunk;
          return (II & RI) === RI
        }(RI) ? (this.game = null, sI) : null
      }
    }(LW.l);
    let nO = null,
      ZO = !1;
    const LO = new class {
      constructor(II) {
        this.QA = II, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.GO = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(II, RI, sI) {
        (0, ls.e)(II) && (this.lossPending = !1);
        const WI = sI - this.lastFrameMs;
        this.lastFrameMs = sI, this.lossPending && RI && (0, ls.j)(II) ? (null === this.undrawnSinceMs || WI > 1e3) && (this.undrawnSinceMs = sI) : this.undrawnSinceMs = null, this.show(this.GO || null !== this.undrawnSinceMs && sI - this.undrawnSinceMs >= 2e3)
      }
      hold(II) {
        this.GO = II, this.show(II || this.shown)
      }
      stop() {
        this.GO = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(II) {
        II !== this.shown && (this.shown = II, this.QA(II))
      }
    }((II => {
      MI.m.QA(JI.n, II)
    }));
    let CO = !1;
    const FO = new class {
        constructor(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xs.l;
          this.QA = II, this.hidden = RI, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(II) {
          this.end(), this.countdown = new Xs.e(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !II()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var II;
          null === (II = this.countdown) || void 0 === II || II.stop(), this.countdown = null, this.show(null)
        }
        show(II) {
          II !== this.stuck && (this.stuck = II, this.QA(II))
        }
      }((II => {
        MI.m.QA(JI.e, II)
      })),
      iO = new class {
        constructor(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.cA = II, this.now = RI, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(II, RI) {
          this.watched.has(II) || (this.watched.add(II), II.addEventListener("webglcontextlost", (() => {
            RI() && this.contextLost()
          })), II.addEventListener("webglcontextrestored", (() => {
            RI() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(II, RI) {
          (0, ls.j)(II) && RI && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(II) {
          const RI = this.lastRestore;
          return null !== RI && II - RI.atMs < 3e4 ? RI : null
        }
        contextRestored() {
          const II = this.take();
          if (null === II) this.lastRestore = null;
          else {
            var RI, sI;
            const WI = this.unheldRestore(II.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (RI = null === WI || void 0 === WI ? void 0 : WI.firstLostAtMs) && void 0 !== RI ? RI : II.lostAtMs,
              asked: null !== (sI = null === WI || void 0 === WI ? void 0 : WI.asked) && void 0 !== sI && sI || II.asked
            };
            const QI = II.asked ? "restore_context" : "natural";
            this.cA(`webgl_restored_${QI}_${II.delay}`, `WebGL2 context restored (${QI}, wasm)`)
          }
        }
        gaveUp() {
          const II = this.take();
          if (null !== II) {
            var RI;
            const sI = this.unheldRestore(II.lostAtMs),
              WI = null === sI ? II.delay : (0, As.o)(this.now() - sI.firstLostAtMs),
              QI = II.asked || null !== (RI = null === sI || void 0 === sI ? void 0 : sI.asked) && void 0 !== RI && RI ? "restore_tried" : "restore_untried";
            this.cA(`webgl_rejoin_${QI}_${WI}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const II = this.lostAtMs;
          return null === II ? null : (this.lostAtMs = null, {
            lostAtMs: II,
            delay: (0, As.o)(this.now() - II),
            asked: this.asked
          })
        }
      }(qW.reportRenderRecovery),
      mO = new class {
        constructor(II) {
          var RI, sI, WI, QI;
          this.deps = II, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (RI = II.storage) && void 0 !== RI ? RI : zs.n, this.now = null !== (sI = II.now) && void 0 !== sI ? sI : performance.now.bind(performance), this.wallNow = null !== (WI = II.wallNow) && void 0 !== WI ? WI : Date.now, this.setTimer = null !== (QI = II.setTimer) && void 0 !== QI ? QI : (II, RI) => {
            setTimeout(II, RI)
          }
        }
        watch(II, RI) {
          this.watched.has(II) || (this.watched.add(II), II.addEventListener("webglcontextlost", (() => {
            RI() && this.lost()
          })), II.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const II = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = II, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = II, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const II = this.now(),
            RI = ++this.generation;
          this.setTimer((() => {
            RI === this.generation && this.end("restored", II)
          }), 3e4)
        }
        reload(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (RI ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void II();
          this.heldReload = II, this.deps.hold(!0);
          const sI = ++this.generation,
            WI = () => this.lastLostAtMs + es.c + 5e3,
            QI = () => {
              this.setTimer(TI, Math.max(0, Math.min(5e3, WI() - this.now())))
            },
            TI = () => {
              sI === this.generation && (this.deps.probe() ? this.release("cleared_reload", II) : this.now() >= WI() ? this.release("gave_up", II) : QI())
            };
          QI()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const RI = (0, cs.f)(this.storage);
          null !== RI && this.writeMarker(II ? {
            lostAt: RI.lostAt
          } : {
            ...RI,
            leftAt: this.wallNow()
          })
        }
        release(II, RI) {
          this.end(II), RI()
        }
        end(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const sI = this.firstLostAtMs;
          if (this.clear(), null !== sI) {
            const {
              code: WI,
              message: QI
            } = (0, cs.k)(II, RI - sI);
            this.deps.cA(WI, QI)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(cs.d)
        }
        writeMarker(II) {
          this.storage.setItem(cs.d, II)
        }
      }({
        cA: qW.reportRenderRecovery,
        probe: () => qs("rust_webgl1" === (0, dT.J)()),
        hold: II => {
          LO.hold(II)
        }
      });
    let VO = !1,
      DO = !0,
      BO = null,
      tO = !1,
      fO = !1;

    function YO() {
      if (null === cO) return null;
      const {
        canvas: II,
        element: RI,
        backend: sI
      } = cO, WI = {
        canvas: RI,
        renderer: Ss.b[sI]
      };
      return II === RI ? WI : {
        ...WI,
        contextEvents: II,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: II
      }
    }

    function UO() {
      return wg ??= Promise.all([sI.e(176), sI.e(99), sI.e(242), sI.e(266), sI.e(160), sI.e(269), sI.e(159), sI.e(102), sI.e(241), sI.e(101), sI.e(55), sI.e(268), sI.e(79)]).then((() => sI(56016))).then((II => (Xg = II, Object.assign(globalThis, {
        bloxdPreviewPage: II.pagePreviews()
      }), II)), (II => {
        throw wg = null, II
      })), wg
    }

    function GO() {
      return qg ??= sI.e(77).then((() => sI(57459))).catch((II => {
        throw qg = null, new UI.d(II)
      })), qg
    }
    class uO {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(II) {
        return null !== this.host ? II(this.host) : UO().then((RI => (this.host ??= new RI.WasmPreviewHost(RI.pagePreviews()), II(this.host))))
      }
      openMob(II) {
        return this.open((RI => RI.openMob(II)))
      }
      openPet(II) {
        return this.open((RI => RI.openPet(II)))
      }
      openMobLineup(II) {
        return this.open((RI => RI.openMobLineup(II)))
      }
      openCharacter(II, RI) {
        return this.open((sI => sI.openCharacter(II, RI)))
      }
    }

    function NO() {
      Jg || (Jg = !0, ST.j.setHost(new uO), (0, kW.i)(), ET.e.setFollower(eA), Object.assign(globalThis, {
        bloxdPreviews: ST.j
      }))
    }

    function aO() {
      UO().then((II => {
        II.pagePreviews().prefetch()
      }), (() => {}))
    }

    function oO() {
      let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (zg) return;
      zg = !0, VO = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), DO = !VO, console.info(`${Ue} starting`), cg || (cg = !0, (0, JI.jb)(new ks(kl, rl, YO)), (0, cI.k)(new bs), (0, JI.fb)(new xs((() => performance.now() - MM))), (0, JI.Z)()), VO && MI.m.subscribe("appManagerUpdated|gameState", El), NO(), (0, qW.setCrashScreen)(YA), (0, gT.n)(), (0, ss.i)();
      let RI = null;
      try {
        RI = Be("0v632xddm7zs", (() => {
          var II, RI;
          return null !== (II = null === (RI = Lg) || void 0 === RI ? void 0 : RI.ws) && void 0 !== II ? II : null
        }), II, "ynvkmdcogq")
      } catch (QI) {
        console.error(`${Ue} probes`, QI)
      }
      const WI = function() {
        const II = (0, VQ.m)(),
          RI = (0, VQ.f)();
        let sI = !1;
        return WI => {
          II && !sI && (sI = !0, (0, qW.reportStaleBuildReload)(II, RI, WI))
        }
      }();
      MA(), VO || function() {
        const II = function(II) {
          var RI;
          const sI = new URLSearchParams(II),
            WI = sI.get("game");
          return WI ? {
            game: WI,
            lobby: null !== (RI = sI.get("lobby")) && void 0 !== RI ? RI : null
          } : null
        }(window.location.search);
        if (II) return (0, nR.k)(II.game) && MA().request(), void hO(II.game, II.lobby);
        const RI = new URLSearchParams(window.location.search).get("ws");
        if (!RI) return;
        rg.then((II => {
          II && async function(II, RI) {
            try {
              await (0, UI.l)(II), nM = Ll(new WebSocket(RI)), null !== nM && kT.e.setGame(null), PO()
            } catch (QI) {
              console.error(`${Ue} ?ws=${RI} did not attach`, QI)
            }
          }(II, RI)
        }))
      }(), async function(II) {
        var RI, WI, TI, eI, gI, OI;
        if ("undefined" === typeof WebAssembly) return al("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const lI = (0, dT.ab)();
        let cI = await (0, dT.V)();
        if (Pl(cI) && function() {
            const II = Date.now();
            return !(0, YR.q)((0, YR.u)(), hl, II, YR.b) && (0, YR.o)(hl, II, YR.b)
          }()) {
          const II = IA(cI, lI),
            RI = await async function(II) {
              let {
                decline: RI,
                detail: sI,
                details: WI
              } = II;
              console.warn(`${Ue} ${sI}: waiting for a WebGL context`);
              const QI = performance.now(),
                TI = await LT({
                  sleep: (II, RI) => (0, yR.b)(II, RI).catch((() => {})),
                  repick: async () => {
                    const II = await (0, dT.db)();
                    return Pl(II) ? null : {
                      qz: II
                    }
                  },
                  showScreen: II => {
                    const sI = (0, HR.k)("blockedAfterLoss" === RI ? "graphicsLost" : "noContext");
                    return rR({
                      ...sI,
                      cancel: VO ? sI.cancel : null
                    }, II)
                  }
                }),
                eI = String(Math.round(performance.now() - QI));
              if (null === TI.picked) {
                const II = TI.gaveUp ? "waited" : "left";
                return (0, qW.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: TI.tries,
                  detail: `${sI}; ${II}`,
                  details: {
                    ...WI,
                    waitedMs: eI
                  }
                }), TI.gaveUp ? {
                  gaveUp: !0
                } : ((0, AR.f)("/"), null)
              }
              const {
                qz: gI
              } = TI.picked;
              if (!(0, us.o)(gI)) {
                var MI;
                const II = null !== (MI = null === gI || void 0 === gI ? void 0 : gI.backend) && void 0 !== MI ? MI : "none";
                (0, qW.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: TI.tries,
                  detail: sI,
                  details: {
                    ...WI,
                    backend: II,
                    waitedMs: eI
                  }
                }), null !== gI && (0, dT.Z)(gI.backend)
              }
              return TI.picked
            }(II);
          if (null === RI) return null;
          if ("gaveUp" in RI) return (0, qW.setCrashBackend)("unsupported"), al("browser", II.decline, II.detail, {
            ...II.details,
            afterWait: "true"
          }), null;
          cI = RI.qz
        }
        const zI = await async function(II, RI) {
          const sI = (0, us.o)(II) ? IA(II, RI) : null;
          if (null === sI || void 0 === sI || !sI.retries) return II;
          console.warn(`${Ue} ${sI.detail}: picking again in ${ol} ms`), await new Promise((II => {
            setTimeout(II, ol)
          }));
          const WI = await (0, dT.db)();
          if (!(0, us.o)(WI)) {
            var QI;
            (0, qW.reportNoBackendRetry)("reprobed", sI.decline, sI.detail, {
              ...sI.details,
              backend: null !== (QI = null === WI || void 0 === WI ? void 0 : WI.backend) && void 0 !== QI ? QI : "none"
            }), null !== WI && (0, dT.Z)(WI.backend)
          }
          return WI
        }(cI, lI);
        if ((0, qW.setCrashBackend)((0, us.o)(zI) ? "unsupported" : null !== (RI = null === zI || void 0 === zI ? void 0 : zI.backend) && void 0 !== RI ? RI : "none"), (0, us.o)(zI)) return function(II) {
          let {
            decline: RI,
            detail: sI,
            details: WI,
            retries: QI
          } = II;
          if (QI && (0, fR.n)()) return (0, qW.reportNoBackendRetry)("reload", RI, sI, WI), void RA(`${sI}, again after ${ol} ms`);
          al("browser", RI, sI, QI ? {
            ...WI,
            afterReload: String(fR.A)
          } : WI)
        }(IA(zI, lI)), null;
        if ((0, UW.w)("render")) try {
          const {
            startRenderDebug: II
          } = await Promise.all([sI.e(99), sI.e(63)]).then((() => sI(6257)));
          II(zI)
        } catch (KR) {
          console.warn("The render debug topic didn't load", KR)
        }
        if ((0, UW.w)("renderlite")) try {
          const {
            startRenderLite: II
          } = await Promise.all([sI.e(334), sI.e(64)]).then((() => sI(57464)));
          qO = II(zI)
        } catch (KR) {
          console.warn("The renderlite debug topic didn't load", KR)
        }
        if ((0, UW.w)("stall")) try {
          const {
            startStallDebug: II
          } = await sI.e(72).then((() => sI(57471)));
          XO = II()
        } catch (KR) {
          console.warn("The stall debug topic didn't load", KR)
        }
        if ((0, UW.w)("playercount")) try {
          const {
            startPlayerCountDebug: II
          } = await Promise.all([sI.e(335), sI.e(61)]).then((() => sI(57477)));
          II()
        } catch (KR) {
          console.warn("The playercount debug topic didn't load", KR)
        }
        if ((0, UW.w)("renderprobe")) try {
          const {
            startRenderProbe: II
          } = await sI.e(65).then((() => sI(57480)));
          II(zI)
        } catch (KR) {
          console.warn("The renderprobe debug topic didn't load", KR)
        }
        if ("webgl" === (null === zI || void 0 === zI ? void 0 : zI.backend) && VO && "address" !== fR.v.reason) {
          const II = (0, FQ.c)(zI);
          null !== II && (0, UR.k)(II)
        }
        const qI = null !== (WI = null === zI || void 0 === zI ? void 0 : zI.backend) && void 0 !== WI ? WI : null;
        sO.adapter = null !== (TI = null === zI || void 0 === zI ? void 0 : zI.adapter) && void 0 !== TI ? TI : null, sO.boundAtMs = null, sO.indirectHangs = null, sO.restoresSkipped = null;
        const XI = !(0, us.hb)();
        null === zI || (0, us.C)(zI.reason) || console.info(`${Ue} drawing with ${zI.backend}: ${zI.reason}`);
        const wI = (0, dT.F)();
        dI("previews"), dg(!0), (0, UI.w)((II => {
          try {
            null !== qI && (MO = II.startSkyFeed, QA(), function(II) {
              var RI, sI;
              TO = II.rasterText, LM = II.setTextLocalPlayer, II.setTextLocalPlayer(null !== (RI = null === (sI = ZM) || void 0 === sI ? void 0 : sI.info.playerDbId) && void 0 !== RI ? RI : null), eO = II.drainTextRerasters, gO = II.loadTextIcons, II.warmText((() => kO)), II.textChanged(QO), kO && setTimeout(gO, 0)
            }(II), OO = II.startShellAnalytics, JA())
          } finally {
            fO || (wO = II.followMenuPrefs({
              setSoundPrefs: jl,
              setEnvPrefs: nl,
              setUiPrefs: dl,
              setLookPrefs: Zl
            }))
          }
        })), (0, UI.m)(Sg).catch((II => {
          console.warn(`${Ue} the game code did not load: a join asks again`, II)
        }));
        const EI = (0, dT.m)(zI);
        let kI, bI;
        EI.catch((() => {}));
        const SI = (0, rW.e)();
        "loading" === (0, CR.s)() && (nI(), dI("load"));
        try {
          const II = null === qI ? null : await (await UO()).pagePreviews().beginSession();
          kI = function(II) {
              const RI = null !== II && void 0 !== II ? II : document.createElement("canvas");
              RI.id = "wasm-game-canvas", (0, BT.m)();
              const sI = (0, Es.c)(),
                WI = (0, Es.g)(sI);
              RI.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, DT.g)(RI, WI), (0, Es.b)(RI, sI), RI.width = WI.bufferWidth, RI.height = WI.bufferHeight;
              const QI = document.createElement("div");
              return QI.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", QI.append(RI), bl(QI, DO), BO = QI, document.body.append(QI), RI
            }(II), bI = hW(kI, SI, "webgl" === qI, null === II && null === (0, dT.P)()), iO.watch(bI, BA), mO.watch(bI, BA),
            function(II) {
              if (NA.has(II)) return;
              NA.add(II), II.addEventListener("webglcontextlost", (() => {
                var II;
                const RI = null !== vM && FA(),
                  sI = null === (II = window.bloxdRenderDebug) || void 0 === II ? void 0 : II.vaos;
                setTimeout((() => {
                  var II, WI, QI, TI, eI;
                  null === (II = qO) || void 0 === II || II.glContextLost(RI, sI, null !== (WI = null !== (QI = !1 === (null === (TI = Eg) || void 0 === TI ? void 0 : TI.isStopped) ? Eg.addDistanceInUse() : null) && void 0 !== QI ? QI : null === (eI = uA()) || void 0 === eI ? void 0 : eI.horizontal) && void 0 !== WI ? WI : null)
                }), 0)
              }))
            }(bI)
        } catch (QI) {
          return ZI("fetch"), await gc({
            site: oe,
            error: QI
          }, (() => {
            (0, qW.showUnsupported)((0, HR.p)("fetch"), Ie.h.fetch, `the previews did not load: ${String(QI)}`)
          })), null
        }
        let HI;
        nI(), dI("loading" === (0, CR.s)() ? "load" : "build");
        try {
          HI = await EI
        } catch (QI) {
          return ZI("fetch"), await gc({
            site: oe,
            error: QI
          }, (() => {
            (0, qW.showUnsupported)((0, HR.p)("fetch"), Ie.h.fetch, `the ${null!==qI&&void 0!==qI?qI:"client"} build did not load: ${String(QI)}`)
          })), null
        }
        const pI = (0, dT.i)(),
          vI = !pI && !0 !== zs.n.getItem(Ge),
          KI = !pI && "loading" === (0, CR.s)();
        dI("load"), await (0, jT.e)(HI, {
          reloadFailedDownload: vI
        }), KI && !(0, CR.H)() && await (0, jT.e)(HI, {
          reloadFailedDownload: vI
        });
        let rI = !1,
          LI = !1;
        const CI = (0, CR.m)();
        if (!(0, CR.H)() && ("compile" === CI || "instantiate" === CI) && (0, CR.D)()) {
          const II = (0, CR.g)();
          console.warn(`${Ue} the wasm client did not ${CI} here (${II}): loading it again`);
          const RI = await async function(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nT,
              sI = !1,
              WI = 0;
            for (const QI of RI) {
              if (!II.retryable()) break;
              if (II.outOfMemory() && (sI = !0, "spent" === II.stepDownMemory())) return {
                recovered: !1,
                tries: WI,
                outOfMemory: sI,
                spent: !0
              };
              if (await II.sleep(QI), WI++, await II.retry()) return {
                recovered: !0,
                tries: WI,
                outOfMemory: sI,
                spent: !1
              }
            }
            return sI ||= II.outOfMemory(), {
              recovered: !1,
              tries: WI,
              outOfMemory: sI,
              spent: !1
            }
          }({
            sleep: II => (0, yR.b)(II),
            outOfMemory: () => (0, Fs.c)((0, CR.j)()),
            retryable: CR.D,
            stepDownMemory: () => "instantiate" !== (0, CR.m)() || !sA() || (0, AW.x)() ? "none" : "halve" === (0, AW.u)() ? "halved" : "spent",
            retry: jT.g
          });
          rI = RI.outOfMemory, LI = RI.spent;
          const {
            tries: sI,
            recovered: WI
          } = RI, QI = WI ? II : (0, CR.g)();
          (0, qW.reportLoadRecovery)({
            step: "load",
            stage: CI,
            oom: rI,
            outcome: WI ? "recovered" : "gaveUp",
            tries: sI,
            detail: QI
          })
        }
        xI ??= performance.now();
        const FI = Hg;
        if (!(0, CR.H)()) {
          (0, CR.G)() && "compile" !== CI && "instantiate" !== CI && zs.n.setItem(Ge, !0);
          const II = (0, CR.m)();
          if (ZI("instantiate" === II || null === II ? `instantiate_${jI((0,CR.j)())}` : II), "call" === II) fA({
            site: as.z,
            error: (0, CR.j)(),
            header: null
          }, FI);
          else {
            const RI = null !== II && void 0 !== II ? II : "instantiate",
              sI = () => {
                (0, qW.showUnsupported)((0, HR.p)(RI), Ie.h[RI], (0, CR.g)())
              },
              WI = "compile" === CI || "instantiate" === CI ? CI : II;
            if ("compile" === WI || "instantiate" === WI) {
              const II = rI || (0, Fs.c)((0, CR.j)());
              if (VO && (II && sA() ? !LI && "spent" !== (0, AW.u)(Date.now(), !0) : (0, fR.n)())) {
                const RI = (0, CR.g)();
                return (0, qW.reportLoadReload)((0, HR.p)(WI), Ie.h[WI], RI), RA(`the wasm client ${II?"ran out of memory to":"did not"} ${WI} here (${RI})`), null
              }(0, qW.showUnsupported)(II ? "memory" : (0, HR.p)(WI), Ie.h[WI], (0, CR.g)())
            } else if ("fetch" === RI) {
              const II = [HI.url().href, BR.g.url().href];
              await gc({
                site: oe,
                error: (0, CR.g)(),
                urls: II
              }, (() => {
                sI()
              }))
            } else sI()
          }
          return null
        }(0, iR.W)(HI.url()) && (0, qW.reportUnstreamedCoreLoad)();
        const iI = (0, CR.t)();
        let mI, VI = FI;
        dI("core");
        try {
          VI = {
            ...FI,
            wasm: iI.uA()
          };
          const {
            aX: II
          } = HI.bindings, RI = II.NTI();
          if (RI !== Zs.A) return ZI("core_other"), fA({
            site: as.d,
            error: `core ABI ${RI}, page ABI ${Zs.A}`,
            header: null
          }, VI), null;
          const [sI, WI] = (0, Zs.Ce)();
          mI = new II(sI, WI)
        } catch (QI) {
          return ZI(`core_${jI(QI)}`), fA({
            site: as.d,
            error: QI,
            header: null
          }, VI), null
        }
        ZI("ok"), Hg = VI, pg = HI.bindings;
        const DI = new as.k(mI, CR.p, {
          onCrash: II => {
            var RI;
            null === (RI = qO) || void 0 === RI || RI.crashed(II),
              function(II, RI, sI, WI) {
                if ("webgpu" !== RI || (0, dT.e)()) return !1;
                const QI = function(II) {
                  if (II.site === as.g && (0, us.q)(II.error)) return "frames_refused";
                  return II.site === ue && (0, us.s)(II.error) ? "start_failed" : null
                }(II);
                if (null === QI) return !1;
                if (null !== (0, us.fb)(QI, WI, (0, Ns.e)(II.error))) return (0, qW.countRenderLost)(QI, II.error, sO), !1;
                return es.A.reloaded(null, !1), (0, qW.reportRenderReload)("webgpu", "start_failed" === QI ? 0 : 1, sI, {
                  cause: QI,
                  error: II.error,
                  context: sO,
                  session: aA(null)
                }), xA(), !0
              }(II, qI, VI, XI) || fA(II, VI)
          },
          onNetEvent: EA,
          onReconnectGrace: Gl,
          onJoinPreloadEnded: Ul,
          onCoreErrors: (II, RI) => {
            var sI, WI;
            II.some((II => {
              let {
                code: RI
              } = II;
              return RI === Zs.G.RenderDeviceLost
            })) && ((0, dT.B)(), (0, gs.h)(), LO.deviceLost(), "webgpu" === qI && ((0, Ns.i)(WO), es.A.lost())), null === (sI = qO) || void 0 === sI || sI.coreErrors(II);
            const QI = () => {
              (0, qW.reportCoreErrors)(II, RI, VI, ((II, RI) => {
                var sI;
                return II === Zs.G.EnvUnknownSky ? (0, qW.unknownSkyWords)(GR.c.get("skyBox")) : II === Zs.G.RenderDeviceLost ? (0, qW.deviceLossWords)(RI, sO.boundAtMs) : null === (sI = WO) || void 0 === sI ? void 0 : sI.aTI(II, RI)
              }))
            };
            II.some((II => {
              let {
                code: RI
              } = II;
              return RI === Zs.G.EnvUnknownSky
            })) ? queueMicrotask(QI) : QI(), null === (WI = sM) || void 0 === WI || WI.coreErrors(II)
          },
          onRenderReload: (II, RI, sI) => {
            ! function(II, RI, sI, WI, QI, TI) {
              var eI;
              if ((0, dT.e)()) return;
              const gI = RI === Zs.jd.WEBGPU,
                MI = WI === Zs.jd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                OI = WI === Zs.jd.RESTORE_LOST,
                lI = gI && (0, es.k)(sO.adapter, sI, "lost" === MI, OI),
                cI = (0, Ns.k)(WO);
              null === (eI = qO) || void 0 === eI || eI.reload(gI, sI, MI, null === cI || void 0 === cI ? void 0 : cI.message);
              const zI = gI ? (0, us.fb)(MI, QI, cI) : null;
              if (null !== zI) {
                (0, qW.countRenderLost)(MI, cI, sO);
                const RI = void 0 === cI ? "" : ` (${cI.message})`;
                return void II.crash(qW.RENDER_RELOAD_SITE, new Error(`${(0,qW.renderReloadMessage)("webgpu",MI,sI)} and ${zI}${RI}`))
              }
              const JI = gI ? "webgpu" : "webgl1" === TI ? "webgl1" : "webgl";
              "lost" === MI && (0, dT.B)();
              if (!gI) {
                if (iO.gaveUp(), !(0, fR.n)()) {
                  (0, qW.countRenderLost)(MI, cI, sO);
                  const RI = void 0 === cI ? "" : ` (${cI.message})`;
                  return void II.crash(qW.RENDER_RELOAD_SITE, new qW.GraphicsLostError(`${(0,qW.renderReloadMessage)(JI,MI,sI)} and ${fR.e}${RI}`))
                }
                console.warn(`${Ue} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, qW.reportRenderReload)(JI, sI, Hg, {
                from: "game",
                cause: MI,
                restoreLost: OI,
                adapterRemembered: lI,
                error: cI,
                context: sO,
                session: aA(II.sunShadowsHeld())
              }), (0, dT.t)();
              const qI = (0, AI.f)();
              let XI = !1;
              const wI = () => {
                XI || (XI = !0, gI && "lost" !== MI ? xA() : mO.reload(xA, gI))
              };
              let EI = null;
              const kI = (0, AI.q)((() => {
                null !== EI && clearTimeout(EI), qI ? setTimeout(wI, bA) : wI()
              }));
              !XI && qI && (EI = setTimeout((() => {
                kI(), wI()
              }), kA))
            }(DI, II, RI, sI, XI, qI)
          },
          onEnvEvent: II => {
            var RI;
            II.kind === Zs.W.SkyImages ? null === (RI = Pg) || void 0 === RI || RI.onEvent(II.payload) : II.kind === Zs.W.EnvLighting && (yg = 1 === II.payload[0])
          },
          onImages: II => {
            var RI;
            null === (RI = hg) || void 0 === RI || RI.onEvent(II)
          },
          onModelRequest: II => {
            var RI;
            null === (RI = Ng) || void 0 === RI || RI.request(II)
          },
          onModelTaken: (II, RI) => {
            var sI;
            null === (sI = Ng) || void 0 === sI || sI.taken(II, RI)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(II, RI) {
                const sI = xg;
                if (null === sI || II.isStopped) return;
                sI.restore((II => {
                  (0, qW.reportTerrainTextureFailure)(II, RI)
                })).then((RI => {
                  !1 !== RI || II.isStopped ? !0 === RI && console.info(`${Ue} terrain textures handed over again after the renderer lost them`) : console.warn(`${Ue} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(DI, VI)
            }))
          },
          onKeepAlive: II => {
            const RI = null === vM ? void 0 : KM.get(vM);
            void 0 !== RI && oQ(RI, II)
          },
          onSends: () => {
            ! function(II) {
              const RI = performance.now();
              if (II.forEachNetOut(VA), CA(II), (0, as.S)(II, {
                  worldgen: Fg,
                  mesh: Dg
                }), null !== zO) try {
                zO.sendsWent(II, RI, performance.now())
              } catch (QI) {
                wA(QI)
              }
            }(DI)
          }
        }, "webgpu" === qI);
        if (Eg = DI, null === (eI = ws.c.wasmNetReady) || void 0 === eI || eI.call(ws.c, (() => DI.isStopped ? 0 : DI.netKeptFrames)), null !== II) {
          DI.setAntiCheatProbes(ie(CR.p, II.checks)), II.watchHeld(Ve.CoreFrame, (() => DI.frame)), II.watchHeld(Ve.GlueFrame, (() => mI.frame));
          const RI = function(II, RI) {
            const sI = new me(RI);
            let WI = !1;
            sI.nA(II.nA());
            const QI = (0, NQ.hb)((() => {
              sI.nA(II.nA())
            }), De);
            let TI = 6 * (0, NQ.V)() | 0;
            const eI = () => {
              ++TI < 6 || (TI = 0, II.checks.stackCheck() && (WI = !0))
            };
            (0, le.d)(eI);
            const gI = () => {
              const RI = II.checkPadCall();
              0 !== RI && sI.setFlags(RI)
            };
            return (0, Oe.i)(gI), {
              onSend: eI,
              beforeFrame: () => {
                WI && sI.originStackHit() && (WI = !1)
              },
              onEvent: RI => {
                const WI = II.checkEvent(RI);
                sI.value(Zs.g.ProbeUsedProp, II.usedProp()), 0 !== WI && sI.setFlags(WI)
              },
              stop: () => {
                (0, NQ.ib)(QI), (0, le.c)(eI), (0, Oe.h)(gI)
              }
            }
          }(II, ((II, RI, sI) => {
            let WI = !1;
            return Ic(DI, (() => {
              WI = DI.rings.input.writeRecord(Zs.xb.AntiCheat, II, RI, sI, 0)
            })), WI
          }));
          DI.isStopped ? RI.stop() : Gg = RI
        }
        lg = (II, RI, sI) => DI.rings.cmd.writeCmd(II, RI, sI), Ag = II => DI.rings.cmd.growForCmd(II), EM = !1, QA(), (0, UI.z)(DI, {
          core: mI,
          memory: CR.p,
          staleOr: (II, RI, sI, WI) => gc({
            site: II,
            error: RI
          }, sI, WI),
          reportReplayFault: (II, RI) => {
            (0, qW.reportReplayFault)(II, RI, Hg)
          },
          reportCameraFault: II => {
            (0, qW.reportCameraDirectorFault)(II, Hg)
          },
          audio: Sg,
          options: GR.c,
          onNetEvent: EA,
          sessionInfo: II => {
            var RI;
            return (null === (RI = ZM) || void 0 === RI ? void 0 : RI.conn) === II ? ZM.info : null
          },
          onEventOverflow: Xl,
          replayShaderPack: II => {
            var RI;
            null === (RI = sM) || void 0 === RI || RI.replay(II)
          },
          hasPackModel: II => {
            var RI, sI;
            return null !== (null !== (RI = null === (sI = TA()) || void 0 === sI ? void 0 : sI.modelUrl(II)) && void 0 !== RI ? RI : null)
          },
          connectionSuspended: () => {
            var II, RI;
            return null !== (II = null === (RI = FM) || void 0 === RI ? void 0 : RI.resume.isResuming()) && void 0 !== II && II
          },
          beforeWrite: () => (!JM && DI.rings.net.cursor > 0 && pA(DI, !1, "all"), !DI.isStopped),
          beforeOp: () => (!JM && DI.netWrittenSinceFrame > 0 && pA(DI, !1, "budget"), !DI.isStopped)
        }), (0, YI.J)({
          lockPointer: () => {
            if (!eQ(kI)) return !1;
            try {
              Promise.resolve(kI.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, SR.d)()
          },
          leaveGame: () => {
            ql()
          },
          canvas: () => kI
        }), ug = (0, YI.v)((() => {
          var II;
          const RI = (0, UI.k)();
          null === (II = (0, UI.s)()) || void 0 === II || II.followCursorAim(!0 === (null === RI || void 0 === RI ? void 0 : RI.isSessionLive) ? RI : null)
        })), SM && DI.setUiPrefs(SM);
        HM && DI.setEnvPrefs(HM);
        pM && DI.setLookPrefs(pM);
        const BI = iT ? mT(iT.preventMovement) : null;
        BI && Kl(BI);
        const tI = (0, AW.o)(),
          fI = (0, AW.i)(DI, tI);
        Yg = tI.basis, (0, dW.n)((0, bW.d)(null === fI ? null : (0, lW.m)(fI), (0, bW.j)())), fg = fI;
        const GI = (0, mR.c)();
        let uI = 1 / 0,
          NI = !0,
          aI = tI.shedFootprintBytes;
        const oI = new eT.d(GI, (() => mI.lw()), (II => {
          DI.crash(as.r, II)
        }));
        Bg = oI, tg = oI, (0, SW.k)(yA), null !== fI && oI.setCeiling(Math.min((0, eT.q)(fI), uI, (0, AW.q)()));
        if (NI) {
          oI.setShed((II => {
            const RI = DI.shedMemory("joinReserve" !== II && "gcPressure" !== II);
            return null !== RI && (null === fg || RI < fg) && (fg = RI, (0, dW.n)((0, bW.d)((0, lW.m)(RI), (0, bW.j)()))), RI
          }), ((II, RI, sI) => {
            1 === RI ? (0, qW.reportMemoryShed)(II, sI, Hg) : console.warn(`${Ue} wasm memory: shed again (${II}): shed ${RI}`, sI.wasmMemoryShed)
          }), (() => DI.addDistanceInUse()));
          const II = (0, us.S)(iI);
          oI.setFootprint(new GT.c(aI, {
            storedChunks: () => mI.oTI(),
            gpuBytes: () => {
              var RI;
              return null !== (RI = null === II || void 0 === II ? void 0 : II.PTI()) && void 0 !== RI ? RI : 0
            },
            jsHeapBytes: GT.j,
            jsHeapFloorBytes: (0, GT.g)((0, vW.b)())
          })), (0, KW.g)("wasm", oI, (() => {
            Sg.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          Bg === oI && (oI.refreshStats(), hA(oI))
        })), document.addEventListener("visibilitychange", jA), window.addEventListener("pagehide", nA), window.addEventListener("pagehide", SA), window.addEventListener("pagehide", HA), !1;
        const [PI, yI] = (0, EW.d)();
        EO = (0, bW.m)((II => {
          const RI = (0, bW.o)(II, (0, bW.j)());
          return DI.setChunkAddDistance(RI.horizontal, RI.vertical)
        }), {
          horizontal: PI,
          vertical: yI
        }), DI.setAmbientOcclusion(!0 !== zs.j.getItem("disableAmbientOcclusion")), DI.setPoseLod(!0 !== zs.j.getItem(LR.bb)), DI.setDebugLog(Zs.M.Look, !0), DI.setDebugLog(Zs.M.CameraSet, !0), (0, NT.startLookDebug)("wasm", {
          look: () => DI.takeDebugLog(Zs.M.Look),
          cameraSets: () => DI.takeDebugLog(Zs.M.CameraSet)
        }), (0, UW.w)("remesh") && (DI.setDebugLog(Zs.M.Remesh, !0), hI = () => DI.takeDebugLog(Zs.M.Remesh), hT = new yT((0, aT.o)(), hI));
        var hI;
        const IR = function(II, RI, sI, WI) {
          const QI = new pQ,
            TI = II => zs.j.getItem(II);
          QI.sync(TI, RI), (0, Os.U)();
          const eI = (0, MI.o)("customBindingsChanged", (() => {
            QI.sync(TI, RI)
          }));
          (0, CW.v)(RI);
          const gI = new Set,
            OI = (0, YI.v)((() => {
              var II;
              gI.size > 0 && dQ() && !0 === (null === (II = (0, UI.k)()) || void 0 === II ? void 0 : II.localPlayerAlive()) && MI.m.QA("usedKeyboard")
            })),
            lI = qQ.d.heldSizer((() => (0, Es.k)(II))),
            AI = zQ(II, RI, {
              prevents: II => QI.prevents(II) && !(0, FW.w)(),
              keyPressed: II => {
                QI.moves(II) && (gI.add(II), dQ() ? MI.m.QA("usedKeyboard") : LW.l && (0, cR.f)(cR.b.get("gameState")) && !(0, FW.n)() && MI.m.QA(JI.L))
              },
              keyReleased: II => {
                gI.delete(II)
              },
              keysReleased: () => {
                gI.clear()
              },
              resized: () => {
                KQ.h.measure(II.getBoundingClientRect()), (0, XQ.l)()
              },
              sizeCanvas: lI,
              watchRenderScale: RI => {
                const sI = (0, Es.o)(II, RI),
                  WI = qQ.d.onRelease(RI),
                  QI = JQ.e.onRelease(RI);
                return () => {
                  sI(), WI(), QI()
                }
              },
              coverHeld: () => JQ.e.isHeld(),
              touchStarting: () => {
                KQ.h.measure(II.getBoundingClientRect())
              },
              viewShown: sI,
              touchUiShown: () => cR.b.get("isTouchScreen"),
              ctrlCombosAreGames: dQ,
              inspect: (II, RI, sI) => {
                QI.checks(RI, sI) && WI(II)
              },
              canLock: () => eQ(II)
            }),
            cI = (0, sW.c)(RI);
          return () => {
            eI(), OI(), (0, CW.v)(null), cI(), AI()
          }
        }(kI, ((II, RI, sI, WI, QI) => {
          Ic(DI, (() => {
            DI.rings.input.writeRecord(II, RI, sI, WI, QI)
          })), !qM && (0, CQ.e)(II, QI) && (0, CQ.c)((() => {
            Eg !== DI || fO || DI.isStopped || !iA() || pA(DI, !1, "budget", !1)
          }))
        }), (() => DO), (II => {
          var RI;
          null === (RI = Gg) || void 0 === RI || RI.onEvent(II)
        }));
        if (DI.isStopped) return IR(), null;
        Cg = IR;
        const RR = () => !DI.isStopped && !tO;
        if (DI.isStopped) return null;
        (0, CR.M)((() => {
          "call" === (0, CR.m)() && DI.crash(as.z, (0, CR.j)())
        }));
        const sR = (0, as.T)(DI.rings.worker, (() => {
          pA(DI, !1, document.hidden ? "all" : "budget")
        }));
        Fg = function(II, RI, sI) {
          return Rc().then((II => {
            let {
              prefetchWorldgenWorker: RI
            } = II;
            RI()
          }), (() => {})), new Te({
            module: (0, CR.q)(),
            decodeSettings: II => {
              const RI = (0, UI.s)();
              if (null === RI) throw new Error("no game code to decode the world-gen seed with");
              return RI.decodeMapSettings(II)
            },
            loadWorker: sc,
            onMapWithoutWorldgen: () => {
              Wc((II => {
                let {
                  stopWorldgenWorkerPrefetch: RI
                } = II;
                RI()
              }))
            },
            onLoadFailed: II => {
              (0, qW.reportWorldgenLoadFailure)(II, Hg)
            },
            onWorkerLost: (II, RI) => {
              !async function(II, RI, sI) {
                const WI = II === se || II.startsWith(We);
                if (!WI || RI) return void sI.cA(WI);
                const QI = () => {
                  sI.cA(!0)
                };
                let TI;
                try {
                  TI = await sI.scriptUrl()
                } catch {
                  return void QI()
                }
                await sI.staleOr({
                  site: as.L,
                  error: new Error(`a world-gen worker's load failed (${II}): ${TI}`),
                  urls: [TI]
                }, QI)
              }(II, RI, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: II
                  } = await Rc();
                  return II()
                },
                staleOr: (II, RI) => gc(II, RI, {
                  stillWanted: sI
                }),
                cA: RI => {
                  (0, qW.reportWorldgenWorkerLost)(II, RI, Hg, {
                    build: (0, VQ.f)(),
                    ageMs: (0, xW.t)()
                  })
                }
              })
            },
            onStartTimeout: II => {
              (0, qW.reportWorkerStartTimeout)(as.L, II, Hg)
            },
            onGaveUp: II => {
              (0, qW.reportWorldgenGaveUp)(II, Hg)
            },
            onMemoryStats: II => {
              var RI;
              null === (RI = Bg) || void 0 === RI || RI.noteWorldgen(II)
            },
            onMemoryGone: () => {
              var II;
              null === (II = Bg) || void 0 === II || II.worldgenGone()
            },
            write: (sI, WI, QI, TI, eI) => {
              Ic(II, (() => {
                II.rings.worker.writeWorkerRecord(sI, WI, QI, 0, TI, eI) || II.crash(as.L, `a world-gen record of kind ${WI} did not fit the worker-in ring`)
              })), RI()
            }
          })
        }(DI, sR, RR), Dg = function(II, RI) {
          return new QT({
            module: (0, CR.q)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: II
              }, RI] = await Promise.all([sI.e(54).then((() => sI(57520))), Promise.resolve().then((() => sI(117))).then((II => {
                let {
                  isMobile: RI
                } = II;
                return RI()
              }), (() => !1))]);
              return {
                create: II,
                count: (0, Rs.g)(RI),
                maxKeptLightStates: RI || (0, Is.i)() ? 1 : void 0
              }
            },
            write: (sI, WI, QI, TI, eI, gI) => {
              (0, XQ.j)(), Ic(II, (() => {
                II.rings.worker.writeWorkerRecord(sI, WI, QI, TI, eI, gI) || II.crash(as.t, `a meshing record of kind ${WI} did not fit the worker-in ring`)
              })), RI()
            },
            onWorkerLost: II => {
              (0, qW.reportWorkerLost)(as.t, II, Hg)
            },
            onLightFault: (II, RI) => {
              (0, qW.reportLightFault)(II, RI, Hg)
            },
            onStartTimeout: II => {
              (0, qW.reportWorkerStartTimeout)(as.t, II, Hg)
            },
            onMemoryStats: (II, RI) => {
              var sI;
              null === (sI = Bg) || void 0 === sI || sI.noteMeshWorker(II, RI)
            },
            onMemoryGone: II => {
              var RI;
              null === (RI = Bg) || void 0 === RI || RI.meshWorkerGone(II)
            },
            fail: (RI, sI) => {
              const WI = () => {
                II.crash(as.t, void 0 === sI ? RI : new Error(RI, {
                  cause: sI
                }))
              };
              void 0 !== sI ? gc({
                site: as.t,
                error: sI
              }, WI) : WI()
            }
          })
        }(DI, sR), El();
        const WR = (0, bT.p)(oR.clientSideServerUrls.staticUrl, {
            onTableFailed: II => {
              gc({
                site: qW.MODEL_FEED_SITE,
                error: II
              }, (() => {}), {
                stillWanted: RR
              })
            },
            packUrl: II => {
              var RI, sI;
              return null !== (RI = null === (sI = TA()) || void 0 === sI ? void 0 : sI.modelUrl(II)) && void 0 !== RI ? RI : null
            }
          }),
          QR = function(II, RI, sI) {
            const WI = sI => {
              var WI, QI;
              return null !== (WI = null === (QI = RI()) || void 0 === QI ? void 0 : QI.drawnUrl(sI)) && void 0 !== WI ? WI : II.url(sI)
            };
            return (0, ET.l)((0, MT.p)(WI), sI)
          }(WR, (() => Ng), TA),
          TR = new MT.i(QR, (II => {
            console.warn(`${Ue} image ${II.key.kind}:${II.key.index}:${II.key.word} failed`, II.error)
          }));
        hg = TR, IM = new qT(DI, QR, ((II, RI) => {
          void 0 === RI ? console.warn(`${Ue} ${II}`) : gA(II, RI)
        }));
        const eR = new wT.g(WR, function(II, RI) {
          let WI = !1,
            QI = null,
            TI = null;
          const eI = {
              onUnavailable: (sI, WI) => {
                TI ??= gc({
                  site: qW.MODEL_POOL_SITE,
                  error: sI,
                  urls: WI
                }, (() => {
                  (0, qW.reportModelPoolFailure)(sI, II)
                }), {
                  stillWanted: RI
                })
              },
              onWorkerLost: RI => {
                (0, qW.reportWorkerLost)(qW.MODEL_POOL_SITE, RI, II)
              },
              onModuleRetry: (RI, sI) => {
                (0, qW.reportModelsModuleRetry)(RI, sI, II)
              }
            },
            gI = sI.e(56).then((() => sI(57525))).then((II => {
              let {
                pageModelPool: RI
              } = II;
              if (WI) return null;
              const sI = RI(eI);
              return QI = sI.unlisten, ag = sI.pool, El(), sI.pool
            }), (II => (WI || eI.onUnavailable(II, void 0), null)));
          return og = () => {
            var II;
            WI = !0, null === (II = QI) || void 0 === II || II(), ag = null
          }, (II, RI) => gI.then((sI => {
            var WI;
            return null !== (WI = null === sI || void 0 === sI ? void 0 : sI.build(II, RI)) && void 0 !== WI ? WI : (0, xT.p)(II, "the model workers did not load")
          })).then((II => null !== TI && (0, xT.g)(II) ? TI.then((() => II)) : II))
        }(VI, RR), (II => {
          II.startup ? (tA(), gc({
            site: qW.MODEL_FEED_SITE,
            error: II.error,
            urls: "" === II.url ? void 0 : [II.url]
          }, (() => {
            (0, qW.reportModelFailure)(II, VI)
          }))) : (0, qW.reportModelFailure)(II, VI)
        }), {
          onWritten: (II, RI) => {
            TR.glbWritten(II, RI)
          },
          onTaken: (II, RI) => {
            TR.glbTaken(II, RI)
          },
          onPackFileFailed: (II, RI) => {
            console.warn(`${Ue} the texture pack's model file ${II} failed: the shipped one loads`, RI)
          }
        });
        Ng = eR;
        const gR = new cT.f(DI);
        xg = gR, gR.swap((II => {
          const RI = () => {
            (0, qW.reportTerrainTextureFailure)(II, VI)
          };
          if (kO) return void RI();
          const sI = () => !kO,
            WI = null === II.url ? void 0 : [II.url];
          gc({
            site: as.K,
            error: II.error,
            urls: WI
          }, RI, {
            stillWanted: sI
          })
        })).then((II => {
          null !== II && (II || DI.isStopped || console.warn(`${Ue} the core refused the terrain textures: terrain draws untextured`), eM(DI))
        }));
        const MR = new ds(DI, ((II, RI) => {
          console.warn(`${Ue} ${II}`, ...void 0 === RI ? [] : [RI])
        }));
        MR.feed(), null !== qI && function(II, RI, WI, QI, TI, eI) {
          let gI = null,
            OI = null,
            lI = !1;
          const AI = {
            textures: null,
            stop: () => {
              var II, RI;
              lI = !0, null === (II = OI) || void 0 === II || II(), null === (RI = gI) || void 0 === RI || RI(), kT.e.setSettled(null), null !== pg && yO.clear(pg)
            }
          };
          bg = AI, OI = MA().follow((OI => {
            null !== OI && Promise.all([sI.e(256), sI.e(59)]).then((() => sI(57488))).then((sI => {
              let {
                PackTextures: cI
              } = sI;
              if (lI || II.isStopped) return;
              const zI = new cI({
                feed: OI,
                terrain: RI,
                backend: WI,
                stopped: () => II.isStopped,
                landed: () => {
                  eM(II)
                },
                packSwapped: () => {
                  (0, ET.i)(QI), eI.feed((() => async function(II) {
                    const RI = null === II ? null : await II.averageColours;
                    return null === RI ? ns() : rs(RI)
                  }(zI.assets))), (0, XT.m)(zI.files()), TI.refresh().then((II => {
                    null !== II && console.info(`${Ue} texture pack models: ${II.resent} of ${II.delivered} files written again, ${II.refetched} refetched`)
                  }))
                },
                settled: (II, RI, sI) => {
                  var WI;
                  (kT.e.setSettled({
                    state: II,
                    files: RI
                  }), function(II, RI, sI) {
                    const WI = null === II.gameSource && (0, XW.g)(II.pack);
                    if (null === RI) return;
                    const QI = (0, JW.l)(RI.error),
                      TI = WI ? "settings" : RI.source;
                    MI.m.QA(JW.d, {
                      failure: QI,
                      source: TI,
                      pack: wW(II)
                    }), (0, qW.reportTexturePackKeptOut)(TI, QI, RI.error, sI)
                  }(II, sI, Hg), null === sI) && function(II) {
                    const RI = pg;
                    null !== RI && yO.apply(RI, II).then((RI => {
                      RI && II && console.info(`${Ue} the texture pack's animations are in (${Object.keys(II).length} files)`)
                    }))
                  }(null === (WI = II.pack) || void 0 === WI ? void 0 : WI.animations)
                },
                settling: () => {
                  kT.e.setSettled(null)
                },
                warn: gA,
                maxTextureSize: () => Promise.resolve((0, us.ob)(document.createElement("canvas")))
              });
              AI.textures = zI, gI = zI.start()
            }), (II => {
              console.warn(`${Ue} the texture pack's terrain didn't load: the built atlas stays`, II)
            }))
          }))
        }(DI, gR, qI, TR, eR, MR);
        const OR = () => {
            DI.setTextureLayers("")
          },
          zR = II => {
            (aR ??= sI.e(73).then((() => sI(57530))).then((II => {
              let {
                TEXTURE_NAMES: RI
              } = II;
              return RI
            }), (II => {
              throw aR = null, II
            })), aR).then((II => {
              DI.setTextureLayers(II) || DI.isStopped || (console.warn(`${Ue} the core refused the texture names: textured Boxes draw textureNotFound`), OR())
            }), (RI => {
              if (DI.isStopped) return;
              const [sI, ...WI] = II;
              void 0 === sI ? gc({
                site: qW.TEXTURE_NAMES_SITE,
                error: RI
              }, (() => {
                console.warn(`${Ue} the texture names didn't load, so textured Boxes draw textureNotFound`, RI), OR()
              }), {
                stillWanted: RR
              }) : setTimeout((() => {
                zR(WI)
              }), sI)
            }))
          };
        if (zR(gg), null !== qI && !await async function(II, RI, sI, WI, TI, eI) {
            var gI;
            const MI = (0, us.S)(sI);
            if (null === MI) return II.crash(ue, new Error(`this ${WI} build has no openRenderer`)), !1;
            let OI;
            WO = MI;
            try {
              var lI, AI, cI, zI;
              const QI = null !== (lI = null === (AI = Xg) || void 0 === AI ? void 0 : AI.pagePreviews()) && void 0 !== lI ? lI : null,
                gI = null !== (cI = null === (zI = Xg) || void 0 === zI ? void 0 : zI.previewModule(sI)) && void 0 !== cI ? cI : null;
              if (null === QI || null === gI) {
                null === QI || void 0 === QI || QI.endSession(!1), OI = (0, Es.c)().sampleCount, await (0, us.h)(RI, MI, eI, WA, OI, await TI), Ts.d.noteOpened();
                const II = (0, us.k)(sI);
                null === II && console.warn(`${Ue} this ${WI} build has no image registry: sky and model images won't show`), (0, AT.h)(II)
              } else {
                (0, dT.e)() && await (0, AR.h)();
                const sI = (0, dT.N)();
                if (null !== sI) {
                  const RI = (0, Ns.k)(MI),
                    WI = `${sI.why}${void 0===RI?"":` (${RI.message})`}`;
                  return II.crash(qW.RENDER_RELOAD_SITE, sI.webgpu ? new Error(WI) : new qW.GraphicsLostError(WI)), !1
                }
                OI = await QI.bindSession(gI, RI, (async II => (0, us.w)(MI, ue, eI, II, WA, await TI)))
              }
            } catch (QI) {
              return II.crash(ue, QI), !1
            }(function(II, RI) {
              const sI = II,
                {
                  requestCapture: WI,
                  takeCapture: QI
                } = sI;
              if ("function" !== typeof WI || "function" !== typeof QI) return;
              const TI = {
                request() {
                  WI.call(sI, RI)
                },
                take() {
                  var II;
                  return null !== (II = QI.call(sI)) && void 0 !== II ? II : null
                }
              };
              window[tT] = TI
            })(RI, OI), AO = OI, IO = !0;
            const JI = performance.now();
            return sO.boundAtMs = null !== (gI = (0, dT.P)()) && void 0 !== gI ? gI : JI, sO.indirectHangs = (0, dT.E)(), sO.restoresSkipped = (0, dT.T)(), console.info(`${Ue} ${WI} renderer bound at ${Math.round(JI)} ms`), !II.isStopped
          }(DI, mI, iI, qI, wI, bI)) return null;
        null !== qI && null !== SI && (JO = new sQ(SI, bI !== kI, {
          runMid: II => fO || qM ? Zs.Mb.Refused : DI.renderMid(II),
          midRefusal: II => fO || qM ? OM : DI.midRefusal(II),
          inGame: () => DO && FA() && XA()
        }));
        if (null !== qI) {
          var JR, qR, XR;
          (0, VR.J)(qI);
          const II = function(II, RI, sI) {
            return {
              canvas: RI,
              maxTextureSize: vT,
              pA: sI,
              resize: (II, RI, sI) => {
                (0, CW.D)(Zs.xb.Resize, 0, II / sI, RI / sI, (0, CW.n)(sI))
              },
              restoreSize: () => {
                const RI = (0, Es.k)(II);
                null !== RI && (0, CW.D)(Zs.xb.Resize, 0, RI.cssWidth, RI.cssHeight, (0, CW.n)(RI.renderScale))
              },
              onFrameDrawn: II => (KT.add(II), () => {
                KT.delete(II)
              })
            }
          }(kI, bI, (() => !DI.isStopped && FA()));
          RO = II, sI.e(238).then((() => sI(36452))).then((RI => {
            let {
              devTools: sI
            } = RI;
            DI.isStopped || sI.setHost(function(II) {
              return {
                tools: rT,
                async downloadScene(RI, sI) {
                  let {
                    width: WI,
                    height: QI,
                    colouring: TI
                  } = sI;
                  "screenshot" === RI && null === TI ? await (0, pT.f)(II, WI, QI) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (RI, sI, WI) => (0, pT.c)(II, RI, sI, WI),
                snapshotNextFrame: () => (0, pT.i)(II)
              }
            }(II))
          }), (II => {
            console.warn(`${Ue} the developer tools didn't load: no captures this session`, II)
          }));
          const RI = "webgpu" === qI && null !== (JR = null === zI || void 0 === zI || null === (qR = zI.adapter) || void 0 === qR ? void 0 : qR.vendor) && void 0 !== JR ? JR : null;
          cO = {
            backend: qI,
            canvas: bI,
            element: kI,
            fallbackReason: null !== (XR = null === zI || void 0 === zI ? void 0 : zI.reason) && void 0 !== XR ? XR : null,
            adapterVendor: RI
          }, JA();
          try {
            (0, XQ.s)(qI, bI, RI)
          } catch (QI) {
            (0, XQ.v)(), console.error(`${Ue} the quality steps didn't start`, QI)
          }
        }
        const {
          storagePullBreaks: wR,
          splitPassBreaks: ER
        } = await wI;
        ER && console.warn(`${Ue} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const kR = (0, lR.f)(zI, (0, es.i)(), (0, Ms.d)());
        if ((0, UW.w)("webgpuloss")) {
          var bR, xR;
          const II = {
            backend: qI,
            reason: null !== (bR = null === zI || void 0 === zI ? void 0 : zI.reason) && void 0 !== bR ? bR : null,
            source: null !== (xR = null === zI || void 0 === zI ? void 0 : zI.source) && void 0 !== xR ? xR : null,
            storagePullBreaks: wR,
            noWebGpu: kR.messageKey
          };
          (0, uT.e)((RI => {
            RI.noteWasmPick(II)
          }))
        }
        const pR = "webgpu" === qI;
        if (sM = (0, lR.g)(pR ? DI : null, pR && null !== (gI = null === (OI = Xg) || void 0 === OI ? void 0 : OI.pagePreviews().XJ) && void 0 !== gI ? gI : null, kR, gA), fO) return null;
        if (oI.reserveAtJoin((0, eT.n)(null !== fI && void 0 !== fI ? fI : lW.g)), DI.isStopped) return null;
        const vR = II => {
          var RI, sI;
          if (AM = performance.now(), null === (RI = JO) || void 0 === RI || RI.animationFrame(II), cM = !1, null !== zO) try {
            zO.animationFrame(II)
          } catch (QI) {
            wA(QI)
          }
          if (function(II, RI) {
              return RI && !fO && !qM && iA() && FA() && II.framePaces(performance.now())
            }(DI, DO)) {
            var WI;
            if (KO.animationFrame(AM, "paced", DO), DI.writePendingInput(), (0, YI.e)(II, vA), qA(!1, II), null !== zO) try {
              zO.framePaced()
            } catch (QI) {
              wA(QI)
            }
            return null === (WI = JO) || void 0 === WI || WI.afterAnimationFrame(II, "paced", AM), void requestAnimationFrame(vR)
          }
          pA(DI, DO, "budget") && (KO.animationFrame(AM, DI.lastFrameKind, DO), (0, ls.j)(DI.lastFrameKind) && FA() && (0, YI.e)(II, vA), qA(DO && ZO, II), LO.frame(DI.lastFrameKind, DO && FA(), II), iO.frame(DI.lastFrameKind, DO && FA()), (0, ls.e)(DI.lastFrameKind) && es.A.drew(), GA(DI), oI.afterFrame(), null === (sI = JO) || void 0 === sI || sI.afterAnimationFrame(II, DI.lastFrameKind, AM), requestAnimationFrame(vR))
        };
        requestAnimationFrame(vR), DI.warmBeforeJoin(GQ(null), as.n.Home);
        return function(II) {
          if (II.has("inputLog") && (0, vQ.i)((II => {
              let {
                action: RI,
                down: sI,
                press: WI
              } = II;
              console.info(`${rQ} input ${RI} ${sI?"down":"up"} press ${WI} at ${performance.now().toFixed(1)}`)
            })), II.has("inputDump")) {
            const II = [];
            jQ = II, Object.assign(window, {
              bloxdInputDump: () => II.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), Ug = function(II) {
          let RI = null;
          const sI = () => {
              null !== RI && (clearInterval(RI), RI = null)
            },
            WI = () => {
              document.hidden ? RI ??= setInterval((() => {
                Tc(II) || sI()
              }), eg) : sI()
            };
          return document.addEventListener("visibilitychange", WI), WI(), () => {
            sI(), document.removeEventListener("visibilitychange", WI)
          }
        }(DI), DI
      }(RI).then((II => {
        var RI;
        (WI(Hg), dg(null !== II), null !== II && (SI = performance.now()), Kg(II), null === II) ? null === (RI = Xg) || void 0 === RI || RI.pagePreviews().endSession(null === (0, CR.m)()): TM("booted")
      }), (II => {
        WI(Hg), dg(!1), Kg(null), fA({
          site: Ne,
          error: II,
          header: null
        }, Hg)
      }))
    }

    function PO() {
      const II = pg;
      null !== II && UO().then((RI => {
        let {
          pageBuiltInAnimationPack: sI
        } = RI;
        sI().provide(II)
      }), (II => {
        console.warn(`${Ue} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, II)
      }))
    }
    const yO = new class {
      constructor(II) {
        this.deps = II, this.latest = 0, this.GO = null
      }
      apply(II, RI) {
        return this.load(II, RI, 0)
      }
      async load(II, RI, sI) {
        var WI;
        const QI = ++this.latest,
          TI = this.deps.compiler;
        if (void 0 === RI || null === RI || "object" !== typeof RI || 0 === Object.keys(RI).length || null === TI) return this.drop(II), !1;
        if ((null === (WI = this.GO) || void 0 === WI ? void 0 : WI.module) === II && (0, ts.Be)(this.GO.files, RI)) return !1;
        try {
          const [sI, WI] = await Promise.all([TI(), this.deps.builtIns()]);
          if (QI !== this.latest) return !1;
          const eI = await sI(RI, Gs, {
            builtIns: WI
          });
          if (QI !== this.latest) return !1;
          const gI = this.call(II, eI);
          if (void 0 === gI) throw new Us("the compiled animations didn't read against the built-in pack");
          return this.GO = {
              module: II,
              files: RI
            },
            function(II) {
              for (let RI = 0; RI + 2 < II.length; RI += 3) {
                ("error" === II[RI] ? console.error : console.warn)(`Animation for the texture pack: ${II[RI+1]}: ${II[RI+2]}`)
              }
            }(gI), !0
        } catch (gI) {
          var eI;
          if (QI !== this.latest) return !1;
          this.drop(II), 0 === sI && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", gI);
          const WI = (null !== (eI = this.deps.retryAfterMs) && void 0 !== eI ? eI : Ys)[sI];
          return void 0 === WI || gI instanceof Us || (0, fs.i)(II) || setTimeout((() => {
            QI === this.latest && this.load(II, RI, sI + 1)
          }), WI), !1
        }
      }
      call(II, RI) {
        try {
          return II.GTI(RI)
        } catch (sI) {
          throw (0, fs.j)(II, sI), sI
        }
      }
      clear(II) {
        this.latest++, this.drop(II)
      }
      drop(II) {
        const RI = this.GO;
        if (this.GO = null, (null === RI || void 0 === RI ? void 0 : RI.module) === II && !(0, fs.i)(II)) try {
          this.call(II, null)
        } catch {}
      }
    }({
      compiler: ms.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: II
        } = await UO();
        return II().whenSet()
      },
      warn: gA
    });
    async function hO(II, RI) {
      let WI = !1;
      await Il({
        matchmake: async () => {
          const {
            guestJoinTarget: QI,
            guestJoinWithPack: TI
          } = await sI.e(134).then((() => sI(57461)));
          return WI ? QI(II, RI, lA()) : (WI = !0, TI(II, RI, (RI => AA(II, RI)), lA))
        },
        onFailure: II => {
          (0, qW.showJoinFailure)(II, Hg)
        },
        rejoin: xl,
        invalidateTrafficCode: Sl
      })
    }
    async function Il(II) {
      let {
        matchmake: RI,
        onFailure: sI,
        rejoin: QI,
        invalidateTrafficCode: TI,
        pageReady: eI,
        signal: gI
      } = II;
      const MI = () => !0 === (null === gI || void 0 === gI ? void 0 : gI.aborted);
      let OI;
      const lI = kT.e.rejoinHold();
      dM = null, (0, pW.g)();
      const AI = (0, xW._)("wasm", PA);
      let cI = !1,
        zI = performance.now();
      try {
        if (!await jg) return {
          kind: "stopped"
        };
        if (MI()) return {
          kind: "AI"
        };
        GO().catch((() => {}));
        let II = await RI();
        var qI, XI;
        if (zI = performance.now(), !MI()) oA(null !== (qI = null === (XI = II.target.session) || void 0 === XI ? void 0 : XI.gameNameWithVariation) && void 0 !== qI ? qI : null);
        const sI = () => performance.now() - II.matchedAt <= II.freshMs,
          WI = sl(II.target).catch((() => {}));
        sI() && !MI() && (OI = new RT(II.target, {
          signal: gI
        }));
        const TI = performance.now();
        let lI = () => {};
        MI() || (lI = function(II, RI) {
          LI(), II || KI || null !== vI && "ok" !== vI || (KI = !0, (0, JI.I)("wasm_boot_wait", performance.now(), `${pI}:${RI()}:${(0,wI.q)()}`)), rI++;
          let sI = !1;
          return () => {
            sI || (sI = !0, rI--)
          }
        }(vg, FR.i), null === gI || void 0 === gI || gI.addEventListener("abort", lI, {
          once: !0
        }));
        const AI = await rg;
        if (lI(), null === gI || void 0 === gI || gI.removeEventListener("abort", lI), null === AI) return {
          kind: "stopped"
        };
        var dI;
        if (function(II) {
            var RI, sI;
            if (EI.e.markGameEngineConstructed(), HI) return;
            HI = !0;
            const WI = Math.max(II, null !== (RI = bI) && void 0 !== RI ? RI : II);
            (0, kI.k)("ready", Math.max(0, (null !== (sI = xI) && void 0 !== sI ? sI : WI) - WI) / 1e3)
          }(TI), MI() || (null !== xI && null !== SI ? (0, JI.I)("wasm_core_ready", SI) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), II.target.session && Vg(II.target.session.gameNameWithVariation)), await WI, !sI() && !MI()) null === (dI = OI) || void 0 === dI || dI.rematched(), II = await RI(), zI = performance.now();
        if (MI()) return {
          kind: "AI"
        };
        const jI = await async function(II) {
          var RI, sI, WI;
          let {
            signal: QI,
            rejoin: TI = null,
            early: eI,
            pageReady: gI
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== QI && void 0 !== QI && QI.aborted) throw new DOMException("the join was left", "AbortError");
          const MI = (OI = YM, lI = performance.now(), null !== OI && lI - OI < iQ);
          var OI, lI;
          YM = null;
          const AI = new AbortController,
            cI = null !== (RI = null === (sI = II.session) || void 0 === sI ? void 0 : sI.gameNameWithVariation) && void 0 !== RI ? RI : null;
          oA(cI), el({
            controller: AI,
            game: cI
          }), UM = null, null === (WI = NM) || void 0 === WI || WI.abort(), NM = null, oM = !1, PM = null, yM.clear();
          const zI = () => {
            (0, PR.p)(AI, (0, PR.i)(QI))
          };
          null === QI || void 0 === QI || QI.addEventListener("abort", zI, {
            once: !0
          });
          try {
            var qI, XI, wI, EI, kI, bI;
            const RI = await rg;
            if (null === RI || RI.isStopped || fO) throw new Error("no core is running to join a game with");
            if (RI.warmBeforeJoin(GQ(null !== (qI = null === (XI = II.session) || void 0 === XI ? void 0 : XI.gameNameWithVariation) && void 0 !== qI ? qI : null), as.n.Play), II.session && null !== sM) {
              const RI = await Ql(sM.join(II.session.gameNameWithVariation), AI.signal);
              if ((0, UW.w)("webgpuloss")) {
                const sI = II.session.gameNameWithVariation,
                  WI = sM.couldntRunInJoinedGame();
                (0, uT.e)((II => II.noteWasmJoin(sI, RI, WI)))
              }
              if (null !== RI) throw new lR.c(RI)
            }
            const [, , , {
              joinRoom: sI
            }] = await Ql(Promise.all([(0, UI.l)(RI), sl(II), null === gI || void 0 === gI ? void 0 : gI(), GO()]), AI.signal), WI = II.session, QI = WI ? {
              ...vl,
              attachSocket: RI => {
                const sI = Ll(RI, II.endpoint);
                var QI;
                null !== sI && (ZM = {
                  conn: sI,
                  info: WI
                }, null === (QI = LM) || void 0 === QI || QI(WI.playerDbId));
                return sI
              }
            } : vl, OI = await sI(QI, II, {
              signal: AI.signal,
              early: eI
            }).catch((II => {
              throw function(II) {
                if (!(II instanceof RR.e)) return II;
                if ("roomError" === II.stage && null !== PM) return Rl(new RR.e(II.message, II.stage, II.code, PM), II);
                const RI = "closed" === II.stage && null !== GM ? yM.get(GM.conn) : void 0;
                return void 0 === RI ? II : Rl(new RR.e(II.message, II.stage, RI.code, null, II.socketOpened), II)
              }(II)
            }));
            if (rM !== AI) throw OI.leave(), new DOMException("the join was left", "AbortError");
            cl(OI), null === (wI = Dg) || void 0 === wI || wI.newGame();
            const lI = function(II, RI) {
              var sI, WI;
              const {
                session: QI
              } = II, TI = void 0 === QI ? II.joinOptions.lobbyName : QI.lobbyName;
              return {
                endpoint: II.endpoint,
                game: null !== (sI = null === QI || void 0 === QI ? void 0 : QI.gameNameWithVariation) && void 0 !== sI ? sI : II.roomName,
                lobby: String(null !== TI && void 0 !== TI ? TI : null),
                sessionId: RI,
                postCookies: null !== (WI = II.postCookies) && void 0 !== WI ? WI : null
              }
            }(II, OI.seat.sessionId);
            KM.set(OI, lI), yQ(lI);
            const cI = performance.now(),
              zI = {
                conn: OI.conn,
                rejoin: TI,
                game: null !== (EI = null === (kI = II.session) || void 0 === kI ? void 0 : kI.gameNameWithVariation) && void 0 !== EI ? EI : "",
                joinedAt: cI,
                rejoinedAt: MI ? cI : null,
                overflow: null
              };
            CM = zI,
              function(II, RI) {
                tl();
                const sI = {
                  endpoint: RI,
                  roomId: II.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new gW({
                    reconnect: (II, RI, WI) => async function(II, RI, sI, WI) {
                      const {
                        roomId: QI,
                        roomToken: TI
                      } = Yl(II, RI), eI = Eg;
                      if (null === eI || eI.isStopped || fO) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: gI
                      } = await Ql(GO(), sI), MI = {
                        ...vl,
                        attachSocket: RI => FM !== II || 0 === II.heldConn ? (RI.close(), null) : Ll(RI, II.endpoint, !0)
                      };
                      return gI(MI, II.endpoint, QI, TI, {
                        signal: sI,
                        onAttached: WI
                      })
                    }(sI, II, RI, WI),
                    releaseSeat: II => {
                      !async function(II, RI) {
                        const {
                          roomId: sI,
                          roomToken: WI
                        } = Yl(II, RI);
                        try {
                          const {
                            leaveHeldSeat: RI
                          } = await GO();
                          await RI(II.endpoint, sI, WI)
                        } catch (QI) {
                          console.warn(`${Ue} the held seat of a game left while it reconnected couldn't be released`, QI)
                        }
                      }(sI, II)
                    },
                    isLive: () => FM === sI && null !== CM && !fO,
                    oV: II => {
                      fM = II, Bl()
                    },
                    onReconnected: II => {
                      ! function(II) {
                        const RI = vM;
                        if (null !== RI && RI !== II) {
                          const sI = KM.get(RI);
                          void 0 !== sI && KM.set(II, sI), dO === RI && (dO = II), RI.detach()
                        }
                        cl(II)
                      }(II)
                    },
                    onGaveUp: (II, RI) => {
                      ! function(II, RI, sI) {
                        var WI, QI;
                        console.warn(`${Ue} gave up reconnecting (${sI.reason}, ${sI.attempts} attempts)`, sI.lastError), (0, qW.reportReconnectGaveUp)(sI, Hg);
                        const TI = null !== (WI = null === (QI = CM) || void 0 === QI ? void 0 : QI.rejoin) && void 0 !== WI ? WI : null;
                        fl(II, "gaveUp"), Jl();
                        const eI = {
                          code: II.dropCode,
                          name: null,
                          reason: sg,
                          canReconnect: !RI,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        pl(eI, RI ? null : TI, !1, {
                          reasonKey: Wg,
                          canPlayAgain: RI
                        })
                      }(sI, II, RI)
                    }
                  })
                };
                FM = sI, null !== iM && iM.conn === II.conn && sI.resume.onInitialInfo(iM)
              }(OI, II.endpoint), performance.mark(VT.g), null === (bI = XO) || void 0 === bI || bI.joined(), (0, JI.I)("wasm_joined", cI), RI.warmBeforeJoin(new Uint32Array, as.n.Joined), setTimeout((() => {
                vM === OI && (0, JI.u)()
              }), 0), PO(), console.info(`${Ue} joined ${II.roomName} as ${OI.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const xI = UM;
            UM = null, null !== xI && wl(zI, xI.mask, xI.frames);
            const SI = yM.get(OI.conn);
            return yM.clear(), void 0 !== SI && (cl(null), Hl(OI.conn, SI.code, SI.reason)), OI
          } finally {
            var xI;
            null === QI || void 0 === QI || QI.removeEventListener("abort", zI), rM === AI && Al(vM, null), (null === (xI = GM) || void 0 === xI ? void 0 : xI.join) === AI && (GM = null)
          }
        }(II.target, {
          signal: gI,
          rejoin: QI(II.target),
          early: OI,
          pageReady: eI
        });
        return cI = !0, {
          kind: "joined",
          game: jI
        }
      } catch (nI) {
        if (nI instanceof DOMException && "AbortError" === nI.name || MI()) return {
          kind: "AI"
        };
        if (fO) return {
          kind: "stopped"
        };
        if (oM && (oM = !1, await TI().catch((II => {
            console.warn(`${Ue} the cached traffic code could not be dropped`, II)
          }))), null === await rg) return {
          kind: "stopped"
        };
        if (nI instanceof lR.c) return sI(nI, performance.now() - zI), {
          kind: "failed",
          error: nI,
          reloading: !1
        };
        const II = nI instanceof RR.e && nI.code === WI.e.wasmClientNotAllowed.code,
          RI = nI instanceof RR.e && nI.code === WI.e.outdatedVersion.code,
          QI = () => null === vM,
          eI = await gc({
            site: qW.JOIN_SITE,
            error: nI,
            outdated: RI
          }, (() => {
            II && (0, fR.E)(), sI(nI, performance.now() - zI)
          }), {
            stillWanted: QI
          });
        return {
          kind: "failed",
          error: nI,
          reloading: eI
        }
      } finally {
        var jI;
        cI || AI.end(), kT.e.releaseHold(lI);
        const II = null === (jI = OI) || void 0 === jI ? void 0 : jI.release();
        II && (0, qW.reportUnusedSeat)(II, Hg)
      }
    }

    function Rl(II, RI) {
      return II.stack = RI.stack, II
    }

    function sl(II) {
      return II.session ? mg.forJoin(II.session.gameNameWithVariation) : Promise.resolve()
    }

    function Wl(II, RI) {
      mg.ahead(II, RI)
    }

    function Ql(II, RI) {
      return (0, PR.z)(RI), new Promise(((sI, WI) => {
        const QI = () => {
          WI((0, PR.i)(RI))
        };
        RI.addEventListener("abort", QI, {
          once: !0
        }), II.then((II => {
          RI.removeEventListener("abort", QI), sI(II)
        }), (II => {
          RI.removeEventListener("abort", QI), WI(II)
        }))
      }))
    }

    function Tl() {
      el(null)
    }

    function el(II) {
      var RI, sI, WI;
      (dA(null === II ? "left" : "replaced"), function() {
        const II = FM;
        null !== II && fl(II, "left")
      }(), null === Lg || Lg.left) || (Lg.left = !0, null === (WI = (0, UI.k)()) || void 0 === WI || WI.socketLeft(), (0, cI.n)({
        websocketUrl: null
      }));
      rM && (0, PR.p)(rM, new DOMException("the join was left", "AbortError")), Jl(null !== II), null === (RI = sM) || void 0 === RI || RI.leave();
      const QI = vM;
      null !== II && kT.e.setGame(II.game), Al(null, null !== (sI = null === II || void 0 === II ? void 0 : II.controller) && void 0 !== sI ? sI : null), null === QI || void 0 === QI || QI.leave(), null === II && (Ol = !0, ll()), zl(0), (0, uR.f)()
    }

    function gl() {
      return null !== Eg && 0 !== (Eg.headerWord(Ls.I.LoadSteps) & Ls.U.PlayerBound) && iA() && !LO.isShown()
    }

    function Ml() {
      return performance.now() - uM >= IW.e
    }
    let Ol = !1;

    function ll() {
      const II = Eg;
      !Ol || qM || DO || (Ol = !1, fO || null === II || II.isStopped || II.releaseLeftGame())
    }

    function Al(II, RI) {
      null !== RI && RI !== rM && (CO = document.hidden), null === II ? FO.end() : null === vM && FO.join(gl), vM = II, rM = RI, jO.joined(II), null === vM && null === rM || (Ol = !1), null === vM && null === rM && kT.e.setGame(void 0)
    }

    function cl(II) {
      Al(II, rM)
    }

    function zl(II) {
      const RI = Eg;
      return null !== lg && !fO && null !== RI && !RI.isStopped && (!!lg(RR.j, 0, (0, RR.w)(II)) && (EM = !0, 0 === II || qM || pA(RI, !1, "all"), !0))
    }

    function Jl() {
      var II, RI;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, xW.d)();
      const sI = null !== (II = null === (RI = CM) || void 0 === RI ? void 0 : RI.overflow) && void 0 !== II ? II : null;
      CM = null, null !== sI && (0, qW.reportEventOverflow)(sI, Hg)
    }

    function ql() {
      null !== vM || null !== rM ? Tl() : Cl()
    }

    function Xl(II, RI) {
      console.warn(`${Ue} the event buffer refused records in ${RI} frames (categories ${II})`), fO || (null !== CM ? wl(CM, II, RI) : null !== rM && function(II, RI, sI) {
        var WI;
        const QI = function(II, RI) {
          return null === II ? "drop" : II.activated ? "keep" : 0 !== (RI & Ls.v.NetSession) ? "fail" : "drop"
        }((null === (WI = GM) || void 0 === WI ? void 0 : WI.join) === II ? GM : null, RI);
        "keep" === QI ? UM = {
          mask: RI,
          frames: sI
        } : "fail" === QI && (0, PR.p)(II, new Error("the join's net session was lost to an event overflow"))
      }(rM, II, RI))
    }

    function wl(II, RI, sI) {
      const WI = II.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      WI.frames += sI, WI.acks++, WI.mask |= RI;
      const QI = function(II, RI, sI) {
        if (0 === (II & Ls.v.NetSession)) return "none";
        const WI = null !== RI.rejoinedAt && sI - RI.rejoinedAt < mQ;
        return null === RI.rejoin || WI ? "fail" : "rejoin"
      }(RI, II, performance.now());
      "none" !== QI && queueMicrotask((() => {
        if (CM !== II) return;
        const RI = "rejoin" === QI && Ml();
        WI.outcome = RI ? "rejoined" : "failed", pl(function(II, RI) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: II,
            automaticallyReconnect: RI,
            requiresRefresh: !1
          }
        }(null !== II.rejoin, RI), II.rejoin, RI), Tl(), RI && (YM = performance.now())
      }))
    }

    function El() {
      VO && function(II, RI) {
        let {
          mesh: sI,
          worldgen: WI,
          modelPool: QI
        } = II;
        "landingPage" === RI ? (null === sI || void 0 === sI || sI.stopWorkers(), null === WI || void 0 === WI || WI.stopWorker(), null === QI || void 0 === QI || QI.stopWorkers()) : ((0, cR.f)(RI) || "inGame" === RI) && (null === sI || void 0 === sI || sI.restartWorkers(), null === QI || void 0 === QI || QI.startWorkers())
      }({
        mesh: Dg,
        worldgen: Fg,
        modelPool: ag
      }, cR.b.get("gameState"))
    }

    function kl(II) {
      DO = II, BO && bl(BO, II), ll()
    }

    function bl(II, RI) {
      II.style.visibility = RI ? "visible" : "hidden"
    }

    function xl(II) {
      var RI;
      const sI = II.roomName,
        WI = null !== (RI = II.joinOptions.lobbyName) && void 0 !== RI ? RI : null;
      return () => {
        hO(sI, WI)
      }
    }

    function Sl() {
      return sI.e(134).then((() => sI(57461))).then((II => {
        let {
          invalidateGuestTrafficCode: RI
        } = II;
        return RI()
      })).catch((II => {
        console.warn(`${Ue} the cached traffic code could not be dropped`, II)
      }))
    }

    function Hl(II, RI, sI) {
      var QI, TI, eI;
      let gI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (fO) return;
      if ((null === (QI = CM) || void 0 === QI ? void 0 : QI.conn) !== II) return void(null !== rM && yM.set(II, {
        code: RI,
        reason: sI
      }));
      dA("lost");
      const MI = (null === (TI = dO) || void 0 === TI ? void 0 : TI.conn) !== II,
        {
          rejoin: OI,
          game: lI,
          joinedAt: AI
        } = CM;
      Jl(), tl();
      const cI = (0, IR.h)(RI, (0, uQ.e)(II));
      if (console.info(`${Ue} the game's connection closed with code ${RI} (${null!==(eI=cI.name)&&void 0!==eI?eI:"unrecognised"})`), RI === WI.e.gameOrPluginKick.code || gI || (0, qW.reportDisconnect)(cI, Hg, {
          closeReason: sI,
          sinceJoinedMs: performance.now() - AI,
          game: lI
        }), cI.requiresRefresh) {
        const II = "outdatedVersion" === cI.name,
          sI = new Error(`the game's connection closed with code ${RI}`),
          WI = () => null === CM && null === rM;
        return void gc({
          site: qW.JOIN_SITE,
          error: sI,
          outdated: II
        }, (() => {
          WI() && pl(cI, null, !1)
        }), {
          stillWanted: WI
        })
      }
      const zI = cI.canReconnect ? OI : null,
        JI = null !== zI && (cI.automaticallyReconnect || MI && CO && "inactivity" === cI.name) && Ml();
      pl(cI, zI, JI)
    }

    function pl(II, RI, sI) {
      var WI;
      let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (tO) return;
      kT.e.unwantedLeave(sI && null !== RI && 0 === aM.size), null === (WI = NM) || void 0 === WI || WI.abort();
      const TI = new AbortController;
      NM = TI;
      const eI = null === RI ? null : () => {
        TI.signal.aborted || (TI.abort(), RI())
      };
      if (sI && null !== eI) {
        uM = performance.now();
        const II = new Xs.e(IW.d, (() => {
          uM = performance.now(), eI()
        }));
        TI.signal.addEventListener("abort", (() => {
          II.stop()
        }))
      }
      const gI = {
        code: II.code,
        name: II.name,
        reason: II.reason,
        reasonKey: QI.reasonKey,
        reconnect: eI,
        reconnecting: sI,
        requiresRefresh: II.requiresRefresh,
        canPlayAgain: QI.canPlayAgain
      };
      if (aM.size > 0)
        for (const OI of [...aM]) try {
          OI(gI)
        } catch (MI) {
          console.error(`${Ue} an unwanted-leave listener threw`, MI)
        } else rR((0, HR.i)(II, null !== eI, sI), TI.signal).then((RI => {
          RI && (null !== eI ? eI() : II.requiresRefresh && (0, AR.g)())
        }))
    }
    const vl = {
      attachSocket: II => Ll(II),
      onConnection: II => (hM.add(II), () => {
        hM.delete(II)
      }),
      sendRaw: (II, RI) => {
        const sI = Lg;
        return null !== sI && sI.conn === II && DA(sI, RI)
      },
      leaveRoom: zl,
      closeSocket: II => {
        var RI;
        (null === (RI = Lg) || void 0 === RI ? void 0 : RI.conn) === II && Cl()
      },
      flushNet: Fl
    };

    function Kl(II) {
      var RI;
      let {
        aux: sI,
        payload: WI
      } = II;
      null === (RI = Eg) || void 0 === RI || RI.queueOptions(sI, WI)
    }

    function rl(II, RI) {
      Kl(function(II, RI) {
        return iT = II ? {
          preventMovement: RI
        } : null, II ? mT(RI) : {
          aux: Zs.pc.AdEnd,
          payload: FT
        }
      }(II, RI))
    }

    function dl(II) {
      var RI;
      SM = II, null === (RI = Eg) || void 0 === RI || RI.setUiPrefs(II)
    }

    function jl(II, RI) {
      Sg.setMaster(II, RI)
    }

    function nl(II) {
      var RI;
      HM = II, null === (RI = Eg) || void 0 === RI || RI.setEnvPrefs(II)
    }

    function Zl(II) {
      var RI;
      pM = II, null === (RI = Eg) || void 0 === RI || RI.setLookPrefs(II)
    }

    function Ll(II) {
      var RI;
      let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(II.url).origin,
        WI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (II.readyState === WebSocket.CLOSING || II.readyState === WebSocket.CLOSED) return console.warn(`${Ue} a closing or closed socket can't be attached`), null;
      const QI = Eg;
      if (!QI || QI.isStopped) return console.warn(`${Ue} no core is running to attach a socket to`), II.close(), null;
      if (null === (0, UI.k)()) return console.warn(`${Ue} the game has not started to attach a socket to`), II.close(), null;
      if (gM > Zs.w) return console.warn(`${Ue} this core has attached all the sockets it can; reload to play on`), II.close(), null;
      if (EM && !qM && (pA(QI, !1, "all"), QI.isStopped || fO)) return II.close(), null;
      Cl();
      const TI = gM++;
      if (!Nl(QI, "open", TI, WI ? Zs.lc.Resume : 0)) return II.close(), null;
      WI || GR.c.reset(), GM = null === rM ? null : {
        join: rM,
        conn: TI,
        activated: !1
      }, II.binaryType = "arraybuffer";
      const eI = new MW.b((() => {
          ! function(II, RI) {
            if (Lg !== RI || II.isStopped || null === Vl(RI, Ig)) return;
            RI.detach(), Lg = null, ml(II, RI, Ig, "", !0), RI.ws.close()
          }(QI, gI)
        })),
        gI = {
          ws: II,
          conn: TI,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: WI,
          token: null,
          detach: () => {
            eI.dispose(), II.removeEventListener("message", MI), II.removeEventListener("open", OI), II.removeEventListener("close", lI)
          }
        },
        MI = II => {
          if (II.data instanceof ArrayBuffer) {
            var RI;
            const sI = new Uint8Array(II.data);
            eI.heard(), gI.token = null !== (RI = (0, OW.d)(sI)) && void 0 !== RI ? RI : gI.token,
              function(II, RI, sI) {
                Ic(II, (() => {
                  II.rings.net.writeFrame(RI, sI) || II.crash(as.w, `a socket frame of ${sI.byteLength} bytes did not fit the net-in ring`)
                }));
                const WI = II.rings.net.cursor >= he;
                !Qc() && (WI || II.netWrittenSinceFrame >= ye) && pA(II, !1, document.hidden ? "all" : "budget");
                ec(II)
              }(QI, TI, sI)
          }
        },
        OI = () => {
          WI || (0, JI.I)("wasm_socket_open", performance.now());
          for (const RI of gI.pending.splice(0)) II.send(RI);
          gI.pendingBytes = 0
        },
        lI = II => {
          if (Lg === gI && QI.rings.net.cursor > 0 && pA(QI, !1, "all"), Lg === gI) {
            if (gI.detach(), Lg = null, ml(QI, gI, II.code, II.reason) || il(QI, gI)) return;
            Nl(QI, "close", TI), Dl(TI, gI.left), Hl(TI, II.code, II.reason)
          }
        };
      return II.addEventListener("message", MI), II.addEventListener("open", OI), II.addEventListener("close", lI), Lg = gI, null === (RI = (0, UI.k)()) || void 0 === RI || RI.socketAttached(TI), (0, cI.n)({
        websocketUrl: sI
      }), TI
    }

    function Cl() {
      const II = Lg;
      if (!II) return;
      const RI = Eg,
        sI = II.resume;
      sI && (Fl(), Lg !== II) || (Lg = null, II.detach(), II.ws.close(), null !== RI && (il(RI, II) || sI && ml(RI, II, Rg)) || (null !== RI && Nl(RI, "close", II.conn), Dl(II.conn, II.left)))
    }

    function Fl() {
      const II = Eg;
      null !== II && !II.isStopped && !fO && !qM && II.rings.net.cursor > 0 && pA(II, !1, "all")
    }

    function il(II, RI) {
      var sI;
      if (!RI.resume) return !1;
      const WI = FM;
      return null !== WI && null !== RI.token && "" !== RI.token && (WI.pendingHold = {
        conn: RI.conn,
        token: `${WI.roomId}:${RI.token}`
      }), Nl(II, "close", RI.conn), null === (sI = (0, UI.k)()) || void 0 === sI || sI.socketDetached(RI.conn), !0
    }

    function ml(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const TI = Vl(RI, sI);
      if (null === TI) return !1;
      const {
        GO: eI,
        token: gI,
        game: MI,
        joinedAt: OI
      } = TI;
      if (!Nl(II, "close", RI.conn, Zs.D.Held)) return !0;
      console.warn(`${Ue} the game's connection ${QI?"went silent":`dropped with code ${sI}`}, holding it`);
      const lI = {
        closeReason: WI,
        sinceJoinedMs: performance.now() - OI,
        game: MI
      };
      return (0, qW.reportDisconnect)((0, IR.h)(sI), Hg, lI, QI ? "silent" : void 0), eI.heldConn = RI.conn, eI.dropCode = sI, eI.pendingHold = {
        conn: RI.conn,
        token: `${eI.roomId}:${gI}`
      }, qM || pA(II, !1, "all"), !0
    }

    function Vl(II, RI) {
      const sI = FM,
        QI = CM,
        TI = II.token;
      return null === sI || null === QI || fO || II.left || QI.conn !== II.conn || null === TI || "" === TI ? null : (0, WI.m)(RI) && sI.resume.canHoldSeat() ? {
        GO: sI,
        token: TI,
        game: QI.game,
        joinedAt: QI.joinedAt
      } : null
    }

    function Dl(II, RI) {
      var sI;
      null === (sI = (0, UI.k)()) || void 0 === sI || sI.closeGame(II), (0, CT.e)().close(II), RI || (0, cI.n)({
        websocketUrl: null
      })
    }

    function Bl() {
      const II = fM;
      if (null === II) return;
      const RI = (0, UI.k)();
      fO || null === RI || RI.oV(II) ? fM = null : performance.now() - kM.pause >= Tg && (kM.pause = performance.now(), console.warn(`${Ue} the cmd ring had no room for SetPaused(${II}): written before the next frame`))
    }

    function tl() {
      const II = FM;
      FM = null, null === II || void 0 === II || II.resume.dispose()
    }

    function fl(II, RI) {
      var sI, WI;
      const {
        heldConn: QI
      } = II, TI = II.resume.resumingConn;
      II.heldConn = 0, II.pendingHold = null, FM === II && (FM = null), "left" === RI ? II.resume.leave() : II.resume.dispose(), 0 === tM || (null === (sI = Lg) || void 0 === sI ? void 0 : sI.conn) !== tM || "left" === RI && (null === (WI = vM) || void 0 === WI ? void 0 : WI.conn) === tM || ul(tM), "gaveUp" === RI && 0 !== TI && ul(TI), 0 !== QI && "refused" !== RI && (console.info(`${Ue} the game held through its drop ${"left"===RI?"was left":"is given up"}`), null === Eg || Eg.isStopped || Nl(Eg, "close", QI), Dl(QI, !1))
    }

    function Yl(II, RI) {
      const sI = RI.indexOf(":");
      return {
        roomId: sI < 0 ? II.roomId : RI.slice(0, sI),
        roomToken: RI.slice(sI + 1)
      }
    }

    function Ul(II) {
      (0, os.logClientMeasurement)("join_preload", II, {
        client: "wasm"
      })
    }

    function Gl(II) {
      var RI;
      iM = II;
      const sI = II.replayOffer && BM !== II.conn;
      DM = sI ? II.conn : 0, mM = sI || VM.has(II.conn) ? 0 : II.conn, CI.admitted(), II.conn === tM && (tM = 0);
      const WI = FM;
      null !== WI && (null === (RI = CM) || void 0 === RI ? void 0 : RI.conn) === II.conn && WI.resume.onInitialInfo(II)
    }

    function ul(II) {
      var RI;
      const sI = Lg;
      (null === sI || void 0 === sI ? void 0 : sI.conn) === II && (sI.left = !0, null === (RI = (0, UI.k)()) || void 0 === RI || RI.socketLeft(), (0, cI.n)({
        websocketUrl: null
      }), zl(II) ? setTimeout((() => {
        Lg === sI && Cl()
      }), RR.f) : Cl())
    }

    function Nl(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        QI = !1;
      return Ic(II, (() => {
        const {
          net: TI
        } = II.rings;
        QI = "open" === RI ? TI.writeOpen(sI, WI) : TI.writeClose(sI, WI), QI || II.crash(as.w, `a socket ${RI} did not fit the net-in ring`)
      })), QI
    }

    function al(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const QI = "noContext" === RI ? "noContext" : "blockedAfterLoss" === RI ? "graphicsLost" : II;
      (0, qW.showUnsupported)(QI, "unsupported", sI, {
        ...WI,
        decline: RI
      })
    }
    const ol = 1500;

    function Pl(II) {
      return (0, us.o)(II) && yl(II)
    }

    function yl(II) {
      return 1 === II.missing.length && II.missing[0] === us.c
    }
    const hl = "wasmNoContextWaited";

    function IA(II, RI) {
      const sI = yl(II),
        WI = sI ? (0, us.lb)() : "",
        QI = RI || (0, us.bb)(WI) ? "blockedAfterLoss" : sI ? "noContext" : "unsupported",
        TI = `No WebGPU or WebGL2, and WebGL1 lacks ${II.missing.join(", ")}`;
      return {
        decline: QI,
        detail: "" === WI ? TI : `${TI}; ${WI}`,
        details: {
          missing: II.missing.join(",")
        },
        retries: "unsupported" !== QI && VO
      }
    }

    function RA(II) {
      console.warn(`${Ue} ${II}: reloading once more onto the wasm client`), (0, dT.t)(), (0, qW.flushCrashReports)(AR.e).then(AR.g, AR.g)
    }

    function sA() {
      return VO && "address" !== fR.v.reason
    }

    function WA(II, RI, sI, WI) {
      return TO(II, RI, sI, WI)
    }

    function QA() {
      null === MO || null === Eg || Eg.isStopped || fO || null !== Pg || null === lg || (Pg = MO(lg, gA, MA().follow))
    }

    function TA() {
      var II, RI, sI;
      return null !== (II = null === (RI = bg) || void 0 === RI || null === (sI = RI.textures) || void 0 === sI ? void 0 : sI.files()) && void 0 !== II ? II : null
    }

    function eA(II) {
      MA().follow((RI => {
        null !== RI && Promise.all([Promise.all([sI.e(256), sI.e(59)]).then((() => sI(57502))), (0, dT.V)()]).then((II => {
          let [{
            followPagePackFiles: sI
          }, WI] = II;
          const QI = null === WI || (0, us.o)(WI) ? "webgl" : WI.backend;
          sI(RI, ET.e, QI, (II => {
            ET.e.setPageFiles(II)
          }), gA)
        }), (RI => {
          console.warn(`${Ue} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, RI), II()
        }))
      }))
    }

    function gA(II, RI) {
      console.warn(`${Ue} ${II}`, RI)
    }

    function MA() {
      return kg ??= new YT({
        load: II => Promise.all([sI.e(256), sI.e(74)]).then((() => sI(57510))).then((RI => {
          let {
            startPageTexturePackFeed: sI
          } = RI;
          return sI(gA, II)
        })),
        store: zs.i,
        cA: II => {
          rg.then((() => {
            (0, qW.reportTexturePackFeedLoadFailure)(II, Hg)
          }))
        }
      }), kg
    }
    const OA = II => MA().follow(II);

    function lA() {
      return MA().loaded()
    }
    const AA = function(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          QI = 0;
        return async function(TI, eI) {
          let gI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const MI = ++QI,
            OI = WI() + RI,
            lI = await
          function(II, RI) {
            let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((WI => {
              const QI = setTimeout((() => {
                WI(null), II.then((II => {
                  null !== II && (II.joinedWithout(), sI(II))
                }))
              }), RI);
              II.then((II => {
                clearTimeout(QI), WI(II)
              }))
            }))
          }(II(TI), RI, (II => {
            MI === QI && gI() && eI(II, WI() + RI).catch((II => {
              sI("the texture pack step after the join failed", II)
            }))
          }));
          return null === lI ? null : eI(lI, OI)
        }
      }((II => (0, nR.k)(II) ? MA().request() : MA().forJoin()), fT.d, gA),
      cA = function(II, RI) {
        let sI = !1;
        return {
          setGamePackConfirm: II => {
            sI = null !== II, RI(II)
          },
          packStep: (RI, WI, QI) => II(RI, WI, (() => sI && QI()))
        }
      }(AA, (II => {
        MA().setGamePackConfirm(II)
      }));

    function zA(II) {
      cA.setGamePackConfirm(II)
    }

    function JA() {
      if (fO || null !== zO || null === OO || null === cO) return;
      const {
        backend: II,
        canvas: RI,
        fallbackReason: sI,
        adapterVendor: WI
      } = cO, QI = OO;
      OO = null;
      try {
        zO = QI({
          backend: II,
          canvas: RI,
          fallbackReason: sI,
          adapterVendor: WI,
          joinedGame: () => fO ? null : vM,
          canSend: () => !fO && null !== vM && vM.conn === mM,
          inGame: XA,
          shaderPackReach: () => {
            var II, RI;
            return null !== (II = null === (RI = sM) || void 0 === RI ? void 0 : RI.reachInJoinedGame()) && void 0 !== II ? II : null
          },
          Dq: () => yg,
          msaa: () => AO > 1,
          writeCmd: (II, RI, sI) => null !== lg && lg(II, RI, sI),
          takeFailedMeshJobs: () => {
            var II, RI;
            return null !== (II = null === (RI = Dg) || void 0 === RI ? void 0 : RI.takeFailedMeshJobs()) && void 0 !== II ? II : 0
          },
          readLoadCounts: II => {
            var RI, sI;
            return null !== (RI = null === (sI = Eg) || void 0 === sI ? void 0 : sI.readLoadCounts(II)) && void 0 !== RI && RI
          },
          mainStalled: (II, RI, sI, WI) => {
            (0, qW.reportMainStall)(II, RI, sI, WI, Hg)
          },
          YV: II => {
            var RI, sI, WI;
            return null !== (RI = null === (sI = WO) || void 0 === sI || null === (WI = sI.YV) || void 0 === WI ? void 0 : WI.call(sI, II)) && void 0 !== RI ? RI : -1
          }
        })
      } catch (TI) {
        console.error(`${Ue} the frame telemetry didn't start`, TI)
      }
    }

    function qA(II, RI) {
      try {
        var sI, WI, QI;
        const TI = IO && null !== (sI = null === (WI = Eg) || void 0 === WI || null === (QI = WI.lastHeader) || void 0 === QI ? void 0 : QI.renderPending) && void 0 !== sI ? sI : 0;
        (0, XQ.g)(RI, II, XA() && !(null !== iT), TI)
      } catch (TI) {
        (0, XQ.v)(), console.error(`${Ue} the quality steps stopped`, TI)
      }
    }

    function XA() {
      return null !== vM && dO === vM && !fO
    }

    function wA(II) {
      const RI = zO;
      zO = null;
      try {
        null === RI || void 0 === RI || RI.stop()
      } catch {}
      console.error(`${Ue} the frame telemetry threw: it stops`, II)
    }

    function EA(II) {
      var RI, sI, WI, QI;
      if ((0, CT.e)().fire(II), "message" === II.type) {
        if (XM++, II.BM === Zs._c.ERROR && null !== rM) {
          var TI;
          const {
            text: RI,
            dropsCache: sI
          } = (0, IR.n)((new TextDecoder).decode(II.payload));
          oM ||= sI, (null === (TI = GM) || void 0 === TI ? void 0 : TI.conn) === II.conn && (PM = RI)
        } else if (II.BM === Ls.kc.ResumeComplete) {
          var eI;
          BM = II.conn, II.conn === DM && (DM = 0, mM = VM.has(II.conn) ? 0 : II.conn), null === (eI = FM) || void 0 === eI || eI.resume.onResumeComplete(II.conn)
        }
        return
      }
      II.phase === Zs.E.Left ? wM = II.conn : II.phase === Zs.E.Activated && (null === (RI = GM) || void 0 === RI ? void 0 : RI.conn) === II.conn ? GM.activated = !0 : II.phase === Zs.E.Resumed ? function(II) {
        var RI, sI;
        tM = II;
        const WI = FM;
        if (null === WI || 0 === WI.heldConn || (null === (RI = Lg) || void 0 === RI ? void 0 : RI.conn) !== II || !Lg.resume || null === CM) return;
        console.info(`${Ue} the game resumed on conn ${II}, waiting for its InitialInfo`);
        const QI = WI.heldConn;
        WI.heldConn = 0, Lg.resume = !1, CM.conn = II, (null === (sI = ZM) || void 0 === sI ? void 0 : sI.conn) === QI && (ZM = {
          conn: II,
          info: ZM.info
        }), GR.c.apply({
          shopInfo: null,
          _shopVersion: ZR.b
        })
      }(II.conn) : II.phase === Zs.E.Held ? function(II) {
        var RI;
        const sI = FM,
          WI = null !== (RI = null === sI || void 0 === sI ? void 0 : sI.pendingHold) && void 0 !== RI ? RI : null;
        if (null !== sI && null !== WI && WI.conn === II) return sI.pendingHold = null, sI.heldConn = II, tM = 0, console.warn(`${Ue} the core holds the game, reconnecting`), void sI.resume.onDropped(WI.token);
        if (II === tM) {
          tM = 0;
          const RI = Eg;
          null === RI || RI.isStopped || (console.info(`${Ue} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Nl(RI, "close", II))
        }
      }(II.conn) : II.phase === Zs.E.Closed && (null === (sI = FM) || void 0 === sI || null === (WI = sI.pendingHold) || void 0 === WI ? void 0 : WI.conn) === II.conn && (FM.heldConn === II.conn ? function(II) {
        const RI = II.heldConn,
          sI = II.dropCode;
        fl(II, "refused"), console.info(`${Ue} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Dl(RI, !1), Hl(RI, sI, "", !0)
        }))
      }(FM) : FM.pendingHold = null), II.phase !== Zs.E.Held && II.phase !== Zs.E.Left && II.phase !== Zs.E.Closed || (VM.add(II.conn), II.conn === mM && (mM = 0));
      const gI = Object.keys(Zs.E).find((RI => Zs.E[RI] === II.phase)),
        MI = 0 === II.code ? "" : ` (code ${II.code})`;
      console.info(`${Ue} conn ${II.conn}: ${null!==gI&&void 0!==gI?gI:II.phase}${MI}, ${XM} raw messages so far`), (null === (QI = vM) || void 0 === QI ? void 0 : QI.conn) !== II.conn || II.phase !== Zs.E.Left && II.phase !== Zs.E.Closed || cl(null), nM !== II.conn || II.phase !== Zs.E.Left && II.phase !== Zs.E.Closed || (nM = null, null === vM && null === rM && kT.e.setGame(void 0));
      for (const lI of [...hM]) try {
        lI(II.conn, II.phase, II.code)
      } catch (OI) {
        (0, Cs.q)(OI, `${Ue} a connection listener threw`)
      }
    }
    const kA = 9e4,
      bA = 1e3;

    function xA() {
      (0, dT.t)(), mO.forget(), null === vM && null === rM || (0, jW.h)(), queueMicrotask((() => {
        try {
          tA()
        } catch (II) {
          console.warn(`${Ue} stopping before the reload threw`, II)
        }(0, qW.flushCrashReports)(AR.e).then(AR.g, AR.g)
      }))
    }

    function SA() {
      const II = Eg;
      null === II || II.isStopped || null === Lg || qM || !II.hasPendingCommands() || pA(II, !1, "budget")
    }

    function HA(II) {
      var RI;
      const sI = vM;
      II.persisted || null === sI || (null === (RI = Lg) || void 0 === RI ? void 0 : RI.conn) !== sI.conn || Lg.left || sI.leave()
    }

    function pA(II, RI, WI) {
      let QI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const TI = qM;
      qM = !0;
      try {
        const TI = II.rings.net.cursor >= he;
        TI && "all" !== WI && !document.hidden && UA("backlog", `a shown tab's net-in is ${II.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(II, RI, WI, QI) {
          var TI, eI, gI, MI, OI;
          if (fO) return !1;
          if (Ic(II, KA), fO || II.isStopped) return !1;
          mA() && TM("modelsIn");
          Bl(), MM = performance.now(), wM = null, EM = !1, (0, YI.O)(), null === (TI = Gg) || void 0 === TI || TI.beforeFrame(), nQ(MM, II), (0, YI.F)(MM, rA), JM = !0;
          const lI = RI && iA();
          let AI;
          try {
            AI = II.frame(MM, lI, WI)
          } finally {
            JM = !1
          }
          if (!AI) return !1;
          lO.observe(null !== (eI = null === (gI = II.lastHeader) || void 0 === gI ? void 0 : gI.chunksCancelled) && void 0 !== eI ? eI : 0);
          const cI = II.lastFrameKind,
            zI = (0, ls.e)(cI);
          (function(II) {
            null !== hT && hT.afterFrame(performance.now(), II)
          })(zI), null === (MI = qO) || void 0 === MI || MI.frame(II, MM, cI), null === (OI = XO) || void 0 === OI || OI.frame(II, MM), RI && (ZO = zI);
          zI && ((0, Qs.b)(MM), KO.frame(MM), FO.end());
          if (null !== zO) try {
            zO.frameRan(II, MM, performance.now(), cI)
          } catch (wI) {
            wA(wI)
          }
          "drawn" === cI && FA() && function() {
            for (const II of [...KT]) II()
          }();
          II.forEachNetOut(VA);
          const qI = Lg;
          null !== wM && (null === qI || void 0 === qI ? void 0 : qI.conn) === wM && DA(qI, RR.k);
          CA(II), jO.watching && function(II) {
            const RI = jO.frame(dO, II.headerWord(Ls.I.LoadSteps));
            if (null === RI) return;
            setTimeout((() => {
              vM === RI && dO !== RI && (0, JI.B)()
            }), 0)
          }(II);
          (function(II) {
            const RI = 0 !== (II.headerWord(Ls.I.LoadSteps) & Ls.U.JoinPreload);
            RI !== jM && (jM = RI, (0, qW.setCrashAdPreload)(RI), (0, xW.N)())
          })(II), RI && (! function(II) {
            var RI, WI, QI, TI;
            if (null === vM || !iA()) return;
            const eI = II.headerWord(Ls.I.LoadSteps);
            null === vO || dO === vM && !vO.frame(MM, 0 !== (eI & Ls.W.TerrainDrawn)) || (vO = null);
            if (0 === (eI & Ls.U.PlayerBound)) return;
            const gI = II.lastHeader,
              MI = !IO || 0 === (null === gI || void 0 === gI ? void 0 : gI.renderPending);
            !bO && MI && (bO = !0, performance.mark(Pe));
            if (dO === vM) return;
            const OI = null !== (RI = null === gI || void 0 === gI ? void 0 : gI.firstView) && void 0 !== RI ? RI : Zs._.NotYet;
            if (IO && OI === Zs._.NotYet) return;
            if (kO && (!0 !== (null === (WI = (0, UI.k)()) || void 0 === WI ? void 0 : WI.isSessionLive) || !MI)) return;
            var lI;
            dO = vM, FO.shown(), IO && null !== CM && function(II, RI) {
              let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zs.j;
              const WI = Array.from(RI).filter(fQ).slice(0, tQ);
              if ("" === II || 0 === WI.length) return;
              const QI = UQ(sI).filter((RI => RI.game !== II));
              sI.setItem(DQ, [{
                game: II,
                codes: WI
              }, ...QI].slice(0, BQ))
            }(CM.game, null !== (lI = II.firstViewTerrainCodes()) && void 0 !== lI ? lI : []);
            const AI = vM;
            if (setTimeout((() => {
                vM === AI && (0, JI.y)()
              }), 0), null === (QI = sM) || void 0 === QI || QI.playable(), function() {
                clearTimeout(ng), ng = setTimeout((() => {
                  XA() && Wc((II => {
                    let {
                      prefetchWorldgenWorker: RI
                    } = II;
                    RI()
                  }))
                }), Mg)
              }(), function() {
                clearTimeout(Zg), Zg = setTimeout((() => {
                  XA() && (0, hR.b)() && (0, DR.e)()
                }), Og)
              }(), kO) return;
            kO = !0, KO.shown(), performance.mark(VT.c), null === (TI = XO) || void 0 === TI || TI.view(), (0, UW.w)("render") && Promise.all([sI.e(99), sI.e(63)]).then((() => sI(6257))).then((II => {
              let {
                renderDebugPlayable: RI
              } = II;
              RI()
            }), (II => {
              console.warn("The render debug topic didn't load", II)
            }));
            const cI = Math.round(performance.now()),
              zI = II.readViewQueuedPrograms();
            null !== zI && (0, JI.I)("wasm_view_links", cI, (0, XI.Cb)(zI));
            const qI = null === pO || null === SO ? 0 : Math.max(0, SO - pO),
              wI = null === pO ? 0 : Math.max(0, cI - pO),
              EI = IO ? II.readFirstViewWait(qI, wI) : null;
            null !== EI && (0, JI.G)(EI);
            if (IO && OI !== Zs._.Drawn) {
              const RI = OI === Zs._.HeldBackstop ? "held_draws" : "long",
                {
                  cause: sI
                } = ZA(II);
              if (console.warn(`${Ue} playable at ${cI} ms on the first view's ${RI} backstop, ${sI}: it wasn't drawn whole in time`), (0, JI.I)("wasm_view_backstop", cI, `${RI}:${sI}`), "long" === RI) {
                var kI, bI;
                const RI = null !== (kI = null === (bI = CM) || void 0 === bI ? void 0 : bI.game) && void 0 !== kI ? kI : "";
                vO = new nW.c((() => {
                  const {
                    cause: sI,
                    census: WI
                  } = ZA(II);
                  (0, qW.reportFirstViewNoTerrain)(RI, sI, WI, Hg), (0, tR.y)("noTerrain")
                }))
              }
            } else console.info(`${Ue} playable at ${cI} ms${IO?"":" (no renderer)"}`);
            setTimeout(gO, 0), (0, NR.f)().catch((II => {
              console.error(`${Ue} item sprites didn't load, so item particles show the missing texture`, II)
            })), OT.b.warm()
          }(II), zI && null !== vM && 0 !== (II.headerWord(Ls.I.LoadSteps) & Ls.W.MeshLanded) && (nO = vM), (0, lT.k)(null !== vM && nO === vM && dO !== vM), (0, lT.o)(null !== vM));
          (0, as.S)(II, {
            worldgen: Fg,
            mesh: Dg
          }),
          function(II) {
            II.forEachEvent(LQ);
            for (const RI of ZQ) try {
              (0, vQ.c)(RI)
            } catch (wI) {
              if ((0, Cs.j)(wI)) {
                II.crashOn(as.m, wI);
                break
              }
              console.error(`${rQ} an input action listener threw`, wI)
            }
            ZQ.length = 0
          }(II), QI && (0, Os.d)();
          return !II.isStopped
        }(II, RI, "all" === WI || TI, QI)
      } finally {
        qM = TI, TI || (lM = performance.now(), ll())
      }
    }

    function vA(II) {
      console.error(`${Ue} a frame-start listener threw`, II)
    }

    function KA() {
      var II, RI, sI, WI;
      null === (II = Ng) || void 0 === II || II.drain(lg, Ag), null === (RI = hg) || void 0 === RI || RI.drain(lg), null === (sI = IM) || void 0 === sI || sI.drain(performance.now()), eO(lg), null === (WI = Pg) || void 0 === WI || WI.drain()
    }

    function rA(II) {
      console.error(`${Ue} a before-frame listener threw`, II)
    }

    function dA(II) {
      var RI, sI;
      const WI = Eg;
      if (null === WI) return;
      if (WI.isStopped || fO || (0, dT.e)()) return void KO.shown();
      const QI = KO.end(II, performance.now());
      if (null === QI) return;
      const {
        cause: TI,
        census: eI,
        loadSteps: gI
      } = ZA(WI), MI = {
        cause: TI,
        bound: 0 !== (gI & Ls.U.PlayerBound),
        preload: 0 !== (gI & Ls.U.JoinPreload),
        startupLoaded: iA(),
        renderPending: null !== (RI = null === (sI = WI.lastHeader) || void 0 === sI ? void 0 : sI.renderPending) && void 0 !== RI ? RI : 0,
        wait: WI.readFirstViewWait(0, 0),
        canvasEmpty: null !== cO && (0, ZW.f)(cO.element, cO.canvas)
      };
      MI.bound && null === MI.wait && console.warn(`${Ue} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, qW.reportFirstViewUnshown)(rO, QI, MI, eI, Hg), "hidden" !== II && "pagehide" !== II || (0, qW.flushCrashReports)(AR.e)
    }

    function jA() {
      document.hidden ? (CO = !0, dA("hidden")) : KO.pageShown(performance.now())
    }

    function nA() {
      dA(document.hidden ? "hidden" : "pagehide")
    }

    function ZA(II) {
      const RI = (0, UI.k)(),
        sI = (0, UI.s)(),
        WI = null === RI || null === sI ? null : sI.readDrawCensus(RI.api),
        QI = II.headerWord(Ls.I.LoadSteps);
      return {
        cause: (0, nW.k)(QI, WI),
        census: WI,
        loadSteps: QI
      }
    }
    const LA = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function CA(II) {
      var RI;
      if (kO) return;
      if (null === SO && iA() && (SO = performance.now()), null === vM || 0 === (II.headerWord(Ls.I.LoadSteps) & Ls.U.PlayerBound) ? pO = null : pO ??= performance.now(), null === rM && null === vM) return;
      null === SO || HO || (HO = !0, (0, JI.I)("wasm_startup_loaded", SO));
      let sI = 0;
      null !== vM ? sI = -1 : !0 === (null === (RI = GM) || void 0 === RI ? void 0 : RI.activated) && (sI = ~Ls.W.TerrainDrawn);
      const WI = II.headerWord(Ls.I.LoadSteps) & sI & ~xO;
      if (0 === WI) return;
      xO |= WI;
      const QI = performance.now();
      var TI, eI, gI;
      0 !== (WI & Ls.W.PlayerChunk) && (KO.playerChunk(QI, document.hidden), rO = null !== (TI = null !== (eI = null === (gI = CM) || void 0 === gI ? void 0 : gI.game) && void 0 !== eI ? eI : dM) && void 0 !== TI ? TI : "", (0, qW.warmCrashCounts)());
      for (const [MI, OI] of Object.entries(LA)) 0 !== (WI & Ls.W[MI]) && (0, JI.I)(OI, QI)
    }

    function FA() {
      return IO && iA()
    }

    function iA() {
      return RM && mA()
    }

    function mA() {
      return null === Ng || Ng.startupDone
    }

    function VA(II, RI) {
      const sI = Lg;
      (null === sI || void 0 === sI ? void 0 : sI.conn) === II ? DA(sI, RI) : xM++
    }

    function DA(II, RI) {
      const {
        ws: sI
      } = II;
      return sI.readyState === WebSocket.OPEN ? (sI.send(RI), !0) : sI.readyState === WebSocket.CONNECTING && II.pendingBytes + RI.byteLength <= Qg ? (II.pending.push(RI.slice()), II.pendingBytes += RI.byteLength, !0) : (xM++, !1)
    }

    function BA() {
      return null !== vM && FA()
    }

    function tA() {
      var II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI;
      fO = !0, LO.stop(), FO.end(), (0, NT.endLookDebugTake)(), hT = null, tl(), (0, YI.K)().unlockPointer(), (0, YI.J)(null), null === (II = ug) || void 0 === II || II(), ug = null, null === (RI = (0, UI.s)()) || void 0 === RI || RI.followCursorAim(null), (0, Os.x)(), (0, UI.g)(), Sg.stop(), null === (sI = wO) || void 0 === sI || sI(), wO = null, null === (WI = EO) || void 0 === WI || WI(), EO = null, null === (QI = zO) || void 0 === QI || QI.stop(), zO = null, null === (TI = JO) || void 0 === TI || TI.stop(), JO = null, (0, CW.v)(null), null === (eI = Cg) || void 0 === eI || eI(), Cg = null, null === (gI = Fg) || void 0 === gI || gI.stop(), Fg = null, null === (MI = Dg) || void 0 === MI || MI.stop(), Dg = null, null !== (OI = bg) && void 0 !== OI && null !== (lI = OI.textures) && void 0 !== lI && lI.assets && (0, XT.m)(null), null === (AI = bg) || void 0 === AI || AI.stop(), bg = null, xg = null;
      const EI = Bg;
      Bg = null, EI && (EI.stop(), hA(EI)), null === (cI = hg) || void 0 === cI || cI.dispose(), hg = null, null === (zI = IM) || void 0 === zI || zI.dispose(), IM = null, Ng = null, null === (JI = og) || void 0 === JI || JI(), og = null, null === (qI = Ug) || void 0 === qI || qI(), Ug = null, null !== zM && (clearTimeout(zM), zM = null), null === (XI = Gg) || void 0 === XI || XI.stop(), Gg = null, Tl(), kT.e.release(), Cl();
      const kI = Pg;
      Pg = null;
      try {
        null === kI || void 0 === kI || kI.dispose()
      } catch (bI) {
        console.warn(`${Ue} the sky's images didn't release`, bI)
      }(0, AT.h)(null), null === (wI = Xg) || void 0 === wI || wI.pagePreviews().endSession(null === (0, CR.m)())
    }

    function fA(II, RI) {
      var sI, WI;
      const QI = null !== (sI = null === (WI = Bg) || void 0 === WI ? void 0 : WI.details()) && void 0 !== sI ? sI : {},
        TI = II.site === ue || II.site === Ne || II.site === qW.RENDER_RELOAD_SITE || II.site === ae ? II.error instanceof WebAssembly.RuntimeError || II.error instanceof fs.d : !(0, us.q)(II.error) && (0, as.P)(II);
      TI && II.error instanceof Error && (0, CR.I)(II.error);
      const eI = TI || II.site === as.z ? (0, qW.readTrap)(II.error) : null,
        gI = null !== eI && (0, is.e)(eI.kind, eI.refusedBytes) ? eI.refusedBytes : 0,
        MI = (0, AW.q)(),
        OI = null === tg ? (0, eT.s)(function() {
          try {
            return (0, CR.p)().buffer.byteLength
          } catch {
            return 0
          }
        }(), gI, MI) : tg.ceilingMayRefuse(gI, MI),
        lI = gI > 0 && !OI && sA() && !(0, dT.e)() ? (0, AW.u)() : void 0;
      var AI;
      if (tA(), (0, dT.e)()) return mO.releaseNow(), console.warn(`${Ue} the session stopped at ${II.site} as the page reloads`, II.error), void((0, us.q)(II.error) || (null === (AI = II.header) || void 0 === AI ? void 0 : AI.lastError) === Zs.G.CoreBusy || (0, qW.reportStoppedCore)(II, RI, eI, {
        memoryDetails: QI,
        memoryStep: lI
      }));
      (0, qW.showCrash)(II, RI, eI, {
        memoryDetails: QI,
        memoryStep: lI
      })
    }

    function YA(II) {
      var RI, sI;
      let {
        text: WI,
        reload: QI,
        stillBlocked: TI
      } = II;
      if (tO) return;
      tO = !0, (0, xW.bb)(), null === (RI = NM) || void 0 === RI || RI.abort(), NM = null, kT.e.release();
      const eI = VO ? null !== (sI = WI.cancel) && void 0 !== sI ? sI : "general:back" : null;
      !async function(II, RI, sI) {
        let WI = II;
        for (; await rR(WI) && RI;) {
          if (null === sI || qs(!1) || qs(!0)) return void(0, AR.g)();
          WI = sI
        }
        VO && (0, AR.f)("/")
      }({
        ...WI,
        cancel: eI
      }, QI, null === TI ? null : {
        ...TI,
        cancel: eI
      })
    }

    function UA(II, RI) {
      const sI = performance.now();
      return !(sI - kM[II] < Tg) && (kM[II] = sI, console.warn(`${Ue} ${RI}`), !0)
    }

    function GA(II) {
      const {
        input: RI,
        net: sI,
        worker: WI
      } = II.rings, QI = II.optionsDropped, TI = RI.dropped + QI + sI.dropped + WI.dropped + xM;
      TI !== bM && UA("dropped", `${TI} records dropped so far (input ${RI.dropped}, options ${QI}, net ${sI.dropped}, worker ${WI.dropped}, net-out ${xM})`) && (bM = TI)
    }

    function uA() {
      var II, RI;
      const sI = (0, bW.f)();
      if (null === sI) return null;
      const WI = (0, dW.s)(sI);
      return {
        ...WI,
        horizontal: Math.min(WI.horizontal, null !== (II = null === (RI = Bg) || void 0 === RI ? void 0 : RI.shedDistanceInUse()) && void 0 !== II ? II : 1 / 0)
      }
    }
    const NA = new WeakSet;

    function aA(II) {
      var RI, sI;
      return {
        samples: IO ? AO : null,
        sunShadows: II,
        renderDistance: null !== (RI = null === (sI = uA()) || void 0 === sI ? void 0 : sI.horizontal) && void 0 !== RI ? RI : null
      }
    }

    function oA(II) {
      dM = II, (0, xW.N)()
    }

    function PA() {
      var II, RI, sI;
      const WI = uA();
      return {
        ...null === (II = Bg) || void 0 === II ? void 0 : II.pageKillSnapshot(),
        renderDistance: null !== (RI = null === WI || void 0 === WI ? void 0 : WI.horizontal) && void 0 !== RI ? RI : null,
        renderDistanceVertical: null !== (sI = null === WI || void 0 === WI ? void 0 : WI.vertical) && void 0 !== sI ? sI : null,
        chunkCap: fg,
        budgetBasis: Yg,
        renderBackend: (0, dT.J)(),
        adPreload: jM,
        ...(0, SW.c)(dM)
      }
    }

    function yA() {
      var II, RI, sI, WI;
      if (null === Bg) return {};
      const QI = null !== (II = null === (RI = cO) || void 0 === RI ? void 0 : RI.canvas) && void 0 !== II ? II : null;
      return {
        ...Bg.pageKillSnapshot(),
        renderBackend: (0, dT.J)(),
        canvasW: null !== (sI = null === QI || void 0 === QI ? void 0 : QI.width) && void 0 !== sI ? sI : null,
        canvasH: null !== (WI = null === QI || void 0 === QI ? void 0 : QI.height) && void 0 !== WI ? WI : null,
        canvasMP: null === QI ? null : Math.round(QI.width * QI.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === QI ? null : AO
      }
    }

    function hA(II) {
      var RI;
      console.info(`${Ue} wasm memory at the session's end`, II.details());
      const {
        wasmMainMiB: sI,
        wasmWorkersMiB: WI,
        peakStoredChunks: QI
      } = II.pageKillSnapshot(), TI = navigator.deviceMemory;
      (0, os.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: sI,
        wasmWorkersMiB: WI,
        peakStoredChunks: QI
      }, {
        client: "wasm",
        renderBackend: null !== (RI = (0, dT.J)()) && void 0 !== RI ? RI : "none",
        os: (0, HW.getOperatingSystem)(),
        deviceMemory: String(null !== TI && void 0 !== TI ? TI : "unreported")
      })
    }

    function Ic(II, RI) {
      if (!II.isStopped) try {
        RI()
      } catch (sI) {
        II.crash(as.D, sI)
      }
    }

    function Rc() {
      return ig ??= sI.e(91).then((() => sI(57516))).catch((II => {
        throw ig = null, II
      })), ig
    }
    async function sc() {
      const {
        createWorldgenWorker: II,
        worldgenWorkerReady: RI
      } = await Rc();
      return await RI(), II
    }

    function Wc(II) {
      var RI;
      null === (RI = ig) || void 0 === RI || RI.then(II, (() => {}))
    }

    function Qc() {
      return performance.now() - Math.max(lM, AM) >= eg
    }

    function Tc(II) {
      const RI = document.hidden || cM ? "all" : "budget";
      cM = !0;
      const sI = pA(II, !1, RI);
      var WI;
      sI && (GA(II), null === (WI = Bg) || void 0 === WI || WI.afterFrame());
      return sI
    }

    function ec(II) {
      II.isStopped || 0 === II.rings.net.cursor || Qc() && !Tc(II) || II.rings.net.cursor > 0 && performance.now() - AM >= eg / 2 && function(II) {
        zM ??= setTimeout((() => {
          zM = null, ec(II)
        }), eg)
      }(II)
    }

    function gc(II, RI) {
      return async function(II, RI, sI) {
        let {
          stop: WI,
          stillWanted: QI,
          beforeReload: TI
        } = sI;
        const eI = await (0, VQ.j)(II, {
          stillWanted: QI,
          beforeReload: async () => {
            WI(), await Promise.all([(0, qW.flushCrashReports)(AR.e), null === TI || void 0 === TI ? void 0 : TI()])
          },
          reload: AR.g
        });
        return eI || RI(), eI
      }(II, RI, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: tA
      })
    }
    let Mc = !1;

    function Oc() {
      return Mc = !0, async function(II, RI, WI) {
        const {
          gamePackSource: QI
        } = await sI.e(135).then((() => sI(44492)));
        await cA.packStep(II, ((sI, TI) => sI.packForGame(II, QI(RI), TI, WI)), WI)
      }(...arguments)
    }

    function lc(II) {
      ! function(II, RI) {
        II((II => {
          null === II || void 0 === II || II.subscribe((II => {
            let {
              pack: sI,
              gameSource: WI
            } = II;
            RI(null === WI || null === sI ? null : {
              pack: sI,
              source: "" === WI ? null : WI
            })
          }))
        }))
      }(OA, II)
    }
    let Ac = !1,
      cc = null,
      zc = !1,
      Jc = !1;

    function qc() {
      var II;
      Ac || (Ac = !0, vR = (II, RI) => (0, XR.B)(wR.e.get().getCurrentLanguageCode(), II, RI), oO("play", OR), (0, cI.k)(new rc), gI.gameBridge.attach(hI), xc().catch((() => {})), (0, UI.w)((II => {
        bR(II.setTextHost)
      })), II = Ec, aM.add(II), function(II) {
        for (const RI of WM) II(RI);
        QM.add(II)
      }((II => {
        wc(Xc[II])
      })))
    }
    const Xc = {
      booted: TI.k.INITIALISE_NOA,
      texturesIn: TI.k.REGISTRATION,
      modelsIn: TI.k.SETUP_LIFEFORMS
    };

    function wc(II) {
      MI.m.QA("matchmakeAndPlayStepCompleted", {
        step: II,
        totalSubSteps: 1
      })
    }

    function Ec(II) {
      if (!zc) return;
      const {
        gameNameWithVariation: RI,
        lobbyName: sI
      } = (0, cI.b)();
      if (II.code === WI.e.serverUpdating.code) return (new rc).leaveLive(), void bc(RI, sI);
      VI.c.leftGame(RI, II.code), MI.m.QA("unwantedLeftGame", {
        reason: kc(II),
        requiresRefresh: II.requiresRefresh,
        canReconnect: null !== II.reconnect,
        automaticallyReconnect: II.reconnecting,
        canPlayAgain: II.canPlayAgain,
        gameNameWithVariation: RI,
        lobbyName: sI
      }), (new rc).leaveLive()
    }

    function kc(II) {
      return null !== II.reasonKey ? {
        translationKey: II.reasonKey
      } : "gameOrPluginKick" === II.name ? (0, dR.b)(II.reason) : `You have disconnected from the server.\n${II.reason}`
    }

    function bc(II, RI) {
      var WI;
      WI = (0, OI.t)(II, RI), Promise.resolve().then((() => sI(1918))).then((II => {
        let {
          navigatePreserveSearch: RI
        } = II;
        RI(WI)
      })).catch((II => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", II), (0, AR.f)(WI)
      }))
    }

    function xc() {
      return cc ??= Promise.all([sI.e(92), sI.e(96), sI.e(93), sI.e(97), sI.e(94), sI.e(95), sI.e(116), sI.e(113), sI.e(334), sI.e(335), sI.e(226), sI.e(307), sI.e(255), sI.e(60)]).then((() => sI(44456))).then((II => {
        try {
          II.attachPlayGameSources()
        } catch (RI) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", RI),
            function(II) {
              rg.then((RI => {
                null === RI || RI.isStopped || fO ? console.warn(`${Ue} the play sources threw as they attached, after the client stopped`, II) : fA({
                  site: ae,
                  error: II,
                  header: null
                }, Hg)
              }))
            }(RI), RI
        }
      }), (II => {
        throw cc = null, new UI.d(II)
      })), cc
    }
    async function Sc(II, RI) {
      qc(), Mc = !0, zc = !0;
      let sI = {
          place: II.place,
          matchedAt: II.matchedAt
        },
        eI = II.place.gameNameWithVariation;
      const gI = (0, AI.f)();
      let MI = null;
      const OI = await Il({
        matchmake: async () => {
          let RI = sI;
          if (sI = null, null === RI) {
            const sI = await II.rematch();
            if (sI.isError()) throw MI = sI.asError().forward(), new Error(sI.asError().message);
            RI = {
              place: sI.getValue(),
              matchedAt: performance.now()
            }
          }
          eI = RI.place.gameNameWithVariation, await (0, qI.d)();
          return {
            target: await (0, WR.h)(II.userContext, RI.place, lA(), gI),
            matchedAt: RI.matchedAt,
            freshMs: WR.d
          }
        },
        pageReady: xc,
        onFailure: (II, RI) => {
          null === MI && function(II, RI) {
            (0, qW.reportPageJoinFailure)(II, Hg, RI)
          }(II, {
            sinceJoinStartMs: RI,
            game: eI
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => II.userContext.invalidateTrafficCode(),
        signal: RI
      });
      switch (OI.kind) {
        case "joined":
          if (gI) {
            setTimeout((() => {
              CI.ready()
            }), 0);
            const {
              game: II
            } = OI;
            (0, AI.q)((() => {
              II.endJoinAd() && ((0, JI.D)(), CI.adEnded())
            }))
          }
          return Jc || (Jc = !0, (0, iI.d)()), zc ? (wc(TI.k.CONNECT_TO_GAME_SERVER), wc(TI.k.SHADER_PACK), function() {
            var II, RI;
            return null !== (II = null === (RI = sM) || void 0 === RI ? void 0 : RI.runsInJoinedGame()) && void 0 !== II && II
          }() && (0, FI.reportShaderPackSession)(II.userContext, eI).catch((II => {
            console.error("Failed to report the shader pack session", II)
          })), function() {
            const II = function() {
              var II, RI;
              return null !== (II = null === (RI = sM) || void 0 === RI ? void 0 : RI.couldntRunInJoinedGame()) && void 0 !== II ? II : null
            }();
            null !== II && (0, FI.reportShaderPackCouldntRun)(II)
          }(), QI.b.value(void 0)) : Kc("The server ended the game as it joined");
        case "failed":
          if (!OI.reloading) {
            if (null !== MI) return MI;
            if ((OI.error instanceof RR.m || OI.error instanceof RR.e) && OI.error.code === WI.e.serverUpdating.code) {
              if (RI.aborted) return Kc("Left the game while it loaded");
              const {
                gameNameWithVariation: II,
                lobbyName: sI
              } = (0, cI.b)();
              return bc(II, sI), Kc("The server is updating")
            }
            return OI.error instanceof lR.c ? QI.b.errorWithCode(OI.error.messageKey, TI.k.SHADER_PACK, {
              severity: "medium"
            }) : QI.b.errorWithCode(function(II) {
              if (II instanceof RR.t || II instanceof tI.h) return II.message;
              if (Hc(II)) return (0, IR.k)(II.code, II.serverText);
              return IR.e
            }(OI.error), TI.k.CONNECT_TO_GAME_SERVER, {
              error: pc(OI.error) ? OI.error : void 0,
              severity: vc(OI.error),
              gameServerUnreachable: (0, sR.c)(OI.error),
              joinFailure: (0, sR.e)(OI.error),
              rematch: (0, DI.e)(OI.error),
              gameRefused: (0, BI.d)(OI.error)
            })
          }
          return Kc("Reloading into the new build");
        case "stopped":
          return Kc("The game client stopped, and shows why");
        case "AI":
          return Kc("Left the game while it loaded")
      }
    }

    function Hc(II) {
      return II instanceof RR.m || II instanceof RR.e && "attach" !== II.stage
    }

    function pc(II) {
      return !(II instanceof RR.t) && !Hc(II) && void 0 === (0, sR.c)(II)
    }

    function vc(II) {
      return Hc(II) ? II instanceof RR.e && (0, IR.h)(II.code).requiresRefresh ? "medium" : "low" : pc(II) || II instanceof RR.t ? "medium" : "low"
    }

    function Kc(II) {
      return QI.b.errorWithCode(II, TI.k.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        AI: !0
      })
    }
    class rc {
      leave(II) {
        if ((0, fI.c)()) {
          var RI, sI;
          if ((0, eI.d)()) return;
          (0, zI.b)(!0 === (null === (RI = (0, fI.n)()) || void 0 === RI || null === (sI = RI.currentViewer) || void 0 === sI ? void 0 : sI.unsavedChanges), II)
        } else this.leaveLive()
      }
      leaveLive() {
        var II;
        Mc && (null === (II = lA()) || void 0 === II || II.endGamePack());
        if (!zc) return;
        zc = !1, (0, mI.e)();
        try {
          var RI;
          null === (RI = (0, UI.s)()) || void 0 === RI || RI.clearWasmCameraScreen()
        } catch (WI) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", WI)
        }
        const {
          gameNameWithVariation: sI
        } = (0, cI.b)();
        try {
          ql()
        } finally {
          (0, cI.n)({
            websocketUrl: null
          }), MI.m.QA("leaveGame", {
            gameNameWithVariation: sI
          }), (0, lI.M)()
        }
      }
      isReplay() {
        return (0, fI.c)()
      }
    }
  },
  44391: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      c: () => WI,
      d: () => gI,
      h: () => eI
    });
    const WI = 12e4,
      QI = 3e4,
      TI = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: II => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", II), () => {
          document.removeEventListener("visibilitychange", II)
        })
      };

    function eI(II) {
      return `it sent no start within ${Math.round(II)} ms`
    }
    class gI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TI;
        this.timeoutMs = II, this.onTimeout = RI, this.now = sI, this.visibility = WI, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = WI.listen((() => {
          this.onVisibility()
        })), WI.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const II = this.step;
        return null === II ? 0 : Math.min(this.now() - II.at, II.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const II = this.timeoutMs - this.counted;
        if (II <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const RI = Math.min(II, 5e3);
        this.step = {
          at: this.now(),
          ms: RI
        }, this.arm(RI, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(II, RI) {
        this.timer = setTimeout((() => {
          this.timer = null, RI()
        }), II)
      }
    }
  },
  43059: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI
    });
    var WI = sI(421),
      QI = sI(1326);
    const TI = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      eI = new Set(["creativeFlat", "skyGrid"]);

    function gI(II) {
      const RI = (0, WI.gc)(II);
      return "greenville" === RI ? !(0, WI.bc)(II) : "classic" !== RI ? TI.has(RI) : !(0, QI.k)(II) && !eI.has((0, WI.bc)(II))
    }
  },
  40912: (II, RI, sI) => {
    function WI(II) {
      return "string" !== typeof II || 2 !== II.length && ":" !== II[2] ? null : II[0] + II[1]
    }
    sI.d(RI, {
      B: () => MI,
      E: () => kI,
      F: () => wI,
      e: () => EI,
      i: () => rI,
      j: () => vI,
      l: () => jI,
      o: () => gI,
      q: () => eI,
      s: () => TI,
      v: () => dI,
      x: () => KI
    });
    const QI = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function TI(II) {
      if (function(II) {
          for (let RI = 0; RI < QI.length; RI++)
            if (II === QI[RI]) return !0;
          return !1
        }(II)) return !1;
      const RI = WI(II);
      return "op" === RI || "ep" === RI || "wi" === RI || "pp" === RI || "fp:call" === II || "fp:t" === II
    }

    function eI(II) {
      return "fp" === WI(II) && !TI(II)
    }

    function gI(II) {
      if ("string" !== typeof II) return !1;
      return "o" === II[0] && "p" === II[1] && (2 === II.length || ":" === II[2]) || "fp:call" === II || "2" === II || "t" === II || "a" === II
    }

    function MI(II, RI) {
      return `~${function(II){return II.length<2?II:":"===II[1]?II[0]:II[0]+II[1]}(RI)}~${II}`
    }
    const OI = 200;

    function lI(II) {
      let RI = II.length - 1;
      for (let sI = 0; sI < 2; sI++) {
        const sI = RI;
        for (; RI >= 0 && II[RI] >= "0" && II[RI] <= "9";) RI--;
        if (RI < 0 || RI === sI || ":" !== II[RI]) return -1;
        RI--
      }
      return RI + 1
    }

    function AI(II) {
      return "unknown" === II || lI(II) >= 0
    }

    function cI(II, RI) {
      return II[RI] >= "\ud800" && II[RI] <= "\udbff" && RI + 1 < II.length && II[RI + 1] >= "\udc00" && II[RI + 1] <= "\udfff" ? 2 : 1
    }

    function zI(II, RI, sI) {
      return 2 === sI ? 4 : II[RI] <= "\x7f" ? 1 : II[RI] <= "\u07ff" ? 2 : 3
    }

    function JI(II, RI, sI) {
      let WI = 0;
      for (; WI < RI;) {
        const RI = cI(II, WI),
          QI = zI(II, WI, RI);
        if (QI > sI) break;
        sI -= QI, WI += RI
      }
      return WI
    }

    function qI(II, RI) {
      let sI = RI + 8;
      if (RI < II.length && "-" === II[RI]) sI = RI + 1;
      else
        for (let WI = RI; WI < sI; WI++)
          if (WI >= II.length || !(II[WI] >= "0" && II[WI] <= "9" || II[WI] >= "a" && II[WI] <= "f")) return -1;
      return sI < II.length && " " === II[sI] ? sI + 1 : -1
    }

    function XI(II, RI) {
      const sI = qI(II, RI),
        WI = sI < 0 ? -1 : qI(II, sI);
      return WI < 0 ? null : {
        script: sI,
        where: WI
      }
    }

    function wI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof II) return "t";
      const sI = XI(II, 0);
      if (null === sI || II.length - sI.where > OI) return "t";
      let WI = "";
      for (let OI = sI.where; OI < II.length; OI++) WI += II[OI];
      if (!AI(WI)) return "t";
      let QI = 2;
      for (let OI = 0; OI < II.length;) {
        const RI = cI(II, OI);
        QI += zI(II, OI, RI), OI += RI
      }
      if (QI <= RI) return `t ${II}`;
      const TI = lI(II),
        eI = RI - 2 - (II.length - TI);
      if (eI < sI.where) return "t";
      const gI = JI(II, TI, eI);
      let MI = "t ";
      for (let OI = 0; OI < gI; OI++) MI += II[OI];
      for (let OI = TI; OI < II.length; OI++) MI += II[OI];
      return MI
    }
    const EI = 62;

    function kI(II) {
      let RI = "so:";
      const sI = JI(II, II.length, EI - RI.length);
      for (let WI = 0; WI < sI; WI++) RI += II[WI];
      return RI
    }
    const bI = "BABYLON ",
      xI = "DECODE ",
      SI = "BABYLON@ ",
      HI = "BABYLON~ ",
      pI = "BABYLON~@ ";

    function vI(II) {
      return kI(bI + II)
    }

    function KI(II) {
      return kI(HI + II)
    }

    function rI(II, RI) {
      return kI(SI + II + " " + RI)
    }

    function dI(II, RI) {
      return kI(pI + II + " " + RI)
    }

    function jI(II) {
      return kI(xI + II)
    }
  },
  44325: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    const WI = {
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
  41949: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(2868);
    const QI = ["none", "idle", "now"];

    function TI() {
      const II = () => (0, WI.t)();
      return {
        memoryBytes: () => (0, WI.p)().buffer.byteLength,
        reserveUpFront: RI => II().ll(RI),
        reserveAhead: RI => II().NO(RI),
        setCeiling: RI => {
          II().iA(RI)
        },
        lowWater: () => QI[II().TO()] ?? "none",
        stats: () => function(II) {
          const RI = new Uint32Array((0, WI.p)().buffer, II, 17),
            sI = II => RI[II] ?? 0,
            QI = II => ({
              upFront: sI(II),
              ahead: sI(II + 1),
              onDemandInFrame: sI(II + 2),
              onDemand: sI(II + 3)
            });
          return {
            memoryBytes: sI(0),
            initialBytes: sI(1),
            liveBytes: sI(2),
            peakLiveBytes: sI(3),
            headroomBytes: sI(4),
            unusedBytes: sI(5),
            ceilingBytes: sI(6),
            reservesRefused: sI(7),
            grows: QI(8),
            grownBytes: QI(12),
            allocationsRefused: sI(16)
          }
        }(II().mA()),
        takeBallast: () => II().VA(),
        takePressure: () => II().DA()
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);