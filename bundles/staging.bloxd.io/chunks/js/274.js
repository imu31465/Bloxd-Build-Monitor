export const id = 274;
export const ids = [274];
export const modules = {
  40483: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => fO,
      i: () => GO,
      m: () => vO
    });
    var kO = EO(40471),
      LO = EO(5993),
      zO = EO(40492),
      nO = EO(6004);
    const dO = new(EO(40500).b)(new URL(EO.p + EO.u(44), EO.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var BO = EO(1056),
      HO = EO(92);
    const QO = 3e4,
      hO = 1e4;
    let VO = null,
      tO = !1,
      gO = 0;
    const wO = new Map;
    const bO = !1;

    function DO() {
      return !tO && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, HO.isWebKit)()
    }

    function UO(OO) {
      var yO;
      tO || console.warn(`[loading-character] pictures are taken on the page, as their worker ${OO}`), tO = !0, null === (yO = VO) || void 0 === yO || yO.then((OO => {
        OO.terminate()
      }), (() => {})), VO = null;
      for (const EO of wO.values()) EO("failed");
      wO.clear()
    }

    function RO() {
      return VO ??= (async () => {
        const OO = await async function() {
          return await dO.ready(), dO.start()
        }(), yO = new Promise(((yO, EO) => {
          OO.onmessage = EO => {
            var kO;
            let {
              data: LO
            } = EO;
            "started" !== LO.type ? "failed" !== LO.type ? (null === (kO = wO.get(LO.id)) || void 0 === kO || kO(LO.url), wO.delete(LO.id)) : UO(`failed a picture (${LO.message})`) : yO(OO)
          }, OO.onerror = OO => {
            OO.preventDefault();
            const yO = OO.message || "its script did not load or run";
            UO(`stopped (${yO})`), EO(new Error(yO))
          }
        }));
        return (0, BO.l)(yO, QO, `did not start in ${QO/1e3} s`).catch((yO => {
          throw OO.terminate(), yO
        }))
      })(), VO
    }
    const KO = 480,
      cO = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function FO(OO, yO) {
      try {
        performance.measure(OO, {
          start: yO,
          end: performance.now()
        })
      } catch {}
    }

    function fO(OO) {
      const yO = Math.min(OO.width, Math.round(OO.height * LO.f));
      return {
        canvas: OO,
        x: Math.round((OO.width - yO) / 2),
        width: yO,
        y: 0,
        height: OO.height
      }
    }

    function GO(OO, yO, EO, LO) {
      return new Promise((zO => {
        let dO = !1;
        const QO = LO => {
          (0, kO.b)((() => {
            if (!yO() || !OO.isConnected) return void zO();
            const kO = fO(OO),
              VO = ZO(kO);
            if (null === VO) return void zO();
            if ("hh" === EO.wanted(VO.height)) return EO.hh(), void zO();
            const KO = (0, nO.w)(),
              GO = () => {
                LO > 1 && yO() ? QO(LO - 1) : zO()
              },
              JO = OO => {
                const yO = performance.now();
                EO.taken(OO, VO.height, KO), FO(cO.keep, yO)
              },
              pO = performance.now(),
              mO = !dO && bO && DO() ? function(OO, yO) {
                const {
                  canvas: EO,
                  x: kO,
                  width: LO
                } = OO;
                try {
                  if ((0, HO.isBlink)()) {
                    const OO = {
                      resizeWidth: yO.width,
                      resizeHeight: yO.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(EO, kO, 0, LO, EO.height, OO).then((OO => ({
                      bitmap: OO,
                      crop: {
                        x: 0,
                        width: OO.width
                      }
                    })))
                  }
                  return createImageBitmap(EO).then((OO => ({
                    bitmap: OO,
                    crop: {
                      x: kO,
                      width: LO
                    }
                  })))
                } catch {
                  return null
                }
              }(kO, VO) : null;
            if (null === mO) {
              const OO = vO(kO);
              return FO(cO.page, pO), null === OO ? void GO() : (JO(OO), void zO())
            }
            FO(cO.snapshot, pO);
            (async () => {
              let OO;
              try {
                OO = await mO
              } catch {
                return dO = !0, void GO()
              }
              const yO = await async function(OO, yO, EO, kO) {
                let LO = null;
                if (!tO) try {
                  LO = await RO()
                } catch (QO) {
                  UO(`did not start (${String(QO)})`)
                }
                if (null === LO || tO) return OO.close(), "failed";
                const zO = ++gO,
                  nO = new Promise((OO => {
                    wO.set(zO, OO)
                  })),
                  dO = {
                    type: "picture",
                    id: zO,
                    bitmap: OO,
                    crop: yO,
                    width: EO,
                    height: kO
                  };
                try {
                  LO.postMessage(dO, [OO])
                } catch (QO) {
                  return wO.delete(zO), OO.close(), UO(`refused a picture (${String(QO)})`), "failed"
                }
                const HO = `did not answer in ${hO/1e3} s`;
                return (0, BO.l)(nO, hO, HO).catch((() => (UO(HO), "failed")))
              }(OO.bitmap, OO.crop, VO.width, VO.height).catch((() => "failed"));
              FO(cO.worker, pO), null !== yO && "failed" !== yO ? (JO(yO), zO()) : GO()
            })()
          }))
        };
        QO(LO)
      }))
    }

    function ZO(OO) {
      let {
        width: yO,
        height: EO
      } = OO;
      if (yO <= 0 || EO <= 0) return null;
      const kO = Math.min(1, KO / EO);
      return {
        width: Math.max(1, Math.round(yO * kO)),
        height: Math.max(1, Math.round(EO * kO))
      }
    }

    function vO(OO) {
      const yO = ZO(OO);
      if (null === yO) return null;
      const {
        canvas: EO,
        x: kO,
        width: LO,
        y: nO,
        height: dO
      } = OO, BO = document.createElement("canvas");
      BO.width = yO.width, BO.height = yO.height;
      const HO = BO.getContext("2d", {
        willReadFrequently: !0
      });
      return HO ? (HO.drawImage(EO, kO, nO, LO, dO, 0, 0, BO.width, BO.height), (0, zO.e)(HO.getImageData(0, 0, BO.width, BO.height).data) ? BO.toDataURL("image/webp", .85) : null) : null
    }
  },
  40492: (OO, yO, EO) => {
    function kO(OO) {
      for (let yO = 3; yO < OO.length; yO += 4)
        if (0 !== OO[yO]) return !0;
      return !1
    }
    EO.d(yO, {
      e: () => kO
    })
  },
  38235: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO
    });
    const kO = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      LO = {
        ...kO,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zO = {
        player: kO,
        store: LO,
        showcase: {
          ...LO,
          target: [0, 1.9, 0]
        }
      }
  },
  38230: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      g: () => HO
    });
    var kO = EO(1877),
      LO = EO(38235);

    function zO(OO) {
      var yO;
      return {
        ...LO.d.store,
        yaw: LO.d.store.yaw + (null !== (yO = kO.b[OO].previewYaw) && void 0 !== yO ? yO : 0)
      }
    }

    function nO(OO, yO) {
      OO instanceof Promise ? OO.then(yO).catch((OO => {
        console.error("Couldn't open the preview", OO)
      })) : yO(OO)
    }
    class dO {
      constructor(OO) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nO(OO, (OO => {
          this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
        }))
      }
      show(OO) {
        var yO;
        this.view = OO, null === (yO = this.opened) || void 0 === yO || yO.show(OO)
      }
      resize(OO, yO) {
        var EO;
        this.size = {
          width: OO,
          height: yO
        }, null === (EO = this.opened) || void 0 === EO || EO.resize(OO, yO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    class BO {
      constructor(OO) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(OO).then((OO => OO.ready)), nO(OO, (OO => {
          if (this.closed) OO.close();
          else {
            this.opened = OO, null !== this.size && OO.resize(...this.size);
            for (const [yO, EO] of this.cosmetics) OO.setCosmetic(yO, EO);
            null !== this.armour && OO.setArmour(this.armour), this.still && OO.setStill(!0), this.parked && OO.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var OO, yO;
        return null !== (OO = null === (yO = this.opened) || void 0 === yO ? void 0 : yO.isReady()) && void 0 !== OO && OO
      }
      setCosmetic(OO, yO) {
        var EO;
        this.cosmetics.set(OO, yO), null === (EO = this.opened) || void 0 === EO || EO.setCosmetic(OO, yO)
      }
      setNametag(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setNametag(OO)
      }
      playEmote(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.playEmote(OO)
      }
      setArmour(OO) {
        var yO;
        this.armour = OO, null === (yO = this.opened) || void 0 === yO || yO.setArmour(OO)
      }
      setParked(OO) {
        var yO;
        this.parked = OO, null === (yO = this.opened) || void 0 === yO || yO.setParked(OO)
      }
      setStill(OO) {
        var yO;
        this.still = OO, null === (yO = this.opened) || void 0 === yO || yO.setStill(OO)
      }
      setOrbit(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setOrbit(OO)
      }
      resetCamera() {
        var OO;
        null === (OO = this.opened) || void 0 === OO || OO.resetCamera()
      }
      setZoom(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setZoom(OO)
      }
      async untilDrawn(OO) {
        var yO;
        await this.ready, await (null === (yO = this.opened) || void 0 === yO ? void 0 : yO.untilDrawn(OO))
      }
      resize() {
        for (var OO, yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        this.size = EO, null === (OO = this.opened) || void 0 === OO || OO.resize(...EO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    const HO = new class {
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
        return new dO(this.current().openMob(OO))
      }
      openPet(OO) {
        return new dO(this.current().openPet(OO))
      }
      openMobLineup(OO) {
        return new dO(this.current().openMobLineup(OO))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(OO, yO) {
        return new BO(this.current().openCharacter(OO, yO))
      }
    }
  },
  38226: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO.d,
      f: () => nO,
      h: () => kO.g
    });
    var kO = EO(38230);
    class LO {
      constructor(OO) {
        this.load = OO, this.loaded = null, this.loading = null
      }
      run(OO) {
        return null !== this.loaded ? OO(this.loaded) : (this.loading ??= this.load().then((OO => (this.loaded = OO, OO)), (OO => {
          throw this.loading = null, OO
        })), this.loading.then(OO))
      }
    }
    class zO {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new LO((() => Promise.all([EO.e(132), EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(344), EO.e(320), EO.e(319), EO.e(104), EO.e(241), EO.e(130), EO.e(308), EO.e(247), EO.e(155), EO.e(208), EO.e(103), EO.e(343), EO.e(121), EO.e(298)]).then((() => EO(43487))))), this.characterScene = new LO((() => Promise.all([EO.e(132), EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(199), EO.e(344), EO.e(320), EO.e(319), EO.e(104), EO.e(241), EO.e(273), EO.e(130), EO.e(308), EO.e(125), EO.e(247), EO.e(155), EO.e(208), EO.e(103), EO.e(343), EO.e(121), EO.e(206)]).then((() => EO(44444)))))
      }
      openMob(OO) {
        return this.mobScene.run((yO => yO.openMobPreview(OO)))
      }
      openPet(OO) {
        return this.mobScene.run((yO => yO.openPetPreview(OO)))
      }
      openMobLineup(OO) {
        return this.mobScene.run((yO => yO.openMobLineupPreview(OO)))
      }
      openCharacter(OO, yO) {
        return this.characterScene.run((EO => EO.openCharacterPreview(OO, yO)))
      }
    }

    function nO(OO) {
      return kO.g.openMobLineup(OO)
    }
    kO.g.setDefaultHost((() => new zO))
  },
  40471: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => RO,
      d: () => VO,
      g: () => bO,
      j: () => gO,
      n: () => tO,
      o: () => KO,
      s: () => DO,
      t: () => UO,
      x: () => wO
    });
    var kO = EO(6672);
    const LO = 30,
      zO = 4;
    let nO = 0,
      dO = [],
      BO = !1,
      HO = !1,
      QO = Number.NEGATIVE_INFINITY,
      hO = [];

    function VO() {
      0 === nO && (BO = !1, HO = !1), nO++;
      let OO = !1;
      return () => {
        OO || (OO = !0, nO--)
      }
    }

    function tO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LO;
      nO + dO.length === 0 && (BO = !1);
      const yO = {
        fps: OO
      };
      return dO.push(yO), () => {
        const OO = dO.indexOf(yO);
        OO >= 0 && dO.splice(OO, 1)
      }
    }

    function gO(OO) {
      OO && (HO = !0)
    }

    function wO() {
      return HO
    }

    function bO(OO) {
      BO = OO
    }

    function DO() {
      return nO > 0
    }

    function UO(OO) {
      return (0, kO.b)(OO), !(nO + dO.length > 0 && (BO || OO - QO < 1e3 / Math.min(nO > 0 ? LO : 1 / 0, ...dO.map((OO => OO.fps))) - zO)) && (QO = OO, !0)
    }

    function RO(OO) {
      return hO.push(OO), () => {
        hO = hO.filter((yO => yO !== OO))
      }
    }

    function KO() {
      if (0 === hO.length) return;
      const OO = hO;
      hO = [];
      for (const EO of OO) try {
        EO()
      } catch (yO) {
        console.warn("[bloxd-previews] an after-draw callback threw", yO)
      }
    }
  },
  40500: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO
    });
    const kO = {
      wait: function(OO) {
        return new Promise((yO => {
          setTimeout(yO, OO)
        }))
      },
      stallMs: 2e4
    };
    class LO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kO;
        this.url = OO, this.options = yO, this.timing = EO, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = OO
      }
      ready() {
        if (null === this.fetched) {
          const OO = new AbortController;
          this.fetchAbort = OO, this.fetched = this.fetchWithRetries(OO.signal).then((yO => (this.fetchAbort === OO && (this.fetchAbort = null), yO)))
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
        for (let yO = 0;; yO++) {
          const EO = new URL(this.url);
          if (yO > 0 && EO.searchParams.set("cache-bust", `${Date.now()}-${yO}`), await this.fetchWhole(EO, OO)) return this.scriptUrl = EO, !0;
          if (yO >= 3 || OO.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** yO), OO.aborted) return !1
        }
      }
      async fetchWhole(OO, yO) {
        const EO = new AbortController;
        let kO;
        const LO = () => {
            clearTimeout(kO), kO = setTimeout((() => {
              EO.abort()
            }), this.timing.stallMs)
          },
          zO = () => {
            EO.abort()
          };
        yO.addEventListener("abort", zO, {
          once: !0
        }), LO();
        try {
          var nO;
          const yO = await fetch(OO, {
            signal: EO.signal
          });
          if (!yO.ok) return !1;
          const kO = null === (nO = yO.body) || void 0 === nO ? void 0 : nO.getReader();
          if (!kO) return !1;
          for (;;) {
            const {
              done: OO
            } = await kO.read();
            if (OO) return !0;
            LO()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kO), yO.removeEventListener("abort", zO)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);