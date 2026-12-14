export const id = 60;
export const ids = [60];
export const modules = {
  54395: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      MAX_LAYER_WIDTH: () => VT,
      PackTextures: () => DT,
      deviceMaxLayerWidth: () => hT,
      layerWidthFor: () => BT,
      packFileUrl: () => FT,
      packFilesOf: () => AT,
      packTerrainSources: () => RT,
      webgl1GridColumns: () => mT,
      webgl1LayerWidth: () => WT
    });
    var dT = NT(6368),
      yT = NT(2957),
      rT = NT(39757),
      xT = NT(39977),
      YT = NT(54399),
      GT = NT(39971),
      oT = NT(54408);
    const VT = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function hT(TT) {
      return (0, yT.b)() || (0, dT.l)() ? Math.min(VT[TT], 64) : VT[TT]
    }

    function mT(TT) {
      const wT = Math.ceil(Math.log2(Math.max(1, TT)));
      return 2 ** Math.ceil(wT / 2)
    }

    function WT(TT, wT, NT) {
      const dT = null !== NT && NT > 0 ? NT : rT.b.limits.MAX_TEXTURE_SIZE;
      return BT(Math.max(1, Math.floor(dT / mT(wT))), TT)
    }

    function BT(TT, wT) {
      let NT = 1;
      for (; 2 * NT <= Math.min(TT, wT);) NT *= 2;
      return NT
    }

    function FT(TT, wT) {
      return "string" !== typeof TT || "" === TT ? null : "player" === wT || (0, YT.b)(TT) ? TT : null
    }
    async function RT(TT, wT, dT) {
      const yT = await NT.e(10).then((() => NT(37636))),
        {
          sheetLayout: rT,
          sheetWidth: YT
        } = TT;
      if (YT > wT) throw new Error(`the pack's atlas is ${YT} px wide, not within ${wT} px`);
      if (!(rT.length === yT.imagesPerAtlas.length && rT.every(((TT, wT) => TT === yT.imagesPerAtlas[wT])))) {
        const TT = `the pack's atlas is sheets of ${rT.join(", ")} layers, the built atlas's ${yT.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (rT.length < yT.imagesPerAtlas.length) throw new Error(TT);
        console.warn(TT)
      }
      return {
        atlasSheets: [],
        heldUntil: TT.heldUntil,
        texture: wT => {
          var NT, rT, YT;
          return null !== (NT = null !== (rT = null !== (YT = FT(TT.terrain.texture(wT), dT)) && void 0 !== YT ? YT : yT.animatedBlockTextures[wT]) && void 0 !== rT ? rT : yT.rotatedBlockTextures[wT]) && void 0 !== NT ? NT : function(TT, wT, NT) {
            var dT, yT;
            const rT = null !== (dT = xT.e[TT]) && void 0 !== dT ? dT : null;
            return null === rT ? null : null !== (yT = FT(wT.texture(TT), NT)) && void 0 !== yT ? yT : rT
          }(wT, TT, dT)
        },
        decoded: wT => {
          const NT = (0, GT.f)(wT);
          return null === NT ? null : (async wT => {
            const NT = TT.sheetPixels.at(wT);
            if (NT) {
              TT.sheetPixels[wT] = null;
              const dT = YT > 0 ? NT.byteLength / (4 * YT) : 0;
              return {
                width: YT,
                height: dT,
                pixels: new Uint8Array(NT.buffer, NT.byteOffset, NT.byteLength)
              }
            }
            const yT = TT.terrain.atlasSheets.at(wT);
            if (void 0 === yT) throw new Error(`the pack has no atlas sheet ${wT}`);
            const rT = FT(yT, dT);
            if (null === rT) throw new Error(`the pack's atlas sheet ${wT} isn't a pack file`);
            return (0, GT.k)(rT)
          })(NT)
        }
      }
    }
    const ST = new WeakMap;

    function AT(TT, wT) {
      if (null === TT) return null;
      let NT = ST.get(TT);
      void 0 === NT && (NT = {}, ST.set(TT, NT));
      const dT = NT[wT];
      if (void 0 !== dT) return dT;
      const {
        armourAtlasUrl: yT,
        texture: rT,
        model: xT
      } = TT, YT = {
        armourAtlasUrl: () => FT(yT, wT),
        textureUrl: TT => FT(rT(TT), wT),
        modelUrl: TT => FT(xT(TT), wT)
      };
      return NT[wT] = YT, YT
    }
    class DT {
      constructor(TT) {
        this.host = TT, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (TT, wT, dT) => {
          const {
            backend: yT
          } = this.host, rT = hT(yT);
          if ("webgl1" !== yT) return rT;
          const [xT, YT] = await Promise.all([NT.e(10).then((() => NT(37636))), null !== (TT = null === (wT = (dT = this.host).maxTextureSize) || void 0 === wT ? void 0 : wT.call(dT)) && void 0 !== TT ? TT : null]);
          return WT(rT, xT.imagesPerAtlas.length * Math.max(0, ...xT.imagesPerAtlas), YT)
        })().catch((TT => {
          throw this.maxWidth = null, TT
        })), this.maxWidth
      }
      files() {
        return AT(this.assets, this.owner)
      }
      start() {
        let TT = null;
        const wT = this.host.feed.subscribe((wT => {
          const NT = ++this.latest,
            dT = null !== wT.gameSource ? "game" : null !== TT && null !== TT.gameSource ? "join" : "page";
          TT = wT, this.host.settling(), this.assetsFor(wT).then((TT => this.apply(NT, TT, wT, dT).catch((TT => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", TT)
          }))), (TT => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", TT), this.settled(NT, wT, null, {
              error: TT,
              source: dT
            })
          }))
        }));
        return () => {
          wT(), this.latest++, this.ended = !0
        }
      }
      async apply(TT, wT, NT, dT) {
        const {
          host: yT
        } = this;
        if (TT !== this.latest || yT.stopped()) return;
        const rT = (0, YT.h)(NT);
        if (this.texturesIn(wT, rT) && 0 === this.swapping) return void this.settled(TT, NT, AT(wT, rT));
        let xT;
        this.swapping++;
        let oT = null;
        try {
          xT = await yT.terrain.swap((TT => {
            var wT;
            yT.warn(`texture pack texture ${null!==(wT=TT.name)&&void 0!==wT?wT:"(all)"} failed`, TT.error), null !== TT.name && null === (0, GT.f)(TT.name) || (oT = TT.error)
          }), (async () => yT.sourcesOf ? yT.sourcesOf(wT) : null === wT ? (0, GT.h)() : RT(wT, await this.maxLayerWidth(), rT)), {
            wholeAtlas: null !== wT,
            wanted: () => TT === this.latest
          })
        } catch (VT) {
          return yT.warn("the texture pack's swap failed: the textures in stay", VT), void this.settled(TT, NT, null, {
            error: VT,
            source: dT
          })
        } finally {
          this.swapping--
        }
        if (!0 !== xT || this.ended) this.settled(TT, NT, null, {
          error: oT,
          source: dT
        });
        else {
          yT.landed(), this.assets = wT, this.owner = rT;
          try {
            yT.packSwapped()
          } finally {
            this.settled(TT, NT, this.files())
          }
        }
      }
      async assetsFor(TT) {
        var wT;
        return (null !== (wT = this.host.assetsOf) && void 0 !== wT ? wT : oT.h)(TT, await this.maxLayerWidth())
      }
      texturesIn(TT, wT) {
        return TT === this.assets && (null === TT || wT === this.owner)
      }
      settled(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        TT !== this.latest || this.ended || this.host.stopped() || this.host.settled(wT, NT, dT)
      }
    }
  },
  54416: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      followPagePackFiles: () => rT
    });
    var dT = NT(54395),
      yT = NT(54408);

    function rT(TT, wT, NT, rT, xT) {
      let YT, GT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : TT => (0, yT.h)(TT, (0, dT.deviceMaxLayerWidth)(NT)),
        oT = 0,
        VT = null;
      const hT = () => {
          if (null === VT || null !== VT.gameSource && !wT.showsPage()) return;
          const NT = null === VT.gameSource ? VT : TT.playerState();
          if (NT.pack === YT) return;
          YT = NT.pack;
          const yT = ++oT;
          GT(NT).then((TT => {
            yT === oT && rT((0, dT.packFilesOf)(TT, "player"))
          }), (TT => {
            yT === oT && (YT = void 0), xT("the texture pack's files couldn't be had for the previews: the files in stay", TT)
          }))
        },
        mT = TT.subscribe((TT => {
          VT = TT, hT()
        })),
        WT = TT.onPlayerPackChange(hT),
        BT = wT.onPageShown(hT);
      return () => {
        mT(), WT(), BT(), oT++
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);