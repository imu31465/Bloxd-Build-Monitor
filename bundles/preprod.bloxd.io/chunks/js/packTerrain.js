export const id = 55;
export const ids = [55];
export const modules = {
  55451: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      MAX_LAYER_WIDTH: () => bC,
      PackTextures: () => RC,
      deviceMaxLayerWidth: () => cC,
      layerWidthFor: () => QC,
      packFileUrl: () => rC,
      packFilesOf: () => XC,
      packTerrainSources: () => yC,
      webgl1GridColumns: () => hC,
      webgl1LayerWidth: () => kC
    });
    var oC = lC(5414),
      aC = lC(4172),
      PC = lC(38195),
      AC = lC(38363),
      KC = lC(55457),
      LC = lC(38360),
      vC = lC(55462);
    const bC = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function cC(CC) {
      return (0, aC.c)() || (0, oC.n)() ? Math.min(bC[CC], 64) : bC[CC]
    }

    function hC(CC) {
      const DC = Math.ceil(Math.log2(Math.max(1, CC)));
      return 2 ** Math.ceil(DC / 2)
    }

    function kC(CC, DC, lC) {
      const oC = null !== lC && lC > 0 ? lC : PC.b.limits.MAX_TEXTURE_SIZE;
      return QC(Math.max(1, Math.floor(oC / hC(DC))), CC)
    }

    function QC(CC, DC) {
      let lC = 1;
      for (; 2 * lC <= Math.min(CC, DC);) lC *= 2;
      return lC
    }

    function rC(CC, DC) {
      return "string" !== typeof CC || "" === CC ? null : "player" === DC || (0, KC.e)(CC) ? CC : null
    }
    async function yC(CC, DC, oC) {
      const aC = await lC.e(239).then((() => lC(36008))),
        {
          sheetLayout: PC,
          sheetWidth: KC
        } = CC;
      if (KC > DC) throw new Error(`the pack's atlas is ${KC} px wide, not within ${DC} px`);
      if (!(PC.length === aC.imagesPerAtlas.length && PC.every(((CC, DC) => CC === aC.imagesPerAtlas[DC])))) {
        const CC = `the pack's atlas is sheets of ${PC.join(", ")} layers, the built atlas's ${aC.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (PC.length < aC.imagesPerAtlas.length) throw new Error(CC);
        console.warn(CC)
      }
      return {
        atlasSheets: [],
        heldUntil: CC.heldUntil,
        texture: DC => {
          var lC, PC, KC;
          return null !== (lC = null !== (PC = null !== (KC = rC(CC.terrain.texture(DC), oC)) && void 0 !== KC ? KC : aC.animatedBlockTextures[DC]) && void 0 !== PC ? PC : aC.rotatedBlockTextures[DC]) && void 0 !== lC ? lC : function(CC, DC, lC) {
            var oC, aC;
            const PC = null !== (oC = AC.d[CC]) && void 0 !== oC ? oC : null;
            return null === PC ? null : null !== (aC = rC(DC.texture(CC), lC)) && void 0 !== aC ? aC : PC
          }(DC, CC, oC)
        },
        decoded: DC => {
          const lC = (0, LC.h)(DC);
          return null === lC ? null : (async DC => {
            const lC = CC.sheetPixels.at(DC);
            if (lC) {
              CC.sheetPixels[DC] = null;
              const oC = KC > 0 ? lC.byteLength / (4 * KC) : 0;
              return {
                width: KC,
                height: oC,
                pixels: new Uint8Array(lC.buffer, lC.byteOffset, lC.byteLength)
              }
            }
            const aC = CC.terrain.atlasSheets.at(DC);
            if (void 0 === aC) throw new Error(`the pack has no atlas sheet ${DC}`);
            const PC = rC(aC, oC);
            if (null === PC) throw new Error(`the pack's atlas sheet ${DC} isn't a pack file`);
            return (0, LC.l)(PC)
          })(lC)
        }
      }
    }
    const iC = new WeakMap;

    function XC(CC, DC) {
      if (null === CC) return null;
      let lC = iC.get(CC);
      void 0 === lC && (lC = {}, iC.set(CC, lC));
      const oC = lC[DC];
      if (void 0 !== oC) return oC;
      const {
        armourAtlasUrl: aC,
        texture: PC,
        model: AC
      } = CC, KC = {
        armourAtlasUrl: () => rC(aC, DC),
        textureUrl: CC => rC(PC(CC), DC),
        modelUrl: CC => rC(AC(CC), DC)
      };
      return lC[DC] = KC, KC
    }
    class RC {
      constructor(CC) {
        this.host = CC, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (CC, DC, oC) => {
          const {
            backend: aC
          } = this.host, PC = cC(aC);
          if ("webgl1" !== aC) return PC;
          const [AC, KC] = await Promise.all([lC.e(239).then((() => lC(36008))), null !== (CC = null === (DC = (oC = this.host).maxTextureSize) || void 0 === DC ? void 0 : DC.call(oC)) && void 0 !== CC ? CC : null]);
          return kC(PC, AC.imagesPerAtlas.length * Math.max(0, ...AC.imagesPerAtlas), KC)
        })().catch((CC => {
          throw this.maxWidth = null, CC
        })), this.maxWidth
      }
      files() {
        return XC(this.assets, this.owner)
      }
      start() {
        let CC = null;
        const DC = this.host.feed.subscribe((DC => {
          const lC = ++this.latest,
            oC = null !== DC.gameSource ? "game" : null !== CC && null !== CC.gameSource ? "join" : "page";
          CC = DC, this.host.settling(), this.assetsFor(DC).then((CC => this.apply(lC, CC, DC, oC).catch((CC => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", CC)
          }))), (CC => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", CC), this.settled(lC, DC, null, {
              error: CC,
              source: oC
            })
          }))
        }));
        return () => {
          DC(), this.latest++, this.ended = !0
        }
      }
      async apply(CC, DC, lC, oC) {
        const {
          host: aC
        } = this;
        if (CC !== this.latest || aC.stopped()) return;
        const PC = (0, KC.k)(lC);
        if (this.texturesIn(DC, PC) && 0 === this.swapping) return void this.settled(CC, lC, XC(DC, PC));
        let AC;
        this.swapping++;
        let vC = null;
        try {
          AC = await aC.terrain.swap((CC => {
            var DC;
            aC.warn(`texture pack texture ${null!==(DC=CC.name)&&void 0!==DC?DC:"(all)"} failed`, CC.error), null !== CC.name && null === (0, LC.h)(CC.name) || (vC = CC.error)
          }), (async () => aC.sourcesOf ? aC.sourcesOf(DC) : null === DC ? (0, LC.i)() : yC(DC, await this.maxLayerWidth(), PC)), {
            wholeAtlas: null !== DC,
            wanted: () => CC === this.latest
          })
        } catch (bC) {
          return aC.warn("the texture pack's swap failed: the textures in stay", bC), void this.settled(CC, lC, null, {
            error: bC,
            source: oC
          })
        } finally {
          this.swapping--
        }
        if (!0 !== AC || this.ended) this.settled(CC, lC, null, {
          error: vC,
          source: oC
        });
        else {
          aC.landed(), this.assets = DC, this.owner = PC;
          try {
            aC.packSwapped()
          } finally {
            this.settled(CC, lC, this.files())
          }
        }
      }
      async assetsFor(CC) {
        var DC;
        return (null !== (DC = this.host.assetsOf) && void 0 !== DC ? DC : vC.m)(CC, await this.maxLayerWidth())
      }
      texturesIn(CC, DC) {
        return CC === this.assets && (null === CC || DC === this.owner)
      }
      settled(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        CC !== this.latest || this.ended || this.host.stopped() || this.host.settled(DC, lC, oC)
      }
    }
  },
  55471: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      followPagePackFiles: () => PC
    });
    var oC = lC(55451),
      aC = lC(55462);

    function PC(CC, DC, lC, PC, AC) {
      let KC, LC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC => (0, aC.m)(CC, (0, oC.deviceMaxLayerWidth)(lC)),
        vC = 0,
        bC = null;
      const cC = () => {
          if (null === bC || null !== bC.gameSource && !DC.showsPage()) return;
          const lC = null === bC.gameSource ? bC : CC.playerState();
          if (lC.pack === KC) return;
          KC = lC.pack;
          const aC = ++vC;
          LC(lC).then((CC => {
            aC === vC && PC((0, oC.packFilesOf)(CC, "player"))
          }), (CC => {
            aC === vC && (KC = void 0), AC("the texture pack's files couldn't be had for the previews: the files in stay", CC)
          }))
        },
        hC = CC.subscribe((CC => {
          bC = CC, cC()
        })),
        kC = CC.onPlayerPackChange(cC),
        QC = DC.onPageShown(cC);
      return () => {
        hC(), kC(), QC(), vC++
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);