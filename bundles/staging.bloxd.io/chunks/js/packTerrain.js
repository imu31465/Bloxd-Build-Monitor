export const id = 59;
export const ids = [59];
export const modules = {
  57675: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      MAX_LAYER_WIDTH: () => AU,
      PackTextures: () => CU,
      deviceMaxLayerWidth: () => oU,
      layerWidthFor: () => xU,
      packFileUrl: () => LU,
      packFilesOf: () => qU,
      packTerrainSources: () => eU,
      webgl1GridColumns: () => WU,
      webgl1LayerWidth: () => KU
    });
    var tU = FU(5882),
      aU = FU(4435),
      gU = FU(39261),
      pU = FU(39440),
      nU = FU(57681),
      NU = FU(39437),
      dU = FU(57689);
    const AU = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function oU(UU) {
      return (0, aU.b)() || (0, tU.i)() ? Math.min(AU[UU], 64) : AU[UU]
    }

    function WU(UU) {
      const uU = Math.ceil(Math.log2(Math.max(1, UU)));
      return 2 ** Math.ceil(uU / 2)
    }

    function KU(UU, uU, FU) {
      const tU = null !== FU && FU > 0 ? FU : gU.e.limits.MAX_TEXTURE_SIZE;
      return xU(Math.max(1, Math.floor(tU / WU(uU))), UU)
    }

    function xU(UU, uU) {
      let FU = 1;
      for (; 2 * FU <= Math.min(UU, uU);) FU *= 2;
      return FU
    }

    function LU(UU, uU) {
      return "string" !== typeof UU || "" === UU ? null : "player" === uU || (0, nU.b)(UU) ? UU : null
    }
    async function eU(UU, uU, tU) {
      const aU = await FU.e(259).then((() => FU(36979))),
        {
          sheetLayout: gU,
          sheetWidth: nU
        } = UU;
      if (nU > uU) throw new Error(`the pack's atlas is ${nU} px wide, not within ${uU} px`);
      if (!(gU.length === aU.imagesPerAtlas.length && gU.every(((UU, uU) => UU === aU.imagesPerAtlas[uU])))) {
        const UU = `the pack's atlas is sheets of ${gU.join(", ")} layers, the built atlas's ${aU.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (gU.length < aU.imagesPerAtlas.length) throw new Error(UU);
        console.warn(UU)
      }
      return {
        atlasSheets: [],
        heldUntil: UU.heldUntil,
        texture: uU => {
          var FU, gU, nU;
          return null !== (FU = null !== (gU = null !== (nU = LU(UU.terrain.texture(uU), tU)) && void 0 !== nU ? nU : aU.animatedBlockTextures[uU]) && void 0 !== gU ? gU : aU.rotatedBlockTextures[uU]) && void 0 !== FU ? FU : function(UU, uU, FU) {
            var tU, aU;
            const gU = null !== (tU = pU.e[UU]) && void 0 !== tU ? tU : null;
            return null === gU ? null : null !== (aU = LU(uU.texture(UU), FU)) && void 0 !== aU ? aU : gU
          }(uU, UU, tU)
        },
        decoded: uU => {
          const FU = (0, NU.h)(uU);
          return null === FU ? null : (async uU => {
            const FU = UU.sheetPixels.at(uU);
            if (FU) {
              UU.sheetPixels[uU] = null;
              const tU = nU > 0 ? FU.byteLength / (4 * nU) : 0;
              return {
                width: nU,
                height: tU,
                pixels: new Uint8Array(FU.buffer, FU.byteOffset, FU.byteLength)
              }
            }
            const aU = UU.terrain.atlasSheets.at(uU);
            if (void 0 === aU) throw new Error(`the pack has no atlas sheet ${uU}`);
            const gU = LU(aU, tU);
            if (null === gU) throw new Error(`the pack's atlas sheet ${uU} isn't a pack file`);
            return (0, NU.m)(gU)
          })(FU)
        }
      }
    }
    const bU = new WeakMap;

    function qU(UU, uU) {
      if (null === UU) return null;
      let FU = bU.get(UU);
      void 0 === FU && (FU = {}, bU.set(UU, FU));
      const tU = FU[uU];
      if (void 0 !== tU) return tU;
      const {
        armourAtlasUrl: aU,
        texture: gU,
        model: pU
      } = UU, nU = {
        armourAtlasUrl: () => LU(aU, uU),
        textureUrl: UU => LU(gU(UU), uU),
        modelUrl: UU => LU(pU(UU), uU)
      };
      return FU[uU] = nU, nU
    }
    class CU {
      constructor(UU) {
        this.host = UU, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (UU, uU, tU) => {
          const {
            backend: aU
          } = this.host, gU = oU(aU);
          if ("webgl1" !== aU) return gU;
          const [pU, nU] = await Promise.all([FU.e(259).then((() => FU(36979))), null !== (UU = null === (uU = (tU = this.host).maxTextureSize) || void 0 === uU ? void 0 : uU.call(tU)) && void 0 !== UU ? UU : null]);
          return KU(gU, pU.imagesPerAtlas.length * Math.max(0, ...pU.imagesPerAtlas), nU)
        })().catch((UU => {
          throw this.maxWidth = null, UU
        })), this.maxWidth
      }
      files() {
        return qU(this.assets, this.owner)
      }
      start() {
        let UU = null;
        const uU = this.host.feed.subscribe((uU => {
          const FU = ++this.latest,
            tU = null !== uU.gameSource ? "game" : null !== UU && null !== UU.gameSource ? "join" : "page";
          UU = uU, this.host.settling(), this.assetsFor(uU).then((UU => this.apply(FU, UU, uU, tU).catch((UU => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", UU)
          }))), (UU => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", UU), this.settled(FU, uU, null, {
              error: UU,
              source: tU
            })
          }))
        }));
        return () => {
          uU(), this.latest++, this.ended = !0
        }
      }
      async apply(UU, uU, FU, tU) {
        const {
          host: aU
        } = this;
        if (UU !== this.latest || aU.stopped()) return;
        const gU = (0, nU.h)(FU);
        if (this.texturesIn(uU, gU) && 0 === this.swapping) return void this.settled(UU, FU, qU(uU, gU));
        let pU;
        this.swapping++;
        let dU = null;
        try {
          pU = await aU.terrain.swap((UU => {
            var uU;
            aU.warn(`texture pack texture ${null!==(uU=UU.name)&&void 0!==uU?uU:"(all)"} failed`, UU.error), null !== UU.name && null === (0, NU.h)(UU.name) || (dU = UU.error)
          }), (async () => aU.sourcesOf ? aU.sourcesOf(uU) : null === uU ? (0, NU.j)() : eU(uU, await this.maxLayerWidth(), gU)), {
            wholeAtlas: null !== uU,
            wanted: () => UU === this.latest
          })
        } catch (AU) {
          return aU.warn("the texture pack's swap failed: the textures in stay", AU), void this.settled(UU, FU, null, {
            error: AU,
            source: tU
          })
        } finally {
          this.swapping--
        }
        if (!0 !== pU || this.ended) this.settled(UU, FU, null, {
          error: dU,
          source: tU
        });
        else {
          aU.landed(), this.assets = uU, this.owner = gU;
          try {
            aU.packSwapped()
          } finally {
            this.settled(UU, FU, this.files())
          }
        }
      }
      async assetsFor(UU) {
        var uU;
        return (null !== (uU = this.host.assetsOf) && void 0 !== uU ? uU : dU.i)(UU, await this.maxLayerWidth())
      }
      texturesIn(UU, uU) {
        return UU === this.assets && (null === UU || uU === this.owner)
      }
      settled(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        UU !== this.latest || this.ended || this.host.stopped() || this.host.settled(uU, FU, tU)
      }
    }
  },
  57691: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      followPagePackFiles: () => gU
    });
    var tU = FU(57675),
      aU = FU(57689);

    function gU(UU, uU, FU, gU, pU) {
      let nU, NU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU => (0, aU.i)(UU, (0, tU.deviceMaxLayerWidth)(FU)),
        dU = 0,
        AU = null;
      const oU = () => {
          if (null === AU || null !== AU.gameSource && !uU.showsPage()) return;
          const FU = null === AU.gameSource ? AU : UU.playerState();
          if (FU.pack === nU) return;
          nU = FU.pack;
          const aU = ++dU;
          NU(FU).then((UU => {
            aU === dU && gU((0, tU.packFilesOf)(UU, "player"))
          }), (UU => {
            aU === dU && (nU = void 0), pU("the texture pack's files couldn't be had for the previews: the files in stay", UU)
          }))
        },
        WU = UU.subscribe((UU => {
          AU = UU, oU()
        })),
        KU = UU.onPlayerPackChange(oU),
        xU = uU.onPageShown(oU);
      return () => {
        WU(), KU(), xU(), dU++
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);