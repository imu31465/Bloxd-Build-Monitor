export const id = 65;
export const ids = [65];
export const modules = {
  57180: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      MAX_LAYER_WIDTH: () => uI,
      PackTextures: () => qI,
      deviceMaxLayerWidth: () => xI,
      layerWidthFor: () => PI,
      packFileUrl: () => DI,
      packFilesOf: () => HI,
      packTerrainSources: () => LI,
      webgl1GridColumns: () => kI,
      webgl1LayerWidth: () => eI
    });
    var pI = iI(6903),
      rI = iI(3174),
      mI = iI(41801),
      EI = iI(42014),
      gI = iI(57187),
      wI = iI(42008),
      MI = iI(57193);
    const uI = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function xI(II) {
      return (0, rI.b)() || (0, pI.m)() ? Math.min(uI[II], 64) : uI[II]
    }

    function kI(II) {
      const JI = Math.ceil(Math.log2(Math.max(1, II)));
      return 2 ** Math.ceil(JI / 2)
    }

    function eI(II, JI, iI) {
      const pI = null !== iI && iI > 0 ? iI : mI.c.limits.MAX_TEXTURE_SIZE;
      return PI(Math.max(1, Math.floor(pI / kI(JI))), II)
    }

    function PI(II, JI) {
      let iI = 1;
      for (; 2 * iI <= Math.min(II, JI);) iI *= 2;
      return iI
    }

    function DI(II, JI) {
      return "string" !== typeof II || "" === II ? null : "player" === JI || (0, gI.d)(II) ? II : null
    }
    async function LI(II, JI, pI) {
      const rI = await iI.e(10).then((() => iI(39517))),
        {
          sheetLayout: mI,
          sheetWidth: gI
        } = II;
      if (gI > JI) throw new Error(`the pack's atlas is ${gI} px wide, not within ${JI} px`);
      if (!(mI.length === rI.imagesPerAtlas.length && mI.every(((II, JI) => II === rI.imagesPerAtlas[JI])))) {
        const II = `the pack's atlas is sheets of ${mI.join(", ")} layers, the built atlas's ${rI.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (mI.length < rI.imagesPerAtlas.length) throw new Error(II);
        console.warn(II)
      }
      return {
        atlasSheets: [],
        heldUntil: II.heldUntil,
        texture: JI => {
          var iI, mI, gI;
          return null !== (iI = null !== (mI = null !== (gI = DI(II.terrain.texture(JI), pI)) && void 0 !== gI ? gI : rI.animatedBlockTextures[JI]) && void 0 !== mI ? mI : rI.rotatedBlockTextures[JI]) && void 0 !== iI ? iI : function(II, JI, iI) {
            var pI, rI;
            const mI = null !== (pI = EI.b[II]) && void 0 !== pI ? pI : null;
            return null === mI ? null : null !== (rI = DI(JI.texture(II), iI)) && void 0 !== rI ? rI : mI
          }(JI, II, pI)
        },
        decoded: JI => {
          const iI = (0, wI.e)(JI);
          return null === iI ? null : (async JI => {
            const iI = II.sheetPixels.at(JI);
            if (iI) {
              II.sheetPixels[JI] = null;
              const pI = gI > 0 ? iI.byteLength / (4 * gI) : 0;
              return {
                width: gI,
                height: pI,
                pixels: new Uint8Array(iI.buffer, iI.byteOffset, iI.byteLength)
              }
            }
            const rI = II.terrain.atlasSheets.at(JI);
            if (void 0 === rI) throw new Error(`the pack has no atlas sheet ${JI}`);
            const mI = DI(rI, pI);
            if (null === mI) throw new Error(`the pack's atlas sheet ${JI} isn't a pack file`);
            return (0, wI.k)(mI)
          })(iI)
        }
      }
    }
    const XI = new WeakMap;

    function HI(II, JI) {
      if (null === II) return null;
      let iI = XI.get(II);
      void 0 === iI && (iI = {}, XI.set(II, iI));
      const pI = iI[JI];
      if (void 0 !== pI) return pI;
      const {
        armourAtlasUrl: rI,
        texture: mI,
        model: EI
      } = II, gI = {
        armourAtlasUrl: () => DI(rI, JI),
        textureUrl: II => DI(mI(II), JI),
        modelUrl: II => DI(EI(II), JI)
      };
      return iI[JI] = gI, gI
    }
    class qI {
      constructor(II) {
        this.host = II, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (II, JI, pI) => {
          const {
            backend: rI
          } = this.host, mI = xI(rI);
          if ("webgl1" !== rI) return mI;
          const [EI, gI] = await Promise.all([iI.e(10).then((() => iI(39517))), null !== (II = null === (JI = (pI = this.host).maxTextureSize) || void 0 === JI ? void 0 : JI.call(pI)) && void 0 !== II ? II : null]);
          return eI(mI, EI.imagesPerAtlas.length * Math.max(0, ...EI.imagesPerAtlas), gI)
        })().catch((II => {
          throw this.maxWidth = null, II
        })), this.maxWidth
      }
      files() {
        return HI(this.assets, this.owner)
      }
      start() {
        let II = null;
        const JI = this.host.feed.subscribe((JI => {
          const iI = ++this.latest,
            pI = null !== JI.gameSource ? "game" : null !== II && null !== II.gameSource ? "join" : "page";
          II = JI, this.host.settling(), this.assetsFor(JI).then((II => this.apply(iI, II, JI, pI).catch((II => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", II)
          }))), (II => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", II), this.settled(iI, JI, null, {
              error: II,
              source: pI
            })
          }))
        }));
        return () => {
          JI(), this.latest++, this.ended = !0
        }
      }
      async apply(II, JI, iI, pI) {
        const {
          host: rI
        } = this;
        if (II !== this.latest || rI.stopped()) return;
        const mI = (0, gI.o)(iI);
        if (this.texturesIn(JI, mI) && 0 === this.swapping) return void this.settled(II, iI, HI(JI, mI));
        let EI;
        this.swapping++;
        let MI = null;
        try {
          EI = await rI.terrain.swap((II => {
            var JI;
            rI.warn(`texture pack texture ${null!==(JI=II.name)&&void 0!==JI?JI:"(all)"} failed`, II.error), null !== II.name && null === (0, wI.e)(II.name) || (MI = II.error)
          }), (async () => rI.sourcesOf ? rI.sourcesOf(JI) : null === JI ? (0, wI.h)() : LI(JI, await this.maxLayerWidth(), mI)), {
            wholeAtlas: null !== JI,
            wanted: () => II === this.latest
          })
        } catch (uI) {
          return rI.warn("the texture pack's swap failed: the textures in stay", uI), void this.settled(II, iI, null, {
            error: uI,
            source: pI
          })
        } finally {
          this.swapping--
        }
        if (!0 !== EI || this.ended) this.settled(II, iI, null, {
          error: MI,
          source: pI
        });
        else {
          rI.landed(), this.assets = JI, this.owner = mI;
          try {
            rI.packSwapped()
          } finally {
            this.settled(II, iI, this.files())
          }
        }
      }
      async assetsFor(II) {
        var JI;
        return (null !== (JI = this.host.assetsOf) && void 0 !== JI ? JI : MI.g)(II, await this.maxLayerWidth())
      }
      texturesIn(II, JI) {
        return II === this.assets && (null === II || JI === this.owner)
      }
      settled(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        II !== this.latest || this.ended || this.host.stopped() || this.host.settled(JI, iI, pI)
      }
    }
  },
  57202: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      followPagePackFiles: () => mI
    });
    var pI = iI(57180),
      rI = iI(57193);

    function mI(II, JI, iI, mI, EI) {
      let gI, wI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II => (0, rI.g)(II, (0, pI.deviceMaxLayerWidth)(iI)),
        MI = 0,
        uI = null;
      const xI = () => {
          if (null === uI || null !== uI.gameSource && !JI.showsPage()) return;
          const iI = null === uI.gameSource ? uI : II.playerState();
          if (iI.pack === gI) return;
          gI = iI.pack;
          const rI = ++MI;
          wI(iI).then((II => {
            rI === MI && mI((0, pI.packFilesOf)(II, "player"))
          }), (II => {
            rI === MI && (gI = void 0), EI("the texture pack's files couldn't be had for the previews: the files in stay", II)
          }))
        },
        kI = II.subscribe((II => {
          uI = II, xI()
        })),
        eI = II.onPlayerPackChange(xI),
        PI = JI.onPageShown(xI);
      return () => {
        kI(), eI(), PI(), MI++
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);