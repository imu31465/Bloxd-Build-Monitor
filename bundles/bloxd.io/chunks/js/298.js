export const id = 298;
export const ids = [298];
export const modules = {
  41204: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => UO,
      f: () => sO,
      g: () => RO
    });
    var TO = MO(41194),
      SO = MO(6402),
      HO = MO(41211),
      IO = MO(6408);
    const uO = new(MO(41217).b)(new URL(MO.p + MO.u(44), MO.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var kO = MO(1093),
      aO = MO(96);
    const QO = 3e4,
      LO = 1e4;
    let gO = null,
      zO = !1,
      EO = 0;
    const PO = new Map;
    const xO = !1;

    function XO() {
      return !zO && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, aO.isWebKit)()
    }

    function pO(OO) {
      var DO;
      zO || console.warn(`[loading-character] pictures are taken on the page, as their worker ${OO}`), zO = !0, null === (DO = gO) || void 0 === DO || DO.then((OO => {
        OO.terminate()
      }), (() => {})), gO = null;
      for (const MO of PO.values()) MO("failed");
      PO.clear()
    }

    function wO() {
      return gO ??= (async () => {
        const OO = await async function() {
          return await uO.ready(), uO.start()
        }(), DO = new Promise(((DO, MO) => {
          OO.onmessage = MO => {
            var TO;
            let {
              data: SO
            } = MO;
            "started" !== SO.type ? "failed" !== SO.type ? (null === (TO = PO.get(SO.id)) || void 0 === TO || TO(SO.url), PO.delete(SO.id)) : pO(`failed a picture (${SO.message})`) : DO(OO)
          }, OO.onerror = OO => {
            OO.preventDefault();
            const DO = OO.message || "its script did not load or run";
            pO(`stopped (${DO})`), MO(new Error(DO))
          }
        }));
        return (0, kO.k)(DO, QO, `did not start in ${QO/1e3} s`).catch((DO => {
          throw OO.terminate(), DO
        }))
      })(), gO
    }
    const CO = 480,
      ZO = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function KO(OO, DO) {
      try {
        performance.measure(OO, {
          start: DO,
          end: performance.now()
        })
      } catch {}
    }

    function UO(OO) {
      const DO = Math.min(OO.width, Math.round(OO.height * SO.c));
      return {
        canvas: OO,
        x: Math.round((OO.width - DO) / 2),
        width: DO,
        y: 0,
        height: OO.height
      }
    }

    function sO(OO, DO, MO, SO) {
      return new Promise((HO => {
        let uO = !1;
        const QO = SO => {
          (0, TO.d)((() => {
            if (!DO() || !OO.isConnected) return void HO();
            const TO = UO(OO),
              gO = AO(TO);
            if (null === gO) return void HO();
            if ("LL" === MO.wanted(gO.height)) return MO.LL(), void HO();
            const CO = (0, IO.s)(),
              sO = () => {
                SO > 1 && DO() ? QO(SO - 1) : HO()
              },
              jO = OO => {
                const DO = performance.now();
                MO.taken(OO, gO.height, CO), KO(ZO.keep, DO)
              },
              eO = performance.now(),
              yO = !uO && xO && XO() ? function(OO, DO) {
                const {
                  canvas: MO,
                  x: TO,
                  width: SO
                } = OO;
                try {
                  if ((0, aO.isBlink)()) {
                    const OO = {
                      resizeWidth: DO.width,
                      resizeHeight: DO.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(MO, TO, 0, SO, MO.height, OO).then((OO => ({
                      bitmap: OO,
                      crop: {
                        x: 0,
                        width: OO.width
                      }
                    })))
                  }
                  return createImageBitmap(MO).then((OO => ({
                    bitmap: OO,
                    crop: {
                      x: TO,
                      width: SO
                    }
                  })))
                } catch {
                  return null
                }
              }(TO, gO) : null;
            if (null === yO) {
              const OO = RO(TO);
              return KO(ZO.page, eO), null === OO ? void sO() : (jO(OO), void HO())
            }
            KO(ZO.snapshot, eO);
            (async () => {
              let OO;
              try {
                OO = await yO
              } catch {
                return uO = !0, void sO()
              }
              const DO = await async function(OO, DO, MO, TO) {
                let SO = null;
                if (!zO) try {
                  SO = await wO()
                } catch (QO) {
                  pO(`did not start (${String(QO)})`)
                }
                if (null === SO || zO) return OO.close(), "failed";
                const HO = ++EO,
                  IO = new Promise((OO => {
                    PO.set(HO, OO)
                  })),
                  uO = {
                    type: "picture",
                    id: HO,
                    bitmap: OO,
                    crop: DO,
                    width: MO,
                    height: TO
                  };
                try {
                  SO.postMessage(uO, [OO])
                } catch (QO) {
                  return PO.delete(HO), OO.close(), pO(`refused a picture (${String(QO)})`), "failed"
                }
                const aO = `did not answer in ${LO/1e3} s`;
                return (0, kO.k)(IO, LO, aO).catch((() => (pO(aO), "failed")))
              }(OO.bitmap, OO.crop, gO.width, gO.height).catch((() => "failed"));
              KO(ZO.worker, eO), null !== DO && "failed" !== DO ? (jO(DO), HO()) : sO()
            })()
          }))
        };
        QO(SO)
      }))
    }

    function AO(OO) {
      let {
        width: DO,
        height: MO
      } = OO;
      if (DO <= 0 || MO <= 0) return null;
      const TO = Math.min(1, CO / MO);
      return {
        width: Math.max(1, Math.round(DO * TO)),
        height: Math.max(1, Math.round(MO * TO))
      }
    }

    function RO(OO) {
      const DO = AO(OO);
      if (null === DO) return null;
      const {
        canvas: MO,
        x: TO,
        width: SO,
        y: IO,
        height: uO
      } = OO, kO = document.createElement("canvas");
      kO.width = DO.width, kO.height = DO.height;
      const aO = kO.getContext("2d", {
        willReadFrequently: !0
      });
      return aO ? (aO.drawImage(MO, TO, IO, SO, uO, 0, 0, kO.width, kO.height), (0, HO.d)(aO.getImageData(0, 0, kO.width, kO.height).data) ? kO.toDataURL("image/webp", .85) : null) : null
    }
  },
  41211: (OO, DO, MO) => {
    function TO(OO) {
      for (let DO = 3; DO < OO.length; DO += 4)
        if (0 !== OO[DO]) return !0;
      return !1
    }
    MO.d(DO, {
      d: () => TO
    })
  },
  39049: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      e: () => QO
    });
    var TO = MO(2048),
      SO = MO(4811),
      HO = MO(4823);

    function IO(OO) {
      var DO;
      return {
        ...SO.e.store,
        yaw: SO.e.store.yaw + (null !== (DO = TO.e[OO].previewYaw) && void 0 !== DO ? DO : 0)
      }
    }

    function uO(OO, DO) {
      OO instanceof Promise ? OO.then(DO).catch((OO => {
        console.error("Couldn't open the preview", OO)
      })) : DO(OO)
    }
    class kO {
      constructor(OO) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uO(OO, (OO => {
          this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
        }))
      }
      show(OO) {
        var DO;
        this.view = OO, null === (DO = this.opened) || void 0 === DO || DO.show(OO)
      }
      resize(OO, DO) {
        var MO;
        this.size = {
          width: OO,
          height: DO
        }, null === (MO = this.opened) || void 0 === MO || MO.resize(OO, DO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    class aO {
      constructor(OO) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(OO).then((OO => OO.ready)), uO(OO, (OO => {
          if (this.closed) OO.close();
          else {
            this.opened = OO, null !== this.size && OO.resize(...this.size);
            for (const [DO, MO] of this.cosmetics) OO.setCosmetic(DO, MO);
            null !== this.armour && OO.setArmour(this.armour), this.still && OO.setStill(!0), this.parked && OO.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var OO, DO;
        return null !== (OO = null === (DO = this.opened) || void 0 === DO ? void 0 : DO.isReady()) && void 0 !== OO && OO
      }
      setCosmetic(OO, DO) {
        var MO;
        this.cosmetics.set(OO, DO), null === (MO = this.opened) || void 0 === MO || MO.setCosmetic(OO, DO)
      }
      setNametag(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setNametag(OO)
      }
      playEmote(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.playEmote(OO)
      }
      setArmour(OO) {
        var DO;
        this.armour = OO, null === (DO = this.opened) || void 0 === DO || DO.setArmour(OO)
      }
      setParked(OO) {
        var DO;
        this.parked = OO, null === (DO = this.opened) || void 0 === DO || DO.setParked(OO)
      }
      setStill(OO) {
        var DO;
        this.still = OO, null === (DO = this.opened) || void 0 === DO || DO.setStill(OO)
      }
      setOrbit(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setOrbit(OO)
      }
      resetCamera() {
        var OO;
        null === (OO = this.opened) || void 0 === OO || OO.resetCamera()
      }
      setZoom(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setZoom(OO)
      }
      async untilDrawn(OO) {
        var DO;
        await this.ready, await (null === (DO = this.opened) || void 0 === DO ? void 0 : DO.untilDrawn(OO))
      }
      drawWaitState() {
        var OO, DO, MO;
        return null === this.opened ? {
          opened: "false"
        } : null !== (OO = null === (DO = (MO = this.opened).drawWaitState) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : {}
      }
      cantDraw() {
        var OO, DO, MO;
        return null !== (OO = null === (DO = this.opened) || void 0 === DO || null === (MO = DO.cantDraw) || void 0 === MO ? void 0 : MO.call(DO)) && void 0 !== OO && OO
      }
      resize() {
        for (var OO, DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        this.size = MO, null === (OO = this.opened) || void 0 === OO || OO.resize(...MO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    const QO = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(OO) {
        this.host = OO
      }
      setDefaultHost(OO) {
        this.makeDefault = OO
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(OO) {
        return new kO(this.current().openMob(OO))
      }
      openPet(OO) {
        return new kO(this.current().openPet(OO))
      }
      openMobLineup(OO) {
        return new kO(this.current().openMobLineup(OO))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(OO, DO) {
        return new aO(this.current().openCharacter(OO, DO))
      }
    };
    (0, HO.e)((() => QO.client()))
  },
  39046: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO.b,
      h: () => IO,
      i: () => TO.e
    });
    var TO = MO(39049);
    class SO {
      constructor(OO) {
        this.load = OO, this.loaded = null, this.loading = null
      }
      run(OO) {
        return null !== this.loaded ? OO(this.loaded) : (this.loading ??= this.load().then((OO => (this.loaded = OO, OO)), (OO => {
          throw this.loading = null, OO
        })), this.loading.then(OO))
      }
    }
    class HO {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new SO((() => Promise.all([MO.e(104), MO.e(139), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(364), MO.e(341), MO.e(340), MO.e(110), MO.e(262), MO.e(137), MO.e(328), MO.e(227), MO.e(178), MO.e(169), MO.e(363), MO.e(361), MO.e(109), MO.e(362), MO.e(127), MO.e(177)]).then((() => MO(44725))))), this.characterScene = new SO((() => Promise.all([MO.e(104), MO.e(139), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(219), MO.e(364), MO.e(341), MO.e(340), MO.e(110), MO.e(262), MO.e(296), MO.e(137), MO.e(328), MO.e(227), MO.e(132), MO.e(178), MO.e(169), MO.e(363), MO.e(361), MO.e(109), MO.e(362), MO.e(127), MO.e(226)]).then((() => MO(45725)))))
      }
      openMob(OO) {
        return this.mobScene.run((DO => DO.openMobPreview(OO)))
      }
      openPet(OO) {
        return this.mobScene.run((DO => DO.openPetPreview(OO)))
      }
      openMobLineup(OO) {
        return this.mobScene.run((DO => DO.openMobLineupPreview(OO)))
      }
      openCharacter(OO, DO) {
        return this.characterScene.run((MO => MO.openCharacterPreview(OO, DO)))
      }
    }

    function IO(OO) {
      return TO.e.openMobLineup(OO)
    }
    TO.e.setDefaultHost((() => new HO))
  },
  41194: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => KO,
      E: () => sO,
      d: () => YO,
      f: () => wO,
      j: () => iO,
      k: () => AO,
      o: () => ZO,
      p: () => UO,
      r: () => CO,
      u: () => WO,
      x: () => RO,
      z: () => jO
    });
    var TO = MO(7162);
    const SO = 30,
      HO = 4,
      IO = 10,
      uO = 5,
      kO = 3;
    let aO = 0,
      QO = [],
      LO = !1,
      gO = !1,
      zO = null,
      EO = !1,
      PO = Number.NEGATIVE_INFINITY,
      xO = [],
      XO = [],
      pO = [];

    function wO() {
      0 === aO && (LO = !1, gO = !1, zO = null, EO = !1), aO++;
      let OO = !1;
      return () => {
        OO || (OO = !0, aO--)
      }
    }

    function CO() {
      var OO;
      let DO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SO,
        MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      aO + QO.length === 0 && (LO = !1);
      const TO = {
        fps: DO,
        costAware: null !== (OO = MO.costAware) && void 0 !== OO && OO
      };
      return TO.costAware && !QO.some(eO) && (XO = []), QO.push(TO), () => {
        const OO = QO.indexOf(TO);
        OO >= 0 && QO.splice(OO, 1)
      }
    }

    function ZO(OO) {
      OO && !gO && (gO = !0, zO = performance.now())
    }

    function KO() {
      return zO
    }

    function UO(OO) {
      EO = OO
    }

    function sO() {
      return EO
    }

    function AO(OO) {
      LO = OO
    }

    function RO() {
      return aO > 0
    }

    function jO(OO) {
      if ((0, TO.b)(OO), aO + QO.length > 0) {
        const DO = yO() ? XO.length < kO ? 0 : Math.min(...XO) : 0;
        if (LO || OO - PO < function(OO, DO) {
            return Math.max(1e3 / OO, IO * DO)
          }(Math.min(aO > 0 ? SO : 1 / 0, ...QO.map((OO => OO.fps))), DO) - HO) return !1
      }
      return PO = OO, !0
    }

    function eO(OO) {
      return OO.costAware
    }

    function yO() {
      return 0 === aO && QO.length > 0 && QO.every(eO)
    }

    function iO() {
      const OO = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return pO.push(OO), () => (pO = pO.filter((DO => DO !== OO)), OO)
    }

    function YO(OO) {
      return xO.push(OO), () => {
        xO = xO.filter((DO => DO !== OO))
      }
    }

    function WO(OO) {
      yO() && (XO.push(OO), XO.length > uO && XO.shift());
      for (const TO of pO) TO.draws++, TO.costMs += OO, TO.maxMs = Math.max(TO.maxMs, OO);
      if (0 === xO.length) return;
      const DO = xO;
      xO = [];
      for (const TO of DO) try {
        TO()
      } catch (MO) {
        console.warn("[bloxd-previews] an after-draw callback threw", MO)
      }
    }
  },
  41217: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO
    });
    const TO = {
      wait: function(OO) {
        return new Promise((DO => {
          setTimeout(DO, OO)
        }))
      },
      stallMs: 2e4
    };
    class SO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO;
        this.url = OO, this.options = DO, this.timing = MO, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = OO
      }
      ready() {
        if (null === this.fetched) {
          const OO = new AbortController;
          this.fetchAbort = OO, this.fetched = this.fetchWithRetries(OO.signal).then((DO => (this.fetchAbort === OO && (this.fetchAbort = null), DO)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(OO) {
        for (let DO = 0;; DO++) {
          const MO = new URL(this.url);
          if (DO > 0 && MO.searchParams.set("cache-bust", `${Date.now()}-${DO}`), await this.fetchWhole(MO, OO)) return this.scriptUrl = MO, !0;
          if (DO >= 3 || OO.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** DO), OO.aborted) return !1
        }
      }
      async fetchWhole(OO, DO) {
        const MO = new AbortController;
        let TO;
        const SO = () => {
            clearTimeout(TO), TO = setTimeout((() => {
              MO.abort()
            }), this.timing.stallMs)
          },
          HO = () => {
            MO.abort()
          };
        DO.addEventListener("abort", HO, {
          once: !0
        }), SO();
        try {
          var IO;
          const DO = await fetch(OO, {
            signal: MO.signal
          });
          if (!DO.ok) return !1;
          const TO = null === (IO = DO.body) || void 0 === IO ? void 0 : IO.getReader();
          if (!TO) return !1;
          for (;;) {
            const {
              done: OO
            } = await TO.read();
            if (OO) return !0;
            SO()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(TO), DO.removeEventListener("abort", HO)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);