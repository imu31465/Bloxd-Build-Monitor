export const id = 57;
export const ids = [57];
export const modules = {
  56029: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      MAX_LAYER_WIDTH: () => CF,
      PackTextures: () => RF,
      deviceMaxLayerWidth: () => qF,
      layerWidthFor: () => lF,
      packFileUrl: () => sF,
      packFilesOf: () => JF,
      packTerrainSources: () => ZF,
      webgl1GridColumns: () => gF,
      webgl1LayerWidth: () => iF
    });
    var HF = pF(5506),
      oF = pF(4231),
      vF = pF(38465),
      WF = pF(38652),
      tF = pF(56032),
      KF = pF(38645),
      zF = pF(56041);
    const CF = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function qF(FF) {
      return (0, oF.e)() || (0, HF.k)() ? Math.min(CF[FF], 64) : CF[FF]
    }

    function gF(FF) {
      const jF = Math.ceil(Math.log2(Math.max(1, FF)));
      return 2 ** Math.ceil(jF / 2)
    }

    function iF(FF, jF, pF) {
      const HF = null !== pF && pF > 0 ? pF : vF.e.limits.MAX_TEXTURE_SIZE;
      return lF(Math.max(1, Math.floor(HF / gF(jF))), FF)
    }

    function lF(FF, jF) {
      let pF = 1;
      for (; 2 * pF <= Math.min(FF, jF);) pF *= 2;
      return pF
    }

    function sF(FF, jF) {
      return "string" !== typeof FF || "" === FF ? null : "player" === jF || (0, tF.c)(FF) ? FF : null
    }
    async function ZF(FF, jF, HF) {
      const oF = await pF.e(249).then((() => pF(36255))),
        {
          sheetLayout: vF,
          sheetWidth: tF
        } = FF;
      if (tF > jF) throw new Error(`the pack's atlas is ${tF} px wide, not within ${jF} px`);
      if (!(vF.length === oF.imagesPerAtlas.length && vF.every(((FF, jF) => FF === oF.imagesPerAtlas[jF])))) {
        const FF = `the pack's atlas is sheets of ${vF.join(", ")} layers, the built atlas's ${oF.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (vF.length < oF.imagesPerAtlas.length) throw new Error(FF);
        console.warn(FF)
      }
      return {
        atlasSheets: [],
        heldUntil: FF.heldUntil,
        texture: jF => {
          var pF, vF, tF;
          return null !== (pF = null !== (vF = null !== (tF = sF(FF.terrain.texture(jF), HF)) && void 0 !== tF ? tF : oF.animatedBlockTextures[jF]) && void 0 !== vF ? vF : oF.rotatedBlockTextures[jF]) && void 0 !== pF ? pF : function(FF, jF, pF) {
            var HF, oF;
            const vF = null !== (HF = WF.e[FF]) && void 0 !== HF ? HF : null;
            return null === vF ? null : null !== (oF = sF(jF.texture(FF), pF)) && void 0 !== oF ? oF : vF
          }(jF, FF, HF)
        },
        decoded: jF => {
          const pF = (0, KF.g)(jF);
          return null === pF ? null : (async jF => {
            const pF = FF.sheetPixels.at(jF);
            if (pF) {
              FF.sheetPixels[jF] = null;
              const HF = tF > 0 ? pF.byteLength / (4 * tF) : 0;
              return {
                width: tF,
                height: HF,
                pixels: new Uint8Array(pF.buffer, pF.byteOffset, pF.byteLength)
              }
            }
            const oF = FF.terrain.atlasSheets.at(jF);
            if (void 0 === oF) throw new Error(`the pack has no atlas sheet ${jF}`);
            const vF = sF(oF, HF);
            if (null === vF) throw new Error(`the pack's atlas sheet ${jF} isn't a pack file`);
            return (0, KF.m)(vF)
          })(pF)
        }
      }
    }
    const yF = new WeakMap;

    function JF(FF, jF) {
      if (null === FF) return null;
      let pF = yF.get(FF);
      void 0 === pF && (pF = {}, yF.set(FF, pF));
      const HF = pF[jF];
      if (void 0 !== HF) return HF;
      const {
        armourAtlasUrl: oF,
        texture: vF,
        model: WF
      } = FF, tF = {
        armourAtlasUrl: () => sF(oF, jF),
        textureUrl: FF => sF(vF(FF), jF),
        modelUrl: FF => sF(WF(FF), jF)
      };
      return pF[jF] = tF, tF
    }
    class RF {
      constructor(FF) {
        this.host = FF, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (FF, jF, HF) => {
          const {
            backend: oF
          } = this.host, vF = qF(oF);
          if ("webgl1" !== oF) return vF;
          const [WF, tF] = await Promise.all([pF.e(249).then((() => pF(36255))), null !== (FF = null === (jF = (HF = this.host).maxTextureSize) || void 0 === jF ? void 0 : jF.call(HF)) && void 0 !== FF ? FF : null]);
          return iF(vF, WF.imagesPerAtlas.length * Math.max(0, ...WF.imagesPerAtlas), tF)
        })().catch((FF => {
          throw this.maxWidth = null, FF
        })), this.maxWidth
      }
      files() {
        return JF(this.assets, this.owner)
      }
      start() {
        let FF = null;
        const jF = this.host.feed.subscribe((jF => {
          const pF = ++this.latest,
            HF = null !== jF.gameSource ? "game" : null !== FF && null !== FF.gameSource ? "join" : "page";
          FF = jF, this.host.settling(), this.assetsFor(jF).then((FF => this.apply(pF, FF, jF, HF).catch((FF => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", FF)
          }))), (FF => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", FF), this.settled(pF, jF, null, {
              error: FF,
              source: HF
            })
          }))
        }));
        return () => {
          jF(), this.latest++, this.ended = !0
        }
      }
      async apply(FF, jF, pF, HF) {
        const {
          host: oF
        } = this;
        if (FF !== this.latest || oF.stopped()) return;
        const vF = (0, tF.k)(pF);
        if (this.texturesIn(jF, vF) && 0 === this.swapping) return void this.settled(FF, pF, JF(jF, vF));
        let WF;
        this.swapping++;
        let zF = null;
        try {
          WF = await oF.terrain.swap((FF => {
            var jF;
            oF.warn(`texture pack texture ${null!==(jF=FF.name)&&void 0!==jF?jF:"(all)"} failed`, FF.error), null !== FF.name && null === (0, KF.g)(FF.name) || (zF = FF.error)
          }), (async () => oF.sourcesOf ? oF.sourcesOf(jF) : null === jF ? (0, KF.j)() : ZF(jF, await this.maxLayerWidth(), vF)), {
            wholeAtlas: null !== jF,
            wanted: () => FF === this.latest
          })
        } catch (CF) {
          return oF.warn("the texture pack's swap failed: the textures in stay", CF), void this.settled(FF, pF, null, {
            error: CF,
            source: HF
          })
        } finally {
          this.swapping--
        }
        if (!0 !== WF || this.ended) this.settled(FF, pF, null, {
          error: zF,
          source: HF
        });
        else {
          oF.landed(), this.assets = jF, this.owner = vF;
          try {
            oF.packSwapped()
          } finally {
            this.settled(FF, pF, this.files())
          }
        }
      }
      async assetsFor(FF) {
        var jF;
        return (null !== (jF = this.host.assetsOf) && void 0 !== jF ? jF : zF.k)(FF, await this.maxLayerWidth())
      }
      texturesIn(FF, jF) {
        return FF === this.assets && (null === FF || jF === this.owner)
      }
      settled(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        FF !== this.latest || this.ended || this.host.stopped() || this.host.settled(jF, pF, HF)
      }
    }
  },
  56049: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      followPagePackFiles: () => vF
    });
    var HF = pF(56029),
      oF = pF(56041);

    function vF(FF, jF, pF, vF, WF) {
      let tF, KF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF => (0, oF.k)(FF, (0, HF.deviceMaxLayerWidth)(pF)),
        zF = 0,
        CF = null;
      const qF = () => {
          if (null === CF || null !== CF.gameSource && !jF.showsPage()) return;
          const pF = null === CF.gameSource ? CF : FF.playerState();
          if (pF.pack === tF) return;
          tF = pF.pack;
          const oF = ++zF;
          KF(pF).then((FF => {
            oF === zF && vF((0, HF.packFilesOf)(FF, "player"))
          }), (FF => {
            oF === zF && (tF = void 0), WF("the texture pack's files couldn't be had for the previews: the files in stay", FF)
          }))
        },
        gF = FF.subscribe((FF => {
          CF = FF, qF()
        })),
        iF = FF.onPlayerPackChange(qF),
        lF = jF.onPageShown(qF);
      return () => {
        gF(), iF(), lF(), zF++
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);