export const id = 60;
export const ids = [60];
export const modules = {
  55459: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      MAX_LAYER_WIDTH: () => QO,
      PackTextures: () => RO,
      deviceMaxLayerWidth: () => hO,
      layerWidthFor: () => gO,
      packFileUrl: () => wO,
      packFilesOf: () => UO,
      packTerrainSources: () => bO,
      webgl1GridColumns: () => VO,
      webgl1LayerWidth: () => tO
    });
    var kO = EO(6359),
      LO = EO(2900),
      zO = EO(40663),
      nO = EO(40874),
      dO = EO(55462),
      BO = EO(40871),
      HO = EO(55471);
    const QO = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function hO(OO) {
      return (0, LO.d)() || (0, kO.n)() ? Math.min(QO[OO], 64) : QO[OO]
    }

    function VO(OO) {
      const yO = Math.ceil(Math.log2(Math.max(1, OO)));
      return 2 ** Math.ceil(yO / 2)
    }

    function tO(OO, yO, EO) {
      const kO = null !== EO && EO > 0 ? EO : zO.c.limits.MAX_TEXTURE_SIZE;
      return gO(Math.max(1, Math.floor(kO / VO(yO))), OO)
    }

    function gO(OO, yO) {
      let EO = 1;
      for (; 2 * EO <= Math.min(OO, yO);) EO *= 2;
      return EO
    }

    function wO(OO, yO) {
      return "string" !== typeof OO || "" === OO ? null : "player" === yO || (0, dO.b)(OO) ? OO : null
    }
    async function bO(OO, yO, kO) {
      const LO = await EO.e(10).then((() => EO(38471))),
        {
          sheetLayout: zO,
          sheetWidth: dO
        } = OO;
      if (dO > yO) throw new Error(`the pack's atlas is ${dO} px wide, not within ${yO} px`);
      if (!(zO.length === LO.imagesPerAtlas.length && zO.every(((OO, yO) => OO === LO.imagesPerAtlas[yO])))) {
        const OO = `the pack's atlas is sheets of ${zO.join(", ")} layers, the built atlas's ${LO.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (zO.length < LO.imagesPerAtlas.length) throw new Error(OO);
        console.warn(OO)
      }
      return {
        atlasSheets: [],
        heldUntil: OO.heldUntil,
        texture: yO => {
          var EO, zO, dO;
          return null !== (EO = null !== (zO = null !== (dO = wO(OO.terrain.texture(yO), kO)) && void 0 !== dO ? dO : LO.animatedBlockTextures[yO]) && void 0 !== zO ? zO : LO.rotatedBlockTextures[yO]) && void 0 !== EO ? EO : function(OO, yO, EO) {
            var kO, LO;
            const zO = null !== (kO = nO.b[OO]) && void 0 !== kO ? kO : null;
            return null === zO ? null : null !== (LO = wO(yO.texture(OO), EO)) && void 0 !== LO ? LO : zO
          }(yO, OO, kO)
        },
        decoded: yO => {
          const EO = (0, BO.h)(yO);
          return null === EO ? null : (async yO => {
            const EO = OO.sheetPixels.at(yO);
            if (EO) {
              OO.sheetPixels[yO] = null;
              const kO = dO > 0 ? EO.byteLength / (4 * dO) : 0;
              return {
                width: dO,
                height: kO,
                pixels: new Uint8Array(EO.buffer, EO.byteOffset, EO.byteLength)
              }
            }
            const LO = OO.terrain.atlasSheets.at(yO);
            if (void 0 === LO) throw new Error(`the pack has no atlas sheet ${yO}`);
            const zO = wO(LO, kO);
            if (null === zO) throw new Error(`the pack's atlas sheet ${yO} isn't a pack file`);
            return (0, BO.l)(zO)
          })(EO)
        }
      }
    }
    const DO = new WeakMap;

    function UO(OO, yO) {
      if (null === OO) return null;
      let EO = DO.get(OO);
      void 0 === EO && (EO = {}, DO.set(OO, EO));
      const kO = EO[yO];
      if (void 0 !== kO) return kO;
      const {
        armourAtlasUrl: LO,
        texture: zO,
        model: nO
      } = OO, dO = {
        armourAtlasUrl: () => wO(LO, yO),
        textureUrl: OO => wO(zO(OO), yO),
        modelUrl: OO => wO(nO(OO), yO)
      };
      return EO[yO] = dO, dO
    }
    class RO {
      constructor(OO) {
        this.host = OO, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (OO, yO, kO) => {
          const {
            backend: LO
          } = this.host, zO = hO(LO);
          if ("webgl1" !== LO) return zO;
          const [nO, dO] = await Promise.all([EO.e(10).then((() => EO(38471))), null !== (OO = null === (yO = (kO = this.host).maxTextureSize) || void 0 === yO ? void 0 : yO.call(kO)) && void 0 !== OO ? OO : null]);
          return tO(zO, nO.imagesPerAtlas.length * Math.max(0, ...nO.imagesPerAtlas), dO)
        })().catch((OO => {
          throw this.maxWidth = null, OO
        })), this.maxWidth
      }
      files() {
        return UO(this.assets, this.owner)
      }
      start() {
        let OO = null;
        const yO = this.host.feed.subscribe((yO => {
          const EO = ++this.latest,
            kO = null !== yO.gameSource ? "game" : null !== OO && null !== OO.gameSource ? "join" : "page";
          OO = yO, this.host.settling(), this.assetsFor(yO).then((OO => this.apply(EO, OO, yO, kO).catch((OO => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", OO)
          }))), (OO => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", OO), this.settled(EO, yO, null, {
              error: OO,
              source: kO
            })
          }))
        }));
        return () => {
          yO(), this.latest++, this.ended = !0
        }
      }
      async apply(OO, yO, EO, kO) {
        const {
          host: LO
        } = this;
        if (OO !== this.latest || LO.stopped()) return;
        const zO = (0, dO.f)(EO);
        if (this.texturesIn(yO, zO) && 0 === this.swapping) return void this.settled(OO, EO, UO(yO, zO));
        let nO;
        this.swapping++;
        let HO = null;
        try {
          nO = await LO.terrain.swap((OO => {
            var yO;
            LO.warn(`texture pack texture ${null!==(yO=OO.name)&&void 0!==yO?yO:"(all)"} failed`, OO.error), null !== OO.name && null === (0, BO.h)(OO.name) || (HO = OO.error)
          }), (async () => LO.sourcesOf ? LO.sourcesOf(yO) : null === yO ? (0, BO.j)() : bO(yO, await this.maxLayerWidth(), zO)), {
            wholeAtlas: null !== yO,
            wanted: () => OO === this.latest
          })
        } catch (QO) {
          return LO.warn("the texture pack's swap failed: the textures in stay", QO), void this.settled(OO, EO, null, {
            error: QO,
            source: kO
          })
        } finally {
          this.swapping--
        }
        if (!0 !== nO || this.ended) this.settled(OO, EO, null, {
          error: HO,
          source: kO
        });
        else {
          LO.landed(), this.assets = yO, this.owner = zO;
          try {
            LO.packSwapped()
          } finally {
            this.settled(OO, EO, this.files())
          }
        }
      }
      async assetsFor(OO) {
        var yO;
        return (null !== (yO = this.host.assetsOf) && void 0 !== yO ? yO : HO.i)(OO, await this.maxLayerWidth())
      }
      texturesIn(OO, yO) {
        return OO === this.assets && (null === OO || yO === this.owner)
      }
      settled(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        OO !== this.latest || this.ended || this.host.stopped() || this.host.settled(yO, EO, kO)
      }
    }
  },
  55477: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      followPagePackFiles: () => zO
    });
    var kO = EO(55459),
      LO = EO(55471);

    function zO(OO, yO, EO, zO, nO) {
      let dO, BO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO => (0, LO.i)(OO, (0, kO.deviceMaxLayerWidth)(EO)),
        HO = 0,
        QO = null;
      const hO = () => {
          if (null === QO || null !== QO.gameSource && !yO.showsPage()) return;
          const EO = null === QO.gameSource ? QO : OO.playerState();
          if (EO.pack === dO) return;
          dO = EO.pack;
          const LO = ++HO;
          BO(EO).then((OO => {
            LO === HO && zO((0, kO.packFilesOf)(OO, "player"))
          }), (OO => {
            LO === HO && (dO = void 0), nO("the texture pack's files couldn't be had for the previews: the files in stay", OO)
          }))
        },
        VO = OO.subscribe((OO => {
          QO = OO, hO()
        })),
        tO = OO.onPlayerPackChange(hO),
        gO = yO.onPageShown(hO);
      return () => {
        VO(), tO(), gO(), HO++
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);