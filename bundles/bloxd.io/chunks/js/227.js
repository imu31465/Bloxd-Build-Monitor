export const id = 227;
export const ids = [227];
export const modules = {
  37620: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      capturePreviewPicture: () => bX,
      holdPreviewsLow: () => AX.i,
      openLiveFigure: () => eX,
      rasterNametag: () => jX
    });
    var fX = CX(1329),
      aX = CX(3643),
      nX = CX(35535),
      AX = CX(37624),
      oX = CX(37626),
      iX = CX(37628),
      LX = CX(37726),
      cX = CX(4702);
    const dX = 480,
      hX = 16,
      PX = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: AX.y
      },
      GX = 30,
      NX = 1e4;

    function eX(XX, RX, CX, iX) {
      const LX = nX.g.openCharacter(XX, "player");
      let cX = !1,
        dX = !1,
        GX = null;
      const eX = async () => {
        const XX = LX.dev.canvas(),
          RX = await (fX = () => XX.isConnected && function(XX) {
            const {
              x: RX,
              width: CX
            } = QX(XX);
            if (0 === CX || 0 === XX.height) return !1;
            if (TX ??= document.createElement("canvas").getContext("2d", {
                willReadFrequently: !0
              }), null === TX) return !1;
            const fX = TX.canvas;
            fX.height = Math.min(XX.height, hX), fX.width = Math.max(1, Math.round(CX * fX.height / XX.height));
            const aX = TX;
            return aX.imageSmoothingQuality = "high", aX.drawImage(XX, RX, 0, CX, XX.height, 0, 0, fX.width, fX.height), uX(aX.getImageData(0, 0, fX.width, fX.height).data)
          }(XX), aX = AX.e, nX = () => !cX && LX.isReady(), oX = PX, new Promise((XX => {
            let RX = Number.NEGATIVE_INFINITY;
            const CX = () => {
              aX((() => {
                try {
                  if (!nX()) return void XX(!1);
                  if (oX.skip()) return void XX(!0);
                  const aX = oX.now();
                  if (aX - RX >= oX.minGapMs && (RX = aX, fX())) return void XX(!0);
                  CX()
                } catch (aX) {
                  console.warn("[loading-character] couldn't read a figure's frame", aX), XX(!1)
                }
              }))
            };
            CX()
          })));
        var fX, aX, nX, oX;
        return !RX || cX || dX || (dX = !0, CX(!0)), RX
      };
      return LX.ready.then((() => {
        if (cX) return !1;
        for (const AX of fX.w) {
          var XX;
          LX.setCosmetic(AX, null !== (XX = RX.cosmetics[AX]) && void 0 !== XX ? XX : (0, aX.d)(AX))
        }
        const CX = Promise.all(fX.w.map((XX => LX.untilDrawn(XX)))).then((() => !0)),
          nX = new Promise((XX => {
            setTimeout((() => {
              (0, AX.e)((() => {
                XX(!1)
              }))
            }), NX)
          }));
        return Promise.race([CX, nX])
      })).then((async XX => {
        if (!cX && LX.isReady() && await eX() && XX) return bX(LX.dev.canvas(), (() => !cX && LX.isReady())).then((XX => {
          null === XX || cX || iX(XX)
        }))
      })).catch((XX => {
        console.warn("[loading-character] a figure couldn't draw", XX)
      })), {
        resize: (XX, RX) => {
          const fX = (0, oX.c)(XX, RX, window.devicePixelRatio),
            aX = null !== GX && (GX[0] !== fX[0] || GX[1] !== fX[1]);
          GX = fX, LX.resize(XX, RX), aX && dX && (dX = !1, CX(!1), eX())
        },
        close: () => {
          cX = !0, LX.close()
        }
      }
    }

    function bX(XX, RX) {
      return new Promise((CX => {
        const fX = aX => {
          (0, AX.e)((() => {
            if (!RX()) return void CX(null);
            const nX = XX.isConnected ? function(XX) {
              let {
                canvas: RX,
                x: CX,
                width: fX
              } = XX;
              if (0 === fX || 0 === RX.height) return null;
              const aX = Math.min(1, dX / RX.height),
                nX = document.createElement("canvas");
              nX.width = Math.max(1, Math.round(fX * aX)), nX.height = Math.max(1, Math.round(RX.height * aX));
              const AX = nX.getContext("2d", {
                willReadFrequently: !0
              });
              if (!AX) return null;
              if (AX.drawImage(RX, CX, 0, fX, RX.height, 0, 0, nX.width, nX.height), !uX(AX.getImageData(0, 0, nX.width, nX.height).data)) return null;
              return nX.toDataURL("image/webp", .85)
            }(QX(XX)) : null;
            null !== nX || aX <= 1 || !XX.isConnected ? CX(nX) : fX(aX - 1)
          }))
        };
        fX(GX)
      }))
    }

    function QX(XX) {
      const RX = Math.min(XX.width, Math.round(XX.height * cX.d));
      return {
        canvas: XX,
        x: Math.round((XX.width - RX) / 2),
        width: RX
      }
    }
    let TX = null;

    function uX(XX) {
      for (let RX = 3; RX < XX.length; RX += 4)
        if (0 !== XX[RX]) return !0;
      return !1
    }
    async function jX(XX) {
      var RX;
      await LX.m.load();
      const CX = {
          name: XX.name,
          info: null,
          colour: null !== (RX = XX.nameColour) && void 0 !== RX ? RX : "default",
          ranks: XX.ranks,
          effects: [],
          health: null,
          FA: null,
          hideNameSeed: null,
          player: !XX.isYou
        },
        fX = document.createElement("canvas"),
        [aX, nX] = (0, iX.f)((0, iX.j)(iX.e.Nametag, CX), fX, !0);
      return 0 === aX || 0 === nX ? null : {
        src: fX.toDataURL("image/png"),
        width: aX,
        height: nX
      }
    }
  },
  35543: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      c: () => aX,
      f: () => dX
    });
    var fX = CX(1717);

    function aX(XX) {
      var RX;
      return {
        ...oX.store,
        yaw: oX.store.yaw + (null !== (RX = fX.b[XX].previewYaw) && void 0 !== RX ? RX : 0)
      }
    }
    const nX = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      AX = {
        ...nX,
        radius: 33,
        target: [0, 3.9, 0]
      },
      oX = {
        player: nX,
        store: AX,
        showcase: {
          ...AX,
          target: [0, 1.9, 0]
        }
      };

    function iX(XX, RX) {
      XX instanceof Promise ? XX.then(RX).catch((XX => {
        console.error("Couldn't open the preview", XX)
      })) : RX(XX)
    }
    class LX {
      constructor(XX) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, iX(XX, (XX => {
          this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height), null !== this.view && XX.show(this.view))
        }))
      }
      show(XX) {
        var RX;
        this.view = XX, null === (RX = this.opened) || void 0 === RX || RX.show(XX)
      }
      resize(XX, RX) {
        var CX;
        this.size = {
          width: XX,
          height: RX
        }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
      }
      close() {
        var XX;
        this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
      }
    }
    class cX {
      constructor(XX) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(XX).then((XX => XX.ready)), iX(XX, (XX => {
          this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var XX, RX;
        return null !== (XX = null === (RX = this.opened) || void 0 === RX ? void 0 : RX.isReady()) && void 0 !== XX && XX
      }
      setCosmetic(XX, RX) {
        var CX;
        null === (CX = this.opened) || void 0 === CX || CX.setCosmetic(XX, RX)
      }
      setNametag(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.setNametag(XX)
      }
      playEmote(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.playEmote(XX)
      }
      setOrbit(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.setOrbit(XX)
      }
      resetCamera() {
        var XX;
        null === (XX = this.opened) || void 0 === XX || XX.resetCamera()
      }
      async untilDrawn(XX) {
        var RX;
        await this.ready, await (null === (RX = this.opened) || void 0 === RX ? void 0 : RX.untilDrawn(XX))
      }
      resize(XX, RX) {
        var CX;
        this.size = {
          width: XX,
          height: RX
        }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
      }
      close() {
        var XX;
        this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
      }
    }
    const dX = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(XX) {
        this.host = XX
      }
      setDefaultHost(XX) {
        this.makeDefault = XX
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(XX) {
        return new LX(this.current().openMob(XX))
      }
      openPet(XX) {
        return new LX(this.current().openPet(XX))
      }
      openMobLineup(XX) {
        return new LX(this.current().openMobLineup(XX))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(XX, RX) {
        return new cX(this.current().openCharacter(XX, RX))
      }
    }
  },
  35535: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX.b,
      e: () => fX.c,
      g: () => fX.f
    });
    var fX = CX(35543);
    class aX {
      constructor(XX) {
        this.load = XX, this.loaded = null, this.loading = null
      }
      run(XX) {
        return null !== this.loaded ? XX(this.loaded) : (this.loading ??= this.load().then((XX => (this.loaded = XX, XX)), (XX => {
          throw this.loading = null, XX
        })), this.loading.then(XX))
      }
    }
    class nX {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aX((() => Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(290), CX.e(113), CX.e(291), CX.e(89), CX.e(86), CX.e(288), CX.e(87), CX.e(88), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(312), CX.e(261), CX.e(279), CX.e(293), CX.e(296), CX.e(91), CX.e(253), CX.e(267), CX.e(112), CX.e(124), CX.e(258), CX.e(142), CX.e(90), CX.e(122), CX.e(311)]).then((() => CX(43093))))), this.characterScene = new aX((() => Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(290), CX.e(113), CX.e(291), CX.e(89), CX.e(86), CX.e(288), CX.e(87), CX.e(88), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(312), CX.e(177), CX.e(261), CX.e(279), CX.e(293), CX.e(296), CX.e(91), CX.e(225), CX.e(253), CX.e(267), CX.e(112), CX.e(124), CX.e(258), CX.e(142), CX.e(90), CX.e(122), CX.e(280), CX.e(184)]).then((() => CX(43201)))))
      }
      openMob(XX) {
        return this.mobScene.run((RX => RX.openMobPreview(XX)))
      }
      openPet(XX) {
        return this.mobScene.run((RX => RX.openPetPreview(XX)))
      }
      openMobLineup(XX) {
        return this.mobScene.run((RX => RX.openMobLineupPreview(XX)))
      }
      openCharacter(XX, RX) {
        return this.characterScene.run((CX => CX.openCharacterPreview(XX, RX)))
      }
    }
    fX.f.setDefaultHost((() => new nX))
  },
  37634: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(XX, RX).getContext("2d", CX);
      const fX = document.createElement("canvas");
      return fX.width = XX, fX.height = RX, fX.getContext("2d", CX)
    }

    function aX(XX, RX) {
      return XX.getContext("2d", RX)
    }
    CX.d(RX, {
      b: () => aX,
      f: () => fX
    })
  },
  37626: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    const fX = 4e5,
      aX = 2;

    function nX(XX, RX, CX) {
      let [nX, AX] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [XX, RX], oX = Math.min(Number.isFinite(CX) && CX > 0 ? CX : 1, aX);
      const iX = Math.max(0, nX, XX) * Math.max(0, AX, RX) * oX * oX;
      return iX > fX && (oX *= Math.sqrt(fX / iX)), [Math.max(1, Math.floor(Math.max(0, XX) * oX)), Math.max(1, Math.floor(Math.max(0, RX) * oX))]
    }
  },
  37624: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => eX,
      i: () => cX,
      l: () => PX,
      p: () => dX,
      s: () => bX,
      u: () => GX,
      w: () => NX,
      y: () => hX
    });
    const fX = 30,
      aX = 4;
    let nX = 0,
      AX = !1,
      oX = !1,
      iX = Number.NEGATIVE_INFINITY,
      LX = [];

    function cX() {
      0 === nX && (AX = !1, oX = !1), nX++;
      let XX = !1;
      return () => {
        XX || (XX = !0, nX--)
      }
    }

    function dX(XX) {
      XX && (oX = !0)
    }

    function hX() {
      return oX
    }

    function PX(XX) {
      AX = XX
    }

    function GX() {
      return nX > 0
    }

    function NX(XX) {
      return !(nX > 0 && (AX || XX - iX < 1e3 / fX - aX)) && (iX = XX, !0)
    }

    function eX(XX) {
      return LX.push(XX), () => {
        LX = LX.filter((RX => RX !== XX))
      }
    }

    function bX() {
      if (0 === LX.length) return;
      const XX = LX;
      LX = [];
      for (const CX of XX) try {
        CX()
      } catch (RX) {
        console.warn("[bloxd-previews] an after-draw callback threw", RX)
      }
    }
  },
  37743: (XX, RX, CX) => {
    function fX() {
      return CX(37745)
    }

    function aX() {
      return CX(37754)
    }

    function nX(XX) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(XX)
    }
    CX.d(RX, {
      c: () => nX,
      g: () => fX,
      h: () => aX
    })
  },
  37745: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  37754: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);