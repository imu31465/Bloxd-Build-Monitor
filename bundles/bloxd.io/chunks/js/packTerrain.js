export const id = 65;
export const ids = [65];
export const modules = {
  56752: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      MAX_LAYER_WIDTH: () => qU,
      PackTextures: () => tU,
      deviceMaxLayerWidth: () => uU,
      layerWidthFor: () => JU,
      packFileUrl: () => WU,
      packFilesOf: () => fU,
      packTerrainSources: () => aU,
      webgl1GridColumns: () => AU,
      webgl1LayerWidth: () => lU
    });
    var nU = eU(7007),
      FU = eU(3214),
      OU = eU(41819),
      pU = eU(42013),
      KU = eU(56755),
      TU = eU(42010),
      wU = eU(56763);
    const qU = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function uU(UU) {
      return (0, FU.b)() || (0, nU.m)() ? Math.min(qU[UU], 64) : qU[UU]
    }

    function AU(UU) {
      const jU = Math.ceil(Math.log2(Math.max(1, UU)));
      return 2 ** Math.ceil(jU / 2)
    }

    function lU(UU, jU, eU) {
      const nU = null !== eU && eU > 0 ? eU : OU.e.limits.MAX_TEXTURE_SIZE;
      return JU(Math.max(1, Math.floor(nU / AU(jU))), UU)
    }

    function JU(UU, jU) {
      let eU = 1;
      for (; 2 * eU <= Math.min(UU, jU);) eU *= 2;
      return eU
    }

    function WU(UU, jU) {
      return "string" !== typeof UU || "" === UU ? null : "player" === jU || (0, KU.b)(UU) ? UU : null
    }
    async function aU(UU, jU, nU) {
      const FU = await eU.e(10).then((() => eU(39671))),
        {
          sheetLayout: OU,
          sheetWidth: KU
        } = UU;
      if (KU > jU) throw new Error(`the pack's atlas is ${KU} px wide, not within ${jU} px`);
      if (!(OU.length === FU.imagesPerAtlas.length && OU.every(((UU, jU) => UU === FU.imagesPerAtlas[jU])))) {
        const UU = `the pack's atlas is sheets of ${OU.join(", ")} layers, the built atlas's ${FU.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (OU.length < FU.imagesPerAtlas.length) throw new Error(UU);
        console.warn(UU)
      }
      return {
        atlasSheets: [],
        heldUntil: UU.heldUntil,
        texture: jU => {
          var eU, OU, KU;
          return null !== (eU = null !== (OU = null !== (KU = WU(UU.terrain.texture(jU), nU)) && void 0 !== KU ? KU : FU.animatedBlockTextures[jU]) && void 0 !== OU ? OU : FU.rotatedBlockTextures[jU]) && void 0 !== eU ? eU : function(UU, jU, eU) {
            var nU, FU;
            const OU = null !== (nU = pU.c[UU]) && void 0 !== nU ? nU : null;
            return null === OU ? null : null !== (FU = WU(jU.texture(UU), eU)) && void 0 !== FU ? FU : OU
          }(jU, UU, nU)
        },
        decoded: jU => {
          const eU = (0, TU.h)(jU);
          return null === eU ? null : (async jU => {
            const eU = UU.sheetPixels.at(jU);
            if (eU) {
              UU.sheetPixels[jU] = null;
              const nU = KU > 0 ? eU.byteLength / (4 * KU) : 0;
              return {
                width: KU,
                height: nU,
                pixels: new Uint8Array(eU.buffer, eU.byteOffset, eU.byteLength)
              }
            }
            const FU = UU.terrain.atlasSheets.at(jU);
            if (void 0 === FU) throw new Error(`the pack has no atlas sheet ${jU}`);
            const OU = WU(FU, nU);
            if (null === OU) throw new Error(`the pack's atlas sheet ${jU} isn't a pack file`);
            return (0, TU.n)(OU)
          })(eU)
        }
      }
    }
    const zU = new WeakMap;

    function fU(UU, jU) {
      if (null === UU) return null;
      let eU = zU.get(UU);
      void 0 === eU && (eU = {}, zU.set(UU, eU));
      const nU = eU[jU];
      if (void 0 !== nU) return nU;
      const {
        armourAtlasUrl: FU,
        texture: OU,
        model: pU
      } = UU, KU = {
        armourAtlasUrl: () => WU(FU, jU),
        textureUrl: UU => WU(OU(UU), jU),
        modelUrl: UU => WU(pU(UU), jU)
      };
      return eU[jU] = KU, KU
    }
    class tU {
      constructor(UU) {
        this.host = UU, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (UU, jU, nU) => {
          const {
            backend: FU
          } = this.host, OU = uU(FU);
          if ("webgl1" !== FU) return OU;
          const [pU, KU] = await Promise.all([eU.e(10).then((() => eU(39671))), null !== (UU = null === (jU = (nU = this.host).maxTextureSize) || void 0 === jU ? void 0 : jU.call(nU)) && void 0 !== UU ? UU : null]);
          return lU(OU, pU.imagesPerAtlas.length * Math.max(0, ...pU.imagesPerAtlas), KU)
        })().catch((UU => {
          throw this.maxWidth = null, UU
        })), this.maxWidth
      }
      files() {
        return fU(this.assets, this.owner)
      }
      start() {
        let UU = null;
        const jU = this.host.feed.subscribe((jU => {
          const eU = ++this.latest,
            nU = null !== jU.gameSource ? "game" : null !== UU && null !== UU.gameSource ? "join" : "page";
          UU = jU, this.host.settling(), this.assetsFor(jU).then((UU => this.apply(eU, UU, jU, nU).catch((UU => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", UU)
          }))), (UU => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", UU), this.settled(eU, jU, null, {
              error: UU,
              source: nU
            })
          }))
        }));
        return () => {
          jU(), this.latest++, this.ended = !0
        }
      }
      async apply(UU, jU, eU, nU) {
        const {
          host: FU
        } = this;
        if (UU !== this.latest || FU.stopped()) return;
        const OU = (0, KU.k)(eU);
        if (this.texturesIn(jU, OU) && 0 === this.swapping) return void this.settled(UU, eU, fU(jU, OU));
        let pU;
        this.swapping++;
        let wU = null;
        try {
          pU = await FU.terrain.swap((UU => {
            var jU;
            FU.warn(`texture pack texture ${null!==(jU=UU.name)&&void 0!==jU?jU:"(all)"} failed`, UU.error), null !== UU.name && null === (0, TU.h)(UU.name) || (wU = UU.error)
          }), (async () => FU.sourcesOf ? FU.sourcesOf(jU) : null === jU ? (0, TU.l)() : aU(jU, await this.maxLayerWidth(), OU)), {
            wholeAtlas: null !== jU,
            wanted: () => UU === this.latest
          })
        } catch (qU) {
          return FU.warn("the texture pack's swap failed: the textures in stay", qU), void this.settled(UU, eU, null, {
            error: qU,
            source: nU
          })
        } finally {
          this.swapping--
        }
        if (!0 !== pU || this.ended) this.settled(UU, eU, null, {
          error: wU,
          source: nU
        });
        else {
          FU.landed(), this.assets = jU, this.owner = OU;
          try {
            FU.packSwapped()
          } finally {
            this.settled(UU, eU, this.files())
          }
        }
      }
      async assetsFor(UU) {
        var jU;
        return (null !== (jU = this.host.assetsOf) && void 0 !== jU ? jU : wU.d)(UU, await this.maxLayerWidth())
      }
      texturesIn(UU, jU) {
        return UU === this.assets && (null === UU || jU === this.owner)
      }
      settled(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        UU !== this.latest || this.ended || this.host.stopped() || this.host.settled(jU, eU, nU)
      }
    }
  },
  56770: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      followPagePackFiles: () => OU
    });
    var nU = eU(56752),
      FU = eU(56763);

    function OU(UU, jU, eU, OU, pU) {
      let KU, TU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU => (0, FU.d)(UU, (0, nU.deviceMaxLayerWidth)(eU)),
        wU = 0,
        qU = null;
      const uU = () => {
          if (null === qU || null !== qU.gameSource && !jU.showsPage()) return;
          const eU = null === qU.gameSource ? qU : UU.playerState();
          if (eU.pack === KU) return;
          KU = eU.pack;
          const FU = ++wU;
          TU(eU).then((UU => {
            FU === wU && OU((0, nU.packFilesOf)(UU, "player"))
          }), (UU => {
            FU === wU && (KU = void 0), pU("the texture pack's files couldn't be had for the previews: the files in stay", UU)
          }))
        },
        AU = UU.subscribe((UU => {
          qU = UU, uU()
        })),
        lU = UU.onPlayerPackChange(uU),
        JU = jU.onPageShown(uU);
      return () => {
        AU(), lU(), JU(), wU++
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);