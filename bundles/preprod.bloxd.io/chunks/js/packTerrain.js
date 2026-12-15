export const id = 63;
export const ids = [63];
export const modules = {
  56494: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      MAX_LAYER_WIDTH: () => zD,
      PackTextures: () => LD,
      deviceMaxLayerWidth: () => jD,
      layerWidthFor: () => yD,
      packFileUrl: () => hD,
      packFilesOf: () => BD,
      packTerrainSources: () => rD,
      webgl1GridColumns: () => tD,
      webgl1LayerWidth: () => eD
    });
    var kD = FD(6615),
      sD = FD(3132),
      UD = FD(41407),
      xD = FD(41610),
      dD = FD(56500),
      uD = FD(41602),
      pD = FD(56506);
    const zD = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function jD(DD) {
      return (0, sD.d)() || (0, kD.h)() ? Math.min(zD[DD], 64) : zD[DD]
    }

    function tD(DD) {
      const JD = Math.ceil(Math.log2(Math.max(1, DD)));
      return 2 ** Math.ceil(JD / 2)
    }

    function eD(DD, JD, FD) {
      const kD = null !== FD && FD > 0 ? FD : UD.c.limits.MAX_TEXTURE_SIZE;
      return yD(Math.max(1, Math.floor(kD / tD(JD))), DD)
    }

    function yD(DD, JD) {
      let FD = 1;
      for (; 2 * FD <= Math.min(DD, JD);) FD *= 2;
      return FD
    }

    function hD(DD, JD) {
      return "string" !== typeof DD || "" === DD ? null : "player" === JD || (0, dD.c)(DD) ? DD : null
    }
    async function rD(DD, JD, kD) {
      const sD = await FD.e(10).then((() => FD(39111))),
        {
          sheetLayout: UD,
          sheetWidth: dD
        } = DD;
      if (dD > JD) throw new Error(`the pack's atlas is ${dD} px wide, not within ${JD} px`);
      if (!(UD.length === sD.imagesPerAtlas.length && UD.every(((DD, JD) => DD === sD.imagesPerAtlas[JD])))) {
        const DD = `the pack's atlas is sheets of ${UD.join(", ")} layers, the built atlas's ${sD.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (UD.length < sD.imagesPerAtlas.length) throw new Error(DD);
        console.warn(DD)
      }
      return {
        atlasSheets: [],
        heldUntil: DD.heldUntil,
        texture: JD => {
          var FD, UD, dD;
          return null !== (FD = null !== (UD = null !== (dD = hD(DD.terrain.texture(JD), kD)) && void 0 !== dD ? dD : sD.animatedBlockTextures[JD]) && void 0 !== UD ? UD : sD.rotatedBlockTextures[JD]) && void 0 !== FD ? FD : function(DD, JD, FD) {
            var kD, sD;
            const UD = null !== (kD = xD.d[DD]) && void 0 !== kD ? kD : null;
            return null === UD ? null : null !== (sD = hD(JD.texture(DD), FD)) && void 0 !== sD ? sD : UD
          }(JD, DD, kD)
        },
        decoded: JD => {
          const FD = (0, uD.i)(JD);
          return null === FD ? null : (async JD => {
            const FD = DD.sheetPixels.at(JD);
            if (FD) {
              DD.sheetPixels[JD] = null;
              const kD = dD > 0 ? FD.byteLength / (4 * dD) : 0;
              return {
                width: dD,
                height: kD,
                pixels: new Uint8Array(FD.buffer, FD.byteOffset, FD.byteLength)
              }
            }
            const sD = DD.terrain.atlasSheets.at(JD);
            if (void 0 === sD) throw new Error(`the pack has no atlas sheet ${JD}`);
            const UD = hD(sD, kD);
            if (null === UD) throw new Error(`the pack's atlas sheet ${JD} isn't a pack file`);
            return (0, uD.n)(UD)
          })(FD)
        }
      }
    }
    const GD = new WeakMap;

    function BD(DD, JD) {
      if (null === DD) return null;
      let FD = GD.get(DD);
      void 0 === FD && (FD = {}, GD.set(DD, FD));
      const kD = FD[JD];
      if (void 0 !== kD) return kD;
      const {
        armourAtlasUrl: sD,
        texture: UD,
        model: xD
      } = DD, dD = {
        armourAtlasUrl: () => hD(sD, JD),
        textureUrl: DD => hD(UD(DD), JD),
        modelUrl: DD => hD(xD(DD), JD)
      };
      return FD[JD] = dD, dD
    }
    class LD {
      constructor(DD) {
        this.host = DD, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (DD, JD, kD) => {
          const {
            backend: sD
          } = this.host, UD = jD(sD);
          if ("webgl1" !== sD) return UD;
          const [xD, dD] = await Promise.all([FD.e(10).then((() => FD(39111))), null !== (DD = null === (JD = (kD = this.host).maxTextureSize) || void 0 === JD ? void 0 : JD.call(kD)) && void 0 !== DD ? DD : null]);
          return eD(UD, xD.imagesPerAtlas.length * Math.max(0, ...xD.imagesPerAtlas), dD)
        })().catch((DD => {
          throw this.maxWidth = null, DD
        })), this.maxWidth
      }
      files() {
        return BD(this.assets, this.owner)
      }
      start() {
        let DD = null;
        const JD = this.host.feed.subscribe((JD => {
          const FD = ++this.latest,
            kD = null !== JD.gameSource ? "game" : null !== DD && null !== DD.gameSource ? "join" : "page";
          DD = JD, this.host.settling(), this.assetsFor(JD).then((DD => this.apply(FD, DD, JD, kD).catch((DD => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", DD)
          }))), (DD => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", DD), this.settled(FD, JD, null, {
              error: DD,
              source: kD
            })
          }))
        }));
        return () => {
          JD(), this.latest++, this.ended = !0
        }
      }
      async apply(DD, JD, FD, kD) {
        const {
          host: sD
        } = this;
        if (DD !== this.latest || sD.stopped()) return;
        const UD = (0, dD.f)(FD);
        if (this.texturesIn(JD, UD) && 0 === this.swapping) return void this.settled(DD, FD, BD(JD, UD));
        let xD;
        this.swapping++;
        let pD = null;
        try {
          xD = await sD.terrain.swap((DD => {
            var JD;
            sD.warn(`texture pack texture ${null!==(JD=DD.name)&&void 0!==JD?JD:"(all)"} failed`, DD.error), null !== DD.name && null === (0, uD.i)(DD.name) || (pD = DD.error)
          }), (async () => sD.sourcesOf ? sD.sourcesOf(JD) : null === JD ? (0, uD.l)() : rD(JD, await this.maxLayerWidth(), UD)), {
            wholeAtlas: null !== JD,
            wanted: () => DD === this.latest
          })
        } catch (zD) {
          return sD.warn("the texture pack's swap failed: the textures in stay", zD), void this.settled(DD, FD, null, {
            error: zD,
            source: kD
          })
        } finally {
          this.swapping--
        }
        if (!0 !== xD || this.ended) this.settled(DD, FD, null, {
          error: pD,
          source: kD
        });
        else {
          sD.landed(), this.assets = JD, this.owner = UD;
          try {
            sD.packSwapped()
          } finally {
            this.settled(DD, FD, this.files())
          }
        }
      }
      async assetsFor(DD) {
        var JD;
        return (null !== (JD = this.host.assetsOf) && void 0 !== JD ? JD : pD.i)(DD, await this.maxLayerWidth())
      }
      texturesIn(DD, JD) {
        return DD === this.assets && (null === DD || JD === this.owner)
      }
      settled(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        DD !== this.latest || this.ended || this.host.stopped() || this.host.settled(JD, FD, kD)
      }
    }
  },
  56511: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      followPagePackFiles: () => UD
    });
    var kD = FD(56494),
      sD = FD(56506);

    function UD(DD, JD, FD, UD, xD) {
      let dD, uD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD => (0, sD.i)(DD, (0, kD.deviceMaxLayerWidth)(FD)),
        pD = 0,
        zD = null;
      const jD = () => {
          if (null === zD || null !== zD.gameSource && !JD.showsPage()) return;
          const FD = null === zD.gameSource ? zD : DD.playerState();
          if (FD.pack === dD) return;
          dD = FD.pack;
          const sD = ++pD;
          uD(FD).then((DD => {
            sD === pD && UD((0, kD.packFilesOf)(DD, "player"))
          }), (DD => {
            sD === pD && (dD = void 0), xD("the texture pack's files couldn't be had for the previews: the files in stay", DD)
          }))
        },
        tD = DD.subscribe((DD => {
          zD = DD, jD()
        })),
        eD = DD.onPlayerPackChange(jD),
        yD = JD.onPageShown(jD);
      return () => {
        tD(), eD(), yD(), pD++
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);