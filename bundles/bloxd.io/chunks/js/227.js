export const id = 227;
export const ids = [227];
export const modules = {
  37636: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      capturePreviewPicture: () => pJ,
      holdPreviewsLow: () => WJ.d,
      openLiveFigure: () => gJ,
      rasterNametag: () => wJ
    });
    var eJ = cJ(1266),
      sJ = cJ(3696),
      nJ = cJ(35509),
      WJ = cJ(37642),
      PJ = cJ(37647),
      xJ = cJ(37656),
      FJ = cJ(37758),
      iJ = cJ(4787);
    const hJ = 480,
      SJ = 16,
      RJ = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: WJ.w
      },
      CJ = 30,
      tJ = 1e4;

    function gJ(JJ, ZJ, cJ, xJ) {
      const FJ = nJ.f.openCharacter(JJ, "player");
      let iJ = !1,
        hJ = !1,
        CJ = null;
      const gJ = async () => {
        const JJ = FJ.dev.canvas(),
          ZJ = await (eJ = () => JJ.isConnected && function(JJ) {
            const {
              x: ZJ,
              width: cJ
            } = qJ(JJ);
            if (0 === cJ || 0 === JJ.height) return !1;
            if (jJ ??= document.createElement("canvas").getContext("2d", {
                willReadFrequently: !0
              }), null === jJ) return !1;
            const eJ = jJ.canvas;
            eJ.height = Math.min(JJ.height, SJ), eJ.width = Math.max(1, Math.round(cJ * eJ.height / JJ.height));
            const sJ = jJ;
            return sJ.imageSmoothingQuality = "high", sJ.drawImage(JJ, ZJ, 0, cJ, JJ.height, 0, 0, eJ.width, eJ.height), IJ(sJ.getImageData(0, 0, eJ.width, eJ.height).data)
          }(JJ), sJ = WJ.c, nJ = () => !iJ && FJ.isReady(), PJ = RJ, new Promise((JJ => {
            let ZJ = Number.NEGATIVE_INFINITY;
            const cJ = () => {
              sJ((() => {
                try {
                  if (!nJ()) return void JJ(!1);
                  if (PJ.skip()) return void JJ(!0);
                  const sJ = PJ.now();
                  if (sJ - ZJ >= PJ.minGapMs && (ZJ = sJ, eJ())) return void JJ(!0);
                  cJ()
                } catch (sJ) {
                  console.warn("[loading-character] couldn't read a figure's frame", sJ), JJ(!1)
                }
              }))
            };
            cJ()
          })));
        var eJ, sJ, nJ, PJ;
        return !ZJ || iJ || hJ || (hJ = !0, cJ(!0)), ZJ
      };
      return FJ.ready.then((() => {
        if (iJ) return !1;
        for (const WJ of eJ.p) {
          var JJ;
          FJ.setCosmetic(WJ, null !== (JJ = ZJ.cosmetics[WJ]) && void 0 !== JJ ? JJ : (0, sJ.b)(WJ))
        }
        const cJ = Promise.all(eJ.p.map((JJ => FJ.untilDrawn(JJ)))).then((() => !0)),
          nJ = new Promise((JJ => {
            setTimeout((() => {
              (0, WJ.c)((() => {
                JJ(!1)
              }))
            }), tJ)
          }));
        return Promise.race([cJ, nJ])
      })).then((async JJ => {
        if (!iJ && FJ.isReady() && await gJ() && JJ) return pJ(FJ.dev.canvas(), (() => !iJ && FJ.isReady())).then((JJ => {
          null === JJ || iJ || xJ(JJ)
        }))
      })).catch((JJ => {
        console.warn("[loading-character] a figure couldn't draw", JJ)
      })), {
        resize: (JJ, ZJ) => {
          const eJ = (0, PJ.d)(JJ, ZJ, window.devicePixelRatio),
            sJ = null !== CJ && (CJ[0] !== eJ[0] || CJ[1] !== eJ[1]);
          CJ = eJ, FJ.resize(JJ, ZJ), sJ && hJ && (hJ = !1, cJ(!1), gJ())
        },
        close: () => {
          iJ = !0, FJ.close()
        }
      }
    }

    function pJ(JJ, ZJ) {
      return new Promise((cJ => {
        const eJ = sJ => {
          (0, WJ.c)((() => {
            if (!ZJ()) return void cJ(null);
            const nJ = JJ.isConnected ? function(JJ) {
              let {
                canvas: ZJ,
                x: cJ,
                width: eJ
              } = JJ;
              if (0 === eJ || 0 === ZJ.height) return null;
              const sJ = Math.min(1, hJ / ZJ.height),
                nJ = document.createElement("canvas");
              nJ.width = Math.max(1, Math.round(eJ * sJ)), nJ.height = Math.max(1, Math.round(ZJ.height * sJ));
              const WJ = nJ.getContext("2d", {
                willReadFrequently: !0
              });
              if (!WJ) return null;
              if (WJ.drawImage(ZJ, cJ, 0, eJ, ZJ.height, 0, 0, nJ.width, nJ.height), !IJ(WJ.getImageData(0, 0, nJ.width, nJ.height).data)) return null;
              return nJ.toDataURL("image/webp", .85)
            }(qJ(JJ)) : null;
            null !== nJ || sJ <= 1 || !JJ.isConnected ? cJ(nJ) : eJ(sJ - 1)
          }))
        };
        eJ(CJ)
      }))
    }

    function qJ(JJ) {
      const ZJ = Math.min(JJ.width, Math.round(JJ.height * iJ.e));
      return {
        canvas: JJ,
        x: Math.round((JJ.width - ZJ) / 2),
        width: ZJ
      }
    }
    let jJ = null;

    function IJ(JJ) {
      for (let ZJ = 3; ZJ < JJ.length; ZJ += 4)
        if (0 !== JJ[ZJ]) return !0;
      return !1
    }
    async function wJ(JJ) {
      var ZJ;
      await FJ.i.load();
      const cJ = {
          name: JJ.name,
          info: null,
          colour: null !== (ZJ = JJ.nameColour) && void 0 !== ZJ ? ZJ : "default",
          ranks: JJ.ranks,
          effects: [],
          health: null,
          NW: null,
          hideNameSeed: null,
          player: !JJ.isYou
        },
        eJ = document.createElement("canvas"),
        [sJ, nJ] = (0, xJ.i)((0, xJ.l)(xJ.e.Nametag, cJ), eJ, !0);
      return 0 === sJ || 0 === nJ ? null : {
        src: eJ.toDataURL("image/png"),
        width: sJ,
        height: nJ
      }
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
  35509: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ.b,
      e: () => eJ.d,
      f: () => eJ.h
    });
    var eJ = cJ(35516);
    class sJ {
      constructor(JJ) {
        this.load = JJ, this.loaded = null, this.loading = null
      }
      run(JJ) {
        return null !== this.loaded ? JJ(this.loaded) : (this.loading ??= this.load().then((JJ => (this.loaded = JJ, JJ)), (JJ => {
          throw this.loading = null, JJ
        })), this.loading.then(JJ))
      }
    }
    class nJ {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new sJ((() => Promise.all([cJ.e(85), cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(113), cJ.e(291), cJ.e(89), cJ.e(86), cJ.e(288), cJ.e(87), cJ.e(88), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(312), cJ.e(261), cJ.e(279), cJ.e(293), cJ.e(296), cJ.e(91), cJ.e(253), cJ.e(267), cJ.e(112), cJ.e(124), cJ.e(258), cJ.e(142), cJ.e(90), cJ.e(122), cJ.e(311)]).then((() => cJ(43051))))), this.characterScene = new sJ((() => Promise.all([cJ.e(85), cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(113), cJ.e(291), cJ.e(89), cJ.e(86), cJ.e(288), cJ.e(87), cJ.e(88), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(312), cJ.e(177), cJ.e(261), cJ.e(279), cJ.e(293), cJ.e(296), cJ.e(91), cJ.e(225), cJ.e(253), cJ.e(267), cJ.e(112), cJ.e(124), cJ.e(258), cJ.e(142), cJ.e(90), cJ.e(122), cJ.e(280), cJ.e(184)]).then((() => cJ(43166)))))
      }
      openMob(JJ) {
        return this.mobScene.run((ZJ => ZJ.openMobPreview(JJ)))
      }
      openPet(JJ) {
        return this.mobScene.run((ZJ => ZJ.openPetPreview(JJ)))
      }
      openMobLineup(JJ) {
        return this.mobScene.run((ZJ => ZJ.openMobLineupPreview(JJ)))
      }
      openCharacter(JJ, ZJ) {
        return this.characterScene.run((cJ => cJ.openCharacterPreview(JJ, ZJ)))
      }
    }
    eJ.h.setDefaultHost((() => new nJ))
  },
  37665: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(JJ, ZJ).getContext("2d", cJ);
      const eJ = document.createElement("canvas");
      return eJ.width = JJ, eJ.height = ZJ, eJ.getContext("2d", cJ)
    }

    function sJ(JJ, ZJ) {
      return JJ.getContext("2d", ZJ)
    }
    cJ.d(ZJ, {
      b: () => sJ,
      c: () => eJ
    })
  },
  37647: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ
    });
    const eJ = 4e5,
      sJ = 2;

    function nJ(JJ, ZJ, cJ) {
      let [nJ, WJ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [JJ, ZJ], PJ = Math.min(Number.isFinite(cJ) && cJ > 0 ? cJ : 1, sJ);
      const xJ = Math.max(0, nJ, JJ) * Math.max(0, WJ, ZJ) * PJ * PJ;
      return xJ > eJ && (PJ *= Math.sqrt(eJ / xJ)), [Math.max(1, Math.floor(Math.max(0, JJ) * PJ)), Math.max(1, Math.floor(Math.max(0, ZJ) * PJ))]
    }
  },
  37642: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => gJ,
      d: () => iJ,
      h: () => RJ,
      j: () => hJ,
      m: () => pJ,
      q: () => CJ,
      u: () => tJ,
      w: () => SJ
    });
    const eJ = 30,
      sJ = 4;
    let nJ = 0,
      WJ = !1,
      PJ = !1,
      xJ = Number.NEGATIVE_INFINITY,
      FJ = [];

    function iJ() {
      0 === nJ && (WJ = !1, PJ = !1), nJ++;
      let JJ = !1;
      return () => {
        JJ || (JJ = !0, nJ--)
      }
    }

    function hJ(JJ) {
      JJ && (PJ = !0)
    }

    function SJ() {
      return PJ
    }

    function RJ(JJ) {
      WJ = JJ
    }

    function CJ() {
      return nJ > 0
    }

    function tJ(JJ) {
      return !(nJ > 0 && (WJ || JJ - xJ < 1e3 / eJ - sJ)) && (xJ = JJ, !0)
    }

    function gJ(JJ) {
      return FJ.push(JJ), () => {
        FJ = FJ.filter((ZJ => ZJ !== JJ))
      }
    }

    function pJ() {
      if (0 === FJ.length) return;
      const JJ = FJ;
      FJ = [];
      for (const cJ of JJ) try {
        cJ()
      } catch (ZJ) {
        console.warn("[bloxd-previews] an after-draw callback threw", ZJ)
      }
    }
  },
  37780: (JJ, ZJ, cJ) => {
    function eJ() {
      return cJ(37786)
    }

    function sJ() {
      return cJ(37790)
    }

    function nJ(JJ) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(JJ)
    }
    cJ.d(ZJ, {
      b: () => nJ,
      c: () => eJ,
      e: () => sJ
    })
  },
  37786: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  37790: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);