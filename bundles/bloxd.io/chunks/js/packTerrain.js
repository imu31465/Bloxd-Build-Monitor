export const id = 54;
export const ids = [54];
export const modules = {
  55054: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      MAX_LAYER_WIDTH: () => cX,
      PackTextures: () => TX,
      deviceMaxLayerWidth: () => dX,
      layerWidthFor: () => GX,
      packFileUrl: () => NX,
      packFilesOf: () => QX,
      packTerrainSources: () => eX,
      webgl1GridColumns: () => hX,
      webgl1LayerWidth: () => PX
    });
    var fX = CX(5052),
      aX = CX(4030),
      nX = CX(42691),
      AX = CX(42851),
      oX = CX(55058),
      iX = CX(42842),
      LX = CX(55061);
    const cX = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function dX(XX) {
      return (0, aX.c)() || (0, fX.m)() ? Math.min(cX[XX], 64) : cX[XX]
    }

    function hX(XX) {
      const RX = Math.ceil(Math.log2(Math.max(1, XX)));
      return 2 ** Math.ceil(RX / 2)
    }

    function PX(XX, RX, CX) {
      const fX = null !== CX && CX > 0 ? CX : nX.b.limits.MAX_TEXTURE_SIZE;
      return GX(Math.max(1, Math.floor(fX / hX(RX))), XX)
    }

    function GX(XX, RX) {
      let CX = 1;
      for (; 2 * CX <= Math.min(XX, RX);) CX *= 2;
      return CX
    }

    function NX(XX, RX) {
      return "string" !== typeof XX || "" === XX ? null : "player" === RX || (0, oX.d)(XX) ? XX : null
    }
    async function eX(XX, RX, fX) {
      const aX = await CX.e(235).then((() => CX(35613))),
        {
          sheetLayout: nX,
          sheetWidth: oX
        } = XX;
      if (oX > RX) throw new Error(`the pack's atlas is ${oX} px wide, not within ${RX} px`);
      if (!(nX.length === aX.imagesPerAtlas.length && nX.every(((XX, RX) => XX === aX.imagesPerAtlas[RX])))) {
        const XX = `the pack's atlas is sheets of ${nX.join(", ")} layers, the built atlas's ${aX.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (nX.length < aX.imagesPerAtlas.length) throw new Error(XX);
        console.warn(XX)
      }
      return {
        atlasSheets: [],
        heldUntil: XX.heldUntil,
        texture: RX => {
          var CX, nX, oX;
          return null !== (CX = null !== (nX = null !== (oX = NX(XX.terrain.texture(RX), fX)) && void 0 !== oX ? oX : aX.animatedBlockTextures[RX]) && void 0 !== nX ? nX : aX.rotatedBlockTextures[RX]) && void 0 !== CX ? CX : function(XX, RX, CX) {
            var fX, aX;
            const nX = null !== (fX = AX.d[XX]) && void 0 !== fX ? fX : null;
            return null === nX ? null : null !== (aX = NX(RX.texture(XX), CX)) && void 0 !== aX ? aX : nX
          }(RX, XX, fX)
        },
        decoded: RX => {
          const CX = (0, iX.k)(RX);
          return null === CX ? null : (async RX => {
            const CX = XX.sheetPixels.at(RX);
            if (CX) {
              XX.sheetPixels[RX] = null;
              const fX = oX > 0 ? CX.byteLength / (4 * oX) : 0;
              return {
                width: oX,
                height: fX,
                pixels: new Uint8Array(CX.buffer, CX.byteOffset, CX.byteLength)
              }
            }
            const aX = XX.terrain.atlasSheets.at(RX);
            if (void 0 === aX) throw new Error(`the pack has no atlas sheet ${RX}`);
            const nX = NX(aX, fX);
            if (null === nX) throw new Error(`the pack's atlas sheet ${RX} isn't a pack file`);
            return (0, iX.q)(nX)
          })(CX)
        }
      }
    }
    const bX = new WeakMap;

    function QX(XX, RX) {
      if (null === XX) return null;
      let CX = bX.get(XX);
      void 0 === CX && (CX = {}, bX.set(XX, CX));
      const fX = CX[RX];
      if (void 0 !== fX) return fX;
      const {
        armourAtlasUrl: aX,
        texture: nX,
        model: AX
      } = XX, oX = {
        armourAtlasUrl: () => NX(aX, RX),
        textureUrl: XX => NX(nX(XX), RX),
        modelUrl: XX => NX(AX(XX), RX)
      };
      return CX[RX] = oX, oX
    }
    class TX {
      constructor(XX) {
        this.host = XX, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (XX, RX, fX) => {
          const {
            backend: aX
          } = this.host, nX = dX(aX);
          if ("webgl1" !== aX) return nX;
          const [AX, oX] = await Promise.all([CX.e(235).then((() => CX(35613))), null !== (XX = null === (RX = (fX = this.host).maxTextureSize) || void 0 === RX ? void 0 : RX.call(fX)) && void 0 !== XX ? XX : null]);
          return PX(nX, AX.imagesPerAtlas.length * Math.max(0, ...AX.imagesPerAtlas), oX)
        })().catch((XX => {
          throw this.maxWidth = null, XX
        })), this.maxWidth
      }
      files() {
        return QX(this.assets, this.owner)
      }
      start() {
        let XX = null;
        const RX = this.host.feed.subscribe((RX => {
          const CX = ++this.latest,
            fX = null !== RX.gameSource ? "game" : null !== XX && null !== XX.gameSource ? "join" : "page";
          XX = RX, this.host.settling(), this.assetsFor(RX).then((XX => this.apply(CX, XX, RX, fX).catch((XX => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", XX)
          }))), (XX => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", XX), this.settled(CX, RX, null, {
              error: XX,
              source: fX
            })
          }))
        }));
        return () => {
          RX(), this.latest++, this.ended = !0
        }
      }
      async apply(XX, RX, CX, fX) {
        const {
          host: aX
        } = this;
        if (XX !== this.latest || aX.stopped()) return;
        const nX = (0, oX.h)(CX);
        if (this.texturesIn(RX, nX) && 0 === this.swapping) return void this.settled(XX, CX, QX(RX, nX));
        let AX;
        this.swapping++;
        let LX = null;
        try {
          AX = await aX.terrain.swap((XX => {
            var RX;
            aX.warn(`texture pack texture ${null!==(RX=XX.name)&&void 0!==RX?RX:"(all)"} failed`, XX.error), null !== XX.name && null === (0, iX.k)(XX.name) || (LX = XX.error)
          }), (async () => aX.sourcesOf ? aX.sourcesOf(RX) : null === RX ? (0, iX.m)() : eX(RX, await this.maxLayerWidth(), nX)), {
            wholeAtlas: null !== RX,
            wanted: () => XX === this.latest
          })
        } catch (cX) {
          return aX.warn("the texture pack's swap failed: the textures in stay", cX), void this.settled(XX, CX, null, {
            error: cX,
            source: fX
          })
        } finally {
          this.swapping--
        }
        if (!0 !== AX || this.ended) this.settled(XX, CX, null, {
          error: LX,
          source: fX
        });
        else {
          aX.landed(), this.assets = RX, this.owner = nX;
          try {
            aX.packSwapped()
          } finally {
            this.settled(XX, CX, this.files())
          }
        }
      }
      async assetsFor(XX) {
        var RX;
        return (null !== (RX = this.host.assetsOf) && void 0 !== RX ? RX : LX.h)(XX, await this.maxLayerWidth())
      }
      texturesIn(XX, RX) {
        return XX === this.assets && (null === XX || RX === this.owner)
      }
      settled(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        XX !== this.latest || this.ended || this.host.stopped() || this.host.settled(RX, CX, fX)
      }
    }
  },
  55064: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      followPagePackFiles: () => nX
    });
    var fX = CX(55054),
      aX = CX(55061);

    function nX(XX, RX, CX, nX, AX) {
      let oX, iX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : XX => (0, aX.h)(XX, (0, fX.deviceMaxLayerWidth)(CX)),
        LX = 0,
        cX = null;
      const dX = () => {
          if (null === cX || null !== cX.gameSource && !RX.showsPage()) return;
          const CX = null === cX.gameSource ? cX : XX.playerState();
          if (CX.pack === oX) return;
          oX = CX.pack;
          const aX = ++LX;
          iX(CX).then((XX => {
            aX === LX && nX((0, fX.packFilesOf)(XX, "player"))
          }), (XX => {
            aX === LX && (oX = void 0), AX("the texture pack's files couldn't be had for the previews: the files in stay", XX)
          }))
        },
        hX = XX.subscribe((XX => {
          cX = XX, dX()
        })),
        PX = XX.onPlayerPackChange(dX),
        GX = RX.onPageShown(dX);
      return () => {
        hX(), PX(), GX(), LX++
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);