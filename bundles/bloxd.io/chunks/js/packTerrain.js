export const id = 59;
export const ids = [59];
export const modules = {
  57444: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      MAX_LAYER_WIDTH: () => rF,
      PackTextures: () => VF,
      deviceMaxLayerWidth: () => GF,
      layerWidthFor: () => YF,
      packFileUrl: () => zF,
      packFilesOf: () => SF,
      packTerrainSources: () => BF,
      webgl1GridColumns: () => kF,
      webgl1LayerWidth: () => QF
    });
    var KF = IF(5678),
      sF = IF(4285),
      AF = IF(38968),
      uF = IF(39161),
      iF = IF(57449),
      bF = IF(39157),
      oF = IF(57458);
    const rF = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function GF(FF) {
      return (0, sF.e)() || (0, KF.k)() ? Math.min(rF[FF], 64) : rF[FF]
    }

    function kF(FF) {
      const cF = Math.ceil(Math.log2(Math.max(1, FF)));
      return 2 ** Math.ceil(cF / 2)
    }

    function QF(FF, cF, IF) {
      const KF = null !== IF && IF > 0 ? IF : AF.c.limits.MAX_TEXTURE_SIZE;
      return YF(Math.max(1, Math.floor(KF / kF(cF))), FF)
    }

    function YF(FF, cF) {
      let IF = 1;
      for (; 2 * IF <= Math.min(FF, cF);) IF *= 2;
      return IF
    }

    function zF(FF, cF) {
      return "string" !== typeof FF || "" === FF ? null : "player" === cF || (0, iF.c)(FF) ? FF : null
    }
    async function BF(FF, cF, KF) {
      const sF = await IF.e(259).then((() => IF(36690))),
        {
          sheetLayout: AF,
          sheetWidth: iF
        } = FF;
      if (iF > cF) throw new Error(`the pack's atlas is ${iF} px wide, not within ${cF} px`);
      if (!(AF.length === sF.imagesPerAtlas.length && AF.every(((FF, cF) => FF === sF.imagesPerAtlas[cF])))) {
        const FF = `the pack's atlas is sheets of ${AF.join(", ")} layers, the built atlas's ${sF.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (AF.length < sF.imagesPerAtlas.length) throw new Error(FF);
        console.warn(FF)
      }
      return {
        atlasSheets: [],
        heldUntil: FF.heldUntil,
        texture: cF => {
          var IF, AF, iF;
          return null !== (IF = null !== (AF = null !== (iF = zF(FF.terrain.texture(cF), KF)) && void 0 !== iF ? iF : sF.animatedBlockTextures[cF]) && void 0 !== AF ? AF : sF.rotatedBlockTextures[cF]) && void 0 !== IF ? IF : function(FF, cF, IF) {
            var KF, sF;
            const AF = null !== (KF = uF.d[FF]) && void 0 !== KF ? KF : null;
            return null === AF ? null : null !== (sF = zF(cF.texture(FF), IF)) && void 0 !== sF ? sF : AF
          }(cF, FF, KF)
        },
        decoded: cF => {
          const IF = (0, bF.k)(cF);
          return null === IF ? null : (async cF => {
            const IF = FF.sheetPixels.at(cF);
            if (IF) {
              FF.sheetPixels[cF] = null;
              const KF = iF > 0 ? IF.byteLength / (4 * iF) : 0;
              return {
                width: iF,
                height: KF,
                pixels: new Uint8Array(IF.buffer, IF.byteOffset, IF.byteLength)
              }
            }
            const sF = FF.terrain.atlasSheets.at(cF);
            if (void 0 === sF) throw new Error(`the pack has no atlas sheet ${cF}`);
            const AF = zF(sF, KF);
            if (null === AF) throw new Error(`the pack's atlas sheet ${cF} isn't a pack file`);
            return (0, bF.s)(AF)
          })(IF)
        }
      }
    }
    const JF = new WeakMap;

    function SF(FF, cF) {
      if (null === FF) return null;
      let IF = JF.get(FF);
      void 0 === IF && (IF = {}, JF.set(FF, IF));
      const KF = IF[cF];
      if (void 0 !== KF) return KF;
      const {
        armourAtlasUrl: sF,
        texture: AF,
        model: uF
      } = FF, iF = {
        armourAtlasUrl: () => zF(sF, cF),
        textureUrl: FF => zF(AF(FF), cF),
        modelUrl: FF => zF(uF(FF), cF)
      };
      return IF[cF] = iF, iF
    }
    class VF {
      constructor(FF) {
        this.host = FF, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (FF, cF, KF) => {
          const {
            backend: sF
          } = this.host, AF = GF(sF);
          if ("webgl1" !== sF) return AF;
          const [uF, iF] = await Promise.all([IF.e(259).then((() => IF(36690))), null !== (FF = null === (cF = (KF = this.host).maxTextureSize) || void 0 === cF ? void 0 : cF.call(KF)) && void 0 !== FF ? FF : null]);
          return QF(AF, uF.imagesPerAtlas.length * Math.max(0, ...uF.imagesPerAtlas), iF)
        })().catch((FF => {
          throw this.maxWidth = null, FF
        })), this.maxWidth
      }
      files() {
        return SF(this.assets, this.owner)
      }
      start() {
        let FF = null;
        const cF = this.host.feed.subscribe((cF => {
          const IF = ++this.latest,
            KF = null !== cF.gameSource ? "game" : null !== FF && null !== FF.gameSource ? "join" : "page";
          FF = cF, this.host.settling(), this.assetsFor(cF).then((FF => this.apply(IF, FF, cF, KF).catch((FF => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", FF)
          }))), (FF => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", FF), this.settled(IF, cF, null, {
              error: FF,
              source: KF
            })
          }))
        }));
        return () => {
          cF(), this.latest++, this.ended = !0
        }
      }
      async apply(FF, cF, IF, KF) {
        const {
          host: sF
        } = this;
        if (FF !== this.latest || sF.stopped()) return;
        const AF = (0, iF.k)(IF);
        if (this.texturesIn(cF, AF) && 0 === this.swapping) return void this.settled(FF, IF, SF(cF, AF));
        let uF;
        this.swapping++;
        let oF = null;
        try {
          uF = await sF.terrain.swap((FF => {
            var cF;
            sF.warn(`texture pack texture ${null!==(cF=FF.name)&&void 0!==cF?cF:"(all)"} failed`, FF.error), null !== FF.name && null === (0, bF.k)(FF.name) || (oF = FF.error)
          }), (async () => sF.sourcesOf ? sF.sourcesOf(cF) : null === cF ? (0, bF.o)() : BF(cF, await this.maxLayerWidth(), AF)), {
            wholeAtlas: null !== cF,
            wanted: () => FF === this.latest
          })
        } catch (rF) {
          return sF.warn("the texture pack's swap failed: the textures in stay", rF), void this.settled(FF, IF, null, {
            error: rF,
            source: KF
          })
        } finally {
          this.swapping--
        }
        if (!0 !== uF || this.ended) this.settled(FF, IF, null, {
          error: oF,
          source: KF
        });
        else {
          sF.landed(), this.assets = cF, this.owner = AF;
          try {
            sF.packSwapped()
          } finally {
            this.settled(FF, IF, this.files())
          }
        }
      }
      async assetsFor(FF) {
        var cF;
        return (null !== (cF = this.host.assetsOf) && void 0 !== cF ? cF : oF.g)(FF, await this.maxLayerWidth())
      }
      texturesIn(FF, cF) {
        return FF === this.assets && (null === FF || cF === this.owner)
      }
      settled(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        FF !== this.latest || this.ended || this.host.stopped() || this.host.settled(cF, IF, KF)
      }
    }
  },
  57462: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      followPagePackFiles: () => AF
    });
    var KF = IF(57444),
      sF = IF(57458);

    function AF(FF, cF, IF, AF, uF) {
      let iF, bF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF => (0, sF.g)(FF, (0, KF.deviceMaxLayerWidth)(IF)),
        oF = 0,
        rF = null;
      const GF = () => {
          if (null === rF || null !== rF.gameSource && !cF.showsPage()) return;
          const IF = null === rF.gameSource ? rF : FF.playerState();
          if (IF.pack === iF) return;
          iF = IF.pack;
          const sF = ++oF;
          bF(IF).then((FF => {
            sF === oF && AF((0, KF.packFilesOf)(FF, "player"))
          }), (FF => {
            sF === oF && (iF = void 0), uF("the texture pack's files couldn't be had for the previews: the files in stay", FF)
          }))
        },
        kF = FF.subscribe((FF => {
          rF = FF, GF()
        })),
        QF = FF.onPlayerPackChange(GF),
        YF = cF.onPageShown(GF);
      return () => {
        kF(), QF(), YF(), oF++
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);