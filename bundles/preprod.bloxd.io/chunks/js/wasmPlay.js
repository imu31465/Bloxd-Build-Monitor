export const id = 80;
export const ids = [80];
export const modules = {
  42764: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      f: () => pV
    });
    const tV = "The world isn't loaded, so no blocks can be seen.",
      pV = "The world isn't loaded, so nothing in it can be seen."
  },
  6071: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV
    });
    var tV = PV(24),
      pV = PV(32),
      fV = PV(1458),
      IV = PV(4265);
    const SV = 3e4,
      gV = 1e3;

    function jV() {
      return "visible" === document.visibilityState && "inGame" === tV.b.get("gameState") && (0, fV.v)()
    }

    function ZV(VV, XV) {
      (0, IV.s)() || function(VV, XV, PV) {
        let tV = 0;
        const pV = setInterval((() => {
          XV() && (tV += gV, tV >= VV && (clearInterval(pV), PV()))
        }), gV)
      }(SV, jV, (() => {
        XV().then((() => {
          VV(`saved for the player after ${SV/1e3} s of play`), (0, IV.E)(), pV.j.mZ("chat", {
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
  36265: (VV, XV, PV) => {
    function tV(VV, XV) {
      return 0 === VV.length ? 0 : VV[Math.min(VV.length - 1, Math.floor(XV * VV.length))]
    }

    function pV(VV) {
      return VV.toFixed(1)
    }
    PV.d(XV, {
      b: () => pV,
      d: () => tV
    })
  },
  40836: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV,
      d: () => ZV,
      f: () => YV,
      h: () => sV,
      k: () => eV
    });
    var tV = PV(6071),
      pV = PV(36265),
      fV = PV(4265);
    const IV = 20,
      SV = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "yc", "jobMs"];

    function gV(VV) {
      return [...VV].sort(((VV, XV) => VV - XV))
    }
    const jV = [];

    function ZV(VV, XV, PV) {
      return `${VV},${XV},${PV}`
    }
    class cV {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(VV, XV) {
        var PV;
        const tV = null !== (PV = this.pending.get(VV)) && void 0 !== PV ? PV : [];
        tV.push({
          editAt: XV,
          meshJobId: 0
        }), this.pending.set(VV, tV)
      }
      frame(VV) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, VV - this.lastFrameAt)), this.lastFrameAt = VV, this.frames++, VV - this.windowStart >= 1e3 && this.summarise(VV)
      }
      sent(VV, XV, PV, tV, pV, fV, IV) {
        this.jobs.set(XV, {
          sentAt: IV,
          receivedAt: 0,
          ahead: PV,
          inFlight: tV,
          yc: pV,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, PV), this.maxCapacity = Math.max(this.maxCapacity, pV);
        for (const gV of null !== (SV = this.pending.get(VV)) && void 0 !== SV ? SV : []) {
          var SV;
          fV.includes(gV.meshJobId) || (gV.meshJobId = XV)
        }
      }
      received(VV, XV, PV) {
        const tV = this.jobs.get(VV);
        void 0 !== tV && (this.roundTrips.push(PV - tV.sentAt), tV.receivedAt = PV, tV.jobMs = XV)
      }
      failed(VV) {
        this.jobs.delete(VV)
      }
      reassign(VV, XV, PV) {
        this.jobs.delete(XV);
        for (const pV of null !== (tV = this.pending.get(VV)) && void 0 !== tV ? tV : []) {
          var tV;
          pV.meshJobId === XV && (pV.meshJobId = PV)
        }
      }
      applied(VV, XV, PV) {
        const tV = this.jobs.get(XV);
        this.jobs.delete(XV), void 0 !== tV && this.show(VV, tV, PV, (VV => VV.meshJobId === XV))
      }
      emptied(VV, XV) {
        const PV = {
          sentAt: XV,
          receivedAt: XV,
          ahead: 0,
          inFlight: 0,
          yc: 0,
          jobMs: 0
        };
        this.show(VV, PV, XV, (() => !0))
      }
      show(VV, XV, PV, tV) {
        const pV = this.pending.get(VV);
        if (!pV) return;
        const fV = pV.filter((pV => !tV(pV) || (this.record(VV, pV.editAt, XV, PV), !1)));
        fV.length > 0 ? this.pending.set(VV, fV) : this.pending.delete(VV)
      }
      gc(VV) {
        this.reported += VV, this === kV && this.reported >= IV && null !== LV && (LV(), LV = null)
      }
      record(VV, XV, PV, tV) {
        const pV = {
          totalMs: tV - XV,
          slotMs: PV.sentAt - XV,
          workerMs: PV.receivedAt - PV.sentAt,
          applyMs: tV - PV.receivedAt,
          ahead: PV.ahead,
          inFlight: PV.inFlight,
          yc: PV.yc,
          jobMs: PV.jobMs
        };
        if (this.edits[this.nextEdit] = pV, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(pV.totalMs), this.gc(1), pV.totalMs < 100 || ++this.outliers > 5) return;
        const IV = VV => Math.round(VV);
        (0, fV.i)("remesh", `slow edit (${VV}) shown in ${IV(pV.totalMs)} ms: slot ${IV(pV.slotMs)}, worker ${IV(pV.workerMs)} (${pV.ahead} ahead, ${pV.inFlight}/${pV.yc} in flight; job ${IV(pV.jobMs)}), apply ${IV(pV.applyMs)}`)
      }
      summarise(VV) {
        const XV = (VV - this.windowStart) / 1e3;
        for (const [PV, tV] of this.pending) {
          const XV = tV.filter((XV => VV - XV.editAt <= 1e4));
          this.gaveUp += tV.length - XV.length, this.gc(tV.length - XV.length), XV.length > 0 ? this.pending.set(PV, XV) : this.pending.delete(PV)
        }
        for (const [PV, tV] of this.jobs) VV - tV.sentAt > (tV.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(PV);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const VV = gV(this.roundTrips),
            PV = gV(this.windowEdits),
            tV = Math.max(0, this.outliers - 5);
          (0, fV.i)("remesh", `${Math.round(this.frames/XV)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,pV.d)(VV,.5))} max ${Math.round((0,pV.d)(VV,1))} ms | ${PV.length} edits shown, p50 ${Math.round((0,pV.d)(PV,.5))} max ${Math.round((0,pV.d)(PV,1))} ms${tV>0?`, ${tV} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = VV, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const VV = SV.map((VV => {
          const XV = gV(this.edits.map((XV => XV[VV])));
          return `${VV}: p50 ${Math.round((0,pV.d)(XV,.5))} p90 ${Math.round((0,pV.d)(XV,.9))} max ${Math.round((0,pV.d)(XV,1))}`
        }));
        return [`${this.edits.length} edits`, ...VV].join("\n")
      }
      dump() {
        const VV = this.edits.map((VV => SV.map((XV => Math.round(10 * VV[XV]) / 10)).join(",")));
        return [this.stats(), SV.join(","), ...VV].join("\n")
      }
    }
    class bV {
      constructor(VV, XV) {
        this.log = VV, this.rb = XV
      }
      edit(VV, XV, PV) {
        const [tV, pV, fV] = this.rb.uc.tfV(VV, XV, PV), IV = this.rb.uc.ET.OT(tV, pV, fV);
        IV && IV.CT && this.log.edit(ZV(tV, pV, fV), performance.now())
      }
      sent(VV, XV, PV, tV, pV) {
        this.log.sent(ZV(VV.i, VV.j, VV.k), XV, PV, tV, pV, jV, performance.now())
      }
      received(VV) {
        this.log.received(VV.meshJobId, VV.jobMs, performance.now())
      }
      failed(VV) {
        this.log.failed(VV)
      }
      applied(VV, XV) {
        this.log.applied(ZV(VV.i, VV.j, VV.k), XV, performance.now())
      }
    }
    let kV = null,
      LV = null,
      TV = !1,
      wV = null;

    function nV() {
      return new Promise((VV => {
        null !== kV && kV.reported >= IV ? VV() : LV = VV
      }))
    }

    function eV() {
      const VV = new cV;
      return kV = VV, (0, fV.e)("remesh", (() => VV.dump())), (0, fV.c)("remeshStats", (() => {
        console.log(VV.stats())
      })), TV || (TV = !0, (0, tV.b)((VV => {
        (0, fV.i)("remesh", VV)
      }), nV)), VV
    }

    function sV(VV) {
      const XV = eV();
      wV = new bV(XV, VV), VV.HO.meshProbe = wV, VV.on("beforeRender", (() => {
        XV.frame(performance.now())
      }))
    }

    function YV(VV, XV, PV) {
      var tV;
      null === (tV = wV) || void 0 === tV || tV.edit(VV, XV, PV)
    }
  },
  36290: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    const tV = new Set(["chunkBorders"])
  },
  39674: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      f: () => tV
    });
    const tV = 3,
      pV = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  36499: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      g: () => pV,
      j: () => cV
    });
    var tV = PV(1850);

    function pV(VV) {
      var XV;
      return {
        ...SV.store,
        yaw: SV.store.yaw + (null !== (XV = tV.c[VV].previewYaw) && void 0 !== XV ? XV : 0)
      }
    }
    const fV = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      IV = {
        ...fV,
        radius: 33,
        target: [0, 3.9, 0]
      },
      SV = {
        player: fV,
        store: IV,
        showcase: {
          ...IV,
          target: [0, 1.9, 0]
        }
      };

    function gV(VV, XV) {
      VV instanceof Promise ? VV.then(XV).catch((VV => {
        console.error("Couldn't open the preview", VV)
      })) : XV(VV)
    }
    class jV {
      constructor(VV) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
        }))
      }
      show(VV) {
        var XV;
        this.view = VV, null === (XV = this.opened) || void 0 === XV || XV.show(VV)
      }
      resize(VV, XV) {
        var PV;
        this.size = {
          width: VV,
          height: XV
        }, null === (PV = this.opened) || void 0 === PV || PV.resize(VV, XV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    class ZV {
      constructor(VV) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), gV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var VV, XV;
        return null !== (VV = null === (XV = this.opened) || void 0 === XV ? void 0 : XV.isReady()) && void 0 !== VV && VV
      }
      setCosmetic(VV, XV) {
        var PV;
        null === (PV = this.opened) || void 0 === PV || PV.setCosmetic(VV, XV)
      }
      setNametag(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.setNametag(VV)
      }
      playEmote(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.playEmote(VV)
      }
      setOrbit(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.setOrbit(VV)
      }
      resetCamera() {
        var VV;
        null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
      }
      async untilDrawn(VV) {
        var XV;
        await this.ready, await (null === (XV = this.opened) || void 0 === XV ? void 0 : XV.untilDrawn(VV))
      }
      resize() {
        for (var VV, XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        this.size = PV, null === (VV = this.opened) || void 0 === VV || VV.resize(...PV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    const cV = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(VV) {
        this.host = VV
      }
      setDefaultHost(VV) {
        this.makeDefault = VV
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(VV) {
        return new jV(this.current().openMob(VV))
      }
      openPet(VV) {
        return new jV(this.current().openPet(VV))
      }
      openMobLineup(VV) {
        return new jV(this.current().openMobLineup(VV))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(VV, XV) {
        return new ZV(this.current().openCharacter(VV, XV))
      }
    }
  },
  42213: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV,
      f: () => bV
    });
    var tV = PV(185),
      pV = PV(207),
      fV = PV(1772),
      IV = PV(2114),
      SV = PV(1786),
      gV = PV(39358),
      jV = PV(717),
      ZV = PV(4394);

    function cV(VV) {
      (0, IV.reportClientError)("matchmake_failed", VV, tV.m[tV.m.SHADER_PACK])
    }
    async function bV(VV, XV) {
      var PV;
      const tV = null === (PV = await ZV.shaderPackPage.preload()) || void 0 === PV ? void 0 : PV.listing,
        IV = (0, gV.e)();
      tV && null !== IV && await SV.e.reportShaderPackSession(VV, {
        packId: tV.packId,
        sourceHash: tV.sourceHash,
        game: (0, fV.f)(XV, pV.C, "other"),
        playSessionId: IV,
        visitSessionId: (0, jV.getVisitSessionId)()
      })
    }
  },
  36363: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    var tV = PV(1475);

    function pV() {
      var VV, XV;
      return null !== (VV = null === (XV = screen.orientation) || void 0 === XV ? void 0 : XV.type) && void 0 !== VV ? VV : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const fV = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && pV() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = pV(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, tV.WT)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const VV of this.resizers) VV()
          }
        }), 1e3)
      }
      heldSizer(VV) {
        let XV = !1;
        return () => {
          if (XV && this.isHeld()) return null;
          const PV = VV();
          return XV ||= null !== PV, PV
        }
      }
      onRelease(VV) {
        return this.resizers.add(VV), () => {
          this.resizers.delete(VV)
        }
      }
    }
  },
  10755: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      g: () => pV
    });
    let tV = Promise.resolve();

    function pV(VV) {
      tV = VV
    }

    function fV() {
      return tV
    }
  },
  44092: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      d: () => jV,
      e: () => gV
    });
    var tV = PV(2082);
    const pV = 33177600,
      fV = 3e4;
    let IV = !1;

    function SV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: SV = 1,
        type: gV = "image/png",
        quality: jV
      } = tV;
      return VV.Cc() ? IV ? Promise.reject(new Error("A screenshot is already being taken")) : (IV = !0, new Promise(((tV, ZV) => {
        let cV, bV = 2,
          kV = null;
        const LV = () => {
          var XV;
          IV = !1, null === (XV = kV) || void 0 === XV || XV(), clearTimeout(cV);
          try {
            VV.restoreSize()
          } catch (PV) {
            console.error("A screenshot couldn't size the canvas back", PV)
          }
        };
        cV = setTimeout((() => {
          LV(), ZV(new Error("No frame was drawn to capture"))
        }), fV);
        try {
          const tV = function(VV, XV, PV) {
            const tV = Math.max(1, VV),
              fV = Math.max(1, XV),
              IV = Math.min(1, PV / Math.max(tV, fV), Math.sqrt(pV / (tV * fV)));
            return {
              width: Math.max(1, Math.floor(tV * IV)),
              height: Math.max(1, Math.floor(fV * IV))
            }
          }(XV, PV, VV.maxTextureSize);
          VV.resize(tV.width, tV.height, SV * tV.width / Math.max(1, XV))
        } catch (TV) {
          return LV(), void ZV(TV)
        }
        kV = VV.onFrameDrawn((() => {
          if (bV--, bV > 0) return;
          const {
            canvas: XV
          } = VV, PV = {
            width: XV.width,
            height: XV.height
          };
          try {
            "toBlob" in XV ? XV.toBlob((VV => {
              VV ? tV({
                blob: VV,
                ...PV
              }) : ZV(new Error("The canvas gave no image"))
            }), gV, jV) : XV.convertToBlob({
              type: gV,
              quality: jV
            }).then((VV => {
              tV({
                blob: VV,
                ...PV
              })
            }), ZV)
          } catch (TV) {
            ZV(TV)
          } finally {
            LV()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function gV(VV) {
      return VV.Cc() ? new Promise(((XV, PV) => {
        let tV;
        const pV = VV.onFrameDrawn((() => {
          pV(), clearTimeout(tV), createImageBitmap(VV.canvas).then(XV, PV)
        }));
        tV = setTimeout((() => {
          pV(), PV(new Error("No frame was drawn to take"))
        }), fV)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function jV(VV, XV, PV) {
      try {
        const pV = await SV(VV, XV, PV);
        (0, tV.d)(pV.blob, `bloxd-screenshot-${pV.width}x${pV.height}-${Date.now()}.png`)
      } catch (pV) {
        console.error("Error taking screenshot:", pV)
      }
    }
  },
  40581: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    const tV = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  42139: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV
    });
    var tV = PV(396),
      pV = PV(146),
      fV = PV(42);

    function IV() {
      fV.l.setItem(tV.Gb, fV.l.getItem(tV.Gb) + 1), (0, pV.is99NightsCrazyGamesBundle)() && fV.l.setItem(tV.Fb, fV.l.getItem(tV.Fb) + 1)
    }
  },
  36328: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      e: () => pV
    });
    let tV = null;

    function pV() {
      tV = performance.now()
    }

    function fV() {
      return tV
    }
  },
  44018: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => vV,
      E: () => WV,
      H: () => JV,
      J: () => GV,
      M: () => iV,
      c: () => NV,
      g: () => QV,
      h: () => KV,
      i: () => RV,
      k: () => rV,
      m: () => FV,
      q: () => BV,
      r: () => aV,
      s: () => uV,
      v: () => zV,
      w: () => yV,
      y: () => DV,
      z: () => dV
    });
    var tV = PV(1669),
      pV = PV(32),
      fV = PV(1458),
      IV = PV(3698),
      SV = PV(6255),
      gV = PV(6217),
      jV = PV(5258);
    let ZV, cV = !1,
      bV = !1,
      kV = !1,
      LV = !1;
    const TV = 1300,
      wV = 3e3;
    let nV = 0,
      eV = !1,
      sV = !1,
      YV = 0;
    const UV = 2;
    let CV = !1,
      lV = !1;
    const EV = new Set,
      OV = new Set;

    function FV() {
      return cV
    }

    function KV() {
      return sV
    }

    function rV() {
      return lV
    }

    function WV() {
      return (0, fV.v)() && !lV
    }

    function dV(VV) {
      let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (VV !== lV) {
        lV = VV;
        for (const VV of [...OV]) VV(lV);
        XV && GV()
      }
    }

    function aV(VV) {
      return OV.add(VV), () => {
        OV.delete(VV)
      }
    }

    function iV() {
      (0, SV.i)(IV.u.Menu, (0, fV.v)() ? 0 : IV.u.Menu)
    }

    function zV() {
      sV = !1, YV = 0, iV(), GV()
    }

    function uV(VV) {
      return EV.add(VV), () => {
        EV.delete(VV)
      }
    }

    function vV(VV) {
      bV = !1, VV !== cV && (cV = VV, LV = !1, clearTimeout(ZV), kV = !cV && CV, cV ? (eV = !1, sV = !1, YV = 0) : WV() && !CV && (sV = !0), CV = !1, cV && !WV() && AV(), xV(), kV && GV())
    }

    function DV(VV) {
      VV !== eV && (eV = VV, VV || GV())
    }

    function BV() {
      bV = !1, LV || !0 !== (0, jV.m)() || (LV = !0, clearTimeout(ZV), ZV = setTimeout(oV, TV))
    }

    function QV() {
      return (!bV || performance.now() - nV > wV) && (bV = (0, gV.I)().lockPointer(), nV = performance.now()), bV
    }

    function oV() {
      hV() && qV() && QV()
    }

    function hV() {
      return WV() && !cV && !eV && !(0, tV.i)()
    }

    function qV() {
      return kV && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, jV.e)()
    }

    function GV() {
      WV() ? hV() && !sV && qV() && QV() : cV && !CV && AV()
    }

    function JV() {
      sV ? (0, jV.i)() ? MV() : YV = UV : GV()
    }

    function NV() {
      YV > 0 && 0 === --YV && MV()
    }

    function RV() {
      YV = 0
    }

    function MV() {
      hV() && !0 === (0, jV.m)() && QV()
    }

    function AV() {
      CV = !0, (0, gV.I)().unlockPointer()
    }

    function yV() {
      bV = !1, kV = !1, LV = !1, clearTimeout(ZV), eV = !1, sV = !1, YV = 0, CV = !1;
      const VV = cV;
      cV = !1, VV && xV()
    }

    function xV() {
      for (const VV of [...EV]) VV(cV);
      pV.j.mZ("pointerLockUpdate", cV)
    }
  },
  43995: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      i: () => SV,
      k: () => cV,
      n: () => jV,
      q: () => IV,
      t: () => ZV,
      u: () => gV
    });
    let tV = null,
      pV = null,
      fV = null;

    function IV(VV) {
      tV = VV
    }

    function SV() {
      return tV
    }

    function gV(VV) {
      pV = VV
    }

    function jV() {
      return pV
    }

    function ZV(VV) {
      fV = VV
    }

    function cV() {
      return fV
    }

    function bV() {
      var VV, XV;
      return !0 === (null === (VV = pV) || void 0 === VV || null === (XV = VV.currentViewer) || void 0 === XV ? void 0 : XV.inPlayback)
    }
  },
  43955: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV
    });
    var tV = PV(42764),
      pV = PV(39674);

    function fV(VV) {
      return {
        current: () => VV,
        watch: () => () => {}
      }
    }

    function IV() {}
    const SV = Object.freeze([0, 0, 0]),
      gV = {
        states: {
          health: fV({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: fV({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: fV({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: fV({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: fV({}),
          creativeVisibility: fV({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: fV(null),
          heldItemAim: fV({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: fV(!1),
          gliderBoostFuel: fV(0),
          flight: fV({
            canFly: !1,
            flying: !1
          }),
          crafting: fV({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: fV({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: fV({}),
          fullInventory: fV(!1),
          crosshairTarget: fV({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: fV(!0),
          freeCamera: fV({
            allowed: !1,
            movesFly: !1
          }),
          replay: fV(null),
          replayEdits: fV(null),
          replayRecorder: fV(pV.e),
          replayVideoExporting: fV(!1)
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
          selectHotbarSlot: IV,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: IV,
          setInventoryOpen: IV,
          changeIronChestPasskey: IV,
          dragReplayCamera: IV,
          applyTemporaryThirdPerson: IV,
          holdEmoteWheel: IV,
          recordFlyingMiddleText: IV,
          focusCrafting: IV,
          craftRecipe: () => ({
            qS: 0,
            eS: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: IV,
          setShopOpen: IV,
          buyShopItem: IV,
          lobbyManage: IV,
          sendChatMessage: () => !1,
          ignorePlayer: IV,
          reportPlayer: IV,
          reportWorldCodeChat: IV,
          requestDiscordReportKey: IV,
          reportLobbyOrGame: IV,
          playEmote: IV,
          updateMyCosmetic: IV,
          writeOnBoard: IV,
          writeBook: IV,
          writeNameTag: IV,
          setCustomLobbyBlock: IV,
          openIronChest: IV,
          sendCodeCollab: IV,
          clickCodeBlock: IV,
          bindCustomButtonKeys: IV,
          pressCustomButton: IV,
          moveReplayFreecam: IV,
          holdReplayFreecamVertical: IV,
          respawn: IV,
          wakeUp: IV,
          requestLeaderboard: IV,
          completeTask: IV,
          setServerCookie: IV,
          achievementRequest: IV,
          answerUiRequest: IV,
          chooseRewardedAd: IV,
          setCameraZoom: IV,
          setFreeCameraMovesFly: IV,
          setBlockHighlight: IV,
          setCrosshairInteractPrompt: IV,
          setLookSensitivity: IV,
          replayAction: IV,
          setReplayPlaying: IV,
          seekReplay: IV,
          setReplayCameraMode: IV,
          syncReplayCameraMode: IV,
          setReplayCameraKeyframe: IV,
          moveReplayCameraKeyframe: IV,
          deleteReplayCameraKeyframes: IV,
          setReplayPlaybackMark: IV,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: IV,
          exportReplayVideo: IV,
          toggleRecording: IV,
          saveClip: IV,
          setRecorderPrefs: IV,
          setReplayViewerOpen: IV
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => tV.c,
          worldCodeAiGameState: () => tV.f
        },
        lookups: {
          localPos: () => SV,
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
  43963: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      c: () => fV,
      f: () => pV
    });
    let tV = null;

    function pV(VV) {
      tV = VV
    }

    function fV(VV) {
      tV === VV && (tV = null)
    }

    function IV() {
      var VV;
      null === (VV = tV) || void 0 === VV || VV()
    }
  },
  39502: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      i: () => bV,
      l: () => nV,
      o: () => jV
    });
    var tV = PV(24),
      pV = PV(3698),
      fV = PV(3707),
      IV = PV(3712),
      SV = PV(3860),
      gV = PV(32);

    function jV(VV, XV) {
      return (!(0, IV.b)() || 0 === VV && 0 === XV) && (0, fV.B)(pV.g.Joystick, 0, VV, XV, 0)
    }
    const ZV = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function cV(VV) {
      return VV.classList.contains("TouchKeyHit") && kV() ? null : VV.firstElementChild
    }

    function bV(VV) {
      return VV.classList.contains("TouchKeyHit") && !VV.classList.contains("CanvasZone") ? {
        whole: !kV(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: LV(cV(VV))
      }
    }

    function kV() {
      return document.documentElement.classList.contains(SV.m)
    }

    function LV(VV) {
      return !(VV instanceof HTMLElement) || VV.offsetWidth <= 0 || VV.offsetHeight <= 0 ? null : {
        width: VV.offsetWidth,
        height: VV.offsetHeight
      }
    }

    function TV(VV, XV) {
      const PV = VV => Math.min(65535, Math.round(4 * VV));
      return (PV(VV) | PV(XV) << 16) >>> 0
    }

    function wV(VV) {
      return {
        x: VV.left + VV.width / 2,
        y: VV.top + VV.height / 2,
        radius: Math.min(VV.width, VV.height) / 2
      }
    }
    const nV = new class {
      constructor(VV) {
        this.write = VV, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        XV ? this.elements.set(VV, {
          element: XV,
          hidden: PV
        }) : this.elements.delete(VV), this.measureOne(VV)
      }
      measure() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = VV.left, this.canvasTop = VV.top;
        for (const XV of this.elements.keys()) this.measureOne(XV)
      }
      hitZone(VV, XV) {
        let PV = null,
          tV = 1;
        for (const pV of this.elements.keys()) {
          const fV = this.shown(pV);
          if (!fV) continue;
          const {
            rect: IV,
            element: SV
          } = fV, gV = wV(IV), jV = Math.max(0, IV.width / 2 - gV.radius), ZV = Math.max(0, IV.height / 2 - gV.radius), bV = Math.max(0, Math.abs(VV - gV.x) - jV), kV = Math.max(0, Math.abs(XV - gV.y) - ZV), TV = SV.firstElementChild;
          let nV = Math.hypot(bV, kV) / gV.radius;
          const eV = LV(cV(SV));
          eV && (nV = Math.min(nV, Math.max(2 * Math.abs(VV - gV.x) / eV.width, 2 * Math.abs(XV - gV.y) / eV.height))), nV < tV && (PV = {
            code: pV,
            element: SV,
            key: TV,
            ...gV
          }, tV = nV)
        }
        return PV
      }
      measureOne(VV) {
        const XV = this.shown(VV);
        if (!XV) return void this.write(pV.g.TouchZone, VV, 0, 0, 0);
        const {
          rect: PV,
          element: tV
        } = XV, fV = wV(PV);
        this.write(pV.g.TouchZone, VV, fV.x - this.canvasLeft, fV.y - this.canvasTop, TV(PV.width, PV.height));
        const IV = LV(cV(tV));
        this.write(pV.g.TouchZone, 256 | VV, 0, 0, IV ? TV(IV.width, IV.height) : 0)
      }
      shown(VV) {
        const XV = this.elements.get(VV),
          PV = tV.b.get("worldPanelHud");
        if (!XV || XV.hidden || "none" === PV) return null;
        const pV = XV.element.getBoundingClientRect();
        return pV.width <= 0 || pV.height <= 0 ? null : {
          rect: pV,
          element: XV.element
        }
      }
    }(fV.B);
    (0, gV.n)(SV.g, (() => {
      nV.measure()
    }))
  },
  44e3: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV,
      f: () => jV
    });
    var tV = PV(44009),
      pV = PV(42013),
      fV = PV(39352),
      IV = PV(38928),
      SV = PV(39056);
    const gV = tV.e.timeForPlayerToConnect - 1e4;
    async function jV(VV, XV, PV, tV) {
      let gV;
      try {
        gV = await VV.getTrafficCode()
      } catch (LV) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", LV), new SV.t(LV)
      }
      const {
        gameNameWithVariation: jV,
        lobbyName: ZV
      } = XV, cV = () => {
        const XV = (0, fV.d)(VV, jV, ZV, gV, (VV => {
          var XV;
          return null !== (XV = null === PV || void 0 === PV ? void 0 : PV.isUsingCustomGameTexturePack(VV)) && void 0 !== XV && XV
        }));
        XV.joinOptions.wasmClient = !0;
        const pV = (0, IV.y)();
        return null !== pV && (XV.joinOptions.renderBackend = pV), XV.joinOptions.joinAdHold = tV, XV
      }, {
        roomName: bV,
        joinOptions: kV
      } = cV();
      return {
        endpoint: XV.endpoint,
        roomName: bV,
        joinOptions: kV,
        session: {
          gameNameWithVariation: jV,
          lobbyName: ZV,
          playerDbId: VV.whamm
        },
        optionsAfterRefusal: async XV => await (0, pV.c)(VV, XV) ? cV().joinOptions : null
      }
    }
  },
  6493: (VV, XV, PV) => {
    function tV(VV, XV) {
      return IV(VV, XV)
    }

    function pV(VV, XV) {
      return IV(fV(VV), fV(XV))
    }

    function fV(VV) {
      var XV, PV, tV, pV, fV;
      return {
        textureOverrides: null !== (XV = VV.textureOverrides) && void 0 !== XV ? XV : {},
        modelOverrides: null !== (PV = VV.modelOverrides) && void 0 !== PV ? PV : {},
        skyBoxes: null !== (tV = VV.skyBoxes) && void 0 !== tV ? tV : {},
        customCss: null !== (pV = VV.customCss) && void 0 !== pV ? pV : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (fV = VV.animations) && void 0 !== fV ? fV : {}
      }
    }

    function IV(VV, XV) {
      if (VV === XV) return !0;
      if ("object" !== typeof VV || "object" !== typeof XV || null === VV || null === XV || Array.isArray(VV) !== Array.isArray(XV)) return !1;
      const PV = VV,
        tV = XV,
        pV = Object.keys(PV);
      return pV.length === Object.keys(tV).length && pV.every((VV => Object.prototype.hasOwnProperty.call(tV, VV) && IV(PV[VV], tV[VV])))
    }
    PV.d(XV, {
      b: () => pV,
      c: () => tV
    })
  },
  44040: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => CV,
      g: () => YV,
      j: () => TV,
      l: () => LV
    });
    var tV = PV(2185),
      pV = PV(1360),
      fV = PV(42008),
      IV = PV(7962),
      SV = PV(39071),
      gV = PV(39056);
    const jV = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      ZV = 3,
      cV = [500, 1500];

    function bV(VV) {
      const XV = new URL(VV);
      return {
        secure: "https:" === XV.protocol || "wss:" === XV.protocol,
        host: XV.host,
        pathname: XV.pathname.replace(/\/+$/, ""),
        search: XV.searchParams.toString()
      }
    }

    function kV(VV, XV, PV) {
      const {
        secure: tV,
        host: pV,
        pathname: fV,
        search: IV
      } = bV(VV);
      return `${tV?"https":"http"}://${pV}${fV}/matchmake/${XV}/${encodeURIComponent(PV)}${IV?`?${IV}`:""}`
    }

    function LV(VV, XV) {
      var PV;
      const tV = null !== (PV = XV.protocol) && void 0 !== PV ? PV : "ws";
      if ("ws" !== tV) throw new Error(`seat reservation asks for the ${tV} transport`);
      const {
        secure: pV,
        host: fV,
        pathname: IV,
        search: SV
      } = bV(VV), gV = new URLSearchParams(SV);
      gV.append("sessionId", XV.sessionId), XV.reconnectionToken && gV.append("reconnectionToken", XV.reconnectionToken);
      return `${pV?"wss":"ws"}://${XV.room.publicAddress||`${fV}${IV}`}/${XV.room.processId}/${XV.room.roomId}?${gV.toString()}`
    }
    async function TV(VV, XV, PV) {
      var SV;
      let jV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const bV = null !== (SV = jV.sleep) && void 0 !== SV ? SV : tV.e,
        LV = new pV.e(jV.signal),
        TV = new IV.d((() => {
          (0, pV.m)(LV.controller, new IV.h("seat"))
        })),
        {
          signal: sV
        } = LV;
      try {
        const tV = await (0, fV.g)((() => async function(VV, XV, PV, tV) {
          var fV;
          const {
            signal: IV,
            sleep: SV
          } = tV, jV = kV(VV, "joinOrCreate", XV), bV = JSON.stringify(PV);
          let LV = null;
          for (let kV = 0; kV < ZV; kV++) {
            var TV;
            if (kV > 0) await SV(null !== (TV = cV[kV - 1]) && void 0 !== TV ? TV : 1500, IV);
            let VV;
            (0, pV.v)(IV);
            try {
              VV = await nV(jV, bV, tV)
            } catch (sV) {
              (0, pV.v)(IV), LV = wV(sV);
              continue
            }
            const {
              response: XV,
              answer: PV,
              refusal: fV,
              lost: ZV
            } = VV;
            if (null === ZV) {
              if (null !== fV) throw eV(fV, PV);
              if (XV.ok && null !== PV && lV(PV)) return PV;
              LV = new gV.p(`seat request answered HTTP ${XV.status}${null===PV?" without JSON":" without a seat"}`, !1, void 0, XV.status)
            } else LV = wV(ZV.error)
          }
          throw null !== (fV = LV) && void 0 !== fV ? fV : new gV.p("seat request made no attempt", !1)
        }(VV, XV, PV, {
          ...jV,
          signal: sV,
          sleep: bV
        })), sV, bV);
        return TV.answered(), tV
      } finally {
        TV.stop(), LV.unfollow()
      }
    }

    function wV(VV) {
      return new gV.p(VV instanceof Error ? VV.message : String(VV), !0, VV)
    }
    async function nV(VV, XV, PV) {
      var tV;
      const {
        signal: fV
      } = PV, IV = null !== (tV = PV.fetch) && void 0 !== tV ? tV : fetch, SV = await IV(VV, {
        method: "POST",
        headers: {
          ...jV,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: XV,
        credentials: "include",
        signal: fV
      }), {
        answer: gV,
        lost: ZV
      } = await async function(VV) {
        try {
          const XV = await VV.json();
          return {
            answer: "object" === typeof XV && null !== XV ? XV : null,
            lost: null
          }
        } catch (XV) {
          return {
            answer: null,
            lost: XV instanceof SyntaxError ? null : {
              error: XV
            }
          }
        }
      }(SV), cV = null !== gV && "string" === typeof gV.error ? gV.error : null;
      var bV;
      null !== cV && (null === (bV = PV.onRefusal) || void 0 === bV || bV.call(PV));
      return (0, pV.v)(fV), {
        response: SV,
        answer: gV,
        refusal: cV,
        lost: ZV
      }
    }

    function eV(VV, XV) {
      return new gV.j(VV, "number" === typeof(null === XV || void 0 === XV ? void 0 : XV.code) ? XV.code : 0, (0, SV.m)(VV).text)
    }
    class sV extends Error {
      constructor(VV, XV) {
        super(VV), this.code = XV, this.name = "SeatHttpError"
      }
    }
    async function YV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: pV,
        answer: fV,
        refusal: IV,
        lost: SV
      } = await nV(kV(VV, "reconnect", XV), JSON.stringify({
        reconnectionToken: PV
      }), tV);
      if (null !== SV) throw SV.error;
      if (!pV.ok) {
        const VV = null !== fV && "number" === typeof fV.code && 0 !== fV.code ? fV.code : pV.status;
        throw new sV(`the seat's reconnect was refused: ${null!==IV&&void 0!==IV?IV:`HTTP ${pV.status}`}`, VV)
      }
      if (null !== IV) throw eV(IV, fV);
      if (null === fV || !lV(fV)) throw new Error("the seat's reconnect answered " + (null === fV ? "without JSON" : "without a seat"));
      return {
        ...fV,
        reconnectionToken: PV
      }
    }
    const UV = 10;

    function CV(VV) {
      if (VV.byteLength < 2 || VV[0] !== UV) return null;
      const XV = 2 + VV[1];
      return XV > VV.byteLength ? null : (new TextDecoder).decode(VV.subarray(2, XV))
    }

    function lV(VV) {
      const XV = VV.room;
      return "string" === typeof VV.sessionId && "object" === typeof XV && null !== XV && "string" === typeof XV.roomId && "string" === typeof XV.processId && "string" === typeof XV.name
    }
  },
  43906: (VV, XV, PV) => {
    PV.d(XV, {
      C: () => uV,
      D: () => KV,
      H: () => OV,
      L: () => lV,
      N: () => WV,
      R: () => YV,
      S: () => UV,
      T: () => wV,
      V: () => FV,
      Y: () => aV,
      ab: () => LV,
      e: () => pV,
      eb: () => vV,
      f: () => zV,
      ib: () => eV,
      j: () => iV,
      m: () => dV,
      mb: () => nV,
      o: () => kV,
      ob: () => sV,
      pb: () => CV,
      s: () => TV,
      v: () => rV,
      z: () => EV
    });
    var tV = PV(3302);
    const pV = {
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
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function fV(VV, XV) {
      return !ArrayBuffer.isView(VV) || VV instanceof DataView ? Array.isArray(VV) ? VV.map((VV => XV(VV))) : VV : Array.from(VV, (VV => XV(VV)))
    }

    function IV(VV) {
      if ("string" !== typeof VV) return VV;
      for (let XV = 0; XV < VV.length; XV++) {
        const PV = VV.charCodeAt(XV);
        if (PV >= 55296 && PV <= 57343) return gV.decode(SV.encode(VV))
      }
      return VV
    }
    const SV = new TextEncoder,
      gV = new TextDecoder;

    function jV(VV) {
      return VV
    }
    let ZV;

    function cV(VV) {
      return null === VV || "object" !== typeof VV ? VV : [IV(VV.policy), IV(VV.gg)]
    }

    function bV(VV) {
      return null === VV || "object" !== typeof VV ? VV : [fV(VV.Rt, jV), fV(VV.fS, jV)]
    }

    function kV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.WI), IV(XV.dI)];
      var XV
    }

    function LV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [XV.id, XV.BZ];
      var XV
    }

    function TV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [XV.Xf, IV(XV.Pf), XV.tf, IV(XV.Sf), XV.bf, XV.kf, XV.FZ, IV(XV.KZ), IV(XV.rZ)];
      var XV
    }

    function wV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [fV(XV.KS, jV), XV.rS];
      var XV
    }

    function nV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [fV(XV.xI, (VV => IV(VV))), IV(XV.HI), XV.mI];
      var XV
    }

    function eV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [fV(XV.aI, jV), IV(XV.iI), IV(XV.zI), XV.uI];
      var XV
    }

    function sV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.af), IV(XV.zf)];
      var XV
    }

    function YV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.og)];
      var XV
    }

    function UV(VV) {
      return IV(VV)
    }

    function CV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.uZ), IV(XV.vZ), IV(XV.policy), IV(XV.gg), fV(XV.DZ, (VV => IV(VV)))];
      var XV
    }

    function lV(VV) {
      return cV(VV)
    }

    function EV(VV) {
      return cV(VV)
    }

    function OV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.hZ)];
      var XV
    }

    function FV(VV) {
      return VV
    }

    function KV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.QZ), IV(XV.oZ)];
      var XV
    }

    function rV(VV) {
      return IV(VV)
    }

    function WV(VV) {
      return bV(VV)
    }

    function dV(VV) {
      return bV(VV)
    }

    function aV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.aZ)];
      var XV
    }

    function iV(VV) {
      return (ZV ??= (0, tV.f)().map((VV => VV.name)), ZV).map((XV => {
        return "string" === typeof(PV = VV[XV]) ? IV(PV) : fV(PV, jV);
        var PV
      }))
    }

    function zV(VV) {
      return IV(VV)
    }

    function uV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.QI), IV(XV.oI)];
      var XV
    }

    function vV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [XV.nI, XV.eI, XV.sI];
      var XV
    }
  },
  6489: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      d: () => SV
    });
    var tV = PV(2637),
      pV = PV(6493);
    let fV = null;

    function IV(VV) {
      fV = {
        pack: VV.metaData.id === tV.b ? null : VV
      }
    }

    function SV(VV) {
      return !(null === fV || !(0, pV.c)(fV.pack, VV)) && (fV = null, !0)
    }
  },
  38776: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    const tV = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  36268: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV,
      h: () => tV
    });
    const tV = "bloxd-wasm-joined",
      pV = "bloxd-wasm-first-view"
  },
  43993: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      followPageUiPack: () => gb,
      loadGameAheadOfCode: () => XZ,
      packForGame: () => Sb,
      playWasmGame: () => Yb,
      prefetchWasmPreviews: () => Rj,
      setGamePackConfirm: () => cc,
      startWasmPlay: () => kb,
      startWasmPreviews: () => Nj
    });
    var tV = PV(219),
      pV = PV(1403),
      fV = PV(185),
      IV = PV(42032),
      SV = PV(2298),
      gV = PV(32),
      jV = PV(6061),
      ZV = PV(1551),
      cV = PV(2039),
      bV = PV(1559),
      kV = PV(36604),
      LV = PV(1470),
      TV = PV(10755),
      wV = PV(207),
      nV = PV(4527),
      eV = PV(2170),
      sV = PV(4568);
    let YV = null,
      UV = null,
      CV = null,
      lV = !1,
      EV = "previews",
      OV = null,
      FV = !1,
      KV = 0;

    function rV(VV) {
      EV = VV
    }

    function WV(VV) {
      var XV;
      const PV = VV instanceof Error ? VV.name : null;
      return null !== (XV = wV.e.find((VV => VV === PV))) && void 0 !== XV ? XV : "other"
    }

    function dV() {
      YV ??= performance.now()
    }

    function aV(VV) {
      UV ??= performance.now(), OV = VV, KV > 0 && iV()
    }

    function iV() {
      null !== UV && null !== OV && (0, LV.B)("wasm_loaded", UV, `${OV}:${(0,nV.s)()}`)
    }
    const zV = {
      ready: () => {
        eV.d.markAdmissionAwaited()
      },
      adEnded: () => {
        eV.d.markJoinAdEnded()
      },
      admitted: () => {
        eV.d.markAdmitted()
      }
    };
    var uV = PV(42213),
      vV = PV(42139),
      DV = PV(39358),
      BV = PV(1786),
      QV = PV(42008),
      oV = PV(10700),
      hV = PV(7962),
      qV = PV(43995),
      GV = PV(6217),
      JV = PV(39051),
      NV = PV(43955),
      RV = PV(43906);
    const MV = {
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

    function AV(VV) {
      const XV = {
        ...NV.c[VV]
      };
      for (const PV of Object.keys(MV[VV])) delete XV[PV];
      return XV
    }

    function yV() {
      var VV, XV;
      return null === (VV = null === (XV = (0, JV.g)()) || void 0 === XV ? void 0 : XV.localPlayerAlive()) || void 0 === VV || VV
    }

    function xV() {
      var VV, XV;
      return null !== (VV = null === (XV = (0, JV.g)()) || void 0 === XV ? void 0 : XV.localDeaths()) && void 0 !== VV ? VV : null
    }
    const HV = {
        current: yV,
        watch: VV => {
          let XV = yV(),
            PV = xV();
          return (0, GV.x)((() => {
            const tV = yV(),
              pV = xV(),
              fV = null !== pV && null !== PV && pV !== PV;
            PV = pV, fV ? (XV || VV(!0), VV(!1), tV && VV(!0), XV = tV) : tV !== XV && (XV = tV, VV(tV))
          }))
        }
      },
      mV = {
        states: {
          ...AV("states"),
          localPlayerAlive: HV
        },
        events: {
          ...AV("events"),
          localPlayerAliveSet: {
            watch: HV.watch
          }
        },
        commands: {
          ...AV("commands"),
          respawn: () => {
            var VV;
            null === (VV = (0, JV.g)()) || void 0 === VV || VV.respawn()
          },
          playEmote: VV => {
            var XV;
            null === (XV = (0, JV.g)()) || void 0 === XV || XV.send(RV.e.PlayEmote, (0, RV.R)({
              og: VV
            }))
          },
          applyTemporaryThirdPerson: VV => {
            var XV;
            let {
              durationMs: PV
            } = VV;
            null === (XV = (0, JV.g)()) || void 0 === XV || XV.thirdPersonFor(PV)
          },
          bindCustomButtonKeys: VV => {
            var XV;
            null === (XV = (0, JV.g)()) || void 0 === XV || XV.bindCustomButtonKeys(VV)
          },
          pressCustomButton: VV => {
            var XV;
            let {
              id: PV,
              down: tV
            } = VV;
            null === (XV = (0, JV.g)()) || void 0 === XV || XV.pressCustomButton(PV, tV)
          },
          setLookSensitivity: () => {},
          wakeUp: VV => {
            const XV = (0, RV.Y)({
                aZ: VV
              }),
              PV = () => {
                const VV = (0, JV.g)();
                return !(null !== VV && void 0 !== VV && VV.isSessionLive) || VV.send(RV.e.StopSleeping, XV)
              };
            if (!PV()) {
              const VV = (0, GV.x)((() => {
                PV() && VV()
              }))
            }
          },
          setCameraZoom: VV => {
            var XV;
            null === (XV = (0, JV.g)()) || void 0 === XV || XV.setCameraZoom(VV)
          }
        },
        queries: AV("queries"),
        lookups: {
          ...AV("lookups"),
          cameraZoom: () => {
            var VV, XV;
            return null !== (VV = null === (XV = (0, JV.g)()) || void 0 === XV ? void 0 : XV.cameraZoom()) && void 0 !== VV ? VV : 0
          }
        }
      };
    var VX = PV(39071),
      XX = PV(39056),
      PX = PV(39064),
      tX = PV(44e3),
      pX = PV(1415),
      fX = PV(121),
      IX = PV(5834),
      SX = PV(2768),
      gX = PV(1309);
    const jX = {
      dg: () => (0, pX.c)(),
      inbuiltOverwritten: () => IX.f,
      reflectApplyHit: () => gX.b,
      definerHit: () => fX.currentUrl.c,
      emitReplaced: () => (0, gV.c)(),
      confirmMesh: () => (0, SX.b)(),
      confirmMeshHitStack: () => (0, SX.f)()
    };
    var ZX = PV(39077),
      cX = PV(44013);
    var bX = PV(24),
      kX = PV(2305),
      LX = PV(2363),
      TX = PV(2401),
      wX = PV(1338),
      nX = PV(1406),
      eX = PV(38898);

    function sX() {
      return nX.h.get().getCurrentLanguageCode()
    }

    function YX(VV) {
      const XV = () => {
        VV({
          translate: (VV, XV) => (0, wX.x)(sX(), VV, XV),
          keyBindingText: VV => {
            const XV = (0, LX.r)(VV, bX.b.get("isTouchScreen"));
            return null !== XV ? (0, wX.B)(sX(), XV.translationKey, XV.params) : (0, LX.o)((0, LX.q)(VV))
          },
          socialBadge: TX.i,
          hiddenNames: kX.d.shown,
          loadsFontRest: (0, eX.d)(sX())
        })
      };
      let PV = !1;
      const tV = () => {
        const VV = sX();
        (0, wX.q)(VV).then((() => {
          PV || VV !== sX() || XV()
        }))
      };
      let pV = (0, TX.l)();
      XV(), tV();
      const fV = [(0, nX.i)((() => {
        XV(), tV()
      })), (0, gV.n)("customBindingsChanged", XV), (0, gV.n)("appManagerUpdated|isTouchScreen", XV), (0, TX.b)((() => {
        const VV = (0, TX.l)();
        VV !== pV && (pV = VV, XV())
      })), kX.d.subscribe(XV)];
      return () => {
        PV = !0;
        for (const VV of fV) VV()
      }
    }
    var UX = PV(1345),
      CX = PV(5752),
      lX = PV(39119);
    const EX = {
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
      wasmScreens: UX.wasmScreens
    };
    let OX = null;

    function FX(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === OX ? function(VV) {
        var XV, PV;
        let tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [pV, fV] = VV.split(":"), IV = null !== (XV = null === (PV = EX[pV]) || void 0 === PV ? void 0 : PV[fV]) && void 0 !== XV ? XV : VV;
        return IV.replace(/\{\{(\w+)\}\}/g, ((VV, XV) => {
          var PV;
          return null !== (PV = tV[XV]) && void 0 !== PV ? PV : VV
        }))
      }(VV, XV) : OX(VV, XV)
    }

    function KX(VV, XV) {
      (0, CX.e)();
      const PV = document.createElement("div");
      PV.setAttribute("role", "alertdialog"), PV.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const tV = document.createElement("div");
      tV.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const pV = document.createElement("h2");
      pV.textContent = FX(VV.title);
      const fV = document.createElement("p");
      if (fV.textContent = FX(VV.help, VV.helpValues), fV.style.whiteSpace = "pre-line", tV.append(pV, fV), VV.discordLink) {
        const VV = document.createElement("a");
        VV.href = lX.b, VV.target = "_blank", VV.rel = "noreferrer", VV.style.color = "#8ab4ff", VV.textContent = FX("wasmScreens:reportOnDiscord"), tV.append(VV)
      }
      const IV = document.createElement("div");
      return IV.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", tV.append(IV), PV.append(tV), document.body.append(PV), new Promise((tV => {
        const pV = VV => {
            null === XV || void 0 === XV || XV.removeEventListener("abort", fV), PV.remove(), tV(VV)
          },
          fV = () => {
            pV(!1)
          };
        null === XV || void 0 === XV || XV.addEventListener("abort", fV, {
          once: !0
        });
        const SV = (VV, XV) => {
          const PV = document.createElement("button");
          PV.textContent = FX(VV), PV.style.cssText = "padding:0.5rem 1.25rem;font:inherit", PV.addEventListener("click", (() => {
            pV(XV)
          })), IV.append(PV)
        };
        null !== VV.cancel && SV(VV.cancel, !1), SV(VV.confirm, !0)
      }))
    }
    var rX = PV(10687),
      WX = PV(676),
      dX = PV(1232),
      aX = PV(2329),
      iX = PV(396),
      zX = PV(2732),
      uX = PV(38746),
      vX = PV(2741),
      DX = PV(41710),
      BX = PV(6085),
      QX = PV(43974),
      oX = PV(749),
      hX = PV(701),
      qX = PV(740),
      GX = PV(4589),
      JX = PV(2323),
      NX = PV(2776),
      RX = PV(5088);
    let MX = null;
    var AX = PV(1351),
      yX = PV(1360),
      xX = PV(2185),
      HX = PV(5650),
      mX = PV(5732),
      VP = PV(5269),
      XP = PV(67),
      PP = PV(391),
      tP = PV(766),
      pP = PV(385),
      fP = PV(36328),
      IP = PV(371),
      SP = PV(44018),
      gP = PV(6225),
      jP = PV(5678);
    var ZP = PV(5692),
      cP = PV(42);

    function bP(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var PV;
        const tV = XV(),
          pV = VV ? tV.getContext("webgl") : tV.getContext("webgl2");
        return null !== pV && (null === (PV = pV.getExtension("WEBGL_lose_context")) || void 0 === PV || PV.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var kP = PV(873);
    var LP = PV(40581),
      TP = PV(44022);
    class wP {
      constructor(VV, XV, PV) {
        this.showView = VV, this.holdForAd = XV, this.render = PV
      }
      pointerUnlockRequestsChanged() {
        (0, SP.v)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, SP.m)())
        }]
      }
      setGameViewShown(VV) {
        this.showView(VV)
      }
      setGameView(VV) {
        (0, TP.i)(VV)
      }
      videoAdHold(VV, XV) {
        this.holdForAd(VV, XV)
      }
      gameRender() {
        return this.render()
      }
    }
    class nP {
      leave(VV) {
        ! function(VV) {
          if (null !== (0, bV.d)().websocketUrl) try {
            (0, GV.I)().leaveGame(VV)
          } finally {
            (0, bV.n)({
              websocketUrl: null
            })
          }
        }(VV)
      }
      isReplay() {
        return !1
      }
    }
    class eP {
      constructor(VV) {
        this.workMs = VV
      }
      watchFrameStarts(VV) {
        return (0, GV.t)(VV)
      }
      watchFrames(VV) {
        return (0, GV.p)(VV)
      }
      watchTicks(VV) {
        return (0, GV.x)(VV)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var sP = PV(39124),
      YP = PV(1565),
      UP = PV(44025);

    function CP(VV) {
      return VV >= 0 ? Math.min(1, VV) : 0
    }

    function lP(VV, XV) {
      const {
        fade: PV
      } = VV;
      return null === PV || XV - PV.at >= PV.ms ? VV.volume : PV.from + (VV.volume - PV.from) * Math.max(0, (XV - PV.at) / PV.ms)
    }

    function EP(VV) {
      const XV = Object.entries(VV),
        PV = new Uint32Array(XV.length);
      let tV = 0;
      for (const [IV, [, SV]] of XV.entries()) PV[IV] = SV.length, tV += SV.length;
      const pV = new Float64Array(3 * tV);
      let fV = 0;
      for (const [, IV] of XV)
        for (const VV of IV) pV.set(VV, fV), fV += 3;
      return {
        blocks: XV.map((VV => {
          let [XV] = VV;
          return XV
        })).join("\0"),
        counts: PV,
        values: pV
      }
    }
    class OP {
      constructor(VV, XV) {
        this.core = VV, this.warn = XV, this.latest = 0
      }
      async feed() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FP;
        const XV = ++this.latest;
        let PV;
        try {
          PV = await VV()
        } catch (tV) {
          return void(this.core.isStopped || XV !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", tV))
        }
        XV === this.latest && (this.core.setBlockColours(PV) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function FP() {
      return EP((await PV.e(249).then((() => PV(36663)))).averageColors)
    }
    var KP = PV(6229),
      rP = PV(6234),
      WP = PV(39019),
      dP = PV(5058),
      aP = PV(38707),
      iP = PV(38988),
      zP = PV(672),
      uP = PV(39940),
      vP = PV(670),
      DP = PV(411),
      BP = PV(38945);
    const QP = [3e4, 12e4, 3e5];
    class oP extends Error {}
    const hP = {
      mobTypes: zP.p,
      vehicleTypes: uP.b,
      mobAiStates: zP.o,
      playerPoses: vP.t
    };
    var qP = PV(38936),
      GP = PV(38960),
      JP = PV(39012),
      NP = PV(1475),
      RP = PV(4525),
      MP = PV(44028),
      AP = PV(44036),
      yP = PV(2804),
      xP = PV(41994),
      HP = PV(6255),
      mP = PV(3698);
    const Vt = mP.u.KeysDisabled | mP.u.LookFrozen | mP.u.ClicksSuppressed,
      Xt = yP.i;
    var Pt = (0, AP.d)("resumingConn");
    class tt {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = VV, this.now = XV, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, Pt, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new xP.d({
          reconnect: VV => this.reconnect(VV),
          isLive: () => VV.isLive(),
          onReconnected: XV => {
            this.landed = XV, VV.onReconnected(XV), this.landIfResumed()
          },
          onGaveUp: (XV, PV) => {
            this.abortAttempt(), VV.onGaveUp(XV, PV)
          },
          freeze: XV => {
            VV.wq(XV), (0, HP.i)(Vt, XV ? Vt : 0, "reconnectFreeze")
          },
          releaseSeat: VV => {
            this.releaseSeat(VV)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, MP.c)(this, Pt)[Pt]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(VV) {
        let {
          conn: XV,
          graceMs: PV,
          sessionBased: tV,
          replayOffer: pV
        } = VV;
        this.session.onInitialInfo(PV, tV), this.isResuming() && (this.initialInfoConn = XV, this.initialInfoOffer = pV, this.landIfResumed())
      }
      onResumeComplete(VV) {
        0 !== VV && (VV === (0, MP.c)(this, Pt)[Pt] ? ((0, MP.c)(this, Pt)[Pt] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = VV))
      }
      onDropped(VV) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, MP.c)(this, Pt)[Pt] = 0, this.session.onConnectionLost(VV)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, MP.c)(this, Pt)[Pt] = 0, this.session.end()
      }
      reconnect(VV) {
        const XV = this.attempt;
        if (null !== XV && this.awaitingJoinRoom(XV)) return XV.result;
        this.abortAttempt();
        const PV = new AbortController,
          tV = this.drops,
          pV = {
            attachedAt: null
          },
          fV = this.shell.reconnect(VV, PV.signal, (() => {
            pV.attachedAt = this.now()
          })).then((VV => {
            if (this.clearAttempt(IV), this.drops !== tV) throw new Error("the resumed room dropped before its attempt settled");
            return VV
          }), (VV => {
            throw this.clearAttempt(IV), VV
          })),
          IV = {
            abort: PV,
            socket: pV,
            result: fV
          };
        return this.attempt = IV, fV
      }
      clearAttempt(VV) {
        this.attempt === VV && (this.attempt = null)
      }
      abortAttempt() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const XV = this.attempt;
        this.attempt = null, null === XV || void 0 === XV || XV.abort.abort(VV)
      }
      awaitingJoinRoom(VV) {
        const XV = VV.socket.attachedAt;
        return null !== XV && this.now() - XV < Xt
      }
      releaseSeat(VV) {
        const XV = this.attempt,
          PV = null !== XV && this.awaitingJoinRoom(XV);
        this.abortAttempt(new XX.n), PV || this.shell.releaseSeat(VV)
      }
      landIfResumed() {
        const VV = this.landed;
        if (null !== VV && VV.conn === this.initialInfoConn) {
          const XV = this.initialInfoOffer && this.completedEarlyConn !== VV.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !XV) return void this.session.onResumed();
          (0, MP.c)(this, Pt)[Pt] = VV.conn, this.session.onResuming()
        }
      }
    }
    var pt = PV(42003),
      ft = PV(44040),
      It = PV(38972),
      St = PV(38967),
      gt = PV(2637),
      jt = PV(2263),
      Zt = PV(5534),
      ct = PV(38995),
      bt = PV(6489);

    function kt(VV) {
      let {
        pack: XV,
        gameSource: PV
      } = VV;
      if (null !== PV && "" !== PV) return `game:${PV}`;
      if (null === XV) return "default";
      const {
        id: tV,
        version: pV
      } = XV.metaData;
      if (tV !== gt.o.CUSTOM) return `${tV}@${pV}`;
      const fV = [];
      for (const IV of [XV.textureOverrides, XV.modelOverrides, XV.animations])
        for (const [VV, XV] of Object.entries(null !== IV && void 0 !== IV ? IV : {})) fV.push(`${VV}:${XV.length}`);
      return `${tV}:${(0,jt.t)(fV.join())}`
    }
    var Lt = PV(5719),
      Tt = PV(5070),
      wt = PV(44042),
      nt = PV(706),
      et = PV(5075),
      st = PV(112),
      Yt = PV(4642),
      Ut = PV(4607),
      Ct = PV(4631),
      lt = PV(4614),
      Et = PV(5809),
      Ot = PV(5550),
      Ft = PV(39045),
      Kt = PV(39040);
    var rt = PV(5252),
      Wt = PV(3707),
      dt = PV(1949),
      it = PV(1975),
      zt = PV(1458),
      ut = PV(771),
      vt = PV(124),
      Dt = PV(345),
      Bt = PV(42027),
      Qt = PV(3712),
      ot = PV(6251),
      ht = PV(4265),
      qt = PV(44049);
    const Gt = 1e3 / 72,
      Jt = 1e3,
      Nt = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Rt = null,
      Mt = !1;

    function At(VV, XV) {
      if (!Mt) return;
      null !== Rt && Rt[XV ? "lookStamps" : "pressStamps"]++;
      const PV = XV ? "look" : "press";
      VV < Nt[PV] && (Nt[PV] = VV)
    }

    function yt(VV, XV, PV, tV) {
      if ("mid_frames" !== XV) return VV;
      const {
        parts: pV,
        overridden: fV
      } = (0, lt.o)();
      if (!pV.has("transfer")) return console.info(`[mid frames] parts ${[...pV].join(",")||"none"}: no transfer`), VV;
      fV && console.info(`[mid frames] parts ${[...pV].join(",")}`);
      const IV = PV ? tV ? function() {
        var VV;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const XV = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === XV || void 0 === XV || null === (VV = XV.getExtension("WEBGL_lose_context")) || void 0 === VV || VV.loseContext(), null !== XV
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== IV ? (console.info(`[mid frames] none this session: ${IV}`), VV) : VV.transferControlToOffscreen()
    }
    class xt {
      constructor() {
        this.element = null
      }
      set(VV) {
        if (VV === (null !== this.element)) return;
        var XV;
        if (!VV) return null === (XV = this.element) || void 0 === XV || XV.remove(), void(this.element = null);
        const PV = document.createElement("div");
        PV.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(PV), PV.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = PV
      }
    }
    class Ht {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = VV, this.sumMs = 0, this.count = 0
      }
      add(VV) {
        this.sumMs += VV, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * VV) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class mt {
      constructor(VV, XV, PV) {
        var tV, pV;
        this.arm = VV, this.offscreen = XV, this.host = PV, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new xt, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, ht.o)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Ht(null === (tV = this.lagSamples) || void 0 === tV ? void 0 : tV.raf), this.lagMid = new Ht(null === (pV = this.lagSamples) || void 0 === pV ? void 0 : pV.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: fV,
          overridden: IV
        } = (0, lt.o)();
        this.parts = fV, this.partsOverridden = IV, this.since = performance.now(), Mt = !0, Nt.look = 1 / 0, Nt.press = 1 / 0, null !== this.lagSamples && (Rt = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(VV, XV, PV, tV) {
          window.__bloxdMidFrameLag = () => ({
            arm: VV,
            offscreen: XV,
            raf: Vp(PV.raf),
            mid: Vp(PV.mid),
            counts: {
              ...tV
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, Rt))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(VV, XV) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && VV && !(0, qt.d)(Jt, XV)
      }
      animationFrame(VV) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(VV - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = VV
      }
      afterAnimationFrame(VV, XV, PV) {
        const tV = performance.now();
        "drawn" === XV && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, tV, !0));
        const pV = this.host.inGame();
        if (this.hold.set(this.holds(pV, tV)), tV - this.since >= 6e4 && this.gc(tV), !this.drawsMids) return;
        const fV = this.intervalMs(),
          IV = this.skipWhy(pV, fV, XV, tV - PV, tV);
        null === IV ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, VV + fV / 2 - tV))) : this.skip(IV)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), Mt = !1, this.gc(performance.now())
      }
      skipWhy(VV, XV, PV, tV, pV) {
        return VV ? document.hidden ? "hidden" : (0, qt.d)(Jt, pV) ? "projected" : XV >= Gt && XV <= 20 ? "paced" === PV ? "gpu_paced" : Math.max(tV, this.midCostMs) > XV / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, qt.d)(Jt, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const VV = performance.now(),
          XV = this.host.runMid(VV);
        switch (this.midCostMs = performance.now() - VV, XV) {
          case KP.Wb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case KP.Wb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case KP.Wb.NotDrawn:
            this.skip("not_drawn");
            break;
          case KP.Wb.Refused:
            this.skip("refused"), this.countRefusal(VV)
        }
      }
      intervalMs() {
        var VV;
        const XV = [...this.intervals].sort(((VV, XV) => VV - XV));
        return 0 === XV.length ? Number.NaN : null !== (VV = XV[XV.length >> 1]) && void 0 !== VV ? VV : Number.NaN
      }
      skip(VV) {
        var XV;
        this.skips.set(VV, (null !== (XV = this.skips.get(VV)) && void 0 !== XV ? XV : 0) + 1), null !== this.lagSamples && this.count(`skip_${VV}`)
      }
      countRefusal(VV) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const XV = this.host.midRefusal(VV);
        0 === XV && this.count("refused_unexplained");
        for (let PV = 0; PV < 32; PV++) XV & 1 << PV && this.count(`refused_bit_${PV}`)
      }
      count(VV) {
        var XV;
        null !== this.lagSamples && null !== Rt && (Rt[VV] = (null !== (XV = Rt[VV]) && void 0 !== XV ? XV : 0) + 1)
      }
      drew(VV, XV, PV) {
        const tV = PV ? Math.min(Nt.look, Nt.press) : Nt.look;
        tV !== 1 / 0 && VV.add(XV - tV), Nt.look = 1 / 0, PV && (Nt.press = 1 / 0)
      }
      gc(VV) {
        var XV, PV;
        const tV = (VV - this.since) / 1e3;
        if (0 === this.rafDrawn || tV <= 0) return void(this.since = VV);
        const pV = this.intervalMs(),
          fV = {
            seconds: Math.round(tV),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / tV * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(pV) ? Math.round(10 * pV) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [IV, SV] of this.skips) fV[`skip_${IV}`] = SV;
        (0, NP.logClientMeasurement)("mid_frames", fV, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = VV, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Ht(null === (XV = this.lagSamples) || void 0 === XV ? void 0 : XV.raf), this.lagMid = new Ht(null === (PV = this.lagSamples) || void 0 === PV ? void 0 : PV.mid)
      }
    }

    function Vp(VV) {
      const XV = [...VV].sort(((VV, XV) => VV - XV)),
        PV = VV => {
          var PV;
          return 0 === XV.length ? null : null !== (PV = XV[Math.min(XV.length - 1, Math.ceil(VV * XV.length) - 1)]) && void 0 !== PV ? PV : null
        };
      return {
        n: XV.length,
        p50: PV(.5),
        p90: PV(.9),
        p99: PV(.99)
      }
    }
    const Xp = new Set([KP.zb.KeyDown, KP.zb.MouseMove, KP.zb.MouseDown, KP.zb.Wheel, KP.zb.TouchStart, KP.zb.TouchMove]);

    function Pp(VV) {
      return (VV.shiftKey ? KP.Zb.Shift : 0) | (VV.ctrlKey ? KP.Zb.Ctrl : 0) | (VV.altKey ? KP.Zb.Alt : 0) | (VV.metaKey ? KP.Zb.Meta : 0) | ("repeat" in VV && VV.repeat ? KP.Zb.Repeat : 0) | (VV.isTrusted ? 0 : KP.Zb.Untrusted | function(VV) {
        try {
          const {
            editable: XV,
            outsideView: PV
          } = (0, Bt.c)(VV.target);
          return (XV ? KP.Zb.UntrustedEditable : 0) | (PV ? KP.Zb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(VV))
    }

    function tp(VV) {
      return "touchOnly" !== (0, vt.c)() && "function" === typeof VV.requestPointerLock && !(0, ut.h)(navigator.userAgent)
    }

    function pp(VV) {
      return 0 === VV.button ? VV.altKey ? ot.h["Alt+Left Click"] : ot.h.Mouse1 : 1 === VV.button ? ot.h.Mouse2 : ot.h.Mouse3
    }
    const fp = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Ip = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Sp = 32768,
      gp = 1;

    function jp(VV) {
      return Math.min(Math.max(Math.round(VV), 0), 65535)
    }

    function Zp(VV, XV, PV) {
      const tV = [],
        pV = (VV, XV, PV, pV) => {
          const fV = VV => {
            (0, it.r)(VV) || PV(VV)
          };
          VV.addEventListener(XV, fV, pV), tV.push((() => {
            VV.removeEventListener(XV, fV, pV)
          }))
        },
        fV = {
          capture: !0,
          passive: !0
        },
        IV = (VV, PV, tV, pV, fV) => (!(0, Qt.b)() || !Xp.has(VV)) && (XV(VV, PV, tV, pV, fV), !0),
        SV = () => document.pointerLockElement === VV,
        gV = (0, Dt.c)(),
        jV = VV => {
          VV.ctrlKey && PV.ctrlCombosAreGames() && !(0, HP.h)(VV.target) && VV.preventDefault()
        },
        ZV = (VV, tV, pV) => {
          PV.inspect(VV, tV, !1), XV(KP.zb.KeyUp, tV, 0, 0, (0, Wt.t)(pV, VV.timeStamp)), PV.keyReleased(tV)
        },
        cV = new Map,
        bV = (VV, XV, PV) => VV[PV] || ("AltRight" === XV || "ControlLeft" === XV) && VV.getModifierState("AltGraph"),
        kV = new Map,
        LV = () => {
          cV.clear(), kV.clear()
        },
        TV = VV => {
          if (VV.isTrusted && document.hasFocus())
            for (const [XV, PV] of kV) kV.delete(XV), bV(VV, XV, PV) || (cV.delete(XV), ZV(VV, ot.h[XV], Pp(VV)))
        };
      VV.tabIndex = -1;
      let wV = 0,
        nV = 0;
      const eV = () => {
          const XV = VV.getBoundingClientRect();
          wV = XV.left, nV = XV.top
        },
        sV = !PV.canLock(),
        YV = sV && (0, ut.h)(navigator.userAgent);
      let UV = "mouse";
      const CV = () => !SV() && ("mouse" === UV || !PV.touchUiShown()),
        lV = (VV, XV, PV) => {
          const tV = (jp(VV.clientX - wV) | jp(VV.clientY - nV) << 16) >>> 0;
          IV(KP.zb.MouseMove, KP.bc.Point, XV, PV, tV)
        };
      let EV = !1,
        OV = 0;
      const FV = () => {
        EV && (EV = !1, PV.viewShown() && (0, SP.H)())
      };
      tV.push((() => {
        clearTimeout(OV)
      })), pV(window, "keydown", (VV => {
        "Escape" === VV.key ? (0, SP.y)(!0) : VV.repeat || (0, HP.h)(VV.target) || (EV = !0, clearTimeout(OV), OV = window.setTimeout(FV, 0))
      }), fV), pV(window, "keydown", (VV => {
        FV(), jV(VV), TV(VV);
        const XV = ot.h[VV.code];
        if ("number" !== typeof XV || !PV.viewShown()) return;
        const tV = (0, HP.h)(VV.target);
        tV || !PV.prevents(XV) && !fp.has(VV.code) || VV.preventDefault(), VV.repeat || PV.inspect(VV, XV, !0), IV(KP.zb.KeyDown, XV, 0, 0, (0, Wt.t)(Pp(VV), VV.timeStamp)) && cV.set(VV.code, XV), tV || PV.keyPressed(XV)
      }), {
        capture: !1,
        passive: !1
      }), pV(window, "keyup", (VV => {
        "Escape" === VV.key && (0, SP.y)(!1), jV(VV), cV.delete(VV.code), kV.delete(VV.code), TV(VV);
        const XV = ot.h[VV.code];
        "number" === typeof XV && ZV(VV, XV, Pp(VV))
      }), {
        capture: !0,
        passive: !1
      }), pV(window, "mousemove", (VV => {
        "mouse" === UV && CV() ? lV(VV, VV.movementX, VV.movementY) : SV() ? (At(VV.timeStamp, !0), IV(KP.zb.MouseMove, KP.bc.Stamped, VV.movementX, VV.movementY, (0, Wt.t)(0, VV.timeStamp))) : IV(KP.zb.MouseMove, 0, VV.movementX, VV.movementY, 0)
      }), fV);
      let KV = 0,
        rV = 0;
      const WV = [];
      let dV = !1,
        aV = !1;
      pV(VV, "mousedown", (VV => {
        if ((0, Qt.b)()) return;
        TV(VV);
        const tV = 1 << VV.button;
        if (!SV() && (0, SP.E)() && (0, SP.g)() && (aV = !0, !dV)) return void(KV |= tV);
        KV &= ~tV;
        const pV = VV.button <= 2 ? pp(VV) : void 0;
        void 0 !== pV && (WV[VV.button] = pV, PV.inspect(VV, pV, !0)), CV() && lV(VV, 0, 0), XV(KP.zb.MouseDown, VV.button, VV.clientX, VV.clientY, (0, Wt.t)(Pp(VV), VV.timeStamp)), rV |= tV, void 0 !== pV && PV.keyPressed(pV)
      }), fV), pV(window, "mouseup", (VV => {
        var tV;
        TV(VV);
        const pV = 1 << VV.button,
          fV = 0 !== (KV & ~rV & pV);
        if (KV &= ~pV, rV &= ~pV, fV) return;
        const IV = VV.button <= 2 ? null !== (tV = WV[VV.button]) && void 0 !== tV ? tV : pp(VV) : void 0;
        void 0 !== IV && PV.inspect(VV, IV, !1), XV(KP.zb.MouseUp, VV.button, VV.clientX, VV.clientY, (0, Wt.t)(Pp(VV), VV.timeStamp)), void 0 !== IV && PV.keyReleased(IV)
      }), fV), pV(VV, "contextmenu", (VV => {
        VV.preventDefault()
      }), {
        passive: !1
      });
      const iV = VV => {
        (SV() || (0, SP.k)() && (0, zt.v)()) && (VV.ctrlKey || gV && !document.fullscreenElement) && VV.preventDefault()
      };
      pV(VV, "wheel", (VV => {
        iV(VV), TV(VV), IV(KP.zb.Wheel, VV.deltaMode, VV.deltaX, VV.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const zV = {
          capture: !0,
          passive: !1
        },
        uV = VV => {
          VV ? window.addEventListener("wheel", iV, zV) : window.removeEventListener("wheel", iV, zV)
        };
      uV((0, SP.k)()), tV.push((0, SP.r)(uV)), tV.push((() => {
        uV(!1)
      }));
      const vV = new Map,
        DV = new Set,
        BV = VV => {
          const XV = "stylus" === VV.touchType;
          for (const PV of vV.values())
            if (!PV.touched && (XV || Math.abs(VV.clientX - PV.x) <= gp && Math.abs(VV.clientY - PV.y) <= gp)) return PV.touched = !0, !0;
          return !1
        },
        QV = VV => 32767 & VV,
        oV = new Set,
        hV = VV => PV => {
          At(PV.timeStamp, VV === KP.zb.TouchMove);
          const tV = (0, Wt.t)(Pp(PV), PV.timeStamp);
          VV !== KP.zb.TouchStart && VV !== KP.zb.TouchMove || ((VV, PV) => {
            const tV = VV.touches;
            if (tV)
              for (const pV of oV) {
                let VV = !1;
                for (let XV = 0; XV < tV.length && !VV; XV++) VV = QV(tV[XV].identifier) === pV;
                VV || (oV.delete(pV), XV(KP.zb.TouchCancel, pV, 0, 0, PV))
              }
          })(PV, tV);
          const pV = PV.changedTouches;
          for (let XV = 0; XV < pV.length; XV++) {
            const PV = pV[XV];
            if (VV === KP.zb.TouchStart && BV(PV) && DV.add(PV.identifier), DV.has(PV.identifier)) {
              VV !== KP.zb.TouchEnd && VV !== KP.zb.TouchCancel || DV.delete(PV.identifier);
              continue
            }
            const fV = QV(PV.identifier),
              SV = IV(VV, fV, PV.clientX - wV, PV.clientY - nV, tV);
            VV === KP.zb.TouchStart ? SV && oV.add(fV) : VV !== KP.zb.TouchMove && oV.delete(fV)
          }
        },
        qV = hV(KP.zb.TouchStart);
      pV(VV, "touchstart", (VV => {
        VV.preventDefault(), (0, Qt.b)() || (PV.touchStarting(), qV(VV))
      }), {
        passive: !1
      }), pV(VV, "touchmove", hV(KP.zb.TouchMove), fV), pV(VV, "touchend", hV(KP.zb.TouchEnd), fV), pV(VV, "touchcancel", hV(KP.zb.TouchCancel), fV);
      const GV = VV => Sp | 32767 & VV,
        JV = (VV, XV) => {
          IV(VV, GV(XV.pointerId), XV.clientX - wV, XV.clientY - nV, (0, Wt.t)(Pp(XV), XV.timeStamp))
        };
      pV(window, "pointerdown", (XV => {
        UV = XV.pointerType, "mouse" === XV.pointerType && XV.target !== VV && PV.viewShown() && (0, SP.J)()
      }), fV), pV(VV, "pointerdown", (VV => {
        "pen" === VV.pointerType && 0 === VV.button && (0, SP.k)() && (0, zt.v)() && (VV.preventDefault(), (0, Qt.b)() || (vV.set(VV.pointerId, {
          x: VV.clientX,
          y: VV.clientY,
          touched: !1
        }), PV.touchStarting(), JV(KP.zb.TouchStart, VV)))
      }), {
        passive: !1
      }), pV(window, "pointermove", (VV => {
        UV = (VV => YV && "touch" === VV.pointerType && 0 === VV.buttons)(VV) ? "mouse" : VV.pointerType, vV.has(VV.pointerId) && JV(KP.zb.TouchMove, VV), "mouse" !== UV && CV() && lV(VV, 0, 0)
      }), fV);
      const NV = VV => XV => {
        vV.delete(XV.pointerId) && JV(VV, XV)
      };
      pV(window, "pointerup", NV(KP.zb.TouchEnd), fV), pV(window, "pointercancel", NV(KP.zb.TouchCancel), fV);
      let RV = 0,
        MV = !1;
      const AV = () => {
          RV = 0, MV && PV.coverHeld() || (eV(), PV.resized())
        },
        yV = () => {
          if (MV && PV.coverHeld()) return;
          const VV = PV.sizeCanvas();
          null !== VV && (MV = !0, XV(KP.zb.Resize, 0, VV.cssWidth, VV.cssHeight, (0, Wt.k)(VV.renderScale))), eV(), PV.resized(), 0 === RV && (RV = requestAnimationFrame(AV))
        };
      pV(window, "resize", yV, fV), tV.push(PV.watchRenderScale(yV)), tV.push((() => {
        cancelAnimationFrame(RV)
      })), pV(window, "focus", (VV => {
        VV.isTrusted && (XV(KP.zb.Focus, 0, 0, 0, 0), PV.viewShown() && (0, SP.J)())
      }), {
        passive: !0
      });
      const xV = () => {
          (0, SP.y)(!1), KV = 0
        },
        HV = () => {
          oV.clear(), vV.clear(), DV.clear()
        };
      let mV = 0,
        VX = 0;
      pV(window, "blur", (tV => {
        xV(), (0, SP.i)();
        for (const VV of cV.keys()) {
          const XV = Ip.get(VV);
          void 0 !== XV && kV.set(VV, XV)
        }
        tV.isTrusted && ((VV => {
          for (const [PV, tV] of vV) XV(KP.zb.TouchCancel, GV(PV), tV.x, tV.y, (0, Wt.t)(0, VV));
          vV.clear()
        })(tV.timeStamp), XV(KP.zb.Blur, KP.s.KeepTouches, 0, 0, 0)), gV && tV.isTrusted && (clearTimeout(VX), VX = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const VV of cV.values()) ZV(tV, VV, 0);
            LV()
          }
        }), 0)), clearTimeout(mV), mV = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, zt.v)() && PV.viewShown() && VV.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), tV.push((() => {
        clearTimeout(mV), clearTimeout(VX)
      })), pV(window, "mousedown", (XV => {
        gV && XV.isTrusted && !document.hasFocus() && (0, zt.v)() && PV.viewShown() && (window.focus(), VV.focus({
          preventScroll: !0
        }))
      }), fV), pV(document, "visibilitychange", (() => {
        document.hidden ? (XV(KP.zb.Blur, 0, 0, 0, 0), HV()) : document.hasFocus() && XV(KP.zb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), tV.push((0, Qt.h)((() => {
        xV(), XV(KP.zb.Blur, KP.s.Release, 0, 0, 0), PV.keysReleased(), LV(), rV = 0, HV(), XV(KP.zb.Joystick, 0, 0, 0, 0), document.hasFocus() && XV(KP.zb.Focus, 0, 0, 0, 0)
      })));
      const XX = () => sV && !(0, SP.k)() ? KP.zc.Lockless : KP.zc.Released,
        PX = () => {
          SV() && (dV = !1, aV = !1), XV(KP.zb.PointerLock, SV() ? KP.zc.Locked : XX(), 0, 0, 0), (0, SP.A)(SV())
        };
      return pV(document, "pointerlockchange", PX, {
        passive: !0
      }), pV(document, "pointerlockerror", (() => {
        dV ||= aV, aV = !1, (0, SP.q)()
      }), {
        passive: !0
      }), sV && tV.push((0, SP.r)((() => {
        XV(KP.zb.PointerLock, XX(), 0, 0, 0)
      }))), yV(), XV(document.hasFocus() ? KP.zb.Focus : KP.zb.Blur, 0, 0, 0, 0), PX(), () => {
        for (const VV of tV.splice(0)) VV()
      }
    }
    var cp = PV(4962),
      bp = PV(36363),
      kp = PV(36353),
      Lp = PV(2365);
    const Tp = new Map(ot.d.map(((VV, XV) => [VV, XV]))),
      wp = ["jump", "primary-fire", "alt-fire"],
      np = ["primary-fire", "alt-fire"];

    function ep(VV) {
      return `${Lp.e}${VV}`
    }
    const sp = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Yp(VV) {
      const XV = [];
      for (const PV of VV) {
        const VV = "string" === typeof PV ? ot.h[PV] : void 0;
        "number" === typeof VV && XV.push(VV)
      }
      return XV
    }
    class Up {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [VV, XV] of Object.entries(ot.e)) this.keys.set(VV, XV);
        this.updateKeySets()
      }
      prevents(VV) {
        return this.preventKeys.has(VV)
      }
      moves(VV) {
        return this.movementKeys.has(VV)
      }
      checks(VV, XV) {
        return (XV ? this.checkedDown : this.checkedUp).has(VV)
      }
      sync(VV, XV) {
        for (const [PV, tV] of this.keys) {
          const pV = VV(ep(PV)),
            fV = Array.isArray(pV) ? Yp(pV) : ot.e[PV];
          (fV.length !== tV.length || fV.some(((VV, XV) => VV !== tV[XV]))) && this.bind(PV, fV, XV)
        }
      }
      bind(VV, XV, PV) {
        const tV = Tp.get(VV);
        if (void 0 !== tV) {
          PV(KP.zb.Binding, 0, 0, 0, tV | KP.p.Clear << 8);
          for (const fV of [...XV, ...null !== (pV = ot.f[VV]) && void 0 !== pV ? pV : []]) {
            var pV;
            PV(KP.zb.Binding, fV, 0, 0, tV | KP.p.Add << 8)
          }
          this.keys.set(VV, XV), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const tV of ot.l)
          for (const XV of null !== (VV = this.keys.get(ot.d[tV])) && void 0 !== VV ? VV : []) {
            var VV;
            this.preventKeys.add(XV)
          }
        this.movementKeys.clear();
        for (const tV of sp)
          for (const VV of null !== (XV = this.keys.get(tV)) && void 0 !== XV ? XV : []) {
            var XV;
            this.movementKeys.add(VV)
          }
        for (const [tV, pV] of [
            [this.checkedDown, wp],
            [this.checkedUp, np]
          ]) {
          tV.clear();
          for (const VV of pV)
            for (const XV of null !== (PV = this.keys.get(VV)) && void 0 !== PV ? PV : []) {
              var PV;
              tV.add(XV)
            }
        }
      }
    }
    var Cp = PV(6242),
      lp = PV(39502);
    const Ep = "[bloxd-wasm-client]";

    function Op() {
      return "inGame" === bX.b.get("gameState") && !(0, dt.n)()
    }
    let Fp = null;

    function Kp(VV, XV) {
      Fp && XV.writePendingInput() && Fp.push(function(VV, XV) {
        let PV = "";
        for (const tV of XV) PV += tV.toString(16).padStart(2, "0");
        return PV ? `${VV} ${PV}` : String(VV)
      }(VV, XV.rings.input.written()))
    }
    const rp = [];

    function Wp(VV, XV, PV, tV) {
      VV === KP.X.InputAction && tV === KP.sb && rp.push(XV.getUint32(PV, !0))
    }
    var dp = PV(44051),
      ap = PV(38984);
    const ip = 6e4,
      zp = 3e5;
    var vp = PV(5464);
    const Dp = "wasmJoinWarm",
      Bp = 8,
      Qp = 64;

    function op(VV) {
      return "number" === typeof VV && Number.isInteger(VV) && VV >= 0 && VV <= 4294967295
    }

    function hp(VV) {
      if ("object" !== typeof VV || null === VV) return !1;
      const {
        game: XV,
        codes: PV
      } = VV;
      return "string" === typeof XV && "" !== XV && Array.isArray(PV) && PV.every(op)
    }

    function qp(VV) {
      const XV = VV.getItem(Dp);
      return Array.isArray(XV) ? XV.filter(hp).slice(0, Bp) : []
    }

    function Gp(VV) {
      var XV;
      const PV = qp(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cP.l),
        tV = null === VV ? PV[0] : PV.find((XV => XV.game === VV));
      return Uint32Array.from(null !== (XV = null === tV || void 0 === tV ? void 0 : tV.codes.slice(0, Qp)) && void 0 !== XV ? XV : [])
    }
    var Jp = PV(44056),
      Np = PV(11);

    function Rp(VV, XV) {
      const PV = Np.ab.encode(XV);
      ! function(VV, XV) {
        let PV = XV >= 0 ? 2 * XV : 2 * -XV - 1;
        for (; PV >= 128;) VV.push(PV % 128 | 128), PV = Math.floor(PV / 128);
        VV.push(PV)
      }(VV, PV.length);
      for (const tV of PV) VV.push(tV)
    }
    let Mp, Ap, yp;
    (() => {
      const VV = [0, "j", "resolv", "e", "then", "length", 1, 2, 3, 152, 8, 16, 41, "c", "_odLVU", "m", 512, "b", "a", "012345", 26, 15, "d", 142, "f", 4, 33, 179, 6, 1023, 124, 63, 128, 12, 255, 139, 74, 32, 5, 24, 7, 18, 10, 19, 64, 65535, void 0, "postCo", "okies", 256, 25, !0, 65537, 100, 30, 50, null, "Block ", "image "];

      function XV() {}
      const tV = (0, Np[VV[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        pV = (0, Np[VV[1]])("QkFCWUxPTg=="),
        fV = (0, Np[VV[1]])("QW5kZXNpdGU="),
        IV = (0, Np[VV[1]])("U21vb3RoIEdyYW5pdGU="),
        SV = (0, Np[VV[1]])("RGlvcml0ZQ=="),
        gV = async (tV, pV, fV, IV) => {
          const [{
            clientSideServerUrls: SV
          }, {
            HttpPayloadType: gV,
            postJsonWithMetricsCookiesAndCustomResponse: jV
          }] = await Promise.all([Promise[VV[2] + VV[3]]()[VV[4]]((() => PV(1351))), Promise[VV[2] + VV[3]]()[VV[4]](((...tV) => (tV[VV[5]] = VV[0], "iIm8yd" in XV && function(...XV) {
            ZV(XV[VV[5]] = VV[0], XV[VV[18]] = function(...XV) {
              function PV(...XV) {
                return XV[VV[5]] = VV[6], gV(IV(bV(XV[VV[0]])))
              }

              function tV(...XV) {
                return XV[VV[5]] = VV[7], gV(SV(bV(XV[VV[0]]), bV(XV[VV[6]])))
              }

              function pV(...XV) {
                return XV[VV[5]] = VV[7], jV(SV(bV(XV[VV[0]]), bV(XV[VV[6]])))
              }

              function fV(...XV) {
                return XV[VV[5]] = VV[8], cV(SV(bV(XV[VV[0]]), bV(XV[VV[6]])), XV[VV[7]])
              }

              function IV(...XV) {
                return XV[VV[5]] = VV[6], LV(lV(kV(XV[VV[0]]), XV[VV[0]].length * VV[10]))
              }

              function SV(...XV) {
                ZV(XV[VV[5]] = VV[7], XV[-VV[9]] = kV(XV[VV[0]])), XV[-VV[9]].length > VV[11] && (XV[-VV[9]] = lV(XV[-VV[9]], XV[VV[0]].length * VV[10]));
                var PV = Array(VV[11]),
                  tV = Array(VV[11]);
                for (XV[-VV[12]] = VV[0]; XV[-VV[12]] < VV[11]; XV[-VV[12]]++) ZV(PV[XV[-VV[12]]] = 909522486 ^ XV[-VV[9]][XV[-VV[12]]], tV[XV[-VV[12]]] = 1549556828 ^ XV[-VV[9]][XV[-VV[12]]]);
                return XV[VV[13]] = lV(PV.concat(kV(XV[VV[6]])), VV[16] + XV[VV[6]].length * VV[10]), LV(lV(tV.concat(XV[VV[13]]), function(...XV) {
                  if (XV[VV[5]] = VV[8], XV[VV[0]] === VV[14] + VV[15]) return XV[VV[6]] + XV[VV[7]]
                }(VV[14] + VV[15], VV[16], VV[49])))
              }

              function gV(...PV) {
                PV[VV[5]] = VV[6];
                try {
                  XV[VV[17]]
                } catch (tV) {
                  XV[VV[17]] = VV[0]
                }
                for (ZV(PV[VV[18]] = XV[VV[17]] ? VV[19] + "6789ABCDEF" : VV[19] + "6789abcdef", PV[VV[7]] = "", PV[VV[8]] = VV[46]), PV[-VV[20]] = VV[0]; PV[-VV[20]] < PV[VV[0]].length; PV[-VV[20]]++) ZV(PV[VV[8]] = PV[VV[0]].charCodeAt(PV[-VV[20]]), PV[VV[7]] += PV[VV[18]].charAt(PV[VV[8]] >>> VV[25] & VV[21]) + PV[VV[18]].charAt(PV[VV[8]] & VV[21]));
                return PV[VV[7]]
              }

              function jV(...PV) {
                PV[VV[5]] = VV[6];
                try {
                  XV[VV[6]]
                } catch (tV) {
                  XV[VV[6]] = ""
                }
                for (ZV(PV[-VV[27]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", PV[-VV[26]] = "", PV[-VV[23]] = PV[VV[0]].length), PV[VV[22]] = VV[0]; PV[VV[22]] < PV[-VV[23]]; PV[VV[22]] += VV[8])
                  for (PV[VV[3]] = PV[VV[0]].charCodeAt(PV[VV[22]]) << VV[11] | (PV[VV[22]] + VV[6] < PV[-VV[23]] ? PV[VV[0]].charCodeAt(PV[VV[22]] + VV[6]) << VV[10] : VV[0]) | (PV[VV[22]] + VV[7] < PV[-VV[23]] ? PV[VV[0]].charCodeAt(PV[VV[22]] + VV[7]) : VV[0]), PV[VV[24]] = VV[0]; PV[VV[24]] < VV[25]; PV[VV[24]]++) PV[VV[22]] * VV[10] + PV[VV[24]] * VV[28] > PV[VV[0]].length * VV[10] ? PV[-VV[26]] += XV[VV[6]] : PV[-VV[26]] += PV[-VV[27]].charAt(PV[VV[3]] >>> VV[28] * (VV[8] - PV[VV[24]]) & VV[31]);
                return PV[-VV[26]]
              }

              function cV(...XV) {
                var PV, tV, pV, fV;
                for (ZV(XV[VV[5]] = VV[7], XV[VV[7]] = XV[VV[6]].length, XV[VV[8]] = Array()), XV[VV[13]] = Array(Math.ceil(XV[VV[0]].length / VV[7])), PV = VV[0]; PV < XV[VV[13]].length; PV++) XV[VV[13]][PV] = XV[VV[0]].charCodeAt(PV * VV[7]) << VV[10] | XV[VV[0]].charCodeAt(PV * VV[7] + VV[6]);
                for (; XV[VV[13]].length > VV[0];) {
                  for (ZV(fV = Array(), pV = VV[0]), PV = VV[0]; PV < XV[VV[13]].length; PV++) ZV(pV = (pV << VV[11]) + XV[VV[13]][PV], tV = Math.floor(pV / XV[VV[7]]), pV -= tV * XV[VV[7]]), (fV.length > VV[0] || tV > VV[0]) && (fV[fV.length] = tV);
                  ZV(XV[VV[8]][XV[VV[8]].length] = pV, XV[VV[13]] = fV)
                }
                for (XV[VV[22]] = "", PV = XV[VV[8]].length - VV[6]; PV >= VV[0]; PV--) XV[VV[22]] += XV[VV[6]].charAt(XV[VV[8]][PV]);
                for (XV[VV[3]] = Math.ceil(XV[VV[0]].length * VV[10] / (Math.log(XV[VV[6]].length) / Math.log(VV[7]))), PV = XV[VV[22]].length; PV < XV[VV[3]]; PV++) XV[VV[22]] = XV[VV[6]][VV[0]] + XV[VV[22]];
                return XV[VV[22]]
              }

              function bV(...XV) {
                var PV, tV;
                for (ZV(XV[VV[5]] = VV[6], XV[-VV[30]] = "", XV[VV[7]] = -VV[6]); ++XV[VV[7]] < XV[VV[0]].length;) ZV(PV = XV[VV[0]].charCodeAt(XV[VV[7]]), tV = XV[VV[7]] + VV[6] < XV[VV[0]].length ? XV[VV[0]].charCodeAt(XV[VV[7]] + VV[6]) : VV[0]), 55296 <= PV && PV <= 56319 && 56320 <= tV && tV <= 57343 && ZV(PV = 65536 + ((PV & VV[29]) << VV[42]) + (tV & VV[29]), XV[VV[7]]++), PV <= 127 ? XV[-VV[30]] += String.fromCharCode(PV) : PV <= 2047 ? XV[-VV[30]] += String.fromCharCode(192 | PV >>> VV[28] & 31, VV[32] | PV & VV[31]) : PV <= VV[45] ? XV[-VV[30]] += String.fromCharCode(224 | PV >>> VV[33] & VV[21], VV[32] | PV >>> VV[28] & VV[31], VV[32] | PV & VV[31]) : PV <= 2097151 && (XV[-VV[30]] += String.fromCharCode(240 | PV >>> VV[41] & VV[40], VV[32] | PV >>> VV[33] & VV[31], VV[32] | PV >>> VV[28] & VV[31], VV[32] | PV & VV[31]));
                return XV[-VV[30]]
              }

              function kV(...XV) {
                for (ZV(XV[VV[5]] = VV[6], XV[VV[6]] = Array(XV[VV[0]].length >> VV[7])), XV[VV[7]] = VV[0]; XV[VV[7]] < XV[VV[6]].length; XV[VV[7]]++) XV[VV[6]][XV[VV[7]]] = VV[0];
                for (XV[VV[7]] = VV[0]; XV[VV[7]] < XV[VV[0]].length * VV[10]; XV[VV[7]] += VV[10]) XV[VV[6]][XV[VV[7]] >> VV[38]] |= (XV[VV[0]].charCodeAt(XV[VV[7]] / VV[10]) & VV[34]) << VV[39] - XV[VV[7]] % VV[37];
                return XV[VV[6]]
              }

              function LV(...XV) {
                for (ZV(XV[VV[5]] = VV[6], XV[VV[6]] = ""), XV[-VV[36]] = VV[0]; XV[-VV[36]] < XV[VV[0]].length * VV[37]; XV[-VV[36]] += VV[10]) XV[VV[6]] += String.fromCharCode(XV[VV[0]][XV[-VV[36]] >> VV[38]] >>> VV[39] - XV[-VV[36]] % VV[37] & VV[34]);
                return XV[VV[6]]
              }

              function TV(...XV) {
                return XV[VV[5]] = VV[7], XV[VV[0]] >>> XV[VV[6]] | XV[VV[0]] << VV[37] - XV[VV[6]]
              }

              function wV(...XV) {
                return XV[VV[5]] = VV[7], XV[VV[0]] >>> XV[VV[6]]
              }

              function nV(...XV) {
                return XV[VV[5]] = VV[8], XV[VV[0]] & XV[VV[6]] ^ ~XV[VV[0]] & XV[VV[7]]
              }

              function eV(...XV) {
                return XV[VV[5]] = VV[8], XV[VV[0]] & XV[VV[6]] ^ XV[VV[0]] & XV[VV[7]] ^ XV[VV[6]] & XV[VV[7]]
              }

              function sV(...XV) {
                return XV[VV[5]] = VV[6], TV(XV[VV[0]], VV[7]) ^ TV(XV[VV[0]], 13) ^ TV(XV[VV[0]], 22)
              }

              function YV(...XV) {
                return XV[VV[5]] = VV[6], TV(XV[VV[0]], VV[28]) ^ TV(XV[VV[0]], 11) ^ TV(XV[VV[0]], VV[50])
              }

              function UV(...XV) {
                return XV[VV[5]] = VV[6], TV(XV[VV[0]], VV[40]) ^ TV(XV[VV[0]], VV[41]) ^ wV(XV[VV[0]], VV[8])
              }

              function CV(...XV) {
                return XV[VV[5]] = VV[6], TV(XV[VV[0]], 17) ^ TV(XV[VV[0]], VV[43]) ^ wV(XV[VV[0]], VV[42])
              }

              function lV(...PV) {
                var tV, pV, fV, IV, SV, gV, jV, cV, bV, kV, LV, TV;
                for (ZV(PV[VV[5]] = VV[7], PV[VV[7]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), PV[VV[8]] = new Array(VV[44])), ZV(PV[VV[0]][PV[VV[6]] >> VV[38]] |= VV[32] << VV[39] - PV[VV[6]] % VV[37], PV[VV[0]][(PV[VV[6]] + VV[44] >> 9 << VV[25]) + VV[21]] = PV[VV[6]]), bV = VV[0]; bV < PV[VV[0]].length; bV += VV[11]) {
                  for (ZV(tV = PV[VV[7]][VV[0]], pV = PV[VV[7]][VV[6]], fV = PV[VV[7]][VV[7]], IV = PV[VV[7]][VV[8]], SV = PV[VV[7]][VV[25]], gV = PV[VV[7]][VV[38]], jV = PV[VV[7]][VV[28]], cV = PV[VV[7]][VV[40]]), kV = VV[0]; kV < VV[44]; kV++) ZV(PV[VV[8]][kV] = kV < VV[11] ? PV[VV[0]][kV + bV] : EV(EV(EV(CV(PV[VV[8]][kV - VV[7]]), PV[VV[8]][kV - VV[40]]), UV(PV[VV[8]][kV - VV[21]])), PV[VV[8]][kV - VV[11]]), LV = EV(EV(EV(EV(cV, YV(SV)), nV(SV, gV, jV)), XV[VV[7]][kV]), PV[VV[8]][kV]), TV = EV(sV(tV), eV(tV, pV, fV)), cV = jV, jV = gV, gV = SV, SV = EV(IV, LV), IV = fV, fV = pV, pV = tV, tV = EV(LV, TV));
                  ZV(PV[VV[7]][VV[0]] = EV(tV, PV[VV[7]][VV[0]]), PV[VV[7]][VV[6]] = EV(pV, PV[VV[7]][VV[6]]), PV[VV[7]][VV[7]] = EV(fV, PV[VV[7]][VV[7]]), PV[VV[7]][VV[8]] = EV(IV, PV[VV[7]][VV[8]]), PV[VV[7]][VV[25]] = EV(SV, PV[VV[7]][VV[25]]), PV[VV[7]][VV[38]] = EV(gV, PV[VV[7]][VV[38]]), PV[VV[7]][VV[28]] = EV(jV, PV[VV[7]][VV[28]]), PV[VV[7]][VV[40]] = EV(cV, PV[VV[7]][VV[40]]))
                }
                return PV[VV[7]]
              }

              function EV(...XV) {
                return ZV(XV[VV[5]] = VV[7], XV[-VV[35]] = (XV[VV[0]] & VV[45]) + (XV[VV[6]] & VV[45]), XV[VV[17]] = (XV[VV[0]] >> VV[11]) + (XV[VV[6]] >> VV[11]) + (XV[-VV[35]] >> VV[11])), XV[VV[17]] << VV[11] | XV[-VV[35]] & VV[45]
              }
              return ZV(XV[VV[5]] = VV[0], XV[VV[17]] = VV[0], XV[VV[6]] = ""), XV[VV[7]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: PV,
                b64: pV,
                any: fV,
                hex_hmac: tV,
                b64_hmac: pV,
                any_hmac: fV
              }
            }(), console.log(XV[VV[18]]))
          }(), PV(1272))))]), cV = SV.getHttpUrlFromWebSocketUrl(tV.endpoint), bV = tV[VV[47] + VV[48]] === VV[56] ? VV[46] : await tV[VV[47] + VV[48]]();
          await jV("" + cV + pV, fV, {
            retries: IV
          }, gV.blob, bV)
        };
      Mp = async (XV, PV) => {
        const pV = function(VV, XV, PV, tV) {
          const pV = [];
          Rp(pV, VV), Rp(pV, XV), Rp(pV, PV);
          for (const fV of tV) pV.push(fV);
          return pV
        }(XV.game, XV.lobby, XV.sessionId, PV);
        try {
          await gV(XV, "/persisted/keep-alive", {
            type: "Vc",
            data: pV
          }, VV[8])
        } catch (tV) {
          console.warn(tV)
        }
      };
      const jV = (...XV) => (XV[VV[5]] = VV[7], Object.getOwnPropertyDescriptor(XV[VV[0]], XV[VV[6]]));

      function ZV() {
        ZV = function() {}
      }
      Ap = (...PV) => {
        if (PV[VV[5]] = VV[0], "bwep3Q" in XV && function(...XV) {
            XV[VV[5]] = VV[0];
            const PV = require("big-integer");
            ZV(XV[VV[13]] = class {
              static randomPrime(...XV) {
                XV[VV[5]] = VV[6];
                const tV = PV.one.shiftLeft(XV[VV[0]] - VV[6]),
                  pV = PV.one.shiftLeft(XV[VV[0]]).prev();
                for (; VV[51];) {
                  let XV = PV.randBetween(tV, pV);
                  if (XV.isProbablePrime(VV[49])) return XV
                }
              }
              static generate(...XV) {
                XV[VV[5]] = VV[6];
                const tV = PV(VV[52]);
                let pV, fV;
                XV[-VV[50]] = VV[46];
                do {
                  ZV(pV = this.randomPrime(XV[VV[0]] / VV[7]), fV = this.randomPrime(XV[VV[0]] / VV[7]), XV[-VV[50]] = PV.lcm(pV.prev(), fV.prev()))
                } while (PV.gcd(tV, XV[-VV[50]]).notEquals(VV[6]) || pV.minus(fV).abs().shiftRight(XV[VV[0]] / VV[7] - VV[53]).isZero());
                return {
                  e: tV,
                  n: pV.multiply(fV),
                  d: tV.modInv(XV[-VV[50]])
                }
              }
              static encrypt(...XV) {
                return XV[VV[5]] = VV[8], PV(XV[VV[0]]).modPow(XV[VV[7]], XV[VV[6]])
              }
              static decrypt(...XV) {
                return XV[VV[5]] = VV[8], PV(XV[VV[0]]).modPow(XV[VV[6]], XV[VV[7]])
              }
              static encode(...XV) {
                XV[VV[5]] = VV[6];
                const tV = XV[VV[0]].split("").map((VV => VV.charCodeAt())).join("");
                return PV(tV)
              }
              static decode(...XV) {
                XV[VV[5]] = VV[6];
                const PV = XV[VV[0]].toString();
                XV[VV[6]] = "";
                for (let tV = VV[0]; tV < PV.length; tV += VV[7]) {
                  let pV = Number(PV.substr(tV, VV[7]));
                  pV <= VV[54] ? (XV[VV[6]] += String.fromCharCode(Number(PV.substr(tV, VV[8]))), tV++) : XV[VV[6]] += String.fromCharCode(pV)
                }
                return XV[VV[6]]
              }
            }, module.exports = XV[VV[13]])
          }(), (0, Np.x)(), jV(navigator, tV) !== VV[46]) return fV;
        if (jV(window, pV) === VV[46]) {
          function gV(...XV) {
            XV[VV[5]] = VV[0];
            const PV = require("big-integer");
            ZV(XV[-VV[55]] = class {
              static randomPrime(...XV) {
                XV[VV[5]] = VV[6];
                const tV = PV.one.shiftLeft(XV[VV[0]] - VV[6]),
                  pV = PV.one.shiftLeft(XV[VV[0]]).prev();
                for (; VV[51];) {
                  let XV = PV.randBetween(tV, pV);
                  if (XV.isProbablePrime(VV[49])) return XV
                }
              }
              static generate(...XV) {
                XV[VV[5]] = VV[6];
                const tV = PV(VV[52]);
                let pV, fV;
                XV[VV[18]] = VV[46];
                do {
                  ZV(pV = this.randomPrime(XV[VV[0]] / VV[7]), fV = this.randomPrime(XV[VV[0]] / VV[7]), XV[VV[18]] = PV.lcm(pV.prev(), fV.prev()))
                } while (PV.gcd(tV, XV[VV[18]]).notEquals(VV[6]) || pV.minus(fV).abs().shiftRight(XV[VV[0]] / VV[7] - VV[53]).isZero());
                return {
                  e: tV,
                  n: pV.multiply(fV),
                  d: tV.modInv(XV[VV[18]])
                }
              }
              static encrypt(...XV) {
                return XV[VV[5]] = VV[8], PV(XV[VV[0]]).modPow(XV[VV[7]], XV[VV[6]])
              }
              static decrypt(...XV) {
                return XV[VV[5]] = VV[8], PV(XV[VV[0]]).modPow(XV[VV[6]], XV[VV[7]])
              }
              static encode(...XV) {
                XV[VV[5]] = VV[6];
                const tV = XV[VV[0]].split("").map((VV => VV.charCodeAt())).join("");
                return PV(tV)
              }
              static decode(...XV) {
                XV[VV[5]] = VV[6];
                const PV = XV[VV[0]].toString();
                XV[VV[6]] = "";
                for (let tV = VV[0]; tV < PV.length; tV += VV[7]) {
                  let pV = Number(PV.substr(tV, VV[7]));
                  pV <= VV[54] ? (XV[VV[6]] += String.fromCharCode(Number(PV.substr(tV, VV[8]))), tV++) : XV[VV[6]] += String.fromCharCode(pV)
                }
                return XV[VV[6]]
              }
            }, module.exports = XV[-VV[55]])
          }
          return "YfzHzN" in XV && gV(), IV
        }
        return SV
      }, yp = async tV => {
        try {
          function pV(...XV) {
            XV[VV[5]] = VV[0]
          }
          "aLK7nQ_" in XV && pV();
          const IV = Ap(),
            {
              retryTransientHttpFailures: SV
            } = await Promise[VV[2] + VV[3]]()[VV[4]]((() => PV(2156)));
          await SV(VV[57] + VV[58] + "post", (() => gV(tV, "/images/" + IV + ".png", {
            block: IV
          }, VV[0])), 8e3)
        } catch (fV) {
          console.error(VV[57] + VV[58] + "post failed:", fV)
        }
      }
    })();
    var xp = PV(44009);
    const Hp = 1e3 * xp.e.seatReservationSeconds - 3e3;
    class mp {
      constructor(VV) {
        var XV, PV, tV, pV;
        let fV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (XV = fV.wallNow) && void 0 !== XV ? XV : Date.now, this.monoNow = null !== (PV = fV.monoNow) && void 0 !== PV ? PV : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (tV = fV.sleep) && void 0 !== tV ? tV : xX.e, this.follow = new yX.e(fV.signal);
        const IV = null !== (pV = fV.fetch) && void 0 !== pV ? pV : fetch;
        this.seat = (0, ft.j)(VV.endpoint, VV.roomName, VV.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (VV, XV) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), IV(VV, XV)),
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
      async take(VV) {
        if ("rematched" === this.use) return;
        (0, yX.v)(VV);
        const XV = "pending" !== this.request,
          PV = () => {
            this.abort((0, yX.i)(VV))
          };
        let tV;
        null === VV || void 0 === VV || VV.addEventListener("abort", PV, {
          once: !0
        });
        try {
          tV = await this.seat
        } catch (pV) {
          if ((0, yX.v)(VV), !XV) throw pV;
          return void(this.use = "lost")
        } finally {
          null === VV || void 0 === VV || VV.removeEventListener("abort", PV)
        }
        if ((0, yX.v)(VV), !(this.ageMs() > Hp)) return this.use = "taken", tV;
        this.use = "renewed"
      }
      async reserveInstead(VV, XV) {
        try {
          return await VV()
        } catch (PV) {
          const pV = this.holdLeftMs();
          if (!(PV instanceof XX.j) || PV.code !== tV.b.duplicateLobbyNameError.code || 0 === pV) throw PV;
          return await this.sleep(pV + 500, XV), VV()
        }
      }
      release() {
        const {
          request: VV,
          use: XV
        } = this, PV = this.holdsNoSeat();
        return this.abort(), "taken" === XV || PV ? null : {
          unused: "unused" === XV ? "abandoned" : XV,
          answered: "answered" === VV,
          hG: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var VV;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const XV = null !== (VV = this.answeredAt) && void 0 !== VV ? VV : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          PV = Math.max(this.wallNow() - XV.wall, this.monoNow() - XV.mono);
        return Math.max(0, 1e3 * xp.e.seatReservationSeconds - PV)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(VV) {
        (0, yX.m)(this.follow.controller, VV)
      }
    }
    var Vf = PV(44059);
    const Xf = new Uint8Array(0);
    class Pf {
      constructor(VV) {
        if (this.options = VV, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === VV.module) return this.stopped = !0, void VV.fail("no wasm module for the meshing workers");
        VV.loadWorkers().then((VV => {
          if (this.stopped) return;
          const {
            count: XV
          } = VV;
          this.workers = VV;
          for (let PV = 0; PV < XV; PV++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let PV = 0; PV < XV; PV++) this.start(PV)
        }), (VV => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", VV))
        }))
      }
      take(VV, XV, PV) {
        const tV = this.slots[XV];
        if (VV === KP.ke.Retire) return void(tV && !tV.gone && (this.endWorker(XV), tV.started = !1, this.giveUp(XV, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const pV = null === tV || void 0 === tV ? void 0 : tV.worker;
        if (!pV || !tV.started) return;
        const fV = PV.byteLength;
        let IV = null;
        VV === KP.ke.Mesh && tV.heapRetries > 0 && (tV.heapRetries--, IV = this.pooled(fV, !0)), IV ??= this.buffer(fV), new Uint8Array(IV, 0, fV).set(PV), pV.postMessage({
          type: "job",
          kind: VV,
          bytes: IV,
          len: fV
        }, [IV])
      }
      takeFailedMeshJobs() {
        const VV = this.failedJobs;
        return this.failedJobs = 0, VV
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let VV = 0; VV < this.slots.length; VV++) {
          const XV = this.slots[VV];
          null !== XV.worker && (this.endWorker(VV), XV.startsWithoutResult = 0, XV.trapsWithoutResult = 0, this.tellLost(VV))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let VV = 0; VV < this.slots.length; VV++) this.start(VV)
        }
      }
      stop() {
        this.stopped = !0;
        for (const XV of this.slots) {
          var VV;
          tf(XV), null === (VV = XV.worker) || void 0 === VV || VV.terminate(), XV.worker = null, XV.started = !1
        }
      }
      start(VV) {
        const XV = this.slots[VV],
          {
            module: PV
          } = this.options,
          {
            workers: tV
          } = this;
        if (this.stopped || this.resting || XV.gone || null === PV || null === tV) return;
        if (XV.startsWithoutResult >= 3) return void this.giveUp(VV, "failed to start 3 times in a row", "no meshing worker would start");
        let pV;
        XV.startsWithoutResult++;
        try {
          pV = tV.create()
        } catch (fV) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${VV} did not start`, fV), void this.start(VV)
        }
        XV.worker = pV, pV.onmessage = PV => {
          let {
            data: tV
          } = PV;
          XV.worker === pV && this.onReply(VV, tV)
        }, pV.onmessageerror = () => {
          XV.worker === pV && this.lose(VV, "a reply could not be read")
        }, pV.onerror = PV => {
          PV.preventDefault(), XV.worker === pV && this.lose(VV, PV.message || "its script failed")
        };
        try {
          pV.postMessage({
            type: "start",
            module: PV,
            maxKeptLightStates: tV.maxKeptLightStates
          })
        } catch (fV) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${VV} could not be sent the module`, fV), pV.terminate(), XV.worker = null, void this.start(VV)
        }
        XV.watch = new Vf.i(Vf.c, (XV => {
          this.lose(VV, (0, Vf.j)(XV), (() => {
            this.options.onStartTimeout(XV)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(VV, XV) {
        const PV = this.slots[VV];
        switch (XV.type) {
          case "started":
            tf(PV), PV.started = !0, this.options.write(0, KP.ge.WorkerStarted, 0, VV, 0, Xf);
            break;
          case "lost":
            this.lose(VV, XV.reason);
            break;
          case "memory":
            var tV, pV;
            null === (tV = (pV = this.options).onMemoryStats) || void 0 === tV || tV.call(pV, VV, XV.stats);
            break;
          case "result": {
            const tV = XV.status === KP.Cb.Trapped;
            if (0 !== XV.jobId) {
              if (tV) this.countFailedJob(XV.outOfMemory, "light_trap", XV.trap);
              else if (PV.startsWithoutResult = 0, PV.trapsWithoutResult = 0, XV.status === KP.Cb.Refused) {
                const PV = function(VV) {
                  if (VV.byteLength < 32) return "(no reason)";
                  const XV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength),
                    PV = Math.min(XV.getUint32(28, !0), VV.byteLength - 28 - 4);
                  return (new TextDecoder).decode(VV.subarray(32, 32 + PV)).slice(0, 200)
                }(new Uint8Array(XV.bytes, 0, XV.len));
                this.countFailedJob(aP.b.test(PV), "light_refused_input", PV), this.logRefusal(VV, PV)
              }
              XV.status === KP.Cb.HeapRefused && (PV.heapRetries = Math.min(PV.heapRetries + 1, 4), this.logHeapRefusal(VV))
            }
            if (this.options.write(XV.jobId, KP.ge.JobResult, XV.status, VV, XV.workerUs, new Uint8Array(XV.bytes, 0, XV.len)), this.recycle(XV.bytes), XV.spare && this.recycle(XV.spare), !tV) break;
            if (PV.startsWithoutResult = 0, 0 === XV.jobId) {
              this.lose(VV, `the tables trapped its wasm: ${XV.trap}`);
              break
            }
            PV.trapsWithoutResult++;
            const pV = PV.trapsWithoutResult > 6;
            PV.gone ||= pV, this.lose(VV, `a job trapped its wasm: ${XV.trap}`), pV && this.giveUp(VV, `trapped ${PV.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(VV, XV, PV) {
        if (VV) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(XV) || (this.faultsReported.add(XV), this.options.onLightFault(XV, PV));
        this.failedJobs++
      }
      logRefusal(VV, XV) {
        var PV;
        !this.refusals.has(XV) && this.refusals.size >= 16 && (XV = "(other reasons)");
        const tV = (null !== (PV = this.refusals.get(XV)) && void 0 !== PV ? PV : 0) + 1;
        this.refusals.set(XV, tV), (0, jt.y)(tV) && console.warn(`[bloxd-wasm-client] meshing worker ${VV} refused a chunk (${tV} so far for this reason): ${XV}`)
      }
      logHeapRefusal(VV) {
        this.heapRefusals++, (0, jt.y)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${VV} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(VV, XV, PV) {
        const tV = this.slots[VV];
        if (tV.gone = !0, tV.goneFor = {
            why: XV,
            failure: PV
          }, console.warn(`[bloxd-wasm-client] meshing worker ${VV} ${XV}: giving up on it`), this.slots.every((VV => VV.gone))) {
          this.stop();
          const VV = new Set(this.slots.map((VV => {
              var XV;
              return null === (XV = VV.goneFor) || void 0 === XV ? void 0 : XV.failure
            }))),
            XV = this.slots.map(((VV, XV) => {
              var PV, tV;
              return `worker ${XV} ${null!==(PV=null===(tV=VV.goneFor)||void 0===tV?void 0:tV.why)&&void 0!==PV?PV:"went"}`
            }));
          this.options.fail(1 === VV.size ? PV : `no meshing worker is left (${XV.join(", ")})`)
        }
      }
      lose(VV, XV, PV) {
        console.warn(`[bloxd-wasm-client] meshing worker ${VV} was lost: ${XV}`), this.endWorker(VV), this.stopped || (PV ? PV() : this.options.onWorkerLost(XV), this.tellLost(VV), this.start(VV))
      }
      endWorker(VV) {
        var XV, PV, tV;
        const pV = this.slots[VV];
        tf(pV), null === (XV = pV.worker) || void 0 === XV || XV.terminate(), pV.worker = null, pV.heapRetries = 0, null === (PV = (tV = this.options).onMemoryGone) || void 0 === PV || PV.call(tV, VV)
      }
      tellLost(VV) {
        const XV = this.slots[VV];
        XV.started && (XV.started = !1, this.options.write(0, KP.ge.WorkerLost, 0, VV, 0, Xf))
      }
      buffer(VV) {
        var XV;
        return null !== (XV = this.pooled(VV)) && void 0 !== XV ? XV : new ArrayBuffer(Math.max(16384, VV))
      }
      pooled(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = -1;
        for (let pV = 0; pV < this.pool.length; pV++) {
          const tV = this.pool[pV].byteLength;
          tV >= VV && (PV < 0 || (XV ? tV > this.pool[PV].byteLength : tV < this.pool[PV].byteLength)) && (PV = pV)
        }
        if (PV < 0) return null;
        const tV = this.pool[PV];
        return this.pool[PV] = this.pool[this.pool.length - 1], this.pool.pop(), tV
      }
      recycle(VV) {
        this.pool.length < 4 * this.slots.length && VV.byteLength > 0 && VV.byteLength <= 1048576 && this.pool.push(VV)
      }
    }

    function tf(VV) {
      var XV;
      null === (XV = VV.watch) || void 0 === XV || XV.cancel(), VV.watch = null
    }
    var pf = PV(38982),
      ff = PV(38997),
      If = PV(44061),
      Sf = PV(44064),
      gf = (PV(39024), PV(38764)),
      jf = PV(44069),
      Zf = PV(39108);

    function bf(VV) {
      const XV = new Uint8Array(VV.length >> 2);
      for (let PV = 0; PV < XV.length; PV++) XV[PV] = VV[4 * PV + 3];
      return XV
    }
    async function kf(VV) {
      const XV = await (0, jf.g)(VV);
      try {
        const {
          width: VV,
          height: PV,
          pixels: tV
        } = (0, Zf.u)(XV);
        return {
          width: VV,
          height: PV,
          alpha: bf(tV)
        }
      } finally {
        XV.close()
      }
    }
    class Lf {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kf;
        this.session = VV, this.sources = XV, this.warn = PV, this.load = tV, this.nextPoll = 0, this.KL = !1, this.warned = new Set
      }
      drain(VV) {
        if (VV < this.nextPoll) return;
        this.nextPoll = VV + 250;
        const XV = this.session.sunShadowWantedTextures();
        if (XV)
          for (let PV = 0; PV + 1 < XV.length; PV += 2) this.hand(XV[PV], XV[PV + 1]);
        for (const PV of this.session.takeSunShadowWarnings()) this.warn(PV)
      }
      dispose() {
        this.KL = !0
      }
      async hand(VV, XV) {
        var PV, tV, pV, fV, IV;
        let SV, gV = null;
        try {
          if (gV = await this.sources.blockImageUrl(VV), null === gV) throw new Error(`block image ${VV} has no URL`);
          SV = await this.load(gV)
        } catch (ZV) {
          var jV;
          const XV = null !== (jV = gV) && void 0 !== jV ? jV : `block image ${VV}`;
          this.warned.has(XV) || (this.warned.add(XV), this.warn(`sun shadow plane texture ${XV} didn't load: its blocks cast no shadow`, ZV))
        }
        this.KL || this.session.setSunShadowTexture(VV, XV, null !== (PV = null === (tV = SV) || void 0 === tV ? void 0 : tV.width) && void 0 !== PV ? PV : 0, null !== (pV = null === (fV = SV) || void 0 === fV ? void 0 : fV.height) && void 0 !== pV ? pV : 0, null === (IV = SV) || void 0 === IV ? void 0 : IV.alpha)
      }
    }
    var Tf = PV(38892),
      wf = PV(39087),
      nf = PV(44078),
      ef = PV(44081),
      sf = PV(39094),
      Yf = PV(39099),
      Uf = PV(36499),
      Cf = PV(36290),
      lf = PV(44092);
    const Ef = 8192,
      Of = new Set;
    const Ff = new Set([...Cf.b, "sceneDownload"]);
    var Kf = PV(38928),
      rf = PV(43989);
    const Wf = [1e3, 4e3],
      df = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function af(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : df,
        PV = 0,
        tV = !1,
        pV = null,
        fV = () => {};
      const IV = () => {
        const XV = new AbortController;
        pV = XV, VV.showScreen(XV.signal).then((VV => {
          XV.signal.aborted || (pV === XV && (pV = null), tV ||= !VV, fV())
        }))
      };
      let SV = 0;
      try {
        for (; SV < XV.length;) {
          null === pV && IV();
          const gV = new AbortController;
          if (fV = () => {
              gV.abort()
            }, await VV.sleep(XV[SV], gV.signal), tV) return {
            picked: null,
            tries: PV,
            gaveUp: !1
          };
          gV.signal.aborted || SV++, PV++;
          const jV = await VV.repick();
          if (tV) return {
            picked: null,
            tries: PV,
            gaveUp: !1
          };
          if (null !== jV) return {
            picked: jV,
            tries: PV,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: PV,
          gaveUp: !0
        }
      } finally {
        (() => {
          var VV;
          null === (VV = pV) || void 0 === VV || VV.abort(), pV = null
        })()
      }
    }
    var zf = PV(44099);
    const uf = new Uint8Array(0);
    let vf = null;

    function Df(VV) {
      return {
        aux: KP.qc.AdStart | (VV ? KP.qc.PreventMovement : 0),
        payload: uf
      }
    }
    var Bf = PV(36268),
      Qf = PV(4535),
      of = PV(336);
    const hf = "__bloxdSceneCapture";
    var qf = PV(44105);
    class Gf {
      constructor(VV) {
        var XV, PV;
        this.host = VV, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((VV => {
          this.landRequest = VV
        })), this.follow = VV => {
          let XV = VV;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const VV = null === this.requested && null !== XV;
            var PV;
            VV && (null === (PV = XV) || void 0 === PV || PV(null));
            const tV = await this.landing;
            var pV;
            null === tV && VV || (null === (pV = XV) || void 0 === pV || pV(tV))
          })), () => {
            XV = null
          }
        }, this.startRead = (PV = VV.store, PV.keys().then((VV => ({
          own: VV.includes(Tt.d),
          oneShot: VV.includes(Tt.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((VV => {
          let {
            own: XV,
            oneShot: PV
          } = VV;
          this.oneShotStored = PV, (XV || PV) && this.request()
        })), this.channel = (null !== (XV = VV.openChannel) && void 0 !== XV ? XV : Tt.s)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var VV;
        if (null !== this.requested) return this.requested;
        null === (VV = this.channel) || void 0 === VV || VV.close(), this.channel = null;
        const XV = this.oneShotStored;
        return this.requested = function(VV, XV, PV) {
          return new Promise((XV => {
            XV(VV())
          })).catch((VV => (null !== XV && (0, Tt.p)(XV), PV(VV), null)))
        }((() => this.host.load(XV).then((VV => (VV.setGamePackConfirm(this.confirm), this.landed = VV, VV)))), XV ? this.host.store : null, this.host.gc), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var VV;
          return null !== (VV = this.requested) && void 0 !== VV ? VV : null
        }))
      }
      setGamePackConfirm(VV) {
        var XV;
        this.confirm = VV, null === (XV = this.landed) || void 0 === XV || XV.setGamePackConfirm(VV)
      }
    }
    var Jf = PV(38776),
      Nf = PV(38975),
      Rf = PV(5827),
      Mf = PV(39179),
      Af = PV(40836);
    const yf = rP.mb + 1,
      xf = 4096 * yf;
    class Hf {
      constructor(VV, XV) {
        this.log = VV, this.take = XV, this.Zg = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(VV, XV) {
        const PV = this.take();
        PV.length >= rP.kb && PV[0] > 0 && (0, ht.i)("remesh", `${PV[0]} core records lost to a full log`);
        const tV = this.Zg;
        for (let pV = rP.kb; pV + rP.mb <= PV.length; pV += rP.mb) {
          for (let VV = pV; VV < pV + rP.mb; VV++) tV.push(PV[VV]);
          tV.push(VV)
        }
        if (XV || !(tV.length < xf)) {
          for (let XV = 0; XV < tV.length; XV += yf) this.feed(XV, VV);
          tV.length = 0, XV && this.log.frame(VV)
        }
      }
      feed(VV, XV) {
        var PV;
        const tV = this.Zg,
          pV = (0, Af.d)(tV[VV + 1], tV[VV + 2], tV[VV + 3]),
          fV = tV[VV + 4],
          IV = tV[VV + rP.mb];
        switch (tV[VV]) {
          case rP.Ob.Edit:
            this.log.edit(pV, IV);
            break;
          case rP.Ob.Sent:
            this.latest.set(pV, fV), this.log.sent(pV, fV, tV[VV + 5], tV[VV + 6], tV[VV + 7], null !== (PV = this.unshown.get(pV)) && void 0 !== PV ? PV : Af.c, IV);
            break;
          case rP.Ob.Done: {
            this.log.received(fV, tV[VV + 5] / 1e3, IV);
            const XV = this.unshown.get(pV);
            void 0 === XV ? this.unshown.set(pV, [fV]) : XV.push(fV);
            break
          }
          case rP.Ob.Failed: {
            const VV = this.latest.get(pV);
            void 0 !== VV && VV !== fV ? this.log.reassign(pV, fV, VV) : this.log.failed(fV), this.ended(pV, fV);
            break
          }
          case rP.Ob.Shown:
            this.log.applied(pV, fV, XV), this.ended(pV, fV);
            break;
          case rP.Ob.Replaced:
            this.log.reassign(pV, fV, tV[VV + 5]), this.ended(pV, fV);
            break;
          case rP.Ob.Emptied:
            this.log.emptied(pV, XV);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${tV[VV]}`)
        }
      }
      ended(VV, XV) {
        this.latest.get(VV) === XV && this.latest.delete(VV);
        const PV = this.unshown.get(VV);
        if (void 0 === PV) return;
        const tV = PV.indexOf(XV);
        tV >= 0 && PV.splice(tV, 1), 0 === PV.length && this.unshown.delete(VV)
      }
    }
    let mf = null;
    var VI = PV(5052),
      XI = PV(42771);
    const PI = "its script failed",
      tI = "the block and item tables did not load",
      pI = new Uint8Array(0);
    class fI {
      constructor(VV) {
        this.options = VV, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.Zg = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== VV.module ? VV.write(0, KP.ge.WorldgenStarted, 0, 0, pI) : this.giveUp()
      }
      take(VV, XV) {
        if (!(this.gone || null === this.worker && null === this.Zg))
          if (VV === KP.ke.WorldgenSeed) {
            const VV = 0 === XV.byteLength ? null : this.options.decodeSettings(XV);
            null === VV ? this.release() : function(VV, XV) {
              if ((null === VV || void 0 === VV ? void 0 : VV.byteLength) !== XV.byteLength) return !1;
              for (let PV = 0; PV < VV.byteLength; PV++)
                if (VV[PV] !== XV[PV]) return !1;
              return !0
            }(this.seed, XV) || (this.seed = XV.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: VV
            }, []), null !== VV ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (VV === KP.ke.Generate) {
          var PV;
          const VV = new DataView(XV.buffer, XV.byteOffset, KP.be),
            tV = null !== (PV = this.pool.pop()) && void 0 !== PV ? PV : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: VV.getUint32(0, !0),
            x: VV.getInt32(4, !0),
            y: VV.getInt32(8, !0),
            z: VV.getInt32(12, !0),
            bytes: tV
          }, [tV])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, KP.ge.WorldgenStarted, 0, 0, pI)))
      }
      stop() {
        var VV;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (VV = this.worker) || void 0 === VV || VV.terminate(), this.worker = null
      }
      post(VV, XV) {
        var PV;
        null !== this.Zg ? this.Zg.push({
          message: VV,
          transfer: XV
        }) : null === (PV = this.worker) || void 0 === PV || PV.postMessage(VV, XV)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.Zg ??= [])
      }
      endWorker() {
        var VV, XV, PV;
        this.endWatch(), null === (VV = this.worker) || void 0 === VV || VV.terminate(), this.worker = null, null === (XV = (PV = this.options).onMemoryGone) || void 0 === XV || XV.call(PV)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((VV => {
          this.createWorker = VV, this.wanted && this.start()
        }), (VV => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(VV))
        })))
      }
      start() {
        const {
          module: VV
        } = this.options, XV = this.createWorker;
        if (this.gone || null === VV || null === XV) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let PV;
        this.startsWithoutResult++;
        try {
          PV = XV()
        } catch (pV) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", pV), this.lastLoss = `it did not start (${String(pV)})`, void this.start()
        }
        this.worker = PV, PV.onmessage = VV => {
          let {
            data: XV
          } = VV;
          this.worker === PV && this.onReply(PV, XV)
        }, PV.onerror = VV => {
          VV.preventDefault(), this.worker === PV && this.lose(VV.message || PI)
        };
        try {
          PV.postMessage({
            type: "start",
            module: VV,
            wc: tV.e.wc
          })
        } catch (pV) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", pV), this.lastLoss = `it could not be sent the module (${String(pV)})`, PV.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Vf.i(Vf.e, (VV => {
          this.lose((0, Vf.j)(VV), (() => {
            this.options.onStartTimeout(VV)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(VV, XV) {
        switch (XV.type) {
          case "started": {
            this.endWatch();
            const XV = this.Zg;
            if (null === XV) {
              this.coreWaits = !1, this.options.write(0, KP.ge.WorldgenStarted, 0, 0, pI);
              break
            }
            this.Zg = null;
            for (const {
                message: PV,
                transfer: tV
              }
              of XV) VV.postMessage(PV, tV);
            break
          }
          case "lost":
            this.lose(XV.reason);
            break;
          case "memory":
            var PV, tV;
            null === (PV = (tV = this.options).onMemoryStats) || void 0 === PV || PV.call(tV, XV.stats);
            break;
          case "result":
            this.generated = !0, XV.status !== KP.Cb.Trapped && (this.startsWithoutResult = 0), this.options.write(XV.ticket, KP.ge.WorldgenResult, XV.status, XV.workerUs, new Uint8Array(XV.bytes, 0, XV.len)), this.recycle(XV.bytes), XV.spare && this.recycle(XV.spare)
        }
      }
      lose(VV, XV) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${VV}`), this.lastLoss = VV, this.endWorker(), this.gone || (XV ? XV() : this.options.onWorkerLost(VV, this.generated), this.dropHeld(), this.Zg = null, this.options.write(0, KP.ge.WorldgenLost, KP.oe.Lost, 0, pI), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, KP.ge.WorldgenLost, KP.oe.Gone, 0, pI)
      }
      endWatch() {
        var VV;
        null === (VV = this.watch) || void 0 === VV || VV.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.Zg) {
          for (const {
              message: VV
            }
            of this.Zg) "generate" === VV.type && this.recycle(VV.bytes);
          this.Zg.length = 0
        }
      }
      recycle(VV) {
        this.pool.length < 16 && VV.byteLength > 0 && VV.byteLength <= 16384 && this.pool.push(VV)
      }
    }
    var II = PV(40618),
      SI = PV(58),
      gI = PV(2766),
      jI = PV(43963),
      ZI = PV(44111),
      cI = PV(39035);
    const bI = /[(@\s]([^\s(@]+)$/,
      kI = /:\d/;

    function LI(VV, XV) {
      for (let PV = 0; PV + XV.length <= VV.length; PV++) {
        let tV = 0;
        for (; tV < XV.length && VV[PV + tV] === XV[tV];) tV++;
        if (tV === XV.length) return PV
      }
      return -1
    }

    function TI(VV) {
      return "(" === VV || ")" === VV || "@" === VV || "," === VV || " " === VV || "\t" === VV
    }

    function wI(VV, XV) {
      let PV = XV;
      for (; PV > 0 && !TI(VV[PV - 1]);) PV--;
      let tV = XV;
      for (; tV < VV.length && !TI(VV[tV]);) tV++;
      let pV = "";
      for (let fV = PV; fV < tV; fV++) pV += VV[fV];
      return pV
    }
    const nI = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      eI = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      sI = ".user.js";
    const YI = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function UI(VV, XV) {
      let PV = "";
      for (let tV = XV.index + XV[0].length; tV < VV.length; tV++) PV += VV[tV];
      return PV
    }

    function CI(VV, XV) {
      if (function(VV, XV) {
          const PV = "blob:",
            tV = XV.index - 5;
          let pV = 0;
          for (; tV >= 0 && pV < 5 && VV[tV + pV] === PV[pV];) pV++;
          return 5 === pV
        }(VV, XV)) return "blob:" + SI.e;
      const PV = (0, Np.h)(Np.F, YI, [UI(VV, XV)]);
      return SI.e + (null === PV ? "" : PV[1])
    }

    function lI(VV, XV) {
      if (0 === LI(XV[0], SI.e)) return CI(VV, XV);
      let PV = 0;
      for (; PV < nI.length && nI[PV].origin !== XV[0];) PV++;
      if (PV === nI.length) return XV[0];
      const tV = (0, Np.h)(Np.F, eI, [UI(VV, XV)]),
        pV = null === tV ? "" : function(VV) {
          let XV = VV.length,
            PV = 0;
          for (; PV < 8 && XV > 8 && VV[XV - 8 + PV] === sI[PV];) PV++;
          8 === PV && (XV -= 8);
          let tV = "",
            pV = !1;
          for (let fV = 0; fV < XV; fV++) {
            let XV = VV[fV];
            "+" === XV ? XV = " " : "%" === XV && (XV = "2" === VV[fV + 1] && "0" === VV[fV + 2] ? " " : "_", fV += 2), -1 !== LI("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", XV) ? (tV += XV, pV = !1) : pV || (tV += "_", pV = !0)
          }
          return tV
        }(tV[1]);
      return "" === pV ? XV[0] : nI[PV].tag + " " + pV
    }

    function EI(VV, XV) {
      var PV;
      const tV = /[^\n]+/g,
        pV = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        fV = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let IV = null,
        SV = null,
        gV = (0, Np.h)(Np.F, tV, [VV]);
      for (; null !== gV;) {
        const PV = (0, Np.h)(Np.F, pV, [gV[0]]),
          jV = null === XV ? -1 : LI(gV[0], XV);
        if (-1 !== jV) {
          if (null !== PV) return lI(gV[0], PV);
          const VV = wI(gV[0], jV),
            XV = (0, Np.h)(Np.F, bI, [gV[0]]),
            tV = null !== (0, Np.h)(Np.F, kI, [VV]) ? VV : null === XV ? null : XV[1],
            pV = null === tV ? null : (0, Np.h)(Np.F, fV, [tV]);
          if (null !== pV && "" !== pV[1]) return pV[1]
        }
        null !== PV && (null === IV ? IV = PV[0] : null === SV && PV[0] !== IV && (SV = 0 === LI(PV[0], SI.e) ? CI(gV[0], PV) : PV[0])), gV = (0, Np.h)(Np.F, tV, [VV])
      }
      return null !== (PV = SV) && void 0 !== PV ? PV : null === IV ? "none" : "own"
    }
    const OI = /:(\d+):(\d+)\)?$/;

    function FI(VV, XV) {
      const PV = (0, Np.h)(Np.F, OI, [XV]);
      return null === PV ? VV : VV + ":" + PV[1] + ":" + PV[2]
    }

    function KI(VV) {
      const XV = /[^\n]+/g,
        PV = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let tV = null,
        pV = "",
        fV = !1,
        IV = (0, Np.h)(Np.F, XV, [VV]);
      for (; null !== IV;) {
        const SV = (0, Np.h)(Np.F, PV, [IV[0]]),
          gV = null === SV ? (0, Np.h)(Np.F, bI, [IV[0]]) : null,
          jV = null !== gV && null !== (0, Np.h)(Np.F, kI, [gV[1]]) && 0 !== LI(gV[1], "wasm:") ? gV[1] : null;
        if (null === tV) null !== SV ? (tV = SV[2], pV = SV[4]) : null !== jV && (tV = "");
        else if (null !== SV) {
          if (fV = !0, "" !== SV[1]) return {
            reader: "inline",
            frame: FI("blob", IV[0])
          };
          if (SV[2] !== tV) {
            const VV = "moz-extension" === SV[3] || "safari-web-extension" === SV[3];
            let XV = "";
            for (let PV = 0; PV < SV[5].length && PV < 20; PV++) XV += SV[5][PV];
            return {
              reader: VV ? SV[3] : SV[2],
              frame: FI("" === XV ? "-" : XV, IV[0])
            }
          }
          if (SV[4] !== pV) return {
            reader: "inline",
            frame: FI("inline", IV[0])
          }
        } else if (null !== jV) {
          const VV = -1 !== LI(IV[0], "userscript") || -1 !== LI(IV[0], ".user.js");
          return {
            reader: VV ? "userscript" : "inline",
            frame: FI(VV ? "userscript" : "eval", IV[0])
          }
        }
        IV = (0, Np.h)(Np.F, XV, [VV])
      }
      const SV = fV ? "own" : "unknown";
      return {
        reader: SV,
        frame: SV
      }
    }
    const rI = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function WI(VV) {
      let XV = "",
        PV = 0,
        tV = 0;
      for (let pV = 0; pV <= VV.length; pV++)
        if (pV === VV.length || "\n" === VV[pV]) {
          let fV = "";
          for (let XV = tV; XV < pV; XV++) fV += VV[XV];
          if (1 === PV && null !== (0, Np.h)(Np.F, rI, [fV])) {
            tV = pV + 1;
            continue
          }
          1 === PV ? PV = 2 : 0 === PV && -1 !== LI(fV, "://") && (PV = 1), XV += fV + "\n", tV = pV + 1
        } return XV
    }

    function dI(VV) {
      if ("string" !== typeof VV || 0 === VV.length) return "-";
      let XV = 2166136261;
      const PV = VV.length < 4096 ? VV.length : 4096;
      for (let pV = 0; pV <= PV; pV++) XV ^= pV === PV ? VV.length : (0, Np.h)(Np.U, VV, [pV]), XV = XV + (XV << 1) + (XV << 4) + (XV << 7) + (XV << 8) + (XV << 24) >>> 0;
      let tV = "";
      for (let pV = 28; pV >= 0; pV -= 4) tV += "0123456789abcdef" [XV >>> pV & 15];
      return tV
    }
    const aI = (VV, XV) => VV.includes(XV),
      iI = VV => {
        try {
          return VV()
        } catch {
          return !1
        }
      },
      zI = -1,
      uI = VV => {
        try {
          return VV()
        } catch {
          return zI
        }
      };

    function vI(VV, XV) {
      return {
        probe: (PV, tV, pV) => {
          try {
            return ((PV, tV, pV) => {
              switch (PV) {
                case KP.Cc.StackCheck:
                  return XV.stackCheck() ? 1 : 0;
                case KP.Cc.ConfirmMesh:
                  return XV.confirmMesh();
                case KP.Cc.IndexPassReplaced:
                  return XV.indexPassReplaced() ? 1 : 0;
                case KP.Cc.ProductSubChanged:
                  return XV.productSubChanged() ? 1 : 0;
                case KP.Cc.RenderStatus:
                  return XV.NI();
                case KP.Cc.Held:
                  return XV.Zg();
                case KP.Cc.PlayerKilledSubs:
                  return XV.playerKilledSubs();
                case KP.gb: {
                  const PV = XV.getComplete();
                  return null === PV ? 0 : (0, Np.h)(Np.o, Np.ab, [PV, new Np.b((0, Np.w)(VV()), tV, pV)]).written
                }
                default:
                  return 0
              }
            })(PV, tV, pV)
          } catch {
            return KP.xc
          }
        }
      }
    }
    class DI {
      constructor(VV) {
        this.write = VV, this.flagsWritten = 0, this.written = (0, Np.i)(null)
      }
      rc(VV) {
        let {
          flags: XV,
          values: PV
        } = VV;
        for (let tV = 0; tV < PV.length; tV++) this.value(PV[tV][0], PV[tV][1]);
        this.setFlags(XV | KP.d.Ready)
      }
      value(VV, XV) {
        this.written[VV] !== XV && this.write(VV, XV, 0) && (this.written[VV] = XV)
      }
      setFlags(VV) {
        const XV = VV & ~this.flagsWritten;
        0 !== XV && this.write(KP.h.Flags, XV, XV) && (this.flagsWritten |= XV)
      }
      originStackHit() {
        return this.write(KP.h.Flags, KP.d.OriginStackHit, KP.d.OriginStackHit)
      }
    }
    const BI = {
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
      QI = 1e3;
    let oI;
    const hI = ["length", 0, 2, 1, 212, 3, 4, "a", void 0, 5, !1, "d", !0, 42, null, "j", "c3RhY2", "cw==", 135, 8, 16, "b", "c", "ZArLcx", 512, 36, "012345", 27, 15, 95, 6, "e", 164, 1023, 63, 128, 12, 140, 255, 173, 138, 32, 24, 7, 18, 10, 19, 64, 193, 65535, 53, 1e5, "q", "f", "string", "stack", "name", 51, "=", 191, ";", " ", "g", 79, 60, 28, "s=", 108, 224, 198, 210, 86, 101, 127, "i", "n", 1e3, "expire", ";path=", "/", "../red", "acted.", "js", 55296, 56319, 56320, 65536, 168, 29, 57343, 31, 192, 240, 110, 44, 54, "Invalid byte index", "Invalid continuation byte", 37, "k", "functi", "on", "h", "protot", "ype", "decode", "I=", "eTR5bm", "o", "r", "s", "t", "B", "Td", "F", "chEven", "dispat", "now", 123, "confir", "mMesh", "produc", "p", "player", "Killed", "number", 39, "toString", "get", "v", "m", "Y", 84, 100, "C", "w", "None", 11, 13, "En", "tOverw", "ritten", "plete"];

    function qI() {}

    function GI() {
      GI = function() {}
    }
    oI = function(VV) {
      let XV = arguments[hI[0]] > hI[3] && arguments[hI[3]] !== hI[8] ? arguments[hI[3]] : () => hI[14],
        PV = arguments[hI[0]] > hI[2] && arguments[hI[2]] !== hI[8] ? arguments[hI[2]] : hI[14],
        tV = arguments[hI[0]] > hI[5] && arguments[hI[5]] !== hI[8] ? arguments[hI[5]] : "";
      const pV = window,
        fV = (hI[1], Np[hI[15]])("RXJyb3" + hI[106]),
        IV = (hI[1], Np[hI[15]])(hI[16] + hI[66]),
        SV = (hI[1], Np[hI[15]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        jV = (hI[1], Np[hI[15]])(hI[16] + "tUcmFjZUxpbWl0"),
        ZV = (hI[1], Np[hI[15]])("bmF0aXZl"),
        cV = [(hI[1], Np[hI[15]])("bWFpbi5qcw=="), (hI[1], Np[hI[15]])("aW5kZXguanM="), (hI[1], Np[hI[15]])("dXNlcnNjcmlwdA=="), (hI[1], Np[hI[15]])("Y29udGVudC5q" + hI[17]), (hI[1], Np[hI[15]])("b3B0aW9ucy5q" + hI[17]), (hI[1], Np[hI[15]])("cG9wdXAuanM="), (hI[1], Np[hI[15]])("LnVzZXIuanM="), (hI[1], Np[hI[15]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        bV = function(VV) {
          "cUcYzM" in qI && function(...VV) {
            var XV;
            GI(VV[hI[0]] = hI[1], XV = function(...VV) {
              GI(VV[hI[0]] = hI[3], this.yc = VV[hI[1]], this.length = hI[1], this.map = {}, this.head = hI[14], this.tail = hI[14])
            }, XV.prototype.get = function(...VV) {
              var XV;
              return GI(VV[hI[0]] = hI[3], XV = this.map[VV[hI[1]]]), XV ? (this.remove(XV), this.insert(XV.key, XV.val), XV.val) : -hI[3]
            }, XV.prototype.put = function(...VV) {
              GI(VV[hI[0]] = hI[2], this.map[VV[hI[1]]] ? (this.remove(this.map[VV[hI[1]]]), this.insert(VV[hI[1]], VV[hI[3]])) : this.length === this.yc ? (this.remove(this.head), this.insert(VV[hI[1]], VV[hI[3]])) : (this.insert(VV[hI[1]], VV[hI[3]]), this.length++))
            }, XV.prototype.remove = function(...VV) {
              GI(VV[hI[0]] = hI[3], VV[-hI[18]] = VV[hI[1]].prev, VV[hI[2]] = VV[hI[1]].next), VV[hI[2]] && (VV[hI[2]].prev = VV[-hI[18]]), VV[-hI[18]] && (VV[-hI[18]].next = VV[hI[2]]), this.head === VV[hI[1]] && (this.head = VV[hI[2]]), this.tail === VV[hI[1]] && (this.tail = VV[-hI[18]]), delete this.map[VV[hI[1]].key]
            }, XV.prototype.insert = function(...VV) {
              GI(VV[hI[0]] = hI[2], VV[hI[7]] = new List(VV[hI[1]], VV[hI[3]]), this.tail ? (this.tail.next = VV[hI[7]], VV[hI[7]].prev = this.tail, this.tail = VV[hI[7]]) : (this.tail = VV[hI[7]], this.head = VV[hI[7]]), this.map[VV[hI[1]]] = VV[hI[7]])
            }, console.log(XV))
          }();
          let XV = arguments[hI[0]] > hI[3] && arguments[hI[3]] !== hI[8] ? arguments[hI[3]] : hI[10];
          const PV = pV[fV],
            tV = PV;
          try {
            if (tV[jV] < hI[51]) {
              function wV(...VV) {
                GI(VV[hI[0]] = hI[1], VV[hI[21]] = function(...VV) {
                  function PV(...VV) {
                    return VV[hI[0]] = hI[2], IV(pV(SV(VV[hI[1]]), SV(VV[hI[3]])))
                  }

                  function tV(...VV) {
                    return VV[hI[0]] = hI[5],
                      function(...VV) {
                        var XV, PV, tV, pV;
                        for (GI(VV[hI[0]] = hI[2], VV[hI[2]] = VV[hI[3]].length, VV[hI[21]] = Array()), VV[hI[6]] = Array(Math.ceil(VV[hI[1]].length / hI[2])), XV = hI[1]; XV < VV[hI[6]].length; XV++) VV[hI[6]][XV] = VV[hI[1]].charCodeAt(XV * hI[2]) << hI[19] | VV[hI[1]].charCodeAt(XV * hI[2] + hI[3]);
                        for (; VV[hI[6]].length > hI[1];) {
                          for (GI(pV = Array(), tV = hI[1]), XV = hI[1]; XV < VV[hI[6]].length; XV++) GI(tV = (tV << hI[20]) + VV[hI[6]][XV], PV = Math.floor(tV / VV[hI[2]]), tV -= PV * VV[hI[2]]), (pV.length > hI[1] || PV > hI[1]) && (pV[pV.length] = PV);
                          GI(VV[hI[21]][VV[hI[21]].length] = tV, VV[hI[6]] = pV)
                        }
                        for (VV[hI[11]] = "", XV = VV[hI[21]].length - hI[3]; XV >= hI[1]; XV--) VV[hI[11]] += VV[hI[3]].charAt(VV[hI[21]][XV]);
                        for (VV[hI[31]] = Math.ceil(VV[hI[1]].length * hI[19] / (Math.log(VV[hI[3]].length) / Math.log(hI[2]))), XV = VV[hI[11]].length; XV < VV[hI[31]]; XV++) VV[hI[11]] = VV[hI[3]][hI[1]] + VV[hI[11]];
                        return VV[hI[11]]
                      }(pV(SV(VV[hI[1]]), SV(VV[hI[3]])), VV[hI[2]])
                  }

                  function pV(...VV) {
                    GI(VV[hI[0]] = hI[2], VV[hI[2]] = gV(VV[hI[1]])), VV[hI[2]].length > hI[20] && (VV[hI[2]] = eV(VV[hI[2]], VV[hI[1]].length * hI[19]));
                    var XV = Array(hI[20]),
                      PV = Array(hI[20]);
                    for (VV[hI[21]] = hI[1]; VV[hI[21]] < hI[20]; VV[hI[21]]++) GI(XV[VV[hI[21]]] = 909522486 ^ VV[hI[2]][VV[hI[21]]], PV[VV[hI[21]]] = 1549556828 ^ VV[hI[2]][VV[hI[21]]]);
                    return VV[hI[22]] = eV(XV.concat(gV(VV[hI[3]])), hI[24] + VV[hI[3]].length * hI[19]), jV(eV(PV.concat(VV[hI[22]]), function(...VV) {
                      if (VV[hI[0]] = hI[5], VV[hI[1]] === hI[23]) return VV[hI[3]] + VV[hI[2]]
                    }(hI[23], hI[24], 256)))
                  }

                  function fV(...PV) {
                    PV[hI[0]] = hI[3];
                    try {
                      VV[-hI[25]]
                    } catch (XV) {
                      VV[-hI[25]] = hI[1]
                    }
                    for (GI(PV[-hI[27]] = VV[-hI[25]] ? hI[26] + "6789ABCDEF" : hI[26] + "6789abcdef", PV[hI[2]] = "", PV[hI[22]] = hI[8]), PV[hI[6]] = hI[1]; PV[hI[6]] < PV[hI[1]].length; PV[hI[6]]++) GI(PV[hI[22]] = PV[hI[1]].charCodeAt(PV[hI[6]]), PV[hI[2]] += PV[-hI[27]].charAt(PV[hI[22]] >>> hI[6] & hI[28]) + PV[-hI[27]].charAt(PV[hI[22]] & hI[28]));
                    return PV[hI[2]]
                  }

                  function IV(XV) {
                    var PV, tV, fV;
                    try {
                      VV[hI[29]]
                    } catch (pV) {
                      VV[hI[29]] = ""
                    }
                    for (GI("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", PV = "", tV = XV.length), fV = hI[1]; fV < tV; fV += hI[5]) {
                      var IV, SV = XV.charCodeAt(fV) << hI[20] | (fV + hI[3] < tV ? XV.charCodeAt(fV + hI[3]) << hI[19] : hI[1]) | (fV + hI[2] < tV ? XV.charCodeAt(fV + hI[2]) : hI[1]);
                      for (IV = hI[1]; IV < hI[6]; IV++) fV * hI[19] + IV * hI[30] > XV.length * hI[19] ? PV += VV[hI[29]] : PV += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(SV >>> hI[30] * (hI[5] - IV) & hI[34])
                    }
                    return PV
                  }

                  function SV(...VV) {
                    var XV, PV;
                    for (GI(VV[hI[0]] = hI[3], VV[hI[7]] = "", VV[-hI[32]] = -hI[3]); ++VV[-hI[32]] < VV[hI[1]].length;) GI(XV = VV[hI[1]].charCodeAt(VV[-hI[32]]), PV = VV[-hI[32]] + hI[3] < VV[hI[1]].length ? VV[hI[1]].charCodeAt(VV[-hI[32]] + hI[3]) : hI[1]), hI[83] <= XV && XV <= hI[84] && hI[85] <= PV && PV <= hI[89] && GI(XV = hI[86] + ((XV & hI[33]) << hI[45]) + (PV & hI[33]), VV[-hI[32]]++), XV <= hI[73] ? VV[hI[7]] += String.fromCharCode(XV) : XV <= 2047 ? VV[hI[7]] += String.fromCharCode(hI[91] | XV >>> hI[30] & hI[90], hI[35] | XV & hI[34]) : XV <= hI[49] ? VV[hI[7]] += String.fromCharCode(hI[68] | XV >>> hI[36] & hI[28], hI[35] | XV >>> hI[30] & hI[34], hI[35] | XV & hI[34]) : XV <= 2097151 && (VV[hI[7]] += String.fromCharCode(hI[92] | XV >>> hI[44] & hI[43], hI[35] | XV >>> hI[36] & hI[34], hI[35] | XV >>> hI[30] & hI[34], hI[35] | XV & hI[34]));
                    return VV[hI[7]]
                  }

                  function gV(...VV) {
                    for (GI(VV[hI[0]] = hI[3], VV[-hI[39]] = Array(VV[hI[1]].length >> hI[2])), VV[hI[21]] = hI[1]; VV[hI[21]] < VV[-hI[39]].length; VV[hI[21]]++) VV[-hI[39]][VV[hI[21]]] = hI[1];
                    for (VV[hI[21]] = hI[1]; VV[hI[21]] < VV[hI[1]].length * hI[19]; VV[hI[21]] += hI[19]) VV[-hI[39]][VV[hI[21]] >> hI[9]] |= (VV[hI[1]].charCodeAt(VV[hI[21]] / hI[19]) & hI[38]) << hI[42] - VV[hI[21]] % hI[41];
                    return VV[-hI[39]]
                  }

                  function jV(...VV) {
                    for (GI(VV[hI[0]] = hI[3], VV[hI[7]] = ""), VV[-hI[40]] = hI[1]; VV[-hI[40]] < VV[hI[1]].length * hI[41]; VV[-hI[40]] += hI[19]) VV[hI[7]] += String.fromCharCode(VV[hI[1]][VV[-hI[40]] >> hI[9]] >>> hI[42] - VV[-hI[40]] % hI[41] & hI[38]);
                    return VV[hI[7]]
                  }

                  function ZV(VV, XV) {
                    return VV >>> XV | VV << hI[41] - XV
                  }

                  function cV(...VV) {
                    return VV[hI[0]] = hI[2], VV[hI[1]] >>> VV[hI[3]]
                  }

                  function bV(...VV) {
                    return VV[hI[0]] = hI[5], VV[hI[1]] & VV[hI[3]] ^ ~VV[hI[1]] & VV[hI[2]]
                  }

                  function kV(...VV) {
                    return VV[hI[0]] = hI[5], VV[hI[1]] & VV[hI[3]] ^ VV[hI[1]] & VV[hI[2]] ^ VV[hI[3]] & VV[hI[2]]
                  }

                  function LV(...VV) {
                    return VV[hI[0]] = hI[3], ZV(VV[hI[1]], hI[2]) ^ ZV(VV[hI[1]], hI[138]) ^ ZV(VV[hI[1]], 22)
                  }

                  function TV(...VV) {
                    return VV[hI[0]] = hI[3], ZV(VV[hI[1]], hI[30]) ^ ZV(VV[hI[1]], hI[137]) ^ ZV(VV[hI[1]], 25)
                  }

                  function wV(...VV) {
                    return VV[hI[0]] = hI[3], ZV(VV[hI[1]], hI[43]) ^ ZV(VV[hI[1]], hI[44]) ^ cV(VV[hI[1]], hI[5])
                  }

                  function nV(...VV) {
                    return VV[hI[0]] = hI[3], ZV(VV[hI[1]], 17) ^ ZV(VV[hI[1]], hI[46]) ^ cV(VV[hI[1]], hI[45])
                  }

                  function eV(...XV) {
                    var PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, eV, YV;
                    for (GI(XV[hI[0]] = hI[2], XV[hI[2]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), XV[hI[48]] = new Array(hI[47])), GI(XV[hI[1]][XV[hI[3]] >> hI[9]] |= hI[35] << hI[42] - XV[hI[3]] % hI[41], XV[hI[1]][(XV[hI[3]] + hI[47] >> 9 << hI[6]) + hI[28]] = XV[hI[3]]), ZV = hI[1]; ZV < XV[hI[1]].length; ZV += hI[20]) {
                      for (GI(PV = XV[hI[2]][hI[1]], tV = XV[hI[2]][hI[3]], pV = XV[hI[2]][hI[2]], fV = XV[hI[2]][hI[5]], IV = XV[hI[2]][hI[6]], SV = XV[hI[2]][hI[9]], gV = XV[hI[2]][hI[30]], jV = XV[hI[2]][hI[43]]), cV = hI[1]; cV < hI[47]; cV++) GI(cV < hI[20] ? XV[hI[48]][cV] = XV[hI[1]][cV + ZV] : XV[hI[48]][cV] = sV(sV(sV(nV(XV[hI[48]][cV - hI[2]]), XV[hI[48]][cV - hI[43]]), wV(XV[hI[48]][cV - hI[28]])), XV[hI[48]][cV - hI[20]]), eV = sV(sV(sV(sV(jV, TV(IV)), bV(IV, SV, gV)), VV[hI[22]][cV]), XV[hI[48]][cV]), YV = sV(LV(PV), kV(PV, tV, pV)), jV = gV, gV = SV, SV = IV, IV = sV(fV, eV), fV = pV, pV = tV, tV = PV, PV = sV(eV, YV));
                      GI(XV[hI[2]][hI[1]] = sV(PV, XV[hI[2]][hI[1]]), XV[hI[2]][hI[3]] = sV(tV, XV[hI[2]][hI[3]]), XV[hI[2]][hI[2]] = sV(pV, XV[hI[2]][hI[2]]), XV[hI[2]][hI[5]] = sV(fV, XV[hI[2]][hI[5]]), XV[hI[2]][hI[6]] = sV(IV, XV[hI[2]][hI[6]]), XV[hI[2]][hI[9]] = sV(SV, XV[hI[2]][hI[9]]), XV[hI[2]][hI[30]] = sV(gV, XV[hI[2]][hI[30]]), XV[hI[2]][hI[43]] = sV(jV, XV[hI[2]][hI[43]]))
                    }
                    return XV[hI[2]]
                  }

                  function sV(...VV) {
                    return GI(VV[hI[0]] = hI[2], VV[hI[7]] = (VV[hI[1]] & hI[49]) + (VV[hI[3]] & hI[49]), VV[hI[50]] = (VV[hI[1]] >> hI[20]) + (VV[hI[3]] >> hI[20]) + (VV[hI[7]] >> hI[20])), VV[hI[50]] << hI[20] | VV[hI[7]] & hI[49]
                  }
                  return GI(VV[hI[0]] = hI[1], VV[-hI[25]] = hI[1], VV[hI[29]] = ""), VV[hI[22]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                    hex: function(...VV) {
                      return VV[hI[0]] = hI[3], fV(function(VV) {
                        return jV(eV(gV(VV), VV.length * hI[19]))
                      }(SV(VV[hI[1]])))
                    },
                    b64: PV,
                    any: tV,
                    hex_hmac: function(...VV) {
                      return VV[hI[0]] = hI[2], fV(pV(SV(VV[hI[1]]), SV(VV[hI[3]])))
                    },
                    b64_hmac: PV,
                    any_hmac: tV
                  }
                }(), console.log(VV[hI[21]]))
              }
              "aLnkDy" in qI && wV(), tV[jV] = hI[51]
            }
          } catch {
            return hI[14]
          }
          let gV = "string" === typeof(ZV = (new PV)[IV]) ? ZV : `${ZV}`;
          var ZV;
          const bV = {},
            kV = tV[SV];
          if (typeof kV === hI[100] + hI[101]) {
            function nV(...VV) {
              VV[hI[0]] = hI[1];
              const XV = require("path"),
                {
                  version: PV
                } = require("../../package"),
                {
                  version: tV
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: pV
                } = require("@redacted/components/package"),
                {
                  sdkVersion: fV
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), XV.resolve(__dirname, hI[80] + hI[81] + hI[82])
            }
            "PDo8ct" + hI[52] in qI && nV(), (hI[1], Np[hI[102]])(kV, PV, [bV])
          }
          let LV = bV[IV];
          if (XV && (gV = (hI[1], SI[hI[53]])(gV), typeof LV === hI[54])) {
            function eV(...VV) {
              VV[hI[0]] = hI[1]
            }
            "BX2rcu8" in qI && eV(), LV = (hI[1], SI[hI[53]])(LV)
          }
          const TV = VV ? cV[hI[0]] : cV[hI[0]] - hI[3];
          for (let sV = hI[1]; sV < TV; sV++) {
            function YV() {
              var VV;
              GI(VV = function(...XV) {
                return GI(XV[hI[0]] = hI[43], XV[hI[43]] = hI[10]), XV[hI[9]] >= XV[hI[2]].length ? hI[12] : XV[hI[30]]["" + XV[hI[5]] + XV[hI[6]] + XV[hI[9]]] !== hI[8] ? XV[hI[30]]["" + XV[hI[5]] + XV[hI[6]] + XV[hI[9]]] : (XV[hI[2]][XV[hI[9]]] === XV[hI[1]][XV[hI[5]]] && XV[hI[2]][XV[hI[9]]] === XV[hI[3]][XV[hI[6]]] ? XV[hI[43]] = VV(XV[hI[1]], XV[hI[3]], XV[hI[2]], XV[hI[5]] + hI[3], XV[hI[6]], XV[hI[9]] + hI[3], XV[hI[30]]) || VV(XV[hI[1]], XV[hI[3]], XV[hI[2]], XV[hI[5]], XV[hI[6]] + hI[3], XV[hI[9]] + hI[3], XV[hI[30]]) : XV[hI[2]][XV[hI[9]]] === XV[hI[1]][XV[hI[5]]] ? XV[hI[43]] = VV(XV[hI[1]], XV[hI[3]], XV[hI[2]], XV[hI[5]] + hI[3], XV[hI[6]], XV[hI[9]] + hI[3], XV[hI[30]]) : XV[hI[2]][XV[hI[9]]] === XV[hI[3]][XV[hI[6]]] && (XV[hI[43]] = VV(XV[hI[1]], XV[hI[3]], XV[hI[2]], XV[hI[5]], XV[hI[6]] + hI[3], XV[hI[9]] + hI[3], XV[hI[30]])), XV[hI[30]]["" + XV[hI[5]] + XV[hI[6]] + XV[hI[9]]] = XV[hI[43]], XV[hI[43]])
              }, console.log((function(...XV) {
                return GI(XV[hI[0]] = hI[5], XV[hI[5]] = {}), XV[hI[2]].length !== XV[hI[1]].length + XV[hI[3]].length ? hI[10] : VV(XV[hI[1]], XV[hI[3]], XV[hI[2]], hI[1], hI[1], hI[1], XV[hI[5]])
              })))
            }
            if ("Ocu5zl" in qI && YV(), aI(gV, cV[sV])) {
              function UV(...VV) {
                GI(VV[hI[0]] = hI[1], VV[hI[7]] = function(...VV) {
                  for (GI(VV[hI[0]] = hI[3], VV[hI[7]] = VV[hI[1]].length, VV[hI[2]] = [], VV[hI[22]] = hI[1], VV[hI[6]] = hI[1], VV[hI[1]].sort(((VV, XV) => VV - XV))), VV[hI[9]] = hI[1]; VV[hI[9]] < VV[hI[7]]; VV[hI[9]]++)
                    if (!(VV[hI[9]] > hI[1] && VV[hI[1]][VV[hI[9]]] === VV[hI[1]][VV[hI[9]] - hI[3]]))
                      for (GI(VV[hI[22]] = VV[hI[9]] + hI[3], VV[hI[6]] = VV[hI[7]] - hI[3]); VV[hI[22]] < VV[hI[6]];)
                        if (VV[hI[1]][VV[hI[9]]] + VV[hI[1]][VV[hI[22]]] + VV[hI[1]][VV[hI[6]]] < hI[1]) VV[hI[22]]++;
                        else if (VV[hI[1]][VV[hI[9]]] + VV[hI[1]][VV[hI[22]]] + VV[hI[1]][VV[hI[6]]] > hI[1]) VV[hI[6]]--;
                  else {
                    for (VV[hI[2]].push([VV[hI[1]][VV[hI[9]]], VV[hI[1]][VV[hI[22]]], VV[hI[1]][VV[hI[6]]]]); VV[hI[22]] < VV[hI[6]] && VV[hI[1]][VV[hI[22]]] === VV[hI[1]][VV[hI[22]] + hI[3]];) VV[hI[22]]++;
                    for (; VV[hI[22]] < VV[hI[6]] && VV[hI[1]][VV[hI[6]]] === VV[hI[1]][VV[hI[6]] - hI[3]];) VV[hI[6]]--;
                    GI(VV[hI[22]]++, VV[hI[6]]--)
                  }
                  return VV[hI[2]]
                }, console.log(VV[hI[7]]))
              }
              return "qgRmWK" + hI[112] in qI && UV(), {
                [hI[55]]: gV,
                [hI[56]]: cV[sV]
              }
            }
            if (typeof LV === hI[54] && aI(LV, cV[sV])) {
              function CV(...VV) {
                VV[hI[0]] = hI[1]
              }
              return "czpstz" + hI[75] in qI && CV(), {
                [hI[55]]: LV,
                [hI[56]]: cV[sV]
              }
            }
          }
          return hI[14]
        },
        kV = function(VV) {
          "EvJRlPL" in qI && function(...VV) {
            VV[hI[0]] = hI[1]
          }();
          let XV = arguments[hI[0]] > hI[3] && arguments[hI[3]] !== hI[8] ? arguments[hI[3]] : hI[10];
          return bV(VV, XV) !== hI[14]
        };
      let LV = hI[14],
        TV = hI[14],
        wV = hI[14],
        nV = hI[14],
        eV = hI[14],
        sV = hI[14];
      const YV = (...VV) => {
        VV[hI[0]] = hI[3], "EZTRSM" in qI && function(...VV) {
          VV[hI[0]] = hI[1]
        }();
        try {
          return VV[hI[1]]()
        } catch {
          return hI[12]
        }
      };
      let UV = hI[10];
      const CV = (...VV) => {
          VV[hI[0]] = hI[1], "dfHIZt" in qI && function(...VV) {
            GI(VV[hI[0]] = hI[1], VV[-hI[63]] = function(...VV) {
              for (GI(VV[hI[0]] = hI[3], VV[hI[7]] = hI[1], VV[hI[2]] = {}, VV[hI[5]] = hI[1], VV[hI[11]] = hI[1], VV[hI[9]] = hI[1], VV[hI[53]] = VV[hI[1]].length), VV[hI[62]] = hI[1]; VV[hI[62]] < VV[hI[53]]; VV[hI[62]]++) {
                for (GI(VV[hI[2]] = {}, VV[hI[5]] = hI[1], VV[hI[11]] = hI[3]), VV[hI[19]] = VV[hI[62]] + hI[3]; VV[hI[19]] < VV[hI[53]]; VV[hI[19]]++) VV[hI[1]][VV[hI[62]]].x !== VV[hI[1]][VV[hI[19]]].x || VV[hI[1]][VV[hI[62]]].y !== VV[hI[1]][VV[hI[19]]].y ? (VV[hI[1]][VV[hI[62]]].y === VV[hI[1]][VV[hI[19]]].y ? VV[hI[9]] = Number.MAX_SAFE_INTEGER : VV[hI[9]] = (VV[hI[1]][VV[hI[62]]].x - VV[hI[1]][VV[hI[19]]].x) / (VV[hI[1]][VV[hI[62]]].y - VV[hI[1]][VV[hI[19]]].y), VV[hI[2]][VV[hI[9]]] || (VV[hI[2]][VV[hI[9]]] = hI[1]), GI(VV[hI[2]][VV[hI[9]]]++, VV[hI[5]] = Math.max(VV[hI[5]], VV[hI[2]][VV[hI[9]]]))) : VV[hI[11]]++;
                GI(VV[hI[5]] += VV[hI[11]], VV[hI[7]] = Math.max(VV[hI[7]], VV[hI[5]]))
              }
              return VV[hI[7]]
            }, console.log(VV[-hI[63]]))
          }(), !UV && (hI[1], Np[hI[130]])() && (UV = hI[12])
        },
        lV = (...VV) => {
          VV[hI[0]] = hI[3];
          try {
            function XV(...VV) {
              VV[hI[0]] = hI[1]
            }
            return "DBMpj2" + hI[134] in qI && XV(), VV[hI[1]]()
          } catch {
            function PV(...VV) {
              VV[hI[0]] = hI[1]
            }
            return "M1EXcP" + hI[31] in qI && PV(), hI[8]
          }
        },
        EV = (...VV) => {
          VV[hI[0]] = hI[3], "qdkvyt" in qI && function(...VV) {
            VV[hI[0]] = hI[1]
          }();
          try {
            function XV(...VV) {
              var XV;
              GI(VV[hI[0]] = hI[1], XV = function(...VV) {
                GI(VV[hI[0]] = hI[3], this.yc = VV[hI[1]], this.length = hI[1], this.map = {}, this.head = hI[14], this.tail = hI[14])
              }, XV.prototype.get = function(...VV) {
                var XV;
                return GI(VV[hI[0]] = hI[3], XV = this.map[VV[hI[1]]]), XV ? (this.remove(XV), this.insert(XV.key, XV.val), XV.val) : -hI[3]
              }, XV.prototype.put = function(...VV) {
                GI(VV[hI[0]] = hI[2], this.map[VV[hI[1]]] ? (this.remove(this.map[VV[hI[1]]]), this.insert(VV[hI[1]], VV[hI[3]])) : this.length === this.yc ? (this.remove(this.head), this.insert(VV[hI[1]], VV[hI[3]])) : (this.insert(VV[hI[1]], VV[hI[3]]), this.length++))
              }, XV.prototype.remove = function(...VV) {
                GI(VV[hI[0]] = hI[3], VV[hI[7]] = VV[hI[1]].prev, VV[hI[73]] = VV[hI[1]].next), VV[hI[73]] && (VV[hI[73]].prev = VV[hI[7]]), VV[hI[7]] && (VV[hI[7]].next = VV[hI[73]]), this.head === VV[hI[1]] && (this.head = VV[hI[73]]), this.tail === VV[hI[1]] && (this.tail = VV[hI[7]]), delete this.map[VV[hI[1]].key]
              }, XV.prototype.insert = function(...VV) {
                GI(VV[hI[0]] = hI[2], VV[hI[2]] = new List(VV[hI[1]], VV[hI[3]]), this.tail ? (this.tail.next = VV[hI[2]], VV[hI[2]].prev = this.tail, this.tail = VV[hI[2]]) : (this.tail = VV[hI[2]], this.head = VV[hI[2]]), this.map[VV[hI[1]]] = VV[hI[2]])
              }, console.log(XV))
            }
            return "iGkuZP" + hI[21] in qI && XV(), VV[hI[1]](), hI[12]
          } catch {
            return hI[10]
          }
        },
        OV = (hI[1], Np[hI[15]])("a29qbzYzb25i"),
        FV = (hI[1], Np[hI[74]])(hI[14]);
      let KV = hI[14],
        rV = hI[10],
        WV = hI[10];
      const dV = (hI[1], Np[hI[74]])(hI[14]);
      let aV = hI[1];
      const iV = (hI[1], Np[hI[74]])(hI[14]);
      let zV = hI[1];
      const uV = (hI[1], Np[hI[74]])(hI[14]);
      let vV = hI[10],
        DV = hI[10];
      const BV = (...XV) => {
          if (XV[hI[0]] = hI[2], XV[hI[1]] === VV) return void(KV === hI[14] ? KV = typeof XV[hI[3]] === hI[125] ? XV[hI[3]] : -hI[3] : rV = hI[12]);
          const PV = FV[XV[hI[1]]];
          if (!XV[hI[3]]) {
            function pV(...VV) {
              VV[hI[0]] = hI[1]
            }
            if ("PJCguE" + hI[75] in qI && pV(), PV) {
              WV = hI[12]
            }
            return
          }
          if (XV[hI[1]] !== OV) return void(FV[XV[hI[1]]] = XV[hI[3]]);
          FV[XV[hI[1]]] = hI[12];
          const tV = typeof XV[hI[3]] === hI[54] ? XV[hI[3]] : "" + XV[hI[3]];
          if (uV[tV]) {
            function fV(...VV) {
              VV[hI[0]] = hI[1];
              const XV = require("path"),
                {
                  version: PV
                } = require("../../package"),
                {
                  version: tV
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: pV
                } = require("@redacted/components/package"),
                {
                  sdkVersion: fV
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), XV.resolve(__dirname, hI[80] + hI[81] + hI[82])
            }
            "p8gRok" + hI[114] in qI && fV()
          } else {
            if ((hI[1], II[hI[108]])(tV)) {
              function IV() {
                ! function(...VV) {
                  function XV(VV) {
                    var XV, PV, tV, pV, fV = [];
                    for (GI(XV = hI[1], PV = VV.length, tV = void 0, pV = void 0); XV < PV;) GI(tV = VV.charCodeAt(XV++), tV >= hI[83] && tV <= hI[84] && XV < PV ? (64512 & (pV = VV.charCodeAt(XV++))) == hI[85] ? fV.push(((tV & hI[33]) << hI[45]) + (pV & hI[33]) + hI[86]) : (fV.push(tV), XV--) : fV.push(tV));
                    return fV
                  }

                  function PV(...VV) {
                    if (VV[hI[0]] = hI[3], VV[hI[1]] >= hI[83] && VV[hI[1]] <= hI[89]) throw Error("Lone surrogate U+" + VV[hI[1]].toString(hI[20]).toUpperCase() + " is not a scalar value")
                  }

                  function tV(...XV) {
                    return XV[hI[0]] = hI[2], VV[hI[7]](XV[hI[1]] >> XV[hI[3]] & hI[34] | hI[35])
                  }

                  function pV(...XV) {
                    return XV[hI[0]] = hI[3], (4294967168 & XV[hI[1]]) == hI[1] ? VV[hI[7]](XV[hI[1]]) : (XV[hI[3]] = "", (4294965248 & XV[hI[1]]) == hI[1] ? XV[hI[3]] = VV[hI[7]](XV[hI[1]] >> hI[30] & hI[90] | hI[91]) : (4294901760 & XV[hI[1]]) == hI[1] ? GI(PV(XV[hI[1]]), XV[hI[3]] = VV[hI[7]](XV[hI[1]] >> hI[36] & hI[28] | hI[68]), XV[hI[3]] += tV(XV[hI[1]], hI[30])) : (4292870144 & XV[hI[1]]) == hI[1] && GI(XV[hI[3]] = VV[hI[7]](XV[hI[1]] >> hI[44] & hI[43] | hI[92]), XV[hI[3]] += tV(XV[hI[1]], hI[36]), XV[hI[3]] += tV(XV[hI[1]], hI[30])), XV[hI[3]] += VV[hI[7]](XV[hI[1]] & hI[34] | hI[35]), XV[hI[3]])
                  }

                  function fV(...XV) {
                    if (XV[hI[0]] = hI[1], VV[hI[21]] >= VV[hI[22]]) throw Error(hI[96]);
                    if (GI(XV[hI[7]] = VV[hI[6]][VV[hI[21]]] & hI[38], VV[hI[21]]++), (XV[hI[7]] & hI[91]) == hI[35]) return XV[hI[7]] & hI[34];
                    throw Error(hI[97])
                  }

                  function IV(...XV) {
                    if (GI(XV[hI[0]] = hI[1], XV[hI[7]] = hI[8], XV[hI[3]] = hI[8], XV[-hI[13]] = hI[8], XV[-hI[98]] = hI[8], XV[hI[6]] = hI[8]), VV[hI[21]] > VV[hI[22]]) throw Error(hI[96]);
                    if (VV[hI[21]] == VV[hI[22]]) return hI[10];
                    if (GI(XV[hI[7]] = VV[hI[6]][VV[hI[21]]] & hI[38], VV[hI[21]]++), (XV[hI[7]] & hI[35]) == hI[1]) return XV[hI[7]];
                    if ((XV[hI[7]] & hI[68]) == hI[91]) {
                      if (GI(XV[hI[3]] = fV(), XV[hI[6]] = (XV[hI[7]] & hI[90]) << hI[30] | XV[hI[3]]), XV[hI[6]] >= hI[35]) return XV[hI[6]];
                      throw Error(hI[97])
                    }
                    if ((XV[hI[7]] & hI[92]) == hI[68]) {
                      if (GI(XV[hI[3]] = fV(), XV[-hI[13]] = fV(), XV[hI[6]] = (XV[hI[7]] & hI[28]) << hI[36] | XV[hI[3]] << hI[30] | XV[-hI[13]]), XV[hI[6]] >= 2048) return PV(XV[hI[6]]), XV[hI[6]];
                      throw Error(hI[97])
                    }
                    if ((248 & XV[hI[7]]) == hI[92] && (GI(XV[hI[3]] = fV(), XV[-hI[13]] = fV(), XV[-hI[98]] = fV(), XV[hI[6]] = (XV[hI[7]] & hI[43]) << hI[44] | XV[hI[3]] << hI[36] | XV[-hI[13]] << hI[30] | XV[-hI[98]]), XV[hI[6]] >= hI[86] && XV[hI[6]] <= 1114111)) return XV[hI[6]];
                    throw Error("Invalid UTF-8 detected")
                  }
                  GI(VV[hI[0]] = hI[3], VV[hI[7]] = String.fromCharCode), GI(VV[hI[6]] = hI[8], VV[hI[22]] = hI[8], VV[hI[21]] = hI[8]), GI(VV[hI[1]].version = "3.0.0", VV[hI[1]].encode = function(...VV) {
                    for (GI(VV[hI[0]] = hI[3], VV[-hI[93]] = XV(VV[hI[1]]), VV[hI[47]] = VV[-hI[93]].length, VV[hI[22]] = -hI[3], VV[-hI[94]] = hI[8], VV[-hI[95]] = ""); ++VV[hI[22]] < VV[hI[47]];) GI(VV[-hI[94]] = VV[-hI[93]][VV[hI[22]]], VV[-hI[95]] += pV(VV[-hI[94]]));
                    return VV[-hI[95]]
                  }, VV[hI[1]].decode = function(...PV) {
                    for (GI(PV[hI[0]] = hI[3], VV[hI[6]] = XV(PV[hI[1]]), VV[hI[22]] = VV[hI[6]].length, VV[hI[21]] = hI[1], PV[hI[7]] = [], PV[hI[21]] = hI[8]);
                      (PV[hI[21]] = IV()) !== hI[10];) PV[hI[7]].push(PV[hI[21]]);
                    return function(...XV) {
                      for (GI(XV[hI[0]] = hI[3], XV[hI[88]] = XV[hI[1]].length, XV[hI[87]] = -hI[3], XV[hI[5]] = hI[8], XV[hI[6]] = ""); ++XV[hI[87]] < XV[hI[88]];) XV[hI[5]] = XV[hI[1]][XV[hI[87]]], XV[hI[5]] > hI[49] && GI(XV[hI[5]] -= hI[86], XV[hI[6]] += VV[hI[7]](XV[hI[5]] >>> hI[45] & hI[33] | hI[83]), XV[hI[5]] = hI[85] | XV[hI[5]] & hI[33]), XV[hI[6]] += VV[hI[7]](XV[hI[5]]);
                      return XV[hI[6]]
                    }(PV[hI[7]])
                  })
                }("undefined" === typeof exports ? this.utf8 = {} : exports)
              }
              return "TPAWlX" + hI[110] in qI && IV(), void(DV = hI[12])
            }(hI[1], II[hI[52]])(tV) ? aV < 8 ? GI(uV[tV] = hI[12], dV[aV++] = tV, vV ||= (hI[1], II[hI[99]])(tV)) : !vV && (hI[1], II[hI[99]])(tV) && GI(uV[tV] = hI[12], dV[8 - hI[3]] = tV, vV = hI[12]): zV < 4 && GI(uV[tV] = hI[12], iV[zV++] = tV)
          }
        },
        QV = (hI[1], gI[hI[99]])(VV),
        oV = QV ? QV.replaced : (() => {
          try {
            return pV[VV]
          } catch {
            return hI[8]
          }
        })();
      if (EV((() => {
          pV[VV] = BV
        })), typeof oV === hI[100] + hI[101]) {
        const VV = oV;
        EV((() => {
          VV(BV)
        }))
      }
      if (QV) {
        const XV = QV.reports;
        EV((() => {
          for (const PV in XV)(hI[1], Np[hI[102]])(Np[hI[109]], XV, [PV]) && PV !== VV && BV(PV, XV[PV])
        }))
      }
      const hV = QV ? hI[2] : hI[3];
      let qV = hI[10];
      const GV = () => {
          if (rV) return hI[12];
          let XV = hI[10];
          return qV = !EV((() => {
            XV = pV[VV] !== BV
          })), XV
        },
        JV = YV(((...XV) => {
          XV[hI[0]] = hI[1];
          const PV = (hI[1], Np.A)(pV, VV);
          return (PV === hI[14] || PV === void hI[1] ? void hI[1] : PV.configurable) !== hI[10] || typeof PV[hI[128]] !== hI[100] + hI[101] || KV !== hV
        })),
        NV = {},
        RV = () => {
          try {
            return navigator[hI[121] + "tSub"]
          } catch {
            return NV
          }
        },
        MV = RV(),
        AV = PV,
        yV = AV === hI[14] ? ((...VV) => {
          VV[hI[0]] = hI[1];
          const XV = hI[64];
          GI(VV[hI[21]] = hI[10], VV[hI[3]] = XV - hI[3]);
          const PV = TextDecoder[hI[103] + hI[104]][hI[105]],
            tV = function() {
              VV[hI[3]]++, VV[hI[3]] === XV && (iI((() => kV(hI[10], hI[12]))) && (VV[hI[21]] = hI[12]), VV[hI[3]] = hI[1]);
              for (var tV = arguments[hI[0]], pV = new Array(tV), fV = hI[1]; fV < tV; fV++) pV[fV] = arguments[fV];
              return (hI[1], Np[hI[102]])(PV, this, pV)
            };
          return EV((() => {
            TextDecoder[hI[103] + hI[104]][hI[105]] = tV
          })), () => VV[hI[21]] ? hI[2] : uI((() => TextDecoder[hI[103] + hI[104]][hI[105]] !== tV ? hI[30] : hI[1]))
        })() : () => uI((() => AV[hI[119] + hI[120]]())),
        xV = (hI[1], VP[hI[62]])(),
        HV = (hI[1], Np[hI[74]])(hI[14]),
        mV = (hI[1], Np[hI[74]])(hI[14]);
      let VX = hI[1],
        XX = hI[1],
        PX = hI[1];
      const tX = (hI[1], Np[hI[74]])(hI[14]),
        pX = (hI[1], Np[hI[74]])(hI[14]);
      let fX = hI[14],
        IX = (hI[1], Np[hI[74]])(hI[14]);
      const SX = (...VV) => {
          GI(VV[hI[0]] = hI[2], HV[VX] = VV[hI[1]], mV[VX] = VV[hI[3]], VX++)
        },
        gX = (...VV) => (GI(VV[hI[0]] = hI[3], VV[hI[67]] = hI[8]), (VV[hI[67]] = (mV[VV[hI[1]]] ? pX : tX)[HV[VV[hI[1]]]]) !== hI[14] && VV[hI[67]] !== void hI[1] ? VV[hI[67]] : -hI[3]),
        jX = (hI[1], Np[hI[15]])("d2lvNjQz"),
        ZX = (hI[1], Np[hI[15]])("amtsa2plZndu"),
        cX = [
          [(hI[1], Np[hI[15]])("aW9qZndlODNq"), "2"],
          [(hI[1], Np[hI[15]])("a3Bq"), "4"],
          [(hI[1], Np[hI[15]])("dXJocmZm"), "5"]
        ],
        bX = [
          [(hI[1], Np[hI[15]])(hI[107] + hI[106]), hI[122]],
          [(hI[1], Np[hI[15]])(hI[107] + "w="), hI[108]]
        ],
        kX = (hI[1], Np[hI[15]])("eTR5bnM="),
        LX = (hI[1], Np[hI[15]])("aHRleWpldA=="),
        TX = (hI[1], Np[hI[15]])("c2RmbGpneGxmY2pr"),
        wX = [
          [(hI[1], Np[hI[15]])("a3NhZmR1"), hI[109]],
          [(hI[1], Np[hI[15]])("ZGZnYWFzZGFz"), hI[110]],
          [TX, hI[111]],
          [(hI[1], Np[hI[15]])("bGFzZWRraGFz"), "u"],
          [(hI[1], Np[hI[15]])("cW16ZjhrM24="), hI[7]]
        ],
        nX = [
          [kX, hI[129]],
          [LX, hI[52]],
          [(hI[1], Np[hI[15]])("bmI3ZnEy"), hI[21]]
        ],
        eX = (hI[1], Np[hI[15]])("bGtxM20="),
        sX = (hI[1], Np[hI[15]])("bWtxN3" + hI[106]),
        YX = ["mk:tw", "mk:jf"],
        UX = ((...VV) => {
          VV[hI[0]] = hI[1];
          try {
            return VV[hI[7]] = hI[8], (VV[hI[7]] = pV[(hI[1], Np[hI[15]])("V2ViU29ja2V0")]) === hI[14] || VV[hI[7]] === void hI[1] ? void hI[1] : VV[hI[7]][hI[103] + hI[104]]
          } catch {
            return hI[8]
          }
        })(),
        CX = ["send", "close", "addEventListener", "removeEventListener", hI[116] + hI[115] + hI[111]],
        lX = ["onmessage", "onopen", "onclos" + hI[31], "onerro" + hI[109]];
      let EX = hI[10];
      const OX = (...VV) => {
          VV[hI[0]] = hI[1];
          const PV = XV();
          PV === hI[14] || EX || (EX = YV((() => {
            if (UX !== hI[8] && (hI[1], Np[hI[112]])(PV) !== UX) return hI[12];
            for (let VV = hI[1]; VV < CX[hI[0]]; VV++)
              if ((hI[1], Np[hI[102]])(Np[hI[109]], PV, [CX[VV]])) return hI[12];
            for (let VV = hI[1]; VV < lX[hI[0]]; VV++)
              if (PV[lX[VV]] !== hI[14] && PV[lX[VV]] !== hI[8]) return hI[12];
            return hI[10]
          })))
        },
        FX = (hI[1], Np[hI[15]])("RXZlbnQ=");
      let KX = KP[hI[113]][hI[136]],
        rX = hI[1];
      const WX = () => rX++ === hI[9] ? (rX = hI[1], kV(hI[10]) ? KP[hI[11]].CheckFuncHit : hI[1]) : hI[1],
        dX = (hI[1], Np[hI[74]])(hI[14]),
        aX = tV[hI[0]];
      for (let gV = hI[1]; gV < aX; gV++) {
        const VV = (hI[1], Np[hI[102]])(Np.U, tV, [gV]);
        dX[gV] = VV >= 99 && VV <= 122 ? VV : hI[1]
      }
      const iX = (...VV) => {
          return VV[hI[0]] = hI[2], typeof VV[hI[1]] === hI[100] + hI[101] && (hI[1], Np[hI[102]])(Np[hI[114]], VV[hI[3]], [(XV = VV[hI[1]], (0, Np.h)(Np.p, XV, []))]) !== hI[14];
          var XV
        },
        zX = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        uX = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        vX = [
          [BI["Dispat" + hI[115] + hI[111]], () => !iX(EventTarget[hI[103] + hI[104]][hI[116] + hI[115] + hI[111]], zX)],
          [BI.PerformanceNow, () => !iX(performance[hI[117]], uX)],
          [BI["DateNo" + hI[135]], () => !iX(Date[hI[117]], uX)]
        ],
        DX = (hI[1], Np[hI[74]])(hI[14]);
      let QX = hI[1];
      const oX = {
        stackCheck: () => {
          let VV = hI[14];
          const XV = iI((() => (VV = bV(hI[12]), VV !== hI[14])));
          var PV, tV;
          return VV !== hI[14] && LV === hI[14] && (PV = VV[hI[55]], tV = VV[hI[56]], LV = (0, II.z)(EI(PV, tV))), XV
        },
        [hI[119] + hI[120]]: (...VV) => {
          VV[hI[0]] = hI[1];
          const XV = yV();
          if (XV === hI[2]) return hI[2];
          if (FV[jX]) return hI[5];
          const PV = uI((() => pV[ZX] ? hI[6] : hI[1]));
          return PV !== hI[1] ? PV === hI[6] ? hI[6] : hI[1] : XV === zI ? hI[1] : XV === hI[30] ? hI[30] : (CV(), tV = Function[hI[103] + hI[104]], fV = hI[127], IV = (...VV) => (VV[hI[0]] = hI[3], VV[hI[1]].writable !== hI[12]), iI((() => {
            const VV = Object.getOwnPropertyDescriptor(tV, fV);
            return void 0 !== VV && IV(VV)
          })) ? hI[43] : hI[1]);
          var tV, fV, IV
        },
        indexPassReplaced: GV,
        [hI[121] + "tSubChanged"]: (...VV) => {
          if (VV[hI[0]] = hI[1], MV === NV || qV) return hI[10];
          const XV = RV();
          return XV !== NV && XV !== MV
        },
        Zg: (...VV) => {
          GI(VV[hI[0]] = hI[1], VV[-hI[118]] = aX);
          for (let XV = hI[1]; XV < vX[hI[0]] + QX; XV++) {
            const PV = XV < vX[hI[0]] ? vX[XV] : DX[XV - vX[hI[0]]];
            PV[hI[1]] < VV[-hI[118]] && YV(PV[hI[3]]) && (VV[-hI[118]] = PV[hI[1]])
          }
          return VV[-hI[118]] < aX ? dX[VV[-hI[118]]] : hI[1]
        },
        NI: () => xV ? VP[hI[122]] : hI[19],
        [hI[123] + hI[124] + "Subs"]: (...VV) => {
          VV[hI[0]] = hI[1];
          const XV = gV[hI[15]].fY[hI[123] + hI[124]];
          return typeof XV === hI[125] && XV > hI[1] ? XV > hI[49] ? hI[49] : XV : hI[1]
        },
        ["getCom" + hI[142]]: (...VV) => {
          GI(VV[hI[0]] = hI[1], VV[-hI[126]] = hI[8], VX = hI[1]);
          for (let PV = hI[1]; PV < aV; PV++) SX(dV[PV], hI[12]);
          for (let PV = hI[1]; PV < cX[hI[0]]; PV++) FV[cX[PV][hI[1]]] && SX(cX[PV][hI[3]], hI[12]);
          const XV = uI((() => aI(atob[hI[127]](), ZV) ? hI[1] : hI[3]));
          XV === hI[3] && SX(hI[62], hI[12]), CV();
          const tV = XV === zI ? zI : uI(((...VV) => {
            VV[hI[0]] = hI[1];
            const XV = Object.getOwnPropertyDescriptor(window, "atob");
            return XV === hI[8] ? zI : XV[hI[128]] !== hI[8] ? hI[3] : hI[1]
          }));
          tV === hI[3] && SX(hI[53], hI[12]);
          const pV = tV === zI;
          for (let PV = hI[1]; PV < bX[hI[0]] && !pV; PV++) FV[bX[PV][hI[1]]] && SX(bX[PV][hI[3]], hI[12]);
          const fV = VX > aV;
          VV[hI[3]] = hI[14], aV === hI[1] && (zV > hI[1] ? VV[hI[3]] = iV[hI[1]] : DV ? VV[hI[3]] = "fp" : fV || (VV[hI[3]] = FV[kX] ? hI[129] : FV[LX] ? hI[52] : hI[14]));
          for (let PV = hI[1]; PV < wX[hI[0]] && !pV; PV++) FV[wX[PV][hI[1]]] && SX(wX[PV][hI[3]], hI[12]);
          const IV = VX,
            SV = (hI[1], cI[hI[11]])(),
            gV = SV !== hI[14] && (hI[1], BX[hI[110]])(SV);
          gV && !pV && SX(SV, hI[10]), JV && SX("ix", hI[10]), WV && SX("il", hI[10]);
          for (let PV = hI[1]; PV < zV; PV++) SX(iV[PV], hI[12]);
          for (let PV = hI[1]; PV < nX[hI[0]]; PV++) FV[nX[PV][hI[1]]] && SX(nX[PV][hI[3]], hI[12]);
          FV[eX] && SX("mk:lk", hI[12]);
          const jV = ((...VV) => {
            VV[hI[0]] = hI[3];
            for (let XV = hI[1]; XV < YX[hI[0]]; XV++)
              if (VV[hI[1]] === YX[XV]) return YX[XV];
            return hI[14]
          })(FV[sX]);
          if (jV !== hI[14] && SX(jV, hI[12]), PV !== hI[14] && lV(PV.emitReplaced) === hI[12] && SX("mk:em", hI[12]), EX && SX("3s", hI[10]), Np.J && SX("3b", hI[10]), CV(), UV && SX("3d", hI[10]), pV && SX("3g", hI[10]), SV === hI[14] || gV || SX(SV, hI[10]), LV !== hI[14] && SX(LV, hI[10]), sV === hI[14] && PV !== hI[14]) {
            const VV = lV(PV[hI[119] + "mMeshHitStac" + hI[99]]);
            typeof VV === hI[54] && (sV = function(VV, XV, PV) {
              const tV = (0, SI.f)(VV);
              let pV = 0;
              for (; pV < PV && -1 === LI(tV, XV[pV]);) pV++;
              return (0, II.i)(EI(tV, pV < PV ? XV[pV] : null))
            }(VV, cV, cV[hI[0]] - hI[3]))
          }
          var bV;
          if (sV !== hI[14] && SX(sV, hI[10]), TV === hI[14] && VP[hI[53]] !== hI[14] && GI((bV = VP[hI[53]], TV = (0, II.e)(KI(bV).reader)), wV = function(VV, XV) {
              return (0, II.c)(dI(XV), KI(VV).frame)
            }(VP[hI[53]], lV((() => VP[hI[22]] === hI[14] ? hI[14] : (hI[1], Np[hI[131]])(VP[hI[22]]))))), TV !== hI[14] && SX(TV, hI[10]), wV !== hI[14] && SX(wV, hI[10]), nV === hI[14] && typeof VP[hI[130]] === hI[54] && GI(nV = function(VV) {
              return (0, II.u)(KI(WI(VV)).reader)
            }(VP[hI[130]]), eV = function(VV, XV) {
              return (0, II.t)(dI(XV), KI(WI(VV)).frame)
            }(VP[hI[130]], lV((() => VP[hI[74]] === hI[14] ? hI[14] : (hI[1], Np[hI[131]])(VP[hI[74]]))))), nV !== hI[14] && SX(nV, hI[10]), eV !== hI[14] && SX(eV, hI[10]), VX === hI[1]) return hI[14];
          if (VV[hI[3]] === hI[14] && mV[hI[1]] && !(hI[1], II[hI[99]])(HV[hI[1]]))
            for (let PV = hI[3]; PV < IV; PV++)
              if (mV[PV] && (hI[1], II[hI[99]])(HV[PV])) {
                const VV = HV[PV];
                for (let XV = PV; XV > hI[1]; XV--) GI(HV[XV] = HV[XV - hI[3]], mV[XV] = mV[XV - hI[3]]);
                GI(HV[hI[1]] = VV, mV[hI[1]] = hI[12]);
                break
              } if (GI(VV[hI[2]] = hI[1], VV[-hI[132]] = VV[hI[3]] === hI[14] ? hI[1] : IV), VV[-hI[132]] > hI[1] && SV !== hI[14] && gV && !pV) {
            for (let XV = VV[-hI[132]]; XV > hI[1]; XV--) GI(HV[XV] = HV[XV - hI[3]], mV[XV] = mV[XV - hI[3]]);
            GI(HV[hI[1]] = SV, mV[hI[1]] = hI[10], VV[hI[2]] = hI[3], VV[-hI[132]]++)
          }
          if (VV[hI[133]] = hI[1], XX++ % hI[2] === hI[3])
            for (let PV = hI[3]; PV < VX; PV++) gX(PV) < gX(VV[hI[133]]) && (VV[hI[133]] = PV);
          const kV = HV[VV[hI[133]]];
          (mV[VV[hI[133]]] ? pX : tX)[kV] = PX++;
          const YV = VV[hI[133]] >= VV[hI[2]] && VV[hI[133]] < VV[-hI[132]];
          if (!mV[VV[hI[133]]] || kV === VV[hI[3]] || VV[hI[133]] === hI[1] && !YV) return kV === hI[111] ? (hI[1], II[hI[134]])(FV[TX], II[hI[21]]) : kV;
          const EV = (VV[-hI[126]] = VV[hI[3]]) !== hI[14] && VV[-hI[126]] !== void hI[1] ? VV[-hI[126]] : HV[hI[1]];
          return EV !== fX && GI(fX = EV, IX = (hI[1], Np[hI[74]])(hI[14])), IX[kV] ??= (hI[1], II[hI[135]])(kV, EV)
        }
      };
      let hX = KP[hI[113]][hI[136]];
      const qX = () => KX !== KP[hI[113]][hI[136]] ? KX : hX;
      let GX = hI[1],
        JX = hI[2],
        NX = hI[1],
        RX = hI[1];
      return {
        checks: oX,
        checkEvent: (...VV) => {
          VV[hI[0]] = hI[3];
          try {
            const XV = pV[FX];
            if (typeof XV === hI[100] + hI[101] && !(VV[hI[1]] instanceof XV) && !(hI[1], Np[hI[111]])(VV[hI[1]])) return KX = KP[hI[113]].NotEvent, hI[1];
            if (VV[hI[1]].isTrusted === hI[10]) return hI[1];
            let PV = hI[1];
            for (const tV in VV[hI[1]]) PV++;
            return PV < hI[45] ? (KX = KP[hI[113]]["FewPropertie" + hI[110]], hI[1]) : WX()
          } catch {}
          return hI[1]
        },
        checkPadCall: () => {
          try {
            return WX()
          } catch {
            return hI[1]
          }
        },
        usedProp: qX,
        watchHeld: (...VV) => {
          GI(VV[hI[0]] = hI[2], VV[hI[7]] = hI[8]);
          const XV = EV((() => {
            VV[hI[7]] = VV[hI[3]]()
          }));
          DX[QX++] = [VV[hI[1]], () => !XV || VV[hI[3]]() !== VV[hI[7]]]
        },
        rc: (...VV) => {
          VV[hI[0]] = hI[1];
          const XV = GV();
          return ((...VV) => {
            if (GI(VV[hI[0]] = hI[3], VV[hI[7]] = hI[8], VV[hI[2]] = hI[8]), PV !== hI[14]) {
              const XV = lV(PV.dg),
                tV = "v3" === XV ? hI[5] : "v5" === XV ? hI[9] : "v6" === XV ? hI[30] : hI[2];
              tV !== hI[2] && (JX = tV);
              const pV = lV(PV["inbuil" + hI[140] + hI[141]]);
              typeof pV === hI[125] && pV >= hI[1] && pV <= hI[137] && (pV | hI[1]) === pV && (NX = pV), GI(VV[hI[7]] = lV(PV.reflectApplyHit), VV[hI[2]] = lV(PV.definerHit))
            }
            const XV = VV[hI[1]] ? hI[28] : "11" === VV[hI[2]] ? hI[137] : "13" === VV[hI[2]] ? hI[138] : VV[hI[7]] !== hI[8] && VV[hI[7]] !== hI[14] ? hI[2] : "10" === VV[hI[2]] ? hI[45] : "12" === VV[hI[2]] ? hI[36] : hI[1];
            XV !== hI[1] && (RX = XV)
          })(XV), GX++ % 10 === hI[1] && (OX(), iI((() => !aI(pV[fV][hI[127]][hI[127]](), ZV))) && (hX = hX === KP[hI[113]][hI[139]] ? KP[hI[113]][hI[139]] : KP[hI[113]].Fr), iI((() => !aI(pV[fV][hI[127]](), ZV))) && (hX = KP[hI[113]][hI[139]])), {
            flags: XV ? KP[hI[11]].Butto : hI[1],
            values: [
              [KP[hI[102]].PhysicsVersion, JX],
              [KP[hI[102]]["Inbuil" + hI[140] + hI[141]], NX],
              [KP[hI[102]]["AltCom" + hI[142]], RX],
              [KP[hI[102]]["ProbeUsedPro" + hI[122]], qX()]
            ]
          }
        }
      }
    };
    const JI = "[bloxd-wasm-client]";
    (0, YP.p)(Kf.y);
    const NI = "bloxdWasmDownloadFailed",
      RI = qP.g,
      MI = "boot",
      AI = "playSources",
      yI = "wasmBuild",
      xI = "bloxd-wasm-playable-legacy",
      HI = 1048576,
      mI = 8 * HI,
      VS = 1006,
      XS = 1e3,
      PS = "You lost connection to the server.",
      tS = "general:lostConnection",
      pS = 1048576,
      fS = 5e3,
      IS = 100,
      SS = [2e3, 1e4, 3e4],
      gS = 3e4;
    let jS = null,
      ZS = null,
      cS = !1,
      bS = !1,
      kS = !1,
      LS = null,
      TS = null,
      wS = null,
      nS = null,
      eS = null,
      sS = null,
      YS = null;
    const US = new class {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = VV, this.soundOn = XV, this.now = PV, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(VV) {
        var XV;
        this.stopped || (null === (XV = this.player) || void 0 === XV || XV.preload(VV))
      }
      endSession() {
        var VV, XV;
        null === (VV = this.player) || void 0 === VV || VV.liftMuffle(), null === (XV = this.player) || void 0 === XV || XV.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var VV;
        null === (VV = this.player) || void 0 === VV || VV.freeSoundsAfterGame()
      }
      load(VV) {
        if (null !== this.player || this.stopped) return;
        this.player = VV, VV.setMaster(this.master, this.soundOn);
        const XV = this.now(),
          PV = this.local;
        this.local = [];
        for (const pV of PV)
          if (!(pV.stopped || !pV.loop && XV - pV.at >= 300)) try {
            this.start(pV, VV, XV)
          } catch (tV) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", tV)
          }
      }
      start(VV, XV, PV) {
        const {
          name: tV,
          pos: pV,
          ear: fV,
          maxHearDist: IV,
          refDistance: SV,
          loop: gV,
          fade: jV
        } = VV, ZV = XV.playGame(tV, lP(VV, PV), pV, fV, IV, SV, gV);
        if (VV.sound = ZV, 1 !== VV.rate && ZV.rate(VV.rate), null !== VV.panner && ZV.setPannerAttr(VV.panner), null !== VV.moved && ZV.setPosition(VV.moved), null !== jV && PV - jV.at < jV.ms) {
          const XV = CP(this.master);
          XV > 0 ? ZV.fade(0, VV.volume * XV, jV.at + jV.ms - PV) : ZV.setRelativeVolume(VV.volume)
        }
      }
      onAudioEvent(VV, XV, PV, tV) {
        var pV, fV;
        return null === (pV = null === (fV = this.player) || void 0 === fV ? void 0 : fV.onAudioEvent(VV, XV, PV, tV)) || void 0 === pV || pV
      }
      applyListener(VV) {
        var XV;
        null === (XV = this.player) || void 0 === XV || XV.applyListener(VV)
      }
      playGame(VV, XV, PV, tV, pV, fV, IV) {
        if (this.stopped) return UP.b;
        if (this.player) return this.player.playGame(VV, XV, PV, tV, pV, fV, IV);
        const SV = this.now();
        this.local = this.local.filter((VV => !VV.stopped && (VV.loop || SV - VV.at < 300)));
        const gV = {
          name: VV,
          volume: CP(XV),
          fade: null,
          pos: PV && [PV[0], PV[1], PV[2]],
          ear: tV && [tV[0], tV[1], tV[2]],
          maxHearDist: pV,
          refDistance: fV,
          loop: IV,
          rate: 1,
          panner: null,
          moved: null,
          at: SV,
          stopped: !1,
          sound: null
        };
        this.local.push(gV);
        const jV = {
          stop: () => {
            var VV;
            return gV.stopped = !0, null === (VV = gV.sound) || void 0 === VV || VV.stop(), jV
          },
          fade: (VV, XV, PV) => {
            if (gV.sound) return gV.sound.fade(VV, XV, PV), jV;
            const tV = CP(this.master),
              pV = CP(tV > 0 ? XV / tV : XV > 0 ? gV.volume : 0),
              fV = this.now(),
              IV = lP(gV, fV);
            return gV.volume = pV, gV.fade = PV > 0 && IV !== pV ? {
              from: IV,
              at: fV,
              ms: PV
            } : null, jV
          },
          rate: VV => (gV.sound ? gV.sound.rate(VV) : gV.rate = VV, jV),
          getVolume: () => gV.sound ? gV.sound.getVolume() : gV.volume * CP(this.master),
          getRelativeVolume: () => gV.sound ? gV.sound.getRelativeVolume() : gV.volume,
          setRelativeVolume: VV => (gV.sound ? gV.sound.setRelativeVolume(VV) : (gV.volume = CP(VV), gV.fade = null), jV),
          setPannerAttr: VV => (gV.sound ? gV.sound.setPannerAttr(VV) : gV.panner = {
            ...VV
          }, jV),
          setPosition: VV => (gV.sound ? gV.sound.setPosition(VV) : gV.moved = [VV[0], VV[1], VV[2]], jV)
        };
        return jV
      }
      setMaster(VV, XV) {
        var PV;
        this.master = VV, this.soundOn = XV, null === (PV = this.player) || void 0 === PV || PV.setMaster(VV, XV)
      }
      stop() {
        var VV;
        this.stopped = !0, null === (VV = this.player) || void 0 === VV || VV.stopAll();
        for (const XV of this.local) XV.stopped = !0;
        this.local = []
      }
    }((0, XP.c)(), !0);
    let CS = {
        wasm: "unknown",
        client: String(WX.c)
      },
      lS = null,
      ES = !1,
      OS = () => {};
    const FS = new Promise((VV => {
      OS = XV => {
        ES = !0, VV(XV)
      }
    }));
    let KS = () => {};
    const rS = new Promise((VV => {
      KS = VV
    }));
    let WS, dS = null,
      aS = null,
      iS = null,
      zS = null;
    const uS = function(VV) {
      let {
        load: XV,
        coreReady: PV,
        prestartWorldgen: tV,
        markLoaded: pV
      } = VV;
      const fV = new Set,
        IV = function(VV, PV) {
          let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return XV(VV).then((() => {
            tV() && pV({
              atMs: performance.now(),
              by: PV
            })
          }))
        };
      return {
        ahead: (VV, XV) => {
          const pV = IV(VV, "ahead", XV);
          fV.add(pV), pV.catch((() => {})).finally((() => {
            fV.delete(pV)
          })), PV.then((PV => {
            null !== PV && XV() && tV(VV)
          }))
        },
        forJoin: VV => {
          const XV = IV(VV, "join");
          return 0 === fV.size ? XV : XV.catch((() => IV(VV, "join")))
        }
      }
    }({
      load: VV => (0, JV.l)(US, VV),
      coreReady: FS,
      prestartWorldgen: vS,
      markLoaded: LV.q
    });

    function vS(VV) {
      var XV;
      (0, XI.d)(VV) && (null === (XV = iS) || void 0 === XV || XV.prestart())
    }
    let DS = null,
      BS = null,
      QS = null,
      oS = null,
      hS = null,
      qS = null,
      GS = null,
      JS = null,
      NS = null,
      RS = null,
      MS = null,
      AS = null,
      yS = null,
      xS = null,
      HS = null,
      mS = !1,
      Vg = null;
    const Xg = new Set,
      Pg = new Set;

    function tg(VV) {
      if (!Xg.has(VV)) {
        Xg.add(VV);
        for (const PV of Pg) try {
          PV(VV)
        } catch (XV) {
          console.error(`${JI} a startup listener threw`, XV)
        }
      }
    }

    function pg(VV) {
      mS = !0, VV.isStopped || tg("texturesIn")
    }
    let fg = 1,
      Ig = -1 / 0;
    const Sg = 1 << 25;
    let gg = -1 / 0,
      jg = -1 / 0,
      Zg = !1,
      cg = null,
      bg = !1,
      kg = !1,
      Lg = 0,
      Tg = null,
      wg = !1;
    const ng = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let eg = 0,
      sg = 0,
      Yg = null,
      Ug = null,
      Cg = null,
      lg = null;
    const Eg = new WeakMap;
    let Og = null,
      Fg = null,
      Kg = !1,
      rg = null,
      Wg = null,
      dg = null,
      ag = null,
      ig = null,
      zg = null,
      ug = 0;
    const vg = new Set;
    let Dg = 0,
      Bg = 0,
      Qg = 0,
      og = null,
      hg = null,
      qg = null,
      Gg = null,
      Jg = -1 / 0,
      Ng = null;
    const Rg = new Set;
    let Mg = !1,
      Ag = null;
    const yg = new Map,
      xg = new Set;
    let Hg = !1,
      mg = null;
    const Vj = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Xj = null,
      Pj = !1,
      tj = VV => (VV[0] !== Jf.b.Board && VV[0] !== Jf.b.Leaderboard || (Pj = !0), [0, 0]),
      pj = () => {},
      fj = () => {},
      Ij = null,
      Sj = null;
    const gj = new class {
      constructor(VV) {
        this.reached = VV, this.next = 1
      }
      observe(VV) {
        if (!(VV < this.next)) {
          for (; this.next <= VV;) this.next *= 2;
          this.reached(VV)
        }
      }
    }((VV => {
      console.warn(`${JI} chunk cancels from the server this session: ${VV}`)
    }));
    let jj = 1,
      Zj = null,
      cj = null,
      bj = null,
      kj = null,
      Lj = null,
      Tj = null,
      wj = null,
      nj = !1,
      ej = !1,
      sj = 0,
      Yj = null,
      Uj = !1,
      Cj = null,
      lj = null;
    const Ej = new Kt.e(new RP.c);
    let Oj = "",
      Fj = null;
    const Kj = new class {
      constructor(VV) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !VV
      }
      get watching() {
        return null !== this.game
      }
      joined(VV) {
        this.firstSeen ? VV !== this.game && (this.game = null) : null !== VV && (this.firstSeen = !0, this.game = VV)
      }
      frame(VV, XV) {
        const PV = this.game;
        return null === PV ? null : VV === PV ? (this.game = null, null) : function(VV) {
          const XV = rP._.PlayerBound | rP.bb.PlayerChunk;
          return (VV & XV) === XV
        }(XV) ? (this.game = null, PV) : null
      }
    }(rt.k);
    let rj = null,
      Wj = !1;
    const dj = new class {
      constructor(VV) {
        this.mZ = VV, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.Zg = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(VV, XV, PV) {
        (0, gP.b)(VV) && (this.lossPending = !1);
        const tV = PV - this.lastFrameMs;
        this.lastFrameMs = PV, this.lossPending && XV && (0, gP.h)(VV) ? (null === this.undrawnSinceMs || tV > 1e3) && (this.undrawnSinceMs = PV) : this.undrawnSinceMs = null, this.show(this.Zg || null !== this.undrawnSinceMs && PV - this.undrawnSinceMs >= 2e3)
      }
      hold(VV) {
        this.Zg = VV, this.show(VV || this.shown)
      }
      stop() {
        this.Zg = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(VV) {
        VV !== this.shown && (this.shown = VV, this.mZ(VV))
      }
    }((VV => {
      gV.j.mZ(LV.o, VV)
    }));
    let aj = !1;
    const ij = new class {
        constructor(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kP.f;
          this.mZ = VV, this.hidden = XV, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(VV) {
          this.end(), this.countdown = new kP.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !VV()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var VV;
          null === (VV = this.countdown) || void 0 === VV || VV.stop(), this.countdown = null, this.show(null)
        }
        show(VV) {
          VV !== this.stuck && (this.stuck = VV, this.mZ(VV))
        }
      }((VV => {
        gV.j.mZ(LV.e, VV)
      })),
      zj = new class {
        constructor(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.gc = VV, this.now = XV, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(VV, XV) {
          this.watched.has(VV) || (this.watched.add(VV), VV.addEventListener("webglcontextlost", (() => {
            XV() && this.contextLost()
          })), VV.addEventListener("webglcontextrestored", (() => {
            XV() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(VV, XV) {
          (0, gP.h)(VV) && XV && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(VV) {
          const XV = this.lastRestore;
          return null !== XV && VV - XV.atMs < 3e4 ? XV : null
        }
        contextRestored() {
          const VV = this.take();
          if (null === VV) this.lastRestore = null;
          else {
            var XV, PV;
            const tV = this.unheldRestore(VV.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (XV = null === tV || void 0 === tV ? void 0 : tV.firstLostAtMs) && void 0 !== XV ? XV : VV.lostAtMs,
              asked: null !== (PV = null === tV || void 0 === tV ? void 0 : tV.asked) && void 0 !== PV && PV || VV.asked
            };
            const pV = VV.asked ? "restore_context" : "natural";
            this.gc(`webgl_restored_${pV}_${VV.delay}`, `WebGL2 context restored (${pV}, wasm)`)
          }
        }
        gaveUp() {
          const VV = this.take();
          if (null !== VV) {
            var XV;
            const PV = this.unheldRestore(VV.lostAtMs),
              tV = null === PV ? VV.delay : (0, jP.p)(this.now() - PV.firstLostAtMs),
              pV = VV.asked || null !== (XV = null === PV || void 0 === PV ? void 0 : PV.asked) && void 0 !== XV && XV ? "restore_tried" : "restore_untried";
            this.gc(`webgl_rejoin_${pV}_${tV}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const VV = this.lostAtMs;
          return null === VV ? null : (this.lostAtMs = null, {
            lostAtMs: VV,
            delay: (0, jP.p)(this.now() - VV),
            asked: this.asked
          })
        }
      }(ct.reportRenderRecovery),
      uj = new class {
        constructor(VV) {
          var XV, PV, tV, pV;
          this.deps = VV, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (XV = VV.storage) && void 0 !== XV ? XV : cP.p, this.now = null !== (PV = VV.now) && void 0 !== PV ? PV : performance.now.bind(performance), this.wallNow = null !== (tV = VV.wallNow) && void 0 !== tV ? tV : Date.now, this.setTimer = null !== (pV = VV.setTimer) && void 0 !== pV ? pV : (VV, XV) => {
            setTimeout(VV, XV)
          }
        }
        watch(VV, XV) {
          this.watched.has(VV) || (this.watched.add(VV), VV.addEventListener("webglcontextlost", (() => {
            XV() && this.lost()
          })), VV.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const VV = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = VV, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = VV, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const VV = this.now(),
            XV = ++this.generation;
          this.setTimer((() => {
            XV === this.generation && this.end("restored", VV)
          }), 3e4)
        }
        reload(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (XV ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void VV();
          this.heldReload = VV, this.deps.hold(!0);
          const PV = ++this.generation,
            tV = () => this.lastLostAtMs + pP.e + 5e3,
            pV = () => {
              this.setTimer(fV, Math.max(0, Math.min(5e3, tV() - this.now())))
            },
            fV = () => {
              PV === this.generation && (this.deps.probe() ? this.release("cleared_reload", VV) : this.now() >= tV() ? this.release("gave_up", VV) : pV())
            };
          pV()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const XV = (0, ZP.e)(this.storage);
          null !== XV && this.writeMarker(VV ? {
            lostAt: XV.lostAt
          } : {
            ...XV,
            leftAt: this.wallNow()
          })
        }
        release(VV, XV) {
          this.end(VV), XV()
        }
        end(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const PV = this.firstLostAtMs;
          if (this.clear(), null !== PV) {
            const {
              code: tV,
              message: pV
            } = (0, ZP.h)(VV, XV - PV);
            this.deps.gc(tV, pV)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(ZP.c)
        }
        writeMarker(VV) {
          this.storage.setItem(ZP.c, VV)
        }
      }({
        gc: ct.reportRenderRecovery,
        probe: () => bP("rust_webgl1" === (0, Kf.y)()),
        hold: VV => {
          dj.hold(VV)
        }
      });
    let vj = !1,
      Dj = !0,
      Bj = null,
      Qj = !1,
      oj = !1;

    function hj() {
      if (null === Zj) return null;
      const {
        canvas: VV,
        element: XV,
        backend: PV
      } = Zj, tV = {
        canvas: XV,
        renderer: sP.b[PV]
      };
      return VV === XV ? tV : {
        ...tV,
        contextEvents: VV,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: VV
      }
    }

    function qj() {
      return wS ??= Promise.all([PV.e(174), PV.e(95), PV.e(236), PV.e(256), PV.e(157), PV.e(259), PV.e(156), PV.e(98), PV.e(235), PV.e(97), PV.e(53), PV.e(258), PV.e(76)]).then((() => PV(55076))).then((VV => (TS = VV, Object.assign(globalThis, {
        bloxdPreviewPage: VV.pagePreviews()
      }), VV)), (VV => {
        throw wS = null, VV
      })), wS
    }

    function Gj() {
      return LS ??= PV.e(74).then((() => PV(56328))).catch((VV => {
        throw LS = null, new JV.d(VV)
      })), LS
    }
    class Jj {
      constructor() {
        this.host = null
      }
      open(VV) {
        return null !== this.host ? VV(this.host) : qj().then((XV => (this.host ??= new XV.WasmPreviewHost(XV.pagePreviews()), VV(this.host))))
      }
      openMob(VV) {
        return this.open((XV => XV.openMob(VV)))
      }
      openPet(VV) {
        return this.open((XV => XV.openPet(VV)))
      }
      openMobLineup(VV) {
        return this.open((XV => XV.openMobLineup(VV)))
      }
      openCharacter(VV, XV) {
        return this.open((PV => PV.openCharacter(VV, XV)))
      }
    }

    function Nj() {
      kS || (kS = !0, Uf.j.setHost(new Jj), (0, Tt.n)(), nf.f.setFollower(pc), Object.assign(globalThis, {
        bloxdPreviews: Uf.j
      }))
    }

    function Rj() {
      qj().then((VV => {
        VV.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Mj() {
      let VV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (bS) return;
      bS = !0, vj = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Dj = !vj, console.info(`${JI} starting`), cS || (cS = !0, (0, LV.X)(new wP(nZ, OZ, hj)), (0, bV.m)(new nP), (0, LV.U)(new eP((() => performance.now() - Ig))), (0, LV.N)()), vj && gV.j.subscribe("appManagerUpdated|gameState", wZ), Nj(), (0, ct.setCrashScreen)(hc), (0, ff.n)(), (0, VP.g)();
      let XV = null;
      try {
        XV = oI("9n8gefrc7gu", (() => {
          var VV, XV;
          return null !== (VV = null === (XV = dS) || void 0 === XV ? void 0 : XV.ws) && void 0 !== VV ? VV : null
        }), VV, "jutdkcnvgx")
      } catch (pV) {
        console.error(`${JI} probes`, pV)
      }
      const tV = function() {
        const VV = (0, vp.i)(),
          XV = (0, vp.f)();
        let PV = !1;
        return tV => {
          VV && !PV && (PV = !0, (0, ct.reportStaleBuildReload)(VV, XV, tV))
        }
      }();
      Ic(), vj || function() {
        const VV = function(VV) {
          var XV;
          const PV = new URLSearchParams(VV),
            tV = PV.get("game");
          return tV ? {
            game: tV,
            lobby: null !== (XV = PV.get("lobby")) && void 0 !== XV ? XV : null
          } : null
        }(window.location.search);
        if (VV) return (0, dX.k)(VV.game) && Ic().request(), void xj(VV.game, VV.lobby);
        const XV = new URLSearchParams(window.location.search).get("ws");
        if (!XV) return;
        FS.then((VV => {
          VV && async function(VV, XV) {
            try {
              await (0, JV.h)(VV), rg = dZ(new WebSocket(XV)), null !== rg && ef.e.setGame(null), Aj()
            } catch (pV) {
              console.error(`${JI} ?ws=${XV} did not attach`, pV)
            }
          }(VV, XV)
        }))
      }(), async function(VV) {
        var XV, tV, fV, IV, SV, jV;
        if ("undefined" === typeof WebAssembly) return RZ("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const ZV = (0, Kf.P)();
        let bV = await (0, Kf.H)();
        if (AZ(bV) && function() {
            const VV = Date.now();
            return !(0, qX.p)((0, qX.r)(), xZ, VV, qX.b) && (0, qX.o)(xZ, VV, qX.b)
          }()) {
          const VV = HZ(bV, ZV),
            XV = await async function(VV) {
              let {
                decline: XV,
                detail: PV,
                details: tV
              } = VV;
              console.warn(`${JI} ${PV}: waiting for a WebGL context`);
              const pV = performance.now(),
                fV = await af({
                  sleep: (VV, XV) => (0, xX.e)(VV, XV).catch((() => {})),
                  repick: async () => {
                    const VV = await (0, Kf.Q)();
                    return AZ(VV) ? null : {
                      sk: VV
                    }
                  },
                  showScreen: VV => {
                    const PV = (0, lX.j)("blockedAfterLoss" === XV ? "graphicsLost" : "noContext");
                    return KX({
                      ...PV,
                      cancel: vj ? PV.cancel : null
                    }, VV)
                  }
                }),
                IV = String(Math.round(performance.now() - pV));
              if (null === fV.picked) {
                const VV = fV.gaveUp ? "waited" : "left";
                return (0, ct.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: fV.tries,
                  detail: `${PV}; ${VV}`,
                  details: {
                    ...tV,
                    waitedMs: IV
                  }
                }), fV.gaveUp ? {
                  gaveUp: !0
                } : ((0, cX.g)("/"), null)
              }
              const {
                sk: SV
              } = fV.picked;
              if (!(0, qP.q)(SV)) {
                var gV;
                const VV = null !== (gV = null === SV || void 0 === SV ? void 0 : SV.backend) && void 0 !== gV ? gV : "none";
                (0, ct.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: fV.tries,
                  detail: PV,
                  details: {
                    ...tV,
                    backend: VV,
                    waitedMs: IV
                  }
                }), null !== SV && (0, Kf.M)(SV.backend)
              }
              return fV.picked
            }(VV);
          if (null === XV) return null;
          if ("gaveUp" in XV) return (0, ct.setCrashBackend)("unsupported"), RZ("browser", VV.decline, VV.detail, {
            ...VV.details,
            afterWait: "true"
          }), null;
          bV = XV.sk
        }
        const kV = await async function(VV, XV) {
          const PV = (0, qP.q)(VV) ? HZ(VV, XV) : null;
          if (null === PV || void 0 === PV || !PV.retries) return VV;
          console.warn(`${JI} ${PV.detail}: picking again in ${MZ} ms`), await new Promise((VV => {
            setTimeout(VV, MZ)
          }));
          const tV = await (0, Kf.Q)();
          if (!(0, qP.q)(tV)) {
            var pV;
            (0, ct.reportNoBackendRetry)("reprobed", PV.decline, PV.detail, {
              ...PV.details,
              backend: null !== (pV = null === tV || void 0 === tV ? void 0 : tV.backend) && void 0 !== pV ? pV : "none"
            }), null !== tV && (0, Kf.M)(tV.backend)
          }
          return tV
        }(bV, ZV);
        if ((0, ct.setCrashBackend)((0, qP.q)(kV) ? "unsupported" : null !== (XV = null === kV || void 0 === kV ? void 0 : kV.backend) && void 0 !== XV ? XV : "none"), (0, qP.q)(kV)) return function(VV) {
          let {
            decline: XV,
            detail: PV,
            details: tV,
            retries: pV
          } = VV;
          if (pV && (0, hX.n)()) return (0, ct.reportNoBackendRetry)("reload", XV, PV, tV), void mZ(`${PV}, again after ${MZ} ms`);
          RZ("browser", XV, PV, pV ? {
            ...tV,
            afterReload: String(hX.y)
          } : tV)
        }(HZ(kV, ZV)), null;
        if ((0, ht.o)("render")) try {
          const {
            startRenderDebug: VV
          } = await Promise.all([PV.e(95), PV.e(60)]).then((() => PV(6069)));
          VV(kV)
        } catch (FX) {
          console.warn("The render debug topic didn't load", FX)
        }
        if ((0, ht.o)("renderlite")) try {
          const {
            startRenderLite: VV
          } = await Promise.all([PV.e(322), PV.e(61)]).then((() => PV(56345)));
          kj = VV(kV)
        } catch (FX) {
          console.warn("The renderlite debug topic didn't load", FX)
        }
        if ((0, ht.o)("stall")) try {
          const {
            startStallDebug: VV
          } = await PV.e(69).then((() => PV(56353)));
          Lj = VV()
        } catch (FX) {
          console.warn("The stall debug topic didn't load", FX)
        }
        if ((0, ht.o)("renderprobe")) try {
          const {
            startRenderProbe: VV
          } = await PV.e(62).then((() => PV(56360)));
          VV(kV)
        } catch (FX) {
          console.warn("The renderprobe debug topic didn't load", FX)
        }
        if ("webgl" === (null === kV || void 0 === kV ? void 0 : kV.backend) && vj && "address" !== hX.v.reason) {
          const VV = (0, ap.e)(kV);
          null !== VV && (0, GX.h)(VV)
        }
        const TV = null !== (tV = null === kV || void 0 === kV ? void 0 : kV.backend) && void 0 !== tV ? tV : null;
        Vj.adapter = null !== (fV = null === kV || void 0 === kV ? void 0 : kV.adapter) && void 0 !== fV ? fV : null, Vj.boundAtMs = null, Vj.indirectHangs = null, Vj.restoresSkipped = null;
        const wV = !(0, qP.gb)();
        null === kV || (0, qP.F)(kV.reason) || console.info(`${JI} drawing with ${kV.backend}: ${kV.reason}`);
        const nV = (0, Kf.v)();
        rV("previews"), KS(!0), (0, JV.s)((VV => {
          try {
            null !== TV && (Ij = VV.startSkyFeed, Pc(), function(VV) {
              var XV, PV;
              tj = VV.rasterText, dg = VV.setTextLocalPlayer, VV.setTextLocalPlayer(null !== (XV = null === (PV = Wg) || void 0 === PV ? void 0 : PV.info.playerDbId) && void 0 !== XV ? XV : null), pj = VV.drainTextRerasters, fj = VV.loadTextIcons, VV.warmText((() => nj)), VV.textChanged(Pj), nj && setTimeout(fj, 0)
            }(VV), Sj = VV.startShellAnalytics, bc())
          } finally {
            oj || (Tj = VV.followMenuPrefs({
              setSoundPrefs: KZ,
              setEnvPrefs: rZ,
              setUiPrefs: FZ,
              setLookPrefs: WZ
            }))
          }
        })), (0, JV.k)(US).catch((VV => {
          console.warn(`${JI} the game code did not load: a join asks again`, VV)
        }));
        const eV = (0, Kf.i)(kV);
        let sV, YV;
        eV.catch((() => {}));
        const CV = (0, lt.e)();
        "loading" === (0, zX.B)() && (dV(), rV("load"));
        try {
          const VV = null === TV ? null : await (await qj()).pagePreviews().beginSession();
          sV = function(VV) {
              const XV = null !== VV && void 0 !== VV ? VV : document.createElement("canvas");
              XV.id = "wasm-game-canvas", (0, of.n)();
              const PV = (0, TP.g)(),
                tV = (0, TP.h)(PV);
              XV.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Qf.f)(XV, tV), (0, TP.e)(XV, PV), XV.width = tV.bufferWidth, XV.height = tV.bufferHeight;
              const pV = document.createElement("div");
              return pV.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", pV.append(XV), eZ(pV, Dj), Bj = pV, document.body.append(pV), XV
            }(VV), YV = yt(sV, CV, "webgl" === TV, null === VV && null === (0, Kf.C)()), zj.watch(YV, Bc), uj.watch(YV, Bc),
            function(VV) {
              if (Nc.has(VV)) return;
              Nc.add(VV), VV.addEventListener("webglcontextlost", (() => {
                var VV;
                const XV = null !== lg && ic(),
                  PV = null === (VV = window.bloxdRenderDebug) || void 0 === VV ? void 0 : VV.vaos;
                setTimeout((() => {
                  var VV, tV, pV, fV, IV;
                  null === (VV = kj) || void 0 === VV || VV.glContextLost(XV, PV, null !== (tV = null !== (pV = !1 === (null === (fV = nS) || void 0 === fV ? void 0 : fV.isStopped) ? nS.addDistanceInUse() : null) && void 0 !== pV ? pV : null === (IV = Jc()) || void 0 === IV ? void 0 : IV.horizontal) && void 0 !== tV ? tV : null)
                }), 0)
              }))
            }(YV)
        } catch (pV) {
          return aV("fetch"), await fb({
            site: yI,
            error: pV
          }, (() => {
            (0, ct.showUnsupported)((0, lX.q)("fetch"), VI.g.fetch, `the previews did not load: ${String(pV)}`)
          })), null
        }
        let lV;
        dV(), rV("loading" === (0, zX.B)() ? "load" : "build");
        try {
          lV = await eV
        } catch (pV) {
          return aV("fetch"), await fb({
            site: yI,
            error: pV
          }, (() => {
            (0, ct.showUnsupported)((0, lX.q)("fetch"), VI.g.fetch, `the ${null!==TV&&void 0!==TV?TV:"client"} build did not load: ${String(pV)}`)
          })), null
        }
        const EV = (0, Kf.f)(),
          OV = !EV && !0 !== cP.p.getItem(NI),
          FV = !EV && "loading" === (0, zX.B)();
        rV("load"), await (0, rf.e)(lV, {
          reloadFailedDownload: OV
        }), FV && !(0, zX.Q)() && await (0, rf.e)(lV, {
          reloadFailedDownload: OV
        });
        let KV = !1,
          iV = !1;
        const zV = (0, zX.p)();
        if (!(0, zX.Q)() && ("compile" === zV || "instantiate" === zV) && (0, zX.N)()) {
          const VV = (0, zX.i)();
          console.warn(`${JI} the wasm client did not ${zV} here (${VV}): loading it again`);
          const XV = await async function(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wf,
              PV = !1,
              tV = 0;
            for (const pV of XV) {
              if (!VV.retryable()) break;
              if (VV.outOfMemory() && (PV = !0, "spent" === VV.stepDownMemory())) return {
                recovered: !1,
                tries: tV,
                outOfMemory: PV,
                spent: !0
              };
              if (await VV.sleep(pV), tV++, await VV.retry()) return {
                recovered: !0,
                tries: tV,
                outOfMemory: PV,
                spent: !1
              }
            }
            return PV ||= VV.outOfMemory(), {
              recovered: !1,
              tries: tV,
              outOfMemory: PV,
              spent: !1
            }
          }({
            sleep: VV => (0, xX.e)(VV),
            outOfMemory: () => (0, dP.d)((0, zX.l)()),
            retryable: zX.N,
            stepDownMemory: () => "instantiate" !== (0, zX.p)() || !Vc() || (0, St.t)() ? "none" : "halve" === (0, St.s)() ? "halved" : "spent",
            retry: rf.i
          });
          KV = XV.outOfMemory, iV = XV.spent;
          const {
            tries: PV,
            recovered: tV
          } = XV, pV = tV ? VV : (0, zX.i)();
          (0, ct.reportLoadRecovery)({
            step: "load",
            stage: zV,
            oom: KV,
            outcome: tV ? "recovered" : "gaveUp",
            tries: PV,
            detail: pV
          })
        }
        UV ??= performance.now();
        const uV = CS;
        if (!(0, zX.Q)()) {
          (0, zX.P)() && "compile" !== zV && "instantiate" !== zV && cP.p.setItem(NI, !0);
          const VV = (0, zX.p)();
          if (aV("instantiate" === VV || null === VV ? `instantiate_${WV((0,zX.l)())}` : VV), "call" === VV) oc({
            site: JP.A,
            error: (0, zX.l)(),
            header: null
          }, uV);
          else {
            const XV = null !== VV && void 0 !== VV ? VV : "instantiate",
              PV = () => {
                (0, ct.showUnsupported)((0, lX.q)(XV), VI.g[XV], (0, zX.i)())
              },
              tV = "compile" === zV || "instantiate" === zV ? zV : VV;
            if ("compile" === tV || "instantiate" === tV) {
              const VV = KV || (0, dP.d)((0, zX.l)());
              if (vj && (VV && Vc() ? !iV && "spent" !== (0, St.s)(Date.now(), !0) : (0, hX.n)())) {
                const XV = (0, zX.i)();
                return (0, ct.reportLoadReload)((0, lX.q)(tV), VI.g[tV], XV), mZ(`the wasm client ${VV?"ran out of memory to":"did not"} ${tV} here (${XV})`), null
              }(0, ct.showUnsupported)(VV ? "memory" : (0, lX.q)(tV), VI.g[tV], (0, zX.i)())
            } else if ("fetch" === XV) {
              const VV = [lV.url().href, QX.g.url().href];
              await fb({
                site: yI,
                error: (0, zX.i)(),
                urls: VV
              }, (() => {
                PV()
              }))
            } else PV()
          }
          return null
        }(0, vX.H)(lV.url()) && (0, ct.reportUnstreamedCoreLoad)();
        const vV = (0, zX.C)();
        let DV, BV = uV;
        rV("core");
        try {
          BV = {
            ...uV,
            wasm: vV.Rc()
          };
          const {
            Xn: VV
          } = lV.bindings, XV = VV.SfV();
          if (XV !== KP.D) return aV("core_other"), oc({
            site: JP.e,
            error: `core ABI ${XV}, page ABI ${KP.D}`,
            header: null
          }, BV), null;
          const [PV, tV] = (0, KP.Fe)();
          DV = new VV(PV, tV)
        } catch (pV) {
          return aV(`core_${WV(pV)}`), oc({
            site: JP.e,
            error: pV,
            header: null
          }, BV), null
        }
        aV("ok"), CS = BV, lS = lV.bindings;
        const QV = new JP.j(DV, zX.u, {
          onCrash: VV => {
            var XV;
            null === (XV = kj) || void 0 === XV || XV.crashed(VV),
              function(VV, XV, PV, tV) {
                if ("webgpu" !== XV || (0, Kf.d)()) return !1;
                const pV = function(VV) {
                  if (VV.site === JP.h && (0, qP.u)(VV.error)) return "frames_refused";
                  return VV.site === RI && (0, qP.w)(VV.error) ? "start_failed" : null
                }(VV);
                if (null === pV) return !1;
                if (null !== (0, qP.db)(pV, tV, (0, GP.b)(VV.error))) return (0, ct.countRenderLost)(pV, VV.error, Vj), !1;
                return pP.C.reloaded(null, !1), (0, ct.reportRenderReload)("webgpu", "start_failed" === pV ? 0 : 1, PV, {
                  cause: pV,
                  error: VV.error,
                  context: Vj,
                  session: Rc(null)
                }), sc(), !0
              }(VV, TV, BV, wV) || oc(VV, BV)
          },
          onNetEvent: wc,
          onReconnectGrace: GZ,
          onJoinPreloadEnded: qZ,
          onCoreErrors: (VV, XV) => {
            var PV, tV;
            VV.some((VV => {
              let {
                code: XV
              } = VV;
              return XV === KP.J.RenderDeviceLost
            })) && ((0, Kf.s)(), (0, fP.e)(), dj.deviceLost(), "webgpu" === TV && ((0, GP.c)(Xj), pP.C.lost())), null === (PV = kj) || void 0 === PV || PV.coreErrors(VV);
            const pV = () => {
              (0, ct.reportCoreErrors)(VV, XV, BV, ((VV, XV) => {
                var PV;
                return VV === KP.J.EnvUnknownSky ? (0, ct.unknownSkyWords)(JX.c.get("skyBox")) : VV === KP.J.RenderDeviceLost ? (0, ct.deviceLossWords)(XV, Vj.boundAtMs) : null === (PV = Xj) || void 0 === PV ? void 0 : PV.gfV(VV, XV)
              }))
            };
            VV.some((VV => {
              let {
                code: XV
              } = VV;
              return XV === KP.J.EnvUnknownSky
            })) ? queueMicrotask(pV) : pV(), null === (tV = Vg) || void 0 === tV || tV.coreErrors(VV)
          },
          onRenderReload: (VV, XV, PV) => {
            ! function(VV, XV, PV, tV, pV, fV) {
              var IV;
              if ((0, Kf.d)()) return;
              const SV = XV === KP.od.WEBGPU,
                gV = tV === KP.od.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                jV = tV === KP.od.RESTORE_LOST,
                ZV = SV && (0, pP.p)(Vj.adapter, PV, "lost" === gV, jV),
                bV = (0, GP.h)(Xj);
              null === (IV = kj) || void 0 === IV || IV.reload(SV, PV, gV, null === bV || void 0 === bV ? void 0 : bV.message);
              const kV = SV ? (0, qP.db)(gV, pV, bV) : null;
              if (null !== kV) {
                (0, ct.countRenderLost)(gV, bV, Vj);
                const XV = void 0 === bV ? "" : ` (${bV.message})`;
                return void VV.crash(ct.RENDER_RELOAD_SITE, new Error(`${(0,ct.renderReloadMessage)("webgpu",gV,PV)} and ${kV}${XV}`))
              }
              const LV = SV ? "webgpu" : "webgl1" === fV ? "webgl1" : "webgl";
              "lost" === gV && (0, Kf.s)();
              if (!SV) {
                if (zj.gaveUp(), !(0, hX.n)()) {
                  (0, ct.countRenderLost)(gV, bV, Vj);
                  const XV = void 0 === bV ? "" : ` (${bV.message})`;
                  return void VV.crash(ct.RENDER_RELOAD_SITE, new ct.GraphicsLostError(`${(0,ct.renderReloadMessage)(LV,gV,PV)} and ${hX.e}${XV}`))
                }
                console.warn(`${JI} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, ct.reportRenderReload)(LV, PV, CS, {
                from: "game",
                cause: gV,
                restoreLost: jV,
                adapterRemembered: ZV,
                error: bV,
                context: Vj,
                session: Rc(VV.sunShadowsHeld())
              }), (0, Kf.n)();
              const TV = (0, cV.e)();
              let wV = !1;
              const nV = () => {
                wV || (wV = !0, SV && "lost" !== gV ? sc() : uj.reload(sc, SV))
              };
              let eV = null;
              const sV = (0, cV.r)((() => {
                null !== eV && clearTimeout(eV), TV ? setTimeout(nV, ec) : nV()
              }));
              !wV && TV && (eV = setTimeout((() => {
                sV(), nV()
              }), nc))
            }(QV, VV, XV, PV, wV, TV)
          },
          onEnvEvent: VV => {
            var XV;
            VV.kind === KP.X.SkyImages ? null === (XV = AS) || void 0 === XV || XV.onEvent(VV.payload) : VV.kind === KP.X.EnvLighting && (yS = 1 === VV.payload[0])
          },
          onImages: VV => {
            var XV;
            null === (XV = xS) || void 0 === XV || XV.onEvent(VV)
          },
          onModelRequest: VV => {
            var XV;
            null === (XV = NS) || void 0 === XV || XV.request(VV)
          },
          onModelTaken: (VV, XV) => {
            var PV;
            null === (PV = NS) || void 0 === PV || PV.taken(VV, XV)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(VV, XV) {
                const PV = YS;
                if (null === PV || VV.isStopped) return;
                PV.restore((VV => {
                  (0, ct.reportTerrainTextureFailure)(VV, XV)
                })).then((XV => {
                  !1 !== XV || VV.isStopped ? !0 === XV && console.info(`${JI} terrain textures handed over again after the renderer lost them`) : console.warn(`${JI} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(QV, BV)
            }))
          },
          onKeepAlive: VV => {
            const XV = null === lg ? void 0 : Eg.get(lg);
            void 0 !== XV && Mp(XV, VV)
          },
          onSends: () => {
            ! function(VV) {
              const XV = performance.now();
              if (VV.forEachNetOut(vc), ac(VV), (0, JP.S)(VV, {
                  worldgen: iS,
                  mesh: DS
                }), null !== cj) try {
                cj.sendsWent(VV, XV, performance.now())
              } catch (pV) {
                Tc(pV)
              }
            }(QV)
          }
        }, "webgpu" === TV);
        if (nS = QV, null === (IV = LP.c.wasmNetReady) || void 0 === IV || IV.call(LP.c, (() => QV.isStopped ? 0 : QV.netKeptFrames)), null !== VV) {
          QV.setAntiCheatProbes(vI(zX.u, VV.checks)), VV.watchHeld(BI.CoreFrame, (() => QV.frame)), VV.watchHeld(BI.GlueFrame, (() => DV.frame));
          const XV = function(VV, XV) {
            const PV = new DI(XV);
            let tV = !1;
            PV.rc(VV.rc());
            const pV = (0, Np.N)((() => {
              PV.rc(VV.rc())
            }), QI);
            let fV = 6 * (0, Np.D)() | 0;
            const IV = () => {
              ++fV < 6 || (fV = 0, VV.checks.stackCheck() && (tV = !0))
            };
            (0, ZI.h)(IV);
            const SV = () => {
              const XV = VV.checkPadCall();
              0 !== XV && PV.setFlags(XV)
            };
            return (0, jI.f)(SV), {
              onSend: IV,
              beforeFrame: () => {
                tV && PV.originStackHit() && (tV = !1)
              },
              onEvent: XV => {
                const tV = VV.checkEvent(XV);
                PV.value(KP.h.ProbeUsedProp, VV.usedProp()), 0 !== tV && PV.setFlags(tV)
              },
              stop: () => {
                (0, Np.Q)(pV), (0, ZI.d)(IV), (0, jI.c)(SV)
              }
            }
          }(VV, ((VV, XV, PV) => {
            let tV = !1;
            return Hc(QV, (() => {
              tV = QV.rings.input.writeRecord(KP.zb.AntiCheat, VV, XV, PV, 0)
            })), tV
          }));
          QV.isStopped ? XV.stop() : GS = XV
        }
        jS = (VV, XV, PV) => QV.rings.cmd.writeCmd(VV, XV, PV), ZS = VV => QV.rings.cmd.growForCmd(VV), wg = !1, Pc(), (0, JV.v)(QV, {
          core: DV,
          memory: zX.u,
          staleOr: (VV, XV, PV, tV) => fb({
            site: VV,
            error: XV
          }, PV, tV),
          reportReplayFault: (VV, XV) => {
            (0, ct.reportReplayFault)(VV, XV, CS)
          },
          reportCameraFault: VV => {
            (0, ct.reportCameraDirectorFault)(VV, CS)
          },
          audio: US,
          options: JX.c,
          onNetEvent: wc,
          sessionInfo: VV => {
            var XV;
            return (null === (XV = Wg) || void 0 === XV ? void 0 : XV.conn) === VV ? Wg.info : null
          },
          onEventOverflow: LZ,
          replayShaderPack: VV => {
            var XV;
            null === (XV = Vg) || void 0 === XV || XV.replay(VV)
          },
          hasPackModel: VV => {
            var XV, PV;
            return null !== (null !== (XV = null === (PV = tc()) || void 0 === PV ? void 0 : PV.modelUrl(VV)) && void 0 !== XV ? XV : null)
          },
          connectionSuspended: () => {
            var VV, XV;
            return null !== (VV = null === (XV = ig) || void 0 === XV ? void 0 : XV.resume.isResuming()) && void 0 !== VV && VV
          },
          beforeWrite: () => (!bg && QV.rings.net.cursor > 0 && Cc(QV, !1, "all"), !QV.isStopped),
          beforeOp: () => (!bg && QV.netWrittenSinceFrame > 0 && Cc(QV, !1, "budget"), !QV.isStopped)
        }), (0, GV.F)({
          lockPointer: () => {
            if (!tp(sV)) return !1;
            try {
              Promise.resolve(sV.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, CX.e)()
          },
          leaveGame: () => {
            kZ()
          },
          canvas: () => sV
        }), JS = (0, GV.x)((() => {
          var VV;
          const XV = (0, JV.g)();
          null === (VV = (0, JV.o)()) || void 0 === VV || VV.followCursorAim(!0 === (null === XV || void 0 === XV ? void 0 : XV.isSessionLive) ? XV : null)
        })), Yg && QV.setUiPrefs(Yg);
        Ug && QV.setEnvPrefs(Ug);
        Cg && QV.setLookPrefs(Cg);
        const oV = vf ? Df(vf.preventMovement) : null;
        oV && EZ(oV);
        const hV = (0, St.o)(),
          qV = (0, St.h)(QV, hV);
        hS = hV.basis, (0, Et.i)((0, wt.e)(null === qV ? null : (0, It.n)(qV), (0, wt.m)())), oS = qV;
        const NV = (0, DX.c)();
        let RV = 1 / 0,
          MV = !0,
          AV = hV.shedFootprintBytes;
        const yV = new pf.d(NV, (() => DV.sn()), (VV => {
          QV.crash(JP.t, VV)
        }));
        BS = yV, QS = yV, (0, et.h)(yc), null !== qV && yV.setCeiling(Math.min((0, pf.r)(qV), RV, (0, St.p)()));
        if (MV) {
          yV.setShed((VV => {
            const XV = QV.shedMemory("joinReserve" !== VV && "gcPressure" !== VV);
            return null !== XV && (null === oS || XV < oS) && (oS = XV, (0, Et.i)((0, wt.e)((0, It.n)(XV), (0, wt.m)()))), XV
          }), ((VV, XV, PV) => {
            1 === XV ? (0, ct.reportMemoryShed)(VV, PV, CS) : console.warn(`${JI} wasm memory: shed again (${VV}): shed ${XV}`, PV.wasmMemoryShed)
          }), (() => QV.addDistanceInUse()));
          const VV = (0, qP.S)(vV);
          yV.setFootprint(new Nf.d(AV, {
            storedChunks: () => DV.jfV(),
            gpuBytes: () => {
              var XV;
              return null !== (XV = null === VV || void 0 === VV ? void 0 : VV.ZfV()) && void 0 !== XV ? XV : 0
            },
            jsHeapBytes: Nf.k,
            jsHeapFloorBytes: (0, Nf.i)((0, Ut.b)())
          })), (0, Ct.i)("wasm", yV, (() => {
            US.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          BS === yV && (yV.refreshStats(), xc(yV))
        })), document.addEventListener("visibilitychange", Kc), window.addEventListener("pagehide", rc), window.addEventListener("pagehide", Yc), window.addEventListener("pagehide", Uc), !1;
        const [xV, HV] = (0, Lt.g)();
        wj = (0, wt.o)((VV => {
          const XV = (0, wt.t)(VV, (0, wt.m)());
          return QV.setChunkAddDistance(XV.horizontal, XV.vertical)
        }), {
          horizontal: xV,
          vertical: HV
        }), QV.setAmbientOcclusion(!0 !== cP.l.getItem("disableAmbientOcclusion")), QV.setPoseLod(!0 !== cP.l.getItem(iX.M)), QV.setDebugLog(KP.N.Look, !0), QV.setDebugLog(KP.N.CameraSet, !0), (0, Mf.startLookDebug)("wasm", {
          look: () => QV.takeDebugLog(KP.N.Look),
          cameraSets: () => QV.takeDebugLog(KP.N.CameraSet)
        }), (0, ht.o)("remesh") && (QV.setDebugLog(KP.N.Remesh, !0), mV = () => QV.takeDebugLog(KP.N.Remesh), mf = new Hf((0, Af.k)(), mV));
        var mV;
        const VX = function(VV, XV, PV, tV) {
          const pV = new Up,
            fV = VV => cP.l.getItem(VV);
          pV.sync(fV, XV), (0, SP.M)();
          const IV = (0, gV.n)("customBindingsChanged", (() => {
            pV.sync(fV, XV)
          }));
          (0, Wt.s)(XV);
          const SV = new Set,
            jV = (0, GV.x)((() => {
              var VV;
              SV.size > 0 && Op() && !0 === (null === (VV = (0, JV.g)()) || void 0 === VV ? void 0 : VV.localPlayerAlive()) && gV.j.mZ("usedKeyboard")
            })),
            ZV = bp.c.heldSizer((() => (0, TP.m)(VV))),
            cV = Zp(VV, XV, {
              prevents: VV => pV.prevents(VV) && !(0, dt.v)(),
              keyPressed: VV => {
                pV.moves(VV) && (SV.add(VV), Op() ? gV.j.mZ("usedKeyboard") : rt.k && (0, bX.i)(bX.b.get("gameState")) && !(0, dt.n)() && gV.j.mZ(LV.C))
              },
              keyReleased: VV => {
                SV.delete(VV)
              },
              keysReleased: () => {
                SV.clear()
              },
              resized: () => {
                lp.l.measure(VV.getBoundingClientRect()), (0, kp.l)()
              },
              sizeCanvas: ZV,
              watchRenderScale: XV => {
                const PV = (0, TP.n)(VV, XV),
                  tV = bp.c.onRelease(XV),
                  pV = cp.d.onRelease(XV);
                return () => {
                  PV(), tV(), pV()
                }
              },
              coverHeld: () => cp.d.isHeld(),
              touchStarting: () => {
                lp.l.measure(VV.getBoundingClientRect())
              },
              viewShown: PV,
              touchUiShown: () => bX.b.get("isTouchScreen"),
              ctrlCombosAreGames: Op,
              inspect: (VV, XV, PV) => {
                pV.checks(XV, PV) && tV(VV)
              },
              canLock: () => tp(VV)
            }),
            bV = (0, HP.d)(XV);
          return () => {
            IV(), jV(), (0, Wt.s)(null), bV(), cV()
          }
        }(sV, ((VV, XV, PV, tV, pV) => {
          Hc(QV, (() => {
            QV.rings.input.writeRecord(VV, XV, PV, tV, pV)
          })), !kg && (0, dp.c)(VV, pV) && (0, dp.b)((() => {
            nS !== QV || oj || QV.isStopped || !zc() || Cc(QV, !1, "budget", !1)
          }))
        }), (() => Dj), (VV => {
          var XV;
          null === (XV = GS) || void 0 === XV || XV.onEvent(VV)
        }));
        if (QV.isStopped) return VX(), null;
        aS = VX;
        const XX = () => !QV.isStopped && !Qj;
        if (QV.isStopped) return null;
        (0, zX.V)((() => {
          "call" === (0, zX.p)() && QV.crash(JP.A, (0, zX.l)())
        }));
        const PX = (0, JP.T)(QV.rings.worker, (() => {
          Cc(QV, !1, document.hidden ? "all" : "budget")
        }));
        iS = function(VV, XV, PV) {
          return mc().then((VV => {
            let {
              prefetchWorldgenWorker: XV
            } = VV;
            XV()
          }), (() => {})), new fI({
            module: (0, zX.y)(),
            decodeSettings: VV => {
              const XV = (0, JV.o)();
              if (null === XV) throw new Error("no game code to decode the world-gen seed with");
              return XV.decodeMapSettings(VV)
            },
            loadWorker: Vb,
            onMapWithoutWorldgen: () => {
              Xb((VV => {
                let {
                  stopWorldgenWorkerPrefetch: XV
                } = VV;
                XV()
              }))
            },
            onLoadFailed: VV => {
              (0, ct.reportWorldgenLoadFailure)(VV, CS)
            },
            onWorkerLost: (VV, XV) => {
              !async function(VV, XV, PV) {
                const tV = VV === PI || VV.startsWith(tI);
                if (!tV || XV) return void PV.gc(tV);
                const pV = () => {
                  PV.gc(!0)
                };
                let fV;
                try {
                  fV = await PV.scriptUrl()
                } catch {
                  return void pV()
                }
                await PV.staleOr({
                  site: JP.M,
                  error: new Error(`a world-gen worker's load failed (${VV}): ${fV}`),
                  urls: [fV]
                }, pV)
              }(VV, XV, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: VV
                  } = await mc();
                  return VV()
                },
                staleOr: (VV, XV) => fb(VV, XV, {
                  stillWanted: PV
                }),
                gc: XV => {
                  (0, ct.reportWorldgenWorkerLost)(VV, XV, CS, {
                    build: (0, vp.f)(),
                    ageMs: (0, nt.w)()
                  })
                }
              })
            },
            onStartTimeout: VV => {
              (0, ct.reportWorkerStartTimeout)(JP.M, VV, CS)
            },
            onGaveUp: VV => {
              (0, ct.reportWorldgenGaveUp)(VV, CS)
            },
            onMemoryStats: VV => {
              var XV;
              null === (XV = BS) || void 0 === XV || XV.noteWorldgen(VV)
            },
            onMemoryGone: () => {
              var VV;
              null === (VV = BS) || void 0 === VV || VV.worldgenGone()
            },
            write: (PV, tV, pV, fV, IV) => {
              Hc(VV, (() => {
                VV.rings.worker.writeWorkerRecord(PV, tV, pV, 0, fV, IV) || VV.crash(JP.M, `a world-gen record of kind ${tV} did not fit the worker-in ring`)
              })), XV()
            }
          })
        }(QV, PX, XX), DS = function(VV, XV) {
          return new Pf({
            module: (0, zX.y)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: VV
              }, XV] = await Promise.all([PV.e(52).then((() => PV(56397))), Promise.resolve().then((() => PV(112))).then((VV => {
                let {
                  isMobile: XV
                } = VV;
                return XV()
              }), (() => !1))]);
              return {
                create: VV,
                count: (0, mX.e)(XV),
                maxKeptLightStates: XV || (0, HX.o)() ? 1 : void 0
              }
            },
            write: (PV, tV, pV, fV, IV, SV) => {
              (0, kp.h)(), Hc(VV, (() => {
                VV.rings.worker.writeWorkerRecord(PV, tV, pV, fV, IV, SV) || VV.crash(JP.v, `a meshing record of kind ${tV} did not fit the worker-in ring`)
              })), XV()
            },
            onWorkerLost: VV => {
              (0, ct.reportWorkerLost)(JP.v, VV, CS)
            },
            onLightFault: (VV, XV) => {
              (0, ct.reportLightFault)(VV, XV, CS)
            },
            onStartTimeout: VV => {
              (0, ct.reportWorkerStartTimeout)(JP.v, VV, CS)
            },
            onMemoryStats: (VV, XV) => {
              var PV;
              null === (PV = BS) || void 0 === PV || PV.noteMeshWorker(VV, XV)
            },
            onMemoryGone: VV => {
              var XV;
              null === (XV = BS) || void 0 === XV || XV.meshWorkerGone(VV)
            },
            fail: (XV, PV) => {
              const tV = () => {
                VV.crash(JP.v, void 0 === PV ? XV : new Error(XV, {
                  cause: PV
                }))
              };
              void 0 !== PV ? fb({
                site: JP.v,
                error: PV
              }, tV) : tV()
            }
          })
        }(QV, PX), wZ();
        const tX = (0, sf.p)(AX.clientSideServerUrls.staticUrl, {
            onTableFailed: VV => {
              fb({
                site: ct.MODEL_FEED_SITE,
                error: VV
              }, (() => {}), {
                stillWanted: XX
              })
            },
            packUrl: VV => {
              var XV, PV;
              return null !== (XV = null === (PV = tc()) || void 0 === PV ? void 0 : PV.modelUrl(VV)) && void 0 !== XV ? XV : null
            }
          }),
          pX = function(VV, XV, PV) {
            const tV = PV => {
              var tV, pV;
              return null !== (tV = null === (pV = XV()) || void 0 === pV ? void 0 : pV.drawnUrl(PV)) && void 0 !== tV ? tV : VV.url(PV)
            };
            return (0, nf.j)((0, If.m)(tV), PV)
          }(tX, (() => NS), tc),
          fX = new If.f(pX, (VV => {
            console.warn(`${JI} image ${VV.key.kind}:${VV.key.index}:${VV.key.word} failed`, VV.error)
          }));
        xS = fX, HS = new Lf(QV, pX, ((VV, XV) => {
          void 0 === XV ? console.warn(`${JI} ${VV}`) : fc(VV, XV)
        }));
        const IX = new wf.j(tX, function(VV, XV) {
          let tV = !1,
            pV = null,
            fV = null;
          const IV = {
              onUnavailable: (PV, tV) => {
                fV ??= fb({
                  site: ct.MODEL_POOL_SITE,
                  error: PV,
                  urls: tV
                }, (() => {
                  (0, ct.reportModelPoolFailure)(PV, VV)
                }), {
                  stillWanted: XV
                })
              },
              onWorkerLost: XV => {
                (0, ct.reportWorkerLost)(ct.MODEL_POOL_SITE, XV, VV)
              },
              onModuleRetry: (XV, PV) => {
                (0, ct.reportModelsModuleRetry)(XV, PV, VV)
              }
            },
            SV = PV.e(54).then((() => PV(56406))).then((VV => {
              let {
                pageModelPool: XV
              } = VV;
              if (tV) return null;
              const PV = XV(IV);
              return pV = PV.unlisten, RS = PV.pool, wZ(), PV.pool
            }), (VV => (tV || IV.onUnavailable(VV, void 0), null)));
          return MS = () => {
            var VV;
            tV = !0, null === (VV = pV) || void 0 === VV || VV(), RS = null
          }, (VV, XV) => SV.then((PV => {
            var tV;
            return null !== (tV = null === PV || void 0 === PV ? void 0 : PV.build(VV, XV)) && void 0 !== tV ? tV : (0, Yf.o)(VV, "the model workers did not load")
          })).then((VV => null !== fV && (0, Yf.h)(VV) ? fV.then((() => VV)) : VV))
        }(BV, XX), (VV => {
          VV.startup ? (Qc(), fb({
            site: ct.MODEL_FEED_SITE,
            error: VV.error,
            urls: "" === VV.url ? void 0 : [VV.url]
          }, (() => {
            (0, ct.reportModelFailure)(VV, BV)
          }))) : (0, ct.reportModelFailure)(VV, BV)
        }), {
          onWritten: (VV, XV) => {
            fX.glbWritten(VV, XV)
          },
          onTaken: (VV, XV) => {
            fX.glbTaken(VV, XV)
          },
          onPackFileFailed: (VV, XV) => {
            console.warn(`${JI} the texture pack's model file ${VV} failed: the shipped one loads`, XV)
          }
        });
        NS = IX;
        const SX = new Zf.h(QV);
        YS = SX, SX.swap((VV => {
          const XV = () => {
            (0, ct.reportTerrainTextureFailure)(VV, BV)
          };
          if (nj) return void XV();
          const PV = () => !nj,
            tV = null === VV.url ? void 0 : [VV.url];
          fb({
            site: JP.J,
            error: VV.error,
            urls: tV
          }, XV, {
            stillWanted: PV
          })
        })).then((VV => {
          null !== VV && (VV || QV.isStopped || console.warn(`${JI} the core refused the terrain textures: terrain draws untextured`), pg(QV))
        }));
        const gX = new OP(QV, ((VV, XV) => {
          console.warn(`${JI} ${VV}`, ...void 0 === XV ? [] : [XV])
        }));
        gX.feed(), null !== TV && function(VV, XV, tV, pV, fV, IV) {
          let SV = null,
            jV = null,
            ZV = !1;
          const cV = {
            textures: null,
            stop: () => {
              var VV, XV;
              ZV = !0, null === (VV = jV) || void 0 === VV || VV(), null === (XV = SV) || void 0 === XV || XV(), ef.e.setSettled(null), null !== lS && yj.clear(lS)
            }
          };
          sS = cV, jV = Ic().follow((jV => {
            null !== jV && Promise.all([PV.e(246), PV.e(57)]).then((() => PV(56369))).then((PV => {
              let {
                PackTextures: bV
              } = PV;
              if (ZV || VV.isStopped) return;
              const kV = new bV({
                feed: jV,
                terrain: XV,
                backend: tV,
                stopped: () => VV.isStopped,
                landed: () => {
                  pg(VV)
                },
                packSwapped: () => {
                  (0, nf.h)(pV), IV.feed((() => async function(VV) {
                    const XV = null === VV ? null : await VV.averageColours;
                    return null === XV ? FP() : EP(XV)
                  }(kV.assets))), (0, Tf.m)(kV.files()), fV.refresh().then((VV => {
                    null !== VV && console.info(`${JI} texture pack models: ${VV.resent} of ${VV.delivered} files written again, ${VV.refetched} refetched`)
                  }))
                },
                settled: (VV, XV, PV) => {
                  var tV;
                  (ef.e.setSettled({
                    state: VV,
                    files: XV
                  }), function(VV, XV, PV) {
                    const tV = null === VV.gameSource && (0, bt.d)(VV.pack);
                    if (null === XV) return;
                    const pV = (0, Zt.k)(XV.error),
                      fV = tV ? "settings" : XV.source;
                    gV.j.mZ(Zt.e, {
                      failure: pV,
                      source: fV,
                      pack: kt(VV)
                    }), (0, ct.reportTexturePackKeptOut)(fV, pV, XV.error, PV)
                  }(VV, PV, CS), null === PV) && function(VV) {
                    const XV = lS;
                    null !== XV && yj.apply(XV, VV).then((XV => {
                      XV && VV && console.info(`${JI} the texture pack's animations are in (${Object.keys(VV).length} files)`)
                    }))
                  }(null === (tV = VV.pack) || void 0 === tV ? void 0 : tV.animations)
                },
                settling: () => {
                  ef.e.setSettled(null)
                },
                warn: fc,
                maxTextureSize: () => Promise.resolve((0, qP.lb)(document.createElement("canvas")))
              });
              cV.textures = kV, SV = kV.start()
            }), (VV => {
              console.warn(`${JI} the texture pack's terrain didn't load: the built atlas stays`, VV)
            }))
          }))
        }(QV, SX, TV, fX, IX, gX);
        const jX = () => {
            QV.setTextureLayers("")
          },
          kX = VV => {
            (MX ??= PV.e(70).then((() => PV(56408))).then((VV => {
              let {
                TEXTURE_NAMES: XV
              } = VV;
              return XV
            }), (VV => {
              throw MX = null, VV
            })), MX).then((VV => {
              QV.setTextureLayers(VV) || QV.isStopped || (console.warn(`${JI} the core refused the texture names: textured Boxes draw textureNotFound`), jX())
            }), (XV => {
              if (QV.isStopped) return;
              const [PV, ...tV] = VV;
              void 0 === PV ? fb({
                site: ct.TEXTURE_NAMES_SITE,
                error: XV
              }, (() => {
                console.warn(`${JI} the texture names didn't load, so textured Boxes draw textureNotFound`, XV), jX()
              }), {
                stillWanted: XX
              }) : setTimeout((() => {
                kX(tV)
              }), PV)
            }))
          };
        if (kX(SS), null !== TV && !await async function(VV, XV, PV, tV, fV, IV) {
            var SV;
            const gV = (0, qP.S)(PV);
            if (null === gV) return VV.crash(RI, new Error(`this ${tV} build has no openRenderer`)), !1;
            let jV;
            Xj = gV;
            try {
              var ZV, cV, bV, kV;
              const pV = null !== (ZV = null === (cV = TS) || void 0 === cV ? void 0 : cV.pagePreviews()) && void 0 !== ZV ? ZV : null,
                SV = null !== (bV = null === (kV = TS) || void 0 === kV ? void 0 : kV.previewModule(PV)) && void 0 !== bV ? bV : null;
              if (null === pV || null === SV) {
                null === pV || void 0 === pV || pV.endSession(!1), jV = (0, TP.g)().sampleCount, await (0, qP.i)(XV, gV, IV, Xc, jV, await fV), tP.e.noteOpened();
                const VV = (0, qP.n)(PV);
                null === VV && console.warn(`${JI} this ${tV} build has no image registry: sky and model images won't show`), (0, jf.f)(VV)
              } else {
                (0, Kf.d)() && await (0, cX.k)();
                const PV = (0, Kf.B)();
                if (null !== PV) {
                  const XV = (0, GP.h)(gV),
                    tV = `${PV.why}${void 0===XV?"":` (${XV.message})`}`;
                  return VV.crash(ct.RENDER_RELOAD_SITE, PV.webgpu ? new Error(tV) : new ct.GraphicsLostError(tV)), !1
                }
                jV = await pV.bindSession(SV, XV, (async VV => (0, qP.z)(gV, RI, IV, VV, Xc, await fV)))
              }
            } catch (pV) {
              return VV.crash(RI, pV), !1
            }(function(VV, XV) {
              const PV = VV,
                {
                  requestCapture: tV,
                  takeCapture: pV
                } = PV;
              if ("function" !== typeof tV || "function" !== typeof pV) return;
              const fV = {
                request() {
                  tV.call(PV, XV)
                },
                take() {
                  var VV;
                  return null !== (VV = pV.call(PV)) && void 0 !== VV ? VV : null
                }
              };
              window[hf] = fV
            })(XV, jV), jj = jV, Hg = !0;
            const LV = performance.now();
            return Vj.boundAtMs = null !== (SV = (0, Kf.C)()) && void 0 !== SV ? SV : LV, Vj.indirectHangs = (0, Kf.u)(), Vj.restoresSkipped = (0, Kf.G)(), console.info(`${JI} ${tV} renderer bound at ${Math.round(LV)} ms`), !VV.isStopped
          }(QV, DV, vV, TV, nV, YV)) return null;
        null !== TV && null !== CV && (bj = new mt(CV, YV !== sV, {
          runMid: VV => oj || kg ? KP.Wb.Refused : QV.renderMid(VV),
          midRefusal: VV => oj || kg ? Sg : QV.midRefusal(VV),
          inGame: () => Dj && ic() && Lc()
        }));
        if (null !== TV) {
          var LX, TX, wX;
          (0, BX.P)(TV);
          const VV = function(VV, XV, PV) {
            return {
              canvas: XV,
              maxTextureSize: Ef,
              Cc: PV,
              resize: (VV, XV, PV) => {
                (0, Wt.B)(KP.zb.Resize, 0, VV / PV, XV / PV, (0, Wt.k)(PV))
              },
              restoreSize: () => {
                const XV = (0, TP.m)(VV);
                null !== XV && (0, Wt.B)(KP.zb.Resize, 0, XV.cssWidth, XV.cssHeight, (0, Wt.k)(XV.renderScale))
              },
              onFrameDrawn: VV => (Of.add(VV), () => {
                Of.delete(VV)
              })
            }
          }(sV, YV, (() => !QV.isStopped && ic()));
          mg = VV, PV.e(232).then((() => PV(36286))).then((XV => {
            let {
              devTools: PV
            } = XV;
            QV.isStopped || PV.setHost(function(VV) {
              return {
                tools: Ff,
                async downloadScene(XV, PV) {
                  let {
                    width: tV,
                    height: pV,
                    colouring: fV
                  } = PV;
                  "screenshot" === XV && null === fV ? await (0, lf.d)(VV, tV, pV) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (XV, PV, tV) => (0, lf.b)(VV, XV, PV, tV),
                snapshotNextFrame: () => (0, lf.e)(VV)
              }
            }(VV))
          }), (VV => {
            console.warn(`${JI} the developer tools didn't load: no captures this session`, VV)
          }));
          const XV = "webgpu" === TV && null !== (LX = null === kV || void 0 === kV || null === (TX = kV.adapter) || void 0 === TX ? void 0 : TX.vendor) && void 0 !== LX ? LX : null;
          Zj = {
            backend: TV,
            canvas: YV,
            element: sV,
            fallbackReason: null !== (wX = null === kV || void 0 === kV ? void 0 : kV.reason) && void 0 !== wX ? wX : null,
            adapterVendor: XV
          }, bc();
          try {
            (0, kp.t)(TV, YV, XV)
          } catch (pV) {
            (0, kp.v)(), console.error(`${JI} the quality steps didn't start`, pV)
          }
        }
        const {
          storagePullBreaks: nX,
          splitPassBreaks: eX
        } = await nV;
        eX && console.warn(`${JI} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const sX = (0, ZX.f)(kV, (0, pP.k)(), (0, IP.f)());
        if ((0, ht.o)("webgpuloss")) {
          var YX, UX;
          const VV = {
            backend: TV,
            reason: null !== (YX = null === kV || void 0 === kV ? void 0 : kV.reason) && void 0 !== YX ? YX : null,
            source: null !== (UX = null === kV || void 0 === kV ? void 0 : kV.source) && void 0 !== UX ? UX : null,
            storagePullBreaks: nX,
            noWebGpu: sX.messageKey
          };
          (0, Rf.d)((XV => {
            XV.noteWasmPick(VV)
          }))
        }
        const EX = "webgpu" === TV;
        if (Vg = (0, ZX.h)(EX ? QV : null, EX && null !== (SV = null === (jV = TS) || void 0 === jV ? void 0 : jV.pagePreviews().sL) && void 0 !== SV ? SV : null, sX, fc), oj) return null;
        if (yV.reserveAtJoin((0, pf.p)(null !== qV && void 0 !== qV ? qV : It.h)), QV.isStopped) return null;
        const OX = VV => {
          var XV, PV;
          if (jg = performance.now(), null === (XV = bj) || void 0 === XV || XV.animationFrame(VV), Zg = !1, null !== cj) try {
            cj.animationFrame(VV)
          } catch (pV) {
            Tc(pV)
          }
          if (function(VV, XV) {
              return XV && !oj && !kg && zc() && ic() && VV.framePaces(performance.now())
            }(QV, Dj)) {
            var tV;
            if (Ej.animationFrame(jg, "paced", Dj), QV.writePendingInput(), (0, GV.d)(VV, lc), kc(!1, VV), null !== cj) try {
              cj.framePaced()
            } catch (pV) {
              Tc(pV)
            }
            return null === (tV = bj) || void 0 === tV || tV.afterAnimationFrame(VV, "paced", jg), void requestAnimationFrame(OX)
          }
          Cc(QV, Dj, "budget") && (Ej.animationFrame(jg, QV.lastFrameKind, Dj), (0, gP.h)(QV.lastFrameKind) && ic() && (0, GV.d)(VV, lc), kc(Dj && Wj, VV), dj.frame(QV.lastFrameKind, Dj && ic(), VV), zj.frame(QV.lastFrameKind, Dj && ic()), (0, gP.b)(QV.lastFrameKind) && pP.C.drew(), Gc(QV), yV.afterFrame(), null === (PV = bj) || void 0 === PV || PV.afterAnimationFrame(VV, QV.lastFrameKind, jg), requestAnimationFrame(OX))
        };
        requestAnimationFrame(OX), QV.warmBeforeJoin(Gp(null), JP.p.Home);
        return function(VV) {
          if (VV.has("inputLog") && (0, Cp.j)((VV => {
              let {
                action: XV,
                down: PV,
                press: tV
              } = VV;
              console.info(`${Ep} input ${XV} ${PV?"down":"up"} press ${tV} at ${performance.now().toFixed(1)}`)
            })), VV.has("inputDump")) {
            const VV = [];
            Fp = VV, Object.assign(window, {
              bloxdInputDump: () => VV.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), qS = function(VV) {
          let XV = null;
          const PV = () => {
              null !== XV && (clearInterval(XV), XV = null)
            },
            tV = () => {
              document.hidden ? XV ??= setInterval((() => {
                tb(VV) || PV()
              }), IS) : PV()
            };
          return document.addEventListener("visibilitychange", tV), tV(), () => {
            PV(), document.removeEventListener("visibilitychange", tV)
          }
        }(QV), QV
      }(XV).then((VV => {
        var XV;
        (tV(CS), KS(null !== VV), null !== VV && (CV = performance.now()), OS(VV), null === VV) ? null === (XV = TS) || void 0 === XV || XV.pagePreviews().endSession(null === (0, zX.p)()): tg("booted")
      }), (VV => {
        tV(CS), KS(!1), OS(null), oc({
          site: MI,
          error: VV,
          header: null
        }, CS)
      }))
    }

    function Aj() {
      const VV = lS;
      null !== VV && qj().then((XV => {
        let {
          pageBuiltInAnimationPack: PV
        } = XV;
        PV().provide(VV)
      }), (VV => {
        console.warn(`${JI} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, VV)
      }))
    }
    const yj = new class {
      constructor(VV) {
        this.deps = VV, this.latest = 0, this.Zg = null
      }
      apply(VV, XV) {
        return this.load(VV, XV, 0)
      }
      async load(VV, XV, PV) {
        var tV;
        const pV = ++this.latest,
          fV = this.deps.compiler;
        if (void 0 === XV || null === XV || "object" !== typeof XV || 0 === Object.keys(XV).length || null === fV) return this.drop(VV), !1;
        if ((null === (tV = this.Zg) || void 0 === tV ? void 0 : tV.module) === VV && (0, DP.ye)(this.Zg.files, XV)) return !1;
        try {
          const [PV, tV] = await Promise.all([fV(), this.deps.builtIns()]);
          if (pV !== this.latest) return !1;
          const IV = await PV(XV, hP, {
            builtIns: tV
          });
          if (pV !== this.latest) return !1;
          const SV = this.call(VV, IV);
          if (void 0 === SV) throw new oP("the compiled animations didn't read against the built-in pack");
          return this.Zg = {
              module: VV,
              files: XV
            },
            function(VV) {
              for (let XV = 0; XV + 2 < VV.length; XV += 3) {
                ("error" === VV[XV] ? console.error : console.warn)(`Animation for the texture pack: ${VV[XV+1]}: ${VV[XV+2]}`)
              }
            }(SV), !0
        } catch (SV) {
          var IV;
          if (pV !== this.latest) return !1;
          this.drop(VV), 0 === PV && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", SV);
          const tV = (null !== (IV = this.deps.retryAfterMs) && void 0 !== IV ? IV : QP)[PV];
          return void 0 === tV || SV instanceof oP || (0, BP.j)(VV) || setTimeout((() => {
            pV === this.latest && this.load(VV, XV, PV + 1)
          }), tV), !1
        }
      }
      call(VV, XV) {
        try {
          return VV.ffV(XV)
        } catch (PV) {
          throw (0, BP.m)(VV, PV), PV
        }
      }
      clear(VV) {
        this.latest++, this.drop(VV)
      }
      drop(VV) {
        const XV = this.Zg;
        if (this.Zg = null, (null === XV || void 0 === XV ? void 0 : XV.module) === VV && !(0, BP.j)(VV)) try {
          this.call(VV, null)
        } catch {}
      }
    }({
      compiler: iP.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: VV
        } = await qj();
        return VV().whenSet()
      },
      warn: fc
    });
    async function xj(VV, XV) {
      let tV = !1;
      await Hj({
        matchmake: async () => {
          const {
            guestJoinTarget: pV,
            guestJoinWithPack: fV
          } = await PV.e(130).then((() => PV(56337)));
          return tV ? pV(VV, XV, gc()) : (tV = !0, fV(VV, XV, (XV => jc(VV, XV)), gc))
        },
        onFailure: VV => {
          (0, ct.showJoinFailure)(VV, CS)
        },
        rejoin: sZ,
        invalidateTrafficCode: YZ
      })
    }
    async function Hj(VV) {
      let {
        matchmake: XV,
        onFailure: PV,
        rejoin: pV,
        invalidateTrafficCode: fV,
        pageReady: IV,
        signal: SV
      } = VV;
      const gV = () => !0 === (null === SV || void 0 === SV ? void 0 : SV.aborted);
      let jV;
      const ZV = ef.e.rejoinHold();
      Fg = null, (0, Yt.e)();
      const cV = (0, nt.X)("wasm", Ac);
      let bV = !1,
        kV = performance.now();
      try {
        if (!await rS) return {
          kind: "stopped"
        };
        if (gV()) return {
          kind: "iV"
        };
        Gj().catch((() => {}));
        let VV = await XV();
        var TV, wV;
        if (kV = performance.now(), !gV()) Mc(null !== (TV = null === (wV = VV.target.session) || void 0 === wV ? void 0 : wV.gameNameWithVariation) && void 0 !== TV ? TV : null);
        const PV = () => performance.now() - VV.matchedAt <= VV.freshMs,
          tV = VZ(VV.target).catch((() => {}));
        PV() && !gV() && (jV = new mp(VV.target, {
          signal: SV
        }));
        const fV = performance.now();
        let ZV = () => {};
        gV() || (ZV = function(VV, XV) {
          iV(), VV || FV || null !== OV && "ok" !== OV || (FV = !0, (0, LV.B)("wasm_boot_wait", performance.now(), `${EV}:${XV()}:${(0,nV.s)()}`)), KV++;
          let PV = !1;
          return () => {
            PV || (PV = !0, KV--)
          }
        }(ES, uX.g), null === SV || void 0 === SV || SV.addEventListener("abort", ZV, {
          once: !0
        }));
        const cV = await FS;
        if (ZV(), null === SV || void 0 === SV || SV.removeEventListener("abort", ZV), null === cV) return {
          kind: "stopped"
        };
        var rV;
        if (function(VV) {
            var XV, PV;
            if (eV.d.markGameEngineConstructed(), lV) return;
            lV = !0;
            const tV = Math.max(VV, null !== (XV = YV) && void 0 !== XV ? XV : VV);
            (0, sV.h)("ready", Math.max(0, (null !== (PV = UV) && void 0 !== PV ? PV : tV) - tV) / 1e3)
          }(fV), gV() || (null !== UV && null !== CV ? (0, LV.B)("wasm_core_ready", CV) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), VV.target.session && vS(VV.target.session.gameNameWithVariation)), await tV, !PV() && !gV()) null === (rV = jV) || void 0 === rV || rV.rematched(), VV = await XV(), kV = performance.now();
        if (gV()) return {
          kind: "iV"
        };
        const WV = await async function(VV) {
          var XV, PV, tV;
          let {
            signal: pV,
            rejoin: fV = null,
            early: IV,
            pageReady: SV
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== pV && void 0 !== pV && pV.aborted) throw new DOMException("the join was left", "AbortError");
          const gV = (jV = hg, ZV = performance.now(), null !== jV && ZV - jV < ip);
          var jV, ZV;
          hg = null;
          const cV = new AbortController,
            bV = null !== (XV = null === (PV = VV.session) || void 0 === PV ? void 0 : PV.gameNameWithVariation) && void 0 !== XV ? XV : null;
          Mc(bV), pZ({
            controller: cV,
            game: bV
          }), qg = null, null === (tV = Ng) || void 0 === tV || tV.abort(), Ng = null, Mg = !1, Ag = null, yg.clear();
          const kV = () => {
            (0, yX.m)(cV, (0, yX.i)(pV))
          };
          null === pV || void 0 === pV || pV.addEventListener("abort", kV, {
            once: !0
          });
          try {
            var TV, wV, nV, eV, sV, YV;
            const XV = await FS;
            if (null === XV || XV.isStopped || oj) throw new Error("no core is running to join a game with");
            if (XV.warmBeforeJoin(Gp(null !== (TV = null === (wV = VV.session) || void 0 === wV ? void 0 : wV.gameNameWithVariation) && void 0 !== TV ? TV : null), JP.p.Play), VV.session && null !== Vg) {
              const XV = await PZ(Vg.join(VV.session.gameNameWithVariation), cV.signal);
              if ((0, ht.o)("webgpuloss")) {
                const PV = VV.session.gameNameWithVariation,
                  tV = Vg.couldntRunInJoinedGame();
                (0, Rf.d)((VV => VV.noteWasmJoin(PV, XV, tV)))
              }
              if (null !== XV) throw new ZX.c(XV)
            }
            const [, , , {
              joinRoom: PV
            }] = await PZ(Promise.all([(0, JV.h)(XV), VZ(VV), null === SV || void 0 === SV ? void 0 : SV(), Gj()]), cV.signal), tV = VV.session, pV = tV ? {
              ...lZ,
              attachSocket: XV => {
                const PV = dZ(XV, VV.endpoint);
                var pV;
                null !== PV && (Wg = {
                  conn: PV,
                  info: tV
                }, null === (pV = dg) || void 0 === pV || pV(tV.playerDbId));
                return PV
              }
            } : lZ, jV = await PV(pV, VV, {
              signal: cV.signal,
              early: IV
            }).catch((VV => {
              throw function(VV) {
                if (!(VV instanceof XX.c)) return VV;
                if ("roomError" === VV.stage && null !== Ag) return mj(new XX.c(VV.message, VV.stage, VV.code, Ag), VV);
                const XV = "closed" === VV.stage && null !== Gg ? yg.get(Gg.conn) : void 0;
                return void 0 === XV ? VV : mj(new XX.c(VV.message, VV.stage, XV.code, null, VV.socketOpened), VV)
              }(VV)
            }));
            if (Og !== cV) throw jV.leave(), new DOMException("the join was left", "AbortError");
            ZZ(jV), null === (nV = DS) || void 0 === nV || nV.newGame();
            const ZV = function(VV, XV) {
              var PV, tV;
              const {
                session: pV
              } = VV, fV = void 0 === pV ? VV.joinOptions.lobbyName : pV.lobbyName;
              return {
                endpoint: VV.endpoint,
                game: null !== (PV = null === pV || void 0 === pV ? void 0 : pV.gameNameWithVariation) && void 0 !== PV ? PV : VV.roomName,
                lobby: String(null !== fV && void 0 !== fV ? fV : null),
                sessionId: XV,
                postCookies: null !== (tV = VV.postCookies) && void 0 !== tV ? tV : null
              }
            }(VV, jV.seat.sessionId);
            Eg.set(jV, ZV), yp(ZV);
            const bV = performance.now(),
              kV = {
                conn: jV.conn,
                rejoin: fV,
                game: null !== (eV = null === (sV = VV.session) || void 0 === sV ? void 0 : sV.gameNameWithVariation) && void 0 !== eV ? eV : "",
                joinedAt: bV,
                rejoinedAt: gV ? bV : null,
                overflow: null
              };
            ag = kV,
              function(VV, XV) {
                QZ();
                const PV = {
                  endpoint: XV,
                  roomId: VV.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new tt({
                    reconnect: (VV, XV, tV) => async function(VV, XV, PV, tV) {
                      const {
                        roomId: pV,
                        roomToken: fV
                      } = hZ(VV, XV), IV = nS;
                      if (null === IV || IV.isStopped || oj) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: SV
                      } = await PZ(Gj(), PV), gV = {
                        ...lZ,
                        attachSocket: XV => ig !== VV || 0 === VV.heldConn ? (XV.close(), null) : dZ(XV, VV.endpoint, !0)
                      };
                      return SV(gV, VV.endpoint, pV, fV, {
                        signal: PV,
                        onAttached: tV
                      })
                    }(PV, VV, XV, tV),
                    releaseSeat: VV => {
                      !async function(VV, XV) {
                        const {
                          roomId: PV,
                          roomToken: tV
                        } = hZ(VV, XV);
                        try {
                          const {
                            leaveHeldSeat: XV
                          } = await Gj();
                          await XV(VV.endpoint, PV, tV)
                        } catch (pV) {
                          console.warn(`${JI} the held seat of a game left while it reconnected couldn't be released`, pV)
                        }
                      }(PV, VV)
                    },
                    isLive: () => ig === PV && null !== ag && !oj,
                    wq: VV => {
                      og = VV, BZ()
                    },
                    onReconnected: VV => {
                      ! function(VV) {
                        const XV = lg;
                        if (null !== XV && XV !== VV) {
                          const PV = Eg.get(XV);
                          void 0 !== PV && Eg.set(VV, PV), Fj === XV && (Fj = VV), XV.detach()
                        }
                        ZZ(VV)
                      }(VV)
                    },
                    onGaveUp: (VV, XV) => {
                      ! function(VV, XV, PV) {
                        var tV, pV;
                        console.warn(`${JI} gave up reconnecting (${PV.reason}, ${PV.attempts} attempts)`, PV.lastError), (0, ct.reportReconnectGaveUp)(PV, CS);
                        const fV = null !== (tV = null === (pV = ag) || void 0 === pV ? void 0 : pV.rejoin) && void 0 !== tV ? tV : null;
                        oZ(VV, "gaveUp"), bZ();
                        const IV = {
                          code: VV.dropCode,
                          name: null,
                          reason: PS,
                          canReconnect: !XV,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        CZ(IV, XV ? null : fV, !1, {
                          reasonKey: tS,
                          canPlayAgain: XV
                        })
                      }(PV, VV, XV)
                    }
                  })
                };
                ig = PV, null !== zg && zg.conn === VV.conn && PV.resume.onInitialInfo(zg)
              }(jV, VV.endpoint), performance.mark(Bf.h), null === (YV = Lj) || void 0 === YV || YV.joined(), (0, LV.B)("wasm_joined", bV), XV.warmBeforeJoin(new Uint32Array, JP.p.Joined), setTimeout((() => {
                lg === jV && (0, LV.s)()
              }), 0), Aj(), console.info(`${JI} joined ${VV.roomName} as ${jV.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const UV = qg;
            qg = null, null !== UV && TZ(kV, UV.mask, UV.frames);
            const CV = yg.get(jV.conn);
            return yg.clear(), void 0 !== CV && (ZZ(null), UZ(jV.conn, CV.code, CV.reason)), jV
          } finally {
            var UV;
            null === pV || void 0 === pV || pV.removeEventListener("abort", kV), Og === cV && jZ(lg, null), (null === (UV = Gg) || void 0 === UV ? void 0 : UV.join) === cV && (Gg = null)
          }
        }(VV.target, {
          signal: SV,
          rejoin: pV(VV.target),
          early: jV,
          pageReady: IV
        });
        return bV = !0, {
          kind: "joined",
          game: WV
        }
      } catch (dV) {
        if (dV instanceof DOMException && "AbortError" === dV.name || gV()) return {
          kind: "iV"
        };
        if (oj) return {
          kind: "stopped"
        };
        if (Mg && (Mg = !1, await fV().catch((VV => {
            console.warn(`${JI} the cached traffic code could not be dropped`, VV)
          }))), null === await FS) return {
          kind: "stopped"
        };
        if (dV instanceof ZX.c) return PV(dV, performance.now() - kV), {
          kind: "failed",
          error: dV,
          reloading: !1
        };
        const VV = dV instanceof XX.c && dV.code === tV.b.wasmClientNotAllowed.code,
          XV = dV instanceof XX.c && dV.code === tV.b.outdatedVersion.code,
          pV = () => null === lg,
          IV = await fb({
            site: ct.JOIN_SITE,
            error: dV,
            outdated: XV
          }, (() => {
            VV && (0, hX.B)(), PV(dV, performance.now() - kV)
          }), {
            stillWanted: pV
          });
        return {
          kind: "failed",
          error: dV,
          reloading: IV
        }
      } finally {
        var WV;
        bV || cV.end(), ef.e.releaseHold(ZV);
        const VV = null === (WV = jV) || void 0 === WV ? void 0 : WV.release();
        VV && (0, ct.reportUnusedSeat)(VV, CS)
      }
    }

    function mj(VV, XV) {
      return VV.stack = XV.stack, VV
    }

    function VZ(VV) {
      return VV.session ? uS.forJoin(VV.session.gameNameWithVariation) : Promise.resolve()
    }

    function XZ(VV, XV) {
      uS.ahead(VV, XV)
    }

    function PZ(VV, XV) {
      return (0, yX.v)(XV), new Promise(((PV, tV) => {
        const pV = () => {
          tV((0, yX.i)(XV))
        };
        XV.addEventListener("abort", pV, {
          once: !0
        }), VV.then((VV => {
          XV.removeEventListener("abort", pV), PV(VV)
        }), (VV => {
          XV.removeEventListener("abort", pV), tV(VV)
        }))
      }))
    }

    function tZ() {
      pZ(null)
    }

    function pZ(VV) {
      var XV, PV, tV;
      (Fc(null === VV ? "left" : "replaced"), function() {
        const VV = ig;
        null !== VV && oZ(VV, "left")
      }(), null === dS || dS.left) || (dS.left = !0, null === (tV = (0, JV.g)()) || void 0 === tV || tV.socketLeft(), (0, bV.n)({
        websocketUrl: null
      }));
      Og && (0, yX.m)(Og, new DOMException("the join was left", "AbortError")), bZ(null !== VV), null === (XV = Vg) || void 0 === XV || XV.leave();
      const pV = lg;
      null !== VV && ef.e.setGame(VV.game), jZ(null, null !== (PV = null === VV || void 0 === VV ? void 0 : VV.controller) && void 0 !== PV ? PV : null), null === pV || void 0 === pV || pV.leave(), null === VV && (SZ = !0, gZ()), cZ(0), (0, NX.g)()
    }

    function fZ() {
      return null !== nS && 0 !== (nS.headerWord(rP.L.LoadSteps) & rP._.PlayerBound) && zc() && !dj.isShown()
    }

    function IZ() {
      return performance.now() - Jg >= yP.g
    }
    let SZ = !1;

    function gZ() {
      const VV = nS;
      !SZ || kg || Dj || (SZ = !1, oj || null === VV || VV.isStopped || VV.releaseLeftGame())
    }

    function jZ(VV, XV) {
      null !== XV && XV !== Og && (aj = document.hidden), null === VV ? ij.end() : null === lg && ij.join(fZ), lg = VV, Og = XV, Kj.joined(VV), null === lg && null === Og || (SZ = !1), null === lg && null === Og && ef.e.setGame(void 0)
    }

    function ZZ(VV) {
      jZ(VV, Og)
    }

    function cZ(VV) {
      const XV = nS;
      return null !== jS && !oj && null !== XV && !XV.isStopped && (!!jS(XX.g, 0, (0, XX.v)(VV)) && (wg = !0, 0 === VV || kg || Cc(XV, !1, "all"), !0))
    }

    function bZ() {
      var VV, XV;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, nt.f)();
      const PV = null !== (VV = null === (XV = ag) || void 0 === XV ? void 0 : XV.overflow) && void 0 !== VV ? VV : null;
      ag = null, null !== PV && (0, ct.reportEventOverflow)(PV, CS)
    }

    function kZ() {
      null !== lg || null !== Og ? tZ() : aZ()
    }

    function LZ(VV, XV) {
      console.warn(`${JI} the event buffer refused records in ${XV} frames (categories ${VV})`), oj || (null !== ag ? TZ(ag, VV, XV) : null !== Og && function(VV, XV, PV) {
        var tV;
        const pV = function(VV, XV) {
          return null === VV ? "drop" : VV.activated ? "keep" : 0 !== (XV & rP.B.NetSession) ? "fail" : "drop"
        }((null === (tV = Gg) || void 0 === tV ? void 0 : tV.join) === VV ? Gg : null, XV);
        "keep" === pV ? qg = {
          mask: XV,
          frames: PV
        } : "fail" === pV && (0, yX.m)(VV, new Error("the join's net session was lost to an event overflow"))
      }(Og, VV, XV))
    }

    function TZ(VV, XV, PV) {
      const tV = VV.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      tV.frames += PV, tV.acks++, tV.mask |= XV;
      const pV = function(VV, XV, PV) {
        if (0 === (VV & rP.B.NetSession)) return "none";
        const tV = null !== XV.rejoinedAt && PV - XV.rejoinedAt < zp;
        return null === XV.rejoin || tV ? "fail" : "rejoin"
      }(XV, VV, performance.now());
      "none" !== pV && queueMicrotask((() => {
        if (ag !== VV) return;
        const XV = "rejoin" === pV && IZ();
        tV.outcome = XV ? "rejoined" : "failed", CZ(function(VV, XV) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: VV,
            automaticallyReconnect: XV,
            requiresRefresh: !1
          }
        }(null !== VV.rejoin, XV), VV.rejoin, XV), tZ(), XV && (hg = performance.now())
      }))
    }

    function wZ() {
      vj && function(VV, XV) {
        let {
          mesh: PV,
          worldgen: tV,
          modelPool: pV
        } = VV;
        "landingPage" === XV ? (null === PV || void 0 === PV || PV.stopWorkers(), null === tV || void 0 === tV || tV.stopWorker(), null === pV || void 0 === pV || pV.stopWorkers()) : ((0, bX.i)(XV) || "inGame" === XV) && (null === PV || void 0 === PV || PV.restartWorkers(), null === pV || void 0 === pV || pV.startWorkers())
      }({
        mesh: DS,
        worldgen: iS,
        modelPool: RS
      }, bX.b.get("gameState"))
    }

    function nZ(VV) {
      Dj = VV, Bj && eZ(Bj, VV), gZ()
    }

    function eZ(VV, XV) {
      VV.style.visibility = XV ? "visible" : "hidden"
    }

    function sZ(VV) {
      var XV;
      const PV = VV.roomName,
        tV = null !== (XV = VV.joinOptions.lobbyName) && void 0 !== XV ? XV : null;
      return () => {
        xj(PV, tV)
      }
    }

    function YZ() {
      return PV.e(130).then((() => PV(56337))).then((VV => {
        let {
          invalidateGuestTrafficCode: XV
        } = VV;
        return XV()
      })).catch((VV => {
        console.warn(`${JI} the cached traffic code could not be dropped`, VV)
      }))
    }

    function UZ(VV, XV, PV) {
      var pV, fV, IV;
      let SV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (oj) return;
      if ((null === (pV = ag) || void 0 === pV ? void 0 : pV.conn) !== VV) return void(null !== Og && yg.set(VV, {
        code: XV,
        reason: PV
      }));
      Fc("lost");
      const gV = (null === (fV = Fj) || void 0 === fV ? void 0 : fV.conn) !== VV,
        {
          rejoin: jV,
          game: ZV,
          joinedAt: cV
        } = ag;
      bZ(), QZ();
      const bV = (0, VX.g)(XV, (0, Jp.i)(VV));
      if (console.info(`${JI} the game's connection closed with code ${XV} (${null!==(IV=bV.name)&&void 0!==IV?IV:"unrecognised"})`), XV === tV.b.gameOrPluginKick.code || SV || (0, ct.reportDisconnect)(bV, CS, {
          closeReason: PV,
          sinceJoinedMs: performance.now() - cV,
          game: ZV
        }), bV.requiresRefresh) {
        const VV = "outdatedVersion" === bV.name,
          PV = new Error(`the game's connection closed with code ${XV}`),
          tV = () => null === ag && null === Og;
        return void fb({
          site: ct.JOIN_SITE,
          error: PV,
          outdated: VV
        }, (() => {
          tV() && CZ(bV, null, !1)
        }), {
          stillWanted: tV
        })
      }
      const kV = bV.canReconnect ? jV : null,
        LV = null !== kV && (bV.automaticallyReconnect || gV && aj && "inactivity" === bV.name) && IZ();
      CZ(bV, kV, LV)
    }

    function CZ(VV, XV, PV) {
      var tV;
      let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Qj) return;
      ef.e.unwantedLeave(PV && null !== XV && 0 === Rg.size), null === (tV = Ng) || void 0 === tV || tV.abort();
      const fV = new AbortController;
      Ng = fV;
      const IV = null === XV ? null : () => {
        fV.signal.aborted || (fV.abort(), XV())
      };
      if (PV && null !== IV) {
        Jg = performance.now();
        const VV = new kP.b(yP.c, (() => {
          Jg = performance.now(), IV()
        }));
        fV.signal.addEventListener("abort", (() => {
          VV.stop()
        }))
      }
      const SV = {
        code: VV.code,
        name: VV.name,
        reason: VV.reason,
        reasonKey: pV.reasonKey,
        reconnect: IV,
        reconnecting: PV,
        requiresRefresh: VV.requiresRefresh,
        canPlayAgain: pV.canPlayAgain
      };
      if (Rg.size > 0)
        for (const jV of [...Rg]) try {
          jV(SV)
        } catch (gV) {
          console.error(`${JI} an unwanted-leave listener threw`, gV)
        } else KX((0, lX.i)(VV, null !== IV, PV), fV.signal).then((XV => {
          XV && (null !== IV ? IV() : VV.requiresRefresh && (0, cX.i)())
        }))
    }
    const lZ = {
      attachSocket: VV => dZ(VV),
      onConnection: VV => (xg.add(VV), () => {
        xg.delete(VV)
      }),
      sendRaw: (VV, XV) => {
        const PV = dS;
        return null !== PV && PV.conn === VV && Dc(PV, XV)
      },
      leaveRoom: cZ,
      closeSocket: VV => {
        var XV;
        (null === (XV = dS) || void 0 === XV ? void 0 : XV.conn) === VV && aZ()
      },
      flushNet: iZ
    };

    function EZ(VV) {
      var XV;
      let {
        aux: PV,
        payload: tV
      } = VV;
      null === (XV = nS) || void 0 === XV || XV.queueOptions(PV, tV)
    }

    function OZ(VV, XV) {
      EZ(function(VV, XV) {
        return vf = VV ? {
          preventMovement: XV
        } : null, VV ? Df(XV) : {
          aux: KP.qc.AdEnd,
          payload: uf
        }
      }(VV, XV))
    }

    function FZ(VV) {
      var XV;
      Yg = VV, null === (XV = nS) || void 0 === XV || XV.setUiPrefs(VV)
    }

    function KZ(VV, XV) {
      US.setMaster(VV, XV)
    }

    function rZ(VV) {
      var XV;
      Ug = VV, null === (XV = nS) || void 0 === XV || XV.setEnvPrefs(VV)
    }

    function WZ(VV) {
      var XV;
      Cg = VV, null === (XV = nS) || void 0 === XV || XV.setLookPrefs(VV)
    }

    function dZ(VV) {
      var XV;
      let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(VV.url).origin,
        tV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (VV.readyState === WebSocket.CLOSING || VV.readyState === WebSocket.CLOSED) return console.warn(`${JI} a closing or closed socket can't be attached`), null;
      const pV = nS;
      if (!pV || pV.isStopped) return console.warn(`${JI} no core is running to attach a socket to`), VV.close(), null;
      if (null === (0, JV.g)()) return console.warn(`${JI} the game has not started to attach a socket to`), VV.close(), null;
      if (fg > KP.B) return console.warn(`${JI} this core has attached all the sockets it can; reload to play on`), VV.close(), null;
      if (wg && !kg && (Cc(pV, !1, "all"), pV.isStopped || oj)) return VV.close(), null;
      aZ();
      const fV = fg++;
      if (!NZ(pV, "open", fV, tV ? KP.oc.Resume : 0)) return VV.close(), null;
      tV || JX.c.reset(), Gg = null === Og ? null : {
        join: Og,
        conn: fV,
        activated: !1
      }, VV.binaryType = "arraybuffer";
      const IV = new pt.b((() => {
          ! function(VV, XV) {
            if (dS !== XV || VV.isStopped || null === vZ(XV, VS)) return;
            XV.detach(), dS = null, uZ(VV, XV, VS, "", !0), XV.ws.close()
          }(pV, SV)
        })),
        SV = {
          ws: VV,
          conn: fV,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: tV,
          token: null,
          detach: () => {
            IV.dispose(), VV.removeEventListener("message", gV), VV.removeEventListener("open", jV), VV.removeEventListener("close", ZV)
          }
        },
        gV = VV => {
          if (VV.data instanceof ArrayBuffer) {
            var XV;
            const PV = new Uint8Array(VV.data);
            IV.heard(), SV.token = null !== (XV = (0, ft.c)(PV)) && void 0 !== XV ? XV : SV.token,
              function(VV, XV, PV) {
                Hc(VV, (() => {
                  VV.rings.net.writeFrame(XV, PV) || VV.crash(JP.w, `a socket frame of ${PV.byteLength} bytes did not fit the net-in ring`)
                }));
                const tV = VV.rings.net.cursor >= mI;
                !Pb() && (tV || VV.netWrittenSinceFrame >= HI) && Cc(VV, !1, document.hidden ? "all" : "budget");
                pb(VV)
              }(pV, fV, PV)
          }
        },
        jV = () => {
          tV || (0, LV.B)("wasm_socket_open", performance.now());
          for (const XV of SV.pending.splice(0)) VV.send(XV);
          SV.pendingBytes = 0
        },
        ZV = VV => {
          if (dS === SV && pV.rings.net.cursor > 0 && Cc(pV, !1, "all"), dS === SV) {
            if (SV.detach(), dS = null, uZ(pV, SV, VV.code, VV.reason) || zZ(pV, SV)) return;
            NZ(pV, "close", fV), DZ(fV, SV.left), UZ(fV, VV.code, VV.reason)
          }
        };
      return VV.addEventListener("message", gV), VV.addEventListener("open", jV), VV.addEventListener("close", ZV), dS = SV, null === (XV = (0, JV.g)()) || void 0 === XV || XV.socketAttached(fV), (0, bV.n)({
        websocketUrl: PV
      }), fV
    }

    function aZ() {
      const VV = dS;
      if (!VV) return;
      const XV = nS,
        PV = VV.resume;
      PV && (iZ(), dS !== VV) || (dS = null, VV.detach(), VV.ws.close(), null !== XV && (zZ(XV, VV) || PV && uZ(XV, VV, XS)) || (null !== XV && NZ(XV, "close", VV.conn), DZ(VV.conn, VV.left)))
    }

    function iZ() {
      const VV = nS;
      null !== VV && !VV.isStopped && !oj && !kg && VV.rings.net.cursor > 0 && Cc(VV, !1, "all")
    }

    function zZ(VV, XV) {
      var PV;
      if (!XV.resume) return !1;
      const tV = ig;
      return null !== tV && null !== XV.token && "" !== XV.token && (tV.pendingHold = {
        conn: XV.conn,
        token: `${tV.roomId}:${XV.token}`
      }), NZ(VV, "close", XV.conn), null === (PV = (0, JV.g)()) || void 0 === PV || PV.socketDetached(XV.conn), !0
    }

    function uZ(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const fV = vZ(XV, PV);
      if (null === fV) return !1;
      const {
        Zg: IV,
        token: SV,
        game: gV,
        joinedAt: jV
      } = fV;
      if (!NZ(VV, "close", XV.conn, KP.G.Held)) return !0;
      console.warn(`${JI} the game's connection ${pV?"went silent":`dropped with code ${PV}`}, holding it`);
      const ZV = {
        closeReason: tV,
        sinceJoinedMs: performance.now() - jV,
        game: gV
      };
      return (0, ct.reportDisconnect)((0, VX.g)(PV), CS, ZV, pV ? "silent" : void 0), IV.heldConn = XV.conn, IV.dropCode = PV, IV.pendingHold = {
        conn: XV.conn,
        token: `${IV.roomId}:${SV}`
      }, kg || Cc(VV, !1, "all"), !0
    }

    function vZ(VV, XV) {
      const PV = ig,
        pV = ag,
        fV = VV.token;
      return null === PV || null === pV || oj || VV.left || pV.conn !== VV.conn || null === fV || "" === fV ? null : (0, tV.g)(XV) && PV.resume.canHoldSeat() ? {
        Zg: PV,
        token: fV,
        game: pV.game,
        joinedAt: pV.joinedAt
      } : null
    }

    function DZ(VV, XV) {
      var PV;
      null === (PV = (0, JV.g)()) || void 0 === PV || PV.closeGame(VV), (0, zf.d)().close(VV), XV || (0, bV.n)({
        websocketUrl: null
      })
    }

    function BZ() {
      const VV = og;
      if (null === VV) return;
      const XV = (0, JV.g)();
      oj || null === XV || XV.wq(VV) ? og = null : performance.now() - ng.pause >= fS && (ng.pause = performance.now(), console.warn(`${JI} the cmd ring had no room for SetPaused(${VV}): written before the next frame`))
    }

    function QZ() {
      const VV = ig;
      ig = null, null === VV || void 0 === VV || VV.resume.dispose()
    }

    function oZ(VV, XV) {
      var PV, tV;
      const {
        heldConn: pV
      } = VV, fV = VV.resume.resumingConn;
      VV.heldConn = 0, VV.pendingHold = null, ig === VV && (ig = null), "left" === XV ? VV.resume.leave() : VV.resume.dispose(), 0 === Qg || (null === (PV = dS) || void 0 === PV ? void 0 : PV.conn) !== Qg || "left" === XV && (null === (tV = lg) || void 0 === tV ? void 0 : tV.conn) === Qg || JZ(Qg), "gaveUp" === XV && 0 !== fV && JZ(fV), 0 !== pV && "refused" !== XV && (console.info(`${JI} the game held through its drop ${"left"===XV?"was left":"is given up"}`), null === nS || nS.isStopped || NZ(nS, "close", pV), DZ(pV, !1))
    }

    function hZ(VV, XV) {
      const PV = XV.indexOf(":");
      return {
        roomId: PV < 0 ? VV.roomId : XV.slice(0, PV),
        roomToken: XV.slice(PV + 1)
      }
    }

    function qZ(VV) {
      (0, NP.logClientMeasurement)("join_preload", VV, {
        client: "wasm"
      })
    }

    function GZ(VV) {
      var XV;
      zg = VV;
      const PV = VV.replayOffer && Bg !== VV.conn;
      Dg = PV ? VV.conn : 0, ug = PV || vg.has(VV.conn) ? 0 : VV.conn, zV.admitted(), VV.conn === Qg && (Qg = 0);
      const tV = ig;
      null !== tV && (null === (XV = ag) || void 0 === XV ? void 0 : XV.conn) === VV.conn && tV.resume.onInitialInfo(VV)
    }

    function JZ(VV) {
      var XV;
      const PV = dS;
      (null === PV || void 0 === PV ? void 0 : PV.conn) === VV && (PV.left = !0, null === (XV = (0, JV.g)()) || void 0 === XV || XV.socketLeft(), (0, bV.n)({
        websocketUrl: null
      }), cZ(VV) ? setTimeout((() => {
        dS === PV && aZ()
      }), XX.d) : aZ())
    }

    function NZ(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        pV = !1;
      return Hc(VV, (() => {
        const {
          net: fV
        } = VV.rings;
        pV = "open" === XV ? fV.writeOpen(PV, tV) : fV.writeClose(PV, tV), pV || VV.crash(JP.w, `a socket ${XV} did not fit the net-in ring`)
      })), pV
    }

    function RZ(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const pV = "noContext" === XV ? "noContext" : "blockedAfterLoss" === XV ? "graphicsLost" : VV;
      (0, ct.showUnsupported)(pV, "unsupported", PV, {
        ...tV,
        decline: XV
      })
    }
    const MZ = 1500;

    function AZ(VV) {
      return (0, qP.q)(VV) && yZ(VV)
    }

    function yZ(VV) {
      return 1 === VV.missing.length && VV.missing[0] === qP.c
    }
    const xZ = "wasmNoContextWaited";

    function HZ(VV, XV) {
      const PV = yZ(VV),
        tV = PV ? (0, qP.jb)() : "",
        pV = XV || (0, qP.ab)(tV) ? "blockedAfterLoss" : PV ? "noContext" : "unsupported",
        fV = `No WebGPU or WebGL2, and WebGL1 lacks ${VV.missing.join(", ")}`;
      return {
        decline: pV,
        detail: "" === tV ? fV : `${fV}; ${tV}`,
        details: {
          missing: VV.missing.join(",")
        },
        retries: "unsupported" !== pV && vj
      }
    }

    function mZ(VV) {
      console.warn(`${JI} ${VV}: reloading once more onto the wasm client`), (0, Kf.n)(), (0, ct.flushCrashReports)(cX.d).then(cX.i, cX.i)
    }

    function Vc() {
      return vj && "address" !== hX.v.reason
    }

    function Xc(VV, XV, PV, tV) {
      return tj(VV, XV, PV, tV)
    }

    function Pc() {
      null === Ij || null === nS || nS.isStopped || oj || null !== AS || null === jS || (AS = Ij(jS, fc, Ic().follow))
    }

    function tc() {
      var VV, XV, PV;
      return null !== (VV = null === (XV = sS) || void 0 === XV || null === (PV = XV.textures) || void 0 === PV ? void 0 : PV.files()) && void 0 !== VV ? VV : null
    }

    function pc(VV) {
      Ic().follow((XV => {
        null !== XV && Promise.all([Promise.all([PV.e(246), PV.e(57)]).then((() => PV(56384))), (0, Kf.H)()]).then((VV => {
          let [{
            followPagePackFiles: PV
          }, tV] = VV;
          const pV = null === tV || (0, qP.q)(tV) ? "webgl" : tV.backend;
          PV(XV, nf.f, pV, (VV => {
            nf.f.setPageFiles(VV)
          }), fc)
        }), (XV => {
          console.warn(`${JI} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, XV), VV()
        }))
      }))
    }

    function fc(VV, XV) {
      console.warn(`${JI} ${VV}`, XV)
    }

    function Ic() {
      return eS ??= new Gf({
        load: VV => Promise.all([PV.e(246), PV.e(71)]).then((() => PV(56386))).then((XV => {
          let {
            startPageTexturePackFeed: PV
          } = XV;
          return PV(fc, VV)
        })),
        store: cP.i,
        gc: VV => {
          FS.then((() => {
            (0, ct.reportTexturePackFeedLoadFailure)(VV, CS)
          }))
        }
      }), eS
    }
    const Sc = VV => Ic().follow(VV);

    function gc() {
      return Ic().loaded()
    }
    const jc = function(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          pV = 0;
        return async function(fV, IV) {
          let SV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const gV = ++pV,
            jV = tV() + XV,
            ZV = await
          function(VV, XV) {
            let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((tV => {
              const pV = setTimeout((() => {
                tV(null), VV.then((VV => {
                  null !== VV && (VV.joinedWithout(), PV(VV))
                }))
              }), XV);
              VV.then((VV => {
                clearTimeout(pV), tV(VV)
              }))
            }))
          }(VV(fV), XV, (VV => {
            gV === pV && SV() && IV(VV, tV() + XV).catch((VV => {
              PV("the texture pack step after the join failed", VV)
            }))
          }));
          return null === ZV ? null : IV(ZV, jV)
        }
      }((VV => (0, dX.k)(VV) ? Ic().request() : Ic().forJoin()), qf.e, fc),
      Zc = function(VV, XV) {
        let PV = !1;
        return {
          setGamePackConfirm: VV => {
            PV = null !== VV, XV(VV)
          },
          packStep: (XV, tV, pV) => VV(XV, tV, (() => PV && pV()))
        }
      }(jc, (VV => {
        Ic().setGamePackConfirm(VV)
      }));

    function cc(VV) {
      Zc.setGamePackConfirm(VV)
    }

    function bc() {
      if (oj || null !== cj || null === Sj || null === Zj) return;
      const {
        backend: VV,
        canvas: XV,
        fallbackReason: PV,
        adapterVendor: tV
      } = Zj, pV = Sj;
      Sj = null;
      try {
        cj = pV({
          backend: VV,
          canvas: XV,
          fallbackReason: PV,
          adapterVendor: tV,
          joinedGame: () => oj ? null : lg,
          canSend: () => !oj && null !== lg && lg.conn === ug,
          inGame: Lc,
          shaderPackReach: () => {
            var VV, XV;
            return null !== (VV = null === (XV = Vg) || void 0 === XV ? void 0 : XV.reachInJoinedGame()) && void 0 !== VV ? VV : null
          },
          hT: () => yS,
          msaa: () => jj > 1,
          writeCmd: (VV, XV, PV) => null !== jS && jS(VV, XV, PV),
          takeFailedMeshJobs: () => {
            var VV, XV;
            return null !== (VV = null === (XV = DS) || void 0 === XV ? void 0 : XV.takeFailedMeshJobs()) && void 0 !== VV ? VV : 0
          },
          readLoadCounts: VV => {
            var XV, PV;
            return null !== (XV = null === (PV = nS) || void 0 === PV ? void 0 : PV.readLoadCounts(VV)) && void 0 !== XV && XV
          },
          mainStalled: (VV, XV, PV, tV) => {
            (0, ct.reportMainStall)(VV, XV, PV, tV, CS)
          },
          JB: VV => {
            var XV, PV, tV;
            return null !== (XV = null === (PV = Xj) || void 0 === PV || null === (tV = PV.JB) || void 0 === tV ? void 0 : tV.call(PV, VV)) && void 0 !== XV ? XV : -1
          }
        })
      } catch (fV) {
        console.error(`${JI} the frame telemetry didn't start`, fV)
      }
    }

    function kc(VV, XV) {
      try {
        var PV, tV, pV;
        const fV = Hg && null !== (PV = null === (tV = nS) || void 0 === tV || null === (pV = tV.lastHeader) || void 0 === pV ? void 0 : pV.renderPending) && void 0 !== PV ? PV : 0;
        (0, kp.g)(XV, VV, Lc() && !(null !== vf), fV)
      } catch (fV) {
        (0, kp.v)(), console.error(`${JI} the quality steps stopped`, fV)
      }
    }

    function Lc() {
      return null !== lg && Fj === lg && !oj
    }

    function Tc(VV) {
      const XV = cj;
      cj = null;
      try {
        null === XV || void 0 === XV || XV.stop()
      } catch {}
      console.error(`${JI} the frame telemetry threw: it stops`, VV)
    }

    function wc(VV) {
      var XV, PV, tV, pV;
      if ((0, zf.d)().fire(VV), "message" === VV.type) {
        if (Lg++, VV.WI === KP._c.ERROR && null !== Og) {
          var fV;
          const {
            text: XV,
            dropsCache: PV
          } = (0, VX.m)((new TextDecoder).decode(VV.payload));
          Mg ||= PV, (null === (fV = Gg) || void 0 === fV ? void 0 : fV.conn) === VV.conn && (Ag = XV)
        } else if (VV.WI === rP.wc.ResumeComplete) {
          var IV;
          Bg = VV.conn, VV.conn === Dg && (Dg = 0, ug = vg.has(VV.conn) ? 0 : VV.conn), null === (IV = ig) || void 0 === IV || IV.resume.onResumeComplete(VV.conn)
        }
        return
      }
      VV.phase === KP.H.Left ? Tg = VV.conn : VV.phase === KP.H.Activated && (null === (XV = Gg) || void 0 === XV ? void 0 : XV.conn) === VV.conn ? Gg.activated = !0 : VV.phase === KP.H.Resumed ? function(VV) {
        var XV, PV;
        Qg = VV;
        const tV = ig;
        if (null === tV || 0 === tV.heldConn || (null === (XV = dS) || void 0 === XV ? void 0 : XV.conn) !== VV || !dS.resume || null === ag) return;
        console.info(`${JI} the game resumed on conn ${VV}, waiting for its InitialInfo`);
        const pV = tV.heldConn;
        tV.heldConn = 0, dS.resume = !1, ag.conn = VV, (null === (PV = Wg) || void 0 === PV ? void 0 : PV.conn) === pV && (Wg = {
          conn: VV,
          info: Wg.info
        }), JX.c.apply({
          shopInfo: null,
          _shopVersion: aX.c
        })
      }(VV.conn) : VV.phase === KP.H.Held ? function(VV) {
        var XV;
        const PV = ig,
          tV = null !== (XV = null === PV || void 0 === PV ? void 0 : PV.pendingHold) && void 0 !== XV ? XV : null;
        if (null !== PV && null !== tV && tV.conn === VV) return PV.pendingHold = null, PV.heldConn = VV, Qg = 0, console.warn(`${JI} the core holds the game, reconnecting`), void PV.resume.onDropped(tV.token);
        if (VV === Qg) {
          Qg = 0;
          const XV = nS;
          null === XV || XV.isStopped || (console.info(`${JI} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), NZ(XV, "close", VV))
        }
      }(VV.conn) : VV.phase === KP.H.Closed && (null === (PV = ig) || void 0 === PV || null === (tV = PV.pendingHold) || void 0 === tV ? void 0 : tV.conn) === VV.conn && (ig.heldConn === VV.conn ? function(VV) {
        const XV = VV.heldConn,
          PV = VV.dropCode;
        oZ(VV, "refused"), console.info(`${JI} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          DZ(XV, !1), UZ(XV, PV, "", !0)
        }))
      }(ig) : ig.pendingHold = null), VV.phase !== KP.H.Held && VV.phase !== KP.H.Left && VV.phase !== KP.H.Closed || (vg.add(VV.conn), VV.conn === ug && (ug = 0));
      const SV = Object.keys(KP.H).find((XV => KP.H[XV] === VV.phase)),
        gV = 0 === VV.code ? "" : ` (code ${VV.code})`;
      console.info(`${JI} conn ${VV.conn}: ${null!==SV&&void 0!==SV?SV:VV.phase}${gV}, ${Lg} raw messages so far`), (null === (pV = lg) || void 0 === pV ? void 0 : pV.conn) !== VV.conn || VV.phase !== KP.H.Left && VV.phase !== KP.H.Closed || ZZ(null), rg !== VV.conn || VV.phase !== KP.H.Left && VV.phase !== KP.H.Closed || (rg = null, null === lg && null === Og && ef.e.setGame(void 0));
      for (const ZV of [...xg]) try {
        ZV(VV.conn, VV.phase, VV.code)
      } catch (jV) {
        (0, WP.m)(jV, `${JI} a connection listener threw`)
      }
    }
    const nc = 9e4,
      ec = 1e3;

    function sc() {
      (0, Kf.n)(), uj.forget(), null === lg && null === Og || (0, Ot.h)(), queueMicrotask((() => {
        try {
          Qc()
        } catch (VV) {
          console.warn(`${JI} stopping before the reload threw`, VV)
        }(0, ct.flushCrashReports)(cX.d).then(cX.i, cX.i)
      }))
    }

    function Yc() {
      const VV = nS;
      null === VV || VV.isStopped || null === dS || kg || !VV.hasPendingCommands() || Cc(VV, !1, "budget")
    }

    function Uc(VV) {
      var XV;
      const PV = lg;
      VV.persisted || null === PV || (null === (XV = dS) || void 0 === XV ? void 0 : XV.conn) !== PV.conn || dS.left || PV.leave()
    }

    function Cc(VV, XV, tV) {
      let pV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const fV = kg;
      kg = !0;
      try {
        const fV = VV.rings.net.cursor >= mI;
        fV && "all" !== tV && !document.hidden && qc("backlog", `a shown tab's net-in is ${VV.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(VV, XV, tV, pV) {
          var fV, IV, SV, gV, jV;
          if (oj) return !1;
          if (Hc(VV, Ec), oj || VV.isStopped) return !1;
          uc() && tg("modelsIn");
          BZ(), Ig = performance.now(), Tg = null, wg = !1, (0, GV.K)(), null === (fV = GS) || void 0 === fV || fV.beforeFrame(), Kp(Ig, VV), (0, GV.E)(Ig, Oc), bg = !0;
          const ZV = XV && zc();
          let cV;
          try {
            cV = VV.frame(Ig, ZV, tV)
          } finally {
            bg = !1
          }
          if (!cV) return !1;
          gj.observe(null !== (IV = null === (SV = VV.lastHeader) || void 0 === SV ? void 0 : SV.chunksCancelled) && void 0 !== IV ? IV : 0);
          const bV = VV.lastFrameKind,
            kV = (0, gP.b)(bV);
          (function(VV) {
            null !== mf && mf.afterFrame(performance.now(), VV)
          })(kV), null === (gV = kj) || void 0 === gV || gV.frame(VV, Ig, bV), null === (jV = Lj) || void 0 === jV || jV.frame(VV, Ig), XV && (Wj = kV);
          kV && ((0, PP.c)(Ig), Ej.frame(Ig), ij.end());
          if (null !== cj) try {
            cj.frameRan(VV, Ig, performance.now(), bV)
          } catch (nV) {
            Tc(nV)
          }
          "drawn" === bV && ic() && function() {
            for (const VV of [...Of]) VV()
          }();
          VV.forEachNetOut(vc);
          const TV = dS;
          null !== Tg && (null === TV || void 0 === TV ? void 0 : TV.conn) === Tg && Dc(TV, XX.i);
          ac(VV), Kj.watching && function(VV) {
            const XV = Kj.frame(Fj, VV.headerWord(rP.L.LoadSteps));
            if (null === XV) return;
            setTimeout((() => {
              lg === XV && Fj !== XV && (0, LV.w)()
            }), 0)
          }(VV);
          (function(VV) {
            const XV = 0 !== (VV.headerWord(rP.L.LoadSteps) & rP._.JoinPreload);
            XV !== Kg && (Kg = XV, (0, ct.setCrashAdPreload)(XV), (0, nt.N)())
          })(VV), XV && (! function(VV) {
            var XV, tV, pV, fV;
            if (null === lg || !zc()) return;
            const IV = VV.headerWord(rP.L.LoadSteps);
            null === lj || Fj === lg && !lj.frame(Ig, 0 !== (IV & rP.bb.TerrainDrawn)) || (lj = null);
            if (0 === (IV & rP._.PlayerBound)) return;
            const SV = VV.lastHeader,
              gV = !Hg || 0 === (null === SV || void 0 === SV ? void 0 : SV.renderPending);
            !ej && gV && (ej = !0, performance.mark(xI));
            if (Fj === lg) return;
            const jV = null !== (XV = null === SV || void 0 === SV ? void 0 : SV.firstView) && void 0 !== XV ? XV : KP.$.NotYet;
            if (Hg && jV === KP.$.NotYet) return;
            if (nj && (!0 !== (null === (tV = (0, JV.g)()) || void 0 === tV ? void 0 : tV.isSessionLive) || !gV)) return;
            var ZV;
            Fj = lg, ij.shown(), Hg && null !== ag && function(VV, XV) {
              let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cP.l;
              const tV = Array.from(XV).filter(op).slice(0, Qp);
              if ("" === VV || 0 === tV.length) return;
              const pV = qp(PV).filter((XV => XV.game !== VV));
              PV.setItem(Dp, [{
                game: VV,
                codes: tV
              }, ...pV].slice(0, Bp))
            }(ag.game, null !== (ZV = VV.firstViewTerrainCodes()) && void 0 !== ZV ? ZV : []);
            const cV = lg;
            if (setTimeout((() => {
                lg === cV && (0, LV.u)()
              }), 0), null === (pV = Vg) || void 0 === pV || pV.playable(), function() {
                clearTimeout(WS), WS = setTimeout((() => {
                  Lc() && Xb((VV => {
                    let {
                      prefetchWorldgenWorker: XV
                    } = VV;
                    XV()
                  }))
                }), gS)
              }(), nj) return;
            nj = !0, Ej.shown(), performance.mark(Bf.d), null === (fV = Lj) || void 0 === fV || fV.view(), (0, ht.o)("render") && Promise.all([PV.e(95), PV.e(60)]).then((() => PV(6069))).then((VV => {
              let {
                renderDebugPlayable: XV
              } = VV;
              XV()
            }), (VV => {
              console.warn("The render debug topic didn't load", VV)
            }));
            const bV = Math.round(performance.now()),
              kV = VV.readViewQueuedPrograms();
            null !== kV && (0, LV.B)("wasm_view_links", bV, (0, wV.Hb)(kV));
            const TV = null === Cj || null === Yj ? 0 : Math.max(0, Yj - Cj),
              nV = null === Cj ? 0 : Math.max(0, bV - Cj),
              eV = Hg ? VV.readFirstViewWait(TV, nV) : null;
            null !== eV && (0, LV.A)(eV);
            if (Hg && jV !== KP.$.Drawn) {
              const XV = jV === KP.$.HeldBackstop ? "held_draws" : "long",
                {
                  cause: PV
                } = Wc(VV);
              if (console.warn(`${JI} playable at ${bV} ms on the first view's ${XV} backstop, ${PV}: it wasn't drawn whole in time`), (0, LV.B)("wasm_view_backstop", bV, `${XV}:${PV}`), "long" === XV) {
                var sV, YV;
                const XV = null !== (sV = null === (YV = ag) || void 0 === YV ? void 0 : YV.game) && void 0 !== sV ? sV : "";
                lj = new Ft.d((() => {
                  const {
                    cause: PV,
                    census: tV
                  } = Wc(VV);
                  (0, ct.reportFirstViewNoTerrain)(XV, PV, tV, CS), (0, oX.u)("noTerrain")
                }))
              }
            } else console.info(`${JI} playable at ${bV} ms${Hg?"":" (no renderer)"}`);
            setTimeout(fj, 0), (0, RX.g)().catch((VV => {
              console.error(`${JI} item sprites didn't load, so item particles show the missing texture`, VV)
            })), Sf.c.warm()
          }(VV), kV && null !== lg && 0 !== (VV.headerWord(rP.L.LoadSteps) & rP.bb.MeshLanded) && (rj = lg), (0, gf.i)(null !== lg && rj === lg && Fj !== lg), (0, gf.k)(null !== lg));
          (0, JP.S)(VV, {
            worldgen: iS,
            mesh: DS
          }),
          function(VV) {
            VV.forEachEvent(Wp);
            for (const XV of rp) try {
              (0, Cp.e)(XV)
            } catch (nV) {
              if ((0, WP.g)(nV)) {
                VV.crashOn(JP.l, nV);
                break
              }
              console.error(`${Ep} an input action listener threw`, nV)
            }
            rp.length = 0
          }(VV), pV && (0, SP.c)();
          return !VV.isStopped
        }(VV, XV, "all" === tV || fV, pV)
      } finally {
        kg = fV, fV || (gg = performance.now(), gZ())
      }
    }

    function lc(VV) {
      console.error(`${JI} a frame-start listener threw`, VV)
    }

    function Ec() {
      var VV, XV, PV, tV;
      null === (VV = NS) || void 0 === VV || VV.drain(jS, ZS), null === (XV = xS) || void 0 === XV || XV.drain(jS), null === (PV = HS) || void 0 === PV || PV.drain(performance.now()), pj(jS), null === (tV = AS) || void 0 === tV || tV.drain()
    }

    function Oc(VV) {
      console.error(`${JI} a before-frame listener threw`, VV)
    }

    function Fc(VV) {
      var XV, PV;
      const tV = nS;
      if (null === tV) return;
      if (tV.isStopped || oj || (0, Kf.d)()) return void Ej.shown();
      const pV = Ej.end(VV, performance.now());
      if (null === pV) return;
      const {
        cause: fV,
        census: IV,
        loadSteps: SV
      } = Wc(tV), gV = {
        cause: fV,
        bound: 0 !== (SV & rP._.PlayerBound),
        preload: 0 !== (SV & rP._.JoinPreload),
        startupLoaded: zc(),
        renderPending: null !== (XV = null === (PV = tV.lastHeader) || void 0 === PV ? void 0 : PV.renderPending) && void 0 !== XV ? XV : 0,
        wait: tV.readFirstViewWait(0, 0),
        canvasEmpty: null !== Zj && (0, Kt.h)(Zj.element, Zj.canvas)
      };
      gV.bound && null === gV.wait && console.warn(`${JI} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ct.reportFirstViewUnshown)(Oj, pV, gV, IV, CS), "hidden" !== VV && "pagehide" !== VV || (0, ct.flushCrashReports)(cX.d)
    }

    function Kc() {
      document.hidden ? (aj = !0, Fc("hidden")) : Ej.pageShown(performance.now())
    }

    function rc() {
      Fc(document.hidden ? "hidden" : "pagehide")
    }

    function Wc(VV) {
      const XV = (0, JV.g)(),
        PV = (0, JV.o)(),
        tV = null === XV || null === PV ? null : PV.readDrawCensus(XV.api),
        pV = VV.headerWord(rP.L.LoadSteps);
      return {
        cause: (0, Ft.o)(pV, tV),
        census: tV,
        loadSteps: pV
      }
    }
    const dc = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function ac(VV) {
      var XV;
      if (nj) return;
      if (null === Yj && zc() && (Yj = performance.now()), null === lg || 0 === (VV.headerWord(rP.L.LoadSteps) & rP._.PlayerBound) ? Cj = null : Cj ??= performance.now(), null === Og && null === lg) return;
      null === Yj || Uj || (Uj = !0, (0, LV.B)("wasm_startup_loaded", Yj));
      let PV = 0;
      null !== lg ? PV = -1 : !0 === (null === (XV = Gg) || void 0 === XV ? void 0 : XV.activated) && (PV = ~rP.bb.TerrainDrawn);
      const tV = VV.headerWord(rP.L.LoadSteps) & PV & ~sj;
      if (0 === tV) return;
      sj |= tV;
      const pV = performance.now();
      var fV, IV, SV;
      0 !== (tV & rP.bb.PlayerChunk) && (Ej.playerChunk(pV, document.hidden), Oj = null !== (fV = null !== (IV = null === (SV = ag) || void 0 === SV ? void 0 : SV.game) && void 0 !== IV ? IV : Fg) && void 0 !== fV ? fV : "", (0, ct.warmCrashCounts)());
      for (const [gV, jV] of Object.entries(dc)) 0 !== (tV & rP.bb[gV]) && (0, LV.B)(jV, pV)
    }

    function ic() {
      return Hg && zc()
    }

    function zc() {
      return mS && uc()
    }

    function uc() {
      return null === NS || NS.startupDone
    }

    function vc(VV, XV) {
      const PV = dS;
      (null === PV || void 0 === PV ? void 0 : PV.conn) === VV ? Dc(PV, XV) : sg++
    }

    function Dc(VV, XV) {
      const {
        ws: PV
      } = VV;
      return PV.readyState === WebSocket.OPEN ? (PV.send(XV), !0) : PV.readyState === WebSocket.CONNECTING && VV.pendingBytes + XV.byteLength <= pS ? (VV.pending.push(XV.slice()), VV.pendingBytes += XV.byteLength, !0) : (sg++, !1)
    }

    function Bc() {
      return null !== lg && ic()
    }

    function Qc() {
      var VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV;
      oj = !0, dj.stop(), ij.end(), (0, Mf.endLookDebugTake)(), mf = null, QZ(), (0, GV.I)().unlockPointer(), (0, GV.F)(null), null === (VV = JS) || void 0 === VV || VV(), JS = null, null === (XV = (0, JV.o)()) || void 0 === XV || XV.followCursorAim(null), (0, SP.w)(), (0, JV.f)(), US.stop(), null === (PV = Tj) || void 0 === PV || PV(), Tj = null, null === (tV = wj) || void 0 === tV || tV(), wj = null, null === (pV = cj) || void 0 === pV || pV.stop(), cj = null, null === (fV = bj) || void 0 === fV || fV.stop(), bj = null, (0, Wt.s)(null), null === (IV = aS) || void 0 === IV || IV(), aS = null, null === (SV = iS) || void 0 === SV || SV.stop(), iS = null, null === (gV = DS) || void 0 === gV || gV.stop(), DS = null, null !== (jV = sS) && void 0 !== jV && null !== (ZV = jV.textures) && void 0 !== ZV && ZV.assets && (0, Tf.m)(null), null === (cV = sS) || void 0 === cV || cV.stop(), sS = null, YS = null;
      const eV = BS;
      BS = null, eV && (eV.stop(), xc(eV)), null === (bV = xS) || void 0 === bV || bV.dispose(), xS = null, null === (kV = HS) || void 0 === kV || kV.dispose(), HS = null, NS = null, null === (LV = MS) || void 0 === LV || LV(), MS = null, null === (TV = qS) || void 0 === TV || TV(), qS = null, null !== cg && (clearTimeout(cg), cg = null), null === (wV = GS) || void 0 === wV || wV.stop(), GS = null, tZ(), ef.e.release(), aZ();
      const sV = AS;
      AS = null;
      try {
        null === sV || void 0 === sV || sV.dispose()
      } catch (YV) {
        console.warn(`${JI} the sky's images didn't release`, YV)
      }(0, jf.f)(null), null === (nV = TS) || void 0 === nV || nV.pagePreviews().endSession(null === (0, zX.p)())
    }

    function oc(VV, XV) {
      var PV, tV;
      const pV = null !== (PV = null === (tV = BS) || void 0 === tV ? void 0 : tV.details()) && void 0 !== PV ? PV : {},
        fV = VV.site === RI || VV.site === MI || VV.site === ct.RENDER_RELOAD_SITE || VV.site === AI ? VV.error instanceof WebAssembly.RuntimeError || VV.error instanceof BP.d : !(0, qP.u)(VV.error) && (0, JP.P)(VV);
      fV && VV.error instanceof Error && (0, zX.T)(VV.error);
      const IV = fV || VV.site === JP.A ? (0, ct.readTrap)(VV.error) : null,
        SV = null !== IV && (0, aP.d)(IV.kind, IV.refusedBytes) ? IV.refusedBytes : 0,
        gV = (0, St.p)(),
        jV = null === QS ? (0, pf.v)(function() {
          try {
            return (0, zX.u)().buffer.byteLength
          } catch {
            return 0
          }
        }(), SV, gV) : QS.ceilingMayRefuse(SV, gV),
        ZV = SV > 0 && !jV && Vc() && !(0, Kf.d)() ? (0, St.s)() : void 0;
      var cV;
      if (Qc(), (0, Kf.d)()) return uj.releaseNow(), console.warn(`${JI} the session stopped at ${VV.site} as the page reloads`, VV.error), void((0, qP.u)(VV.error) || (null === (cV = VV.header) || void 0 === cV ? void 0 : cV.lastError) === KP.J.CoreBusy || (0, ct.reportStoppedCore)(VV, XV, IV, {
        memoryDetails: pV,
        memoryStep: ZV
      }));
      (0, ct.showCrash)(VV, XV, IV, {
        memoryDetails: pV,
        memoryStep: ZV
      })
    }

    function hc(VV) {
      var XV, PV;
      let {
        text: tV,
        reload: pV,
        stillBlocked: fV
      } = VV;
      if (Qj) return;
      Qj = !0, (0, nt._)(), null === (XV = Ng) || void 0 === XV || XV.abort(), Ng = null, ef.e.release();
      const IV = vj ? null !== (PV = tV.cancel) && void 0 !== PV ? PV : "general:back" : null;
      !async function(VV, XV, PV) {
        let tV = VV;
        for (; await KX(tV) && XV;) {
          if (null === PV || bP(!1) || bP(!0)) return void(0, cX.i)();
          tV = PV
        }
        vj && (0, cX.g)("/")
      }({
        ...tV,
        cancel: IV
      }, pV, null === fV ? null : {
        ...fV,
        cancel: IV
      })
    }

    function qc(VV, XV) {
      const PV = performance.now();
      return !(PV - ng[VV] < fS) && (ng[VV] = PV, console.warn(`${JI} ${XV}`), !0)
    }

    function Gc(VV) {
      const {
        input: XV,
        net: PV,
        worker: tV
      } = VV.rings, pV = VV.optionsDropped, fV = XV.dropped + pV + PV.dropped + tV.dropped + sg;
      fV !== eg && qc("dropped", `${fV} records dropped so far (input ${XV.dropped}, options ${pV}, net ${PV.dropped}, worker ${tV.dropped}, net-out ${sg})`) && (eg = fV)
    }

    function Jc() {
      var VV, XV;
      const PV = (0, wt.i)();
      if (null === PV) return null;
      const tV = (0, Et.l)(PV);
      return {
        ...tV,
        horizontal: Math.min(tV.horizontal, null !== (VV = null === (XV = BS) || void 0 === XV ? void 0 : XV.shedDistanceInUse()) && void 0 !== VV ? VV : 1 / 0)
      }
    }
    const Nc = new WeakSet;

    function Rc(VV) {
      var XV, PV;
      return {
        samples: Hg ? jj : null,
        sunShadows: VV,
        renderDistance: null !== (XV = null === (PV = Jc()) || void 0 === PV ? void 0 : PV.horizontal) && void 0 !== XV ? XV : null
      }
    }

    function Mc(VV) {
      Fg = VV, (0, nt.N)()
    }

    function Ac() {
      var VV, XV, PV;
      const tV = Jc();
      return {
        ...null === (VV = BS) || void 0 === VV ? void 0 : VV.pageKillSnapshot(),
        renderDistance: null !== (XV = null === tV || void 0 === tV ? void 0 : tV.horizontal) && void 0 !== XV ? XV : null,
        renderDistanceVertical: null !== (PV = null === tV || void 0 === tV ? void 0 : tV.vertical) && void 0 !== PV ? PV : null,
        chunkCap: oS,
        budgetBasis: hS,
        renderBackend: (0, Kf.y)(),
        adPreload: Kg,
        ...(0, et.c)(Fg)
      }
    }

    function yc() {
      var VV, XV, PV, tV;
      if (null === BS) return {};
      const pV = null !== (VV = null === (XV = Zj) || void 0 === XV ? void 0 : XV.canvas) && void 0 !== VV ? VV : null;
      return {
        ...BS.pageKillSnapshot(),
        renderBackend: (0, Kf.y)(),
        canvasW: null !== (PV = null === pV || void 0 === pV ? void 0 : pV.width) && void 0 !== PV ? PV : null,
        canvasH: null !== (tV = null === pV || void 0 === pV ? void 0 : pV.height) && void 0 !== tV ? tV : null,
        canvasMP: null === pV ? null : Math.round(pV.width * pV.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === pV ? null : jj
      }
    }

    function xc(VV) {
      var XV;
      console.info(`${JI} wasm memory at the session's end`, VV.details());
      const {
        wasmMainMiB: PV,
        wasmWorkersMiB: tV,
        peakStoredChunks: pV
      } = VV.pageKillSnapshot(), fV = navigator.deviceMemory;
      (0, NP.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: PV,
        wasmWorkersMiB: tV,
        peakStoredChunks: pV
      }, {
        client: "wasm",
        renderBackend: null !== (XV = (0, Kf.y)()) && void 0 !== XV ? XV : "none",
        os: (0, st.getOperatingSystem)(),
        deviceMemory: String(null !== fV && void 0 !== fV ? fV : "unreported")
      })
    }

    function Hc(VV, XV) {
      if (!VV.isStopped) try {
        XV()
      } catch (PV) {
        VV.crash(JP.E, PV)
      }
    }

    function mc() {
      return zS ??= PV.e(88).then((() => PV(56388))).catch((VV => {
        throw zS = null, VV
      })), zS
    }
    async function Vb() {
      const {
        createWorldgenWorker: VV,
        worldgenWorkerReady: XV
      } = await mc();
      return await XV(), VV
    }

    function Xb(VV) {
      var XV;
      null === (XV = zS) || void 0 === XV || XV.then(VV, (() => {}))
    }

    function Pb() {
      return performance.now() - Math.max(gg, jg) >= IS
    }

    function tb(VV) {
      const XV = document.hidden || Zg ? "all" : "budget";
      Zg = !0;
      const PV = Cc(VV, !1, XV);
      var tV;
      PV && (Gc(VV), null === (tV = BS) || void 0 === tV || tV.afterFrame());
      return PV
    }

    function pb(VV) {
      VV.isStopped || 0 === VV.rings.net.cursor || Pb() && !tb(VV) || VV.rings.net.cursor > 0 && performance.now() - jg >= IS / 2 && function(VV) {
        cg ??= setTimeout((() => {
          cg = null, pb(VV)
        }), IS)
      }(VV)
    }

    function fb(VV, XV) {
      return async function(VV, XV, PV) {
        let {
          stop: tV,
          stillWanted: pV,
          beforeReload: fV
        } = PV;
        const IV = await (0, vp.g)(VV, {
          stillWanted: pV,
          beforeReload: async () => {
            tV(), await Promise.all([(0, ct.flushCrashReports)(cX.d), null === fV || void 0 === fV ? void 0 : fV()])
          },
          reload: cX.i
        });
        return IV || XV(), IV
      }(VV, XV, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Qc
      })
    }
    let Ib = !1;

    function Sb() {
      return Ib = !0, async function(VV, XV, tV) {
        const {
          gamePackSource: pV
        } = await PV.e(131).then((() => PV(44150)));
        await Zc.packStep(VV, ((PV, fV) => PV.packForGame(VV, pV(XV), fV, tV)), tV)
      }(...arguments)
    }

    function gb(VV) {
      ! function(VV, XV) {
        VV((VV => {
          null === VV || void 0 === VV || VV.subscribe((VV => {
            let {
              pack: PV,
              gameSource: tV
            } = VV;
            XV(null === tV || null === PV ? null : {
              pack: PV,
              source: "" === tV ? null : tV
            })
          }))
        }))
      }(Sc, VV)
    }
    let jb = !1,
      Zb = null,
      cb = !1,
      bb = !1;

    function kb() {
      var VV;
      jb || (jb = !0, OX = (VV, XV) => (0, wX.B)(nX.h.get().getCurrentLanguageCode(), VV, XV), Mj("play", jX), (0, bV.m)(new Ob), SV.gameBridge.attach(mV), sb().catch((() => {})), (0, JV.s)((VV => {
        YX(VV.setTextHost)
      })), VV = wb, Rg.add(VV), function(VV) {
        for (const XV of Xg) VV(XV);
        Pg.add(VV)
      }((VV => {
        Tb(Lb[VV])
      })))
    }
    const Lb = {
      booted: fV.m.INITIALISE_NOA,
      texturesIn: fV.m.REGISTRATION,
      modelsIn: fV.m.SETUP_LIFEFORMS
    };

    function Tb(VV) {
      gV.j.mZ("matchmakeAndPlayStepCompleted", {
        step: VV,
        totalSubSteps: 1
      })
    }

    function wb(VV) {
      if (!cb) return;
      const {
        gameNameWithVariation: XV,
        lobbyName: PV
      } = (0, bV.d)();
      if (VV.code === tV.b.serverUpdating.code) return (new Ob).leaveLive(), void eb(XV, PV);
      BV.e.leftGame(XV, VV.code), gV.j.mZ("unwantedLeftGame", {
        reason: nb(VV),
        requiresRefresh: VV.requiresRefresh,
        canReconnect: null !== VV.reconnect,
        automaticallyReconnect: VV.reconnecting,
        canPlayAgain: VV.canPlayAgain,
        gameNameWithVariation: XV,
        lobbyName: PV
      }), (new Ob).leaveLive()
    }

    function nb(VV) {
      return null !== VV.reasonKey ? {
        translationKey: VV.reasonKey
      } : "gameOrPluginKick" === VV.name ? (0, rX.d)(VV.reason) : `You have disconnected from the server.\n${VV.reason}`
    }

    function eb(VV, XV) {
      var tV;
      tV = (0, jV.x)(VV, XV), Promise.resolve().then((() => PV(1799))).then((VV => {
        let {
          navigatePreserveSearch: XV
        } = VV;
        XV(tV)
      })).catch((VV => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", VV), (0, cX.g)(tV)
      }))
    }

    function sb() {
      return Zb ??= Promise.all([PV.e(89), PV.e(93), PV.e(90), PV.e(91), PV.e(92), PV.e(112), PV.e(109), PV.e(322), PV.e(222), PV.e(295), PV.e(260), PV.e(245), PV.e(58)]).then((() => PV(44113))).then((VV => {
        try {
          VV.attachPlayGameSources()
        } catch (XV) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", XV),
            function(VV) {
              FS.then((XV => {
                null === XV || XV.isStopped || oj ? console.warn(`${JI} the play sources threw as they attached, after the client stopped`, VV) : oc({
                  site: AI,
                  error: VV,
                  header: null
                }, CS)
              }))
            }(XV), XV
        }
      }), (VV => {
        throw Zb = null, new JV.d(VV)
      })), Zb
    }
    async function Yb(VV, XV) {
      kb(), Ib = !0, cb = !0;
      let PV = {
          place: VV.place,
          matchedAt: VV.matchedAt
        },
        IV = VV.place.gameNameWithVariation;
      const SV = (0, cV.e)();
      let gV = null;
      const jV = await Hj({
        matchmake: async () => {
          let XV = PV;
          if (PV = null, null === XV) {
            const PV = await VV.rematch();
            if (PV.isError()) throw gV = PV.asError().forward(), new Error(PV.asError().message);
            XV = {
              place: PV.getValue(),
              matchedAt: performance.now()
            }
          }
          IV = XV.place.gameNameWithVariation, await (0, TV.c)();
          return {
            target: await (0, tX.f)(VV.userContext, XV.place, gc(), SV),
            matchedAt: XV.matchedAt,
            freshMs: tX.e
          }
        },
        pageReady: sb,
        onFailure: (VV, XV) => {
          null === gV && function(VV, XV) {
            (0, ct.reportPageJoinFailure)(VV, CS, XV)
          }(VV, {
            sinceJoinStartMs: XV,
            game: IV
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => VV.userContext.invalidateTrafficCode(),
        signal: XV
      });
      switch (jV.kind) {
        case "joined":
          if (SV) {
            setTimeout((() => {
              zV.ready()
            }), 0);
            const {
              game: VV
            } = jV;
            (0, cV.r)((() => {
              VV.endJoinAd() && ((0, LV.y)(), zV.adEnded())
            }))
          }
          return bb || (bb = !0, (0, vV.d)()), cb ? (Tb(fV.m.CONNECT_TO_GAME_SERVER), Tb(fV.m.SHADER_PACK), function() {
            var VV, XV;
            return null !== (VV = null === (XV = Vg) || void 0 === XV ? void 0 : XV.runsInJoinedGame()) && void 0 !== VV && VV
          }() && (0, uV.f)(VV.userContext, IV).catch((VV => {
            console.error("Failed to report the shader pack session", VV)
          })), function() {
            const VV = function() {
              var VV, XV;
              return null !== (VV = null === (XV = Vg) || void 0 === XV ? void 0 : XV.couldntRunInJoinedGame()) && void 0 !== VV ? VV : null
            }();
            null !== VV && (0, uV.d)(VV)
          }(), pV.b.value(void 0)) : Eb("The server ended the game as it joined");
        case "failed":
          if (!jV.reloading) {
            if (null !== gV) return gV;
            if ((jV.error instanceof XX.j || jV.error instanceof XX.c) && jV.error.code === tV.b.serverUpdating.code) {
              if (XV.aborted) return Eb("Left the game while it loaded");
              const {
                gameNameWithVariation: VV,
                lobbyName: PV
              } = (0, bV.d)();
              return eb(VV, PV), Eb("The server is updating")
            }
            return jV.error instanceof ZX.c ? pV.b.errorWithCode(jV.error.messageKey, fV.m.SHADER_PACK, {
              severity: "medium"
            }) : pV.b.errorWithCode(function(VV) {
              if (VV instanceof XX.t || VV instanceof hV.h) return VV.message;
              if (Ub(VV)) return (0, VX.j)(VV.code, VV.serverText);
              return VX.e
            }(jV.error), fV.m.CONNECT_TO_GAME_SERVER, {
              error: Cb(jV.error) ? jV.error : void 0,
              severity: lb(jV.error),
              gameServerUnreachable: (0, PX.c)(jV.error),
              joinFailure: (0, PX.f)(jV.error),
              rematch: (0, QV.c)(jV.error),
              gameRefused: (0, oV.c)(jV.error)
            })
          }
          return Eb("Reloading into the new build");
        case "stopped":
          return Eb("The game client stopped, and shows why");
        case "iV":
          return Eb("Left the game while it loaded")
      }
    }

    function Ub(VV) {
      return VV instanceof XX.j || VV instanceof XX.c && "attach" !== VV.stage
    }

    function Cb(VV) {
      return !(VV instanceof XX.t) && !Ub(VV) && void 0 === (0, PX.c)(VV)
    }

    function lb(VV) {
      return Ub(VV) ? VV instanceof XX.c && (0, VX.g)(VV.code).requiresRefresh ? "medium" : "low" : Cb(VV) || VV instanceof XX.t ? "medium" : "low"
    }

    function Eb(VV) {
      return pV.b.errorWithCode(VV, fV.m.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        iV: !0
      })
    }
    class Ob {
      leave(VV) {
        if ((0, qV.e)()) {
          var XV, PV;
          if ((0, IV.d)()) return;
          (0, kV.c)(!0 === (null === (XV = (0, qV.n)()) || void 0 === XV || null === (PV = XV.currentViewer) || void 0 === PV ? void 0 : PV.unsavedChanges), VV)
        } else this.leaveLive()
      }
      leaveLive() {
        var VV;
        Ib && (null === (VV = gc()) || void 0 === VV || VV.endGamePack());
        if (!cb) return;
        cb = !1, (0, DV.h)();
        try {
          var XV;
          null === (XV = (0, JV.o)()) || void 0 === XV || XV.clearWasmCameraScreen()
        } catch (tV) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", tV)
        }
        const {
          gameNameWithVariation: PV
        } = (0, bV.d)();
        try {
          kZ()
        } finally {
          (0, bV.n)({
            websocketUrl: null
          }), gV.j.mZ("leaveGame", {
            gameNameWithVariation: PV
          }), (0, ZV.P)()
        }
      }
      isReplay() {
        return (0, qV.e)()
      }
    }
  },
  44059: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      e: () => tV,
      i: () => SV,
      j: () => IV
    });
    const tV = 12e4,
      pV = 3e4,
      fV = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: VV => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", VV), () => {
          document.removeEventListener("visibilitychange", VV)
        })
      };

    function IV(VV) {
      return `it sent no start within ${Math.round(VV)} ms`
    }
    class SV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fV;
        this.timeoutMs = VV, this.onTimeout = XV, this.now = PV, this.visibility = tV, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = tV.listen((() => {
          this.onVisibility()
        })), tV.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const VV = this.step;
        return null === VV ? 0 : Math.min(this.now() - VV.at, VV.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const VV = this.timeoutMs - this.counted;
        if (VV <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const XV = Math.min(VV, 5e3);
        this.step = {
          at: this.now(),
          ms: XV
        }, this.arm(XV, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(VV, XV) {
        this.timer = setTimeout((() => {
          this.timer = null, XV()
        }), VV)
      }
    }
  },
  42771: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV
    });
    var tV = PV(411),
      pV = PV(1232);
    const fV = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      IV = new Set(["creativeFlat", "skyGrid"]);

    function SV(VV) {
      const XV = (0, tV.bc)(VV);
      return "greenville" === XV ? !(0, tV.Vb)(VV) : "classic" !== XV ? fV.has(XV) : !(0, pV.k)(VV) && !IV.has((0, tV.Vb)(VV))
    }
  },
  40618: (VV, XV, PV) => {
    function tV(VV) {
      return "string" !== typeof VV || 2 !== VV.length && ":" !== VV[2] ? null : VV[0] + VV[1]
    }
    PV.d(XV, {
      C: () => nV,
      b: () => eV,
      c: () => KV,
      e: () => OV,
      i: () => WV,
      k: () => SV,
      o: () => IV,
      q: () => fV,
      t: () => rV,
      u: () => FV,
      w: () => gV,
      z: () => sV
    });
    const pV = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function fV(VV) {
      if (function(VV) {
          for (let XV = 0; XV < pV.length; XV++)
            if (VV === pV[XV]) return !0;
          return !1
        }(VV)) return !1;
      const XV = tV(VV);
      return "op" === XV || "ep" === XV || "wi" === XV || "pp" === XV || "fp:call" === VV || "fp:t" === VV
    }

    function IV(VV) {
      return "fp" === tV(VV) && !fV(VV)
    }

    function SV(VV) {
      if ("string" !== typeof VV) return !1;
      return "o" === VV[0] && "p" === VV[1] && (2 === VV.length || ":" === VV[2]) || "fp:call" === VV || "2" === VV || "t" === VV || "a" === VV
    }

    function gV(VV, XV) {
      return `~${function(VV){return VV.length<2?VV:":"===VV[1]?VV[0]:VV[0]+VV[1]}(XV)}~${VV}`
    }
    const jV = 200;

    function ZV(VV) {
      let XV = VV.length - 1;
      for (let PV = 0; PV < 2; PV++) {
        const PV = XV;
        for (; XV >= 0 && VV[XV] >= "0" && VV[XV] <= "9";) XV--;
        if (XV < 0 || XV === PV || ":" !== VV[XV]) return -1;
        XV--
      }
      return XV + 1
    }

    function cV(VV) {
      return "unknown" === VV || ZV(VV) >= 0
    }

    function bV(VV, XV) {
      return VV[XV] >= "\ud800" && VV[XV] <= "\udbff" && XV + 1 < VV.length && VV[XV + 1] >= "\udc00" && VV[XV + 1] <= "\udfff" ? 2 : 1
    }

    function kV(VV, XV, PV) {
      return 2 === PV ? 4 : VV[XV] <= "\x7f" ? 1 : VV[XV] <= "\u07ff" ? 2 : 3
    }

    function LV(VV, XV, PV) {
      let tV = 0;
      for (; tV < XV;) {
        const XV = bV(VV, tV),
          pV = kV(VV, tV, XV);
        if (pV > PV) break;
        PV -= pV, tV += XV
      }
      return tV
    }

    function TV(VV, XV) {
      let PV = XV + 8;
      if (XV < VV.length && "-" === VV[XV]) PV = XV + 1;
      else
        for (let tV = XV; tV < PV; tV++)
          if (tV >= VV.length || !(VV[tV] >= "0" && VV[tV] <= "9" || VV[tV] >= "a" && VV[tV] <= "f")) return -1;
      return PV < VV.length && " " === VV[PV] ? PV + 1 : -1
    }

    function wV(VV, XV) {
      const PV = TV(VV, XV),
        tV = PV < 0 ? -1 : TV(VV, PV);
      return tV < 0 ? null : {
        script: PV,
        where: tV
      }
    }

    function nV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof VV) return "t";
      const PV = wV(VV, 0);
      if (null === PV || VV.length - PV.where > jV) return "t";
      let tV = "";
      for (let jV = PV.where; jV < VV.length; jV++) tV += VV[jV];
      if (!cV(tV)) return "t";
      let pV = 2;
      for (let jV = 0; jV < VV.length;) {
        const XV = bV(VV, jV);
        pV += kV(VV, jV, XV), jV += XV
      }
      if (pV <= XV) return `t ${VV}`;
      const fV = ZV(VV),
        IV = XV - 2 - (VV.length - fV);
      if (IV < PV.where) return "t";
      const SV = LV(VV, fV, IV);
      let gV = "t ";
      for (let jV = 0; jV < SV; jV++) gV += VV[jV];
      for (let jV = fV; jV < VV.length; jV++) gV += VV[jV];
      return gV
    }
    const eV = 62;

    function sV(VV) {
      let XV = "so:";
      const PV = LV(VV, VV.length, eV - XV.length);
      for (let tV = 0; tV < PV; tV++) XV += VV[tV];
      return XV
    }
    const YV = "BABYLON ",
      UV = "DECODE ",
      CV = "BABYLON@ ",
      lV = "BABYLON~ ",
      EV = "BABYLON~@ ";

    function OV(VV) {
      return sV(YV + VV)
    }

    function FV(VV) {
      return sV(lV + VV)
    }

    function KV(VV, XV) {
      return sV(CV + VV + " " + XV)
    }

    function rV(VV, XV) {
      return sV(EV + VV + " " + XV)
    }

    function WV(VV) {
      return sV(UV + VV)
    }
  },
  44009: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    const tV = {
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
  41710: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    var tV = PV(2732);
    const pV = ["none", "idle", "now"];

    function fV() {
      const VV = () => (0, tV.C)();
      return {
        memoryBytes: () => (0, tV.u)().buffer.byteLength,
        reserveUpFront: XV => VV().vc(XV),
        reserveAhead: XV => VV().ac(XV),
        setCeiling: XV => {
          VV().Dc(XV)
        },
        lowWater: () => pV[VV().ec()] ?? "none",
        stats: () => function(VV) {
          const XV = new Uint32Array((0, tV.u)().buffer, VV, 17),
            PV = VV => XV[VV] ?? 0,
            pV = VV => ({
              upFront: PV(VV),
              ahead: PV(VV + 1),
              onDemandInFrame: PV(VV + 2),
              onDemand: PV(VV + 3)
            });
          return {
            memoryBytes: PV(0),
            initialBytes: PV(1),
            liveBytes: PV(2),
            peakLiveBytes: PV(3),
            headroomBytes: PV(4),
            unusedBytes: PV(5),
            ceilingBytes: PV(6),
            reservesRefused: PV(7),
            grows: pV(8),
            grownBytes: pV(12),
            allocationsRefused: PV(16)
          }
        }(VV().Bc()),
        takeBallast: () => VV().Qc(),
        takePressure: () => VV().oc()
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);