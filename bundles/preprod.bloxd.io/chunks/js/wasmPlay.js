export const id = 85;
export const ids = [85];
export const modules = {
  43926: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      e: () => fP
    });
    const AP = "The world isn't loaded, so no blocks can be seen.",
      fP = "The world isn't loaded, so nothing in it can be seen."
  },
  6676: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP
    });
    var AP = RP(16),
      fP = RP(23),
      sP = RP(1548),
      SP = RP(4492);
    const GP = 3e4,
      lP = 1e3;

    function wP() {
      return "visible" === document.visibilityState && "inGame" === AP.e.get("gameState") && (0, sP.r)()
    }

    function IP(PP, JP) {
      (0, SP.k)() || function(PP, JP, RP) {
        let AP = 0;
        const fP = setInterval((() => {
          JP() && (AP += lP, AP >= PP && (clearInterval(fP), RP()))
        }), lP)
      }(GP, wP, (() => {
        JP().then((() => {
          PP(`saved for the player after ${GP/1e3} s of play`), (0, SP.z)(), fP.m.lg("chat", {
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
  36899: (PP, JP, RP) => {
    function AP(PP, JP) {
      return 0 === PP.length ? 0 : PP[Math.min(PP.length - 1, Math.floor(JP * PP.length))]
    }

    function fP(PP) {
      return PP.toFixed(1)
    }
    RP.d(JP, {
      c: () => fP,
      e: () => AP
    })
  },
  41884: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP,
      d: () => IP,
      g: () => ZP,
      h: () => HP,
      k: () => LP
    });
    var AP = RP(6676),
      fP = RP(36899),
      sP = RP(4492);
    const SP = 20,
      GP = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function lP(PP) {
      return [...PP].sort(((PP, JP) => PP - JP))
    }
    const wP = [];

    function IP(PP, JP, RP) {
      return `${PP},${JP},${RP}`
    }
    class gP {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(PP, JP) {
        var RP;
        const AP = null !== (RP = this.pending.get(PP)) && void 0 !== RP ? RP : [];
        AP.push({
          editAt: JP,
          meshJobId: 0
        }), this.pending.set(PP, AP)
      }
      frame(PP) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, PP - this.lastFrameAt)), this.lastFrameAt = PP, this.frames++, PP - this.windowStart >= 1e3 && this.summarise(PP)
      }
      sent(PP, JP, RP, AP, fP, sP, SP) {
        this.jobs.set(JP, {
          sentAt: SP,
          receivedAt: 0,
          ahead: RP,
          inFlight: AP,
          capacity: fP,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, RP), this.maxCapacity = Math.max(this.maxCapacity, fP);
        for (const lP of null !== (GP = this.pending.get(PP)) && void 0 !== GP ? GP : []) {
          var GP;
          sP.includes(lP.meshJobId) || (lP.meshJobId = JP)
        }
      }
      received(PP, JP, RP) {
        const AP = this.jobs.get(PP);
        void 0 !== AP && (this.roundTrips.push(RP - AP.sentAt), AP.receivedAt = RP, AP.jobMs = JP)
      }
      failed(PP) {
        this.jobs.delete(PP)
      }
      reassign(PP, JP, RP) {
        this.jobs.delete(JP);
        for (const fP of null !== (AP = this.pending.get(PP)) && void 0 !== AP ? AP : []) {
          var AP;
          fP.meshJobId === JP && (fP.meshJobId = RP)
        }
      }
      applied(PP, JP, RP) {
        const AP = this.jobs.get(JP);
        this.jobs.delete(JP), void 0 !== AP && this.show(PP, AP, RP, (PP => PP.meshJobId === JP))
      }
      emptied(PP, JP) {
        const RP = {
          sentAt: JP,
          receivedAt: JP,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(PP, RP, JP, (() => !0))
      }
      show(PP, JP, RP, AP) {
        const fP = this.pending.get(PP);
        if (!fP) return;
        const sP = fP.filter((fP => !AP(fP) || (this.record(PP, fP.editAt, JP, RP), !1)));
        sP.length > 0 ? this.pending.set(PP, sP) : this.pending.delete(PP)
      }
      xg(PP) {
        this.reported += PP, this === vP && this.reported >= SP && null !== yP && (yP(), yP = null)
      }
      record(PP, JP, RP, AP) {
        const fP = {
          totalMs: AP - JP,
          slotMs: RP.sentAt - JP,
          workerMs: RP.receivedAt - RP.sentAt,
          applyMs: AP - RP.receivedAt,
          ahead: RP.ahead,
          inFlight: RP.inFlight,
          capacity: RP.capacity,
          jobMs: RP.jobMs
        };
        if (this.edits[this.nextEdit] = fP, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(fP.totalMs), this.xg(1), fP.totalMs < 100 || ++this.outliers > 5) return;
        const SP = PP => Math.round(PP);
        (0, sP.e)("remesh", `slow edit (${PP}) shown in ${SP(fP.totalMs)} ms: slot ${SP(fP.slotMs)}, worker ${SP(fP.workerMs)} (${fP.ahead} ahead, ${fP.inFlight}/${fP.capacity} in flight; job ${SP(fP.jobMs)}), apply ${SP(fP.applyMs)}`)
      }
      summarise(PP) {
        const JP = (PP - this.windowStart) / 1e3;
        for (const [RP, AP] of this.pending) {
          const JP = AP.filter((JP => PP - JP.editAt <= 1e4));
          this.gaveUp += AP.length - JP.length, this.xg(AP.length - JP.length), JP.length > 0 ? this.pending.set(RP, JP) : this.pending.delete(RP)
        }
        for (const [RP, AP] of this.jobs) PP - AP.sentAt > (AP.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(RP);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const PP = lP(this.roundTrips),
            RP = lP(this.windowEdits),
            AP = Math.max(0, this.outliers - 5);
          (0, sP.e)("remesh", `${Math.round(this.frames/JP)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,fP.e)(PP,.5))} max ${Math.round((0,fP.e)(PP,1))} ms | ${RP.length} edits shown, p50 ${Math.round((0,fP.e)(RP,.5))} max ${Math.round((0,fP.e)(RP,1))} ms${AP>0?`, ${AP} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = PP, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const PP = GP.map((PP => {
          const JP = lP(this.edits.map((JP => JP[PP])));
          return `${PP}: p50 ${Math.round((0,fP.e)(JP,.5))} p90 ${Math.round((0,fP.e)(JP,.9))} max ${Math.round((0,fP.e)(JP,1))}`
        }));
        return [`${this.edits.length} edits`, ...PP].join("\n")
      }
      dump() {
        const PP = this.edits.map((PP => GP.map((JP => Math.round(10 * PP[JP]) / 10)).join(",")));
        return [this.stats(), GP.join(","), ...PP].join("\n")
      }
    }
    class jP {
      constructor(PP, JP) {
        this.log = PP, this.mj = JP
      }
      edit(PP, JP, RP) {
        const [AP, fP, sP] = this.mj.dg.oSP(PP, JP, RP), SP = this.mj.dg.Oz.rz(AP, fP, sP);
        SP && SP.Wz && this.log.edit(IP(AP, fP, sP), performance.now())
      }
      sent(PP, JP, RP, AP, fP) {
        this.log.sent(IP(PP.i, PP.j, PP.k), JP, RP, AP, fP, wP, performance.now())
      }
      received(PP) {
        this.log.received(PP.meshJobId, PP.jobMs, performance.now())
      }
      failed(PP) {
        this.log.failed(PP)
      }
      applied(PP, JP) {
        this.log.applied(IP(PP.i, PP.j, PP.k), JP, performance.now())
      }
    }
    let vP = null,
      yP = null,
      zP = !1,
      pP = null;

    function xP() {
      return new Promise((PP => {
        null !== vP && vP.reported >= SP ? PP() : yP = PP
      }))
    }

    function LP() {
      const PP = new gP;
      return vP = PP, (0, sP.d)("remesh", (() => PP.dump())), (0, sP.b)("remeshStats", (() => {
        console.log(PP.stats())
      })), zP || (zP = !0, (0, AP.e)((PP => {
        (0, sP.e)("remesh", PP)
      }), xP)), PP
    }

    function HP(PP) {
      const JP = LP();
      pP = new jP(JP, PP), PP.FY.meshProbe = pP, PP.on("beforeRender", (() => {
        JP.frame(performance.now())
      }))
    }

    function ZP(PP, JP, RP) {
      var AP;
      null === (AP = pP) || void 0 === AP || AP.edit(PP, JP, RP)
    }
  },
  37190: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    const AP = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      fP = {
        ...AP,
        radius: 33,
        target: [0, 3.9, 0]
      },
      sP = {
        player: AP,
        store: fP,
        showcase: {
          ...fP,
          target: [0, 1.9, 0]
        }
      }
  },
  36947: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    const AP = new Set(["chunkBorders"])
  },
  40631: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => AP
    });
    const AP = 3,
      fP = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  37188: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => wP
    });
    var AP = RP(1918),
      fP = RP(37190);

    function sP(PP) {
      var JP;
      return {
        ...fP.d.store,
        yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
      }
    }

    function SP(PP, JP) {
      PP instanceof Promise ? PP.then(JP).catch((PP => {
        console.error("Couldn't open the preview", PP)
      })) : JP(PP)
    }
    class GP {
      constructor(PP) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, SP(PP, (PP => {
          this.closed ? PP.close() : (this.opened = PP, null !== this.size && PP.resize(this.size.width, this.size.height), null !== this.view && PP.show(this.view))
        }))
      }
      show(PP) {
        var JP;
        this.view = PP, null === (JP = this.opened) || void 0 === JP || JP.show(PP)
      }
      resize(PP, JP) {
        var RP;
        this.size = {
          width: PP,
          height: JP
        }, null === (RP = this.opened) || void 0 === RP || RP.resize(PP, JP)
      }
      close() {
        var PP;
        this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
      }
    }
    class lP {
      constructor(PP) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(PP).then((PP => PP.ready)), SP(PP, (PP => {
          if (this.closed) PP.close();
          else {
            this.opened = PP, null !== this.size && PP.resize(...this.size);
            for (const [JP, RP] of this.cosmetics) PP.setCosmetic(JP, RP);
            null !== this.armour && PP.setArmour(this.armour), this.still && PP.setStill(!0), this.parked && PP.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var PP, JP;
        return null !== (PP = null === (JP = this.opened) || void 0 === JP ? void 0 : JP.isReady()) && void 0 !== PP && PP
      }
      setCosmetic(PP, JP) {
        var RP;
        this.cosmetics.set(PP, JP), null === (RP = this.opened) || void 0 === RP || RP.setCosmetic(PP, JP)
      }
      setNametag(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.setNametag(PP)
      }
      playEmote(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.playEmote(PP)
      }
      setArmour(PP) {
        var JP;
        this.armour = PP, null === (JP = this.opened) || void 0 === JP || JP.setArmour(PP)
      }
      setParked(PP) {
        var JP;
        this.parked = PP, null === (JP = this.opened) || void 0 === JP || JP.setParked(PP)
      }
      setStill(PP) {
        var JP;
        this.still = PP, null === (JP = this.opened) || void 0 === JP || JP.setStill(PP)
      }
      setOrbit(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.setOrbit(PP)
      }
      resetCamera() {
        var PP;
        null === (PP = this.opened) || void 0 === PP || PP.resetCamera()
      }
      async untilDrawn(PP) {
        var JP;
        await this.ready, await (null === (JP = this.opened) || void 0 === JP ? void 0 : JP.untilDrawn(PP))
      }
      resize() {
        for (var PP, JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        this.size = RP, null === (PP = this.opened) || void 0 === PP || PP.resize(...RP)
      }
      close() {
        var PP;
        this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
      }
    }
    const wP = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(PP) {
        this.host = PP
      }
      setDefaultHost(PP) {
        this.makeDefault = PP
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(PP) {
        return new GP(this.current().openMob(PP))
      }
      openPet(PP) {
        return new GP(this.current().openPet(PP))
      }
      openMobLineup(PP) {
        return new GP(this.current().openMobLineup(PP))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(PP, JP) {
        return new lP(this.current().openCharacter(PP, JP))
      }
    }
  },
  43299: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      reportShaderPackCouldntRun: () => gP,
      reportShaderPackFailedInGame: () => jP,
      reportShaderPackSession: () => vP
    });
    var AP = RP(756),
      fP = RP(886),
      sP = RP(1830),
      SP = RP(2216),
      GP = RP(1843),
      lP = RP(40175),
      wP = RP(1070),
      IP = RP(4989);

    function gP(PP) {
      (0, SP.reportClientError)("matchmake_failed", PP, AP.p[AP.p.SHADER_PACK])
    }

    function jP() {
      gP("shaderPack:failedToCompile"), IP.shaderPackPage.loadActive().then((async PP => {
        if (null !== PP && void 0 !== PP && PP.presetCopy) {
          const {
            turnOffFailedPreset: JP
          } = await RP.e(163).then((() => RP(8749)));
          await JP(PP.presetCopy)
        }
      })).catch((PP => {
        console.error("Failed to turn off the shader pack preset", PP)
      }))
    }
    async function vP(PP, JP) {
      var RP;
      const AP = null === (RP = await IP.shaderPackPage.preload()) || void 0 === RP ? void 0 : RP.listing,
        SP = (0, lP.e)();
      AP && null !== SP && await GP.e.reportShaderPackSession(PP, {
        packId: AP.packId,
        sourceHash: AP.sourceHash,
        game: (0, sP.g)(JP, fP.v, "other"),
        playSessionId: SP,
        visitSessionId: (0, wP.getVisitSessionId)()
      })
    }
  },
  37023: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP = RP(1556);

    function fP() {
      var PP, JP;
      return null !== (PP = null === (JP = screen.orientation) || void 0 === JP ? void 0 : JP.type) && void 0 !== PP ? PP : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const sP = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && fP() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = fP(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, AP.kz)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const PP of this.resizers) PP()
          }
        }), 1e3)
      }
      heldSizer(PP) {
        let JP = !1;
        return () => {
          if (JP && this.isHeld()) return null;
          const RP = PP();
          return JP ||= null !== RP, RP
        }
      }
      onRelease(PP) {
        return this.resizers.add(PP), () => {
          this.resizers.delete(PP)
        }
      }
    }
  },
  11356: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      f: () => fP
    });
    let AP = Promise.resolve();

    function fP(PP) {
      AP = PP
    }

    function sP() {
      return AP
    }
  },
  40183: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      h: () => SP
    });
    let AP = 0;
    const fP = new Set;

    function sP(PP) {
      AP++;
      const JP = () => {
        if (AP--, 0 === AP)
          for (const PP of [...fP]) PP()
      };
      return PP.then(JP, JP), PP
    }

    function SP(PP) {
      return new Promise((JP => {
        let RP = !1;
        const sP = () => {
            RP || (RP = !0, clearTimeout(SP), fP.delete(sP), setTimeout(JP, 0))
          },
          SP = setTimeout(sP, PP);
        0 !== AP ? fP.add(sP) : sP()
      }))
    }
  },
  40155: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      e: () => sP
    });
    const AP = 2;

    function fP(PP) {
      var JP;
      return !0 !== (null === PP || void 0 === PP ? void 0 : PP.saveData) && !/2g$/.test(null !== (JP = null === PP || void 0 === PP ? void 0 : PP.effectiveType) && void 0 !== JP ? JP : "")
    }

    function sP() {
      return fP(navigator.connection)
    }

    function SP() {
      return PP = navigator.connection, JP = navigator.hardwareConcurrency, void 0 !== PP && fP(PP) && "cellular" !== PP.type && void 0 !== JP && JP > 0 && JP <= AP;
      var PP, JP
    }
  },
  45348: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => wP,
      k: () => lP
    });
    var AP = RP(2179);
    const fP = 33177600,
      sP = 3e4;
    let SP = !1;

    function GP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: GP = 1,
        type: lP = "image/png",
        quality: wP
      } = AP;
      return PP.mg() ? SP ? Promise.reject(new Error("A screenshot is already being taken")) : (SP = !0, new Promise(((AP, IP) => {
        let gP, jP = 2,
          vP = null;
        const yP = () => {
          var JP;
          SP = !1, null === (JP = vP) || void 0 === JP || JP(), clearTimeout(gP);
          try {
            PP.restoreSize()
          } catch (RP) {
            console.error("A screenshot couldn't size the canvas back", RP)
          }
        };
        gP = setTimeout((() => {
          yP(), IP(new Error("No frame was drawn to capture"))
        }), sP);
        try {
          const AP = function(PP, JP, RP) {
            const AP = Math.max(1, PP),
              sP = Math.max(1, JP),
              SP = Math.min(1, RP / Math.max(AP, sP), Math.sqrt(fP / (AP * sP)));
            return {
              width: Math.max(1, Math.floor(AP * SP)),
              height: Math.max(1, Math.floor(sP * SP))
            }
          }(JP, RP, PP.maxTextureSize);
          PP.resize(AP.width, AP.height, GP * AP.width / Math.max(1, JP))
        } catch (zP) {
          return yP(), void IP(zP)
        }
        vP = PP.onFrameDrawn((() => {
          if (jP--, jP > 0) return;
          const {
            canvas: JP
          } = PP, RP = {
            width: JP.width,
            height: JP.height
          };
          try {
            "toBlob" in JP ? JP.toBlob((PP => {
              PP ? AP({
                blob: PP,
                ...RP
              }) : IP(new Error("The canvas gave no image"))
            }), lP, wP) : JP.convertToBlob({
              type: lP,
              quality: wP
            }).then((PP => {
              AP({
                blob: PP,
                ...RP
              })
            }), IP)
          } catch (zP) {
            IP(zP)
          } finally {
            yP()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function lP(PP) {
      return PP.mg() ? new Promise(((JP, RP) => {
        let AP;
        const fP = PP.onFrameDrawn((() => {
          fP(), clearTimeout(AP), createImageBitmap(PP.canvas).then(JP, RP)
        }));
        AP = setTimeout((() => {
          fP(), RP(new Error("No frame was drawn to take"))
        }), sP)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function wP(PP, JP, RP) {
      try {
        const fP = await GP(PP, JP, RP);
        (0, AP.e)(fP.blob, `bloxd-screenshot-${fP.width}x${fP.height}-${Date.now()}.png`)
      } catch (fP) {
        console.error("Error taking screenshot:", fP)
      }
    }
  },
  41605: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    const AP = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    }
  },
  43255: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP
    });
    var AP = RP(445),
      fP = RP(832),
      sP = RP(36);

    function SP() {
      sP.h.setItem(AP.Sb, sP.h.getItem(AP.Sb) + 1), (0, fP.is99NightsCrazyGamesBundle)() && sP.h.setItem(AP.Qb, sP.h.getItem(AP.Qb) + 1)
    }
  },
  36983: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      f: () => fP
    });
    let AP = null;

    function fP() {
      AP = performance.now()
    }

    function sP() {
      return AP
    }
  },
  45248: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => bP,
      E: () => FP,
      G: () => OP,
      H: () => cP,
      J: () => mP,
      M: () => QP,
      P: () => BP,
      Q: () => XP,
      c: () => CP,
      d: () => qP,
      h: () => iP,
      i: () => MP,
      k: () => WP,
      n: () => YP,
      q: () => kP,
      s: () => rP,
      w: () => NP,
      y: () => oP
    });
    var AP = RP(1725),
      fP = RP(23),
      sP = RP(1548),
      SP = RP(3827),
      GP = RP(6872),
      lP = RP(6833),
      wP = RP(5615);
    let IP, gP = !1,
      jP = !1,
      vP = !1,
      yP = !1;
    const zP = 1300,
      pP = 3e3;
    let xP = 0,
      LP = !1,
      HP = !1,
      ZP = 0;
    const nP = 2;
    let DP = !1,
      TP = !1;
    const hP = new Set,
      aP = new Set;

    function YP() {
      return gP
    }

    function iP() {
      return HP
    }

    function WP() {
      return TP
    }

    function mP() {
      return (0, sP.r)() && !TP
    }

    function OP(PP) {
      let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (PP !== TP) {
        TP = PP;
        for (const PP of [...aP]) PP(TP);
        JP && BP()
      }
    }

    function rP(PP) {
      return aP.add(PP), () => {
        aP.delete(PP)
      }
    }

    function XP() {
      (0, GP.f)(SP.q.Menu, (0, sP.r)() ? 0 : SP.q.Menu)
    }

    function oP() {
      HP = !1, ZP = 0, XP(), BP()
    }

    function NP(PP) {
      return hP.add(PP), () => {
        hP.delete(PP)
      }
    }

    function cP(PP) {
      jP = !1, PP !== gP && (gP = PP, yP = !1, clearTimeout(IP), vP = !gP && DP, gP ? (LP = !1, HP = !1, ZP = 0) : mP() && !DP && (HP = !0), DP = !1, gP && !mP() && tP(), VP(), vP && BP())
    }

    function FP(PP) {
      PP !== LP && (LP = PP, PP || BP())
    }

    function kP() {
      jP = !1, yP || !0 !== (0, wP.f)() || (yP = !0, clearTimeout(IP), IP = setTimeout(eP, zP))
    }

    function qP() {
      return (!jP || performance.now() - xP > pP) && (jP = (0, lP.L)().lockPointer(), xP = performance.now()), jP
    }

    function eP() {
      dP() && KP() && qP()
    }

    function dP() {
      return mP() && !gP && !LP && !(0, AP.m)()
    }

    function KP() {
      return vP && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, wP.d)()
    }

    function BP() {
      mP() ? dP() && !HP && KP() && qP() : gP && !DP && tP()
    }

    function QP() {
      HP ? (0, wP.e)() ? UP() : ZP = nP : BP()
    }

    function CP() {
      ZP > 0 && 0 === --ZP && UP()
    }

    function MP() {
      ZP = 0
    }

    function UP() {
      dP() && !0 === (0, wP.f)() && qP()
    }

    function tP() {
      DP = !0, (0, lP.L)().unlockPointer()
    }

    function bP() {
      jP = !1, vP = !1, yP = !1, clearTimeout(IP), LP = !1, HP = !1, ZP = 0, DP = !1;
      const PP = gP;
      gP = !1, PP && VP()
    }

    function VP() {
      for (const PP of [...hP]) PP(gP);
      fP.m.lg("pointerLockUpdate", gP)
    }
  },
  44041: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP,
      h: () => GP,
      i: () => gP,
      k: () => wP,
      o: () => SP,
      p: () => IP,
      t: () => lP
    });
    let AP = null,
      fP = null,
      sP = null;

    function SP(PP) {
      AP = PP
    }

    function GP() {
      return AP
    }

    function lP(PP) {
      fP = PP
    }

    function wP() {
      return fP
    }

    function IP(PP) {
      sP = PP
    }

    function gP() {
      return sP
    }

    function jP() {
      var PP, JP;
      return !0 === (null === (PP = fP) || void 0 === PP || null === (JP = PP.currentViewer) || void 0 === JP ? void 0 : JP.inPlayback)
    }
  },
  45185: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP
    });
    var AP = RP(43926),
      fP = RP(40631);

    function sP(PP) {
      return {
        current: () => PP,
        watch: () => () => {}
      }
    }

    function SP() {}
    const GP = Object.freeze([0, 0, 0]),
      lP = {
        states: {
          health: sP({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: sP({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: sP({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: sP({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: sP({}),
          creativeVisibility: sP({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: sP(null),
          heldItemAim: sP({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: sP(!1),
          gliderBoostFuel: sP(0),
          flight: sP({
            canFly: !1,
            flying: !1
          }),
          crafting: sP({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: sP({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: sP({}),
          fullInventory: sP(!1),
          crosshairTarget: sP({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: sP(!0),
          freeCamera: sP({
            allowed: !1,
            movesFly: !1
          }),
          replay: sP(null),
          replayEdits: sP(null),
          replayRecorder: sP(fP.e),
          replayVideoExporting: sP(!1)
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
          selectHotbarSlot: SP,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: SP,
          setInventoryOpen: SP,
          changeIronChestPasskey: SP,
          dragReplayCamera: SP,
          applyTemporaryThirdPerson: SP,
          holdEmoteWheel: SP,
          recordFlyingMiddleText: SP,
          focusCrafting: SP,
          craftRecipe: () => ({
            dI: 0,
            gG: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: SP,
          setShopOpen: SP,
          buyShopItem: SP,
          saveBedwarsQuickBuy: SP,
          lobbyManage: SP,
          sendChatMessage: () => !1,
          ignorePlayer: SP,
          reportPlayer: SP,
          reportWorldCodeChat: SP,
          requestDiscordReportKey: SP,
          reportLobbyOrGame: SP,
          playEmote: SP,
          updateMyCosmetic: SP,
          writeOnBoard: SP,
          writeBook: SP,
          writeNameTag: SP,
          setCustomLobbyBlock: SP,
          openIronChest: SP,
          sendCodeCollab: SP,
          clickCodeBlock: SP,
          bindCustomButtonKeys: SP,
          pressCustomButton: SP,
          moveReplayFreecam: SP,
          holdReplayFreecamVertical: SP,
          respawn: SP,
          wakeUp: SP,
          requestLeaderboard: SP,
          completeTask: SP,
          setServerCookie: SP,
          achievementRequest: SP,
          answerUiRequest: SP,
          chooseRewardedAd: SP,
          setCameraZoom: SP,
          setFreeCameraMovesFly: SP,
          setBlockHighlight: SP,
          setCrosshairInteractPrompt: SP,
          setLookSensitivity: SP,
          replayAction: SP,
          setReplayPlaying: SP,
          seekReplay: SP,
          setReplayCameraMode: SP,
          syncReplayCameraMode: SP,
          setReplayCameraKeyframe: SP,
          moveReplayCameraKeyframe: SP,
          deleteReplayCameraKeyframes: SP,
          setReplayPlaybackMark: SP,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: SP,
          exportReplayVideo: SP,
          toggleRecording: SP,
          saveClip: SP,
          setRecorderPrefs: SP,
          setReplayViewerOpen: SP
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => AP.d,
          worldCodeAiGameState: () => AP.e
        },
        lookups: {
          localPos: () => GP,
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
  6859: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      f: () => sP,
      g: () => GP
    });
    var AP = RP(3827),
      fP = RP(6864);

    function sP(PP) {
      let {
        action: JP,
        flags: RP
      } = PP;
      return "mid-fire" === JP && 0 !== (RP & AP.b.AltLeftClick)
    }
    const SP = new Set;

    function GP(PP) {
      return SP.add(PP), () => {
        SP.delete(PP)
      }
    }

    function lP(PP) {
      const JP = fP.b[255 & PP];
      if (void 0 === JP) return;
      const RP = PP >>> 8 & 255,
        sP = {
          action: JP,
          down: 0 !== (RP & AP.b.Down),
          flags: RP,
          press: PP >>> 16
        };
      for (const AP of SP) AP(sP)
    }
  },
  40458: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      f: () => jP,
      h: () => xP,
      k: () => wP
    });
    var AP = RP(16),
      fP = RP(3827),
      sP = RP(3833),
      SP = RP(3838),
      GP = RP(4003),
      lP = RP(23);

    function wP(PP, JP) {
      return (!(0, SP.e)() || 0 === PP && 0 === JP) && (0, sP.y)(fP.f.Joystick, 0, PP, JP, 0)
    }
    const IP = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function gP(PP) {
      return PP.classList.contains("TouchKeyHit") && vP() ? null : PP.firstElementChild
    }

    function jP(PP) {
      return PP.classList.contains("TouchKeyHit") && !PP.classList.contains("CanvasZone") ? {
        whole: !vP(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: yP(gP(PP))
      }
    }

    function vP() {
      return document.documentElement.classList.contains(GP.k)
    }

    function yP(PP) {
      return !(PP instanceof HTMLElement) || PP.offsetWidth <= 0 || PP.offsetHeight <= 0 ? null : {
        width: PP.offsetWidth,
        height: PP.offsetHeight
      }
    }

    function zP(PP, JP) {
      const RP = PP => Math.min(65535, Math.round(4 * PP));
      return (RP(PP) | RP(JP) << 16) >>> 0
    }

    function pP(PP) {
      return {
        x: PP.left + PP.width / 2,
        y: PP.top + PP.height / 2,
        radius: Math.min(PP.width, PP.height) / 2
      }
    }
    const xP = new class {
      constructor(PP) {
        this.write = PP, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        JP ? this.elements.set(PP, {
          element: JP,
          hidden: RP
        }) : this.elements.delete(PP), this.measureOne(PP)
      }
      measure() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = PP.left, this.canvasTop = PP.top;
        for (const JP of this.elements.keys()) this.measureOne(JP)
      }
      hitZone(PP, JP) {
        let RP = null,
          AP = 1;
        for (const fP of this.elements.keys()) {
          const sP = this.shown(fP);
          if (!sP) continue;
          const {
            rect: SP,
            element: GP
          } = sP, lP = pP(SP), wP = Math.max(0, SP.width / 2 - lP.radius), IP = Math.max(0, SP.height / 2 - lP.radius), jP = Math.max(0, Math.abs(PP - lP.x) - wP), vP = Math.max(0, Math.abs(JP - lP.y) - IP), zP = GP.firstElementChild;
          let xP = Math.hypot(jP, vP) / lP.radius;
          const LP = yP(gP(GP));
          LP && (xP = Math.min(xP, Math.max(2 * Math.abs(PP - lP.x) / LP.width, 2 * Math.abs(JP - lP.y) / LP.height))), xP < AP && (RP = {
            code: fP,
            element: GP,
            key: zP,
            ...lP
          }, AP = xP)
        }
        return RP
      }
      measureOne(PP) {
        const JP = this.shown(PP);
        if (!JP) return void this.write(fP.f.TouchZone, PP, 0, 0, 0);
        const {
          rect: RP,
          element: AP
        } = JP, sP = pP(RP);
        this.write(fP.f.TouchZone, PP, sP.x - this.canvasLeft, sP.y - this.canvasTop, zP(RP.width, RP.height));
        const SP = yP(gP(AP));
        this.write(fP.f.TouchZone, 256 | PP, 0, 0, SP ? zP(SP.width, SP.height) : 0)
      }
      shown(PP) {
        const JP = this.elements.get(PP),
          RP = AP.e.get("worldPanelHud");
        if (!JP || JP.hidden || "none" === RP) return null;
        const fP = JP.element.getBoundingClientRect();
        return fP.width <= 0 || fP.height <= 0 ? null : {
          rect: fP,
          element: JP.element
        }
      }
    }(sP.y);
    (0, lP.o)(GP.f, (() => {
      xP.measure()
    }))
  },
  45237: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP,
      e: () => wP
    });
    var AP = RP(45240),
      fP = RP(43128),
      sP = RP(40169),
      SP = RP(39651),
      GP = RP(39790);
    const lP = AP.c.timeForPlayerToConnect - 1e4;
    async function wP(PP, JP, RP, AP) {
      let lP;
      try {
        lP = await PP.getTrafficCode()
      } catch (yP) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", yP), new GP.u(yP)
      }
      const {
        gameNameWithVariation: wP,
        lobbyName: IP
      } = JP, gP = () => {
        const JP = (0, sP.g)(PP, wP, IP, lP, (PP => {
          var JP;
          return null !== (JP = null === RP || void 0 === RP ? void 0 : RP.isUsingCustomGameTexturePack(PP)) && void 0 !== JP && JP
        }));
        JP.joinOptions.wasmClient = !0;
        const fP = (0, SP.G)();
        return null !== fP && (JP.joinOptions.renderBackend = fP), JP.joinOptions.joinAdHold = AP, JP
      }, {
        roomName: jP,
        joinOptions: vP
      } = gP();
      return {
        endpoint: JP.endpoint,
        roomName: jP,
        joinOptions: vP,
        session: {
          gameNameWithVariation: wP,
          lobbyName: IP,
          playerDbId: PP.whamm
        },
        optionsAfterRefusal: async JP => await (0, fP.c)(PP, JP) ? gP().joinOptions : null
      }
    }
  },
  39476: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => LP,
      i: () => gP,
      j: () => zP,
      k: () => vP,
      l: () => jP,
      o: () => HP,
      p: () => pP,
      q: () => xP,
      s: () => yP
    });
    const AP = 30,
      fP = 4;
    let sP = 0,
      SP = [],
      GP = !1,
      lP = !1,
      wP = Number.NEGATIVE_INFINITY,
      IP = [];

    function gP() {
      0 === sP && (GP = !1, lP = !1), sP++;
      let PP = !1;
      return () => {
        PP || (PP = !0, sP--)
      }
    }

    function jP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AP;
      sP + SP.length === 0 && (GP = !1);
      const JP = {
        fps: PP
      };
      return SP.push(JP), () => {
        const PP = SP.indexOf(JP);
        PP >= 0 && SP.splice(PP, 1)
      }
    }

    function vP(PP) {
      PP && (lP = !0)
    }

    function yP() {
      return lP
    }

    function zP(PP) {
      GP = PP
    }

    function pP() {
      return sP > 0
    }

    function xP(PP) {
      return !(sP + SP.length > 0 && (GP || PP - wP < 1e3 / Math.min(sP > 0 ? AP : 1 / 0, ...SP.map((PP => PP.fps))) - fP)) && (wP = PP, !0)
    }

    function LP(PP) {
      return IP.push(PP), () => {
        IP = IP.filter((JP => JP !== PP))
      }
    }

    function HP() {
      if (0 === IP.length) return;
      const PP = IP;
      IP = [];
      for (const RP of PP) try {
        RP()
      } catch (JP) {
        console.warn("[bloxd-previews] an after-draw callback threw", JP)
      }
    }
  },
  7129: (PP, JP, RP) => {
    function AP(PP, JP) {
      return SP(PP, JP)
    }

    function fP(PP, JP) {
      return SP(sP(PP), sP(JP))
    }

    function sP(PP) {
      var JP, RP, AP, fP, sP;
      return {
        textureOverrides: null !== (JP = PP.textureOverrides) && void 0 !== JP ? JP : {},
        modelOverrides: null !== (RP = PP.modelOverrides) && void 0 !== RP ? RP : {},
        skyBoxes: null !== (AP = PP.skyBoxes) && void 0 !== AP ? AP : {},
        customCss: null !== (fP = PP.customCss) && void 0 !== fP ? fP : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (sP = PP.animations) && void 0 !== sP ? sP : {}
      }
    }

    function SP(PP, JP) {
      if (PP === JP) return !0;
      if ("object" !== typeof PP || "object" !== typeof JP || null === PP || null === JP || Array.isArray(PP) !== Array.isArray(JP)) return !1;
      const RP = PP,
        AP = JP,
        fP = Object.keys(RP);
      return fP.length === Object.keys(AP).length && fP.every((PP => Object.prototype.hasOwnProperty.call(AP, PP) && SP(RP[PP], AP[PP])))
    }
    RP.d(JP, {
      b: () => fP,
      c: () => AP
    })
  },
  45275: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => DP,
      d: () => ZP,
      e: () => zP,
      h: () => yP
    });
    var AP = RP(2279),
      fP = RP(1471),
      sP = RP(43120),
      SP = RP(8550),
      GP = RP(39802),
      lP = RP(39790);
    const wP = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      IP = 3,
      gP = [500, 1500];

    function jP(PP) {
      const JP = new URL(PP);
      return {
        secure: "https:" === JP.protocol || "wss:" === JP.protocol,
        host: JP.host,
        pathname: JP.pathname.replace(/\/+$/, ""),
        search: JP.searchParams.toString()
      }
    }

    function vP(PP, JP, RP) {
      const {
        secure: AP,
        host: fP,
        pathname: sP,
        search: SP
      } = jP(PP);
      return `${AP?"https":"http"}://${fP}${sP}/matchmake/${JP}/${encodeURIComponent(RP)}${SP?`?${SP}`:""}`
    }

    function yP(PP, JP) {
      var RP;
      const AP = null !== (RP = JP.protocol) && void 0 !== RP ? RP : "ws";
      if ("ws" !== AP) throw new Error(`seat reservation asks for the ${AP} transport`);
      const {
        secure: fP,
        host: sP,
        pathname: SP,
        search: GP
      } = jP(PP), lP = new URLSearchParams(GP);
      lP.append("sessionId", JP.sessionId), JP.reconnectionToken && lP.append("reconnectionToken", JP.reconnectionToken);
      return `${fP?"wss":"ws"}://${JP.room.publicAddress||`${sP}${SP}`}/${JP.room.processId}/${JP.room.roomId}?${lP.toString()}`
    }
    async function zP(PP, JP, RP) {
      var GP;
      let wP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const jP = null !== (GP = wP.sleep) && void 0 !== GP ? GP : AP.b,
        yP = new fP.c(wP.signal),
        zP = new SP.c((() => {
          (0, fP.l)(yP.controller, new SP.e("seat"))
        })),
        {
          signal: HP
        } = yP;
      try {
        const AP = await (0, sP.d)((() => async function(PP, JP, RP, AP) {
          var sP;
          const {
            signal: SP,
            sleep: GP
          } = AP, wP = vP(PP, "joinOrCreate", JP), jP = JSON.stringify(RP);
          let yP = null;
          for (let vP = 0; vP < IP; vP++) {
            var zP;
            if (vP > 0) await GP(null !== (zP = gP[vP - 1]) && void 0 !== zP ? zP : 1500, SP);
            let PP;
            (0, fP.u)(SP);
            try {
              PP = await xP(wP, jP, AP)
            } catch (HP) {
              (0, fP.u)(SP), yP = pP(HP);
              continue
            }
            const {
              response: JP,
              answer: RP,
              refusal: sP,
              lost: IP
            } = PP;
            if (null === IP) {
              if (null !== sP) throw LP(sP, RP);
              if (JP.ok && null !== RP && TP(RP)) return RP;
              yP = new lP.s(`seat request answered HTTP ${JP.status}${null===RP?" without JSON":" without a seat"}`, !1, void 0, JP.status)
            } else yP = pP(IP.error)
          }
          throw null !== (sP = yP) && void 0 !== sP ? sP : new lP.s("seat request made no attempt", !1)
        }(PP, JP, RP, {
          ...wP,
          signal: HP,
          sleep: jP
        })), HP, jP);
        return zP.answered(), AP
      } finally {
        zP.stop(), yP.unfollow()
      }
    }

    function pP(PP) {
      return new lP.s(PP instanceof Error ? PP.message : String(PP), !0, PP)
    }
    async function xP(PP, JP, RP) {
      var AP;
      const {
        signal: sP
      } = RP, SP = null !== (AP = RP.fetch) && void 0 !== AP ? AP : fetch, GP = await SP(PP, {
        method: "POST",
        headers: {
          ...wP,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JP,
        credentials: "include",
        signal: sP
      }), {
        answer: lP,
        lost: IP
      } = await async function(PP) {
        try {
          const JP = await PP.json();
          return {
            answer: "object" === typeof JP && null !== JP ? JP : null,
            lost: null
          }
        } catch (JP) {
          return {
            answer: null,
            lost: JP instanceof SyntaxError ? null : {
              error: JP
            }
          }
        }
      }(GP), gP = null !== lP && "string" === typeof lP.error ? lP.error : null;
      var jP;
      null !== gP && (null === (jP = RP.onRefusal) || void 0 === jP || jP.call(RP));
      return (0, fP.u)(sP), {
        response: GP,
        answer: lP,
        refusal: gP,
        lost: IP
      }
    }

    function LP(PP, JP) {
      return new lP.m(PP, "number" === typeof(null === JP || void 0 === JP ? void 0 : JP.code) ? JP.code : 0, (0, GP.l)(PP).text)
    }
    class HP extends Error {
      constructor(PP, JP) {
        super(PP), this.code = JP, this.name = "SeatHttpError"
      }
    }
    async function ZP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: fP,
        answer: sP,
        refusal: SP,
        lost: GP
      } = await xP(vP(PP, "reconnect", JP), JSON.stringify({
        reconnectionToken: RP
      }), AP);
      if (null !== GP) throw GP.error;
      if (!fP.ok) {
        const PP = null !== sP && "number" === typeof sP.code && 0 !== sP.code ? sP.code : fP.status;
        throw new HP(`the seat's reconnect was refused: ${null!==SP&&void 0!==SP?SP:`HTTP ${fP.status}`}`, PP)
      }
      if (null !== SP) throw LP(SP, sP);
      if (null === sP || !TP(sP)) throw new Error("the seat's reconnect answered " + (null === sP ? "without JSON" : "without a seat"));
      return {
        ...sP,
        reconnectionToken: RP
      }
    }
    const nP = 10;

    function DP(PP) {
      if (PP.byteLength < 2 || PP[0] !== nP) return null;
      const JP = 2 + PP[1];
      return JP > PP.byteLength ? null : (new TextDecoder).decode(PP.subarray(2, JP))
    }

    function TP(PP) {
      const JP = PP.room;
      return "string" === typeof PP.sessionId && "object" === typeof JP && null !== JP && "string" === typeof JP.roomId && "string" === typeof JP.processId && "string" === typeof JP.name
    }
  },
  7125: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      f: () => GP
    });
    var AP = RP(2780),
      fP = RP(7129);
    let sP = null;

    function SP(PP) {
      sP = {
        pack: PP.metaData.id === AP.e ? null : PP
      }
    }

    function GP(PP) {
      return !(null === sP || !(0, fP.c)(sP.pack, PP)) && (sP = null, !0)
    }
  },
  41636: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => XP,
      h: () => oP,
      j: () => iP,
      m: () => NP,
      n: () => kP,
      r: () => qP,
      s: () => YP
    });
    var AP = RP(41645),
      fP = RP(55),
      sP = RP(5);

    function SP(PP, JP) {
      for (let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; RP + JP.length <= PP.length; RP++) {
        let AP = 0;
        for (; AP < JP.length && PP[RP + AP] === JP[AP];) AP++;
        if (AP === JP.length) return RP
      }
      return -1
    }
    const GP = ["chrome-extension", "extension"],
      lP = ["http", "https", "ws", "wss", "ftp"],
      wP = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      IP = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function gP(PP) {
      const JP = SP("ABCDEFGHIJKLMNOPQRSTUVWXYZ", PP);
      return -1 === JP ? PP : "abcdefghijklmnopqrstuvwxyz" [JP]
    }

    function jP(PP, JP, RP, AP) {
      for (let fP = 0; fP < AP.length; fP++)
        if (RP - JP === AP[fP].length && SP(PP, AP[fP], JP) === JP) return !0;
      return !1
    }

    function vP(PP, JP) {
      const RP = SP(PP, "://");
      if (-1 === RP) return PP;
      let AP = "";
      for (let SP = 0; SP < RP; SP++) AP += gP(PP[SP]);
      const fP = AP + "://";
      let sP = "";
      for (let SP = RP + 3; SP < PP.length && (":" !== PP[SP] || "[" === sP[0]); SP++) sP += gP(PP[SP]);
      if ("" === sP) return fP;
      if (function(PP, JP) {
          for (let RP = SP(PP, JP); - 1 !== RP; RP = SP(PP, JP, RP + 1))
            for (let AP = RP + JP.length; AP < PP.length; AP++) {
              const JP = PP[AP];
              if ("@" === JP) return !0;
              if ("/" === JP || "\n" === JP || " " === JP || "?" === JP || "#" === JP) break
            }
          return !1
        }(JP, PP)) return fP + "-";
      const vP = jP(AP, 0, AP.length, lP);
      if (vP && "[" === sP[0]) return fP + "ip";
      for (let SP = 0; SP < sP.length; SP++)
        if (!((yP = sP[SP]) >= "a" && yP <= "z" || yP >= "0" && yP <= "9" || "." === yP || "-" === yP || "_" === yP)) return fP + "-";
      var yP;
      return jP(AP, 0, AP.length, GP) ? fP + sP : fP + (vP ? function(PP) {
        let JP = PP.length;
        JP > 0 && "." === PP[JP - 1] && JP--;
        let RP = 0,
          AP = -1,
          fP = -1;
        for (let GP = 0; GP < JP; GP++) "." === PP[GP] && (fP = AP, AP = RP, RP = GP + 1);
        let sP = RP < JP;
        for (let GP = RP; GP < JP; GP++) sP = sP && PP[GP] >= "0" && PP[GP] <= "9";
        if (sP || JP - RP > 2 && "0" === PP[RP] && "x" === PP[RP + 1]) return "ip";
        if (-1 === AP || jP(PP, RP, JP, wP)) return "local";
        let SP = "";
        for (let GP = JP - RP === 2 && jP(PP, AP, RP - 1, IP) && -1 !== fP ? fP : AP; GP < JP; GP++) SP += PP[GP];
        return SP
      }(sP) : "-")
    }
    const yP = /[(@\s]([^\s(@]+)$/,
      zP = /:\d/;

    function pP(PP) {
      return "(" === PP || ")" === PP || "@" === PP || "," === PP || " " === PP || "\t" === PP
    }

    function xP(PP, JP) {
      let RP = JP;
      for (; RP > 0 && !pP(PP[RP - 1]);) RP--;
      let AP = JP;
      for (; AP < PP.length && !pP(PP[AP]);) AP++;
      let fP = "";
      for (let sP = RP; sP < AP; sP++) fP += PP[sP];
      return fP
    }
    const LP = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      HP = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      ZP = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      nP = ".user.js";
    const DP = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function TP(PP, JP) {
      let RP = "";
      for (let AP = JP.index + JP[0].length; AP < PP.length; AP++) RP += PP[AP];
      return RP
    }

    function hP(PP, JP) {
      return 0 === SP(JP[0], fP.d) ? function(PP, JP) {
        if (function(PP, JP) {
            const RP = "blob:",
              AP = JP.index - 5;
            let fP = 0;
            for (; AP >= 0 && fP < 5 && PP[AP + fP] === RP[fP];) fP++;
            return 5 === fP
          }(PP, JP)) return "blob:" + fP.d;
        const RP = (0, sP.r)(sP.X, DP, [TP(PP, JP)]);
        return fP.d + (null === RP ? "" : RP[1])
      }(PP, JP) : vP(JP[0], PP)
    }

    function aP(PP, JP) {
      let RP = 0;
      for (; RP < LP.length && LP[RP].origin !== JP[0];) RP++;
      if (RP === LP.length) return hP(PP, JP);
      const AP = (0, sP.r)(sP.X, HP, [TP(PP, JP)]),
        fP = null === AP ? "" : function(PP) {
          let JP = PP.length,
            RP = 0;
          for (; RP < nP.length && JP > nP.length && PP[JP - nP.length + RP] === nP[RP];) RP++;
          RP === nP.length && (JP -= nP.length);
          let AP = "",
            fP = !1;
          for (let sP = 0; sP < JP; sP++) {
            let JP = PP[sP];
            "+" === JP ? JP = " " : "%" === JP && (JP = "2" === PP[sP + 1] && "0" === PP[sP + 2] ? " " : "_", sP += 2), -1 !== SP(ZP, JP) ? (AP += JP, fP = !1) : fP || (AP += "_", fP = !0)
          }
          return AP
        }(AP[1]);
      return "" === fP ? JP[0] : LP[RP].tag + " " + fP
    }

    function YP(PP, JP) {
      return (0, AP.E)(WP(PP, JP))
    }

    function iP(PP, JP, RP) {
      const sP = (0, fP.h)(PP);
      let GP = 0;
      for (; GP < RP && -1 === SP(sP, JP[GP]);) GP++;
      return (0, AP.j)(WP(sP, GP < RP ? JP[GP] : null))
    }

    function WP(PP, JP) {
      var RP;
      const AP = /[^\n]+/g,
        fP = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        GP = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let lP = null,
        wP = null,
        IP = (0, sP.r)(sP.X, AP, [PP]);
      for (; null !== IP;) {
        const RP = (0, sP.r)(sP.X, fP, [IP[0]]),
          gP = null === JP ? -1 : SP(IP[0], JP);
        if (-1 !== gP) {
          if (null !== RP) return aP(IP[0], RP);
          const PP = xP(IP[0], gP),
            JP = (0, sP.r)(sP.X, yP, [IP[0]]),
            AP = null !== (0, sP.r)(sP.X, zP, [PP]) ? PP : null === JP ? null : JP[1],
            fP = null === AP ? null : (0, sP.r)(sP.X, GP, [AP]);
          if (null !== fP && "" !== fP[1]) return fP[1]
        }
        null !== RP && (null === lP ? lP = RP[0] : null === wP && RP[0] !== lP && (wP = hP(IP[0], RP))), IP = (0, sP.r)(sP.X, AP, [PP])
      }
      return null !== (RP = wP) && void 0 !== RP ? RP : null === lP ? "none" : "own"
    }
    const mP = /:(\d+):(\d+)\)?$/;

    function OP(PP, JP) {
      const RP = (0, sP.r)(sP.X, mP, [JP]);
      return null === RP ? PP : PP + ":" + RP[1] + ":" + RP[2]
    }

    function rP(PP) {
      const JP = /[^\n]+/g,
        RP = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let AP = null,
        fP = "",
        GP = !1,
        lP = (0, sP.r)(sP.X, JP, [PP]);
      for (; null !== lP;) {
        const wP = (0, sP.r)(sP.X, RP, [lP[0]]),
          IP = null === wP ? (0, sP.r)(sP.X, yP, [lP[0]]) : null,
          gP = null !== IP && null !== (0, sP.r)(sP.X, zP, [IP[1]]) && 0 !== SP(IP[1], "wasm:") ? IP[1] : null;
        if (null === AP) null !== wP ? (AP = wP[2], fP = wP[4]) : null !== gP && (AP = "");
        else if (null !== wP) {
          if (GP = !0, "" !== wP[1]) return {
            reader: "inline",
            frame: OP("blob", lP[0])
          };
          if (wP[2] !== AP) {
            const PP = "moz-extension" === wP[3] || "safari-web-extension" === wP[3];
            let JP = "";
            for (let RP = 0; RP < wP[5].length && RP < 20; RP++) JP += wP[5][RP];
            return {
              reader: PP ? wP[3] : wP[2],
              frame: OP("" === JP ? "-" : JP, lP[0])
            }
          }
          if (wP[4] !== fP) return {
            reader: "inline",
            frame: OP("inline", lP[0])
          }
        } else if (null !== gP) {
          const PP = -1 !== SP(lP[0], "userscript") || -1 !== SP(lP[0], ".user.js");
          return {
            reader: PP ? "userscript" : "inline",
            frame: OP(PP ? "userscript" : "eval", lP[0])
          }
        }
        lP = (0, sP.r)(sP.X, JP, [PP])
      }
      const wP = GP ? "own" : "unknown";
      return {
        reader: wP,
        frame: wP
      }
    }

    function XP(PP) {
      return (0, AP.h)(vP(rP(PP).reader, PP))
    }

    function oP(PP, JP) {
      return (0, AP.f)(eP(JP), rP(PP).frame)
    }

    function NP(PP, JP) {
      if (null === PP) return null;
      let RP = "";
      for (let AP = SP(PP, "://") + 3; AP < PP.length && "/" !== PP[AP]; AP++) RP += PP[AP];
      return (0, AP.n)(RP, JP)
    }
    const cP = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function FP(PP) {
      let JP = "",
        RP = 0,
        AP = 0;
      for (let fP = 0; fP <= PP.length; fP++)
        if (fP === PP.length || "\n" === PP[fP]) {
          let GP = "";
          for (let JP = AP; JP < fP; JP++) GP += PP[JP];
          if (1 === RP && null !== (0, sP.r)(sP.X, cP, [GP])) {
            AP = fP + 1;
            continue
          }
          1 === RP ? RP = 2 : 0 === RP && -1 !== SP(GP, "://") && (RP = 1), JP += GP + "\n", AP = fP + 1
        } return JP
    }

    function kP(PP) {
      const JP = FP(PP);
      return (0, AP.B)(vP(rP(JP).reader, JP))
    }

    function qP(PP, JP) {
      return (0, AP.y)(eP(JP), rP(FP(PP)).frame)
    }

    function eP(PP) {
      if ("string" !== typeof PP || 0 === PP.length) return "-";
      let JP = 2166136261;
      const RP = PP.length < 4096 ? PP.length : 4096;
      for (let fP = 0; fP <= RP; fP++) JP ^= fP === RP ? PP.length : (0, sP.r)(sP.eb, PP, [fP]), JP = JP + (JP << 1) + (JP << 4) + (JP << 7) + (JP << 8) + (JP << 24) >>> 0;
      let AP = "";
      for (let fP = 28; fP >= 0; fP -= 4) AP += "0123456789abcdef" [JP >>> fP & 15];
      return AP
    }
  },
  39520: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    const AP = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  36904: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      f: () => AP
    });
    const AP = "bloxd-wasm-joined",
      fP = "bloxd-wasm-first-view"
  },
  45233: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      followPageUiPack: () => jj,
      loadGameAheadOfCode: () => fI,
      packForGame: () => gj,
      playWasmGame: () => hj,
      prefetchWasmPreviews: () => bw,
      setGamePackConfirm: () => vg,
      startWasmPlay: () => xj,
      startWasmPreviews: () => tw
    });
    var AP = RP(898),
      fP = RP(1481),
      sP = RP(756),
      SP = RP(43148),
      GP = RP(2404),
      lP = RP(23),
      wP = RP(6410),
      IP = RP(1630),
      gP = RP(2133),
      jP = RP(1637),
      vP = RP(37289),
      yP = RP(1554),
      zP = RP(11356),
      pP = RP(886),
      xP = RP(5120),
      LP = RP(2268),
      HP = RP(5140);
    let ZP = null,
      nP = null,
      DP = null,
      TP = !1,
      hP = "previews",
      aP = null,
      YP = !1,
      iP = 0;

    function WP(PP) {
      hP = PP
    }

    function mP(PP) {
      var JP;
      const RP = PP instanceof Error ? PP.name : null;
      return null !== (JP = pP.c.find((PP => PP === RP))) && void 0 !== JP ? JP : "other"
    }

    function OP() {
      ZP ??= performance.now()
    }

    function rP(PP) {
      nP ??= performance.now(), aP = PP, iP > 0 && XP()
    }

    function XP() {
      null !== nP && null !== aP && (0, yP.D)("wasm_loaded", nP, `${aP}:${(0,xP.q)()}`)
    }
    const oP = {
      ready: () => {
        LP.c.markAdmissionAwaited()
      },
      adEnded: () => {
        LP.c.markJoinAdEnded()
      },
      admitted: () => {
        LP.c.markAdmitted()
      }
    };
    var NP = RP(43299),
      cP = RP(43255),
      FP = RP(40175),
      kP = RP(1843),
      qP = RP(43120),
      eP = RP(11304),
      dP = RP(8550),
      KP = RP(44041),
      BP = RP(6833),
      QP = RP(39781),
      CP = RP(45185),
      MP = RP(45128);
    const UP = {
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

    function tP(PP) {
      const JP = {
        ...CP.c[PP]
      };
      for (const RP of Object.keys(UP[PP])) delete JP[RP];
      return JP
    }

    function bP() {
      var PP, JP;
      return null === (PP = null === (JP = (0, QP.h)()) || void 0 === JP ? void 0 : JP.localPlayerAlive()) || void 0 === PP || PP
    }

    function VP() {
      var PP, JP;
      return null !== (PP = null === (JP = (0, QP.h)()) || void 0 === JP ? void 0 : JP.localDeaths()) && void 0 !== PP ? PP : null
    }
    const EP = {
        current: bP,
        watch: PP => {
          let JP = bP(),
            RP = VP();
          return (0, BP.u)((() => {
            const AP = bP(),
              fP = VP(),
              sP = null !== fP && null !== RP && fP !== RP;
            RP = fP, sP ? (JP || PP(!0), PP(!1), AP && PP(!0), JP = AP) : AP !== JP && (JP = AP, PP(AP))
          }))
        }
      },
      uP = {
        states: {
          ...tP("states"),
          localPlayerAlive: EP
        },
        events: {
          ...tP("events"),
          localPlayerAliveSet: {
            watch: EP.watch
          }
        },
        commands: {
          ...tP("commands"),
          respawn: () => {
            var PP;
            null === (PP = (0, QP.h)()) || void 0 === PP || PP.respawn()
          },
          playEmote: PP => {
            var JP;
            null === (JP = (0, QP.h)()) || void 0 === JP || JP.send(MP.e.PlayEmote, (0, MP.L)({
              JG: PP
            }))
          },
          applyTemporaryThirdPerson: PP => {
            var JP;
            let {
              durationMs: RP
            } = PP;
            null === (JP = (0, QP.h)()) || void 0 === JP || JP.thirdPersonFor(RP)
          },
          bindCustomButtonKeys: PP => {
            var JP;
            null === (JP = (0, QP.h)()) || void 0 === JP || JP.bindCustomButtonKeys(PP)
          },
          pressCustomButton: PP => {
            var JP;
            let {
              id: RP,
              down: AP
            } = PP;
            null === (JP = (0, QP.h)()) || void 0 === JP || JP.pressCustomButton(RP, AP)
          },
          setLookSensitivity: () => {},
          wakeUp: PP => {
            const JP = (0, MP.V)({
                pI: PP
              }),
              RP = () => {
                const PP = (0, QP.h)();
                return !(null !== PP && void 0 !== PP && PP.isSessionLive) || PP.send(MP.e.StopSleeping, JP)
              };
            if (!RP()) {
              const PP = (0, BP.u)((() => {
                RP() && PP()
              }))
            }
          },
          setCameraZoom: PP => {
            var JP;
            null === (JP = (0, QP.h)()) || void 0 === JP || JP.setCameraZoom(PP)
          }
        },
        queries: tP("queries"),
        lookups: {
          ...tP("lookups"),
          cameraZoom: () => {
            var PP, JP;
            return null !== (PP = null === (JP = (0, QP.h)()) || void 0 === JP ? void 0 : JP.cameraZoom()) && void 0 !== PP ? PP : 0
          }
        }
      };
    var PJ = RP(39802),
      JJ = RP(39790),
      RJ = RP(39796),
      AJ = RP(45237),
      fJ = RP(1494),
      sJ = RP(127),
      SJ = RP(6157),
      GJ = RP(3070),
      lJ = RP(1400);
    const wJ = {
      rS: () => (0, fJ.f)(),
      inbuiltOverwritten: () => SJ.g,
      reflectApplyHit: () => lJ.b,
      definerHit: () => sJ.currentUrl.c,
      emitReplaced: () => (0, lP.e)(),
      confirmMesh: () => (0, GJ.b)(),
      confirmMeshHitStack: () => (0, GJ.e)()
    };
    var IJ = RP(39807),
      gJ = RP(45242);
    var jJ = RP(16),
      vJ = RP(2412),
      yJ = RP(2378),
      zJ = RP(2466),
      pJ = RP(1442),
      xJ = RP(1486),
      LJ = RP(39624);

    function HJ() {
      return xJ.g.get().getCurrentLanguageCode()
    }

    function ZJ(PP) {
      const JP = () => {
        PP({
          translate: (PP, JP) => (0, pJ.u)(HJ(), PP, JP),
          keyBindingText: PP => {
            const JP = (0, yJ.r)(PP, jJ.e.get("isTouchScreen"));
            return null !== JP ? (0, pJ.x)(HJ(), JP.translationKey, JP.params) : (0, yJ.m)((0, yJ.p)(PP))
          },
          socialBadge: zJ.h,
          hiddenNames: vJ.b.shown,
          loadsFontRest: (0, LJ.d)(HJ())
        })
      };
      let RP = !1;
      const AP = () => {
        const PP = HJ();
        (0, pJ.m)(PP).then((() => {
          RP || PP !== HJ() || JP()
        }))
      };
      let fP = (0, zJ.k)();
      JP(), AP();
      const sP = [(0, xJ.h)((() => {
        JP(), AP()
      })), (0, lP.o)("customBindingsChanged", JP), (0, lP.o)("appManagerUpdated|isTouchScreen", JP), (0, zJ.c)((() => {
        const PP = (0, zJ.k)();
        PP !== fP && (fP = PP, JP())
      })), vJ.b.subscribe(JP)];
      return () => {
        RP = !0;
        for (const PP of sP) PP()
      }
    }
    var nJ = RP(1446),
      DJ = RP(6077),
      TJ = RP(39837);
    const hJ = {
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
      wasmScreens: nJ.wasmScreens
    };
    let aJ = null;

    function YJ(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === aJ ? function(PP) {
        var JP, RP;
        let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [fP, sP] = PP.split(":"), SP = null !== (JP = null === (RP = hJ[fP]) || void 0 === RP ? void 0 : RP[sP]) && void 0 !== JP ? JP : PP;
        return SP.replace(/\{\{(\w+)\}\}/g, ((PP, JP) => {
          var RP;
          return null !== (RP = AP[JP]) && void 0 !== RP ? RP : PP
        }))
      }(PP, JP) : aJ(PP, JP)
    }

    function iJ(PP, JP) {
      (0, DJ.d)();
      const RP = document.createElement("div");
      RP.setAttribute("role", "alertdialog"), RP.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const AP = document.createElement("div");
      AP.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const fP = document.createElement("h2");
      fP.textContent = YJ(PP.title);
      const sP = document.createElement("p");
      if (sP.textContent = YJ(PP.help, PP.helpValues), sP.style.whiteSpace = "pre-line", AP.append(fP, sP), PP.discordLink) {
        const PP = document.createElement("a");
        PP.href = TJ.e, PP.target = "_blank", PP.rel = "noreferrer", PP.style.color = "#8ab4ff", PP.textContent = YJ("wasmScreens:reportOnDiscord"), AP.append(PP)
      }
      const SP = document.createElement("div");
      return SP.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", AP.append(SP), RP.append(AP), document.body.append(RP), new Promise((AP => {
        const fP = PP => {
            null === JP || void 0 === JP || JP.removeEventListener("abort", sP), RP.remove(), AP(PP)
          },
          sP = () => {
            fP(!1)
          };
        null === JP || void 0 === JP || JP.addEventListener("abort", sP, {
          once: !0
        });
        const GP = (PP, JP) => {
          const RP = document.createElement("button");
          RP.textContent = YJ(PP), RP.style.cssText = "padding:0.5rem 1.25rem;font:inherit", RP.addEventListener("click", (() => {
            fP(JP)
          })), SP.append(RP)
        };
        null !== PP.cancel && GP(PP.cancel, !1), GP(PP.confirm, !0)
      }))
    }
    var WJ = RP(11301),
      mJ = RP(770),
      OJ = RP(779),
      rJ = RP(2442),
      XJ = RP(445),
      oJ = RP(3038),
      NJ = RP(39445),
      cJ = RP(3042),
      FJ = RP(42766),
      kJ = RP(6693),
      qJ = RP(45207),
      eJ = RP(1102),
      dJ = RP(1054),
      KJ = RP(1086),
      BJ = RP(5157),
      QJ = RP(2437),
      CJ = RP(3079),
      MJ = RP(40183),
      UJ = RP(948);
    var tJ = RP(5436);
    let bJ = null;
    var VJ = RP(1453),
      EJ = RP(1471),
      uJ = RP(2279),
      PR = RP(5986),
      JR = RP(6058),
      RR = RP(5621),
      AR = RP(64),
      fR = RP(1031),
      sR = RP(1094),
      SR = RP(1029),
      GR = RP(36983),
      lR = RP(1020),
      wR = RP(45248),
      IR = RP(6837),
      gR = RP(6006);
    var jR = RP(6022),
      vR = RP(36);

    function yR(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var RP;
        const AP = JP(),
          fP = PP ? AP.getContext("webgl") : AP.getContext("webgl2");
        return null !== fP && (null === (RP = fP.getExtension("WEBGL_lose_context")) || void 0 === RP || RP.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var zR = RP(39448),
      pR = RP(1556),
      xR = RP(40155);
    const LR = "[bloxd-wasm-client]",
      HR = [6e4, 12e4];
    let ZR, nR = null;

    function DR(PP, JP) {
      clearTimeout(ZR), nR = PP;
      const RP = (PP, AP, fP) => {
        ZR = setTimeout((() => {
          const {
            due: fP,
            filledBefore: sP
          } = (0, zR.c)(), SP = function(PP, JP, RP) {
            if (!(0, xR.d)()) return "gate";
            const AP = PP.joined();
            return null === AP ? "no-game" : AP !== nR ? "other-game" : PP.halted() ? "halted" : JP > 0 ? null : RP > 0 ? "filled-before" : "none-listed"
          }(JP, fP, sP);
          if ((0, pR.logClientMeasurement)("wasm_cache_fill", {
              due: fP,
              filledBefore: sP,
              atS: AP / 1e3
            }, {
              result: null !== SP && void 0 !== SP ? SP : "filling"
            }), null === SP) {
            console.info(`${LR} wasm cache fill: downloading ${fP} module(s) for the HTTP cache, ${AP/1e3} s after playable`);
            const PP = performance.now();
            return void(0, zR.g)().then((JP => {
              let {
                downloaded: RP,
                failed: AP
              } = JP;
              const fP = (0, zR.c)().due,
                sP = Math.round(performance.now() - PP),
                SP = AP > 0 ? "failed" : fP > 0 ? "left" : "filled";
              (0, pR.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: RP,
                failed: AP,
                left: fP,
                ms: sP
              }, {
                result: SP
              }), console.info(`${LR} wasm cache fill ${SP}: ${RP} downloaded, ${AP} failed, ${fP} still due, ${sP} ms`)
            }))
          }
          const GP = "gate" === SP ? void 0 : HR[PP + 1],
            lP = `${LR} wasm cache fill skipped: ${SP}, ${AP/1e3} s after playable, ${`${fP} module(s) due, ${sP} filled before`}${void 0===GP?"":"; checking again later"}`;
          "none-listed" === SP || "filled-before" === SP ? console.info(lP) : "gate" !== SP && console.warn(lP), void 0 !== GP && RP(PP + 1, GP, GP - AP)
        }), fP)
      };
      RP(0, HR[0], HR[0])
    }
    var TR = RP(1205);
    var hR = RP(41605),
      aR = RP(45251);
    class YR {
      constructor(PP, JP, RP) {
        this.showView = PP, this.holdForAd = JP, this.render = RP
      }
      pointerUnlockRequestsChanged() {
        (0, wR.y)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, wR.n)())
        }]
      }
      setGameViewShown(PP) {
        this.showView(PP)
      }
      setGameView(PP) {
        (0, aR.l)(PP)
      }
      videoAdHold(PP, JP) {
        this.holdForAd(PP, JP)
      }
      gameRender() {
        return this.render()
      }
    }
    class iR {
      leave(PP) {
        ! function(PP) {
          if (null !== (0, jP.c)().websocketUrl) try {
            (0, BP.L)().leaveGame(PP)
          } finally {
            (0, jP.r)({
              websocketUrl: null
            })
          }
        }(PP)
      }
      isReplay() {
        return !1
      }
    }
    class WR {
      constructor(PP) {
        this.workMs = PP
      }
      watchFrameStarts(PP) {
        return (0, BP.n)(PP)
      }
      watchFrames(PP) {
        return (0, BP.k)(PP)
      }
      watchTicks(PP) {
        return (0, BP.u)(PP)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var mR = RP(39846),
      OR = RP(1646),
      rR = RP(45260);

    function XR(PP) {
      return PP >= 0 ? Math.min(1, PP) : 0
    }

    function oR(PP, JP) {
      const {
        fade: RP
      } = PP;
      return null === RP || JP - RP.at >= RP.ms ? PP.volume : RP.from + (PP.volume - RP.from) * Math.max(0, (JP - RP.at) / RP.ms)
    }

    function NR(PP) {
      const JP = Object.entries(PP),
        RP = new Uint32Array(JP.length);
      let AP = 0;
      for (const [SP, [, GP]] of JP.entries()) RP[SP] = GP.length, AP += GP.length;
      const fP = new Float64Array(3 * AP);
      let sP = 0;
      for (const [, SP] of JP)
        for (const PP of SP) fP.set(PP, sP), sP += 3;
      return {
        blocks: JP.map((PP => {
          let [JP] = PP;
          return JP
        })).join("\0"),
        counts: RP,
        values: fP
      }
    }
    class cR {
      constructor(PP, JP) {
        this.core = PP, this.warn = JP, this.latest = 0
      }
      async feed() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FR;
        const JP = ++this.latest;
        let RP;
        try {
          RP = await PP()
        } catch (AP) {
          return void(this.core.isStopped || JP !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", AP))
        }
        JP === this.latest && (this.core.setBlockColours(RP) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function FR() {
      return NR((await RP.e(263).then((() => RP(37343)))).averageColors)
    }
    var kR = RP(6846),
      qR = RP(6854),
      eR = RP(39748),
      dR = RP(5398),
      KR = RP(39405),
      BR = RP(39724),
      QR = RP(762),
      CR = RP(40925),
      MR = RP(759),
      UR = RP(457),
      tR = RP(39675);
    const bR = [3e4, 12e4, 3e5];
    class VR extends Error {}
    const ER = {
      mobTypes: QR.m,
      vehicleTypes: CR.e,
      mobAiStates: QR.i,
      playerPoses: MR.i
    };
    var uR = RP(39660),
      PA = RP(39689),
      JA = RP(39746),
      RA = RP(5113),
      AA = RP(45267),
      fA = RP(45271),
      sA = RP(3107),
      SA = RP(43109),
      GA = RP(6872),
      lA = RP(3827);
    const wA = lA.q.KeysDisabled | lA.q.LookFrozen | lA.q.ClicksSuppressed,
      IA = sA.i;
    var gA = (0, fA.b)("resumingConn");
    class jA {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = PP, this.now = JP, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, gA, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new SA.c({
          reconnect: PP => this.reconnect(PP),
          isLive: () => PP.isLive(),
          onReconnected: JP => {
            this.landed = JP, PP.onReconnected(JP), this.landIfResumed()
          },
          onGaveUp: (JP, RP) => {
            this.abortAttempt(), PP.onGaveUp(JP, RP)
          },
          freeze: JP => {
            PP.mq(JP), (0, GA.f)(wA, JP ? wA : 0, "reconnectFreeze")
          },
          releaseSeat: PP => {
            this.releaseSeat(PP)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, AA.c)(this, gA)[gA]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(PP) {
        let {
          conn: JP,
          graceMs: RP,
          sessionBased: AP,
          replayOffer: fP
        } = PP;
        this.session.onInitialInfo(RP, AP), this.isResuming() && (this.initialInfoConn = JP, this.initialInfoOffer = fP, this.landIfResumed())
      }
      onResumeComplete(PP) {
        0 !== PP && (PP === (0, AA.c)(this, gA)[gA] ? ((0, AA.c)(this, gA)[gA] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = PP))
      }
      onDropped(PP) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, AA.c)(this, gA)[gA] = 0, this.session.onConnectionLost(PP)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, AA.c)(this, gA)[gA] = 0, this.session.end()
      }
      reconnect(PP) {
        const JP = this.attempt;
        if (null !== JP && this.awaitingJoinRoom(JP)) return JP.result;
        this.abortAttempt();
        const RP = new AbortController,
          AP = this.drops,
          fP = {
            attachedAt: null
          },
          sP = this.shell.reconnect(PP, RP.signal, (() => {
            fP.attachedAt = this.now()
          })).then((PP => {
            if (this.clearAttempt(SP), this.drops !== AP) throw new Error("the resumed room dropped before its attempt settled");
            return PP
          }), (PP => {
            throw this.clearAttempt(SP), PP
          })),
          SP = {
            abort: RP,
            socket: fP,
            result: sP
          };
        return this.attempt = SP, sP
      }
      clearAttempt(PP) {
        this.attempt === PP && (this.attempt = null)
      }
      abortAttempt() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const JP = this.attempt;
        this.attempt = null, null === JP || void 0 === JP || JP.abort.abort(PP)
      }
      awaitingJoinRoom(PP) {
        const JP = PP.socket.attachedAt;
        return null !== JP && this.now() - JP < IA
      }
      releaseSeat(PP) {
        const JP = this.attempt,
          RP = null !== JP && this.awaitingJoinRoom(JP);
        this.abortAttempt(new JJ.q), RP || this.shell.releaseSeat(PP)
      }
      landIfResumed() {
        const PP = this.landed;
        if (null !== PP && PP.conn === this.initialInfoConn) {
          const JP = this.initialInfoOffer && this.completedEarlyConn !== PP.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !JP) return void this.session.onResumed();
          (0, AA.c)(this, gA)[gA] = PP.conn, this.session.onResuming()
        }
      }
    }
    var vA = RP(43114),
      yA = RP(45275),
      zA = RP(39699),
      pA = RP(39691),
      xA = RP(2780),
      LA = RP(2356),
      HA = RP(5846),
      ZA = RP(39731),
      nA = RP(7125);

    function DA(PP) {
      let {
        pack: JP,
        gameSource: RP
      } = PP;
      if (null !== RP && "" !== RP) return `game:${RP}`;
      if (null === JP) return "default";
      const {
        id: AP,
        version: fP
      } = JP.metaData;
      if (AP !== xA.o.CUSTOM) return `${AP}@${fP}`;
      const sP = [];
      for (const SP of [JP.textureOverrides, JP.modelOverrides, JP.animations])
        for (const [PP, JP] of Object.entries(null !== SP && void 0 !== SP ? SP : {})) sP.push(`${PP}:${JP.length}`);
      return `${AP}:${(0,LA.w)(sP.join())}`
    }
    var TA = RP(6054),
      hA = RP(5418),
      aA = RP(45279),
      YA = RP(1059),
      iA = RP(5422),
      WA = RP(115),
      mA = RP(5204),
      OA = RP(5176),
      rA = RP(5195),
      XA = RP(5184),
      oA = RP(6134),
      NA = RP(5860),
      cA = RP(39779),
      FA = RP(39777);
    const kA = qR.X.ChunkRequested | qR.X.ChunkStored | qR.X.MeshLanded | qR.X.PlayerChunk;
    var qA = RP(5613),
      eA = RP(3833),
      dA = RP(1993),
      KA = RP(2064),
      BA = RP(1548),
      QA = RP(4359),
      CA = RP(805),
      MA = RP(862),
      UA = RP(6079),
      tA = RP(43143),
      bA = RP(3838),
      VA = RP(6864),
      EA = RP(4492),
      uA = RP(45283);
    const Pf = 1e3 / 72;
    class Jf {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(PP, JP, RP) {
        if (null !== this.fell) return null;
        if (!RP) return this.leftPlay(), null;
        const AP = this.lastMs;
        if (this.lastMs = PP, null === AP) return null;
        const fP = PP - AP;
        if (!(fP > 0) || fP > 5e3) return this.leftPlay(), this.lastMs = PP, null;
        this.started = !0, this.playMs += fP, this.sinceEnteredMs += fP, this.windowMs += fP, this.intervals.push(fP);
        const sP = fP > 25,
          SP = "drawn" !== JP;
        return this.late += sP ? 1 : 0, this.undrawn += SP ? 1 : 0, this.hitches += sP || SP ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const PP = this.intervals.length,
          JP = Rf(this.intervals),
          RP = this.late / PP,
          AP = this.undrawn / PP,
          fP = JP <= 20 && this.hitches / PP >= .2,
          sP = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), sP ? (this.badInRow = fP ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: JP,
          lateShare: RP,
          undrawnShare: AP
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function Rf(PP) {
      var JP;
      const RP = [...PP].sort(((PP, JP) => PP - JP));
      return null !== (JP = RP[RP.length >> 1]) && void 0 !== JP ? JP : Number.NaN
    }
    const Af = 1e3,
      ff = {
        look: 1 / 0,
        press: 1 / 0
      };
    let sf = null,
      Sf = !1;

    function Gf(PP, JP) {
      if (!Sf) return;
      null !== sf && sf[JP ? "lookStamps" : "pressStamps"]++;
      const RP = JP ? "look" : "press";
      PP < ff[RP] && (ff[RP] = PP)
    }

    function lf(PP, JP, RP, AP) {
      if ("mid_frames" !== JP) return PP;
      const {
        parts: fP,
        overridden: sP
      } = (0, XA.k)();
      if (!fP.has("transfer")) return console.info(`[mid frames] parts ${[...fP].join(",")||"none"}: no transfer`), PP;
      sP && console.info(`[mid frames] parts ${[...fP].join(",")}`);
      const SP = RP ? AP ? function() {
        var PP;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const JP = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === JP || void 0 === JP || null === (PP = JP.getExtension("WEBGL_lose_context")) || void 0 === PP || PP.loseContext(), null !== JP
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== SP ? (console.info(`[mid frames] none this session: ${SP}`), PP) : PP.transferControlToOffscreen()
    }
    class wf {
      constructor() {
        this.element = null
      }
      set(PP) {
        if (PP === (null !== this.element)) return;
        var JP;
        if (!PP) return null === (JP = this.element) || void 0 === JP || JP.remove(), void(this.element = null);
        const RP = document.createElement("div");
        RP.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(RP), RP.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = RP
      }
    }
    class If {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = PP, this.sumMs = 0, this.count = 0
      }
      add(PP) {
        this.sumMs += PP, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * PP) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class gf {
      constructor(PP, JP, RP) {
        var AP, fP;
        this.arm = PP, this.offscreen = JP, this.host = RP, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new wf, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, EA.h)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new If(null === (AP = this.lagSamples) || void 0 === AP ? void 0 : AP.raf), this.lagMid = new If(null === (fP = this.lagSamples) || void 0 === fP ? void 0 : fP.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new Jf, this.drewMid = !1;
        const {
          parts: sP,
          overridden: SP
        } = (0, XA.k)();
        this.parts = sP, this.partsOverridden = SP, this.since = performance.now(), Sf = !0, ff.look = 1 / 0, ff.press = 1 / 0, null !== this.lagSamples && (sf = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(PP, JP, RP, AP) {
          window.__bloxdMidFrameLag = () => ({
            arm: PP,
            offscreen: JP,
            raf: jf(RP.raf),
            mid: jf(RP.mid),
            counts: {
              ...AP
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, sf))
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
      holds(PP, JP) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && PP && !(0, uA.h)(Af, JP)
      }
      animationFrame(PP) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(PP - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = PP
      }
      afterAnimationFrame(PP, JP, RP) {
        const AP = performance.now();
        "drawn" === JP && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, AP, !0));
        const fP = this.host.inGame(),
          sP = this.fallBackWatch.frame(PP, JP, fP && !document.hidden);
        if (null !== sP && this.fallBack(sP), this.hold.set(this.holds(fP, AP)), AP - this.since >= 6e4 && this.xg(AP), !this.drawsMids) return;
        const SP = this.intervalMs(),
          GP = this.skipWhy(fP, SP, JP, AP - RP, AP);
        null === GP ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, PP + SP / 2 - AP))) : this.skip(GP)
      }
      fallBack(PP) {
        this.clearTimer(),
          function(PP, JP, RP) {
            (0, pR.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(PP.playMs / 1e3),
              median_ms: Math.round(10 * PP.medianMs) / 10,
              late_pct: Math.round(100 * PP.lateShare),
              undrawn_pct: Math.round(100 * PP.undrawnShare)
            }, {
              ...RP,
              drew: JP ? "yes" : "no"
            }), (0, yP.A)({
              value: JP ? "midfb_drew" : "midfb_shadow",
              playMs: PP.playMs
            })
          }(PP, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), Sf = !1, this.xg(performance.now())
      }
      skipWhy(PP, JP, RP, AP, fP) {
        return PP ? document.hidden ? "hidden" : (0, uA.h)(Af, fP) ? "projected" : JP >= Pf && JP <= 20 ? "paced" === RP ? "gpu_paced" : Math.max(AP, this.midCostMs) > JP / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, uA.h)(Af, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const PP = performance.now(),
          JP = this.host.runMid(PP);
        switch (this.midCostMs = performance.now() - PP, JP) {
          case kR.Jb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case kR.Jb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case kR.Jb.NotDrawn:
            this.skip("not_drawn");
            break;
          case kR.Jb.Refused:
            this.skip("refused"), this.countRefusal(PP)
        }
      }
      intervalMs() {
        return Rf(this.intervals)
      }
      skip(PP) {
        var JP;
        this.skips.set(PP, (null !== (JP = this.skips.get(PP)) && void 0 !== JP ? JP : 0) + 1), null !== this.lagSamples && this.count(`skip_${PP}`)
      }
      countRefusal(PP) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const JP = this.host.midRefusal(PP);
        0 === JP && this.count("refused_unexplained");
        for (let RP = 0; RP < 32; RP++) JP & 1 << RP && this.count(`refused_bit_${RP}`)
      }
      count(PP) {
        var JP;
        null !== this.lagSamples && null !== sf && (sf[PP] = (null !== (JP = sf[PP]) && void 0 !== JP ? JP : 0) + 1)
      }
      drew(PP, JP, RP) {
        const AP = RP ? Math.min(ff.look, ff.press) : ff.look;
        AP !== 1 / 0 && PP.add(JP - AP), ff.look = 1 / 0, RP && (ff.press = 1 / 0)
      }
      xg(PP) {
        var JP, RP;
        const AP = (PP - this.since) / 1e3;
        if (0 === this.rafDrawn || AP <= 0) return void(this.since = PP);
        const fP = this.intervalMs(),
          sP = {
            seconds: Math.round(AP),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / AP * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(fP) ? Math.round(10 * fP) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [SP, GP] of this.skips) sP[`skip_${SP}`] = GP;
        (0, pR.logClientMeasurement)("mid_frames", sP, this.tags), this.since = PP, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new If(null === (JP = this.lagSamples) || void 0 === JP ? void 0 : JP.raf), this.lagMid = new If(null === (RP = this.lagSamples) || void 0 === RP ? void 0 : RP.mid)
      }
    }

    function jf(PP) {
      const JP = [...PP].sort(((PP, JP) => PP - JP)),
        RP = PP => {
          var RP;
          return 0 === JP.length ? null : null !== (RP = JP[Math.min(JP.length - 1, Math.ceil(PP * JP.length) - 1)]) && void 0 !== RP ? RP : null
        };
      return {
        n: JP.length,
        p50: RP(.5),
        p90: RP(.9),
        p99: RP(.99)
      }
    }
    const vf = new Set([kR.qb.KeyDown, kR.qb.MouseMove, kR.qb.MouseDown, kR.qb.Wheel, kR.qb.TouchStart, kR.qb.TouchMove]);

    function yf(PP) {
      return (PP.shiftKey ? kR.Kb.Shift : 0) | (PP.ctrlKey ? kR.Kb.Ctrl : 0) | (PP.altKey ? kR.Kb.Alt : 0) | (PP.metaKey ? kR.Kb.Meta : 0) | ("repeat" in PP && PP.repeat ? kR.Kb.Repeat : 0) | (PP.isTrusted ? 0 : kR.Kb.Untrusted | function(PP) {
        try {
          const {
            editable: JP,
            outsideView: RP
          } = (0, tA.f)(PP.target);
          return (JP ? kR.Kb.UntrustedEditable : 0) | (RP ? kR.Kb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(PP))
    }

    function zf(PP) {
      return "touchOnly" !== (0, CA.b)() && "function" === typeof PP.requestPointerLock && !(0, QA.h)(navigator.userAgent)
    }

    function pf(PP) {
      return 0 === PP.button ? PP.altKey ? VA.i["Alt+Left Click"] : VA.i.Mouse1 : 1 === PP.button ? VA.i.Mouse2 : VA.i.Mouse3
    }

    function xf(PP) {
      return 1 === PP ? 4 : 2 === PP ? 2 : 1 << PP
    }
    const Lf = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Hf = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Zf = 32768,
      nf = 1;

    function Df(PP) {
      return Math.min(Math.max(Math.round(PP), 0), 65535)
    }

    function Tf(PP, JP, RP) {
      const AP = [],
        fP = (PP, JP, RP, fP) => {
          const sP = PP => {
            (0, KA.u)(PP) || RP(PP)
          };
          PP.addEventListener(JP, sP, fP), AP.push((() => {
            PP.removeEventListener(JP, sP, fP)
          }))
        },
        sP = {
          capture: !0,
          passive: !0
        },
        SP = (PP, RP, AP, fP, sP) => (!(0, bA.e)() || !vf.has(PP)) && (JP(PP, RP, AP, fP, sP), !0),
        GP = () => document.pointerLockElement === PP,
        lP = (0, MA.e)(),
        wP = PP => {
          PP.ctrlKey && RP.ctrlCombosAreGames() && !(0, GA.c)(PP.target) && PP.preventDefault()
        },
        IP = (PP, AP, fP) => {
          RP.inspect(PP, AP, !1), JP(kR.qb.KeyUp, AP, 0, 0, (0, eA.q)(fP, PP.timeStamp)), RP.keyReleased(AP)
        },
        gP = new Map,
        jP = (PP, JP, RP) => PP[RP] || ("AltRight" === JP || "ControlLeft" === JP) && PP.getModifierState("AltGraph"),
        vP = new Map,
        yP = () => {
          gP.clear(), vP.clear()
        },
        zP = PP => {
          if (PP.isTrusted && document.hasFocus())
            for (const [JP, RP] of vP) vP.delete(JP), jP(PP, JP, RP) || (gP.delete(JP), IP(PP, VA.i[JP], yf(PP)))
        };
      PP.tabIndex = -1;
      let pP = 0,
        xP = 0;
      const LP = () => {
          const JP = PP.getBoundingClientRect();
          pP = JP.left, xP = JP.top
        },
        HP = !RP.canLock(),
        ZP = HP && (0, QA.h)(navigator.userAgent);
      let nP = "mouse";
      const DP = () => !GP() && ("mouse" === nP || !RP.touchUiShown()),
        TP = (PP, JP, RP) => {
          const AP = (Df(PP.clientX - pP) | Df(PP.clientY - xP) << 16) >>> 0;
          SP(kR.qb.MouseMove, kR.Ob.Point, JP, RP, AP)
        };
      let hP = !1,
        aP = 0;
      const YP = () => {
        hP && (hP = !1, RP.viewShown() && (0, wR.M)())
      };
      AP.push((() => {
        clearTimeout(aP)
      })), fP(window, "keydown", (PP => {
        "Escape" === PP.key ? (0, wR.E)(!0) : PP.repeat || (0, GA.c)(PP.target) || (hP = !0, clearTimeout(aP), aP = window.setTimeout(YP, 0))
      }), sP), fP(window, "keydown", (PP => {
        YP(), wP(PP), zP(PP);
        const JP = VA.i[PP.code];
        if ("number" !== typeof JP || !RP.viewShown()) return;
        const AP = (0, GA.c)(PP.target);
        AP || !RP.prevents(JP) && !Lf.has(PP.code) || PP.preventDefault(), PP.repeat || RP.inspect(PP, JP, !0), SP(kR.qb.KeyDown, JP, 0, 0, (0, eA.q)(yf(PP), PP.timeStamp)) && gP.set(PP.code, JP), AP || RP.keyPressed(JP)
      }), {
        capture: !1,
        passive: !1
      }), fP(window, "keyup", (PP => {
        "Escape" === PP.key && (0, wR.E)(!1), wP(PP), gP.delete(PP.code), vP.delete(PP.code), zP(PP);
        const JP = VA.i[PP.code];
        "number" === typeof JP && IP(PP, JP, yf(PP))
      }), {
        capture: !0,
        passive: !1
      }), fP(window, "mousemove", (PP => {
        "mouse" === nP && DP() ? TP(PP, PP.movementX, PP.movementY) : GP() ? (Gf(PP.timeStamp, !0), SP(kR.qb.MouseMove, kR.Ob.Stamped, PP.movementX, PP.movementY, (0, eA.q)(0, PP.timeStamp))) : SP(kR.qb.MouseMove, 0, PP.movementX, PP.movementY, 0)
      }), sP);
      let iP = 0,
        WP = 0;
      const mP = [];
      let OP = 0,
        rP = !1;
      const XP = (PP, AP) => {
          var fP;
          const sP = AP <= 2 ? null !== (fP = mP[AP]) && void 0 !== fP ? fP : pf(PP) : void 0;
          void 0 !== sP && RP.inspect(PP, sP, !1), JP(kR.qb.MouseUp, AP, PP.clientX, PP.clientY, (0, eA.q)(yf(PP), PP.timeStamp)), void 0 !== sP && RP.keyReleased(sP)
        },
        oP = (PP, JP, RP) => {
          const AP = PP.isTrusted && "number" === typeof PP.buttons;
          if (RP && (OP = AP && 0 !== (PP.buttons & xf(JP)) ? OP | 1 << JP : OP & ~(1 << JP)), !AP) return; - 1 === JP && 0 !== PP.buttons && (rP = !0);
          const fP = (WP | iP) & OP;
          if (0 !== fP && (-1 !== JP || rP))
            for (let sP = 0; fP >> sP !== 0; sP++) {
              const RP = 1 << sP;
              sP !== JP && 0 !== (fP & RP) && 0 === (PP.buttons & xf(sP)) && (OP &= ~RP, iP &= ~RP, 0 !== (WP & RP) && (WP &= ~RP, XP(PP, sP)))
            }
        };
      let NP = !1,
        cP = !1;
      fP(PP, "mousedown", (PP => {
        if ((0, bA.e)()) return;
        zP(PP), oP(PP, PP.button, !0);
        const AP = 1 << PP.button;
        if (!GP() && (0, wR.J)() && (0, wR.d)() && (cP = !0, !NP)) return void(iP |= AP);
        iP &= ~AP;
        const fP = PP.button <= 2 ? pf(PP) : void 0;
        void 0 !== fP && (mP[PP.button] = fP, RP.inspect(PP, fP, !0)), DP() && TP(PP, 0, 0), JP(kR.qb.MouseDown, PP.button, PP.clientX, PP.clientY, (0, eA.q)(yf(PP), PP.timeStamp)), WP |= AP, void 0 !== fP && RP.keyPressed(fP)
      }), sP), fP(window, "mouseup", (PP => {
        zP(PP), oP(PP, PP.button, !1);
        const JP = 1 << PP.button,
          RP = 0 !== (iP & ~WP & JP);
        iP &= ~JP, WP &= ~JP, RP || XP(PP, PP.button)
      }), sP), fP(PP, "contextmenu", (PP => {
        PP.preventDefault()
      }), {
        passive: !1
      });
      const FP = PP => {
        (GP() || (0, wR.k)() && (0, BA.r)()) && (PP.ctrlKey || lP && !document.fullscreenElement) && PP.preventDefault()
      };
      fP(PP, "wheel", (PP => {
        FP(PP), zP(PP), oP(PP, -1, !1), SP(kR.qb.Wheel, PP.deltaMode, PP.deltaX, PP.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const kP = {
          capture: !0,
          passive: !1
        },
        qP = PP => {
          PP ? window.addEventListener("wheel", FP, kP) : window.removeEventListener("wheel", FP, kP)
        };
      qP((0, wR.k)()), AP.push((0, wR.s)(qP)), AP.push((() => {
        qP(!1)
      }));
      const eP = new Map,
        dP = new Set,
        KP = PP => {
          const JP = "stylus" === PP.touchType;
          for (const RP of eP.values())
            if (!RP.touched && (JP || Math.abs(PP.clientX - RP.x) <= nf && Math.abs(PP.clientY - RP.y) <= nf)) return RP.touched = !0, !0;
          return !1
        },
        BP = PP => 32767 & PP,
        QP = new Set,
        CP = PP => RP => {
          Gf(RP.timeStamp, PP === kR.qb.TouchMove);
          const AP = (0, eA.q)(yf(RP), RP.timeStamp);
          PP !== kR.qb.TouchStart && PP !== kR.qb.TouchMove || ((PP, RP) => {
            const AP = PP.touches;
            if (AP)
              for (const fP of QP) {
                let PP = !1;
                for (let JP = 0; JP < AP.length && !PP; JP++) PP = BP(AP[JP].identifier) === fP;
                PP || (QP.delete(fP), JP(kR.qb.TouchCancel, fP, 0, 0, RP))
              }
          })(RP, AP);
          const fP = RP.changedTouches;
          for (let JP = 0; JP < fP.length; JP++) {
            const RP = fP[JP];
            if (PP === kR.qb.TouchStart && KP(RP) && dP.add(RP.identifier), dP.has(RP.identifier)) {
              PP !== kR.qb.TouchEnd && PP !== kR.qb.TouchCancel || dP.delete(RP.identifier);
              continue
            }
            const sP = BP(RP.identifier),
              GP = SP(PP, sP, RP.clientX - pP, RP.clientY - xP, AP);
            PP === kR.qb.TouchStart ? GP && QP.add(sP) : PP !== kR.qb.TouchMove && QP.delete(sP)
          }
        },
        MP = CP(kR.qb.TouchStart);
      fP(PP, "touchstart", (PP => {
        PP.preventDefault(), (0, bA.e)() || (RP.touchStarting(), MP(PP))
      }), {
        passive: !1
      }), fP(PP, "touchmove", CP(kR.qb.TouchMove), sP), fP(PP, "touchend", CP(kR.qb.TouchEnd), sP), fP(PP, "touchcancel", CP(kR.qb.TouchCancel), sP);
      const UP = PP => Zf | 32767 & PP,
        tP = (PP, JP) => {
          SP(PP, UP(JP.pointerId), JP.clientX - pP, JP.clientY - xP, (0, eA.q)(yf(JP), JP.timeStamp))
        };
      fP(window, "pointerdown", (JP => {
        nP = JP.pointerType, "mouse" === JP.pointerType && JP.target !== PP && RP.viewShown() && (0, wR.P)()
      }), sP), fP(PP, "pointerdown", (PP => {
        "pen" === PP.pointerType && 0 === PP.button && (0, wR.k)() && (0, BA.r)() && (PP.preventDefault(), (0, bA.e)() || (eP.set(PP.pointerId, {
          x: PP.clientX,
          y: PP.clientY,
          touched: !1
        }), RP.touchStarting(), tP(kR.qb.TouchStart, PP)))
      }), {
        passive: !1
      }), fP(window, "pointermove", (PP => {
        nP = (PP => ZP && "touch" === PP.pointerType && 0 === PP.buttons)(PP) ? "mouse" : PP.pointerType, eP.has(PP.pointerId) && tP(kR.qb.TouchMove, PP), "mouse" !== nP && DP() && TP(PP, 0, 0)
      }), sP);
      const bP = PP => JP => {
        eP.delete(JP.pointerId) && tP(PP, JP)
      };
      fP(window, "pointerup", bP(kR.qb.TouchEnd), sP), fP(window, "pointercancel", bP(kR.qb.TouchCancel), sP);
      let VP = 0,
        EP = !1;
      const uP = () => {
          VP = 0, EP && RP.coverHeld() || (LP(), RP.resized())
        },
        PJ = () => {
          if (EP && RP.coverHeld()) return;
          const PP = RP.sizeCanvas();
          null !== PP && (EP = !0, JP(kR.qb.Resize, 0, PP.cssWidth, PP.cssHeight, (0, eA.j)(PP.renderScale))), LP(), RP.resized(), 0 === VP && (VP = requestAnimationFrame(uP))
        };
      fP(window, "resize", PJ, sP), AP.push(RP.watchRenderScale(PJ)), AP.push((() => {
        cancelAnimationFrame(VP)
      })), fP(window, "focus", (PP => {
        PP.isTrusted && (JP(kR.qb.Focus, 0, 0, 0, 0), RP.viewShown() && (0, wR.P)())
      }), {
        passive: !0
      });
      const JJ = () => {
          (0, wR.E)(!1), iP = 0
        },
        RJ = () => {
          QP.clear(), eP.clear(), dP.clear()
        };
      let AJ = 0,
        fJ = 0;
      fP(window, "blur", (AP => {
        JJ(), (0, wR.i)();
        for (const PP of gP.keys()) {
          const JP = Hf.get(PP);
          void 0 !== JP && vP.set(PP, JP)
        }
        AP.isTrusted && ((PP => {
          for (const [RP, AP] of eP) JP(kR.qb.TouchCancel, UP(RP), AP.x, AP.y, (0, eA.q)(0, PP));
          eP.clear()
        })(AP.timeStamp), JP(kR.qb.Blur, kR.k.KeepTouches, 0, 0, 0)), lP && AP.isTrusted && ((0, UA.f)((() => (0, BA.r)() && RP.viewShown()), (() => {
          PP.focus({
            preventScroll: !0
          })
        })), clearTimeout(fJ), fJ = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const PP of gP.values()) IP(AP, PP, 0);
            yP()
          }
        }), UA.b)), clearTimeout(AJ), AJ = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, BA.r)() && RP.viewShown() && PP.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), AP.push((() => {
        clearTimeout(AJ), clearTimeout(fJ), (0, UA.e)()
      })), fP(window, "mousedown", (JP => {
        lP && JP.isTrusted && !document.hasFocus() && (0, BA.r)() && RP.viewShown() && (window.focus(), PP.focus({
          preventScroll: !0
        }))
      }), sP), fP(document, "visibilitychange", (() => {
        document.hidden ? (JP(kR.qb.Blur, 0, 0, 0, 0), RJ()) : document.hasFocus() && JP(kR.qb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), AP.push((0, bA.i)((() => {
        JJ(), JP(kR.qb.Blur, kR.k.Release, 0, 0, 0), RP.keysReleased(), yP(), WP = 0, RJ(), JP(kR.qb.Joystick, 0, 0, 0, 0), document.hasFocus() && JP(kR.qb.Focus, 0, 0, 0, 0)
      })));
      const sJ = () => HP && !(0, wR.k)() ? kR.kc.Lockless : kR.kc.Released,
        SJ = () => {
          GP() && (NP = !1, cP = !1), JP(kR.qb.PointerLock, GP() ? kR.kc.Locked : sJ(), 0, 0, 0), (0, wR.H)(GP())
        };
      return fP(document, "pointerlockchange", SJ, {
        passive: !0
      }), fP(document, "pointerlockerror", (() => {
        NP ||= cP, cP = !1, (0, wR.q)()
      }), {
        passive: !0
      }), HP && AP.push((0, wR.s)((() => {
        JP(kR.qb.PointerLock, sJ(), 0, 0, 0)
      }))), PJ(), JP(document.hasFocus() ? kR.qb.Focus : kR.qb.Blur, 0, 0, 0, 0), SJ(), () => {
        for (const PP of AP.splice(0)) PP()
      }
    }
    var hf = RP(5295),
      af = RP(37023),
      Yf = RP(37009),
      Wf = RP(2380);
    const mf = new Map(VA.b.map(((PP, JP) => [PP, JP]))),
      Of = ["jump", "primary-fire", "alt-fire"],
      rf = ["primary-fire", "alt-fire"];

    function Xf(PP) {
      return `${Wf.d}${PP}`
    }
    const of = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Nf(PP) {
      const JP = [];
      for (const RP of PP) {
        const PP = "string" === typeof RP ? VA.i[RP] : void 0;
        "number" === typeof PP && JP.push(PP)
      }
      return JP
    }
    class Ff {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [PP, JP] of Object.entries(VA.c)) this.keys.set(PP, JP);
        this.updateKeySets()
      }
      prevents(PP) {
        return this.preventKeys.has(PP)
      }
      moves(PP) {
        return this.movementKeys.has(PP)
      }
      checks(PP, JP) {
        return (JP ? this.checkedDown : this.checkedUp).has(PP)
      }
      sync(PP, JP) {
        for (const [RP, AP] of this.keys) {
          const fP = PP(Xf(RP)),
            sP = Array.isArray(fP) ? Nf(fP) : VA.c[RP];
          (sP.length !== AP.length || sP.some(((PP, JP) => PP !== AP[JP]))) && this.bind(RP, sP, JP)
        }
      }
      bind(PP, JP, RP) {
        const AP = mf.get(PP);
        if (void 0 !== AP) {
          RP(kR.qb.Binding, 0, 0, 0, AP | kR.j.Clear << 8);
          for (const sP of [...JP, ...null !== (fP = VA.e[PP]) && void 0 !== fP ? fP : []]) {
            var fP;
            RP(kR.qb.Binding, sP, 0, 0, AP | kR.j.Add << 8)
          }
          this.keys.set(PP, JP), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const AP of VA.j)
          for (const JP of null !== (PP = this.keys.get(VA.b[AP])) && void 0 !== PP ? PP : []) {
            var PP;
            this.preventKeys.add(JP)
          }
        this.movementKeys.clear();
        for (const AP of of)
          for (const PP of null !== (JP = this.keys.get(AP)) && void 0 !== JP ? JP : []) {
            var JP;
            this.movementKeys.add(PP)
          }
        for (const [AP, fP] of [
            [this.checkedDown, Of],
            [this.checkedUp, rf]
          ]) {
          AP.clear();
          for (const PP of fP)
            for (const JP of null !== (RP = this.keys.get(PP)) && void 0 !== RP ? RP : []) {
              var RP;
              AP.add(JP)
            }
        }
      }
    }
    var kf = RP(6859),
      qf = RP(40458);
    const ef = "[bloxd-wasm-client]";

    function df() {
      return "inGame" === jJ.e.get("gameState") && !(0, dA.p)()
    }
    let Kf = null;

    function Bf(PP, JP) {
      Kf && JP.writePendingInput() && Kf.push(function(PP, JP) {
        let RP = "";
        for (const AP of JP) RP += AP.toString(16).padStart(2, "0");
        return RP ? `${PP} ${RP}` : String(PP)
      }(PP, JP.rings.input.written()))
    }
    const Qf = [];

    function Cf(PP, JP, RP, AP) {
      PP === kR.Q.InputAction && AP === kR.lb && Qf.push(JP.getUint32(RP, !0))
    }
    var Mf = RP(45288),
      Uf = RP(39721);
    const tf = 6e4,
      bf = 3e5;
    var Vf = RP(5787);
    var Ef = RP(39811),
      uf = RP(45294),
      Ps = RP(5);

    function Rs(PP, JP) {
      const RP = Ps.lb.encode(JP);
      ! function(PP, JP) {
        let RP = JP >= 0 ? 2 * JP : 2 * -JP - 1;
        for (; RP >= 128;) PP.push(RP % 128 | 128), RP = Math.floor(RP / 128);
        PP.push(RP)
      }(PP, RP.length);
      for (const AP of RP) PP.push(AP)
    }
    let As, fs, ss;
    (() => {
      const PP = [0, null, "length", 1, 2, !1, "v", "c", "e", 7, 139, 17, 206, 10, 111, 130, "resolv", "then", "a", "postCo", "okies", 3, 5, "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", !0, void 0, 138, 106, 197, 8, "f", 146, "i", 70, "b", 4, 14, 236, 229, 6, 171, 155, 96, "d", 92, 1023, 148, 65536, 95, 55296, 56320, 12, 63, 128, 192, "Invalid byte index", 255, 224, 142, 31, "Invalid continuation byte", 240, 134, 15, 18, 62, 42, 104, 172, 125, 241, "Block ", "image "];

      function JP() {}
      "cWQlOtn" in JP && function() {
        var JP = function(...JP) {
          IP(JP[PP[2]] = PP[3], this.capacity = JP[PP[0]], this.length = PP[0], this.map = {}, this.head = PP[1], this.tail = PP[1])
        };
        IP(JP.prototype.get = function(...JP) {
          var RP;
          return IP(JP[PP[2]] = PP[3], RP = this.map[JP[PP[0]]]), RP ? (this.remove(RP), this.insert(RP.key, RP.val), RP.val) : -PP[3]
        }, JP.prototype.put = function(...JP) {
          IP(JP[PP[2]] = PP[4], this.map[JP[PP[0]]] ? (this.remove(this.map[JP[PP[0]]]), this.insert(JP[PP[0]], JP[PP[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(JP[PP[0]], JP[PP[3]])) : (this.insert(JP[PP[0]], JP[PP[3]]), this.length++))
        }, JP.prototype.remove = function(PP) {
          var JP, RP = PP.prev;
          (JP = PP.next) && (JP.prev = RP), RP && (RP.next = JP), this.head === PP && (this.head = JP), this.tail === PP && (this.tail = RP), delete this.map[PP.key]
        }, JP.prototype.insert = function(PP, JP) {
          var RP = new List(PP, JP);
          IP(this.tail ? (this.tail.next = RP, RP.prev = this.tail, this.tail = RP) : (this.tail = RP, this.head = RP), this.map[PP] = RP)
        }, console.log(JP))
      }();
      const AP = (PP[0], Ps[PP[6]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        fP = (PP[0], Ps[PP[6]])("QkFCWUxPTg=="),
        sP = (PP[0], Ps[PP[6]])("QW5kZXNpdGU="),
        SP = (PP[0], Ps[PP[6]])("U21vb3RoIEdyYW5pdGU="),
        GP = (PP[0], Ps[PP[6]])("RGlvcml0ZQ=="),
        lP = async (AP, fP, sP, SP) => {
          "tGoZR7S" in JP && function(...JP) {
            function RP() {}
            JP[PP[2]] = PP[0], IP(JP[PP[14]] = function(...JP) {
              for (IP(JP[PP[2]] = PP[4], JP[PP[11]] = PP[0], JP[PP[10]] = PP[0], JP[PP[7]] = new RP(PP[0]), JP[-PP[12]] = JP[PP[7]], JP[PP[8]] = JP[PP[0]], JP[PP[9]] = JP[PP[3]]); JP[PP[8]] !== PP[1] || JP[PP[9]] !== PP[1];) IP(JP[PP[10]] = (JP[PP[8]] ? JP[PP[8]].val : PP[0]) + (JP[PP[9]] ? JP[PP[9]].val : PP[0]) + JP[PP[11]], JP[PP[11]] = Math.floor(JP[PP[10]] / PP[13]), JP[-PP[12]].next = new RP(JP[PP[10]] % PP[13]), JP[-PP[12]] = JP[-PP[12]].next, JP[PP[8]] = JP[PP[8]] ? JP[PP[8]].next : PP[1], JP[PP[9]] = JP[PP[9]] ? JP[PP[9]].next : PP[1]);
              return JP[PP[11]] && (JP[-PP[12]].next = new RP(JP[PP[11]])), JP[PP[7]].next
            }, console.log(JP[PP[14]]))
          }();
          const [{
            clientSideServerUrls: GP
          }, {
            HttpPayloadType: lP,
            postJsonWithMetricsCookiesAndCustomResponse: wP
          }] = await Promise.all([Promise[PP[16] + PP[8]]()[PP[17]](((...JP) => (JP[PP[2]] = PP[0], RP(1453)))), Promise[PP[16] + PP[8]]()[PP[17]](((...AP) => (AP[PP[2]] = PP[0], "zDiOVoH" in JP && function(...JP) {
            IP(JP[PP[2]] = PP[0], JP[PP[18]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", JP[PP[3]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", JP[PP[7]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", JP[PP[18]].match(JP[PP[3]] + JP[PP[7]]))
          }(), RP(1364))))]), gP = GP.getHttpUrlFromWebSocketUrl(AP.endpoint), jP = AP[PP[19] + PP[20]] === PP[1] ? PP[32] : await AP[PP[19] + PP[20]]();
          await wP("" + gP + fP, sP, {
            retries: SP
          }, lP.blob, jP)
        };
      As = async (RP, AP) => {
        "W8A9fbA" in JP && function(...JP) {
          function RP() {}
          JP[PP[2]] = PP[0], IP(JP[PP[18]] = function(...JP) {
            for (IP(JP[PP[2]] = PP[4], JP[PP[4]] = PP[0], JP[PP[21]] = PP[0], JP[-PP[12]] = new RP(PP[0]), JP[PP[22]] = JP[-PP[12]], JP[PP[8]] = JP[PP[0]], JP[PP[9]] = JP[PP[3]]); JP[PP[8]] !== PP[1] || JP[PP[9]] !== PP[1];) IP(JP[PP[21]] = (JP[PP[8]] ? JP[PP[8]].val : PP[0]) + (JP[PP[9]] ? JP[PP[9]].val : PP[0]) + JP[PP[4]], JP[PP[4]] = Math.floor(JP[PP[21]] / PP[13]), JP[PP[22]].next = new RP(JP[PP[21]] % PP[13]), JP[PP[22]] = JP[PP[22]].next, JP[PP[8]] = JP[PP[8]] ? JP[PP[8]].next : PP[1], JP[PP[9]] = JP[PP[9]] ? JP[PP[9]].next : PP[1]);
            return JP[PP[4]] && (JP[PP[22]].next = new RP(JP[PP[4]])), JP[-PP[12]].next
          }, console.log(JP[PP[18]]))
        }();
        const fP = function(PP, JP, RP, AP) {
          const fP = [];
          Rs(fP, PP), Rs(fP, JP), Rs(fP, RP);
          for (const sP of AP) fP.push(sP);
          return fP
        }(RP.game, RP.lobby, RP.sessionId, AP);
        try {
          "C3puwc" in JP && (module.exports = async (JP = () => {
            throw new Error(PP[23])
          }) => {
            const RP = new Set(process.argv.slice(PP[4]));
            if (!RP.has(PP[24])) {
              if (RP.size !== PP[3]) return PP[5];
              if (!RP.has(PP[25])) return PP[5]
            }
            return await (async () => void 0 === await JP() ? PP[29] + PP[30] : "")(), PP[31]
          }), await lP(RP, "/persisted/keep-alive", {
            type: "Ig",
            data: fP
          }, PP[21])
        } catch (SP) {
          function GP(...JP) {
            JP[PP[2]] = PP[0]
          }
          "oAGOlhP" in JP && GP(), console.warn(SP)
        }
      };
      const wP = (...RP) => (RP[PP[2]] = PP[4], "gAm2EiB" in JP && function(...JP) {
        IP(JP[PP[2]] = PP[0], JP[-PP[40]] = function(...JP) {
          if (IP(JP[PP[2]] = PP[3], JP[-PP[33]] = JP[PP[0]].length), JP[-PP[33]] < PP[4]) return PP[0];
          if (IP(JP[-PP[34]] = Math.max(...JP[PP[0]]), JP[PP[35]] = Math.min(...JP[PP[0]])), JP[-PP[34]] === JP[PP[35]]) return PP[0];
          for (IP(JP[PP[38]] = Array(JP[-PP[33]] - PP[3]).fill(Number.MAX_SAFE_INTEGER), JP[PP[8]] = Array(JP[-PP[33]] - PP[3]).fill(Number.MIN_SAFE_INTEGER), JP[PP[37]] = Math.ceil((JP[-PP[34]] - JP[PP[35]]) / (JP[-PP[33]] - PP[3])), JP[PP[9]] = PP[0]), JP[PP[36]] = PP[0]; JP[PP[36]] < JP[-PP[33]]; JP[PP[36]]++) JP[PP[0]][JP[PP[36]]] !== JP[PP[35]] && JP[PP[0]][JP[PP[36]]] !== JP[-PP[34]] && IP(JP[PP[9]] = Math.floor((JP[PP[0]][JP[PP[36]]] - JP[PP[35]]) / JP[PP[37]]), JP[PP[38]][JP[PP[9]]] = Math.min(JP[PP[38]][JP[PP[9]]], JP[PP[0]][JP[PP[36]]]), JP[PP[8]][JP[PP[9]]] = Math.max(JP[PP[8]][JP[PP[9]]], JP[PP[0]][JP[PP[36]]]));
          for (IP(JP[PP[39]] = Number.MIN_SAFE_INTEGER, JP[PP[13]] = JP[PP[35]]), JP[-PP[35]] = PP[0]; JP[-PP[35]] < JP[-PP[33]] - PP[3]; JP[-PP[35]]++) JP[PP[38]][JP[-PP[35]]] === Number.MAX_SAFE_INTEGER && JP[PP[8]][JP[-PP[35]]] === Number.MIN_SAFE_INTEGER || IP(JP[PP[39]] = Math.max(JP[PP[39]], JP[PP[38]][JP[-PP[35]]] - JP[PP[13]]), JP[PP[13]] = JP[PP[8]][JP[-PP[35]]]);
          return JP[PP[39]] = Math.max(JP[PP[39]], JP[-PP[34]] - JP[PP[13]]), JP[PP[39]]
        }, console.log(JP[-PP[40]]))
      }(), Object.getOwnPropertyDescriptor(RP[PP[0]], RP[PP[3]]));

      function IP() {
        IP = function() {}
      }
      fs = () => {
        if ((PP[0], Ps.N)(), wP(navigator, AP) !== PP[32]) {
          function RP(...JP) {
            IP(JP[PP[2]] = PP[0], JP[-PP[45]] = function(RP, AP) {
              return JP[PP[41]]({}, RP, AP)
            }, JP[PP[41]] = function(...RP) {
              if (IP(RP[PP[2]] = PP[21], RP[PP[21]] = {}), RP[PP[0]][RP[PP[3]] + RP[PP[4]]] !== PP[32]) return RP[PP[0]][RP[PP[3]] + RP[PP[4]]];
              if (RP[PP[3]] === RP[PP[4]]) return PP[31];
              for (RP[PP[42]] = PP[0]; RP[PP[42]] < RP[PP[3]].length; RP[PP[42]]++) RP[PP[21]][RP[PP[3]][RP[PP[42]]]] === PP[32] && (RP[PP[21]][RP[PP[3]][RP[PP[42]]]] = PP[0]), RP[PP[21]][RP[PP[4]][RP[PP[42]]]] === PP[32] && (RP[PP[21]][RP[PP[4]][RP[PP[42]]]] = PP[0]), IP(RP[PP[21]][RP[PP[3]][RP[PP[42]]]]++, RP[PP[21]][RP[PP[4]][RP[PP[42]]]]--);
              for (RP[PP[43]] in RP[PP[21]])
                if (RP[PP[21]][RP[PP[43]]] !== PP[0]) return RP[PP[0]][RP[PP[3]] + RP[PP[4]]] = PP[5], PP[5];
              for (RP[-PP[44]] = PP[3]; RP[-PP[44]] < RP[PP[3]].length; RP[-PP[44]]++)
                if (JP[PP[41]](RP[PP[0]], RP[PP[3]].substr(PP[0], RP[-PP[44]]), RP[PP[4]].substr(PP[0], RP[-PP[44]])) && JP[PP[41]](RP[PP[0]], RP[PP[3]].substr(RP[-PP[44]]), RP[PP[4]].substr(RP[-PP[44]])) || JP[PP[41]](RP[PP[0]], RP[PP[3]].substr(PP[0], RP[-PP[44]]), RP[PP[4]].substr(RP[PP[4]].length - RP[-PP[44]])) && JP[PP[41]](RP[PP[0]], RP[PP[3]].substr(RP[-PP[44]]), RP[PP[4]].substr(PP[0], RP[PP[4]].length - RP[-PP[44]]))) return RP[PP[0]][RP[PP[3]] + RP[PP[4]]] = PP[31], PP[31];
              return RP[PP[0]][RP[PP[3]] + RP[PP[4]]] = PP[5], PP[5]
            }, console.log(JP[-PP[45]]))
          }
          return "LnoKeTR" in JP && RP(), sP
        }
        if (wP(window, fP) === PP[32]) {
          function lP(...JP) {
            function RP() {}
            JP[PP[2]] = PP[0], IP(JP[-PP[42]] = function(...JP) {
              for (IP(JP[PP[2]] = PP[4], JP[PP[18]] = PP[0], JP[-PP[47]] = PP[0], JP[PP[42]] = new RP(PP[0]), JP[PP[22]] = JP[PP[42]], JP[PP[46]] = JP[PP[0]], JP[PP[9]] = JP[PP[3]]); JP[PP[46]] !== PP[1] || JP[PP[9]] !== PP[1];) IP(JP[-PP[47]] = (JP[PP[46]] ? JP[PP[46]].val : PP[0]) + (JP[PP[9]] ? JP[PP[9]].val : PP[0]) + JP[PP[18]], JP[PP[18]] = Math.floor(JP[-PP[47]] / PP[13]), JP[PP[22]].next = new RP(JP[-PP[47]] % PP[13]), JP[PP[22]] = JP[PP[22]].next, JP[PP[46]] = JP[PP[46]] ? JP[PP[46]].next : PP[1], JP[PP[9]] = JP[PP[9]] ? JP[PP[9]].next : PP[1]);
              return JP[PP[18]] && (JP[PP[22]].next = new RP(JP[PP[18]])), JP[PP[42]].next
            }, console.log(JP[-PP[42]]))
          }
          return "SaCGz_" in JP && lP(), SP
        }
        return GP
      }, ss = async AP => {
        "gkVZNy" in JP && function(...JP) {
          function RP() {}
          JP[PP[2]] = PP[0], IP(JP[PP[51]] = function(...JP) {
            for (IP(JP[PP[2]] = PP[4], JP[PP[4]] = PP[0], JP[PP[49]] = PP[0], JP[-PP[48]] = new RP(PP[0]), JP[PP[50]] = JP[-PP[48]], JP[PP[46]] = JP[PP[0]], JP[PP[9]] = JP[PP[3]]); JP[PP[46]] !== PP[1] || JP[PP[9]] !== PP[1];) IP(JP[PP[49]] = (JP[PP[46]] ? JP[PP[46]].val : PP[0]) + (JP[PP[9]] ? JP[PP[9]].val : PP[0]) + JP[PP[4]], JP[PP[4]] = Math.floor(JP[PP[49]] / PP[13]), JP[PP[50]].next = new RP(JP[PP[49]] % PP[13]), JP[PP[50]] = JP[PP[50]].next, JP[PP[46]] = JP[PP[46]] ? JP[PP[46]].next : PP[1], JP[PP[9]] = JP[PP[9]] ? JP[PP[9]].next : PP[1]);
            return JP[PP[4]] && (JP[PP[50]].next = new RP(JP[PP[4]])), JP[-PP[48]].next
          }, console.log(JP[PP[51]]))
        }();
        try {
          const fP = fs(),
            {
              retryTransientHttpFailures: SP
            } = await Promise[PP[16] + PP[8]]()[PP[17]](((...AP) => (AP[PP[2]] = PP[0], "qz_cFV" in JP && function() {
              ! function(...JP) {
                function RP(JP) {
                  var RP, AP, fP, sP, SP = [];
                  for (IP(RP = PP[0], AP = JP.length, fP = void 0, sP = void 0); RP < AP;) IP(fP = JP.charCodeAt(RP++), fP >= PP[56] && fP <= 56319 && RP < AP ? (64512 & (sP = JP.charCodeAt(RP++))) == PP[57] ? SP.push(((fP & PP[52]) << PP[13]) + (sP & PP[52]) + PP[54]) : (SP.push(fP), RP--) : SP.push(fP));
                  return SP
                }

                function AP(...RP) {
                  for (IP(RP[PP[2]] = PP[3], RP[-PP[53]] = RP[PP[0]].length, RP[PP[4]] = -PP[3], RP[PP[7]] = PP[32], RP[PP[42]] = ""); ++RP[PP[4]] < RP[-PP[53]];) RP[PP[7]] = RP[PP[0]][RP[PP[4]]], RP[PP[7]] > 65535 && IP(RP[PP[7]] -= PP[54], RP[PP[42]] += JP[-PP[55]](RP[PP[7]] >>> PP[13] & PP[52] | PP[56]), RP[PP[7]] = PP[57] | RP[PP[7]] & PP[52]), RP[PP[42]] += JP[-PP[55]](RP[PP[7]]);
                  return RP[PP[42]]
                }

                function fP(...JP) {
                  if (JP[PP[2]] = PP[3], JP[PP[0]] >= PP[56] && JP[PP[0]] <= 57343) throw Error("Lone surrogate U+" + JP[PP[0]].toString(16).toUpperCase() + " is not a scalar value")
                }

                function sP(...RP) {
                  return RP[PP[2]] = PP[4], JP[-PP[55]](RP[PP[0]] >> RP[PP[3]] & PP[59] | PP[60])
                }

                function SP(...RP) {
                  return RP[PP[2]] = PP[3], (4294967168 & RP[PP[0]]) == PP[0] ? JP[-PP[55]](RP[PP[0]]) : (RP[PP[3]] = "", (4294965248 & RP[PP[0]]) == PP[0] ? RP[PP[3]] = JP[-PP[55]](RP[PP[0]] >> PP[46] & PP[66] | PP[61]) : (4294901760 & RP[PP[0]]) == PP[0] ? IP(fP(RP[PP[0]]), RP[PP[3]] = JP[-PP[55]](RP[PP[0]] >> PP[58] & PP[70] | PP[64]), RP[PP[3]] += sP(RP[PP[0]], PP[46])) : (4292870144 & RP[PP[0]]) == PP[0] && IP(RP[PP[3]] = JP[-PP[55]](RP[PP[0]] >> PP[71] & PP[9] | PP[68]), RP[PP[3]] += sP(RP[PP[0]], PP[58]), RP[PP[3]] += sP(RP[PP[0]], PP[46])), RP[PP[3]] += JP[-PP[55]](RP[PP[0]] & PP[59] | PP[60]), RP[PP[3]])
                }

                function GP(...JP) {
                  for (IP(JP[PP[2]] = PP[3], JP[PP[3]] = RP(JP[PP[0]]), JP[PP[4]] = JP[PP[3]].length, JP[PP[7]] = -PP[3], JP[PP[42]] = PP[32], JP[-PP[61]] = ""); ++JP[PP[7]] < JP[PP[4]];) IP(JP[PP[42]] = JP[PP[3]][JP[PP[7]]], JP[-PP[61]] += SP(JP[PP[42]]));
                  return JP[-PP[61]]
                }

                function lP(...RP) {
                  if (RP[PP[2]] = PP[0], JP[PP[41]] >= JP[PP[7]]) throw Error(PP[62]);
                  if (IP(RP[PP[18]] = JP[PP[42]][JP[PP[41]]] & PP[63], JP[PP[41]]++), (RP[PP[18]] & PP[61]) == PP[60]) return RP[PP[18]] & PP[59];
                  throw Error(PP[67])
                }

                function wP(...RP) {
                  if (IP(RP[PP[2]] = PP[0], RP[PP[18]] = PP[32], RP[PP[65]] = PP[32], RP[PP[69]] = PP[32], RP[PP[21]] = PP[32], RP[PP[42]] = PP[32]), JP[PP[41]] > JP[PP[7]]) throw Error(PP[62]);
                  if (JP[PP[41]] == JP[PP[7]]) return PP[5];
                  if (IP(RP[PP[18]] = JP[PP[42]][JP[PP[41]]] & PP[63], JP[PP[41]]++), (RP[PP[18]] & PP[60]) == PP[0]) return RP[PP[18]];
                  if ((RP[PP[18]] & PP[64]) == PP[61]) {
                    if (IP(RP[PP[65]] = lP(), RP[PP[42]] = (RP[PP[18]] & PP[66]) << PP[46] | RP[PP[65]]), RP[PP[42]] >= PP[60]) return RP[PP[42]];
                    throw Error(PP[67])
                  }
                  if ((RP[PP[18]] & PP[68]) == PP[64]) {
                    if (IP(RP[PP[65]] = lP(), RP[PP[69]] = lP(), RP[PP[42]] = (RP[PP[18]] & PP[70]) << PP[58] | RP[PP[65]] << PP[46] | RP[PP[69]]), RP[PP[42]] >= 2048) return fP(RP[PP[42]]), RP[PP[42]];
                    throw Error(PP[67])
                  }
                  if ((248 & RP[PP[18]]) == PP[68] && (IP(RP[PP[65]] = lP(), RP[PP[69]] = lP(), RP[PP[21]] = lP(), RP[PP[42]] = (RP[PP[18]] & PP[9]) << PP[71] | RP[PP[65]] << PP[58] | RP[PP[69]] << PP[46] | RP[PP[21]]), RP[PP[42]] >= PP[54] && RP[PP[42]] <= 1114111)) return RP[PP[42]];
                  throw Error("Invalid UTF-8 detected")
                }

                function gP(...fP) {
                  for (IP(fP[PP[2]] = PP[3], JP[PP[42]] = RP(fP[PP[0]]), JP[PP[7]] = JP[PP[42]].length, JP[PP[41]] = PP[0], fP[-PP[72]] = [], fP[PP[41]] = PP[32]);
                    (fP[PP[41]] = wP()) !== PP[5];) fP[-PP[72]].push(fP[PP[41]]);
                  return AP(fP[-PP[72]])
                }
                IP(JP[PP[2]] = PP[3], JP[-PP[55]] = String.fromCharCode), IP(JP[PP[42]] = PP[32], JP[PP[7]] = PP[32], JP[PP[41]] = PP[32]), IP(JP[PP[0]].version = "3.0.0", JP[PP[0]].encode = GP, JP[PP[0]].decode = gP)
              }("undefined" === typeof exports ? this.utf8 = {} : exports)
            }(), RP(2211))));
          await SP(PP[78] + PP[79] + "post", (() => lP(AP, "/images/" + fP + ".png", {
            block: fP
          }, PP[0])), 8e3)
        } catch (sP) {
          function wP(...JP) {
            IP(JP[PP[2]] = PP[0], JP[-PP[77]] = function(...RP) {
              return RP[PP[2]] = PP[4], JP[-PP[73]]({}, RP[PP[0]], RP[PP[3]])
            }, JP[-PP[73]] = function(...RP) {
              if (IP(RP[PP[2]] = PP[21], RP[PP[75]] = {}), RP[PP[0]][RP[PP[3]] + RP[PP[4]]] !== PP[32]) return RP[PP[0]][RP[PP[3]] + RP[PP[4]]];
              if (RP[PP[3]] === RP[PP[4]]) return PP[31];
              for (RP[-PP[74]] = PP[0]; RP[-PP[74]] < RP[PP[3]].length; RP[-PP[74]]++) RP[PP[75]][RP[PP[3]][RP[-PP[74]]]] === PP[32] && (RP[PP[75]][RP[PP[3]][RP[-PP[74]]]] = PP[0]), RP[PP[75]][RP[PP[4]][RP[-PP[74]]]] === PP[32] && (RP[PP[75]][RP[PP[4]][RP[-PP[74]]]] = PP[0]), IP(RP[PP[75]][RP[PP[3]][RP[-PP[74]]]]++, RP[PP[75]][RP[PP[4]][RP[-PP[74]]]]--);
              for (RP[PP[76]] in RP[PP[75]])
                if (RP[PP[75]][RP[PP[76]]] !== PP[0]) return RP[PP[0]][RP[PP[3]] + RP[PP[4]]] = PP[5], PP[5];
              for (RP[-PP[71]] = PP[3]; RP[-PP[71]] < RP[PP[3]].length; RP[-PP[71]]++)
                if (JP[-PP[73]](RP[PP[0]], RP[PP[3]].substr(PP[0], RP[-PP[71]]), RP[PP[4]].substr(PP[0], RP[-PP[71]])) && JP[-PP[73]](RP[PP[0]], RP[PP[3]].substr(RP[-PP[71]]), RP[PP[4]].substr(RP[-PP[71]])) || JP[-PP[73]](RP[PP[0]], RP[PP[3]].substr(PP[0], RP[-PP[71]]), RP[PP[4]].substr(RP[PP[4]].length - RP[-PP[71]])) && JP[-PP[73]](RP[PP[0]], RP[PP[3]].substr(RP[-PP[71]]), RP[PP[4]].substr(PP[0], RP[PP[4]].length - RP[-PP[71]]))) return RP[PP[0]][RP[PP[3]] + RP[PP[4]]] = PP[31], PP[31];
              return RP[PP[0]][RP[PP[3]] + RP[PP[4]]] = PP[5], PP[5]
            }, console.log(JP[-PP[77]]))
          }
          "ZHlKKaU" in JP && wP(), console.error(PP[78] + PP[79] + "post failed:", sP)
        }
      }
    })();
    var Ss = RP(45240);
    const Gs = 1e3 * Ss.c.seatReservationSeconds - 3e3;
    class ls {
      constructor(PP) {
        var JP, RP, AP, fP;
        let sP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (JP = sP.wallNow) && void 0 !== JP ? JP : Date.now, this.monoNow = null !== (RP = sP.monoNow) && void 0 !== RP ? RP : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (AP = sP.sleep) && void 0 !== AP ? AP : uJ.b, this.follow = new EJ.c(sP.signal);
        const SP = null !== (fP = sP.fetch) && void 0 !== fP ? fP : fetch;
        this.seat = (0, yA.e)(PP.endpoint, PP.roomName, PP.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (PP, JP) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), SP(PP, JP)),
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
      async take(PP) {
        if ("rematched" === this.use) return;
        (0, EJ.u)(PP);
        const JP = "pending" !== this.request,
          RP = () => {
            this.abort((0, EJ.f)(PP))
          };
        let AP;
        null === PP || void 0 === PP || PP.addEventListener("abort", RP, {
          once: !0
        });
        try {
          AP = await this.seat
        } catch (fP) {
          if ((0, EJ.u)(PP), !JP) throw fP;
          return void(this.use = "lost")
        } finally {
          null === PP || void 0 === PP || PP.removeEventListener("abort", RP)
        }
        if ((0, EJ.u)(PP), !(this.ageMs() > Gs)) return this.use = "taken", AP;
        this.use = "renewed"
      }
      async reserveInstead(PP, JP) {
        try {
          return await PP()
        } catch (RP) {
          const fP = this.holdLeftMs();
          if (!(RP instanceof JJ.m) || RP.code !== AP.b.duplicateLobbyNameError.code || 0 === fP) throw RP;
          return await this.sleep(fP + 500, JP), PP()
        }
      }
      release() {
        const {
          request: PP,
          use: JP
        } = this, RP = this.holdsNoSeat();
        return this.abort(), "taken" === JP || RP ? null : {
          unused: "unused" === JP ? "abandoned" : JP,
          answered: "answered" === PP,
          jB: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var PP;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const JP = null !== (PP = this.answeredAt) && void 0 !== PP ? PP : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          RP = Math.max(this.wallNow() - JP.wall, this.monoNow() - JP.mono);
        return Math.max(0, 1e3 * Ss.c.seatReservationSeconds - RP)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(PP) {
        (0, EJ.l)(this.follow.controller, PP)
      }
    }
    var ws = RP(39415),
      Is = RP(45303);
    const gs = [0, 1e3, 4e3],
      vs = gs.length,
      ys = new Uint8Array(0);
    class zs {
      constructor(PP) {
        if (this.options = PP, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === PP.module) return this.stopped = !0, void PP.fail("no wasm module for the meshing workers");
        PP.loadWorkers().then((PP => {
          if (this.stopped) return;
          const {
            count: JP
          } = PP;
          this.workers = PP;
          for (let RP = 0; RP < JP; RP++) this.slots.push({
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
          for (let RP = 0; RP < JP; RP++) this.start(RP)
        }), (PP => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", PP))
        }))
      }
      take(PP, JP, RP) {
        const AP = this.slots[JP];
        if (PP === kR.Ud.Retire) return void(AP && !AP.gone && (this.endWorker(JP), AP.started = !1, this.giveUp(JP, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const fP = null === AP || void 0 === AP ? void 0 : AP.worker;
        if (!fP || !AP.started) return;
        const sP = RP.byteLength;
        let SP = null;
        PP === kR.Ud.Mesh && AP.heapRetries > 0 && (AP.heapRetries--, SP = this.pooled(sP, !0)), SP ??= this.buffer(sP), new Uint8Array(SP, 0, sP).set(RP), fP.postMessage({
          type: "job",
          kind: PP,
          bytes: SP,
          len: sP
        }, [SP])
      }
      takeFailedMeshJobs() {
        const PP = this.failedJobs;
        return this.failedJobs = 0, PP
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let PP = 0; PP < this.slots.length; PP++) {
          const JP = this.slots[PP];
          xs(JP), JP.startsWithoutResult = 0, JP.trapsWithoutResult = 0, null !== JP.worker && (this.endWorker(PP), this.tellLost(PP))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let PP = 0; PP < this.slots.length; PP++) this.start(PP)
        }
      }
      stop() {
        this.stopped = !0;
        for (const JP of this.slots) {
          var PP;
          ps(JP), xs(JP), null === (PP = JP.worker) || void 0 === PP || PP.terminate(), JP.worker = null, JP.started = !1
        }
      }
      start(PP) {
        const JP = this.slots[PP];
        xs(JP);
        const {
          module: RP
        } = this.options, {
          workers: AP
        } = this;
        if (this.stopped || this.resting || JP.gone || null === RP || null === AP) return;
        if (JP.startsWithoutResult >= vs) return void this.giveUp(PP, `failed to start ${vs} times in a row`, "no meshing worker would start");
        let fP;
        JP.startsWithoutResult++;
        try {
          fP = AP.create()
        } catch (sP) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${PP} did not start`, sP), void this.failStart(PP, `it did not start: ${(0,ws.j)(sP)}`)
        }
        JP.worker = fP, fP.onmessage = RP => {
          let {
            data: AP
          } = RP;
          JP.worker === fP && this.onReply(PP, AP)
        }, fP.onmessageerror = () => {
          JP.worker === fP && this.lose(PP, "a reply could not be read")
        }, fP.onerror = RP => {
          RP.preventDefault(), JP.worker === fP && this.lose(PP, RP.message || "its script failed")
        };
        try {
          fP.postMessage({
            type: "start",
            module: RP,
            maxKeptLightStates: AP.maxKeptLightStates
          })
        } catch (sP) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${PP} could not be sent the module`, sP), fP.terminate(), JP.worker = null, void this.failStart(PP, `it could not be sent the module: ${(0,ws.j)(sP)}`)
        }
        JP.watch = new Is.h(Is.d, (JP => {
          this.lose(PP, (0, Is.j)(JP), (() => {
            this.options.onStartTimeout(JP)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(PP, JP) {
        const RP = this.slots[PP];
        switch (JP.type) {
          case "started":
            ps(RP), RP.started = !0, this.options.write(0, kR.Rd.WorkerStarted, 0, PP, 0, ys);
            break;
          case "lost":
            this.lose(PP, JP.reason);
            break;
          case "memory":
            var AP, fP;
            null === (AP = (fP = this.options).onMemoryStats) || void 0 === AP || AP.call(fP, PP, JP.stats);
            break;
          case "result": {
            const AP = JP.status === kR.sb.Trapped;
            if (0 !== JP.jobId) {
              if (AP) this.countFailedJob(JP.outOfMemory, "light_trap", JP.trap);
              else if (RP.startsWithoutResult = 0, RP.trapsWithoutResult = 0, JP.status === kR.sb.Refused) {
                const RP = function(PP) {
                  if (PP.byteLength < 32) return "(no reason)";
                  const JP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength),
                    RP = Math.min(JP.getUint32(28, !0), PP.byteLength - 28 - 4);
                  return (new TextDecoder).decode(PP.subarray(32, 32 + RP)).slice(0, 200)
                }(new Uint8Array(JP.bytes, 0, JP.len));
                this.countFailedJob(KR.d.test(RP), "light_refused_input", RP), this.logRefusal(PP, RP)
              }
              JP.status === kR.sb.HeapRefused && (RP.heapRetries = Math.min(RP.heapRetries + 1, 4), this.logHeapRefusal(PP))
            }
            if (this.options.write(JP.jobId, kR.Rd.JobResult, JP.status, PP, JP.workerUs, new Uint8Array(JP.bytes, 0, JP.len)), this.recycle(JP.bytes), JP.spare && this.recycle(JP.spare), !AP) break;
            if (RP.startsWithoutResult = 0, 0 === JP.jobId) {
              this.lose(PP, `the tables trapped its wasm: ${JP.trap}`);
              break
            }
            RP.trapsWithoutResult++;
            const fP = RP.trapsWithoutResult > 6;
            RP.gone ||= fP, this.lose(PP, `a job trapped its wasm: ${JP.trap}`), fP && this.giveUp(PP, `trapped ${RP.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(PP, JP, RP) {
        if (PP) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(JP) || (this.faultsReported.add(JP), this.options.onLightFault(JP, RP));
        this.failedJobs++
      }
      logRefusal(PP, JP) {
        var RP;
        !this.refusals.has(JP) && this.refusals.size >= 16 && (JP = "(other reasons)");
        const AP = (null !== (RP = this.refusals.get(JP)) && void 0 !== RP ? RP : 0) + 1;
        this.refusals.set(JP, AP), (0, LA.D)(AP) && console.warn(`[bloxd-wasm-client] meshing worker ${PP} refused a chunk (${AP} so far for this reason): ${JP}`)
      }
      logHeapRefusal(PP) {
        this.heapRefusals++, (0, LA.D)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${PP} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(PP, JP, RP) {
        const AP = this.slots[PP];
        if (xs(AP), AP.gone = !0, AP.goneFor = {
            why: JP,
            failure: RP
          }, console.warn(`[bloxd-wasm-client] meshing worker ${PP} ${JP}: giving up on it`), this.slots.every((PP => PP.gone))) {
          this.stop();
          const PP = new Set(this.slots.map((PP => {
              var JP;
              return null === (JP = PP.goneFor) || void 0 === JP ? void 0 : JP.failure
            }))),
            JP = this.slots.map(((PP, JP) => {
              var RP, AP;
              return `worker ${JP} ${null!==(RP=null===(AP=PP.goneFor)||void 0===AP?void 0:AP.why)&&void 0!==RP?RP:"went"}`
            })),
            fP = 1 === PP.size ? RP : `no meshing worker is left (${JP.join(", ")})`;
          this.options.fail(null === AP.lastLoss ? fP : `${fP} (last loss: ${AP.lastLoss})`)
        }
      }
      lose(PP, JP, RP) {
        console.warn(`[bloxd-wasm-client] meshing worker ${PP} was lost: ${JP}`), this.endWorker(PP), this.slots[PP].lastLoss = JP, this.stopped || (RP ? RP() : this.options.onWorkerLost(JP), this.tellLost(PP), this.restart(PP))
      }
      failStart(PP, JP) {
        this.slots[PP].lastLoss = JP, this.options.onWorkerLost(JP), this.restart(PP)
      }
      restart(PP) {
        const JP = this.slots[PP],
          RP = JP.startsWithoutResult,
          AP = RP < gs.length ? gs[RP] : 0;
        0 !== AP ? JP.restartTimer = setTimeout((() => {
          JP.restartTimer = null, this.start(PP)
        }), AP) : this.start(PP)
      }
      endWorker(PP) {
        var JP, RP, AP;
        const fP = this.slots[PP];
        ps(fP), null === (JP = fP.worker) || void 0 === JP || JP.terminate(), fP.worker = null, fP.heapRetries = 0, null === (RP = (AP = this.options).onMemoryGone) || void 0 === RP || RP.call(AP, PP)
      }
      tellLost(PP) {
        const JP = this.slots[PP];
        JP.started && (JP.started = !1, this.options.write(0, kR.Rd.WorkerLost, 0, PP, 0, ys))
      }
      buffer(PP) {
        var JP;
        return null !== (JP = this.pooled(PP)) && void 0 !== JP ? JP : new ArrayBuffer(Math.max(16384, PP))
      }
      pooled(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = -1;
        for (let fP = 0; fP < this.pool.length; fP++) {
          const AP = this.pool[fP].byteLength;
          AP >= PP && (RP < 0 || (JP ? AP > this.pool[RP].byteLength : AP < this.pool[RP].byteLength)) && (RP = fP)
        }
        if (RP < 0) return null;
        const AP = this.pool[RP];
        return this.pool[RP] = this.pool[this.pool.length - 1], this.pool.pop(), AP
      }
      recycle(PP) {
        this.pool.length < 4 * this.slots.length && PP.byteLength > 0 && PP.byteLength <= 1048576 && this.pool.push(PP)
      }
    }

    function ps(PP) {
      var JP;
      null === (JP = PP.watch) || void 0 === JP || JP.cancel(), PP.watch = null
    }

    function xs(PP) {
      null !== PP.restartTimer && (clearTimeout(PP.restartTimer), PP.restartTimer = null)
    }
    var Ls = RP(39714),
      Hs = RP(39733),
      Zs = RP(45309),
      ns = RP(45314),
      Ds = (RP(39753), RP(39476)),
      Ts = RP(45323),
      hs = RP(39828);

    function as(PP) {
      const JP = new Uint8Array(PP.length >> 2);
      for (let RP = 0; RP < JP.length; RP++) JP[RP] = PP[4 * RP + 3];
      return JP
    }
    async function Ys(PP) {
      const JP = await (0, Ts.j)(PP);
      try {
        const {
          width: PP,
          height: RP,
          pixels: AP
        } = (0, hs.t)(JP);
        return {
          width: PP,
          height: RP,
          alpha: as(AP)
        }
      } finally {
        JP.close()
      }
    }
    class is {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ys;
        this.session = PP, this.sources = JP, this.warn = RP, this.load = AP, this.nextPoll = 0, this.Yy = !1, this.warned = new Set
      }
      drain(PP) {
        if (PP < this.nextPoll) return;
        this.nextPoll = PP + 250;
        const JP = this.session.sunShadowWantedTextures();
        if (JP)
          for (let RP = 0; RP + 1 < JP.length; RP += 2) this.hand(JP[RP], JP[RP + 1]);
        for (const RP of this.session.takeSunShadowWarnings()) this.warn(RP)
      }
      dispose() {
        this.Yy = !0
      }
      async hand(PP, JP) {
        var RP, AP, fP, sP, SP;
        let GP, lP = null;
        try {
          if (lP = await this.sources.blockImageUrl(PP), null === lP) throw new Error(`block image ${PP} has no URL`);
          GP = await this.load(lP)
        } catch (IP) {
          var wP;
          const JP = null !== (wP = lP) && void 0 !== wP ? wP : `block image ${PP}`;
          this.warned.has(JP) || (this.warned.add(JP), this.warn(`sun shadow plane texture ${JP} didn't load: its blocks cast no shadow`, IP))
        }
        this.Yy || this.session.setSunShadowTexture(PP, JP, null !== (RP = null === (AP = GP) || void 0 === AP ? void 0 : AP.width) && void 0 !== RP ? RP : 0, null !== (fP = null === (sP = GP) || void 0 === sP ? void 0 : sP.height) && void 0 !== fP ? fP : 0, null === (SP = GP) || void 0 === SP ? void 0 : SP.alpha)
      }
    }
    var Ws = RP(39617),
      ms = RP(39820),
      Os = RP(45331),
      rs = RP(45335),
      Xs = RP(39822),
      os = RP(39826),
      Ns = RP(37188),
      cs = RP(36947),
      Fs = RP(45348);
    const ks = 8192,
      qs = new Set;
    const es = new Set([...cs.e, "sceneDownload"]);
    var ds = RP(39651),
      Ks = RP(45222);
    const Bs = [1e3, 4e3],
      Qs = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Cs(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qs,
        RP = 0,
        AP = !1,
        fP = null,
        sP = () => {};
      const SP = () => {
        const JP = new AbortController;
        fP = JP, PP.showScreen(JP.signal).then((PP => {
          JP.signal.aborted || (fP === JP && (fP = null), AP ||= !PP, sP())
        }))
      };
      let GP = 0;
      try {
        for (; GP < JP.length;) {
          null === fP && SP();
          const lP = new AbortController;
          if (sP = () => {
              lP.abort()
            }, await PP.sleep(JP[GP], lP.signal), AP) return {
            picked: null,
            tries: RP,
            gaveUp: !1
          };
          lP.signal.aborted || GP++, RP++;
          const wP = await PP.repick();
          if (AP) return {
            picked: null,
            tries: RP,
            gaveUp: !1
          };
          if (null !== wP) return {
            picked: wP,
            tries: RP,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: RP,
          gaveUp: !0
        }
      } finally {
        (() => {
          var PP;
          null === (PP = fP) || void 0 === PP || PP.abort(), fP = null
        })()
      }
    }
    var Ms = RP(45356);
    const Us = new Uint8Array(0);
    let ts = null;

    function bs(PP) {
      return {
        aux: kR.bc.AdStart | (PP ? kR.bc.PreventMovement : 0),
        payload: Us
      }
    }
    var Vs = RP(36904),
      Es = RP(5123),
      us = RP(977),
      PS = RP(5207);
    class JS {
      constructor(PP) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / PP
      }
      skips(PP, JP) {
        const RP = PP - this.lastSeenMs;
        if (this.lastSeenMs = PP, !JP) return this.dueMs = -1 / 0, !1;
        const AP = RP > 0 && RP <= 50 ? RP / 2 : 0;
        return PP < this.dueMs - AP || (this.dueMs = PP - this.dueMs > this.intervalMs ? PP + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const RS = "__bloxdSceneCapture";
    const AS = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      fS = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var sS = RP(45365);
    class SS {
      constructor(PP) {
        var JP, RP;
        this.host = PP, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((PP => {
          this.landRequest = PP
        })), this.follow = PP => {
          let JP = PP;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const PP = null === this.requested && null !== JP;
            var RP;
            PP && (null === (RP = JP) || void 0 === RP || RP(null));
            const AP = await this.landing;
            var fP;
            null === AP && PP || (null === (fP = JP) || void 0 === fP || fP(AP))
          })), () => {
            JP = null
          }
        }, this.startRead = (RP = PP.store, RP.keys().then((PP => ({
          own: PP.includes(hA.c),
          oneShot: PP.includes(hA.g)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((PP => {
          let {
            own: JP,
            oneShot: RP
          } = PP;
          this.oneShotStored = RP, (JP || RP) && this.request()
        })), this.channel = (null !== (JP = PP.openChannel) && void 0 !== JP ? JP : hA.u)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var PP;
        if (null !== this.requested) return this.requested;
        null === (PP = this.channel) || void 0 === PP || PP.close(), this.channel = null;
        const JP = this.oneShotStored;
        return this.requested = function(PP, JP, RP) {
          return new Promise((JP => {
            JP(PP())
          })).catch((PP => (null !== JP && (0, hA.o)(JP), RP(PP), null)))
        }((() => this.host.load(JP).then((PP => (PP.setGamePackConfirm(this.confirm), this.landed = PP, PP)))), JP ? this.host.store : null, this.host.xg), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var PP;
          return null !== (PP = this.requested) && void 0 !== PP ? PP : null
        }))
      }
      setGamePackConfirm(PP) {
        var JP;
        this.confirm = PP, null === (JP = this.landed) || void 0 === JP || JP.setGamePackConfirm(PP)
      }
    }
    var GS = RP(39520),
      lS = RP(39706),
      wS = RP(6155),
      IS = RP(39966),
      gS = RP(41884);
    const jS = qR.hb + 1,
      vS = 4096 * jS;
    class yS {
      constructor(PP, JP) {
        this.log = PP, this.take = JP, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(PP, JP) {
        const RP = this.take();
        RP.length >= qR.gb && RP[0] > 0 && (0, EA.e)("remesh", `${RP[0]} core records lost to a full log`);
        const AP = this.held;
        for (let fP = qR.gb; fP + qR.hb <= RP.length; fP += qR.hb) {
          for (let PP = fP; PP < fP + qR.hb; PP++) AP.push(RP[PP]);
          AP.push(PP)
        }
        if (JP || !(AP.length < vS)) {
          for (let JP = 0; JP < AP.length; JP += jS) this.feed(JP, PP);
          AP.length = 0, JP && this.log.frame(PP)
        }
      }
      feed(PP, JP) {
        var RP;
        const AP = this.held,
          fP = (0, gS.d)(AP[PP + 1], AP[PP + 2], AP[PP + 3]),
          sP = AP[PP + 4],
          SP = AP[PP + qR.hb];
        switch (AP[PP]) {
          case qR.Ib.Edit:
            this.log.edit(fP, SP);
            break;
          case qR.Ib.Sent:
            this.latest.set(fP, sP), this.log.sent(fP, sP, AP[PP + 5], AP[PP + 6], AP[PP + 7], null !== (RP = this.unshown.get(fP)) && void 0 !== RP ? RP : gS.c, SP);
            break;
          case qR.Ib.Done: {
            this.log.received(sP, AP[PP + 5] / 1e3, SP);
            const JP = this.unshown.get(fP);
            void 0 === JP ? this.unshown.set(fP, [sP]) : JP.push(sP);
            break
          }
          case qR.Ib.Failed: {
            const PP = this.latest.get(fP);
            void 0 !== PP && PP !== sP ? this.log.reassign(fP, sP, PP) : this.log.failed(sP), this.ended(fP, sP);
            break
          }
          case qR.Ib.Shown:
            this.log.applied(fP, sP, JP), this.ended(fP, sP);
            break;
          case qR.Ib.Replaced:
            this.log.reassign(fP, sP, AP[PP + 5]), this.ended(fP, sP);
            break;
          case qR.Ib.Emptied:
            this.log.emptied(fP, JP);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${AP[PP]}`)
        }
      }
      ended(PP, JP) {
        this.latest.get(PP) === JP && this.latest.delete(PP);
        const RP = this.unshown.get(PP);
        if (void 0 === RP) return;
        const AP = RP.indexOf(JP);
        AP >= 0 && RP.splice(AP, 1), 0 === RP.length && this.unshown.delete(PP)
      }
    }
    let zS = null;
    var pS = RP(5390),
      xS = RP(43935);
    const LS = "its script failed",
      HS = "the block and item tables did not load",
      ZS = new Uint8Array(0);
    class nS {
      constructor(PP) {
        this.options = PP, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== PP.module ? PP.write(0, kR.Rd.WorldgenStarted, 0, 0, ZS) : this.giveUp()
      }
      take(PP, JP) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (PP === kR.Ud.WorldgenSeed) {
            const PP = 0 === JP.byteLength ? null : this.options.decodeSettings(JP);
            null === PP ? this.release() : function(PP, JP) {
              if ((null === PP || void 0 === PP ? void 0 : PP.byteLength) !== JP.byteLength) return !1;
              for (let RP = 0; RP < PP.byteLength; RP++)
                if (PP[RP] !== JP[RP]) return !1;
              return !0
            }(this.seed, JP) || (this.seed = JP.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: PP
            }, []), null !== PP ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (PP === kR.Ud.Generate) {
          var RP;
          const PP = new DataView(JP.buffer, JP.byteOffset, kR.Nd),
            AP = null !== (RP = this.pool.pop()) && void 0 !== RP ? RP : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: PP.getUint32(0, !0),
            x: PP.getInt32(4, !0),
            y: PP.getInt32(8, !0),
            z: PP.getInt32(12, !0),
            bytes: AP
          }, [AP])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, kR.Rd.WorldgenStarted, 0, 0, ZS)))
      }
      stop() {
        var PP;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (PP = this.worker) || void 0 === PP || PP.terminate(), this.worker = null
      }
      post(PP, JP) {
        var RP;
        null !== this.held ? this.held.push({
          message: PP,
          transfer: JP
        }) : null === (RP = this.worker) || void 0 === RP || RP.postMessage(PP, JP)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var PP, JP, RP;
        this.endWatch(), null === (PP = this.worker) || void 0 === PP || PP.terminate(), this.worker = null, null === (JP = (RP = this.options).onMemoryGone) || void 0 === JP || JP.call(RP)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((PP => {
          this.createWorker = PP, this.wanted && this.start()
        }), (PP => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(PP))
        })))
      }
      start() {
        const {
          module: PP
        } = this.options, JP = this.createWorker;
        if (this.gone || null === PP || null === JP) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let RP;
        this.startsWithoutResult++;
        try {
          RP = JP()
        } catch (fP) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", fP), this.lastLoss = `it did not start (${String(fP)})`, void this.start()
        }
        this.worker = RP, RP.onmessage = PP => {
          let {
            data: JP
          } = PP;
          this.worker === RP && this.onReply(RP, JP)
        }, RP.onerror = PP => {
          PP.preventDefault(), this.worker === RP && this.lose(PP.message || LS)
        };
        try {
          RP.postMessage({
            type: "start",
            module: PP,
            hg: AP.d.hg
          })
        } catch (fP) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", fP), this.lastLoss = `it could not be sent the module (${String(fP)})`, RP.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Is.h(Is.f, (PP => {
          this.lose((0, Is.j)(PP), (() => {
            this.options.onStartTimeout(PP)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(PP, JP) {
        switch (JP.type) {
          case "started": {
            this.endWatch();
            const JP = this.held;
            if (null === JP) {
              this.coreWaits = !1, this.options.write(0, kR.Rd.WorldgenStarted, 0, 0, ZS);
              break
            }
            this.held = null;
            for (const {
                message: RP,
                transfer: AP
              }
              of JP) PP.postMessage(RP, AP);
            break
          }
          case "lost":
            this.lose(JP.reason);
            break;
          case "memory":
            var RP, AP;
            null === (RP = (AP = this.options).onMemoryStats) || void 0 === RP || RP.call(AP, JP.stats);
            break;
          case "result":
            this.generated = !0, JP.status !== kR.sb.Trapped && (this.startsWithoutResult = 0), this.options.write(JP.ticket, kR.Rd.WorldgenResult, JP.status, JP.workerUs, new Uint8Array(JP.bytes, 0, JP.len)), this.recycle(JP.bytes), JP.spare && this.recycle(JP.spare)
        }
      }
      lose(PP, JP) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${PP}`), this.lastLoss = PP, this.endWorker(), this.gone || (JP ? JP() : this.options.onWorkerLost(PP, this.generated), this.dropHeld(), this.held = null, this.options.write(0, kR.Rd.WorldgenLost, kR.Wd.Lost, 0, ZS), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, kR.Rd.WorldgenLost, kR.Wd.Gone, 0, ZS)
      }
      endWatch() {
        var PP;
        null === (PP = this.watch) || void 0 === PP || PP.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: PP
            }
            of this.held) "generate" === PP.type && this.recycle(PP.bytes);
          this.held.length = 0
        }
      }
      recycle(PP) {
        this.pool.length < 16 && PP.byteLength > 0 && PP.byteLength <= 16384 && this.pool.push(PP)
      }
    }
    var DS = RP(41645),
      TS = RP(55),
      hS = RP(3068),
      aS = RP(45190),
      YS = RP(45374),
      iS = RP(39770),
      WS = RP(41636);
    const mS = (PP, JP) => PP.includes(JP),
      OS = PP => {
        try {
          return PP()
        } catch {
          return !1
        }
      },
      rS = -1,
      XS = PP => {
        try {
          return PP()
        } catch {
          return rS
        }
      };

    function oS(PP, JP) {
      return {
        probe: (RP, AP, fP) => {
          try {
            return ((RP, AP, fP) => {
              switch (RP) {
                case kR.nc.StackCheck:
                  return JP.stackCheck() ? 1 : 0;
                case kR.nc.ConfirmMesh:
                  return JP.confirmMesh();
                case kR.nc.IndexPassReplaced:
                  return JP.indexPassReplaced() ? 1 : 0;
                case kR.nc.ProductSubChanged:
                  return JP.productSubChanged() ? 1 : 0;
                case kR.nc.RenderStatus:
                  return JP.eG();
                case kR.nc.Held:
                  return JP.held();
                case kR.nc.PlayerKilledSubs:
                  return JP.playerKilledSubs();
                case kR.$: {
                  const RP = JP.getComplete();
                  return null === RP ? 0 : (0, Ps.r)(Ps.C, Ps.lb, [RP, new Ps.e((0, Ps.K)(PP()), AP, fP)]).written
                }
                default:
                  return 0
              }
            })(RP, AP, fP)
          } catch {
            return kR.fc
          }
        }
      }
    }
    class NS {
      constructor(PP) {
        this.write = PP, this.flagsWritten = 0, this.written = (0, Ps.s)(null)
      }
      cg(PP) {
        let {
          flags: JP,
          values: RP
        } = PP;
        for (let AP = 0; AP < RP.length; AP++) this.value(RP[AP][0], RP[AP][1]);
        this.setFlags(JP | kR.c.Ready)
      }
      value(PP, JP) {
        this.written[PP] !== JP && this.write(PP, JP, 0) && (this.written[PP] = JP)
      }
      setFlags(PP) {
        const JP = PP & ~this.flagsWritten;
        0 !== JP && this.write(kR.e.Flags, JP, JP) && (this.flagsWritten |= JP)
      }
      originStackHit() {
        return this.write(kR.e.Flags, kR.c.OriginStackHit, kR.c.OriginStackHit)
      }
    }
    const cS = {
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
      FS = 1e3;
    let kS;
    const qS = ["length", 0, 3, 2, 1, !1, void 0, null, "v", "c3RhY2", "cw==", 197, 60, "s=", 89, 1e5, !0, "h", "string", "stack", "name", "a", 180, "b", 5, 7, 4, 45, 194, "c", 222, 113, 98, 151, "d", 124, 149, 154, 1023, 107, 102, 65536, 195, 10, 55296, 56320, 6, 12, 63, 128, 137, 192, "Invalid byte index", 255, 224, "e", 23, 31, "Invalid continuation byte", 240, 15, "g", 18, 223, 16, 8, "ZjN_4n", "G", 512, 202, "012345", 225, "f", 201, 71, 144, 56319, 57343, 65535, 216, 173, 24, 80, 32, 19, 64, 138, 117, 219, 169, 146, "s", 1e3, "expire", "=", ";", ";path=", "/", "q", "5", 65, 26, 131, "functi", "on", "Q", "r", 66, 236, ")", 199, 64512, "Lone s", "urroga", "te U+", " is no", "t a sc", "alar v", "alue", 4294967168, 4294965248, 4294901760, 4292870144, 76, 189, 100, 2048, 248, 1114111, "Invalid UTF-8 detected", 135, "3.0.0", "undefi", "ned", "6", "O", 20, 37, "protot", "ype", "decode", "4", "I=", "eTR5bm", "o", "t", "u", "H", "Ad", "chEven", "dispat", "now", 228, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "hb", "m", "None", 11, 97, 158, 13, "En", "tOverw", "ritten", "plete", "p"];

    function eS() {}

    function dS() {
      dS = function() {}
    }
    kS = function(PP) {
      let JP = arguments[qS[0]] > qS[4] && arguments[qS[4]] !== qS[6] ? arguments[qS[4]] : () => qS[7],
        RP = arguments[qS[0]] > qS[3] && arguments[qS[3]] !== qS[6] ? arguments[qS[3]] : qS[7],
        AP = arguments[qS[0]] > qS[2] && arguments[qS[2]] !== qS[6] ? arguments[qS[2]] : "";
      const fP = window,
        sP = (0, Ps[qS[8]])("RXJyb3" + qS[142]),
        SP = (0, Ps[qS[8]])(qS[9] + qS[13]),
        GP = (0, Ps[qS[8]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        wP = (0, Ps[qS[8]])(qS[9] + "tUcmFjZUxpbWl0"),
        IP = (0, Ps[qS[8]])("bmF0aXZl"),
        gP = [(0, Ps[qS[8]])("bWFpbi5qcw=="), (0, Ps[qS[8]])("aW5kZXguanM="), (0, Ps[qS[8]])("dXNlcnNjcmlwdA=="), (0, Ps[qS[8]])("Y29udGVudC5q" + qS[10]), (0, Ps[qS[8]])("b3B0aW9ucy5q" + qS[10]), (0, Ps[qS[8]])("cG9wdXAuanM="), (0, Ps[qS[8]])("LnVzZXIuanM="), (0, Ps[qS[8]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        jP = function(PP) {
          let JP = arguments[qS[0]] > qS[4] && arguments[qS[4]] !== qS[6] ? arguments[qS[4]] : qS[5];
          const RP = fP[sP],
            AP = RP;
          try {
            function pP(...PP) {
              PP[qS[0]] = qS[1]
            }
            "X0obsX" in eS && pP(), AP[wP] < qS[15] && (AP[wP] = qS[15])
          } catch {
            return qS[7]
          }
          let lP = "string" === typeof(IP = (new RP)[SP]) ? IP : `${IP}`;
          var IP;
          const jP = {},
            vP = AP[GP];
          if (typeof vP === qS[103] + qS[104]) {
            function xP(...PP) {
              function JP(...PP) {
                if (PP[qS[0]] = qS[4], !PP[qS[1]]) return -qS[4];
                const RP = JP(PP[qS[1]].left),
                  AP = JP(PP[qS[1]].right),
                  fP = Math.abs(RP - AP);
                if (RP === 1 / 0 || AP === 1 / 0 || fP > qS[4]) return 1 / 0;
                return Math.max(RP, AP) + qS[4]
              }
              PP[qS[0]] = qS[1], window.__GLOBAL__HELPERS__ = {
                buildCharacterMap: function(PP) {
                  const JP = {};
                  for (let RP of PP.replace(/[^w]/g, "").toLowerCase()) JP[RP] = JP[RP] + qS[4] || qS[4];
                  return JP
                },
                isAnagrams: function(...PP) {
                  PP[qS[0]] = qS[3];
                  const JP = buildCharMap(PP[qS[1]]),
                    RP = buildCharMap(PP[qS[4]]);
                  for (let AP in JP)
                    if (JP[AP] !== RP[AP]) return qS[5];
                  return Object.keys(JP).length !== Object.keys(RP).length ? qS[5] : qS[16]
                },
                isBalanced: function(PP) {
                  return JP(PP) !== 1 / 0
                },
                getHeightBalanced: JP
              }
            }
            "ZrPxr0x" in eS && xP(), (0, Ps[qS[106]])(vP, RP, [jP])
          }
          let yP = jP[SP];
          JP && (lP = (0, TS[qS[17]])(lP), typeof yP === qS[18] && (yP = (0, TS[qS[17]])(yP)));
          const zP = PP ? gP[qS[0]] : gP[qS[0]] - qS[4];
          for (let LP = qS[1]; LP < zP; LP++) {
            function HP() {
              console.log((function(PP) {
                var JP, RP, AP, fP, sP = PP.length;
                for (dS(JP = [], RP = qS[1]), AP = qS[1]; AP < sP; AP++) JP.push(AP !== qS[1] && PP[AP] > PP[AP - qS[4]] ? JP[AP - qS[4]] + qS[4] : qS[4]);
                for (fP = sP - qS[4]; fP >= qS[1]; fP--) fP !== sP - qS[4] && PP[fP] > PP[fP + qS[4]] && (JP[fP] = Math.max(JP[fP], JP[fP + qS[4]] + qS[4])), RP += JP[fP];
                return RP
              }))
            }
            if ("AwajvP" + qS[99] in eS && HP(), mS(lP, gP[LP])) return {
              [qS[19]]: lP,
              [qS[20]]: gP[LP]
            };
            if (typeof yP === qS[18] && mS(yP, gP[LP])) return {
              [qS[19]]: yP,
              [qS[20]]: gP[LP]
            }
          }
          return qS[7]
        },
        vP = function(PP) {
          return jP(PP, arguments[qS[0]] > qS[4] && arguments[qS[4]] !== qS[6] ? arguments[qS[4]] : qS[5]) !== qS[7]
        };
      let yP = qS[7],
        zP = qS[7],
        pP = qS[7],
        xP = qS[7],
        LP = qS[7],
        HP = qS[7];
      const ZP = (...PP) => {
        PP[qS[0]] = qS[4], "Liaj9X" in eS && function(...PP) {
          dS(PP[qS[0]] = qS[1], PP[-qS[27]] = function(...JP) {
            return dS(JP[qS[0]] = qS[3], JP[qS[21]] = [], JP[-qS[22]] = JP[qS[1]].length, JP[qS[1]].sort(((PP, JP) => PP - JP)), PP[qS[23]](JP[qS[21]], [], qS[1], JP[-qS[22]], JP[qS[1]], JP[qS[4]])), JP[qS[21]]
          }, PP[qS[23]] = function(...JP) {
            if (dS(JP[qS[0]] = qS[46], JP[qS[21]] = qS[7]), !(JP[qS[24]] < qS[1])) {
              if (JP[qS[24]] === qS[1]) return JP[qS[1]].push(JP[qS[4]]);
              for (JP[qS[25]] = JP[qS[3]]; JP[qS[25]] < JP[qS[2]] && !(JP[qS[26]][JP[qS[25]]] > JP[qS[24]]); JP[qS[25]]++) JP[qS[25]] > JP[qS[3]] && JP[qS[26]][JP[qS[25]]] === JP[qS[26]][JP[qS[25]] - qS[4]] || dS(JP[qS[21]] = Array.from(JP[qS[4]]), JP[qS[21]].push(JP[qS[26]][JP[qS[25]]]), PP[qS[23]](JP[qS[1]], JP[qS[21]], JP[qS[25]] + qS[4], JP[qS[2]], JP[qS[26]], JP[qS[24]] - JP[qS[26]][JP[qS[25]]]))
            }
          }, console.log(PP[-qS[27]]))
        }();
        try {
          function JP(...PP) {
            dS(PP[qS[0]] = qS[1], PP[qS[30]] = function(...PP) {
              for (dS(PP[qS[0]] = qS[4], PP[qS[21]] = PP[qS[1]].length, PP[-qS[11]] = [], PP[qS[29]] = qS[1], PP[qS[26]] = qS[1], PP[qS[1]].sort(((PP, JP) => PP - JP))), PP[qS[28]] = qS[1]; PP[qS[28]] < PP[qS[21]]; PP[qS[28]]++)
                if (!(PP[qS[28]] > qS[1] && PP[qS[1]][PP[qS[28]]] === PP[qS[1]][PP[qS[28]] - qS[4]]))
                  for (dS(PP[qS[29]] = PP[qS[28]] + qS[4], PP[qS[26]] = PP[qS[21]] - qS[4]); PP[qS[29]] < PP[qS[26]];)
                    if (PP[qS[1]][PP[qS[28]]] + PP[qS[1]][PP[qS[29]]] + PP[qS[1]][PP[qS[26]]] < qS[1]) PP[qS[29]]++;
                    else if (PP[qS[1]][PP[qS[28]]] + PP[qS[1]][PP[qS[29]]] + PP[qS[1]][PP[qS[26]]] > qS[1]) PP[qS[26]]--;
              else {
                for (PP[-qS[11]].push([PP[qS[1]][PP[qS[28]]], PP[qS[1]][PP[qS[29]]], PP[qS[1]][PP[qS[26]]]]); PP[qS[29]] < PP[qS[26]] && PP[qS[1]][PP[qS[29]]] === PP[qS[1]][PP[qS[29]] + qS[4]];) PP[qS[29]]++;
                for (; PP[qS[29]] < PP[qS[26]] && PP[qS[1]][PP[qS[26]]] === PP[qS[1]][PP[qS[26]] - qS[4]];) PP[qS[26]]--;
                dS(PP[qS[29]]++, PP[qS[26]]--)
              }
              return PP[-qS[11]]
            }, console.log(PP[qS[30]]))
          }
          return "r2KD8t" in eS && JP(), PP[qS[1]]()
        } catch {
          return qS[16]
        }
      };
      let nP = qS[5];
      const DP = (...PP) => {
          if (PP[qS[0]] = qS[1], "DxPxZ4" in eS && function(...PP) {
              dS(PP[qS[0]] = qS[1], PP[qS[21]] = function(...JP) {
                return dS(JP[qS[0]] = qS[4], JP[-qS[31]] = []), (JP[qS[1]] === qS[4] || JP[qS[1]] >= qS[26]) && PP[-qS[32]](JP[-qS[31]], [], JP[qS[1]], qS[1]), JP[-qS[31]]
              }, PP[-qS[32]] = function(...JP) {
                for (JP[qS[0]] = qS[26], JP[qS[21]] = JP[qS[2]]; JP[qS[21]] < JP[qS[3]]; JP[qS[21]]++) {
                  if (JP[qS[4]].length !== JP[qS[21]]) return;
                  for (JP[-qS[33]] = qS[1]; JP[-qS[33]] < JP[qS[3]]; JP[-qS[33]]++) PP[qS[30]](JP[qS[4]], [JP[qS[21]], JP[-qS[33]]]) && (dS(JP[qS[4]].push([JP[qS[21]], JP[-qS[33]]]), PP[-qS[32]](JP[qS[1]], JP[qS[4]], JP[qS[3]], JP[qS[21]] + qS[4])), JP[qS[4]].length === JP[qS[3]] && JP[qS[1]].push(PP[qS[34]](JP[qS[4]])), JP[qS[4]].pop())
                }
              }, PP[qS[34]] = function(...PP) {
                for (dS(PP[qS[0]] = qS[4], PP[qS[4]] = [], PP[qS[35]] = PP[qS[1]].length), PP[qS[29]] = qS[1]; PP[qS[29]] < PP[qS[35]]; PP[qS[29]]++)
                  for (PP[qS[4]][PP[qS[29]]] = "", PP[-qS[36]] = qS[1]; PP[-qS[36]] < PP[qS[35]]; PP[-qS[36]]++) PP[qS[4]][PP[qS[29]]] += PP[qS[1]][PP[qS[29]]][qS[4]] === PP[-qS[36]] ? qS[105] : ".";
                return PP[qS[4]]
              }, PP[qS[30]] = function(...PP) {
                for (dS(PP[qS[0]] = qS[3], PP[qS[21]] = PP[qS[1]].length), PP[qS[2]] = qS[1]; PP[qS[2]] < PP[qS[21]]; PP[qS[2]]++) {
                  if (PP[qS[1]][PP[qS[2]]][qS[1]] === PP[qS[4]][qS[1]] || PP[qS[1]][PP[qS[2]]][qS[4]] === PP[qS[4]][qS[4]]) return qS[5];
                  if (Math.abs((PP[qS[1]][PP[qS[2]]][qS[1]] - PP[qS[4]][qS[1]]) / (PP[qS[1]][PP[qS[2]]][qS[4]] - PP[qS[4]][qS[4]])) === qS[4]) return qS[5]
                }
                return qS[16]
              }, console.log(PP[qS[21]]))
            }(), !nP && (0, Ps.y)()) {
            function JP() {
              ! function(...PP) {
                function JP(...PP) {
                  for (dS(PP[qS[0]] = qS[4], PP[-qS[37]] = [], PP[qS[23]] = qS[1], PP[qS[2]] = PP[qS[1]].length, PP[qS[26]] = qS[6], PP[qS[24]] = qS[6]); PP[qS[23]] < PP[qS[2]];) dS(PP[qS[26]] = PP[qS[1]].charCodeAt(PP[qS[23]]++), PP[qS[26]] >= qS[44] && PP[qS[26]] <= qS[76] && PP[qS[23]] < PP[qS[2]] ? (PP[qS[24]] = PP[qS[1]].charCodeAt(PP[qS[23]]++), (PP[qS[24]] & qS[111]) == qS[45] ? PP[-qS[37]].push(((PP[qS[26]] & qS[38]) << qS[43]) + (PP[qS[24]] & qS[38]) + qS[41]) : (PP[-qS[37]].push(PP[qS[26]]), PP[qS[23]]--)) : PP[-qS[37]].push(PP[qS[26]]));
                  return PP[-qS[37]]
                }

                function RP(...PP) {
                  if (PP[qS[0]] = qS[4], PP[qS[1]] >= qS[44] && PP[qS[1]] <= qS[77]) throw Error(qS[112] + qS[113] + qS[114] + PP[qS[1]].toString(qS[64]).toUpperCase() + (qS[115] + qS[116] + qS[117] + qS[118]))
                }

                function AP(...JP) {
                  return JP[qS[0]] = qS[3], PP[-qS[42]](JP[qS[1]] >> JP[qS[4]] & qS[48] | qS[49])
                }

                function fP(...JP) {
                  return JP[qS[0]] = qS[4], (JP[qS[1]] & qS[119]) == qS[1] ? PP[-qS[42]](JP[qS[1]]) : (JP[qS[4]] = "", (JP[qS[1]] & qS[120]) == qS[1] ? JP[qS[4]] = PP[-qS[42]](JP[qS[1]] >> qS[46] & qS[57] | qS[51]) : (JP[qS[1]] & qS[121]) == qS[1] ? dS(RP(JP[qS[1]]), JP[qS[4]] = PP[-qS[42]](JP[qS[1]] >> qS[47] & qS[60] | qS[54]), JP[qS[4]] += AP(JP[qS[1]], qS[46])) : (JP[qS[1]] & qS[122]) == qS[1] && dS(JP[qS[4]] = PP[-qS[42]](JP[qS[1]] >> qS[62] & qS[25] | qS[59]), JP[qS[4]] += AP(JP[qS[1]], qS[47]), JP[qS[4]] += AP(JP[qS[1]], qS[46])), JP[qS[4]] += PP[-qS[42]](JP[qS[1]] & qS[48] | qS[49]), JP[qS[4]])
                }

                function sP(...JP) {
                  if (JP[qS[0]] = qS[1], PP[qS[50]] >= PP[qS[29]]) throw Error(qS[52]);
                  if (dS(JP[qS[21]] = PP[qS[34]][PP[qS[50]]] & qS[53], PP[qS[50]]++), (JP[qS[21]] & qS[51]) == qS[49]) return JP[qS[21]] & qS[48];
                  throw Error(qS[58])
                }

                function SP(...JP) {
                  if (dS(JP[qS[0]] = qS[1], JP[qS[28]] = qS[6], JP[qS[55]] = qS[6], JP[qS[3]] = qS[6], JP[qS[61]] = qS[6], JP[-qS[56]] = qS[6]), PP[qS[50]] > PP[qS[29]]) throw Error(qS[52]);
                  if (PP[qS[50]] == PP[qS[29]]) return qS[5];
                  if (dS(JP[qS[28]] = PP[qS[34]][PP[qS[50]]] & qS[53], PP[qS[50]]++), (JP[qS[28]] & qS[49]) == qS[1]) return JP[qS[28]];
                  if ((JP[qS[28]] & qS[54]) == qS[51]) {
                    if (dS(JP[qS[55]] = sP(), JP[-qS[56]] = (JP[qS[28]] & qS[57]) << qS[46] | JP[qS[55]]), JP[-qS[56]] >= qS[49]) return JP[-qS[56]];
                    throw Error(qS[58])
                  }
                  if ((JP[qS[28]] & qS[59]) == qS[54]) {
                    if (dS(JP[qS[55]] = sP(), JP[qS[3]] = sP(), JP[-qS[56]] = (JP[qS[28]] & qS[60]) << qS[47] | JP[qS[55]] << qS[46] | JP[qS[3]]), JP[-qS[56]] >= qS[126]) return RP(JP[-qS[56]]), JP[-qS[56]];
                    throw Error(qS[58])
                  }
                  if ((JP[qS[28]] & qS[127]) == qS[59] && (dS(JP[qS[55]] = sP(), JP[qS[3]] = sP(), JP[qS[61]] = sP(), JP[-qS[56]] = (JP[qS[28]] & qS[25]) << qS[62] | JP[qS[55]] << qS[47] | JP[qS[3]] << qS[46] | JP[qS[61]]), JP[-qS[56]] >= qS[41] && JP[-qS[56]] <= qS[128])) return JP[-qS[56]];
                  throw Error(qS[129])
                }
                dS(PP[qS[0]] = qS[4], PP[-qS[42]] = String.fromCharCode), dS(PP[qS[34]] = qS[6], PP[qS[29]] = qS[6], PP[qS[50]] = qS[6]), dS(PP[qS[1]].version = qS[131], PP[qS[1]].encode = function(PP) {
                  var RP, AP, sP, SP, GP = JP(PP);
                  for (dS(RP = GP.length, AP = -qS[4], sP = void 0, SP = ""); ++AP < RP;) dS(sP = GP[AP], SP += fP(sP));
                  return SP
                }, PP[qS[1]].decode = function(...RP) {
                  for (dS(RP[qS[0]] = qS[4], PP[qS[34]] = JP(RP[qS[1]]), PP[qS[29]] = PP[qS[34]].length, PP[qS[50]] = qS[1], RP[qS[63]] = [], RP[qS[3]] = qS[6]);
                    (RP[qS[3]] = SP()) !== qS[5];) RP[qS[63]].push(RP[qS[3]]);
                  return function(...JP) {
                    for (dS(JP[qS[0]] = qS[4], JP[-qS[39]] = JP[qS[1]].length, JP[qS[3]] = -qS[4], JP[qS[40]] = qS[6], JP[qS[26]] = ""); ++JP[qS[3]] < JP[-qS[39]];) JP[qS[40]] = JP[qS[1]][JP[qS[3]]], JP[qS[40]] > qS[78] && dS(JP[qS[40]] -= qS[41], JP[qS[26]] += PP[-qS[42]](JP[qS[40]] >>> qS[43] & qS[38] | qS[44]), JP[qS[40]] = qS[45] | JP[qS[40]] & qS[38]), JP[qS[26]] += PP[-qS[42]](JP[qS[40]]);
                    return JP[qS[26]]
                  }(RP[qS[63]])
                })
              }(typeof exports === qS[132] + qS[133] ? this.utf8 = {} : exports)
            }
            "WAjSkO" in eS && JP(), nP = qS[16]
          }
        },
        TP = (...PP) => {
          PP[qS[0]] = qS[4];
          try {
            return PP[qS[1]]()
          } catch {
            return qS[6]
          }
        },
        hP = PP => {
          "NcF2p6" in eS && function(...PP) {
            dS(PP[qS[0]] = qS[1], PP[-qS[88]] = function(...PP) {
              function JP(...PP) {
                return PP[qS[0]] = qS[4], GP(sP(IP(PP[qS[1]])))
              }

              function RP(...PP) {
                return PP[qS[0]] = qS[3], GP(SP(IP(PP[qS[1]]), IP(PP[qS[4]])))
              }

              function AP(...PP) {
                return PP[qS[0]] = qS[3], lP(SP(IP(PP[qS[1]]), IP(PP[qS[4]])))
              }

              function fP(PP, JP, RP) {
                return wP(SP(IP(PP), IP(JP)), RP)
              }

              function sP(...PP) {
                return PP[qS[0]] = qS[4], jP(nP(gP(PP[qS[1]]), PP[qS[1]].length * qS[65]))
              }

              function SP(PP, JP) {
                var RP, AP, fP = gP(PP);
                fP.length > qS[64] && (fP = nP(fP, PP.length * qS[65]));
                var sP = Array(qS[64]),
                  SP = Array(qS[64]);
                for (RP = qS[1]; RP < qS[64]; RP++) dS(sP[RP] = 909522486 ^ fP[RP], SP[RP] = 1549556828 ^ fP[RP]);
                return AP = nP(sP.concat(gP(JP)), qS[68] + JP.length * qS[65]), jP(nP(SP.concat(AP), function(...PP) {
                  if (PP[qS[0]] = qS[2], PP[qS[1]] === qS[66] + qS[67]) return PP[qS[4]] + PP[qS[3]]
                }(qS[66] + qS[67], qS[68], 256)))
              }

              function GP(JP) {
                var RP, AP, fP, sP;
                try {
                  PP[-qS[69]]
                } catch (SP) {
                  PP[-qS[69]] = qS[1]
                }
                for (dS(RP = PP[-qS[69]] ? qS[70] + "6789ABCDEF" : qS[70] + "6789abcdef", AP = "", fP = void 0), sP = qS[1]; sP < JP.length; sP++) dS(fP = JP.charCodeAt(sP), AP += RP.charAt(fP >>> qS[26] & qS[60]) + RP.charAt(fP & qS[60]));
                return AP
              }

              function lP(...JP) {
                JP[qS[0]] = qS[4];
                try {
                  PP[qS[23]]
                } catch (RP) {
                  PP[qS[23]] = ""
                }
                for (dS(JP[qS[73]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", JP[qS[3]] = "", JP[qS[29]] = JP[qS[1]].length), JP[qS[71]] = qS[1]; JP[qS[71]] < JP[qS[29]]; JP[qS[71]] += qS[2])
                  for (JP[qS[24]] = JP[qS[1]].charCodeAt(JP[qS[71]]) << qS[64] | (JP[qS[71]] + qS[4] < JP[qS[29]] ? JP[qS[1]].charCodeAt(JP[qS[71]] + qS[4]) << qS[65] : qS[1]) | (JP[qS[71]] + qS[3] < JP[qS[29]] ? JP[qS[1]].charCodeAt(JP[qS[71]] + qS[3]) : qS[1]), JP[qS[72]] = qS[1]; JP[qS[72]] < qS[26]; JP[qS[72]]++) JP[qS[71]] * qS[65] + JP[qS[72]] * qS[46] > JP[qS[1]].length * qS[65] ? JP[qS[3]] += PP[qS[23]] : JP[qS[3]] += JP[qS[73]].charAt(JP[qS[24]] >>> qS[46] * (qS[2] - JP[qS[72]]) & qS[48]);
                return JP[qS[3]]
              }

              function wP(...PP) {
                var JP, RP, AP, fP;
                for (dS(PP[qS[0]] = qS[3], PP[qS[21]] = PP[qS[4]].length, PP[qS[2]] = Array()), PP[qS[29]] = Array(Math.ceil(PP[qS[1]].length / qS[3])), JP = qS[1]; JP < PP[qS[29]].length; JP++) PP[qS[29]][JP] = PP[qS[1]].charCodeAt(JP * qS[3]) << qS[65] | PP[qS[1]].charCodeAt(JP * qS[3] + qS[4]);
                for (; PP[qS[29]].length > qS[1];) {
                  for (dS(fP = Array(), AP = qS[1]), JP = qS[1]; JP < PP[qS[29]].length; JP++) dS(AP = (AP << qS[64]) + PP[qS[29]][JP], RP = Math.floor(AP / PP[qS[21]]), AP -= RP * PP[qS[21]]), (fP.length > qS[1] || RP > qS[1]) && (fP[fP.length] = RP);
                  dS(PP[qS[2]][PP[qS[2]].length] = AP, PP[qS[29]] = fP)
                }
                for (PP[-qS[74]] = "", JP = PP[qS[2]].length - qS[4]; JP >= qS[1]; JP--) PP[-qS[74]] += PP[qS[4]].charAt(PP[qS[2]][JP]);
                for (PP[qS[55]] = Math.ceil(PP[qS[1]].length * qS[65] / (Math.log(PP[qS[4]].length) / Math.log(qS[3]))), JP = PP[-qS[74]].length; JP < PP[qS[55]]; JP++) PP[-qS[74]] = PP[qS[4]][qS[1]] + PP[-qS[74]];
                return PP[-qS[74]]
              }

              function IP(...PP) {
                var JP, RP;
                for (dS(PP[qS[0]] = qS[4], PP[qS[4]] = "", PP[-qS[75]] = -qS[4]); ++PP[-qS[75]] < PP[qS[1]].length;) dS(JP = PP[qS[1]].charCodeAt(PP[-qS[75]]), RP = PP[-qS[75]] + qS[4] < PP[qS[1]].length ? PP[qS[1]].charCodeAt(PP[-qS[75]] + qS[4]) : qS[1]), qS[44] <= JP && JP <= qS[76] && qS[45] <= RP && RP <= qS[77] && dS(JP = qS[41] + ((JP & qS[38]) << qS[43]) + (RP & qS[38]), PP[-qS[75]]++), JP <= 127 ? PP[qS[4]] += String.fromCharCode(JP) : JP <= 2047 ? PP[qS[4]] += String.fromCharCode(qS[51] | JP >>> qS[46] & qS[57], qS[49] | JP & qS[48]) : JP <= qS[78] ? PP[qS[4]] += String.fromCharCode(qS[54] | JP >>> qS[47] & qS[60], qS[49] | JP >>> qS[46] & qS[48], qS[49] | JP & qS[48]) : JP <= 2097151 && (PP[qS[4]] += String.fromCharCode(qS[59] | JP >>> qS[62] & qS[25], qS[49] | JP >>> qS[47] & qS[48], qS[49] | JP >>> qS[46] & qS[48], qS[49] | JP & qS[48]));
                return PP[qS[4]]
              }

              function gP(...PP) {
                for (dS(PP[qS[0]] = qS[4], PP[qS[80]] = Array(PP[qS[1]].length >> qS[3])), PP[qS[3]] = qS[1]; PP[qS[3]] < PP[qS[80]].length; PP[qS[3]]++) PP[qS[80]][PP[qS[3]]] = qS[1];
                for (PP[qS[3]] = qS[1]; PP[qS[3]] < PP[qS[1]].length * qS[65]; PP[qS[3]] += qS[65]) PP[qS[80]][PP[qS[3]] >> qS[24]] |= (PP[qS[1]].charCodeAt(PP[qS[3]] / qS[65]) & qS[53]) << qS[81] - PP[qS[3]] % qS[83];
                return PP[qS[80]]
              }

              function jP(...PP) {
                for (dS(PP[qS[0]] = qS[4], PP[qS[21]] = ""), PP[-qS[82]] = qS[1]; PP[-qS[82]] < PP[qS[1]].length * qS[83]; PP[-qS[82]] += qS[65]) PP[qS[21]] += String.fromCharCode(PP[qS[1]][PP[-qS[82]] >> qS[24]] >>> qS[81] - PP[-qS[82]] % qS[83] & qS[53]);
                return PP[qS[21]]
              }

              function vP(...PP) {
                return PP[qS[0]] = qS[3], PP[qS[1]] >>> PP[qS[4]] | PP[qS[1]] << qS[83] - PP[qS[4]]
              }

              function yP(...PP) {
                return PP[qS[0]] = qS[3], PP[qS[1]] >>> PP[qS[4]]
              }

              function zP(...PP) {
                return PP[qS[0]] = qS[2], PP[qS[1]] & PP[qS[4]] ^ ~PP[qS[1]] & PP[qS[3]]
              }

              function pP(...PP) {
                return PP[qS[0]] = qS[2], PP[qS[1]] & PP[qS[4]] ^ PP[qS[1]] & PP[qS[3]] ^ PP[qS[4]] & PP[qS[3]]
              }

              function xP(PP) {
                return vP(PP, qS[3]) ^ vP(PP, qS[167]) ^ vP(PP, 22)
              }

              function LP(...PP) {
                return PP[qS[0]] = qS[4], vP(PP[qS[1]], qS[46]) ^ vP(PP[qS[1]], qS[164]) ^ vP(PP[qS[1]], 25)
              }

              function HP(...PP) {
                return PP[qS[0]] = qS[4], vP(PP[qS[1]], qS[25]) ^ vP(PP[qS[1]], qS[62]) ^ yP(PP[qS[1]], qS[2])
              }

              function ZP(...PP) {
                return PP[qS[0]] = qS[4], vP(PP[qS[1]], 17) ^ vP(PP[qS[1]], qS[84]) ^ yP(PP[qS[1]], qS[43])
              }

              function nP(...JP) {
                var RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP;
                for (dS(JP[qS[0]] = qS[3], JP[-qS[86]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), JP[qS[2]] = new Array(qS[85])), dS(JP[qS[1]][JP[qS[4]] >> qS[24]] |= qS[49] << qS[81] - JP[qS[4]] % qS[83], JP[qS[1]][(JP[qS[4]] + qS[85] >> 9 << qS[26]) + qS[60]] = JP[qS[4]]), IP = qS[1]; IP < JP[qS[1]].length; IP += qS[64]) {
                  for (dS(RP = JP[-qS[86]][qS[1]], AP = JP[-qS[86]][qS[4]], fP = JP[-qS[86]][qS[3]], sP = JP[-qS[86]][qS[2]], SP = JP[-qS[86]][qS[26]], GP = JP[-qS[86]][qS[24]], lP = JP[-qS[86]][qS[46]], wP = JP[-qS[86]][qS[25]]), gP = qS[1]; gP < qS[85]; gP++) dS(JP[qS[2]][gP] = gP < qS[64] ? JP[qS[1]][gP + IP] : DP(DP(DP(ZP(JP[qS[2]][gP - qS[3]]), JP[qS[2]][gP - qS[25]]), HP(JP[qS[2]][gP - qS[60]])), JP[qS[2]][gP - qS[64]]), jP = DP(DP(DP(DP(wP, LP(SP)), zP(SP, GP, lP)), PP[-qS[87]][gP]), JP[qS[2]][gP]), vP = DP(xP(RP), pP(RP, AP, fP)), wP = lP, lP = GP, GP = SP, SP = DP(sP, jP), sP = fP, fP = AP, AP = RP, RP = DP(jP, vP));
                  dS(JP[-qS[86]][qS[1]] = DP(RP, JP[-qS[86]][qS[1]]), JP[-qS[86]][qS[4]] = DP(AP, JP[-qS[86]][qS[4]]), JP[-qS[86]][qS[3]] = DP(fP, JP[-qS[86]][qS[3]]), JP[-qS[86]][qS[2]] = DP(sP, JP[-qS[86]][qS[2]]), JP[-qS[86]][qS[26]] = DP(SP, JP[-qS[86]][qS[26]]), JP[-qS[86]][qS[24]] = DP(GP, JP[-qS[86]][qS[24]]), JP[-qS[86]][qS[46]] = DP(lP, JP[-qS[86]][qS[46]]), JP[-qS[86]][qS[25]] = DP(wP, JP[-qS[86]][qS[25]]))
                }
                return JP[-qS[86]]
              }

              function DP(...PP) {
                return dS(PP[qS[0]] = qS[3], PP[qS[3]] = (PP[qS[1]] & qS[78]) + (PP[qS[4]] & qS[78]), PP[qS[33]] = (PP[qS[1]] >> qS[64]) + (PP[qS[4]] >> qS[64]) + (PP[qS[3]] >> qS[64])), PP[qS[33]] << qS[64] | PP[qS[3]] & qS[78]
              }
              return dS(PP[qS[0]] = qS[1], PP[-qS[69]] = qS[1], PP[qS[23]] = ""), PP[-qS[87]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: JP,
                b64: AP,
                any: fP,
                hex_hmac: RP,
                b64_hmac: AP,
                any_hmac: fP
              }
            }(), console.log(PP[-qS[88]]))
          }();
          try {
            return PP(), qS[16]
          } catch {
            function JP(...PP) {
              dS(PP[qS[0]] = qS[1], PP[qS[47]] = function(...PP) {
                for (dS(PP[qS[0]] = qS[4], PP[qS[4]] = PP[qS[1]].length, PP[qS[23]] = [], PP[qS[90]] = qS[1]), PP[-qS[89]] = qS[1]; PP[-qS[89]] < PP[qS[4]]; PP[-qS[89]]++) PP[qS[23]].push(PP[-qS[89]] !== qS[1] && PP[qS[1]][PP[-qS[89]]] > PP[qS[1]][PP[-qS[89]] - qS[4]] ? PP[qS[23]][PP[-qS[89]] - qS[4]] + qS[4] : qS[4]);
                for (PP[qS[24]] = PP[qS[4]] - qS[4]; PP[qS[24]] >= qS[1]; PP[qS[24]]--) PP[qS[24]] !== PP[qS[4]] - qS[4] && PP[qS[1]][PP[qS[24]]] > PP[qS[1]][PP[qS[24]] + qS[4]] && (PP[qS[23]][PP[qS[24]]] = Math.max(PP[qS[23]][PP[qS[24]]], PP[qS[23]][PP[qS[24]] + qS[4]] + qS[4])), PP[qS[90]] += PP[qS[23]][PP[qS[24]]];
                return PP[qS[90]]
              }, console.log(PP[qS[47]]))
            }
            return "cntOja" in eS && JP(), qS[5]
          }
        },
        aP = (0, Ps[qS[8]])("a29qbzYzb25i"),
        YP = (0, Ps[qS[91]])(qS[7]);
      let iP = qS[7],
        WP = qS[5],
        mP = qS[5];
      const OP = (0, Ps[qS[91]])(qS[7]);
      let rP = qS[1];
      const XP = (0, Ps[qS[91]])(qS[7]);
      let oP = qS[1];
      const NP = (0, Ps[qS[91]])(qS[7]);
      let cP = qS[5],
        FP = qS[5];
      const kP = (...JP) => {
          if (JP[qS[0]] = qS[3], JP[qS[1]] === PP) return void(iP === qS[7] ? iP = typeof JP[qS[4]] === qS[158] ? JP[qS[4]] : -qS[4] : WP = qS[16]);
          const RP = YP[JP[qS[1]]];
          if (!JP[qS[4]]) return void(RP && (mP = qS[16]));
          if (JP[qS[1]] !== aP) return void(YP[JP[qS[1]]] = JP[qS[4]]);
          YP[JP[qS[1]]] = qS[16];
          const AP = typeof JP[qS[4]] === qS[18] ? JP[qS[4]] : "" + JP[qS[4]];
          if (!NP[AP])
            if ((0, DS[qS[145]])(AP)) FP = qS[16];
            else if ((0, DS[qS[146]])(AP)) {
            function fP(...PP) {
              PP[qS[0]] = qS[1]
            }
            "fgVVfM" in eS && fP(), rP < 8 ? dS(NP[AP] = qS[16], OP[rP++] = AP, cP ||= (0, DS[qS[98]])(AP)) : !cP && (0, DS[qS[98]])(AP) && dS(NP[AP] = qS[16], OP[8 - qS[4]] = AP, cP = qS[16])
          } else {
            function sP(...PP) {
              PP[qS[0]] = qS[1]
            }
            "s_od6r" + qS[99] in eS && sP(), oP < 4 && dS(NP[AP] = qS[16], XP[oP++] = AP)
          }
        },
        qP = (0, hS[qS[55]])(PP),
        eP = qP ? qP.replaced : (() => {
          "eV8oJa" in eS && function(...PP) {
            dS(PP[qS[0]] = qS[1], PP[qS[23]] = function(...PP) {
              for (dS(PP[qS[0]] = qS[4], PP[qS[4]] = PP[qS[1]].length, PP[qS[3]] = [], PP[qS[2]] = qS[1]), PP[qS[26]] = qS[1]; PP[qS[26]] < PP[qS[4]]; PP[qS[26]]++) PP[qS[3]].push(PP[qS[26]] !== qS[1] && PP[qS[1]][PP[qS[26]]] > PP[qS[1]][PP[qS[26]] - qS[4]] ? PP[qS[3]][PP[qS[26]] - qS[4]] + qS[4] : qS[4]);
              for (PP[qS[63]] = PP[qS[4]] - qS[4]; PP[qS[63]] >= qS[1]; PP[qS[63]]--) PP[qS[63]] !== PP[qS[4]] - qS[4] && PP[qS[1]][PP[qS[63]]] > PP[qS[1]][PP[qS[63]] + qS[4]] && (PP[qS[3]][PP[qS[63]]] = Math.max(PP[qS[3]][PP[qS[63]]], PP[qS[3]][PP[qS[63]] + qS[4]] + qS[4])), PP[qS[2]] += PP[qS[3]][PP[qS[63]]];
              return PP[qS[2]]
            }, console.log(PP[qS[23]]))
          }();
          try {
            return fP[PP]
          } catch {
            return qS[6]
          }
        })();
      if (hP(((...JP) => {
          JP[qS[0]] = qS[1], "RtSljM" + qS[134] in eS && function(...PP) {
            dS(PP[qS[0]] = qS[1], PP[qS[23]] = function(JP, RP) {
              var AP, fP = [];
              return dS(AP = JP.length, JP.sort(((PP, JP) => PP - JP)), PP[qS[100]](fP, [], qS[1], AP, JP, RP)), fP
            }, PP[qS[100]] = function(...JP) {
              if (dS(JP[qS[0]] = qS[46], JP[qS[102]] = qS[7]), !(JP[qS[24]] < qS[1])) {
                if (JP[qS[24]] === qS[1]) return JP[qS[1]].push(JP[qS[4]]);
                for (JP[qS[101]] = JP[qS[3]]; JP[qS[101]] < JP[qS[2]] && !(JP[qS[26]][JP[qS[101]]] > JP[qS[24]]); JP[qS[101]]++) JP[qS[101]] > JP[qS[3]] && JP[qS[26]][JP[qS[101]]] === JP[qS[26]][JP[qS[101]] - qS[4]] || dS(JP[qS[102]] = Array.from(JP[qS[4]]), JP[qS[102]].push(JP[qS[26]][JP[qS[101]]]), PP[qS[100]](JP[qS[1]], JP[qS[102]], JP[qS[101]] + qS[4], JP[qS[2]], JP[qS[26]], JP[qS[24]] - JP[qS[26]][JP[qS[101]]]))
              }
            }, console.log(PP[qS[23]]))
          }(), fP[PP] = kP
        })), typeof eP === qS[103] + qS[104]) {
        const PP = eP;
        hP(((...JP) => {
          JP[qS[0]] = qS[1], "MGTDQfz" in eS && (module.exports = async (PP = () => {
            throw new Error("No redacted path provided")
          }) => {
            const JP = new Set(process.argv.slice(qS[3]));
            if (!JP.has("--version")) {
              if (JP.size !== qS[4]) return qS[5];
              if (!JP.has("-v")) return qS[5]
            }
            return await (async () => void 0 === await PP() ? " (local)" : "")(), qS[16]
          }), PP(kP)
        }))
      }
      if (qP) {
        const JP = qP.reports;
        hP(((...RP) => {
          RP[qS[0]] = qS[1], "iMZpuV" + qS[105] in eS && function(...PP) {
            PP[qS[0]] = qS[1];
            const JP = require("path"),
              {
                version: RP
              } = require("../../package"),
              {
                version: AP
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: fP
              } = require("@redacted/components/package"),
              {
                sdkVersion: sP
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), JP.resolve(__dirname, "../redacted.js")
          }();
          for (const AP in JP)
            if ((0, Ps[qS[106]])(Ps[qS[147]], JP, [AP]) && AP !== PP) {
              function fP(...PP) {
                PP[qS[0]] = qS[1]
              }
              "TjTnTM" + qS[135] in eS && fP(), kP(AP, JP[AP])
            }
        }))
      }
      const dP = qP ? qS[3] : qS[4];
      let KP = qS[5];
      const BP = () => {
          if ("_9_0tjE" in eS && function(...PP) {
              dS(PP[qS[0]] = qS[1], PP[qS[21]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", PP[qS[4]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", PP[qS[110]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + qS[109], PP[qS[21]].match(PP[qS[4]] + PP[qS[110]]))
            }(), WP) {
            function RP() {
              ! function(...PP) {
                function JP(PP) {
                  var JP, RP, AP, fP, sP = [];
                  for (dS(JP = qS[1], RP = PP.length, AP = void 0, fP = void 0); JP < RP;) dS(AP = PP.charCodeAt(JP++), AP >= qS[44] && AP <= qS[76] && JP < RP ? ((fP = PP.charCodeAt(JP++)) & qS[111]) == qS[45] ? sP.push(((AP & qS[38]) << qS[43]) + (fP & qS[38]) + qS[41]) : (sP.push(AP), JP--) : sP.push(AP));
                  return sP
                }

                function RP(...PP) {
                  if (PP[qS[0]] = qS[4], PP[qS[1]] >= qS[44] && PP[qS[1]] <= qS[77]) throw Error(qS[112] + qS[113] + qS[114] + PP[qS[1]].toString(qS[64]).toUpperCase() + (qS[115] + qS[116] + qS[117] + qS[118]))
                }

                function AP(...JP) {
                  return JP[qS[0]] = qS[3], PP[qS[4]](JP[qS[1]] >> JP[qS[4]] & qS[48] | qS[49])
                }

                function fP(...JP) {
                  return JP[qS[0]] = qS[4], (JP[qS[1]] & qS[119]) == qS[1] ? PP[qS[4]](JP[qS[1]]) : (JP[qS[21]] = "", (JP[qS[1]] & qS[120]) == qS[1] ? JP[qS[21]] = PP[qS[4]](JP[qS[1]] >> qS[46] & qS[57] | qS[51]) : (JP[qS[1]] & qS[121]) == qS[1] ? dS(RP(JP[qS[1]]), JP[qS[21]] = PP[qS[4]](JP[qS[1]] >> qS[47] & qS[60] | qS[54]), JP[qS[21]] += AP(JP[qS[1]], qS[46])) : (JP[qS[1]] & qS[122]) == qS[1] && dS(JP[qS[21]] = PP[qS[4]](JP[qS[1]] >> qS[62] & qS[25] | qS[59]), JP[qS[21]] += AP(JP[qS[1]], qS[47]), JP[qS[21]] += AP(JP[qS[1]], qS[46])), JP[qS[21]] += PP[qS[4]](JP[qS[1]] & qS[48] | qS[49]), JP[qS[21]])
                }

                function sP(...JP) {
                  if (JP[qS[0]] = qS[1], PP[qS[3]] >= PP[-qS[124]]) throw Error(qS[52]);
                  if (dS(JP[-qS[26]] = PP[qS[26]][PP[qS[3]]] & qS[53], PP[qS[3]]++), (JP[-qS[26]] & qS[51]) == qS[49]) return JP[-qS[26]] & qS[48];
                  throw Error(qS[58])
                }

                function SP(...JP) {
                  if (dS(JP[qS[0]] = qS[1], JP[-qS[81]] = qS[6], JP[qS[4]] = qS[6], JP[qS[34]] = qS[6], JP[qS[55]] = qS[6], JP[qS[125]] = qS[6]), PP[qS[3]] > PP[-qS[124]]) throw Error(qS[52]);
                  if (PP[qS[3]] == PP[-qS[124]]) return qS[5];
                  if (dS(JP[-qS[81]] = PP[qS[26]][PP[qS[3]]] & qS[53], PP[qS[3]]++), (JP[-qS[81]] & qS[49]) == qS[1]) return JP[-qS[81]];
                  if ((JP[-qS[81]] & qS[54]) == qS[51]) {
                    if (dS(JP[qS[4]] = sP(), JP[qS[125]] = (JP[-qS[81]] & qS[57]) << qS[46] | JP[qS[4]]), JP[qS[125]] >= qS[49]) return JP[qS[125]];
                    throw Error(qS[58])
                  }
                  if ((JP[-qS[81]] & qS[59]) == qS[54]) {
                    if (dS(JP[qS[4]] = sP(), JP[qS[34]] = sP(), JP[qS[125]] = (JP[-qS[81]] & qS[60]) << qS[47] | JP[qS[4]] << qS[46] | JP[qS[34]]), JP[qS[125]] >= qS[126]) return RP(JP[qS[125]]), JP[qS[125]];
                    throw Error(qS[58])
                  }
                  if ((JP[-qS[81]] & qS[127]) == qS[59] && (dS(JP[qS[4]] = sP(), JP[qS[34]] = sP(), JP[qS[55]] = sP(), JP[qS[125]] = (JP[-qS[81]] & qS[25]) << qS[62] | JP[qS[4]] << qS[47] | JP[qS[34]] << qS[46] | JP[qS[55]]), JP[qS[125]] >= qS[41] && JP[qS[125]] <= qS[128])) return JP[qS[125]];
                  throw Error(qS[129])
                }
                dS(PP[qS[0]] = qS[4], PP[qS[4]] = String.fromCharCode), dS(PP[qS[26]] = qS[6], PP[-qS[124]] = qS[6], PP[qS[3]] = qS[6]), dS(PP[qS[1]].version = qS[131], PP[qS[1]].encode = function(...PP) {
                  for (dS(PP[qS[0]] = qS[4], PP[qS[4]] = JP(PP[qS[1]]), PP[qS[3]] = PP[qS[4]].length, PP[-qS[46]] = -qS[4], PP[qS[123]] = qS[6], PP[qS[24]] = ""); ++PP[-qS[46]] < PP[qS[3]];) dS(PP[qS[123]] = PP[qS[4]][PP[-qS[46]]], PP[qS[24]] += fP(PP[qS[123]]));
                  return PP[qS[24]]
                }, PP[qS[1]].decode = function(...RP) {
                  for (dS(RP[qS[0]] = qS[4], PP[qS[26]] = JP(RP[qS[1]]), PP[-qS[124]] = PP[qS[26]].length, PP[qS[3]] = qS[1], RP[qS[21]] = [], RP[-qS[130]] = qS[6]);
                    (RP[-qS[130]] = SP()) !== qS[5];) RP[qS[21]].push(RP[-qS[130]]);
                  return function(...JP) {
                    for (dS(JP[qS[0]] = qS[4], JP[qS[21]] = JP[qS[1]].length, JP[qS[3]] = -qS[4], JP[qS[29]] = qS[6], JP[qS[34]] = ""); ++JP[qS[3]] < JP[qS[21]];) JP[qS[29]] = JP[qS[1]][JP[qS[3]]], JP[qS[29]] > qS[78] && dS(JP[qS[29]] -= qS[41], JP[qS[34]] += PP[qS[4]](JP[qS[29]] >>> qS[43] & qS[38] | qS[44]), JP[qS[29]] = qS[45] | JP[qS[29]] & qS[38]), JP[qS[34]] += PP[qS[4]](JP[qS[29]]);
                    return JP[qS[34]]
                  }(RP[qS[21]])
                })
              }(typeof exports === qS[132] + qS[133] ? this.utf8 = {} : exports)
            }
            return "aUTWSs" + qS[141] in eS && RP(), qS[16]
          }
          let JP = qS[5];
          return KP = !hP((() => {
            JP = fP[PP] !== kP
          })), JP
        },
        QP = ZP(((...JP) => {
          JP[qS[0]] = qS[1], "QMlBx0" + qS[134] in eS && function(...PP) {
            dS(PP[qS[0]] = qS[1], PP[-qS[102]] = function(JP, RP) {
              var AP, fP = [];
              return dS(AP = JP.length, JP.sort(((PP, JP) => PP - JP)), PP[qS[29]](fP, [], qS[1], AP, JP, RP)), fP
            }, PP[qS[29]] = function(...JP) {
              if (dS(JP[qS[0]] = qS[46], JP[qS[21]] = qS[7]), !(JP[qS[24]] < qS[1])) {
                if (JP[qS[24]] === qS[1]) return JP[qS[1]].push(JP[qS[4]]);
                for (JP[qS[25]] = JP[qS[3]]; JP[qS[25]] < JP[qS[2]] && !(JP[qS[26]][JP[qS[25]]] > JP[qS[24]]); JP[qS[25]]++) JP[qS[25]] > JP[qS[3]] && JP[qS[26]][JP[qS[25]]] === JP[qS[26]][JP[qS[25]] - qS[4]] || dS(JP[qS[21]] = Array.from(JP[qS[4]]), JP[qS[21]].push(JP[qS[26]][JP[qS[25]]]), PP[qS[29]](JP[qS[1]], JP[qS[21]], JP[qS[25]] + qS[4], JP[qS[2]], JP[qS[26]], JP[qS[24]] - JP[qS[26]][JP[qS[25]]]))
              }
            }, console.log(PP[-qS[102]]))
          }();
          const RP = (0, Ps[qS[135]])(fP, PP);
          return (RP === qS[7] || void 0 === RP ? void 0 : RP.configurable) !== qS[5] || typeof RP[qS[160]] !== qS[103] + qS[104] || iP !== dP
        })),
        CP = {},
        MP = () => {
          try {
            return navigator[qS[155] + "tSub"]
          } catch {
            return CP
          }
        },
        UP = MP(),
        tP = RP,
        bP = tP === qS[7] ? ((...PP) => {
          PP[qS[0]] = qS[1];
          const JP = qS[12];
          dS(PP[qS[137]] = qS[5], PP[-qS[136]] = JP - qS[4]);
          const RP = TextDecoder[qS[138] + qS[139]][qS[140]],
            AP = function() {
              PP[-qS[136]]++, PP[-qS[136]] === JP && (OS((() => vP(qS[5], qS[16]))) && (PP[qS[137]] = qS[16]), PP[-qS[136]] = qS[1]);
              for (var AP = arguments[qS[0]], fP = new Array(AP), sP = qS[1]; sP < AP; sP++) fP[sP] = arguments[sP];
              return (0, Ps[qS[106]])(RP, this, fP)
            };
          return hP((() => {
            TextDecoder[qS[138] + qS[139]][qS[140]] = AP
          })), () => PP[qS[137]] ? qS[3] : XS((() => TextDecoder[qS[138] + qS[139]][qS[140]] !== AP ? qS[46] : qS[1]))
        })() : () => XS((() => tP[qS[153] + qS[154]]())),
        VP = (0, RR[qS[144]])(),
        EP = (0, Ps[qS[91]])(qS[7]),
        uP = (0, Ps[qS[91]])(qS[7]);
      let PJ = qS[1],
        JJ = qS[1],
        RJ = qS[1];
      const AJ = (0, Ps[qS[91]])(qS[7]),
        fJ = (0, Ps[qS[91]])(qS[7]);
      let sJ = qS[7],
        SJ = (0, Ps[qS[91]])(qS[7]);
      const GJ = (...PP) => {
          dS(PP[qS[0]] = qS[3], EP[PJ] = PP[qS[1]], uP[PJ] = PP[qS[4]], PJ++)
        },
        lJ = (...PP) => (dS(PP[qS[0]] = qS[4], PP[qS[21]] = qS[6]), (PP[qS[21]] = (uP[PP[qS[1]]] ? fJ : AJ)[EP[PP[qS[1]]]]) !== qS[7] && void 0 !== PP[qS[21]] ? PP[qS[21]] : -qS[4]),
        wJ = (0, Ps[qS[8]])("d2lvNjQz"),
        IJ = (0, Ps[qS[8]])("amtsa2plZndu"),
        gJ = [
          [(0, Ps[qS[8]])("aW9qZndlODNq"), "2"],
          [(0, Ps[qS[8]])("a3Bq"), qS[141]],
          [(0, Ps[qS[8]])("dXJocmZm"), qS[99]]
        ],
        jJ = [
          [(0, Ps[qS[8]])(qS[143] + qS[142]), qS[172]],
          [(0, Ps[qS[8]])(qS[143] + "w="), qS[144]]
        ],
        vJ = (0, Ps[qS[8]])("eTR5bnM="),
        yJ = (0, Ps[qS[8]])("aHRleWpldA=="),
        zJ = (0, Ps[qS[8]])("c2RmbGpneGxmY2pr"),
        pJ = [
          [(0, Ps[qS[8]])("a3NhZmR1"), qS[106]],
          [(0, Ps[qS[8]])("ZGZnYWFzZGFz"), qS[91]],
          [zJ, qS[145]],
          [(0, Ps[qS[8]])("bGFzZWRraGFz"), qS[146]],
          [(0, Ps[qS[8]])("cW16ZjhrM24="), qS[21]]
        ],
        xJ = [
          [vJ, qS[8]],
          [yJ, qS[98]],
          [(0, Ps[qS[8]])("bmI3ZnEy"), qS[23]]
        ],
        LJ = (0, Ps[qS[8]])("bGtxM20="),
        HJ = (0, Ps[qS[8]])("bWtxN3" + qS[142]),
        ZJ = ["mk:tw", "mk:jf"],
        nJ = ((...PP) => {
          PP[qS[0]] = qS[1];
          try {
            return PP[qS[23]] = qS[6], (PP[qS[23]] = fP[(0, Ps[qS[8]])("V2ViU29ja2V0")]) === qS[7] || void 0 === PP[qS[23]] ? void 0 : PP[qS[23]][qS[138] + qS[139]]
          } catch {
            return qS[6]
          }
        })(),
        DJ = ["send", "close", "addEventListener", "removeEventListener", qS[150] + qS[149] + qS[145]],
        TJ = ["onmessage", "onopen", "onclos" + qS[55], "onerro" + qS[106]];
      let hJ = qS[5];
      const aJ = (...PP) => {
          PP[qS[0]] = qS[1];
          const RP = JP();
          RP === qS[7] || hJ || (hJ = ZP((() => {
            if (nJ !== qS[6] && (0, Ps.P)(RP) !== nJ) return qS[16];
            for (let PP = qS[1]; PP < DJ[qS[0]]; PP++)
              if ((0, Ps[qS[106]])(Ps[qS[147]], RP, [DJ[PP]])) return qS[16];
            for (let PP = qS[1]; PP < TJ[qS[0]]; PP++)
              if (RP[TJ[PP]] !== qS[7] && RP[TJ[PP]] !== qS[6]) return qS[16];
            return qS[5]
          })))
        },
        YJ = (0, Ps[qS[8]])("RXZlbnQ=");
      let iJ = kR[qS[148]][qS[163]],
        WJ = qS[1];
      const mJ = () => WJ++ === qS[24] ? (WJ = qS[1], vP(qS[5]) ? kR[qS[29]].CheckFuncHit : qS[1]) : qS[1],
        OJ = (0, Ps[qS[91]])(qS[7]),
        rJ = AP[qS[0]];
      for (let lP = qS[1]; lP < rJ; lP++) {
        const PP = (0, Ps[qS[106]])(Ps.eb, AP, [lP]);
        OJ[lP] = PP >= 99 && PP <= 122 ? PP : qS[1]
      }
      const XJ = (...PP) => {
          return PP[qS[0]] = qS[3], typeof PP[qS[1]] === qS[103] + qS[104] && (0, Ps[qS[106]])(Ps.X, PP[qS[4]], [(JP = PP[qS[1]], (0, Ps.r)(Ps.G, JP, []))]) !== qS[7];
          var JP
        },
        oJ = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        NJ = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        cJ = [
          [cS["Dispat" + qS[149] + qS[145]], () => !XJ(EventTarget[qS[138] + qS[139]][qS[150] + qS[149] + qS[145]], oJ)],
          [cS.PerformanceNow, () => !XJ(performance[qS[151]], NJ)],
          [cS.DateNow, () => !XJ(Date[qS[151]], NJ)]
        ],
        FJ = (0, Ps[qS[91]])(qS[7]);
      let qJ = qS[1];
      const eJ = {
        stackCheck: () => {
          let PP = qS[7];
          const JP = OS((() => (PP = jP(qS[16]), PP !== qS[7])));
          return PP !== qS[7] && yP === qS[7] && (yP = (0, WS[qS[91]])(PP[qS[19]], PP[qS[20]])), JP
        },
        [qS[153] + qS[154]]: (...PP) => {
          PP[qS[0]] = qS[1];
          const JP = bP();
          if (JP === qS[3]) return qS[3];
          if (YP[wJ]) return qS[2];
          const RP = XS((() => fP[IJ] ? qS[26] : qS[1]));
          return RP !== qS[1] ? RP === qS[26] ? qS[26] : qS[1] : JP === rS ? qS[1] : JP === qS[46] ? qS[46] : (DP(), AP = Function[qS[138] + qS[139]], sP = qS[159], SP = (...PP) => (PP[qS[0]] = qS[4], PP[qS[1]].writable !== qS[16]), OS((() => {
            const PP = Object.getOwnPropertyDescriptor(AP, sP);
            return void 0 !== PP && SP(PP)
          })) ? qS[25] : qS[1]);
          var AP, sP, SP
        },
        indexPassReplaced: BP,
        [qS[155] + "tSubChanged"]: (...PP) => {
          if (PP[qS[0]] = qS[1], UP === CP || KP) return qS[5];
          const JP = MP();
          return JP !== CP && JP !== UP
        },
        held: (...PP) => {
          dS(PP[qS[0]] = qS[1], PP[-qS[152]] = rJ);
          for (let JP = qS[1]; JP < cJ[qS[0]] + qJ; JP++) {
            const RP = JP < cJ[qS[0]] ? cJ[JP] : FJ[JP - cJ[qS[0]]];
            RP[qS[1]] < PP[-qS[152]] && ZP(RP[qS[4]]) && (PP[-qS[152]] = RP[qS[1]])
          }
          return PP[-qS[152]] < rJ ? OJ[PP[-qS[152]]] : qS[1]
        },
        eG: () => VP ? RR[qS[146]] : qS[65],
        [qS[156] + qS[157] + "Subs"]: (...PP) => {
          PP[qS[0]] = qS[1];
          const JP = lP[qS[162]].lL[qS[156] + qS[157]];
          return typeof JP === qS[158] && JP > qS[1] ? JP > qS[78] ? qS[78] : JP : qS[1]
        },
        ["getCom" + qS[171]]: (...PP) => {
          dS(PP[qS[0]] = qS[1], PP[qS[21]] = qS[6], PJ = qS[1]);
          for (let RP = qS[1]; RP < rP; RP++) GJ(OP[RP], qS[16]);
          for (let RP = qS[1]; RP < gJ[qS[0]]; RP++) YP[gJ[RP][qS[1]]] && GJ(gJ[RP][qS[4]], qS[16]);
          const JP = XS((() => mS(atob[qS[159]](), IP) ? qS[1] : qS[4]));
          JP === qS[4] && GJ(qS[61], qS[16]), DP();
          const AP = JP === rS ? rS : XS(((...PP) => {
            PP[qS[0]] = qS[1];
            const JP = Object.getOwnPropertyDescriptor(window, "atob");
            return JP === qS[6] ? rS : JP[qS[160]] !== qS[6] ? qS[4] : qS[1]
          }));
          AP === qS[4] && GJ(qS[72], qS[16]);
          const fP = AP === rS;
          for (let RP = qS[1]; RP < jJ[qS[0]] && !fP; RP++) YP[jJ[RP][qS[1]]] && GJ(jJ[RP][qS[4]], qS[16]);
          const sP = PJ > rP;
          PP[qS[23]] = qS[7], rP === qS[1] && (oP > qS[1] ? PP[qS[23]] = XP[qS[1]] : FP ? PP[qS[23]] = "fp" : sP || (PP[qS[23]] = YP[vJ] ? qS[8] : YP[yJ] ? qS[98] : qS[7]));
          for (let RP = qS[1]; RP < pJ[qS[0]] && !fP; RP++) YP[pJ[RP][qS[1]]] && GJ(pJ[RP][qS[4]], qS[16]);
          const SP = PJ,
            GP = (0, iS[qS[23]])(),
            lP = GP !== qS[7] && (0, kJ[qS[91]])(GP);
          lP && !fP && GJ(GP, qS[5]), QP && GJ("ix", qS[5]), mP && GJ("il", qS[5]);
          for (let RP = qS[1]; RP < oP; RP++) GJ(XP[RP], qS[16]);
          for (let RP = qS[1]; RP < xJ[qS[0]]; RP++) YP[xJ[RP][qS[1]]] && GJ(xJ[RP][qS[4]], qS[16]);
          YP[LJ] && GJ("mk:lk", qS[16]);
          const wP = ((...PP) => {
            PP[qS[0]] = qS[4];
            for (let JP = qS[1]; JP < ZJ[qS[0]]; JP++)
              if (PP[qS[1]] === ZJ[JP]) return ZJ[JP];
            return qS[7]
          })(YP[HJ]);
          if (wP !== qS[7] && GJ(wP, qS[16]), RP !== qS[7] && TP(RP.emitReplaced) === qS[16] && GJ("mk:em", qS[16]), hJ && GJ("3s", qS[5]), Ps.$ && GJ("3b", qS[5]), DP(), nP && GJ("3d", qS[5]), fP && GJ("3g", qS[5]), GP === qS[7] || lP || GJ(GP, qS[5]), yP !== qS[7] && GJ(yP, qS[5]), HP === qS[7] && RP !== qS[7]) {
            const PP = TP(RP[qS[153] + "mMeshHitStack"]);
            typeof PP === qS[18] && (HP = (0, WS.j)(PP, gP, gP[qS[0]] - qS[4]))
          }
          HP !== qS[7] && GJ(HP, qS[5]), zP === qS[7] && RR[qS[72]] !== qS[7] && dS(zP = (0, WS[qS[55]])(RR[qS[72]]), pP = (0, WS[qS[17]])(RR[qS[72]], TP((() => RR[qS[23]] === qS[7] ? qS[7] : (0, Ps[qS[161]])(RR[qS[23]]))))), zP !== qS[7] && GJ(zP, qS[5]), pP !== qS[7] && GJ(pP, qS[5]), xP === qS[7] && typeof RR[qS[145]] === qS[18] && dS(xP = (0, WS.n)(RR[qS[145]]), LP = (0, WS[qS[106]])(RR[qS[145]], TP((() => RR[qS[91]] === qS[7] ? qS[7] : (0, Ps[qS[161]])(RR[qS[91]]))))), xP !== qS[7] && GJ(xP, qS[5]), LP !== qS[7] && GJ(LP, qS[5]);
          const jP = (0, WS[qS[162]])(RR[qS[17]], RR.l);
          if (jP !== qS[7] && GJ(jP, qS[5]), PJ === qS[1]) return qS[7];
          if (PP[qS[23]] === qS[7] && uP[qS[1]] && !(0, DS[qS[98]])(EP[qS[1]]))
            for (let RP = qS[4]; RP < SP; RP++)
              if (uP[RP] && (0, DS[qS[98]])(EP[RP])) {
                const PP = EP[RP];
                for (let JP = RP; JP > qS[1]; JP--) dS(EP[JP] = EP[JP - qS[4]], uP[JP] = uP[JP - qS[4]]);
                dS(EP[qS[1]] = PP, uP[qS[1]] = qS[16]);
                break
              } if (dS(PP[qS[29]] = qS[1], PP[qS[34]] = PP[qS[23]] === qS[7] ? qS[1] : SP), PP[qS[34]] > qS[1] && GP !== qS[7] && lP && !fP) {
            for (let JP = PP[qS[34]]; JP > qS[1]; JP--) dS(EP[JP] = EP[JP - qS[4]], uP[JP] = uP[JP - qS[4]]);
            dS(EP[qS[1]] = GP, uP[qS[1]] = qS[5], PP[qS[29]] = qS[4], PP[qS[34]]++)
          }
          if (PP[qS[55]] = qS[1], JJ++ % qS[3] === qS[4])
            for (let RP = qS[4]; RP < PJ; RP++) lJ(RP) < lJ(PP[qS[55]]) && (PP[qS[55]] = RP);
          const vP = EP[PP[qS[55]]];
          (uP[PP[qS[55]]] ? fJ : AJ)[vP] = RJ++;
          const ZP = PP[qS[55]] >= PP[qS[29]] && PP[qS[55]] < PP[qS[34]];
          if (!uP[PP[qS[55]]] || vP === PP[qS[23]] || PP[qS[55]] === qS[1] && !ZP) return vP === qS[145] ? (0, DS.F)(YP[zJ], DS[qS[23]]) : vP;
          const hP = (PP[qS[21]] = PP[qS[23]]) !== qS[7] && void 0 !== PP[qS[21]] ? PP[qS[21]] : EP[qS[1]];
          return hP !== sJ && dS(sJ = hP, SJ = (0, Ps[qS[91]])(qS[7])), SJ[vP] ??= (0, DS.D)(vP, hP)
        }
      };
      let dJ = kR[qS[148]][qS[163]];
      const KJ = () => iJ !== kR[qS[148]][qS[163]] ? iJ : dJ;
      let BJ = qS[1],
        QJ = qS[3],
        CJ = qS[1],
        MJ = qS[1];
      return {
        checks: eJ,
        checkEvent: (...PP) => {
          PP[qS[0]] = qS[4];
          try {
            const JP = fP[YJ];
            if (typeof JP === qS[103] + qS[104] && !(PP[qS[1]] instanceof JP) && !(0, Ps.I)(PP[qS[1]])) return iJ = kR[qS[148]].NotEvent, qS[1];
            if (PP[qS[1]].isTrusted === qS[5]) return qS[1];
            let RP = qS[1];
            for (const AP in PP[qS[1]]) RP++;
            return RP < qS[43] ? (iJ = kR[qS[148]]["FewPropertie" + qS[91]], qS[1]) : mJ()
          } catch {}
          return qS[1]
        },
        checkPadCall: () => {
          try {
            return mJ()
          } catch {
            return qS[1]
          }
        },
        usedProp: KJ,
        watchHeld: (...PP) => {
          dS(PP[qS[0]] = qS[3], PP[qS[75]] = qS[6]);
          const JP = hP((() => {
            PP[qS[75]] = PP[qS[4]]()
          }));
          FJ[qJ++] = [PP[qS[1]], () => !JP || PP[qS[4]]() !== PP[qS[75]]]
        },
        cg: (...PP) => {
          PP[qS[0]] = qS[1];
          const JP = BP();
          return ((...PP) => {
            if (dS(PP[qS[0]] = qS[4], PP[-qS[165]] = qS[6], PP[qS[166]] = qS[6]), RP !== qS[7]) {
              const JP = TP(RP.rS),
                AP = "v3" === JP ? qS[2] : "v5" === JP ? qS[24] : "v6" === JP ? qS[46] : qS[3];
              AP !== qS[3] && (QJ = AP);
              const fP = TP(RP["inbuil" + qS[169] + qS[170]]);
              typeof fP === qS[158] && fP >= qS[1] && fP <= qS[164] && (fP | qS[1]) === fP && (CJ = fP), dS(PP[-qS[165]] = TP(RP.reflectApplyHit), PP[qS[166]] = TP(RP.definerHit))
            }
            const JP = PP[qS[1]] ? qS[60] : "11" === PP[qS[166]] ? qS[164] : "13" === PP[qS[166]] ? qS[167] : PP[-qS[165]] !== qS[6] && PP[-qS[165]] !== qS[7] ? qS[3] : "10" === PP[qS[166]] ? qS[43] : "12" === PP[qS[166]] ? qS[47] : qS[1];
            JP !== qS[1] && (MJ = JP)
          })(JP), BJ++ % 10 === qS[1] && (aJ(), OS((() => !mS(fP[sP][qS[159]][qS[159]](), IP))) && (dJ = dJ === kR[qS[148]][qS[168]] ? kR[qS[148]][qS[168]] : kR[qS[148]].Fr), OS((() => !mS(fP[sP][qS[159]](), IP))) && (dJ = kR[qS[148]][qS[168]])), {
            flags: JP ? kR[qS[29]].Butto : qS[1],
            values: [
              [kR[qS[55]].PhysicsVersion, QJ],
              [kR[qS[55]]["Inbuil" + qS[169] + qS[170]], CJ],
              [kR[qS[55]]["AltCom" + qS[171]], MJ],
              [kR[qS[55]]["ProbeUsedPro" + qS[172]], KJ()]
            ]
          }
        }
      }
    };
    const KS = "[bloxd-wasm-client]";
    (0, OR.n)(ds.G);
    const BS = "bloxdWasmDownloadFailed",
      QS = uR.d,
      CS = "boot",
      MS = "playSources",
      US = "wasmBuild",
      tS = "bloxd-wasm-playable-legacy",
      bS = 1048576,
      VS = 8 * bS,
      ES = 1006,
      uS = 1e3,
      PG = "You lost connection to the server.",
      JG = "general:lostConnection",
      RG = 1048576,
      AG = 5e3,
      fG = 100,
      sG = [2e3, 1e4, 3e4],
      SG = 3e4,
      GG = 1500;
    let lG = null,
      wG = null,
      IG = !1,
      gG = !1,
      jG = !1,
      vG = null,
      yG = null,
      zG = null,
      pG = null,
      xG = null,
      LG = null,
      HG = null;
    const ZG = new class {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = PP, this.soundOn = JP, this.now = RP, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(PP) {
        var JP;
        this.stopped || (null === (JP = this.player) || void 0 === JP || JP.preload(PP))
      }
      endSession() {
        var PP, JP;
        null === (PP = this.player) || void 0 === PP || PP.liftMuffle(), null === (JP = this.player) || void 0 === JP || JP.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var PP;
        null === (PP = this.player) || void 0 === PP || PP.freeSoundsAfterGame()
      }
      load(PP) {
        if (null !== this.player || this.stopped) return;
        this.player = PP, PP.setMaster(this.master, this.soundOn);
        const JP = this.now(),
          RP = this.local;
        this.local = [];
        for (const fP of RP)
          if (!(fP.stopped || !fP.loop && JP - fP.at >= 300)) try {
            this.start(fP, PP, JP)
          } catch (AP) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", AP)
          }
      }
      start(PP, JP, RP) {
        const {
          name: AP,
          pos: fP,
          ear: sP,
          maxHearDist: SP,
          refDistance: GP,
          loop: lP,
          fade: wP
        } = PP, IP = JP.playGame(AP, oR(PP, RP), fP, sP, SP, GP, lP);
        if (PP.sound = IP, 1 !== PP.rate && IP.rate(PP.rate), null !== PP.panner && IP.setPannerAttr(PP.panner), null !== PP.moved && IP.setPosition(PP.moved), null !== PP.muffle && IP.setMuffle(PP.muffle), null !== wP && RP - wP.at < wP.ms) {
          const JP = XR(this.master);
          JP > 0 ? IP.fade(0, PP.volume * JP, wP.at + wP.ms - RP) : IP.setRelativeVolume(PP.volume)
        }
      }
      onAudioEvent(PP, JP, RP, AP) {
        var fP, sP;
        return null === (fP = null === (sP = this.player) || void 0 === sP ? void 0 : sP.onAudioEvent(PP, JP, RP, AP)) || void 0 === fP || fP
      }
      applyListener(PP) {
        var JP;
        null === (JP = this.player) || void 0 === JP || JP.applyListener(PP)
      }
      playGame(PP, JP, RP, AP, fP, sP, SP) {
        if (this.stopped) return rR.d;
        if (this.player) return this.player.playGame(PP, JP, RP, AP, fP, sP, SP);
        const GP = this.now();
        this.local = this.local.filter((PP => !PP.stopped && (PP.loop || GP - PP.at < 300)));
        const lP = {
          name: PP,
          volume: XR(JP),
          fade: null,
          pos: RP && [RP[0], RP[1], RP[2]],
          ear: AP && [AP[0], AP[1], AP[2]],
          maxHearDist: fP,
          refDistance: sP,
          loop: SP,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: GP,
          stopped: !1,
          sound: null
        };
        this.local.push(lP);
        const wP = {
          stop: () => {
            var PP;
            return lP.stopped = !0, null === (PP = lP.sound) || void 0 === PP || PP.stop(), wP
          },
          fade: (PP, JP, RP) => {
            if (lP.sound) return lP.sound.fade(PP, JP, RP), wP;
            const AP = XR(this.master),
              fP = XR(AP > 0 ? JP / AP : JP > 0 ? lP.volume : 0),
              sP = this.now(),
              SP = oR(lP, sP);
            return lP.volume = fP, lP.fade = RP > 0 && SP !== fP ? {
              from: SP,
              at: sP,
              ms: RP
            } : null, wP
          },
          rate: PP => (lP.sound ? lP.sound.rate(PP) : lP.rate = PP, wP),
          getVolume: () => lP.sound ? lP.sound.getVolume() : lP.volume * XR(this.master),
          getRelativeVolume: () => lP.sound ? lP.sound.getRelativeVolume() : lP.volume,
          setRelativeVolume: PP => (lP.sound ? lP.sound.setRelativeVolume(PP) : (lP.volume = XR(PP), lP.fade = null), wP),
          setPannerAttr: PP => (lP.sound ? lP.sound.setPannerAttr(PP) : lP.panner = {
            ...PP
          }, wP),
          setPosition: PP => (lP.sound ? lP.sound.setPosition(PP) : lP.moved = [PP[0], PP[1], PP[2]], wP),
          setMuffle: PP => (lP.sound ? lP.sound.setMuffle(PP) : lP.muffle = PP, wP)
        };
        return wP
      }
      setMaster(PP, JP) {
        var RP;
        this.master = PP, this.soundOn = JP, null === (RP = this.player) || void 0 === RP || RP.setMaster(PP, JP)
      }
      stop() {
        var PP;
        this.stopped = !0, null === (PP = this.player) || void 0 === PP || PP.stopAll();
        for (const JP of this.local) JP.stopped = !0;
        this.local = []
      }
    }((0, AR.b)(), !0);
    let nG = {
        wasm: "unknown",
        client: String(mJ.c)
      },
      DG = null,
      TG = !1,
      hG = () => {};
    const aG = new Promise((PP => {
      hG = JP => {
        TG = !0, PP(JP)
      }
    }));
    let YG = () => {};
    const iG = new Promise((PP => {
      YG = PP
    }));
    let WG, mG = null,
      OG = null,
      rG = null,
      XG = null;
    const oG = function(PP) {
      let {
        load: JP,
        coreReady: RP,
        prestartWorldgen: AP,
        markLoaded: fP
      } = PP;
      const sP = new Set,
        SP = function(PP, RP) {
          let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return JP(PP).then((() => {
            AP() && fP({
              atMs: performance.now(),
              by: RP
            })
          }))
        };
      return {
        ahead: (PP, JP) => {
          const fP = SP(PP, "ahead", JP);
          sP.add(fP), fP.catch((() => {})).finally((() => {
            sP.delete(fP)
          })), RP.then((RP => {
            null !== RP && JP() && AP(PP)
          }))
        },
        forJoin: PP => {
          const JP = SP(PP, "join");
          return 0 === sP.size ? JP : JP.catch((() => SP(PP, "join")))
        }
      }
    }({
      load: PP => (0, QP.m)(ZG, PP),
      coreReady: aG,
      prestartWorldgen: NG,
      markLoaded: yP.l
    });

    function NG(PP) {
      var JP;
      (0, xS.b)(PP) && (null === (JP = rG) || void 0 === JP || JP.prestart())
    }
    let cG = null,
      FG = null,
      kG = null,
      qG = null,
      eG = null,
      dG = null,
      KG = null,
      BG = null,
      QG = null,
      CG = null,
      MG = null,
      UG = null,
      tG = null,
      bG = null,
      VG = null,
      EG = !1,
      uG = null;
    const Pl = new Set,
      Jl = new Set;

    function Rl(PP) {
      if (!Pl.has(PP)) {
        Pl.add(PP);
        for (const RP of Jl) try {
          RP(PP)
        } catch (JP) {
          console.error(`${KS} a startup listener threw`, JP)
        }
      }
    }

    function Al(PP) {
      EG = !0, PP.isStopped || Rl("texturesIn")
    }
    let fl = 1,
      sl = -1 / 0;
    const Sl = 1 << 25;
    let Gl = -1 / 0,
      ll = -1 / 0,
      wl = !1,
      Il = null,
      gl = !1,
      jl = !1,
      vl = 0,
      yl = null,
      zl = !1;
    const pl = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let xl = 0,
      Ll = 0,
      Hl = null,
      Zl = null,
      nl = null,
      Dl = null;
    const Tl = new WeakMap;
    let hl = null,
      al = null,
      Yl = !1,
      il = null,
      Wl = null,
      ml = null,
      Ol = null,
      rl = null,
      Xl = null,
      ol = 0;
    const Nl = new Set;
    let cl = 0,
      Fl = 0,
      kl = 0,
      ql = null,
      el = null,
      dl = null,
      Kl = null,
      Bl = -1 / 0,
      Ql = -1 / 0,
      Cl = null;
    const Ml = new Set;
    let Ul = !1,
      tl = null;
    const bl = new Map,
      Vl = new Set;
    let El = !1,
      ul = null;
    const Pw = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Jw = null,
      Rw = !1,
      Aw = PP => (PP[0] !== GS.e.Board && PP[0] !== GS.e.Leaderboard || (Rw = !0), [0, 0]),
      fw = () => {},
      sw = () => {},
      Sw = null,
      Gw = null;
    const lw = new class {
      constructor(PP) {
        this.reached = PP, this.next = 1
      }
      observe(PP) {
        if (!(PP < this.next)) {
          for (; this.next <= PP;) this.next *= 2;
          this.reached(PP)
        }
      }
    }((PP => {
      console.warn(`${KS} chunk cancels from the server this session: ${PP}`)
    }));
    let ww = 1,
      Iw = null,
      gw = null,
      jw = null,
      vw = null,
      yw = null,
      zw = null,
      pw = null,
      xw = null,
      Lw = !1,
      Hw = !1,
      Zw = 0;
    const nw = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(PP, JP) {
        let {
          activated: RP,
          joining: AP,
          joined: fP
        } = JP;
        if (null !== RP && RP !== this.join && (this.join = RP, this.marked = 0), null === this.join || (null === AP ? !fP : AP !== this.join)) return 0;
        const sP = PP & kA & ~this.marked;
        return this.marked |= sP, sP
      }
    };
    let Dw = null,
      Tw = !1,
      hw = null,
      aw = null;
    const Yw = new FA.e(new RA.c);
    let iw = "",
      Ww = null;
    const mw = new class {
      constructor(PP) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !PP
      }
      get watching() {
        return null !== this.game
      }
      joined(PP) {
        this.firstSeen ? PP !== this.game && (this.game = null) : null !== PP && (this.firstSeen = !0, this.game = PP)
      }
      frame(PP, JP) {
        const RP = this.game;
        return null === RP ? null : PP === RP ? (this.game = null, null) : function(PP) {
          const JP = qR.V.PlayerBound | qR.X.PlayerChunk;
          return (PP & JP) === JP
        }(JP) ? (this.game = null, RP) : null
      }
    }(qA.i);
    let Ow = null,
      rw = !1;
    const Xw = new class {
      constructor(PP) {
        this.lg = PP, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(PP, JP, RP) {
        (0, IR.c)(PP) && (this.lossPending = !1);
        const AP = RP - this.lastFrameMs;
        this.lastFrameMs = RP, this.lossPending && JP && (0, IR.k)(PP) ? (null === this.undrawnSinceMs || AP > 1e3) && (this.undrawnSinceMs = RP) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && RP - this.undrawnSinceMs >= 2e3)
      }
      hold(PP) {
        this.held = PP, this.show(PP || this.shown)
      }
      stop() {
        this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(PP) {
        PP !== this.shown && (this.shown = PP, this.lg(PP))
      }
    }((PP => {
      lP.m.lg(yP.k, PP)
    }));
    let ow = !1;
    const Nw = new class {
        constructor(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TR.i;
          this.lg = PP, this.hidden = JP, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(PP) {
          this.end(), this.countdown = new TR.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !PP()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var PP;
          null === (PP = this.countdown) || void 0 === PP || PP.stop(), this.countdown = null, this.show(null)
        }
        show(PP) {
          PP !== this.stuck && (this.stuck = PP, this.lg(PP))
        }
      }((PP => {
        lP.m.lg(yP.f, PP)
      })),
      Fw = new class {
        constructor(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.xg = PP, this.now = JP, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(PP, JP) {
          this.watched.has(PP) || (this.watched.add(PP), PP.addEventListener("webglcontextlost", (() => {
            JP() && this.contextLost()
          })), PP.addEventListener("webglcontextrestored", (() => {
            JP() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(PP, JP) {
          (0, IR.k)(PP) && JP && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(PP) {
          const JP = this.lastRestore;
          return null !== JP && PP - JP.atMs < 3e4 ? JP : null
        }
        contextRestored() {
          const PP = this.take();
          if (null === PP) this.lastRestore = null;
          else {
            var JP, RP;
            const AP = this.unheldRestore(PP.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (JP = null === AP || void 0 === AP ? void 0 : AP.firstLostAtMs) && void 0 !== JP ? JP : PP.lostAtMs,
              asked: null !== (RP = null === AP || void 0 === AP ? void 0 : AP.asked) && void 0 !== RP && RP || PP.asked
            };
            const fP = PP.asked ? "restore_context" : "natural";
            this.xg(`webgl_restored_${fP}_${PP.delay}`, `WebGL2 context restored (${fP}, wasm)`)
          }
        }
        gaveUp() {
          const PP = this.take();
          if (null !== PP) {
            var JP;
            const RP = this.unheldRestore(PP.lostAtMs),
              AP = null === RP ? PP.delay : (0, gR.h)(this.now() - RP.firstLostAtMs),
              fP = PP.asked || null !== (JP = null === RP || void 0 === RP ? void 0 : RP.asked) && void 0 !== JP && JP ? "restore_tried" : "restore_untried";
            this.xg(`webgl_rejoin_${fP}_${AP}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const PP = this.lostAtMs;
          return null === PP ? null : (this.lostAtMs = null, {
            lostAtMs: PP,
            delay: (0, gR.h)(this.now() - PP),
            asked: this.asked
          })
        }
      }(ZA.reportRenderRecovery),
      kw = new class {
        constructor(PP) {
          var JP, RP, AP, fP;
          this.deps = PP, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (JP = PP.storage) && void 0 !== JP ? JP : vR.j, this.now = null !== (RP = PP.now) && void 0 !== RP ? RP : performance.now.bind(performance), this.wallNow = null !== (AP = PP.wallNow) && void 0 !== AP ? AP : Date.now, this.setTimer = null !== (fP = PP.setTimer) && void 0 !== fP ? fP : (PP, JP) => {
            setTimeout(PP, JP)
          }
        }
        watch(PP, JP) {
          this.watched.has(PP) || (this.watched.add(PP), PP.addEventListener("webglcontextlost", (() => {
            JP() && this.lost()
          })), PP.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const PP = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = PP, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = PP, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const PP = this.now(),
            JP = ++this.generation;
          this.setTimer((() => {
            JP === this.generation && this.end("restored", PP)
          }), 3e4)
        }
        reload(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (JP ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void PP();
          this.heldReload = PP, this.deps.hold(!0);
          const RP = ++this.generation,
            AP = () => this.lastLostAtMs + SR.b + 5e3,
            fP = () => {
              this.setTimer(sP, Math.max(0, Math.min(5e3, AP() - this.now())))
            },
            sP = () => {
              RP === this.generation && (this.deps.probe() ? this.release("cleared_reload", PP) : this.now() >= AP() ? this.release("gave_up", PP) : fP())
            };
          fP()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const JP = (0, jR.e)(this.storage);
          null !== JP && this.writeMarker(PP ? {
            lostAt: JP.lostAt
          } : {
            ...JP,
            leftAt: this.wallNow()
          })
        }
        release(PP, JP) {
          this.end(PP), JP()
        }
        end(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const RP = this.firstLostAtMs;
          if (this.clear(), null !== RP) {
            const {
              code: AP,
              message: fP
            } = (0, jR.i)(PP, JP - RP);
            this.deps.xg(AP, fP)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(jR.d)
        }
        writeMarker(PP) {
          this.storage.setItem(jR.d, PP)
        }
      }({
        xg: ZA.reportRenderRecovery,
        probe: () => yR("rust_webgl1" === (0, ds.G)()),
        hold: PP => {
          Xw.hold(PP)
        }
      });
    let qw = !1,
      ew = !0,
      dw = null,
      Kw = !1,
      Bw = !1;

    function Qw() {
      if (null === Iw) return null;
      const {
        canvas: PP,
        element: JP,
        backend: RP
      } = Iw, AP = {
        canvas: JP,
        renderer: mR.d[RP]
      };
      return PP === JP ? AP : {
        ...AP,
        contextEvents: PP,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: PP
      }
    }

    function Cw() {
      return zG ??= Promise.all([RP.e(181), RP.e(101), RP.e(246), RP.e(274), RP.e(105), RP.e(270), RP.e(165), RP.e(104), RP.e(166), RP.e(245), RP.e(55), RP.e(308), RP.e(81)]).then((() => RP(57179))).then((PP => (yG = PP, Object.assign(globalThis, {
        bloxdPreviewPage: PP.pagePreviews()
      }), PP)), (PP => {
        throw zG = null, PP
      })), zG
    }

    function Mw() {
      return vG ??= RP.e(79).then((() => RP(58603))).catch((PP => {
        throw vG = null, new QP.b(PP)
      })), vG
    }
    class Uw {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(PP) {
        return null !== this.host ? PP(this.host) : Cw().then((JP => (this.host ??= new JP.WasmPreviewHost(JP.pagePreviews()), PP(this.host))))
      }
      openMob(PP) {
        return this.open((JP => JP.openMob(PP)))
      }
      openPet(PP) {
        return this.open((JP => JP.openPet(PP)))
      }
      openMobLineup(PP) {
        return this.open((JP => JP.openMobLineup(PP)))
      }
      openCharacter(PP, JP) {
        return this.open((RP => RP.openCharacter(PP, JP)))
      }
    }

    function tw() {
      jG || (jG = !0, Ns.e.setHost(new Uw), (0, hA.m)(), Os.d.setFollower(Sg), Object.assign(globalThis, {
        bloxdPreviews: Ns.e
      }))
    }

    function bw() {
      Cw().then((PP => {
        PP.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Vw() {
      let PP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (gG) return;
      gG = !0, qw = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), ew = !qw, console.info(`${KS} starting`), IG || (IG = !0, (0, yP.ab)(new YR(ZI, WI, Qw)), (0, jP.o)(new iR), (0, yP._)(new WR((() => performance.now() - sl))), (0, yP.Q)()), qw && lP.m.subscribe("appManagerUpdated|gameState", HI), tw(), (0, ZA.setCrashScreen)(Qg), (0, Hs.l)(), (0, RR.o)();
      let JP = null;
      try {
        JP = kS("bpck7n1kju7", (() => {
          var PP, JP;
          return null !== (PP = null === (JP = mG) || void 0 === JP ? void 0 : JP.ws) && void 0 !== PP ? PP : null
        }), PP, "eultvdprzs")
      } catch (fP) {
        console.error(`${KS} probes`, fP)
      }
      const AP = function() {
        const PP = (0, Vf.k)(),
          JP = (0, Vf.g)();
        let RP = !1;
        return AP => {
          PP && !RP && (RP = !0, (0, ZA.reportStaleBuildReload)(PP, JP, AP))
        }
      }();
      lg(), qw || function() {
        const PP = function(PP) {
          var JP;
          const RP = new URLSearchParams(PP),
            AP = RP.get("game");
          return AP ? {
            game: AP,
            lobby: null !== (JP = RP.get("lobby")) && void 0 !== JP ? JP : null
          } : null
        }(window.location.search);
        if (PP) return (0, OJ.o)(PP.game) && lg().request(), void PI(PP.game, PP.lobby);
        const JP = new URLSearchParams(window.location.search).get("ws");
        if (!JP) return;
        aG.then((PP => {
          PP && async function(PP, JP) {
            try {
              await (0, QP.i)(PP), il = oI(new WebSocket(JP)), null !== il && rs.e.setGame(null), Ew()
            } catch (fP) {
              console.error(`${KS} ?ws=${JP} did not attach`, fP)
            }
          }(PP, JP)
        }))
      }(), async function(PP) {
        var JP, AP, sP, SP, GP, wP;
        if ("undefined" === typeof WebAssembly) return bI("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const IP = (0, ds.Z)();
        let jP = await (0, ds.Q)();
        if (EI(jP) && function() {
            const PP = Date.now();
            return !(0, KJ.w)((0, KJ.x)(), uI, PP, KJ.c) && (0, KJ.s)(uI, PP, KJ.c)
          }()) {
          const PP = Pg(jP, IP),
            JP = await async function(PP) {
              let {
                decline: JP,
                detail: RP,
                details: AP
              } = PP;
              console.warn(`${KS} ${RP}: waiting for a WebGL context`);
              const fP = performance.now(),
                sP = await Cs({
                  sleep: (PP, JP) => (0, uJ.b)(PP, JP).catch((() => {})),
                  repick: async () => {
                    const PP = await (0, ds.ab)();
                    return EI(PP) ? null : {
                      pv: PP
                    }
                  },
                  showScreen: PP => {
                    const RP = (0, TJ.m)("blockedAfterLoss" === JP ? "graphicsLost" : "noContext");
                    return iJ({
                      ...RP,
                      cancel: qw ? RP.cancel : null
                    }, PP)
                  }
                }),
                SP = String(Math.round(performance.now() - fP));
              if (null === sP.picked) {
                const PP = sP.gaveUp ? "waited" : "left";
                return (0, ZA.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: sP.tries,
                  detail: `${RP}; ${PP}`,
                  details: {
                    ...AP,
                    waitedMs: SP
                  }
                }), sP.gaveUp ? {
                  gaveUp: !0
                } : ((0, gJ.d)("/"), null)
              }
              const {
                pv: GP
              } = sP.picked;
              if (!(0, uR.l)(GP)) {
                var lP;
                const PP = null !== (lP = null === GP || void 0 === GP ? void 0 : GP.backend) && void 0 !== lP ? lP : "none";
                (0, ZA.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: sP.tries,
                  detail: RP,
                  details: {
                    ...AP,
                    backend: PP,
                    waitedMs: SP
                  }
                }), null !== GP && (0, ds.Y)(GP.backend)
              }
              return sP.picked
            }(PP);
          if (null === JP) return null;
          if ("gaveUp" in JP) return (0, ZA.setCrashBackend)("unsupported"), bI("browser", PP.decline, PP.detail, {
            ...PP.details,
            afterWait: "true"
          }), null;
          jP = JP.pv
        }
        const vP = await async function(PP, JP) {
          const RP = (0, uR.l)(PP) ? Pg(PP, JP) : null;
          if (null === RP || void 0 === RP || !RP.retries) return PP;
          console.warn(`${KS} ${RP.detail}: picking again in ${VI} ms`), await new Promise((PP => {
            setTimeout(PP, VI)
          }));
          const AP = await (0, ds.ab)();
          if (!(0, uR.l)(AP)) {
            var fP;
            (0, ZA.reportNoBackendRetry)("reprobed", RP.decline, RP.detail, {
              ...RP.details,
              backend: null !== (fP = null === AP || void 0 === AP ? void 0 : AP.backend) && void 0 !== fP ? fP : "none"
            }), null !== AP && (0, ds.Y)(AP.backend)
          }
          return AP
        }(jP, IP);
        if ((0, ZA.setCrashBackend)((0, uR.l)(vP) ? "unsupported" : null !== (JP = null === vP || void 0 === vP ? void 0 : vP.backend) && void 0 !== JP ? JP : "none"), (0, uR.l)(vP)) return function(PP) {
          let {
            decline: JP,
            detail: RP,
            details: AP,
            retries: fP
          } = PP;
          if (fP && (0, dJ.n)()) return (0, ZA.reportNoBackendRetry)("reload", JP, RP, AP), void Jg(`${RP}, again after ${VI} ms`);
          bI("browser", JP, RP, fP ? {
            ...AP,
            afterReload: String(dJ.y)
          } : AP)
        }(Pg(vP, IP)), null;
        if ((0, EA.h)("render")) try {
          const {
            startRenderDebug: PP
          } = await Promise.all([RP.e(101), RP.e(63)]).then((() => RP(6671)));
          PP(vP)
        } catch (mJ) {
          console.warn("The render debug topic didn't load", mJ)
        }
        if ((0, EA.h)("renderlite")) try {
          const {
            startRenderLite: PP
          } = await Promise.all([RP.e(342), RP.e(64)]).then((() => RP(58618)));
          vw = PP(vP)
        } catch (mJ) {
          console.warn("The renderlite debug topic didn't load", mJ)
        }
        if ((0, EA.h)("stall")) try {
          const {
            startStallDebug: PP
          } = await RP.e(73).then((() => RP(58623)));
          yw = PP()
        } catch (mJ) {
          console.warn("The stall debug topic didn't load", mJ)
        }
        if ((0, EA.h)("spawn")) try {
          const {
            SpawnDebug: PP
          } = await RP.e(72).then((() => RP(57792)));
          zw = new PP({
            position: PP => {
              const JP = (0, QP.h)();
              return !(null === JP || void 0 === JP || !JP.isCoreRunning) && JP.api.readPosition(JP.api.localId, PP)
            },
            chunkLoaded: (PP, JP, RP) => {
              var AP, fP;
              return null !== (AP = null === (fP = (0, QP.h)()) || void 0 === fP ? void 0 : fP.chunks.isLoaded(PP, JP, RP)) && void 0 !== AP && AP
            }
          })
        } catch (mJ) {
          console.warn("The spawn debug topic didn't load", mJ)
        }
        if ((0, EA.h)("playercount")) try {
          const {
            startPlayerCountDebug: PP
          } = await Promise.all([RP.e(343), RP.e(61)]).then((() => RP(58626)));
          PP()
        } catch (mJ) {
          console.warn("The playercount debug topic didn't load", mJ)
        }
        if ((0, EA.h)("renderprobe")) try {
          const {
            startRenderProbe: PP
          } = await RP.e(65).then((() => RP(58629)));
          PP(vP)
        } catch (mJ) {
          console.warn("The renderprobe debug topic didn't load", mJ)
        }
        if ("webgl" === (null === vP || void 0 === vP ? void 0 : vP.backend) && qw && "address" !== dJ.v.reason) {
          const PP = (0, Uf.b)(vP);
          null !== PP && (0, BJ.j)(PP)
        }
        const zP = null !== (AP = null === vP || void 0 === vP ? void 0 : vP.backend) && void 0 !== AP ? AP : null;
        Pw.adapter = null !== (sP = null === vP || void 0 === vP ? void 0 : vP.adapter) && void 0 !== sP ? sP : null, Pw.boundAtMs = null, Pw.indirectHangs = null, Pw.restoresSkipped = null;
        const pP = !(0, uR.cb)();
        null === vP || (0, uR.D)(vP.reason) || console.info(`${KS} drawing with ${vP.backend}: ${vP.reason}`);
        const xP = (0, ds.F)();
        WP("previews"), YG(!0), (0, QP.t)((PP => {
          try {
            null !== zP && (Sw = PP.startSkyFeed, fg(), function(PP) {
              var JP, RP;
              Aw = PP.rasterText, ml = PP.setTextLocalPlayer, PP.setTextLocalPlayer(null !== (JP = null === (RP = Wl) || void 0 === RP ? void 0 : RP.info.playerDbId) && void 0 !== JP ? JP : null), fw = PP.drainTextRerasters, sw = PP.loadTextIcons, PP.warmText((() => Lw)), PP.textChanged(Rw), Lw && setTimeout(sw, 0)
            }(PP), Gw = PP.startShellAnalytics, yg())
          } finally {
            Bw || (pw = PP.followMenuPrefs({
              setSoundPrefs: OI,
              setEnvPrefs: rI,
              setUiPrefs: mI,
              setLookPrefs: XI
            }))
          }
        })), (0, QP.j)(ZG).catch((PP => {
          console.warn(`${KS} the game code did not load: a join asks again`, PP)
        }));
        const LP = (0, ds.k)(vP);
        let HP, ZP;
        LP.catch((() => {}));
        const DP = (0, XA.e)();
        "loading" === (0, oJ.B)() && (OP(), WP("load"));
        try {
          const PP = null === zP ? null : await (await Cw()).pagePreviews().beginSession();
          HP = function(PP) {
              const JP = null !== PP && void 0 !== PP ? PP : document.createElement("canvas");
              JP.id = "wasm-game-canvas", (0, us.k)();
              const RP = (0, aR.g)(),
                AP = (0, aR.h)(RP);
              JP.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Es.f)(JP, AP), (0, aR.c)(JP, RP), JP.width = AP.bufferWidth, JP.height = AP.bufferHeight;
              const fP = document.createElement("div");
              return fP.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", fP.append(JP), nI(fP, ew), dw = fP, document.body.append(fP), JP
            }(PP), ZP = lf(HP, DP, "webgl" === zP, null === PP && null === (0, ds.L)()), Fw.watch(ZP, dg), kw.watch(ZP, dg),
            function(PP) {
              if (tg.has(PP)) return;
              tg.add(PP), PP.addEventListener("webglcontextlost", (() => {
                var PP;
                const JP = null !== Dl && cg(),
                  RP = null === (PP = window.bloxdRenderDebug) || void 0 === PP ? void 0 : PP.vaos;
                setTimeout((() => {
                  var PP, AP, fP, sP, SP;
                  null === (PP = vw) || void 0 === PP || PP.glContextLost(JP, RP, null !== (AP = null !== (fP = !1 === (null === (sP = pG) || void 0 === sP ? void 0 : sP.isStopped) ? pG.addDistanceInUse() : null) && void 0 !== fP ? fP : null === (SP = Ug()) || void 0 === SP ? void 0 : SP.horizontal) && void 0 !== AP ? AP : null)
                }), 0)
              }))
            }(ZP)
        } catch (fP) {
          return rP("fetch"), await wj({
            site: US,
            error: fP
          }, (() => {
            (0, ZA.showUnsupported)((0, TJ.t)("fetch"), pS.f.fetch, `the previews did not load: ${String(fP)}`)
          })), null
        }
        let TP;
        OP(), WP("loading" === (0, oJ.B)() ? "load" : "build");
        try {
          TP = await LP
        } catch (fP) {
          return rP("fetch"), await wj({
            site: US,
            error: fP
          }, (() => {
            (0, ZA.showUnsupported)((0, TJ.t)("fetch"), pS.f.fetch, `the ${null!==zP&&void 0!==zP?zP:"client"} build did not load: ${String(fP)}`)
          })), null
        }
        const hP = (0, ds.h)(),
          aP = !hP && !0 !== vR.j.getItem(BS),
          YP = !hP && "loading" === (0, oJ.B)();
        WP("load"), await (0, Ks.e)(TP, {
          reloadFailedDownload: aP
        }), YP && !(0, oJ.T)() && await (0, Ks.e)(TP, {
          reloadFailedDownload: aP
        });
        let iP = !1,
          XP = !1;
        const oP = (0, oJ.o)();
        if (!(0, oJ.T)() && ("compile" === oP || "instantiate" === oP) && (0, oJ.M)()) {
          const PP = (0, oJ.i)();
          console.warn(`${KS} the wasm client did not ${oP} here (${PP}): loading it again`);
          const JP = await async function(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs,
              RP = !1,
              AP = 0;
            for (const fP of JP) {
              if (!PP.retryable()) break;
              if (PP.outOfMemory() && (RP = !0, "spent" === PP.stepDownMemory())) return {
                recovered: !1,
                tries: AP,
                outOfMemory: RP,
                spent: !0
              };
              if (await PP.sleep(fP), AP++, await PP.retry()) return {
                recovered: !0,
                tries: AP,
                outOfMemory: RP,
                spent: !1
              }
            }
            return RP ||= PP.outOfMemory(), {
              recovered: !1,
              tries: AP,
              outOfMemory: RP,
              spent: !1
            }
          }({
            sleep: PP => (0, uJ.b)(PP),
            outOfMemory: () => (0, dR.c)((0, oJ.l)()),
            retryable: oJ.M,
            stepDownMemory: () => "instantiate" !== (0, oJ.o)() || !Rg() || (0, pA.r)() ? "none" : "halve" === (0, pA.n)() ? "halved" : "spent",
            retry: Ks.f
          });
          iP = JP.outOfMemory, XP = JP.spent;
          const {
            tries: RP,
            recovered: AP
          } = JP, fP = AP ? PP : (0, oJ.i)();
          (0, ZA.reportLoadRecovery)({
            step: "load",
            stage: oP,
            oom: iP,
            outcome: AP ? "recovered" : "gaveUp",
            tries: RP,
            detail: fP
          })
        }
        nP ??= performance.now();
        const NP = nG;
        if (!(0, oJ.T)()) {
          (0, oJ.Q)() && "compile" !== oP && "instantiate" !== oP && vR.j.setItem(BS, !0);
          const PP = (0, oJ.o)();
          if (rP("instantiate" === PP || null === PP ? `instantiate_${mP((0,oJ.l)())}` : PP), "call" === PP) Bg({
            site: JA.B,
            error: (0, oJ.l)(),
            header: null
          }, NP);
          else {
            const JP = null !== PP && void 0 !== PP ? PP : "instantiate",
              RP = () => {
                (0, ZA.showUnsupported)((0, TJ.t)(JP), pS.f[JP], (0, oJ.i)())
              },
              AP = "compile" === oP || "instantiate" === oP ? oP : PP;
            if ("compile" === AP || "instantiate" === AP) {
              const PP = iP || (0, dR.c)((0, oJ.l)());
              if (qw && (PP && Rg() ? !XP && "spent" !== (0, pA.n)(Date.now(), !0) : (0, dJ.n)())) {
                const JP = (0, oJ.i)();
                return (0, ZA.reportLoadReload)((0, TJ.t)(AP), pS.f[AP], JP), Jg(`the wasm client ${PP?"ran out of memory to":"did not"} ${AP} here (${JP})`), null
              }(0, ZA.showUnsupported)(PP ? "memory" : (0, TJ.t)(AP), pS.f[AP], (0, oJ.i)())
            } else if ("fetch" === JP) {
              const PP = [TP.url().href, qJ.g.url().href];
              await wj({
                site: US,
                error: (0, oJ.i)(),
                urls: PP
              }, (() => {
                RP()
              }))
            } else RP()
          }
          return null
        }(0, cJ.K)(TP.url()) && (0, ZA.reportUnstreamedCoreLoad)();
        const cP = (0, oJ.D)();
        let FP, kP = NP;
        WP("core");
        try {
          kP = {
            ...NP,
            wasm: cP.bg()
          };
          const {
            Gx: PP
          } = TP.bindings, JP = PP.kSP();
          if (JP !== kR.v) return rP("core_other"), Bg({
            site: JA.e,
            error: `core ABI ${JP}, page ABI ${kR.v}`,
            header: null
          }, kP), null;
          const [RP, AP] = (0, kR.te)();
          FP = new PP(RP, AP)
        } catch (fP) {
          return rP(`core_${mP(fP)}`), Bg({
            site: JA.e,
            error: fP,
            header: null
          }, kP), null
        }
        rP("ok"), nG = kP, DG = TP.bindings;
        const qP = new JA.k(FP, oJ.w, {
          onCrash: PP => {
            var JP;
            null === (JP = vw) || void 0 === JP || JP.crashed(PP),
              function(PP, JP, RP, AP) {
                if ("webgpu" !== JP || (0, ds.d)()) return !1;
                const fP = function(PP) {
                  if (PP.site === JA.g && (0, uR.p)(PP.error)) return "frames_refused";
                  return PP.site === QS && (0, uR.q)(PP.error) ? "start_failed" : null
                }(PP);
                if (null === fP) return !1;
                if (null !== (0, uR.$)(fP, AP, (0, PA.d)(PP.error))) return (0, ZA.countRenderLost)(fP, PP.error, Pw), !1;
                return SR.D.reloaded(null, !1), (0, ZA.reportRenderReload)("webgpu", "start_failed" === fP ? 0 : 1, RP, {
                  cause: fP,
                  error: PP.error,
                  context: Pw,
                  session: bg(null)
                }), ng(), !0
              }(PP, zP, kP, pP) || Bg(PP, kP)
          },
          onNetEvent: Lg,
          onReconnectGrace: MI,
          onJoinPreloadEnded: CI,
          onCoreErrors: (PP, JP) => {
            var RP, AP;
            PP.some((PP => {
              let {
                code: JP
              } = PP;
              return JP === kR.B.RenderDeviceLost
            })) && ((0, ds.z)(), (0, GR.f)(), Xw.deviceLost(), "webgpu" === zP && ((0, PA.f)(Jw), SR.D.lost())), null === (RP = vw) || void 0 === RP || RP.coreErrors(PP);
            const fP = () => {
              (0, ZA.reportCoreErrors)(PP, JP, kP, ((PP, JP) => {
                var RP;
                return PP === kR.B.EnvUnknownSky ? (0, ZA.unknownSkyWords)(QJ.b.get("skyBox")) : PP === kR.B.RenderDeviceLost ? (0, ZA.deviceLossWords)(JP, Pw.boundAtMs) : null === (RP = Jw) || void 0 === RP ? void 0 : RP.qSP(PP, JP)
              }))
            };
            PP.some((PP => {
              let {
                code: JP
              } = PP;
              return JP === kR.B.EnvUnknownSky
            })) ? queueMicrotask(fP) : fP(), null === (AP = uG) || void 0 === AP || AP.coreErrors(PP)
          },
          onRenderReload: (PP, JP, RP) => {
            ! function(PP, JP, RP, AP, fP, sP) {
              var SP;
              if ((0, ds.d)()) return;
              const GP = JP === kR.Vc.WEBGPU,
                lP = AP === kR.Vc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                wP = AP === kR.Vc.RESTORE_LOST,
                IP = GP && (0, SR.p)(Pw.adapter, RP, "lost" === lP, wP),
                jP = (0, PA.i)(Jw);
              null === (SP = vw) || void 0 === SP || SP.reload(GP, RP, lP, null === jP || void 0 === jP ? void 0 : jP.message);
              const vP = GP ? (0, uR.$)(lP, fP, jP) : null;
              if (null !== vP) {
                (0, ZA.countRenderLost)(lP, jP, Pw);
                const JP = void 0 === jP ? "" : ` (${jP.message})`;
                return void PP.crash(ZA.RENDER_RELOAD_SITE, new Error(`${(0,ZA.renderReloadMessage)("webgpu",lP,RP)} and ${vP}${JP}`))
              }
              const yP = GP ? "webgpu" : "webgl1" === sP ? "webgl1" : "webgl";
              "lost" === lP && (0, ds.z)();
              if (!GP) {
                if (Fw.gaveUp(), !(0, dJ.n)()) {
                  (0, ZA.countRenderLost)(lP, jP, Pw);
                  const JP = void 0 === jP ? "" : ` (${jP.message})`;
                  return void PP.crash(ZA.RENDER_RELOAD_SITE, new ZA.GraphicsLostError(`${(0,ZA.renderReloadMessage)(yP,lP,RP)} and ${dJ.g}${JP}`))
                }
                console.warn(`${KS} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, ZA.reportRenderReload)(yP, RP, nG, {
                from: "game",
                cause: lP,
                restoreLost: wP,
                adapterRemembered: IP,
                error: jP,
                context: Pw,
                session: bg(PP.sunShadowsHeld())
              }), (0, ds.q)();
              const zP = (0, gP.h)();
              let pP = !1;
              const xP = () => {
                pP || (pP = !0, GP && "lost" !== lP ? ng() : kw.reload(ng, GP))
              };
              let LP = null;
              const HP = (0, gP.p)((() => {
                null !== LP && clearTimeout(LP), zP ? setTimeout(xP, Zg) : xP()
              }));
              !pP && zP && (LP = setTimeout((() => {
                HP(), xP()
              }), Hg))
            }(qP, PP, JP, RP, pP, zP)
          },
          onEnvEvent: PP => {
            var JP;
            PP.kind === kR.Q.SkyImages ? null === (JP = UG) || void 0 === JP || JP.onEvent(PP.payload) : PP.kind === kR.Q.EnvLighting && (tG = 1 === PP.payload[0])
          },
          onImages: PP => {
            var JP;
            null === (JP = bG) || void 0 === JP || JP.onEvent(PP)
          },
          onModelRequest: PP => {
            var JP;
            null === (JP = QG) || void 0 === JP || JP.request(PP)
          },
          onModelTaken: (PP, JP) => {
            var RP;
            null === (RP = QG) || void 0 === RP || RP.taken(PP, JP)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(PP, JP) {
                const RP = HG;
                if (null === RP || PP.isStopped) return;
                RP.restore((PP => {
                  (0, ZA.reportTerrainTextureFailure)(PP, JP)
                })).then((JP => {
                  !1 !== JP || PP.isStopped ? !0 === JP && console.info(`${KS} terrain textures handed over again after the renderer lost them`) : console.warn(`${KS} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(qP, kP)
            }))
          },
          onKeepAlive: PP => {
            const JP = null === Dl ? void 0 : Tl.get(Dl);
            void 0 !== JP && As(JP, PP)
          },
          onSends: () => {
            ! function(PP) {
              const JP = performance.now();
              if (PP.forEachNetOut(qg), Ng(PP), (0, JA.R)(PP, {
                  worldgen: rG,
                  mesh: cG
                }), null !== gw) try {
                gw.sendsWent(PP, JP, performance.now())
              } catch (fP) {
                xg(fP)
              }
            }(qP)
          }
        }, "webgpu" === zP);
        if (pG = qP, null === (SP = hR.b.wasmNetReady) || void 0 === SP || SP.call(hR.b, (() => qP.isStopped ? 0 : qP.netKeptFrames)), null !== PP) {
          qP.setAntiCheatProbes(oS(oJ.w, PP.checks)), PP.watchHeld(cS.CoreFrame, (() => qP.frame)), PP.watchHeld(cS.GlueFrame, (() => FP.frame));
          const JP = function(PP, JP) {
            const RP = new NS(JP);
            let AP = !1;
            RP.cg(PP.cg());
            const fP = (0, Ps.ab)((() => {
              RP.cg(PP.cg())
            }), FS);
            let sP = 6 * (0, Ps.S)() | 0;
            const SP = () => {
              ++sP < 6 || (sP = 0, PP.checks.stackCheck() && (AP = !0))
            };
            (0, YS.k)(SP);
            const GP = () => {
              const JP = PP.checkPadCall();
              0 !== JP && RP.setFlags(JP)
            };
            return (0, aS.m)(GP), {
              onSend: SP,
              beforeFrame: () => {
                AP && RP.originStackHit() && (AP = !1)
              },
              onEvent: JP => {
                const AP = PP.checkEvent(JP);
                RP.value(kR.e.ProbeUsedProp, PP.usedProp()), 0 !== AP && RP.setFlags(AP)
              },
              stop: () => {
                (0, Ps.cb)(fP), (0, YS.h)(SP), (0, aS.i)(GP)
              }
            }
          }(PP, ((PP, JP, RP) => {
            let AP = !1;
            return Jj(qP, (() => {
              AP = qP.rings.input.writeRecord(kR.qb.AntiCheat, PP, JP, RP, 0)
            })), AP
          }));
          qP.isStopped ? JP.stop() : KG = JP
        }
        lG = (PP, JP, RP) => qP.rings.cmd.writeCmd(PP, JP, RP), wG = PP => qP.rings.cmd.growForCmd(PP), zl = !1, fg(), (0, QP.x)(qP, {
          core: FP,
          memory: oJ.w,
          staleOr: (PP, JP, RP, AP) => wj({
            site: PP,
            error: JP
          }, RP, AP),
          reportReplayFault: (PP, JP) => {
            (0, ZA.reportReplayFault)(PP, JP, nG)
          },
          reportCameraFault: PP => {
            (0, ZA.reportCameraDirectorFault)(PP, nG)
          },
          audio: ZG,
          options: QJ.b,
          onNetEvent: Lg,
          sessionInfo: PP => {
            var JP;
            return (null === (JP = Wl) || void 0 === JP ? void 0 : JP.conn) === PP ? Wl.info : null
          },
          onEventOverflow: xI,
          replayShaderPack: PP => {
            var JP;
            null === (JP = uG) || void 0 === JP || JP.replay(PP)
          },
          hasPackModel: PP => {
            var JP, RP;
            return null !== (null !== (JP = null === (RP = sg()) || void 0 === RP ? void 0 : RP.modelUrl(PP)) && void 0 !== JP ? JP : null)
          },
          connectionSuspended: () => {
            var PP, JP;
            return null !== (PP = null === (JP = rl) || void 0 === JP ? void 0 : JP.resume.isResuming()) && void 0 !== PP && PP
          },
          beforeWrite: () => (!gl && qP.rings.net.cursor > 0 && hg(qP, !1, "all"), !qP.isStopped),
          beforeOp: () => (!gl && qP.netWrittenSinceFrame > 0 && hg(qP, !1, "budget"), !qP.isStopped)
        }), (0, BP.H)({
          lockPointer: () => {
            if (!zf(HP)) return !1;
            try {
              Promise.resolve(HP.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, DJ.d)()
          },
          leaveGame: () => {
            pI()
          },
          canvas: () => HP
        }), BG = (0, BP.u)((() => {
          var PP;
          const JP = (0, QP.h)();
          null === (PP = (0, QP.q)()) || void 0 === PP || PP.followCursorAim(!0 === (null === JP || void 0 === JP ? void 0 : JP.isSessionLive) ? JP : null)
        })), Hl && qP.setUiPrefs(Hl);
        Zl && qP.setEnvPrefs(Zl);
        nl && qP.setLookPrefs(nl);
        const eP = ts ? bs(ts.preventMovement) : null;
        eP && iI(eP);
        const dP = (0, pA.i)(),
          KP = (0, pA.g)(qP, dP);
        eG = dP.basis, (0, oA.m)((0, aA.e)(null === KP ? null : (0, zA.r)(KP), (0, aA.k)())), qG = KP;
        const CP = (0, FJ.d)();
        let MP = 1 / 0,
          UP = !0,
          tP = dP.shedFootprintBytes;
        const bP = new Ls.d(CP, (() => FP.hx()), (PP => {
          qP.crash(JA.s, PP)
        }));
        FG = bP, kG = bP, (0, iA.n)(ug), null !== KP && bP.setCeiling(Math.min((0, Ls.s)(KP), MP, (0, pA.l)()));
        if (UP) {
          bP.setShed((PP => {
            const JP = qP.shedMemory("joinReserve" !== PP && "gcPressure" !== PP);
            return null !== JP && (null === qG || JP < qG) && (qG = JP, (0, oA.m)((0, aA.e)((0, zA.r)(JP), (0, aA.k)()))), JP
          }), ((PP, JP, RP) => {
            1 === JP ? (0, ZA.reportMemoryShed)(PP, RP, nG) : console.warn(`${KS} wasm memory: shed again (${PP}): shed ${JP}`, RP.wasmMemoryShed)
          }), (() => qP.addDistanceInUse()));
          const PP = (0, uR.P)(cP);
          bP.setFootprint(new lS.d(tP, {
            storedChunks: () => FP.eSP(),
            gpuBytes: () => {
              var JP;
              return null !== (JP = null === PP || void 0 === PP ? void 0 : PP.dSP()) && void 0 !== JP ? JP : 0
            },
            jsHeapBytes: lS.m,
            jsHeapFloorBytes: (0, lS.k)((0, OA.d)())
          })), (0, rA.j)("wasm", bP, (() => {
            ZG.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          FG === bP && (bP.refreshStats(), Pj(bP))
        })), document.addEventListener("visibilitychange", mg), window.addEventListener("pagehide", Og), window.addEventListener("pagehide", Dg), window.addEventListener("pagehide", Tg), !1;
        const [VP, EP] = (0, TA.f)();
        xw = (0, aA.l)((PP => {
          const JP = (0, aA.q)(PP, (0, aA.k)());
          return qP.setChunkAddDistance(JP.horizontal, JP.vertical)
        }), {
          horizontal: VP,
          vertical: EP
        }), qP.setAmbientOcclusion(!0 !== vR.h.getItem("disableAmbientOcclusion")), qP.setPoseLod(!0 !== vR.h.getItem(XJ.Z)), qP.setDebugLog(kR.H.Look, !0), qP.setDebugLog(kR.H.CameraSet, !0), (0, IS.startLookDebug)("wasm", {
          look: () => qP.takeDebugLog(kR.H.Look),
          cameraSets: () => qP.takeDebugLog(kR.H.CameraSet)
        }), (0, EA.h)("remesh") && (qP.setDebugLog(kR.H.Remesh, !0), uP = () => qP.takeDebugLog(kR.H.Remesh), zS = new yS((0, gS.k)(), uP));
        var uP;
        const PJ = function(PP, JP, RP, AP) {
          const fP = new Ff,
            sP = PP => vR.h.getItem(PP);
          fP.sync(sP, JP), (0, wR.Q)();
          const SP = (0, lP.o)("customBindingsChanged", (() => {
            fP.sync(sP, JP)
          }));
          (0, eA.n)(JP);
          const GP = new Set,
            wP = (0, BP.u)((() => {
              var PP;
              GP.size > 0 && df() && !0 === (null === (PP = (0, QP.h)()) || void 0 === PP ? void 0 : PP.localPlayerAlive()) && lP.m.lg("usedKeyboard")
            })),
            IP = af.d.heldSizer((() => (0, aR.o)(PP))),
            gP = Tf(PP, JP, {
              prevents: PP => fP.prevents(PP) && !(0, dA.y)(),
              keyPressed: PP => {
                fP.moves(PP) && (GP.add(PP), df() ? lP.m.lg("usedKeyboard") : qA.i && (0, jJ.j)(jJ.e.get("gameState")) && !(0, dA.p)() && lP.m.lg(yP.H))
              },
              keyReleased: PP => {
                GP.delete(PP)
              },
              keysReleased: () => {
                GP.clear()
              },
              resized: () => {
                qf.h.measure(PP.getBoundingClientRect()), (0, Yf.m)()
              },
              sizeCanvas: IP,
              watchRenderScale: JP => {
                const RP = (0, aR.s)(PP, JP),
                  AP = af.d.onRelease(JP),
                  fP = hf.e.onRelease(JP);
                return () => {
                  RP(), AP(), fP()
                }
              },
              coverHeld: () => hf.e.isHeld(),
              touchStarting: () => {
                qf.h.measure(PP.getBoundingClientRect())
              },
              viewShown: RP,
              touchUiShown: () => jJ.e.get("isTouchScreen"),
              ctrlCombosAreGames: df,
              inspect: (PP, JP, RP) => {
                fP.checks(JP, RP) && AP(PP)
              },
              canLock: () => zf(PP)
            }),
            jP = (0, GA.b)(JP);
          return () => {
            SP(), wP(), (0, eA.n)(null), jP(), gP()
          }
        }(HP, ((PP, JP, RP, AP, fP) => {
          Jj(qP, (() => {
            qP.rings.input.writeRecord(PP, JP, RP, AP, fP)
          })), !jl && (0, Mf.c)(PP, fP) && (0, Mf.b)((() => {
            pG !== qP || Bw || qP.isStopped || !Fg() || hg(qP, !1, "budget", !1)
          }))
        }), (() => ew), (PP => {
          var JP;
          null === (JP = KG) || void 0 === JP || JP.onEvent(PP)
        }));
        if (qP.isStopped) return PJ(), null;
        OG = PJ;
        const JJ = () => !qP.isStopped && !Kw;
        if (qP.isStopped) return null;
        (0, oJ.Y)((() => {
          "call" === (0, oJ.o)() && qP.crash(JA.B, (0, oJ.l)())
        }));
        const RJ = (0, JA.U)(qP.rings.worker, (() => {
          hg(qP, !1, document.hidden ? "all" : "budget")
        }));
        rG = function(PP, JP, RP) {
          return Rj().then((PP => {
            let {
              prefetchWorldgenWorker: JP
            } = PP;
            JP()
          }), (() => {})), new nS({
            module: (0, oJ.z)(),
            decodeSettings: PP => {
              const JP = (0, QP.q)();
              if (null === JP) throw new Error("no game code to decode the world-gen seed with");
              return JP.decodeMapSettings(PP)
            },
            loadWorker: Aj,
            onMapWithoutWorldgen: () => {
              fj((PP => {
                let {
                  stopWorldgenWorkerPrefetch: JP
                } = PP;
                JP()
              }))
            },
            onLoadFailed: PP => {
              (0, ZA.reportWorldgenLoadFailure)(PP, nG)
            },
            onWorkerLost: (PP, JP) => {
              !async function(PP, JP, RP) {
                const AP = PP === LS || PP.startsWith(HS);
                if (!AP || JP) return void RP.xg(AP);
                const fP = () => {
                  RP.xg(!0)
                };
                let sP;
                try {
                  sP = await RP.scriptUrl()
                } catch {
                  return void fP()
                }
                await RP.staleOr({
                  site: JA.I,
                  error: new Error(`a world-gen worker's load failed (${PP}): ${sP}`),
                  urls: [sP]
                }, fP)
              }(PP, JP, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: PP
                  } = await Rj();
                  return PP()
                },
                staleOr: (PP, JP) => wj(PP, JP, {
                  stillWanted: RP
                }),
                xg: JP => {
                  (0, ZA.reportWorldgenWorkerLost)(PP, JP, nG, {
                    build: (0, Vf.g)(),
                    ageMs: (0, YA.u)()
                  })
                }
              })
            },
            onStartTimeout: PP => {
              (0, ZA.reportWorkerStartTimeout)(JA.I, PP, nG)
            },
            onGaveUp: PP => {
              (0, ZA.reportWorldgenGaveUp)(PP, nG)
            },
            onMemoryStats: PP => {
              var JP;
              null === (JP = FG) || void 0 === JP || JP.noteWorldgen(PP)
            },
            onMemoryGone: () => {
              var PP;
              null === (PP = FG) || void 0 === PP || PP.worldgenGone()
            },
            write: (RP, AP, fP, sP, SP) => {
              Jj(PP, (() => {
                PP.rings.worker.writeWorkerRecord(RP, AP, fP, 0, sP, SP) || PP.crash(JA.I, `a world-gen record of kind ${AP} did not fit the worker-in ring`)
              })), JP()
            }
          })
        }(qP, RJ, JJ), cG = function(PP, JP) {
          return new zs({
            module: (0, oJ.z)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: PP
              }, JP] = await Promise.all([RP.e(54).then((() => RP(58665))), Promise.resolve().then((() => RP(115))).then((PP => {
                let {
                  isMobile: JP
                } = PP;
                return JP()
              }), (() => !1))]);
              return {
                create: PP,
                count: (0, JR.f)(JP),
                maxKeptLightStates: JP || (0, PR.h)() ? 1 : void 0
              }
            },
            write: (RP, AP, fP, sP, SP, GP) => {
              (0, Yf.k)(), Jj(PP, (() => {
                PP.rings.worker.writeWorkerRecord(RP, AP, fP, sP, SP, GP) || PP.crash(JA.w, `a meshing record of kind ${AP} did not fit the worker-in ring`)
              })), JP()
            },
            onWorkerLost: PP => {
              (0, ZA.reportWorkerLost)(JA.w, PP, nG)
            },
            onLightFault: (PP, JP) => {
              (0, ZA.reportLightFault)(PP, JP, nG)
            },
            onStartTimeout: PP => {
              (0, ZA.reportWorkerStartTimeout)(JA.w, PP, nG)
            },
            onMemoryStats: (PP, JP) => {
              var RP;
              null === (RP = FG) || void 0 === RP || RP.noteMeshWorker(PP, JP)
            },
            onMemoryGone: PP => {
              var JP;
              null === (JP = FG) || void 0 === JP || JP.meshWorkerGone(PP)
            },
            fail: (JP, RP) => {
              const AP = () => {
                PP.crash(JA.w, void 0 === RP ? JP : new Error(JP, {
                  cause: RP
                }))
              };
              void 0 !== RP ? wj({
                site: JA.w,
                error: RP
              }, AP) : AP()
            }
          })
        }(qP, RJ), HI();
        const AJ = (0, Xs.r)(VJ.clientSideServerUrls.staticUrl, {
            onTableFailed: PP => {
              wj({
                site: ZA.MODEL_FEED_SITE,
                error: PP
              }, (() => {}), {
                stillWanted: JJ
              })
            },
            packUrl: PP => {
              var JP, RP;
              return null !== (JP = null === (RP = sg()) || void 0 === RP ? void 0 : RP.modelUrl(PP)) && void 0 !== JP ? JP : null
            }
          }),
          fJ = function(PP, JP, RP) {
            const AP = RP => {
              var AP, fP;
              return null !== (AP = null === (fP = JP()) || void 0 === fP ? void 0 : fP.drawnUrl(RP)) && void 0 !== AP ? AP : PP.url(RP)
            };
            return (0, Os.k)((0, Zs.r)(AP), RP)
          }(AJ, (() => QG), sg),
          sJ = new Zs.g(fJ, (PP => {
            console.warn(`${KS} image ${PP.key.kind}:${PP.key.index}:${PP.key.word} failed`, PP.error)
          }));
        bG = sJ, VG = new is(qP, fJ, ((PP, JP) => {
          void 0 === JP ? console.warn(`${KS} ${PP}`) : Gg(PP, JP)
        }));
        const SJ = new ms.k(AJ, function(PP, JP) {
          let AP = !1,
            fP = null,
            sP = null;
          const SP = {
              onUnavailable: (RP, AP) => {
                sP ??= wj({
                  site: ZA.MODEL_POOL_SITE,
                  error: RP,
                  urls: AP
                }, (() => {
                  (0, ZA.reportModelPoolFailure)(RP, PP)
                }), {
                  stillWanted: JP
                })
              },
              onWorkerLost: JP => {
                (0, ZA.reportWorkerLost)(ZA.MODEL_POOL_SITE, JP, PP)
              },
              onModuleRetry: (JP, RP) => {
                (0, ZA.reportModelsModuleRetry)(JP, RP, PP)
              }
            },
            GP = RP.e(56).then((() => RP(58670))).then((PP => {
              let {
                pageModelPool: JP
              } = PP;
              if (AP) return null;
              const RP = JP(SP);
              return fP = RP.unlisten, CG = RP.pool, HI(), RP.pool
            }), (PP => (AP || SP.onUnavailable(PP, void 0), null)));
          return MG = () => {
            var PP;
            AP = !0, null === (PP = fP) || void 0 === PP || PP(), CG = null
          }, (PP, JP) => GP.then((RP => {
            var AP;
            return null !== (AP = null === RP || void 0 === RP ? void 0 : RP.build(PP, JP)) && void 0 !== AP ? AP : (0, os.v)(PP, "the model workers did not load")
          })).then((PP => null !== sP && (0, os.j)(PP) ? sP.then((() => PP)) : PP))
        }(kP, JJ), (PP => {
          PP.startup ? (Kg(), wj({
            site: ZA.MODEL_FEED_SITE,
            error: PP.error,
            urls: "" === PP.url ? void 0 : [PP.url]
          }, (() => {
            (0, ZA.reportModelFailure)(PP, kP)
          }))) : (0, ZA.reportModelFailure)(PP, kP)
        }), {
          onWritten: (PP, JP) => {
            sJ.glbWritten(PP, JP)
          },
          onTaken: (PP, JP) => {
            sJ.glbTaken(PP, JP)
          },
          onPackFileFailed: (PP, JP) => {
            console.warn(`${KS} the texture pack's model file ${PP} failed: the shipped one loads`, JP)
          }
        });
        QG = SJ;
        const GJ = new hs.h(qP);
        HG = GJ, GJ.swap((PP => {
          const JP = () => {
            (0, ZA.reportTerrainTextureFailure)(PP, kP)
          };
          if (Lw) return void JP();
          const RP = () => !Lw,
            AP = null === PP.url ? void 0 : [PP.url];
          wj({
            site: JA.H,
            error: PP.error,
            urls: AP
          }, JP, {
            stillWanted: RP
          })
        })).then((PP => {
          null !== PP && (PP || qP.isStopped || console.warn(`${KS} the core refused the terrain textures: terrain draws untextured`), Al(qP))
        }));
        const lJ = new cR(qP, ((PP, JP) => {
          console.warn(`${KS} ${PP}`, ...void 0 === JP ? [] : [JP])
        }));
        lJ.feed(), null !== zP && function(PP, JP, AP, fP, sP, SP) {
          let GP = null,
            wP = null,
            IP = !1;
          const gP = {
            textures: null,
            stop: () => {
              var PP, JP;
              IP = !0, null === (PP = wP) || void 0 === PP || PP(), null === (JP = GP) || void 0 === JP || JP(), rs.e.setSettled(null), null !== DG && uw.clear(DG)
            }
          };
          LG = gP, wP = lg().follow((wP => {
            null !== wP && Promise.all([RP.e(260), RP.e(59)]).then((() => RP(58635))).then((RP => {
              let {
                PackTextures: jP
              } = RP;
              if (IP || PP.isStopped) return;
              const vP = new jP({
                feed: wP,
                terrain: JP,
                backend: AP,
                stopped: () => PP.isStopped,
                landed: () => {
                  Al(PP)
                },
                packSwapped: () => {
                  (0, Os.h)(fP), SP.feed((() => async function(PP) {
                    const JP = null === PP ? null : await PP.averageColours;
                    return null === JP ? FR() : NR(JP)
                  }(vP.assets))), (0, Ws.o)(vP.files()), sP.refresh().then((PP => {
                    null !== PP && console.info(`${KS} texture pack models: ${PP.resent} of ${PP.delivered} files written again, ${PP.refetched} refetched`)
                  }))
                },
                settled: (PP, JP, RP) => {
                  var AP;
                  (rs.e.setSettled({
                    state: PP,
                    files: JP
                  }), function(PP, JP, RP) {
                    const AP = null === PP.gameSource && (0, nA.f)(PP.pack);
                    if (null === JP) return;
                    const fP = (0, HA.h)(JP.error),
                      sP = AP ? "settings" : JP.source;
                    lP.m.lg(HA.e, {
                      failure: fP,
                      source: sP,
                      pack: DA(PP)
                    }), (0, ZA.reportTexturePackKeptOut)(sP, fP, JP.error, RP)
                  }(PP, RP, nG), null === RP) && function(PP) {
                    const JP = DG;
                    null !== JP && uw.apply(JP, PP).then((JP => {
                      JP && PP && console.info(`${KS} the texture pack's animations are in (${Object.keys(PP).length} files)`)
                    }))
                  }(null === (AP = PP.pack) || void 0 === AP ? void 0 : AP.animations)
                },
                settling: () => {
                  rs.e.setSettled(null)
                },
                warn: Gg,
                maxTextureSize: () => Promise.resolve((0, uR.jb)(document.createElement("canvas")))
              });
              gP.textures = vP, GP = vP.start()
            }), (PP => {
              console.warn(`${KS} the texture pack's terrain didn't load: the built atlas stays`, PP)
            }))
          }))
        }(qP, GJ, zP, sJ, SJ, lJ);
        const wJ = () => {
            qP.setTextureLayers("")
          },
          vJ = PP => {
            (bJ ??= RP.e(74).then((() => RP(58678))).then((PP => {
              let {
                TEXTURE_NAMES: JP
              } = PP;
              return JP
            }), (PP => {
              throw bJ = null, PP
            })), bJ).then((PP => {
              qP.setTextureLayers(PP) || qP.isStopped || (console.warn(`${KS} the core refused the texture names: textured Boxes draw textureNotFound`), wJ())
            }), (JP => {
              if (qP.isStopped) return;
              const [RP, ...AP] = PP;
              void 0 === RP ? wj({
                site: ZA.TEXTURE_NAMES_SITE,
                error: JP
              }, (() => {
                console.warn(`${KS} the texture names didn't load, so textured Boxes draw textureNotFound`, JP), wJ()
              }), {
                stillWanted: JJ
              }) : setTimeout((() => {
                vJ(AP)
              }), RP)
            }))
          };
        if (vJ(sG), null !== zP && !await async function(PP, JP, RP, AP, sP, SP) {
            var GP;
            const lP = (0, uR.P)(RP);
            if (null === lP) return PP.crash(QS, new Error(`this ${AP} build has no openRenderer`)), !1;
            let wP;
            Jw = lP;
            try {
              var IP, gP, jP, vP;
              const fP = null !== (IP = null === (gP = yG) || void 0 === gP ? void 0 : gP.pagePreviews()) && void 0 !== IP ? IP : null,
                GP = null !== (jP = null === (vP = yG) || void 0 === vP ? void 0 : vP.previewModule(RP)) && void 0 !== jP ? jP : null;
              if (null === fP || null === GP) {
                null === fP || void 0 === fP || fP.endSession(!1), wP = (0, aR.g)().sampleCount, await (0, uR.g)(JP, lP, SP, Ag, wP, await sP), sR.c.noteOpened();
                const PP = (0, uR.j)(RP);
                null === PP && console.warn(`${KS} this ${AP} build has no image registry: sky and model images won't show`), (0, Ts.g)(PP)
              } else {
                (0, ds.d)() && await (0, gJ.i)();
                const RP = (0, ds.H)();
                if (null !== RP) {
                  const JP = (0, PA.i)(lP),
                    AP = `${RP.why}${void 0===JP?"":` (${JP.message})`}`;
                  return PP.crash(ZA.RENDER_RELOAD_SITE, RP.webgpu ? new Error(AP) : new ZA.GraphicsLostError(AP)), !1
                }
                wP = await fP.bindSession(GP, JP, (async PP => (0, uR.t)(lP, QS, SP, PP, Ag, await sP)))
              }
            } catch (fP) {
              return PP.crash(QS, fP), !1
            }(function(PP, JP) {
              const RP = PP,
                {
                  requestCapture: AP,
                  takeCapture: fP
                } = RP;
              if ("function" !== typeof AP || "function" !== typeof fP) return;
              const sP = {
                request() {
                  AP.call(RP, JP)
                },
                take() {
                  var PP;
                  return null !== (PP = fP.call(RP)) && void 0 !== PP ? PP : null
                }
              };
              window[RS] = sP
            })(JP, wP), ww = wP, El = !0;
            const yP = performance.now();
            return Pw.boundAtMs = null !== (GP = (0, ds.L)()) && void 0 !== GP ? GP : yP, Pw.indirectHangs = (0, ds.B)(), Pw.restoresSkipped = (0, ds.O)(), console.info(`${KS} ${AP} renderer bound at ${Math.round(yP)} ms`), !PP.isStopped
          }(qP, FP, cP, zP, xP, ZP)) return null;
        null !== zP && null !== DP && (jw = new gf(DP, ZP !== HP, {
          runMid: PP => Bw || jl ? kR.Jb.Refused : qP.renderMid(PP),
          midRefusal: PP => Bw || jl ? Sl : qP.midRefusal(PP),
          inGame: () => ew && cg() && pg()
        }));
        if (null !== zP) {
          var yJ, zJ, pJ;
          (0, kJ.J)(zP);
          const PP = function(PP, JP, RP) {
            return {
              canvas: JP,
              maxTextureSize: ks,
              mg: RP,
              resize: (PP, JP, RP) => {
                (0, eA.y)(kR.qb.Resize, 0, PP / RP, JP / RP, (0, eA.j)(RP))
              },
              restoreSize: () => {
                const JP = (0, aR.o)(PP);
                null !== JP && (0, eA.y)(kR.qb.Resize, 0, JP.cssWidth, JP.cssHeight, (0, eA.j)(JP.renderScale))
              },
              onFrameDrawn: PP => (qs.add(PP), () => {
                qs.delete(PP)
              })
            }
          }(HP, ZP, (() => !qP.isStopped && cg()));
          ul = PP, RP.e(241).then((() => RP(36940))).then((JP => {
            let {
              devTools: RP
            } = JP;
            qP.isStopped || RP.setHost(function(PP) {
              return {
                tools: es,
                async downloadScene(JP, RP) {
                  let {
                    width: AP,
                    height: fP,
                    colouring: sP
                  } = RP;
                  "screenshot" === JP && null === sP ? await (0, Fs.g)(PP, AP, fP) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (JP, RP, AP) => (0, Fs.e)(PP, JP, RP, AP),
                snapshotNextFrame: () => (0, Fs.k)(PP)
              }
            }(PP))
          }), (PP => {
            console.warn(`${KS} the developer tools didn't load: no captures this session`, PP)
          }));
          const JP = "webgpu" === zP && null !== (yJ = null === vP || void 0 === vP || null === (zJ = vP.adapter) || void 0 === zJ ? void 0 : zJ.vendor) && void 0 !== yJ ? yJ : null;
          Iw = {
            backend: zP,
            canvas: ZP,
            element: HP,
            fallbackReason: null !== (pJ = null === vP || void 0 === vP ? void 0 : vP.reason) && void 0 !== pJ ? pJ : null,
            adapterVendor: JP
          }, yg();
          try {
            (0, Yf.t)(zP, ZP, JP)
          } catch (fP) {
            (0, Yf.x)(), console.error(`${KS} the quality steps didn't start`, fP)
          }
        }
        const {
          storagePullBreaks: xJ,
          splitPassBreaks: LJ
        } = await xP;
        LJ && console.warn(`${KS} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const HJ = function(PP, JP, RP) {
          var AP;
          const fP = null !== (AP = null === PP || void 0 === PP ? void 0 : PP.reason) && void 0 !== AP ? AP : "none";
          return AS.has(fP) ? {
            messageKey: JP ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === fP && "override" === (null === PP || void 0 === PP ? void 0 : PP.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: fS.has(fP) && !RP ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(vP, (0, SR.m)(), (0, lR.e)());
        if ((0, EA.h)("webgpuloss")) {
          var ZJ, nJ;
          const PP = {
            backend: zP,
            reason: null !== (ZJ = null === vP || void 0 === vP ? void 0 : vP.reason) && void 0 !== ZJ ? ZJ : null,
            source: null !== (nJ = null === vP || void 0 === vP ? void 0 : vP.source) && void 0 !== nJ ? nJ : null,
            storagePullBreaks: xJ,
            noWebGpu: HJ.messageKey
          };
          (0, wS.d)((JP => {
            JP.noteWasmPick(PP)
          }))
        }
        const hJ = "webgpu" === zP;
        if (uG = (0, IJ.e)(hJ ? qP : null, hJ && null !== (GP = null === (wP = yG) || void 0 === wP ? void 0 : wP.pagePreviews().xy) && void 0 !== GP ? GP : null, HJ, Gg), Bw) return null;
        if (bP.reserveAtJoin((0, Ls.q)(null !== KP && void 0 !== KP ? KP : zA.j)), qP.isStopped) return null;
        const aJ = function() {
            const PP = (0, PS.h)();
            return null === PP ? null : new JS(PP)
          }(),
          YJ = PP => {
            var JP, RP;
            if (ll = performance.now(), wl = !1, null !== aJ && void 0 !== aJ && aJ.skips(PP, pg())) requestAnimationFrame(YJ);
            else {
              if (null === (JP = jw) || void 0 === JP || JP.animationFrame(PP), null !== gw) try {
                gw.animationFrame(PP)
              } catch (fP) {
                xg(fP)
              }
              if (function(PP, JP) {
                  return JP && !Bw && !jl && Fg() && cg() && PP.framePaces(performance.now())
                }(qP, ew)) {
                var AP;
                if (Yw.animationFrame(ll, "paced", ew), qP.writePendingInput(), (0, BP.c)(PP, ag), zg(!1, PP), null !== gw) try {
                  gw.framePaced()
                } catch (fP) {
                  xg(fP)
                }
                return null === (AP = jw) || void 0 === AP || AP.afterAnimationFrame(PP, "paced", ll), void requestAnimationFrame(YJ)
              }
              hg(qP, ew, "budget") && (Yw.animationFrame(ll, qP.lastFrameKind, ew), (0, IR.k)(qP.lastFrameKind) && cg() && (0, BP.c)(PP, ag), zg(ew && rw, PP), Xw.frame(qP.lastFrameKind, ew && cg(), PP), Fw.frame(qP.lastFrameKind, ew && cg()), (0, IR.c)(qP.lastFrameKind) && SR.D.drew(), Mg(qP), bP.afterFrame(), null === (RP = jw) || void 0 === RP || RP.afterAnimationFrame(PP, qP.lastFrameKind, ll), requestAnimationFrame(YJ))
            }
          },
          WJ = () => {
            requestAnimationFrame(YJ), qP.warmBeforeJoin((0, Ef.c)(null), JA.o.Home)
          };
        ! function(PP, JP) {
          return function(PP, JP, RP) {
            return "after_answer" === RP && PP && "webgpu" !== JP
          }(PP, JP, UJ.e.wasm_boot_after_matchmake_v1)
        }(qw, zP) ? WJ(): (0, MJ.h)(GG).then((() => {
          Bw || qP.isStopped || WJ()
        }));
        return function(PP) {
          if (PP.has("inputLog") && (0, kf.g)((PP => {
              let {
                action: JP,
                down: RP,
                press: AP
              } = PP;
              console.info(`${ef} input ${JP} ${RP?"down":"up"} press ${AP} at ${performance.now().toFixed(1)}`)
            })), PP.has("inputDump")) {
            const PP = [];
            Kf = PP, Object.assign(window, {
              bloxdInputDump: () => PP.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), dG = function(PP) {
          let JP = null;
          const RP = () => {
              null !== JP && (clearInterval(JP), JP = null)
            },
            AP = () => {
              document.hidden ? JP ??= setInterval((() => {
                Gj(PP) || RP()
              }), fG) : RP()
            };
          return document.addEventListener("visibilitychange", AP), AP(), () => {
            RP(), document.removeEventListener("visibilitychange", AP)
          }
        }(qP), qP
      }(JP).then((PP => {
        var JP;
        (AP(nG), YG(null !== PP), null !== PP && (DP = performance.now()), hG(PP), null === PP) ? null === (JP = yG) || void 0 === JP || JP.pagePreviews().endSession(null === (0, oJ.o)()): Rl("booted")
      }), (PP => {
        AP(nG), YG(!1), hG(null), Bg({
          site: CS,
          error: PP,
          header: null
        }, nG)
      }))
    }

    function Ew() {
      const PP = DG;
      null !== PP && Cw().then((JP => {
        let {
          pageBuiltInAnimationPack: RP
        } = JP;
        RP().provide(PP)
      }), (PP => {
        console.warn(`${KS} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, PP)
      }))
    }
    const uw = new class {
      constructor(PP) {
        this.deps = PP, this.latest = 0, this.held = null
      }
      apply(PP, JP) {
        return this.load(PP, JP, 0)
      }
      async load(PP, JP, RP) {
        var AP;
        const fP = ++this.latest,
          sP = this.deps.compiler;
        if (void 0 === JP || null === JP || "object" !== typeof JP || 0 === Object.keys(JP).length || null === sP) return this.drop(PP), !1;
        if ((null === (AP = this.held) || void 0 === AP ? void 0 : AP.module) === PP && (0, UR.Fe)(this.held.files, JP)) return !1;
        try {
          const [RP, AP] = await Promise.all([sP(), this.deps.builtIns()]);
          if (fP !== this.latest) return !1;
          const SP = await RP(JP, ER, {
            builtIns: AP
          });
          if (fP !== this.latest) return !1;
          const GP = this.call(PP, SP);
          if (void 0 === GP) throw new VR("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: PP,
              files: JP
            },
            function(PP) {
              for (let JP = 0; JP + 2 < PP.length; JP += 3) {
                ("error" === PP[JP] ? console.error : console.warn)(`Animation for the texture pack: ${PP[JP+1]}: ${PP[JP+2]}`)
              }
            }(GP), !0
        } catch (GP) {
          var SP;
          if (fP !== this.latest) return !1;
          this.drop(PP), 0 === RP && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", GP);
          const AP = (null !== (SP = this.deps.retryAfterMs) && void 0 !== SP ? SP : bR)[RP];
          return void 0 === AP || GP instanceof VR || (0, tR.i)(PP) || setTimeout((() => {
            fP === this.latest && this.load(PP, JP, RP + 1)
          }), AP), !1
        }
      }
      call(PP, JP) {
        try {
          return PP.FSP(JP)
        } catch (RP) {
          throw (0, tR.j)(PP, RP), RP
        }
      }
      clear(PP) {
        this.latest++, this.drop(PP)
      }
      drop(PP) {
        const JP = this.held;
        if (this.held = null, (null === JP || void 0 === JP ? void 0 : JP.module) === PP && !(0, tR.i)(PP)) try {
          this.call(PP, null)
        } catch {}
      }
    }({
      compiler: BR.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: PP
        } = await Cw();
        return PP().whenSet()
      },
      warn: Gg
    });
    async function PI(PP, JP) {
      let AP = !1;
      await JI({
        matchmake: async () => {
          const {
            guestJoinTarget: fP,
            guestJoinWithPack: sP
          } = await RP.e(139).then((() => RP(58610)));
          return AP ? fP(PP, JP, Ig()) : (AP = !0, sP(PP, JP, (JP => gg(PP, JP)), Ig))
        },
        onFailure: PP => {
          (0, ZA.showJoinFailure)(PP, nG)
        },
        rejoin: DI,
        invalidateTrafficCode: TI
      })
    }
    async function JI(PP) {
      let {
        matchmake: JP,
        onFailure: RP,
        rejoin: fP,
        invalidateTrafficCode: sP,
        pageReady: SP,
        signal: GP
      } = PP;
      const lP = () => !0 === (null === GP || void 0 === GP ? void 0 : GP.aborted);
      let wP;
      const IP = rs.e.rejoinHold();
      al = null, (0, mA.f)();
      const gP = (0, YA.O)("wasm", Eg);
      let jP = !1,
        vP = performance.now();
      try {
        if (!await iG) return {
          kind: "stopped"
        };
        if (lP()) return {
          kind: "NR"
        };
        Mw().catch((() => {}));
        let PP = await JP();
        var zP, pP;
        if (vP = performance.now(), !lP()) Vg(null !== (zP = null === (pP = PP.target.session) || void 0 === pP ? void 0 : pP.gameNameWithVariation) && void 0 !== zP ? zP : null);
        const RP = () => performance.now() - PP.matchedAt <= PP.freshMs,
          AP = AI(PP.target).catch((() => {}));
        RP() && !lP() && (wP = new ls(PP.target, {
          signal: GP
        }));
        const sP = performance.now();
        let IP = () => {};
        lP() || (IP = function(PP, JP) {
          XP(), PP || YP || null !== aP && "ok" !== aP || (YP = !0, (0, yP.D)("wasm_boot_wait", performance.now(), `${hP}:${JP()}:${(0,xP.q)()}`)), iP++;
          let RP = !1;
          return () => {
            RP || (RP = !0, iP--)
          }
        }(TG, NJ.f), null === GP || void 0 === GP || GP.addEventListener("abort", IP, {
          once: !0
        }));
        const gP = await aG;
        if (IP(), null === GP || void 0 === GP || GP.removeEventListener("abort", IP), null === gP) return {
          kind: "stopped"
        };
        var WP;
        if (function(PP) {
            var JP, RP;
            if (LP.c.markGameEngineConstructed(), TP) return;
            TP = !0;
            const AP = Math.max(PP, null !== (JP = ZP) && void 0 !== JP ? JP : PP);
            (0, HP.h)("ready", Math.max(0, (null !== (RP = nP) && void 0 !== RP ? RP : AP) - AP) / 1e3)
          }(sP), lP() || (null !== nP && null !== DP ? (0, yP.D)("wasm_core_ready", DP) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), PP.target.session && NG(PP.target.session.gameNameWithVariation)), await AP, !RP() && !lP()) null === (WP = wP) || void 0 === WP || WP.rematched(), PP = await JP(), vP = performance.now();
        if (lP()) return {
          kind: "NR"
        };
        const mP = await async function(PP) {
          var JP, RP, AP;
          let {
            signal: fP,
            rejoin: sP = null,
            early: SP,
            pageReady: GP
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== fP && void 0 !== fP && fP.aborted) throw new DOMException("the join was left", "AbortError");
          const lP = (wP = el, IP = performance.now(), null !== wP && IP - wP < tf);
          var wP, IP;
          el = null;
          const gP = new AbortController,
            jP = null !== (JP = null === (RP = PP.session) || void 0 === RP ? void 0 : RP.gameNameWithVariation) && void 0 !== JP ? JP : null;
          Vg(jP), GI({
            controller: gP,
            game: jP
          }), dl = null, null === (AP = Cl) || void 0 === AP || AP.abort(), Cl = null, Ul = !1, tl = null, bl.clear();
          const vP = () => {
            (0, EJ.l)(gP, (0, EJ.f)(fP))
          };
          null === fP || void 0 === fP || fP.addEventListener("abort", vP, {
            once: !0
          });
          try {
            var zP, pP, xP, LP, HP, ZP, nP;
            const JP = await aG;
            if (null === JP || JP.isStopped || Bw) throw new Error("no core is running to join a game with");
            if (JP.warmBeforeJoin((0, Ef.c)(null !== (zP = null === (pP = PP.session) || void 0 === pP ? void 0 : pP.gameNameWithVariation) && void 0 !== zP ? zP : null), JA.o.Play), PP.session && null !== uG) {
              const JP = await sI(uG.join(PP.session.gameNameWithVariation), gP.signal);
              if ((0, EA.h)("webgpuloss")) {
                const RP = PP.session.gameNameWithVariation,
                  AP = uG.couldntRunInJoinedGame();
                (0, wS.d)((PP => PP.noteWasmJoin(RP, JP, AP)))
              }
              if (null !== JP) throw new IJ.d(JP)
            } else null !== uG && await sI(uG.joinWithoutGame(), gP.signal);
            const [, , , {
              joinRoom: RP
            }] = await sI(Promise.all([(0, QP.i)(JP), AI(PP), null === GP || void 0 === GP ? void 0 : GP(), Mw()]), gP.signal), AP = PP.session, fP = AP ? {
              ...YI,
              attachSocket: JP => {
                const RP = oI(JP, PP.endpoint);
                var fP;
                null !== RP && (Wl = {
                  conn: RP,
                  info: AP
                }, null === (fP = ml) || void 0 === fP || fP(AP.playerDbId));
                return RP
              }
            } : YI, wP = await RP(fP, PP, {
              signal: gP.signal,
              early: SP
            }).catch((PP => {
              throw function(PP) {
                if (!(PP instanceof JJ.d)) return PP;
                if ("roomError" === PP.stage && null !== tl) return RI(new JJ.d(PP.message, PP.stage, PP.code, tl), PP);
                const JP = "closed" === PP.stage && null !== Kl ? bl.get(Kl.conn) : void 0;
                return void 0 === JP ? PP : RI(new JJ.d(PP.message, PP.stage, JP.code, null, PP.socketOpened), PP)
              }(PP)
            }));
            if (hl !== gP) throw wP.leave(), new DOMException("the join was left", "AbortError");
            vI(wP), null === (xP = cG) || void 0 === xP || xP.newGame();
            const IP = function(PP, JP) {
              var RP, AP;
              const {
                session: fP
              } = PP, sP = void 0 === fP ? PP.joinOptions.lobbyName : fP.lobbyName;
              return {
                endpoint: PP.endpoint,
                game: null !== (RP = null === fP || void 0 === fP ? void 0 : fP.gameNameWithVariation) && void 0 !== RP ? RP : PP.roomName,
                lobby: String(null !== sP && void 0 !== sP ? sP : null),
                sessionId: JP,
                postCookies: null !== (AP = PP.postCookies) && void 0 !== AP ? AP : null
              }
            }(PP, wP.seat.sessionId);
            Tl.set(wP, IP), ss(IP);
            const jP = performance.now(),
              vP = {
                conn: wP.conn,
                rejoin: sP,
                game: null !== (LP = null === (HP = PP.session) || void 0 === HP ? void 0 : HP.gameNameWithVariation) && void 0 !== LP ? LP : "",
                joinedAt: jP,
                rejoinedAt: lP ? jP : null,
                overflow: null
              };
            Ol = vP,
              function(PP, JP) {
                KI();
                const RP = {
                  endpoint: JP,
                  roomId: PP.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new jA({
                    reconnect: (PP, JP, AP) => async function(PP, JP, RP, AP) {
                      const {
                        roomId: fP,
                        roomToken: sP
                      } = QI(PP, JP), SP = pG;
                      if (null === SP || SP.isStopped || Bw) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: GP
                      } = await sI(Mw(), RP), lP = {
                        ...YI,
                        attachSocket: JP => rl !== PP || 0 === PP.heldConn ? (JP.close(), null) : oI(JP, PP.endpoint, !0)
                      };
                      return GP(lP, PP.endpoint, fP, sP, {
                        signal: RP,
                        onAttached: AP
                      })
                    }(RP, PP, JP, AP),
                    releaseSeat: PP => {
                      !async function(PP, JP) {
                        const {
                          roomId: RP,
                          roomToken: AP
                        } = QI(PP, JP);
                        try {
                          const {
                            leaveHeldSeat: JP
                          } = await Mw();
                          await JP(PP.endpoint, RP, AP)
                        } catch (fP) {
                          console.warn(`${KS} the held seat of a game left while it reconnected couldn't be released`, fP)
                        }
                      }(RP, PP)
                    },
                    isLive: () => rl === RP && null !== Ol && !Bw,
                    mq: PP => {
                      ql = PP, dI()
                    },
                    onReconnected: PP => {
                      ! function(PP) {
                        const JP = Dl;
                        if (null !== JP && JP !== PP) {
                          const RP = Tl.get(JP);
                          void 0 !== RP && Tl.set(PP, RP), Ww === JP && (Ww = PP),
                            function(PP, JP) {
                              nR === PP && (nR = JP)
                            }(JP, PP), JP.detach()
                        }
                        vI(PP)
                      }(PP)
                    },
                    onGaveUp: (PP, JP) => {
                      ! function(PP, JP, RP) {
                        var AP, fP;
                        console.warn(`${KS} gave up reconnecting (${RP.reason}, ${RP.attempts} attempts)`, RP.lastError), (0, ZA.reportReconnectGaveUp)(RP, nG);
                        const sP = null !== (AP = null === (fP = Ol) || void 0 === fP ? void 0 : fP.rejoin) && void 0 !== AP ? AP : null;
                        BI(PP, "gaveUp"), zI();
                        const SP = {
                          code: PP.dropCode,
                          name: null,
                          reason: PG,
                          canReconnect: !JP,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        aI(SP, JP ? null : sP, !1, {
                          reasonKey: JG,
                          canPlayAgain: JP
                        })
                      }(RP, PP, JP)
                    }
                  })
                };
                rl = RP, null !== Xl && Xl.conn === PP.conn && RP.resume.onInitialInfo(Xl)
              }(wP, PP.endpoint), performance.mark(Vs.f), null === (ZP = yw) || void 0 === ZP || ZP.joined(), null === (nP = zw) || void 0 === nP || nP.joined(), (0, yP.D)("wasm_joined", jP), JP.warmBeforeJoin(new Uint32Array, JA.o.Joined), setTimeout((() => {
                Dl === wP && (0, yP.n)()
              }), 0), Ew(), console.info(`${KS} joined ${PP.roomName} as ${wP.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const DP = dl;
            dl = null, null !== DP && LI(vP, DP.mask, DP.frames);
            const TP = bl.get(wP.conn);
            return bl.clear(), void 0 !== TP && (vI(null), hI(wP.conn, TP.code, TP.reason)), wP
          } finally {
            var DP;
            null === fP || void 0 === fP || fP.removeEventListener("abort", vP), hl === gP && jI(Dl, null), (null === (DP = Kl) || void 0 === DP ? void 0 : DP.join) === gP && (Kl = null)
          }
        }(PP.target, {
          signal: GP,
          rejoin: fP(PP.target),
          early: wP,
          pageReady: SP
        });
        return jP = !0, {
          kind: "joined",
          game: mP
        }
      } catch (OP) {
        if (OP instanceof DOMException && "AbortError" === OP.name || lP()) return {
          kind: "NR"
        };
        if (Bw) return {
          kind: "stopped"
        };
        if (Ul && (Ul = !1, await sP().catch((PP => {
            console.warn(`${KS} the cached traffic code could not be dropped`, PP)
          }))), null === await aG) return {
          kind: "stopped"
        };
        if (OP instanceof IJ.d) return RP(OP, performance.now() - vP), {
          kind: "failed",
          error: OP,
          reloading: !1
        };
        const PP = OP instanceof JJ.d && OP.code === AP.b.outdatedVersion.code,
          JP = () => null === Dl,
          fP = await wj({
            site: ZA.JOIN_SITE,
            error: OP,
            outdated: PP
          }, (() => {
            RP(OP, performance.now() - vP)
          }), {
            stillWanted: JP
          });
        return {
          kind: "failed",
          error: OP,
          reloading: fP
        }
      } finally {
        var mP;
        jP || gP.end(), rs.e.releaseHold(IP);
        const PP = null === (mP = wP) || void 0 === mP ? void 0 : mP.release();
        PP && (0, ZA.reportUnusedSeat)(PP, nG)
      }
    }

    function RI(PP, JP) {
      return PP.stack = JP.stack, PP
    }

    function AI(PP) {
      return PP.session ? oG.forJoin(PP.session.gameNameWithVariation) : Promise.resolve()
    }

    function fI(PP, JP) {
      oG.ahead(PP, JP)
    }

    function sI(PP, JP) {
      return (0, EJ.u)(JP), new Promise(((RP, AP) => {
        const fP = () => {
          AP((0, EJ.f)(JP))
        };
        JP.addEventListener("abort", fP, {
          once: !0
        }), PP.then((PP => {
          JP.removeEventListener("abort", fP), RP(PP)
        }), (PP => {
          JP.removeEventListener("abort", fP), AP(PP)
        }))
      }))
    }

    function SI() {
      GI(null)
    }

    function GI(PP) {
      var JP, RP, AP, fP;
      (Wg(null === PP ? "left" : "replaced"), null === (JP = zw) || void 0 === JP || JP.left(), function() {
        const PP = rl;
        null !== PP && BI(PP, "left")
      }(), null === mG || mG.left) || (mG.left = !0, null === (fP = (0, QP.h)()) || void 0 === fP || fP.socketLeft(), (0, jP.r)({
        websocketUrl: null
      }));
      hl && (0, EJ.l)(hl, new DOMException("the join was left", "AbortError")), zI(null !== PP), null === (RP = uG) || void 0 === RP || RP.leave();
      const sP = Dl;
      null !== PP && rs.e.setGame(PP.game), jI(null, null !== (AP = null === PP || void 0 === PP ? void 0 : PP.controller) && void 0 !== AP ? AP : null), null === sP || void 0 === sP || sP.leave(), null === PP && (II = !0, gI()), yI(0), (0, CJ.h)()
    }

    function lI() {
      return null !== pG && 0 !== (pG.headerWord(qR.K.LoadSteps) & qR.V.PlayerBound) && Fg() && !Xw.isShown()
    }

    function wI() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const JP = performance.now();
      return (0, sA.j)(PP, JP - Bl, JP - Ql)
    }
    let II = !1;

    function gI() {
      const PP = pG;
      !II || jl || ew || (II = !1, Bw || null === PP || PP.isStopped || PP.releaseLeftGame())
    }

    function jI(PP, JP) {
      null !== JP && JP !== hl && (ow = document.hidden), null === PP ? Nw.end() : null === Dl && Nw.join(lI), Dl = PP, hl = JP, mw.joined(PP), null === Dl && null === hl || (II = !1), null === Dl && null === hl && rs.e.setGame(void 0)
    }

    function vI(PP) {
      jI(PP, hl)
    }

    function yI(PP) {
      const JP = pG;
      return null !== lG && !Bw && null !== JP && !JP.isStopped && (!!lG(JJ.f, 0, (0, JJ.v)(PP)) && (zl = !0, 0 === PP || jl || hg(JP, !1, "all"), !0))
    }

    function zI() {
      var PP, JP;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, YA.c)();
      const RP = null !== (PP = null === (JP = Ol) || void 0 === JP ? void 0 : JP.overflow) && void 0 !== PP ? PP : null;
      Ol = null, null !== RP && (0, ZA.reportEventOverflow)(RP, nG)
    }

    function pI() {
      null !== Dl || null !== hl ? SI() : NI()
    }

    function xI(PP, JP) {
      console.warn(`${KS} the event buffer refused records in ${JP} frames (categories ${PP})`), Bw || (null !== Ol ? LI(Ol, PP, JP) : null !== hl && function(PP, JP, RP) {
        var AP;
        const fP = function(PP, JP) {
          return null === PP ? "drop" : PP.activated ? "keep" : 0 !== (JP & qR.w.NetSession) ? "fail" : "drop"
        }((null === (AP = Kl) || void 0 === AP ? void 0 : AP.join) === PP ? Kl : null, JP);
        "keep" === fP ? dl = {
          mask: JP,
          frames: RP
        } : "fail" === fP && (0, EJ.l)(PP, new Error("the join's net session was lost to an event overflow"))
      }(hl, PP, JP))
    }

    function LI(PP, JP, RP) {
      const AP = PP.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      AP.frames += RP, AP.acks++, AP.mask |= JP;
      const fP = function(PP, JP, RP) {
        if (0 === (PP & qR.w.NetSession)) return "none";
        const AP = null !== JP.rejoinedAt && RP - JP.rejoinedAt < bf;
        return null === JP.rejoin || AP ? "fail" : "rejoin"
      }(JP, PP, performance.now());
      "none" !== fP && queueMicrotask((() => {
        if (Ol !== PP) return;
        const JP = "rejoin" === fP && wI();
        AP.outcome = JP ? "rejoined" : "failed", aI(function(PP, JP) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: PP,
            automaticallyReconnect: JP,
            requiresRefresh: !1
          }
        }(null !== PP.rejoin, JP), PP.rejoin, JP), SI(), JP && (el = performance.now())
      }))
    }

    function HI() {
      qw && function(PP, JP) {
        let {
          mesh: RP,
          worldgen: AP,
          modelPool: fP
        } = PP;
        "landingPage" === JP ? (null === RP || void 0 === RP || RP.stopWorkers(), null === AP || void 0 === AP || AP.stopWorker(), null === fP || void 0 === fP || fP.stopWorkers()) : ((0, jJ.j)(JP) || "inGame" === JP) && (null === RP || void 0 === RP || RP.restartWorkers(), null === fP || void 0 === fP || fP.startWorkers())
      }({
        mesh: cG,
        worldgen: rG,
        modelPool: CG
      }, jJ.e.get("gameState"))
    }

    function ZI(PP) {
      ew = PP, dw && nI(dw, PP), gI()
    }

    function nI(PP, JP) {
      PP.style.visibility = JP ? "visible" : "hidden"
    }

    function DI(PP) {
      var JP;
      const RP = PP.roomName,
        AP = null !== (JP = PP.joinOptions.lobbyName) && void 0 !== JP ? JP : null;
      return () => {
        PI(RP, AP)
      }
    }

    function TI() {
      return RP.e(139).then((() => RP(58610))).then((PP => {
        let {
          invalidateGuestTrafficCode: JP
        } = PP;
        return JP()
      })).catch((PP => {
        console.warn(`${KS} the cached traffic code could not be dropped`, PP)
      }))
    }

    function hI(PP, JP, RP) {
      var fP, sP, SP;
      let GP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Bw) return;
      if ((null === (fP = Ol) || void 0 === fP ? void 0 : fP.conn) !== PP) return void(null !== hl && bl.set(PP, {
        code: JP,
        reason: RP
      }));
      Wg("lost");
      const lP = (null === (sP = Ww) || void 0 === sP ? void 0 : sP.conn) !== PP,
        {
          rejoin: wP,
          game: IP,
          joinedAt: gP
        } = Ol;
      zI(), KI();
      const jP = (0, PJ.f)(JP, (0, uf.h)(PP));
      if (console.info(`${KS} the game's connection closed with code ${JP} (${null!==(SP=jP.name)&&void 0!==SP?SP:"unrecognised"})`), JP === AP.b.gameOrPluginKick.code || GP || (0, ZA.reportDisconnect)(jP, nG, {
          closeReason: RP,
          sinceJoinedMs: performance.now() - gP,
          game: IP
        }), jP.requiresRefresh) {
        const PP = "outdatedVersion" === jP.name,
          RP = new Error(`the game's connection closed with code ${JP}`),
          AP = () => null === Ol && null === hl;
        return void wj({
          site: ZA.JOIN_SITE,
          error: RP,
          outdated: PP
        }, (() => {
          AP() && aI(jP, null, !1)
        }), {
          stillWanted: AP
        })
      }
      const vP = jP.canReconnect ? wP : null,
        yP = null !== vP && (jP.automaticallyReconnect || lP && ow && "inactivity" === jP.name) && wI(JP);
      aI(jP, vP, yP)
    }

    function aI(PP, JP, RP) {
      var fP;
      let sP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Kw) return;
      rs.e.unwantedLeave(RP && null !== JP && 0 === Ml.size), null === (fP = Cl) || void 0 === fP || fP.abort();
      const SP = new AbortController;
      Cl = SP;
      const GP = null === JP ? null : () => {
        SP.signal.aborted || (SP.abort(), JP())
      };
      if (RP && null !== GP) {
        const JP = PP.code === AP.b.roomOutOfMemory.code;
        Bl = performance.now(), JP && (Ql = Bl);
        const RP = new TR.d(sA.e, (() => {
          Bl = performance.now(), JP && (Ql = Bl), GP()
        }));
        SP.signal.addEventListener("abort", (() => {
          RP.stop()
        }))
      }
      const lP = {
        code: PP.code,
        name: PP.name,
        reason: PP.reason,
        reasonKey: sP.reasonKey,
        reconnect: GP,
        reconnecting: RP,
        requiresRefresh: PP.requiresRefresh,
        canPlayAgain: sP.canPlayAgain
      };
      if (Ml.size > 0)
        for (const AP of [...Ml]) try {
          AP(lP)
        } catch (wP) {
          console.error(`${KS} an unwanted-leave listener threw`, wP)
        } else iJ((0, TJ.k)(PP, null !== GP, RP), SP.signal).then((JP => {
          JP && (null !== GP ? GP() : PP.requiresRefresh && (0, gJ.h)())
        }))
    }
    const YI = {
      attachSocket: PP => oI(PP),
      onConnection: PP => (Vl.add(PP), () => {
        Vl.delete(PP)
      }),
      sendRaw: (PP, JP) => {
        const RP = mG;
        return null !== RP && RP.conn === PP && eg(RP, JP)
      },
      leaveRoom: yI,
      closeSocket: PP => {
        var JP;
        (null === (JP = mG) || void 0 === JP ? void 0 : JP.conn) === PP && NI()
      },
      flushNet: cI
    };

    function iI(PP) {
      var JP;
      let {
        aux: RP,
        payload: AP
      } = PP;
      null === (JP = pG) || void 0 === JP || JP.queueOptions(RP, AP)
    }

    function WI(PP, JP) {
      iI(function(PP, JP) {
        return ts = PP ? {
          preventMovement: JP
        } : null, PP ? bs(JP) : {
          aux: kR.bc.AdEnd,
          payload: Us
        }
      }(PP, JP))
    }

    function mI(PP) {
      var JP;
      Hl = PP, null === (JP = pG) || void 0 === JP || JP.setUiPrefs(PP)
    }

    function OI(PP, JP) {
      ZG.setMaster(PP, JP)
    }

    function rI(PP) {
      var JP;
      Zl = PP, null === (JP = pG) || void 0 === JP || JP.setEnvPrefs(PP)
    }

    function XI(PP) {
      var JP;
      nl = PP, null === (JP = pG) || void 0 === JP || JP.setLookPrefs(PP)
    }

    function oI(PP) {
      var JP;
      let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(PP.url).origin,
        AP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (PP.readyState === WebSocket.CLOSING || PP.readyState === WebSocket.CLOSED) return console.warn(`${KS} a closing or closed socket can't be attached`), null;
      const fP = pG;
      if (!fP || fP.isStopped) return console.warn(`${KS} no core is running to attach a socket to`), PP.close(), null;
      if (null === (0, QP.h)()) return console.warn(`${KS} the game has not started to attach a socket to`), PP.close(), null;
      if (fl > kR.s) return console.warn(`${KS} this core has attached all the sockets it can; reload to play on`), PP.close(), null;
      if (zl && !jl && (hg(fP, !1, "all"), fP.isStopped || Bw)) return PP.close(), null;
      NI();
      const sP = fl++;
      if (!tI(fP, "open", sP, AP ? kR.ac.Resume : 0)) return PP.close(), null;
      AP || QJ.b.reset(), Kl = null === hl ? null : {
        join: hl,
        conn: sP,
        activated: !1
      }, PP.binaryType = "arraybuffer";
      const SP = new vA.b((() => {
          ! function(PP, JP) {
            if (mG !== JP || PP.isStopped || null === qI(JP, ES)) return;
            JP.detach(), mG = null, kI(PP, JP, ES, "", !0), JP.ws.close()
          }(fP, GP)
        })),
        GP = {
          ws: PP,
          conn: sP,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: AP,
          token: null,
          detach: () => {
            SP.dispose(), PP.removeEventListener("message", lP), PP.removeEventListener("open", wP), PP.removeEventListener("close", IP)
          }
        },
        lP = PP => {
          if (PP.data instanceof ArrayBuffer) {
            var JP;
            const RP = new Uint8Array(PP.data);
            SP.heard(), GP.token = null !== (JP = (0, yA.b)(RP)) && void 0 !== JP ? JP : GP.token,
              function(PP, JP, RP) {
                Jj(PP, (() => {
                  PP.rings.net.writeFrame(JP, RP) || PP.crash(JA.z, `a socket frame of ${RP.byteLength} bytes did not fit the net-in ring`)
                }));
                const AP = PP.rings.net.cursor >= VS;
                !Sj() && (AP || PP.netWrittenSinceFrame >= bS) && hg(PP, !1, document.hidden ? "all" : "budget");
                lj(PP)
              }(fP, sP, RP)
          }
        },
        wP = () => {
          AP || (0, yP.D)("wasm_socket_open", performance.now());
          for (const JP of GP.pending.splice(0)) PP.send(JP);
          GP.pendingBytes = 0
        },
        IP = PP => {
          if (mG === GP && fP.rings.net.cursor > 0 && hg(fP, !1, "all"), mG === GP) {
            if (GP.detach(), mG = null, kI(fP, GP, PP.code, PP.reason) || FI(fP, GP)) return;
            tI(fP, "close", sP), eI(sP, GP.left), hI(sP, PP.code, PP.reason)
          }
        };
      return PP.addEventListener("message", lP), PP.addEventListener("open", wP), PP.addEventListener("close", IP), mG = GP, null === (JP = (0, QP.h)()) || void 0 === JP || JP.socketAttached(sP), (0, jP.r)({
        websocketUrl: RP
      }), sP
    }

    function NI() {
      const PP = mG;
      if (!PP) return;
      const JP = pG,
        RP = PP.resume;
      RP && (cI(), mG !== PP) || (mG = null, PP.detach(), PP.ws.close(), null !== JP && (FI(JP, PP) || RP && kI(JP, PP, uS)) || (null !== JP && tI(JP, "close", PP.conn), eI(PP.conn, PP.left)))
    }

    function cI() {
      const PP = pG;
      null !== PP && !PP.isStopped && !Bw && !jl && PP.rings.net.cursor > 0 && hg(PP, !1, "all")
    }

    function FI(PP, JP) {
      var RP;
      if (!JP.resume) return !1;
      const AP = rl;
      return null !== AP && null !== JP.token && "" !== JP.token && (AP.pendingHold = {
        conn: JP.conn,
        token: `${AP.roomId}:${JP.token}`
      }), tI(PP, "close", JP.conn), null === (RP = (0, QP.h)()) || void 0 === RP || RP.socketDetached(JP.conn), !0
    }

    function kI(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const sP = qI(JP, RP);
      if (null === sP) return !1;
      const {
        held: SP,
        token: GP,
        game: lP,
        joinedAt: wP
      } = sP;
      if (!tI(PP, "close", JP.conn, kR.w.Held)) return !0;
      console.warn(`${KS} the game's connection ${fP?"went silent":`dropped with code ${RP}`}, holding it`);
      const IP = {
        closeReason: AP,
        sinceJoinedMs: performance.now() - wP,
        game: lP
      };
      return (0, ZA.reportDisconnect)((0, PJ.f)(RP), nG, IP, fP ? "silent" : void 0), SP.heldConn = JP.conn, SP.dropCode = RP, SP.pendingHold = {
        conn: JP.conn,
        token: `${SP.roomId}:${GP}`
      }, jl || hg(PP, !1, "all"), !0
    }

    function qI(PP, JP) {
      const RP = rl,
        fP = Ol,
        sP = PP.token;
      return null === RP || null === fP || Bw || PP.left || fP.conn !== PP.conn || null === sP || "" === sP ? null : (0, AP.f)(JP) && RP.resume.canHoldSeat() ? {
        held: RP,
        token: sP,
        game: fP.game,
        joinedAt: fP.joinedAt
      } : null
    }

    function eI(PP, JP) {
      var RP;
      null === (RP = (0, QP.h)()) || void 0 === RP || RP.closeGame(PP), (0, Ms.e)().close(PP), JP || (0, jP.r)({
        websocketUrl: null
      })
    }

    function dI() {
      const PP = ql;
      if (null === PP) return;
      const JP = (0, QP.h)();
      Bw || null === JP || JP.mq(PP) ? ql = null : performance.now() - pl.pause >= AG && (pl.pause = performance.now(), console.warn(`${KS} the cmd ring had no room for SetPaused(${PP}): written before the next frame`))
    }

    function KI() {
      const PP = rl;
      rl = null, null === PP || void 0 === PP || PP.resume.dispose()
    }

    function BI(PP, JP) {
      var RP, AP;
      const {
        heldConn: fP
      } = PP, sP = PP.resume.resumingConn;
      PP.heldConn = 0, PP.pendingHold = null, rl === PP && (rl = null), "left" === JP ? PP.resume.leave() : PP.resume.dispose(), 0 === kl || (null === (RP = mG) || void 0 === RP ? void 0 : RP.conn) !== kl || "left" === JP && (null === (AP = Dl) || void 0 === AP ? void 0 : AP.conn) === kl || UI(kl), "gaveUp" === JP && 0 !== sP && UI(sP), 0 !== fP && "refused" !== JP && (console.info(`${KS} the game held through its drop ${"left"===JP?"was left":"is given up"}`), null === pG || pG.isStopped || tI(pG, "close", fP), eI(fP, !1))
    }

    function QI(PP, JP) {
      const RP = JP.indexOf(":");
      return {
        roomId: RP < 0 ? PP.roomId : JP.slice(0, RP),
        roomToken: JP.slice(RP + 1)
      }
    }

    function CI(PP) {
      (0, pR.logClientMeasurement)("join_preload", PP, {
        client: "wasm"
      })
    }

    function MI(PP) {
      var JP;
      Xl = PP;
      const RP = PP.replayOffer && Fl !== PP.conn;
      cl = RP ? PP.conn : 0, ol = RP || Nl.has(PP.conn) ? 0 : PP.conn, oP.admitted(), PP.conn === kl && (kl = 0);
      const AP = rl;
      null !== AP && (null === (JP = Ol) || void 0 === JP ? void 0 : JP.conn) === PP.conn && AP.resume.onInitialInfo(PP)
    }

    function UI(PP) {
      var JP;
      const RP = mG;
      (null === RP || void 0 === RP ? void 0 : RP.conn) === PP && (RP.left = !0, null === (JP = (0, QP.h)()) || void 0 === JP || JP.socketLeft(), (0, jP.r)({
        websocketUrl: null
      }), yI(PP) ? setTimeout((() => {
        mG === RP && NI()
      }), JJ.e) : NI())
    }

    function tI(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fP = !1;
      return Jj(PP, (() => {
        const {
          net: sP
        } = PP.rings;
        fP = "open" === JP ? sP.writeOpen(RP, AP) : sP.writeClose(RP, AP), fP || PP.crash(JA.z, `a socket ${JP} did not fit the net-in ring`)
      })), fP
    }

    function bI(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const fP = "noContext" === JP ? "noContext" : "blockedAfterLoss" === JP ? "graphicsLost" : PP;
      (0, ZA.showUnsupported)(fP, "unsupported", RP, {
        ...AP,
        decline: JP
      })
    }
    const VI = 1500;

    function EI(PP) {
      return (0, uR.l)(PP) && (0, uR.n)(PP)
    }
    const uI = "wasmNoContextWaited";

    function Pg(PP, JP) {
      const RP = (0, uR.n)(PP),
        AP = RP ? (0, uR.fb)() : "",
        fP = JP || (0, uR._)(AP) ? "blockedAfterLoss" : RP ? "noContext" : "unsupported",
        sP = `No WebGPU or WebGL2, and WebGL1 lacks ${PP.missing.join(", ")}`;
      return {
        decline: fP,
        detail: "" === AP ? sP : `${sP}; ${AP}`,
        details: {
          missing: PP.missing.join(",")
        },
        retries: "unsupported" !== fP && qw
      }
    }

    function Jg(PP) {
      console.warn(`${KS} ${PP}: reloading once more onto the wasm client`), (0, ds.q)(), (0, ZA.flushCrashReports)(gJ.b).then(gJ.h, gJ.h)
    }

    function Rg() {
      return qw && "address" !== dJ.v.reason
    }

    function Ag(PP, JP, RP, AP) {
      return Aw(PP, JP, RP, AP)
    }

    function fg() {
      null === Sw || null === pG || pG.isStopped || Bw || null !== UG || null === lG || (UG = Sw(lG, Gg, lg().follow))
    }

    function sg() {
      var PP, JP, RP;
      return null !== (PP = null === (JP = LG) || void 0 === JP || null === (RP = JP.textures) || void 0 === RP ? void 0 : RP.files()) && void 0 !== PP ? PP : null
    }

    function Sg(PP) {
      lg().follow((JP => {
        null !== JP && Promise.all([Promise.all([RP.e(260), RP.e(59)]).then((() => RP(58646))), (0, ds.Q)()]).then((PP => {
          let [{
            followPagePackFiles: RP
          }, AP] = PP;
          const fP = null === AP || (0, uR.l)(AP) ? "webgl" : AP.backend;
          RP(JP, Os.d, fP, (PP => {
            Os.d.setPageFiles(PP)
          }), Gg)
        }), (JP => {
          console.warn(`${KS} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, JP), PP()
        }))
      }))
    }

    function Gg(PP, JP) {
      console.warn(`${KS} ${PP}`, JP)
    }

    function lg() {
      return xG ??= new SS({
        load: PP => Promise.all([RP.e(260), RP.e(75)]).then((() => RP(58653))).then((JP => {
          let {
            startPageTexturePackFeed: RP
          } = JP;
          return RP(Gg, PP)
        })),
        store: vR.g,
        xg: PP => {
          aG.then((() => {
            (0, ZA.reportTexturePackFeedLoadFailure)(PP, nG)
          }))
        }
      }), xG
    }
    const wg = PP => lg().follow(PP);

    function Ig() {
      return lg().loaded()
    }
    const gg = function(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          fP = 0;
        return async function(sP, SP) {
          let GP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const lP = ++fP,
            wP = AP() + JP,
            IP = await
          function(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((AP => {
              const fP = setTimeout((() => {
                AP(null), PP.then((PP => {
                  null !== PP && (PP.joinedWithout(), RP(PP))
                }))
              }), JP);
              PP.then((PP => {
                clearTimeout(fP), AP(PP)
              }))
            }))
          }(PP(sP), JP, (PP => {
            lP === fP && GP() && SP(PP, AP() + JP).catch((PP => {
              RP("the texture pack step after the join failed", PP)
            }))
          }));
          return null === IP ? null : SP(IP, wP)
        }
      }((PP => (0, OJ.o)(PP) ? lg().request() : lg().forJoin()), sS.d, Gg),
      jg = function(PP, JP) {
        let RP = !1;
        return {
          setGamePackConfirm: PP => {
            RP = null !== PP, JP(PP)
          },
          packStep: (JP, AP, fP) => PP(JP, AP, (() => RP && fP()))
        }
      }(gg, (PP => {
        lg().setGamePackConfirm(PP)
      }));

    function vg(PP) {
      jg.setGamePackConfirm(PP)
    }

    function yg() {
      if (Bw || null !== gw || null === Gw || null === Iw) return;
      const {
        backend: PP,
        canvas: JP,
        fallbackReason: RP,
        adapterVendor: AP
      } = Iw, fP = Gw;
      Gw = null;
      try {
        gw = fP({
          backend: PP,
          canvas: JP,
          fallbackReason: RP,
          adapterVendor: AP,
          joinedGame: () => Bw ? null : Dl,
          canSend: () => !Bw && null !== Dl && Dl.conn === ol,
          inGame: pg,
          shaderPackReach: () => {
            var PP, JP;
            return null !== (PP = null === (JP = uG) || void 0 === JP ? void 0 : JP.reachInJoinedGame()) && void 0 !== PP ? PP : null
          },
          bz: () => tG,
          msaa: () => ww > 1,
          writeCmd: (PP, JP, RP) => null !== lG && lG(PP, JP, RP),
          takeFailedMeshJobs: () => {
            var PP, JP;
            return null !== (PP = null === (JP = cG) || void 0 === JP ? void 0 : JP.takeFailedMeshJobs()) && void 0 !== PP ? PP : 0
          },
          readLoadCounts: PP => {
            var JP, RP;
            return null !== (JP = null === (RP = pG) || void 0 === RP ? void 0 : RP.readLoadCounts(PP)) && void 0 !== JP && JP
          },
          mainStalled: (PP, JP, RP, AP) => {
            (0, ZA.reportMainStall)(PP, JP, RP, AP, nG)
          },
          Aq: PP => {
            var JP, RP, AP;
            return null !== (JP = null === (RP = Jw) || void 0 === RP || null === (AP = RP.Aq) || void 0 === AP ? void 0 : AP.call(RP, PP)) && void 0 !== JP ? JP : -1
          }
        })
      } catch (sP) {
        console.error(`${KS} the frame telemetry didn't start`, sP)
      }
    }

    function zg(PP, JP) {
      try {
        var RP, AP, fP;
        const sP = El && null !== (RP = null === (AP = pG) || void 0 === AP || null === (fP = AP.lastHeader) || void 0 === fP ? void 0 : fP.renderPending) && void 0 !== RP ? RP : 0;
        (0, Yf.g)(JP, PP, pg() && !(null !== ts), sP)
      } catch (sP) {
        (0, Yf.x)(), console.error(`${KS} the quality steps stopped`, sP)
      }
    }

    function pg() {
      return null !== Dl && Ww === Dl && !Bw
    }

    function xg(PP) {
      const JP = gw;
      gw = null;
      try {
        null === JP || void 0 === JP || JP.stop()
      } catch {}
      console.error(`${KS} the frame telemetry threw: it stops`, PP)
    }

    function Lg(PP) {
      var JP, RP, AP, fP;
      if ((0, Ms.e)().fire(PP), "message" === PP.type) {
        if (vl++, PP.GI === kR.Ic.ERROR && null !== hl) {
          var sP;
          const {
            text: JP,
            dropsCache: RP
          } = (0, PJ.l)((new TextDecoder).decode(PP.payload));
          Ul ||= RP, (null === (sP = Kl) || void 0 === sP ? void 0 : sP.conn) === PP.conn && (tl = JP)
        } else if (PP.GI === qR.pc.ResumeComplete) {
          var SP;
          Fl = PP.conn, PP.conn === cl && (cl = 0, ol = Nl.has(PP.conn) ? 0 : PP.conn), null === (SP = rl) || void 0 === SP || SP.resume.onResumeComplete(PP.conn)
        }
        return
      }
      PP.phase === kR.z.Left ? yl = PP.conn : PP.phase === kR.z.Activated && (null === (JP = Kl) || void 0 === JP ? void 0 : JP.conn) === PP.conn ? Kl.activated = !0 : PP.phase === kR.z.Resumed ? function(PP) {
        var JP, RP;
        kl = PP;
        const AP = rl;
        if (null === AP || 0 === AP.heldConn || (null === (JP = mG) || void 0 === JP ? void 0 : JP.conn) !== PP || !mG.resume || null === Ol) return;
        console.info(`${KS} the game resumed on conn ${PP}, waiting for its InitialInfo`);
        const fP = AP.heldConn;
        AP.heldConn = 0, mG.resume = !1, Ol.conn = PP, (null === (RP = Wl) || void 0 === RP ? void 0 : RP.conn) === fP && (Wl = {
          conn: PP,
          info: Wl.info
        }), QJ.b.apply({
          shopInfo: null,
          _shopVersion: rJ.b
        })
      }(PP.conn) : PP.phase === kR.z.Held ? function(PP) {
        var JP;
        const RP = rl,
          AP = null !== (JP = null === RP || void 0 === RP ? void 0 : RP.pendingHold) && void 0 !== JP ? JP : null;
        if (null !== RP && null !== AP && AP.conn === PP) return RP.pendingHold = null, RP.heldConn = PP, kl = 0, console.warn(`${KS} the core holds the game, reconnecting`), void RP.resume.onDropped(AP.token);
        if (PP === kl) {
          kl = 0;
          const JP = pG;
          null === JP || JP.isStopped || (console.info(`${KS} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), tI(JP, "close", PP))
        }
      }(PP.conn) : PP.phase === kR.z.Closed && (null === (RP = rl) || void 0 === RP || null === (AP = RP.pendingHold) || void 0 === AP ? void 0 : AP.conn) === PP.conn && (rl.heldConn === PP.conn ? function(PP) {
        const JP = PP.heldConn,
          RP = PP.dropCode;
        BI(PP, "refused"), console.info(`${KS} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          eI(JP, !1), hI(JP, RP, "", !0)
        }))
      }(rl) : rl.pendingHold = null), PP.phase !== kR.z.Held && PP.phase !== kR.z.Left && PP.phase !== kR.z.Closed || (Nl.add(PP.conn), PP.conn === ol && (ol = 0));
      const GP = Object.keys(kR.z).find((JP => kR.z[JP] === PP.phase)),
        lP = 0 === PP.code ? "" : ` (code ${PP.code})`;
      console.info(`${KS} conn ${PP.conn}: ${null!==GP&&void 0!==GP?GP:PP.phase}${lP}, ${vl} raw messages so far`), (null === (fP = Dl) || void 0 === fP ? void 0 : fP.conn) !== PP.conn || PP.phase !== kR.z.Left && PP.phase !== kR.z.Closed || vI(null), il !== PP.conn || PP.phase !== kR.z.Left && PP.phase !== kR.z.Closed || (il = null, null === Dl && null === hl && rs.e.setGame(void 0));
      for (const IP of [...Vl]) try {
        IP(PP.conn, PP.phase, PP.code)
      } catch (wP) {
        (0, eR.l)(wP, `${KS} a connection listener threw`)
      }
    }
    const Hg = 9e4,
      Zg = 1e3;

    function ng() {
      (0, ds.q)(), kw.forget(), null === Dl && null === hl || (0, NA.h)(), queueMicrotask((() => {
        try {
          Kg()
        } catch (PP) {
          console.warn(`${KS} stopping before the reload threw`, PP)
        }(0, ZA.flushCrashReports)(gJ.b).then(gJ.h, gJ.h)
      }))
    }

    function Dg() {
      const PP = pG;
      null === PP || PP.isStopped || null === mG || jl || !PP.hasPendingCommands() || hg(PP, !1, "budget")
    }

    function Tg(PP) {
      var JP;
      const RP = Dl;
      PP.persisted || null === RP || (null === (JP = mG) || void 0 === JP ? void 0 : JP.conn) !== RP.conn || mG.left || RP.leave()
    }

    function hg(PP, JP, AP) {
      let fP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const sP = jl;
      jl = !0;
      try {
        const sP = PP.rings.net.cursor >= VS;
        sP && "all" !== AP && !document.hidden && Cg("backlog", `a shown tab's net-in is ${PP.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(PP, JP, AP, fP) {
          var sP, SP, GP, lP, wP;
          if (Bw) return !1;
          if (Jj(PP, Yg), Bw || PP.isStopped) return !1;
          kg() && Rl("modelsIn");
          dI(), sl = performance.now(), yl = null, zl = !1, (0, BP.M)(), null === (sP = KG) || void 0 === sP || sP.beforeFrame(), Bf(sl, PP), (0, BP.G)(sl, ig), gl = !0;
          const IP = JP && Fg();
          let gP;
          try {
            gP = PP.frame(sl, IP, AP)
          } finally {
            gl = !1
          }
          if (!gP) return !1;
          lw.observe(null !== (SP = null === (GP = PP.lastHeader) || void 0 === GP ? void 0 : GP.chunksCancelled) && void 0 !== SP ? SP : 0);
          const jP = PP.lastFrameKind,
            vP = (0, IR.c)(jP);
          (function(PP) {
            null !== zS && zS.afterFrame(performance.now(), PP)
          })(vP), null === (lP = vw) || void 0 === lP || lP.frame(PP, sl, jP), null === (wP = yw) || void 0 === wP || wP.frame(PP, sl), JP && (rw = vP);
          vP && ((0, fR.c)(sl), Yw.frame(sl), Nw.end());
          if (null !== gw) try {
            gw.frameRan(PP, sl, performance.now(), jP)
          } catch (xP) {
            xg(xP)
          }
          "drawn" === jP && cg() && function() {
            for (const PP of [...qs]) PP()
          }();
          PP.forEachNetOut(qg);
          const zP = mG;
          null !== yl && (null === zP || void 0 === zP ? void 0 : zP.conn) === yl && eg(zP, JJ.j);
          Ng(PP), mw.watching && function(PP) {
            const JP = mw.frame(Ww, PP.headerWord(qR.K.LoadSteps));
            if (null === JP) return;
            setTimeout((() => {
              Dl === JP && Ww !== JP && (0, yP.s)()
            }), 0)
          }(PP);
          (function(PP) {
            const JP = 0 !== (PP.headerWord(qR.K.LoadSteps) & qR.V.JoinPreload);
            JP !== Yl && (Yl = JP, (0, ZA.setCrashAdPreload)(JP), (0, YA.H)())
          })(PP), JP && (! function(PP) {
            var JP, AP, fP, sP, SP;
            if (null === Dl || !Fg()) return;
            const GP = PP.headerWord(qR.K.LoadSteps);
            null === aw || Ww === Dl && !aw.frame(sl, 0 !== (GP & qR.X.TerrainDrawn)) || (aw = null);
            if (0 === (GP & qR.V.PlayerBound)) return;
            const lP = PP.lastHeader,
              wP = !El || 0 === (null === lP || void 0 === lP ? void 0 : lP.renderPending);
            !Hw && wP && (Hw = !0, performance.mark(tS));
            if (Ww === Dl) return;
            const IP = null !== (JP = null === lP || void 0 === lP ? void 0 : lP.firstView) && void 0 !== JP ? JP : kR.T.NotYet;
            if (El && IP === kR.T.NotYet) return;
            if (Lw && (!0 !== (null === (AP = (0, QP.h)()) || void 0 === AP ? void 0 : AP.isSessionLive) || !wP)) return;
            var gP;
            Ww = Dl, Nw.shown(), El && null !== Ol && (0, Ef.d)(Ol.game, null !== (gP = PP.firstViewTerrainCodes()) && void 0 !== gP ? gP : []);
            const jP = Dl;
            if (setTimeout((() => {
                Dl === jP && (0, yP.q)()
              }), 0), null === (fP = uG) || void 0 === fP || fP.playable(), function() {
                clearTimeout(WG), WG = setTimeout((() => {
                  pg() && fj((PP => {
                    let {
                      prefetchWorldgenWorker: JP
                    } = PP;
                    JP()
                  }))
                }), SG)
              }(), DR(jP, sj), Lw) return;
            Lw = !0, Yw.shown(), performance.mark(Vs.c), null === (sP = yw) || void 0 === sP || sP.view(), (0, EA.h)("render") && Promise.all([RP.e(101), RP.e(63)]).then((() => RP(6671))).then((PP => {
              let {
                renderDebugPlayable: JP
              } = PP;
              JP()
            }), (PP => {
              console.warn("The render debug topic didn't load", PP)
            }));
            const vP = Math.round(performance.now()),
              zP = PP.readViewQueuedPrograms();
            null !== zP && (0, yP.D)("wasm_view_links", vP, (0, pP.Nb)(zP));
            const xP = null === hw || null === Dw ? 0 : Math.max(0, Dw - hw),
              LP = null === hw ? null : Math.max(0, vP - hw),
              HP = El ? PP.readFirstViewWait(xP, null !== LP && void 0 !== LP ? LP : 0) : null;
            null !== HP && (0, yP.C)(HP);
            let ZP = null;
            if (El && IP !== kR.T.Drawn) {
              const JP = IP === kR.T.HeldBackstop ? "held_draws" : "long",
                {
                  cause: RP
                } = rg(PP);
              if (console.warn(`${KS} playable at ${vP} ms on the first view's ${JP} backstop, ${RP}: it wasn't drawn whole in time`), ZP = {
                  backstop: JP,
                  cause: RP
                }, (0, yP.D)("wasm_view_backstop", vP, `${JP}:${RP}`), "long" === JP) {
                var nP, DP;
                const JP = null !== (nP = null === (DP = Ol) || void 0 === DP ? void 0 : DP.game) && void 0 !== nP ? nP : "";
                aw = new cA.e((() => {
                  const {
                    cause: RP,
                    census: AP
                  } = rg(PP);
                  (0, ZA.reportFirstViewNoTerrain)(JP, RP, AP, nG), (0, eJ.n)("noTerrain")
                }))
              }
            } else console.info(`${KS} playable at ${vP} ms${El?"":" (no renderer)"}`);
            null === (SP = vw) || void 0 === SP || SP.playable({
              at: vP,
              sinceBoundMs: LP,
              rendererBound: El,
              shownBy: ZP
            }), setTimeout(sw, 0), (0, tJ.f)().catch((PP => {
              console.error(`${KS} item sprites didn't load, so item particles show the missing texture`, PP)
            })), ns.d.warm()
          }(PP), vP && null !== Dl && 0 !== (PP.headerWord(qR.K.LoadSteps) & qR.X.MeshLanded) && (Ow = Dl), (0, Ds.j)(null !== Dl && Ow === Dl && Ww !== Dl), (0, Ds.k)(null !== Dl));
          (0, JA.R)(PP, {
            worldgen: rG,
            mesh: cG
          }),
          function(PP) {
            PP.forEachEvent(Cf);
            for (const JP of Qf) try {
              (0, kf.e)(JP)
            } catch (xP) {
              if ((0, eR.j)(xP)) {
                PP.crashOn(JA.n, xP);
                break
              }
              console.error(`${ef} an input action listener threw`, xP)
            }
            Qf.length = 0
          }(PP), fP && (0, wR.c)();
          return !PP.isStopped
        }(PP, JP, "all" === AP || sP, fP)
      } finally {
        jl = sP, sP || (Gl = performance.now(), gI())
      }
    }

    function ag(PP) {
      console.error(`${KS} a frame-start listener threw`, PP)
    }

    function Yg() {
      var PP, JP, RP, AP;
      null === (PP = QG) || void 0 === PP || PP.drain(lG, wG), null === (JP = bG) || void 0 === JP || JP.drain(lG), null === (RP = VG) || void 0 === RP || RP.drain(performance.now()), fw(lG), null === (AP = UG) || void 0 === AP || AP.drain()
    }

    function ig(PP) {
      console.error(`${KS} a before-frame listener threw`, PP)
    }

    function Wg(PP) {
      var JP, RP;
      const AP = pG;
      if (null === AP) return;
      if (AP.isStopped || Bw || (0, ds.d)()) return void Yw.shown();
      const fP = Yw.end(PP, performance.now());
      if (null === fP) return;
      const {
        cause: sP,
        census: SP,
        loadSteps: GP
      } = rg(AP), lP = {
        cause: sP,
        bound: 0 !== (GP & qR.V.PlayerBound),
        preload: 0 !== (GP & qR.V.JoinPreload),
        startupLoaded: Fg(),
        renderPending: null !== (JP = null === (RP = AP.lastHeader) || void 0 === RP ? void 0 : RP.renderPending) && void 0 !== JP ? JP : 0,
        wait: AP.readFirstViewWait(0, 0),
        canvasEmpty: null !== Iw && (0, FA.h)(Iw.element, Iw.canvas)
      };
      lP.bound && null === lP.wait && console.warn(`${KS} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ZA.reportFirstViewUnshown)(iw, fP, lP, SP, nG), "hidden" !== PP && "pagehide" !== PP || (0, ZA.flushCrashReports)(gJ.b)
    }

    function mg() {
      document.hidden ? (ow = !0, Wg("hidden")) : Yw.pageShown(performance.now())
    }

    function Og() {
      Wg(document.hidden ? "hidden" : "pagehide")
    }

    function rg(PP) {
      const JP = (0, QP.h)(),
        RP = (0, QP.q)(),
        AP = null === JP || null === RP ? null : RP.readDrawCensus(JP.api),
        fP = PP.headerWord(qR.K.LoadSteps);
      return {
        cause: (0, cA.j)(fP, AP),
        census: AP,
        loadSteps: fP
      }
    }
    const Xg = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function og(PP) {
      return Object.entries(Xg).filter((JP => {
        let [RP] = JP;
        return 0 !== (PP & qR.X[RP])
      })).map((PP => {
        let [, JP] = PP;
        return JP
      }))
    }

    function Ng(PP) {
      var JP;
      if (Lw) return void
      function(PP) {
        var JP;
        const RP = !0 === (null === (JP = Kl) || void 0 === JP ? void 0 : JP.activated) ? Kl.join : null,
          AP = nw.take(PP.headerWord(qR.K.LoadSteps), {
            activated: RP,
            joining: hl,
            joined: null !== Dl
          });
        if (0 === AP) return;
        const fP = performance.now();
        for (const sP of og(AP))(0, yP.x)(sP, fP)
      }(PP);
      if (null === Dw && Fg() && (Dw = performance.now()), null === Dl || 0 === (PP.headerWord(qR.K.LoadSteps) & qR.V.PlayerBound) ? hw = null : hw ??= performance.now(), null === hl && null === Dl) return;
      null === Dw || Tw || (Tw = !0, (0, yP.D)("wasm_startup_loaded", Dw));
      let RP = 0;
      null !== Dl ? RP = -1 : !0 === (null === (JP = Kl) || void 0 === JP ? void 0 : JP.activated) && (RP = ~qR.X.TerrainDrawn);
      const AP = PP.headerWord(qR.K.LoadSteps) & RP & ~Zw;
      if (0 === AP) return;
      Zw |= AP;
      const fP = performance.now();
      var sP, SP, GP;
      0 !== (AP & qR.X.PlayerChunk) && (Yw.playerChunk(fP, document.hidden), iw = null !== (sP = null !== (SP = null === (GP = Ol) || void 0 === GP ? void 0 : GP.game) && void 0 !== SP ? SP : al) && void 0 !== sP ? sP : "", (0, ZA.warmCrashCounts)());
      for (const lP of og(AP))(0, yP.D)(lP, fP)
    }

    function cg() {
      return El && Fg()
    }

    function Fg() {
      return EG && kg()
    }

    function kg() {
      return null === QG || QG.startupDone
    }

    function qg(PP, JP) {
      const RP = mG;
      (null === RP || void 0 === RP ? void 0 : RP.conn) === PP ? eg(RP, JP) : Ll++
    }

    function eg(PP, JP) {
      const {
        ws: RP
      } = PP;
      return RP.readyState === WebSocket.OPEN ? (RP.send(JP), !0) : RP.readyState === WebSocket.CONNECTING && PP.pendingBytes + JP.byteLength <= RG ? (PP.pending.push(JP.slice()), PP.pendingBytes += JP.byteLength, !0) : (Ll++, !1)
    }

    function dg() {
      return null !== Dl && cg()
    }

    function Kg() {
      var PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP;
      Bw = !0, Xw.stop(), Nw.end(), (0, IS.endLookDebugTake)(), zS = null, KI(), (0, BP.L)().unlockPointer(), (0, BP.H)(null), null === (PP = BG) || void 0 === PP || PP(), BG = null, null === (JP = (0, QP.q)()) || void 0 === JP || JP.followCursorAim(null), (0, wR.A)(), (0, QP.f)(), ZG.stop(), null === (RP = pw) || void 0 === RP || RP(), pw = null, null === (AP = xw) || void 0 === AP || AP(), xw = null, null === (fP = gw) || void 0 === fP || fP.stop(), gw = null, null === (sP = jw) || void 0 === sP || sP.stop(), jw = null, (0, eA.n)(null), null === (SP = OG) || void 0 === SP || SP(), OG = null, null === (GP = rG) || void 0 === GP || GP.stop(), rG = null, null === (lP = cG) || void 0 === lP || lP.stop(), cG = null, null !== (wP = LG) && void 0 !== wP && null !== (IP = wP.textures) && void 0 !== IP && IP.assets && (0, Ws.o)(null), null === (gP = LG) || void 0 === gP || gP.stop(), LG = null, HG = null;
      const LP = FG;
      FG = null, LP && (LP.stop(), Pj(LP)), null === (jP = bG) || void 0 === jP || jP.dispose(), bG = null, null === (vP = VG) || void 0 === vP || vP.dispose(), VG = null, QG = null, null === (yP = MG) || void 0 === yP || yP(), MG = null, null === (zP = dG) || void 0 === zP || zP(), dG = null, null !== Il && (clearTimeout(Il), Il = null), null === (pP = KG) || void 0 === pP || pP.stop(), KG = null, SI(), rs.e.release(), NI();
      const HP = UG;
      UG = null;
      try {
        null === HP || void 0 === HP || HP.dispose()
      } catch (ZP) {
        console.warn(`${KS} the sky's images didn't release`, ZP)
      }(0, Ts.g)(null), null === (xP = yG) || void 0 === xP || xP.pagePreviews().endSession(null === (0, oJ.o)())
    }

    function Bg(PP, JP) {
      var RP, AP;
      const fP = null !== (RP = null === (AP = FG) || void 0 === AP ? void 0 : AP.details()) && void 0 !== RP ? RP : {},
        sP = PP.site === QS || PP.site === CS || PP.site === ZA.RENDER_RELOAD_SITE || PP.site === MS ? PP.error instanceof WebAssembly.RuntimeError || PP.error instanceof tR.d : !(0, uR.p)(PP.error) && (0, JA.K)(PP);
      sP && PP.error instanceof Error && (0, oJ.X)(PP.error);
      const SP = sP || PP.site === JA.B ? (0, ZA.readTrap)(PP.error) : null,
        GP = null !== SP && (0, KR.g)(SP.kind, SP.refusedBytes) ? SP.refusedBytes : 0,
        lP = (0, pA.l)(),
        wP = null === kG ? (0, Ls.t)(function() {
          try {
            return (0, oJ.w)().buffer.byteLength
          } catch {
            return 0
          }
        }(), GP, lP) : kG.ceilingMayRefuse(GP, lP),
        IP = GP > 0 && !wP && Rg() && !(0, ds.d)() ? (0, pA.n)() : void 0;
      var gP;
      if (Kg(), (0, ds.d)()) return kw.releaseNow(), console.warn(`${KS} the session stopped at ${PP.site} as the page reloads`, PP.error), void((0, uR.p)(PP.error) || (null === (gP = PP.header) || void 0 === gP ? void 0 : gP.lastError) === kR.B.CoreBusy || (0, ZA.reportStoppedCore)(PP, JP, SP, {
        memoryDetails: fP,
        memoryStep: IP
      }));
      (0, ZA.showCrash)(PP, JP, SP, {
        memoryDetails: fP,
        memoryStep: IP
      })
    }

    function Qg(PP) {
      var JP, RP;
      let {
        text: AP,
        reload: fP,
        stillBlocked: sP
      } = PP;
      if (Kw) return;
      Kw = !0, (0, YA.P)(), null === (JP = Cl) || void 0 === JP || JP.abort(), Cl = null, rs.e.release();
      const SP = qw ? null !== (RP = AP.cancel) && void 0 !== RP ? RP : "general:back" : null;
      !async function(PP, JP, RP) {
        let AP = PP;
        for (; await iJ(AP) && JP;) {
          if (null === RP || yR(!1) || yR(!0)) return void(0, gJ.h)();
          AP = RP
        }
        qw && (0, gJ.d)("/")
      }({
        ...AP,
        cancel: SP
      }, fP, null === sP ? null : {
        ...sP,
        cancel: SP
      })
    }

    function Cg(PP, JP) {
      const RP = performance.now();
      return !(RP - pl[PP] < AG) && (pl[PP] = RP, console.warn(`${KS} ${JP}`), !0)
    }

    function Mg(PP) {
      const {
        input: JP,
        net: RP,
        worker: AP
      } = PP.rings, fP = PP.optionsDropped, sP = JP.dropped + fP + RP.dropped + AP.dropped + Ll;
      sP !== xl && Cg("dropped", `${sP} records dropped so far (input ${JP.dropped}, options ${fP}, net ${RP.dropped}, worker ${AP.dropped}, net-out ${Ll})`) && (xl = sP)
    }

    function Ug() {
      var PP, JP;
      const RP = (0, aA.g)();
      if (null === RP) return null;
      const AP = (0, oA.q)(RP);
      return {
        ...AP,
        horizontal: Math.min(AP.horizontal, null !== (PP = null === (JP = FG) || void 0 === JP ? void 0 : JP.shedDistanceInUse()) && void 0 !== PP ? PP : 1 / 0)
      }
    }
    const tg = new WeakSet;

    function bg(PP) {
      var JP, RP;
      return {
        samples: El ? ww : null,
        sunShadows: PP,
        renderDistance: null !== (JP = null === (RP = Ug()) || void 0 === RP ? void 0 : RP.horizontal) && void 0 !== JP ? JP : null
      }
    }

    function Vg(PP) {
      al = PP, (0, YA.H)()
    }

    function Eg() {
      var PP, JP, RP;
      const AP = Ug();
      return {
        ...null === (PP = FG) || void 0 === PP ? void 0 : PP.pageKillSnapshot(),
        renderDistance: null !== (JP = null === AP || void 0 === AP ? void 0 : AP.horizontal) && void 0 !== JP ? JP : null,
        renderDistanceVertical: null !== (RP = null === AP || void 0 === AP ? void 0 : AP.vertical) && void 0 !== RP ? RP : null,
        chunkCap: qG,
        budgetBasis: eG,
        renderBackend: (0, ds.G)(),
        adPreload: Yl,
        ...(0, iA.e)(al)
      }
    }

    function ug() {
      var PP, JP, RP, AP;
      if (null === FG) return {};
      const fP = null !== (PP = null === (JP = Iw) || void 0 === JP ? void 0 : JP.canvas) && void 0 !== PP ? PP : null;
      return {
        ...FG.pageKillSnapshot(),
        renderBackend: (0, ds.G)(),
        canvasW: null !== (RP = null === fP || void 0 === fP ? void 0 : fP.width) && void 0 !== RP ? RP : null,
        canvasH: null !== (AP = null === fP || void 0 === fP ? void 0 : fP.height) && void 0 !== AP ? AP : null,
        canvasMP: null === fP ? null : Math.round(fP.width * fP.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === fP ? null : ww
      }
    }

    function Pj(PP) {
      var JP;
      console.info(`${KS} wasm memory at the session's end`, PP.details());
      const {
        wasmMainMiB: RP,
        wasmWorkersMiB: AP,
        peakStoredChunks: fP
      } = PP.pageKillSnapshot(), sP = navigator.deviceMemory;
      (0, pR.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: RP,
        wasmWorkersMiB: AP,
        peakStoredChunks: fP
      }, {
        client: "wasm",
        renderBackend: null !== (JP = (0, ds.G)()) && void 0 !== JP ? JP : "none",
        os: (0, WA.getOperatingSystem)(),
        deviceMemory: String(null !== sP && void 0 !== sP ? sP : "unreported")
      })
    }

    function Jj(PP, JP) {
      if (!PP.isStopped) try {
        JP()
      } catch (RP) {
        PP.crash(JA.E, RP)
      }
    }

    function Rj() {
      return XG ??= RP.e(93).then((() => RP(58657))).catch((PP => {
        throw XG = null, PP
      })), XG
    }
    async function Aj() {
      const {
        createWorldgenWorker: PP,
        worldgenWorkerReady: JP
      } = await Rj();
      return await JP(), PP
    }

    function fj(PP) {
      var JP;
      null === (JP = XG) || void 0 === JP || JP.then(PP, (() => {}))
    }
    const sj = {
      joined: () => Dl,
      halted: () => Bw
    };

    function Sj() {
      return performance.now() - Math.max(Gl, ll) >= fG
    }

    function Gj(PP) {
      const JP = document.hidden || wl ? "all" : "budget";
      wl = !0;
      const RP = hg(PP, !1, JP);
      var AP;
      RP && (Mg(PP), null === (AP = FG) || void 0 === AP || AP.afterFrame());
      return RP
    }

    function lj(PP) {
      PP.isStopped || 0 === PP.rings.net.cursor || Sj() && !Gj(PP) || PP.rings.net.cursor > 0 && performance.now() - ll >= fG / 2 && function(PP) {
        Il ??= setTimeout((() => {
          Il = null, lj(PP)
        }), fG)
      }(PP)
    }

    function wj(PP, JP) {
      return async function(PP, JP, RP) {
        let {
          stop: AP,
          stillWanted: fP,
          beforeReload: sP
        } = RP;
        const SP = await (0, Vf.j)(PP, {
          stillWanted: fP,
          beforeReload: async () => {
            AP(), await Promise.all([(0, ZA.flushCrashReports)(gJ.b), null === sP || void 0 === sP ? void 0 : sP()])
          },
          reload: gJ.h
        });
        return SP || JP(), SP
      }(PP, JP, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Kg
      })
    }
    let Ij = !1;

    function gj() {
      return Ij = !0, async function(PP, JP, AP) {
        const {
          gamePackSource: fP
        } = await RP.e(140).then((() => RP(45425)));
        await jg.packStep(PP, ((RP, sP) => RP.packForGame(PP, fP(JP), sP, AP)), AP)
      }(...arguments)
    }

    function jj(PP) {
      ! function(PP, JP) {
        PP((PP => {
          null === PP || void 0 === PP || PP.subscribe((PP => {
            let {
              pack: RP,
              gameSource: AP
            } = PP;
            JP(null === AP || null === RP ? null : {
              pack: RP,
              source: "" === AP ? null : AP
            })
          }))
        }))
      }(wg, PP)
    }
    let vj = !1,
      yj = null,
      zj = !1,
      pj = !1;

    function xj() {
      var PP;
      vj || (vj = !0, aJ = (PP, JP) => (0, pJ.x)(xJ.g.get().getCurrentLanguageCode(), PP, JP), Vw("play", wJ), (0, jP.o)(new mj), GP.gameBridge.attach(uP), Tj().catch((() => {})), (0, QP.t)((PP => {
        ZJ(PP.setTextHost)
      })), PP = Zj, Ml.add(PP), function(PP) {
        for (const JP of Pl) PP(JP);
        Jl.add(PP)
      }((PP => {
        Hj(Lj[PP])
      })))
    }
    const Lj = {
      booted: sP.p.INITIALISE_NOA,
      texturesIn: sP.p.REGISTRATION,
      modelsIn: sP.p.SETUP_LIFEFORMS
    };

    function Hj(PP) {
      lP.m.lg("matchmakeAndPlayStepCompleted", {
        step: PP,
        totalSubSteps: 1
      })
    }

    function Zj(PP) {
      if (!zj) return;
      const {
        gameNameWithVariation: JP,
        lobbyName: RP
      } = (0, jP.c)();
      if (PP.code === AP.b.serverUpdating.code && !(0, jP.l)()) return (new mj).leaveLive(), void Dj(JP, RP);
      kP.e.leftGame(JP, PP.code), lP.m.lg("unwantedLeftGame", {
        reason: nj(PP),
        requiresRefresh: PP.requiresRefresh,
        canReconnect: null !== PP.reconnect,
        automaticallyReconnect: PP.reconnecting,
        canPlayAgain: PP.canPlayAgain,
        gameNameWithVariation: JP,
        lobbyName: RP,
        leaveCode: PP.code
      }), (new mj).leaveLive()
    }

    function nj(PP) {
      return null !== PP.reasonKey ? {
        translationKey: PP.reasonKey
      } : "gameOrPluginKick" === PP.name ? (0, WJ.c)(PP.reason) : `You have disconnected from the server.\n${PP.reason}`
    }

    function Dj(PP, JP) {
      var AP;
      AP = (0, wP.v)(PP, JP), Promise.resolve().then((() => RP(1857))).then((PP => {
        let {
          navigatePreserveSearch: JP
        } = PP;
        JP(AP)
      })).catch((PP => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", PP), (0, gJ.d)(AP)
      }))
    }

    function Tj() {
      return yj ??= Promise.all([RP.e(94), RP.e(98), RP.e(95), RP.e(99), RP.e(96), RP.e(97), RP.e(120), RP.e(342), RP.e(343), RP.e(116), RP.e(231), RP.e(276), RP.e(259), RP.e(60)]).then((() => RP(45383))).then((PP => {
        try {
          PP.attachPlayGameSources()
        } catch (JP) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", JP),
            function(PP) {
              aG.then((JP => {
                null === JP || JP.isStopped || Bw ? console.warn(`${KS} the play sources threw as they attached, after the client stopped`, PP) : Bg({
                  site: MS,
                  error: PP,
                  header: null
                }, nG)
              }))
            }(JP), JP
        }
      }), (PP => {
        throw yj = null, new QP.b(PP)
      })), yj
    }
    async function hj(PP, JP) {
      xj(), Ij = !0, zj = !0;
      let RP = {
          place: PP.place,
          matchedAt: PP.matchedAt
        },
        SP = PP.place.gameNameWithVariation;
      const GP = (0, gP.h)();
      let lP = null;
      const wP = await JI({
        matchmake: async () => {
          let JP = RP;
          if (RP = null, null === JP) {
            const RP = await PP.rematch();
            if (RP.isError()) throw lP = RP.asError().forward(), new Error(RP.asError().message);
            JP = {
              place: RP.getValue(),
              matchedAt: performance.now()
            }
          }
          SP = JP.place.gameNameWithVariation, await (0, zP.c)();
          return {
            target: await (0, AJ.e)(PP.userContext, JP.place, Ig(), GP),
            matchedAt: JP.matchedAt,
            freshMs: AJ.d
          }
        },
        pageReady: Tj,
        onFailure: (PP, JP) => {
          null === lP && function(PP, JP) {
            (0, ZA.reportPageJoinFailure)(PP, nG, JP)
          }(PP, {
            sinceJoinStartMs: JP,
            game: SP
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => PP.userContext.invalidateTrafficCode(),
        signal: JP
      });
      switch (wP.kind) {
        case "joined":
          if (GP) {
            setTimeout((() => {
              oP.ready()
            }), 0);
            const {
              game: PP
            } = wP;
            (0, gP.p)((() => {
              PP.endJoinAd() && ((0, yP.v)(), oP.adEnded())
            }))
          }
          return pj || (pj = !0, (0, cP.e)()), zj ? (Hj(sP.p.CONNECT_TO_GAME_SERVER), Hj(sP.p.SHADER_PACK), function() {
            var PP, JP;
            return null !== (PP = null === (JP = uG) || void 0 === JP ? void 0 : JP.runsInJoinedGame()) && void 0 !== PP && PP
          }() && (0, NP.reportShaderPackSession)(PP.userContext, SP).catch((PP => {
            console.error("Failed to report the shader pack session", PP)
          })), function() {
            const PP = function() {
              var PP, JP;
              return null !== (PP = null === (JP = uG) || void 0 === JP ? void 0 : JP.couldntRunInJoinedGame()) && void 0 !== PP ? PP : null
            }();
            null !== PP && (0, NP.reportShaderPackCouldntRun)(PP)
          }(), fP.e.value(void 0)) : Wj("The server ended the game as it joined");
        case "failed":
          if (!wP.reloading) {
            if (null !== lP) return lP;
            if ((wP.error instanceof JJ.m || wP.error instanceof JJ.d) && wP.error.code === AP.b.serverUpdating.code) {
              if (JP.aborted) return Wj("Left the game while it loaded");
              const {
                gameNameWithVariation: PP,
                lobbyName: RP
              } = (0, jP.c)();
              return Dj(PP, RP), Wj("The server is updating")
            }
            return wP.error instanceof IJ.d ? fP.e.errorWithCode(wP.error.messageKey, sP.p.SHADER_PACK, {
              severity: "medium"
            }) : fP.e.errorWithCode(function(PP) {
              if (PP instanceof JJ.u || PP instanceof dP.e) return PP.message;
              if (aj(PP)) return (0, PJ.h)(PP.code, PP.serverText);
              return PJ.e
            }(wP.error), sP.p.CONNECT_TO_GAME_SERVER, {
              error: Yj(wP.error) ? wP.error : void 0,
              severity: ij(wP.error),
              gameServerUnreachable: (0, RJ.b)(wP.error),
              joinFailure: (0, RJ.g)(wP.error),
              rematch: (0, qP.b)(wP.error),
              gameRefused: (0, eP.b)(wP.error)
            })
          }
          return Wj("Reloading into the new build");
        case "stopped":
          return Wj("The game client stopped, and shows why");
        case "NR":
          return Wj("Left the game while it loaded")
      }
    }

    function aj(PP) {
      return PP instanceof JJ.m || PP instanceof JJ.d && "attach" !== PP.stage
    }

    function Yj(PP) {
      return !(PP instanceof JJ.u) && !aj(PP) && void 0 === (0, RJ.b)(PP)
    }

    function ij(PP) {
      return aj(PP) ? PP instanceof JJ.d && (0, PJ.f)(PP.code).requiresRefresh ? "medium" : "low" : Yj(PP) || PP instanceof JJ.u ? "medium" : "low"
    }

    function Wj(PP) {
      return fP.e.errorWithCode(PP, sP.p.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        NR: !0
      })
    }
    class mj {
      leave(PP) {
        if ((0, KP.e)()) {
          var JP, RP;
          if ((0, SP.b)()) return;
          (0, vP.e)(!0 === (null === (JP = (0, KP.k)()) || void 0 === JP || null === (RP = JP.currentViewer) || void 0 === RP ? void 0 : RP.unsavedChanges), PP)
        } else this.leaveLive()
      }
      leaveLive() {
        var PP;
        Ij && (null === (PP = Ig()) || void 0 === PP || PP.endGamePack());
        if (!zj) return;
        zj = !1, (0, FP.i)();
        try {
          var JP;
          null === (JP = (0, QP.q)()) || void 0 === JP || JP.clearWasmCameraScreen()
        } catch (AP) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", AP)
        }
        const {
          gameNameWithVariation: RP
        } = (0, jP.c)();
        try {
          pI()
        } finally {
          (0, jP.r)({
            websocketUrl: null
          }), lP.m.lg("leaveGame", {
            gameNameWithVariation: RP
          }), (0, IP.D)()
        }
      }
      isReplay() {
        return (0, KP.e)()
      }
    }
  },
  45303: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      f: () => AP,
      h: () => GP,
      j: () => SP
    });
    const AP = 12e4,
      fP = 3e4,
      sP = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: PP => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", PP), () => {
          document.removeEventListener("visibilitychange", PP)
        })
      };

    function SP(PP) {
      return `it sent no start within ${Math.round(PP)} ms`
    }
    class GP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sP;
        this.timeoutMs = PP, this.onTimeout = JP, this.now = RP, this.visibility = AP, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = AP.listen((() => {
          this.onVisibility()
        })), AP.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const PP = this.step;
        return null === PP ? 0 : Math.min(this.now() - PP.at, PP.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const PP = this.timeoutMs - this.counted;
        if (PP <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const JP = Math.min(PP, 5e3);
        this.step = {
          at: this.now(),
          ms: JP
        }, this.arm(JP, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(PP, JP) {
        this.timer = setTimeout((() => {
          this.timer = null, JP()
        }), PP)
      }
    }
  },
  43935: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP
    });
    var AP = RP(457),
      fP = RP(779);
    const sP = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      SP = new Set(["creativeFlat", "skyGrid"]);

    function GP(PP) {
      const JP = (0, AP.ec)(PP);
      return "greenville" === JP ? !(0, AP.ac)(PP) : "classic" !== JP ? sP.has(JP) : !(0, fP.o)(PP) && !SP.has((0, AP.ac)(PP))
    }
  },
  41645: (PP, JP, RP) => {
    function AP(PP) {
      return "string" !== typeof PP || 2 !== PP.length && ":" !== PP[2] ? null : PP[0] + PP[1]
    }
    RP.d(JP, {
      B: () => iP,
      D: () => lP,
      E: () => HP,
      F: () => xP,
      b: () => LP,
      f: () => WP,
      h: () => YP,
      j: () => OP,
      n: () => XP,
      q: () => GP,
      t: () => SP,
      u: () => sP,
      y: () => mP
    });
    const fP = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function sP(PP) {
      if (function(PP) {
          for (let JP = 0; JP < fP.length; JP++)
            if (PP === fP[JP]) return !0;
          return !1
        }(PP)) return !1;
      const JP = AP(PP);
      return "op" === JP || "ep" === JP || "wi" === JP || "pp" === JP || "fp:call" === PP || "fp:t" === PP
    }

    function SP(PP) {
      return "fp" === AP(PP) && !sP(PP)
    }

    function GP(PP) {
      if ("string" !== typeof PP) return !1;
      return "o" === PP[0] && "p" === PP[1] && (2 === PP.length || ":" === PP[2]) || "fp:call" === PP || "2" === PP || "t" === PP || "a" === PP
    }

    function lP(PP, JP) {
      return `~${function(PP){return PP.length<2?PP:":"===PP[1]?PP[0]:PP[0]+PP[1]}(JP)}~${PP}`
    }
    const wP = 200;

    function IP(PP) {
      let JP = PP.length - 1;
      for (let RP = 0; RP < 2; RP++) {
        const RP = JP;
        for (; JP >= 0 && PP[JP] >= "0" && PP[JP] <= "9";) JP--;
        if (JP < 0 || JP === RP || ":" !== PP[JP]) return -1;
        JP--
      }
      return JP + 1
    }

    function gP(PP) {
      return "unknown" === PP || IP(PP) >= 0
    }

    function jP(PP, JP) {
      return PP[JP] >= "\ud800" && PP[JP] <= "\udbff" && JP + 1 < PP.length && PP[JP + 1] >= "\udc00" && PP[JP + 1] <= "\udfff" ? 2 : 1
    }

    function vP(PP, JP, RP) {
      return 2 === RP ? 4 : PP[JP] <= "\x7f" ? 1 : PP[JP] <= "\u07ff" ? 2 : 3
    }

    function yP(PP, JP, RP) {
      let AP = 0;
      for (; AP < JP;) {
        const JP = jP(PP, AP),
          fP = vP(PP, AP, JP);
        if (fP > RP) break;
        RP -= fP, AP += JP
      }
      return AP
    }

    function zP(PP, JP) {
      let RP = JP + 8;
      if (JP < PP.length && "-" === PP[JP]) RP = JP + 1;
      else
        for (let AP = JP; AP < RP; AP++)
          if (AP >= PP.length || !(PP[AP] >= "0" && PP[AP] <= "9" || PP[AP] >= "a" && PP[AP] <= "f")) return -1;
      return RP < PP.length && " " === PP[RP] ? RP + 1 : -1
    }

    function pP(PP, JP) {
      const RP = zP(PP, JP),
        AP = RP < 0 ? -1 : zP(PP, RP);
      return AP < 0 ? null : {
        script: RP,
        where: AP
      }
    }

    function xP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof PP) return "t";
      const RP = pP(PP, 0);
      if (null === RP || PP.length - RP.where > wP) return "t";
      let AP = "";
      for (let wP = RP.where; wP < PP.length; wP++) AP += PP[wP];
      if (!gP(AP)) return "t";
      let fP = 2;
      for (let wP = 0; wP < PP.length;) {
        const JP = jP(PP, wP);
        fP += vP(PP, wP, JP), wP += JP
      }
      if (fP <= JP) return `t ${PP}`;
      const sP = IP(PP),
        SP = JP - 2 - (PP.length - sP);
      if (SP < RP.where) return "t";
      const GP = yP(PP, sP, SP);
      let lP = "t ";
      for (let wP = 0; wP < GP; wP++) lP += PP[wP];
      for (let wP = sP; wP < PP.length; wP++) lP += PP[wP];
      return lP
    }
    const LP = 62;

    function HP(PP) {
      let JP = "so:";
      const RP = yP(PP, PP.length, LP - JP.length);
      for (let AP = 0; AP < RP; AP++) JP += PP[AP];
      return JP
    }
    const ZP = "BABYLON ",
      nP = "DECODE ",
      DP = "BABYLON@ ",
      TP = "BABYLON~ ",
      hP = "BABYLON~@ ",
      aP = "BABYLON+ ";

    function YP(PP) {
      return HP(ZP + PP)
    }

    function iP(PP) {
      return HP(TP + PP)
    }

    function WP(PP, JP) {
      return HP(DP + PP + " " + JP)
    }

    function mP(PP, JP) {
      return HP(hP + PP + " " + JP)
    }

    function OP(PP) {
      return HP(nP + PP)
    }
    const rP = ["1", "2+", "10+", "100+", "1000+"];

    function XP(PP, JP) {
      return HP(aP + PP + " " + function(PP) {
        return rP[PP >= 1e3 ? 4 : PP >= 100 ? 3 : PP >= 10 ? 2 : PP >= 2 ? 1 : 0]
      }(JP))
    }
  },
  45240: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP
    });
    const AP = {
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
  42766: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP = RP(3038);
    const fP = ["none", "idle", "now"];

    function sP() {
      const PP = () => (0, AP.D)();
      return {
        memoryBytes: () => (0, AP.w)().buffer.byteLength,
        reserveUpFront: JP => PP().sw(JP),
        reserveAhead: JP => PP().ll(JP),
        setCeiling: JP => {
          PP().wg(JP)
        },
        lowWater: () => fP[PP().EG()] ?? "none",
        stats: () => function(PP) {
          const JP = new Uint32Array((0, AP.w)().buffer, PP, 17),
            RP = PP => JP[PP] ?? 0,
            fP = PP => ({
              upFront: RP(PP),
              ahead: RP(PP + 1),
              onDemandInFrame: RP(PP + 2),
              onDemand: RP(PP + 3)
            });
          return {
            memoryBytes: RP(0),
            initialBytes: RP(1),
            liveBytes: RP(2),
            peakLiveBytes: RP(3),
            headroomBytes: RP(4),
            unusedBytes: RP(5),
            ceilingBytes: RP(6),
            reservesRefused: RP(7),
            grows: fP(8),
            grownBytes: fP(12),
            allocationsRefused: RP(16)
          }
        }(PP().eg()),
        takeBallast: () => PP().Kg(),
        takePressure: () => PP().Bg()
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);