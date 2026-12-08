export const id = 59;
export const ids = [59];
export const modules = {
  58635: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      MAX_LAYER_WIDTH: () => IP,
      PackTextures: () => HP,
      deviceMaxLayerWidth: () => gP,
      layerWidthFor: () => yP,
      packFileUrl: () => zP,
      packFilesOf: () => LP,
      packTerrainSources: () => pP,
      webgl1GridColumns: () => jP,
      webgl1LayerWidth: () => vP
    });
    var AP = RP(5986),
      fP = RP(4490),
      sP = RP(39668),
      SP = RP(39830),
      GP = RP(58638),
      lP = RP(39828),
      wP = RP(58640);
    const IP = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function gP(PP) {
      return (0, fP.e)() || (0, AP.h)() ? Math.min(IP[PP], 64) : IP[PP]
    }

    function jP(PP) {
      const JP = Math.ceil(Math.log2(Math.max(1, PP)));
      return 2 ** Math.ceil(JP / 2)
    }

    function vP(PP, JP, RP) {
      const AP = null !== RP && RP > 0 ? RP : sP.c.limits.MAX_TEXTURE_SIZE;
      return yP(Math.max(1, Math.floor(AP / jP(JP))), PP)
    }

    function yP(PP, JP) {
      let RP = 1;
      for (; 2 * RP <= Math.min(PP, JP);) RP *= 2;
      return RP
    }

    function zP(PP, JP) {
      return "string" !== typeof PP || "" === PP ? null : "player" === JP || (0, GP.e)(PP) ? PP : null
    }
    async function pP(PP, JP, AP) {
      const fP = await RP.e(263).then((() => RP(37343))),
        {
          sheetLayout: sP,
          sheetWidth: GP
        } = PP;
      if (GP > JP) throw new Error(`the pack's atlas is ${GP} px wide, not within ${JP} px`);
      if (!(sP.length === fP.imagesPerAtlas.length && sP.every(((PP, JP) => PP === fP.imagesPerAtlas[JP])))) {
        const PP = `the pack's atlas is sheets of ${sP.join(", ")} layers, the built atlas's ${fP.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (sP.length < fP.imagesPerAtlas.length) throw new Error(PP);
        console.warn(PP)
      }
      return {
        atlasSheets: [],
        heldUntil: PP.heldUntil,
        texture: JP => {
          var RP, sP, GP;
          return null !== (RP = null !== (sP = null !== (GP = zP(PP.terrain.texture(JP), AP)) && void 0 !== GP ? GP : fP.animatedBlockTextures[JP]) && void 0 !== sP ? sP : fP.rotatedBlockTextures[JP]) && void 0 !== RP ? RP : function(PP, JP, RP) {
            var AP, fP;
            const sP = null !== (AP = SP.e[PP]) && void 0 !== AP ? AP : null;
            return null === sP ? null : null !== (fP = zP(JP.texture(PP), RP)) && void 0 !== fP ? fP : sP
          }(JP, PP, AP)
        },
        decoded: JP => {
          const RP = (0, lP.l)(JP);
          return null === RP ? null : (async JP => {
            const RP = PP.sheetPixels.at(JP);
            if (RP) {
              PP.sheetPixels[JP] = null;
              const AP = GP > 0 ? RP.byteLength / (4 * GP) : 0;
              return {
                width: GP,
                height: AP,
                pixels: new Uint8Array(RP.buffer, RP.byteOffset, RP.byteLength)
              }
            }
            const fP = PP.terrain.atlasSheets.at(JP);
            if (void 0 === fP) throw new Error(`the pack has no atlas sheet ${JP}`);
            const sP = zP(fP, AP);
            if (null === sP) throw new Error(`the pack's atlas sheet ${JP} isn't a pack file`);
            return (0, lP.q)(sP)
          })(RP)
        }
      }
    }
    const xP = new WeakMap;

    function LP(PP, JP) {
      if (null === PP) return null;
      let RP = xP.get(PP);
      void 0 === RP && (RP = {}, xP.set(PP, RP));
      const AP = RP[JP];
      if (void 0 !== AP) return AP;
      const {
        armourAtlasUrl: fP,
        texture: sP,
        model: SP
      } = PP, GP = {
        armourAtlasUrl: () => zP(fP, JP),
        textureUrl: PP => zP(sP(PP), JP),
        modelUrl: PP => zP(SP(PP), JP)
      };
      return RP[JP] = GP, GP
    }
    class HP {
      constructor(PP) {
        this.host = PP, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (PP, JP, AP) => {
          const {
            backend: fP
          } = this.host, sP = gP(fP);
          if ("webgl1" !== fP) return sP;
          const [SP, GP] = await Promise.all([RP.e(263).then((() => RP(37343))), null !== (PP = null === (JP = (AP = this.host).maxTextureSize) || void 0 === JP ? void 0 : JP.call(AP)) && void 0 !== PP ? PP : null]);
          return vP(sP, SP.imagesPerAtlas.length * Math.max(0, ...SP.imagesPerAtlas), GP)
        })().catch((PP => {
          throw this.maxWidth = null, PP
        })), this.maxWidth
      }
      files() {
        return LP(this.assets, this.owner)
      }
      start() {
        let PP = null;
        const JP = this.host.feed.subscribe((JP => {
          const RP = ++this.latest,
            AP = null !== JP.gameSource ? "game" : null !== PP && null !== PP.gameSource ? "join" : "page";
          PP = JP, this.host.settling(), this.assetsFor(JP).then((PP => this.apply(RP, PP, JP, AP).catch((PP => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", PP)
          }))), (PP => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", PP), this.settled(RP, JP, null, {
              error: PP,
              source: AP
            })
          }))
        }));
        return () => {
          JP(), this.latest++, this.ended = !0
        }
      }
      async apply(PP, JP, RP, AP) {
        const {
          host: fP
        } = this;
        if (PP !== this.latest || fP.stopped()) return;
        const sP = (0, GP.k)(RP);
        if (this.texturesIn(JP, sP) && 0 === this.swapping) return void this.settled(PP, RP, LP(JP, sP));
        let SP;
        this.swapping++;
        let wP = null;
        try {
          SP = await fP.terrain.swap((PP => {
            var JP;
            fP.warn(`texture pack texture ${null!==(JP=PP.name)&&void 0!==JP?JP:"(all)"} failed`, PP.error), null !== PP.name && null === (0, lP.l)(PP.name) || (wP = PP.error)
          }), (async () => fP.sourcesOf ? fP.sourcesOf(JP) : null === JP ? (0, lP.m)() : pP(JP, await this.maxLayerWidth(), sP)), {
            wholeAtlas: null !== JP,
            wanted: () => PP === this.latest
          })
        } catch (IP) {
          return fP.warn("the texture pack's swap failed: the textures in stay", IP), void this.settled(PP, RP, null, {
            error: IP,
            source: AP
          })
        } finally {
          this.swapping--
        }
        if (!0 !== SP || this.ended) this.settled(PP, RP, null, {
          error: wP,
          source: AP
        });
        else {
          fP.landed(), this.assets = JP, this.owner = sP;
          try {
            fP.packSwapped()
          } finally {
            this.settled(PP, RP, this.files())
          }
        }
      }
      async assetsFor(PP) {
        var JP;
        return (null !== (JP = this.host.assetsOf) && void 0 !== JP ? JP : wP.f)(PP, await this.maxLayerWidth())
      }
      texturesIn(PP, JP) {
        return PP === this.assets && (null === PP || JP === this.owner)
      }
      settled(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        PP !== this.latest || this.ended || this.host.stopped() || this.host.settled(JP, RP, AP)
      }
    }
  },
  58646: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      followPagePackFiles: () => sP
    });
    var AP = RP(58635),
      fP = RP(58640);

    function sP(PP, JP, RP, sP, SP) {
      let GP, lP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : PP => (0, fP.f)(PP, (0, AP.deviceMaxLayerWidth)(RP)),
        wP = 0,
        IP = null;
      const gP = () => {
          if (null === IP || null !== IP.gameSource && !JP.showsPage()) return;
          const RP = null === IP.gameSource ? IP : PP.playerState();
          if (RP.pack === GP) return;
          GP = RP.pack;
          const fP = ++wP;
          lP(RP).then((PP => {
            fP === wP && sP((0, AP.packFilesOf)(PP, "player"))
          }), (PP => {
            fP === wP && (GP = void 0), SP("the texture pack's files couldn't be had for the previews: the files in stay", PP)
          }))
        },
        jP = PP.subscribe((PP => {
          IP = PP, gP()
        })),
        vP = PP.onPlayerPackChange(gP),
        yP = JP.onPageShown(gP);
      return () => {
        jP(), vP(), yP(), wP++
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);