export const id = 57;
export const ids = [57];
export const modules = {
  56369: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      MAX_LAYER_WIDTH: () => ZV,
      PackTextures: () => sV,
      deviceMaxLayerWidth: () => cV,
      layerWidthFor: () => LV,
      packFileUrl: () => TV,
      packFilesOf: () => eV,
      packTerrainSources: () => wV,
      webgl1GridColumns: () => bV,
      webgl1LayerWidth: () => kV
    });
    var tV = PV(5650),
      pV = PV(4261),
      fV = PV(38941),
      IV = PV(39111),
      SV = PV(56372),
      gV = PV(39108),
      jV = PV(56378);
    const ZV = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function cV(VV) {
      return (0, pV.e)() || (0, tV.o)() ? Math.min(ZV[VV], 64) : ZV[VV]
    }

    function bV(VV) {
      const XV = Math.ceil(Math.log2(Math.max(1, VV)));
      return 2 ** Math.ceil(XV / 2)
    }

    function kV(VV, XV, PV) {
      const tV = null !== PV && PV > 0 ? PV : fV.c.limits.MAX_TEXTURE_SIZE;
      return LV(Math.max(1, Math.floor(tV / bV(XV))), VV)
    }

    function LV(VV, XV) {
      let PV = 1;
      for (; 2 * PV <= Math.min(VV, XV);) PV *= 2;
      return PV
    }

    function TV(VV, XV) {
      return "string" !== typeof VV || "" === VV ? null : "player" === XV || (0, SV.e)(VV) ? VV : null
    }
    async function wV(VV, XV, tV) {
      const pV = await PV.e(249).then((() => PV(36663))),
        {
          sheetLayout: fV,
          sheetWidth: SV
        } = VV;
      if (SV > XV) throw new Error(`the pack's atlas is ${SV} px wide, not within ${XV} px`);
      if (!(fV.length === pV.imagesPerAtlas.length && fV.every(((VV, XV) => VV === pV.imagesPerAtlas[XV])))) {
        const VV = `the pack's atlas is sheets of ${fV.join(", ")} layers, the built atlas's ${pV.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (fV.length < pV.imagesPerAtlas.length) throw new Error(VV);
        console.warn(VV)
      }
      return {
        atlasSheets: [],
        heldUntil: VV.heldUntil,
        texture: XV => {
          var PV, fV, SV;
          return null !== (PV = null !== (fV = null !== (SV = TV(VV.terrain.texture(XV), tV)) && void 0 !== SV ? SV : pV.animatedBlockTextures[XV]) && void 0 !== fV ? fV : pV.rotatedBlockTextures[XV]) && void 0 !== PV ? PV : function(VV, XV, PV) {
            var tV, pV;
            const fV = null !== (tV = IV.d[VV]) && void 0 !== tV ? tV : null;
            return null === fV ? null : null !== (pV = TV(XV.texture(VV), PV)) && void 0 !== pV ? pV : fV
          }(XV, VV, tV)
        },
        decoded: XV => {
          const PV = (0, gV.k)(XV);
          return null === PV ? null : (async XV => {
            const PV = VV.sheetPixels.at(XV);
            if (PV) {
              VV.sheetPixels[XV] = null;
              const tV = SV > 0 ? PV.byteLength / (4 * SV) : 0;
              return {
                width: SV,
                height: tV,
                pixels: new Uint8Array(PV.buffer, PV.byteOffset, PV.byteLength)
              }
            }
            const pV = VV.terrain.atlasSheets.at(XV);
            if (void 0 === pV) throw new Error(`the pack has no atlas sheet ${XV}`);
            const fV = TV(pV, tV);
            if (null === fV) throw new Error(`the pack's atlas sheet ${XV} isn't a pack file`);
            return (0, gV.s)(fV)
          })(PV)
        }
      }
    }
    const nV = new WeakMap;

    function eV(VV, XV) {
      if (null === VV) return null;
      let PV = nV.get(VV);
      void 0 === PV && (PV = {}, nV.set(VV, PV));
      const tV = PV[XV];
      if (void 0 !== tV) return tV;
      const {
        armourAtlasUrl: pV,
        texture: fV,
        model: IV
      } = VV, SV = {
        armourAtlasUrl: () => TV(pV, XV),
        textureUrl: VV => TV(fV(VV), XV),
        modelUrl: VV => TV(IV(VV), XV)
      };
      return PV[XV] = SV, SV
    }
    class sV {
      constructor(VV) {
        this.host = VV, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (VV, XV, tV) => {
          const {
            backend: pV
          } = this.host, fV = cV(pV);
          if ("webgl1" !== pV) return fV;
          const [IV, SV] = await Promise.all([PV.e(249).then((() => PV(36663))), null !== (VV = null === (XV = (tV = this.host).maxTextureSize) || void 0 === XV ? void 0 : XV.call(tV)) && void 0 !== VV ? VV : null]);
          return kV(fV, IV.imagesPerAtlas.length * Math.max(0, ...IV.imagesPerAtlas), SV)
        })().catch((VV => {
          throw this.maxWidth = null, VV
        })), this.maxWidth
      }
      files() {
        return eV(this.assets, this.owner)
      }
      start() {
        let VV = null;
        const XV = this.host.feed.subscribe((XV => {
          const PV = ++this.latest,
            tV = null !== XV.gameSource ? "game" : null !== VV && null !== VV.gameSource ? "join" : "page";
          VV = XV, this.host.settling(), this.assetsFor(XV).then((VV => this.apply(PV, VV, XV, tV).catch((VV => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", VV)
          }))), (VV => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", VV), this.settled(PV, XV, null, {
              error: VV,
              source: tV
            })
          }))
        }));
        return () => {
          XV(), this.latest++, this.ended = !0
        }
      }
      async apply(VV, XV, PV, tV) {
        const {
          host: pV
        } = this;
        if (VV !== this.latest || pV.stopped()) return;
        const fV = (0, SV.m)(PV);
        if (this.texturesIn(XV, fV) && 0 === this.swapping) return void this.settled(VV, PV, eV(XV, fV));
        let IV;
        this.swapping++;
        let jV = null;
        try {
          IV = await pV.terrain.swap((VV => {
            var XV;
            pV.warn(`texture pack texture ${null!==(XV=VV.name)&&void 0!==XV?XV:"(all)"} failed`, VV.error), null !== VV.name && null === (0, gV.k)(VV.name) || (jV = VV.error)
          }), (async () => pV.sourcesOf ? pV.sourcesOf(XV) : null === XV ? (0, gV.o)() : wV(XV, await this.maxLayerWidth(), fV)), {
            wholeAtlas: null !== XV,
            wanted: () => VV === this.latest
          })
        } catch (ZV) {
          return pV.warn("the texture pack's swap failed: the textures in stay", ZV), void this.settled(VV, PV, null, {
            error: ZV,
            source: tV
          })
        } finally {
          this.swapping--
        }
        if (!0 !== IV || this.ended) this.settled(VV, PV, null, {
          error: jV,
          source: tV
        });
        else {
          pV.landed(), this.assets = XV, this.owner = fV;
          try {
            pV.packSwapped()
          } finally {
            this.settled(VV, PV, this.files())
          }
        }
      }
      async assetsFor(VV) {
        var XV;
        return (null !== (XV = this.host.assetsOf) && void 0 !== XV ? XV : jV.l)(VV, await this.maxLayerWidth())
      }
      texturesIn(VV, XV) {
        return VV === this.assets && (null === VV || XV === this.owner)
      }
      settled(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        VV !== this.latest || this.ended || this.host.stopped() || this.host.settled(XV, PV, tV)
      }
    }
  },
  56384: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      followPagePackFiles: () => fV
    });
    var tV = PV(56369),
      pV = PV(56378);

    function fV(VV, XV, PV, fV, IV) {
      let SV, gV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV => (0, pV.l)(VV, (0, tV.deviceMaxLayerWidth)(PV)),
        jV = 0,
        ZV = null;
      const cV = () => {
          if (null === ZV || null !== ZV.gameSource && !XV.showsPage()) return;
          const PV = null === ZV.gameSource ? ZV : VV.playerState();
          if (PV.pack === SV) return;
          SV = PV.pack;
          const pV = ++jV;
          gV(PV).then((VV => {
            pV === jV && fV((0, tV.packFilesOf)(VV, "player"))
          }), (VV => {
            pV === jV && (SV = void 0), IV("the texture pack's files couldn't be had for the previews: the files in stay", VV)
          }))
        },
        bV = VV.subscribe((VV => {
          ZV = VV, cV()
        })),
        kV = VV.onPlayerPackChange(cV),
        LV = XV.onPageShown(cV);
      return () => {
        bV(), kV(), LV(), jV++
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);