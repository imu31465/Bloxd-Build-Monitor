export const id = 54;
export const ids = [54];
export const modules = {
  55288: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      MAX_LAYER_WIDTH: () => iJ,
      PackTextures: () => jJ,
      deviceMaxLayerWidth: () => hJ,
      layerWidthFor: () => CJ,
      packFileUrl: () => tJ,
      packFilesOf: () => qJ,
      packTerrainSources: () => gJ,
      webgl1GridColumns: () => SJ,
      webgl1LayerWidth: () => RJ
    });
    var eJ = cJ(5166),
      sJ = cJ(4095),
      nJ = cJ(42673),
      WJ = cJ(42826),
      PJ = cJ(55293),
      xJ = cJ(42817),
      FJ = cJ(55299);
    const iJ = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function hJ(JJ) {
      return (0, sJ.c)() || (0, eJ.l)() ? Math.min(iJ[JJ], 64) : iJ[JJ]
    }

    function SJ(JJ) {
      const ZJ = Math.ceil(Math.log2(Math.max(1, JJ)));
      return 2 ** Math.ceil(ZJ / 2)
    }

    function RJ(JJ, ZJ, cJ) {
      const eJ = null !== cJ && cJ > 0 ? cJ : nJ.b.limits.MAX_TEXTURE_SIZE;
      return CJ(Math.max(1, Math.floor(eJ / SJ(ZJ))), JJ)
    }

    function CJ(JJ, ZJ) {
      let cJ = 1;
      for (; 2 * cJ <= Math.min(JJ, ZJ);) cJ *= 2;
      return cJ
    }

    function tJ(JJ, ZJ) {
      return "string" !== typeof JJ || "" === JJ ? null : "player" === ZJ || (0, PJ.e)(JJ) ? JJ : null
    }
    async function gJ(JJ, ZJ, eJ) {
      const sJ = await cJ.e(235).then((() => cJ(35566))),
        {
          sheetLayout: nJ,
          sheetWidth: PJ
        } = JJ;
      if (PJ > ZJ) throw new Error(`the pack's atlas is ${PJ} px wide, not within ${ZJ} px`);
      if (!(nJ.length === sJ.imagesPerAtlas.length && nJ.every(((JJ, ZJ) => JJ === sJ.imagesPerAtlas[ZJ])))) {
        const JJ = `the pack's atlas is sheets of ${nJ.join(", ")} layers, the built atlas's ${sJ.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (nJ.length < sJ.imagesPerAtlas.length) throw new Error(JJ);
        console.warn(JJ)
      }
      return {
        atlasSheets: [],
        heldUntil: JJ.heldUntil,
        texture: ZJ => {
          var cJ, nJ, PJ;
          return null !== (cJ = null !== (nJ = null !== (PJ = tJ(JJ.terrain.texture(ZJ), eJ)) && void 0 !== PJ ? PJ : sJ.animatedBlockTextures[ZJ]) && void 0 !== nJ ? nJ : sJ.rotatedBlockTextures[ZJ]) && void 0 !== cJ ? cJ : function(JJ, ZJ, cJ) {
            var eJ, sJ;
            const nJ = null !== (eJ = WJ.e[JJ]) && void 0 !== eJ ? eJ : null;
            return null === nJ ? null : null !== (sJ = tJ(ZJ.texture(JJ), cJ)) && void 0 !== sJ ? sJ : nJ
          }(ZJ, JJ, eJ)
        },
        decoded: ZJ => {
          const cJ = (0, xJ.i)(ZJ);
          return null === cJ ? null : (async ZJ => {
            const cJ = JJ.sheetPixels.at(ZJ);
            if (cJ) {
              JJ.sheetPixels[ZJ] = null;
              const eJ = PJ > 0 ? cJ.byteLength / (4 * PJ) : 0;
              return {
                width: PJ,
                height: eJ,
                pixels: new Uint8Array(cJ.buffer, cJ.byteOffset, cJ.byteLength)
              }
            }
            const sJ = JJ.terrain.atlasSheets.at(ZJ);
            if (void 0 === sJ) throw new Error(`the pack has no atlas sheet ${ZJ}`);
            const nJ = tJ(sJ, eJ);
            if (null === nJ) throw new Error(`the pack's atlas sheet ${ZJ} isn't a pack file`);
            return (0, xJ.n)(nJ)
          })(cJ)
        }
      }
    }
    const pJ = new WeakMap;

    function qJ(JJ, ZJ) {
      if (null === JJ) return null;
      let cJ = pJ.get(JJ);
      void 0 === cJ && (cJ = {}, pJ.set(JJ, cJ));
      const eJ = cJ[ZJ];
      if (void 0 !== eJ) return eJ;
      const {
        armourAtlasUrl: sJ,
        texture: nJ,
        model: WJ
      } = JJ, PJ = {
        armourAtlasUrl: () => tJ(sJ, ZJ),
        textureUrl: JJ => tJ(nJ(JJ), ZJ),
        modelUrl: JJ => tJ(WJ(JJ), ZJ)
      };
      return cJ[ZJ] = PJ, PJ
    }
    class jJ {
      constructor(JJ) {
        this.host = JJ, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (JJ, ZJ, eJ) => {
          const {
            backend: sJ
          } = this.host, nJ = hJ(sJ);
          if ("webgl1" !== sJ) return nJ;
          const [WJ, PJ] = await Promise.all([cJ.e(235).then((() => cJ(35566))), null !== (JJ = null === (ZJ = (eJ = this.host).maxTextureSize) || void 0 === ZJ ? void 0 : ZJ.call(eJ)) && void 0 !== JJ ? JJ : null]);
          return RJ(nJ, WJ.imagesPerAtlas.length * Math.max(0, ...WJ.imagesPerAtlas), PJ)
        })().catch((JJ => {
          throw this.maxWidth = null, JJ
        })), this.maxWidth
      }
      files() {
        return qJ(this.assets, this.owner)
      }
      start() {
        let JJ = null;
        const ZJ = this.host.feed.subscribe((ZJ => {
          const cJ = ++this.latest,
            eJ = null !== ZJ.gameSource ? "game" : null !== JJ && null !== JJ.gameSource ? "join" : "page";
          JJ = ZJ, this.host.settling(), this.assetsFor(ZJ).then((JJ => this.apply(cJ, JJ, ZJ, eJ).catch((JJ => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", JJ)
          }))), (JJ => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", JJ), this.settled(cJ, ZJ, null, {
              error: JJ,
              source: eJ
            })
          }))
        }));
        return () => {
          ZJ(), this.latest++, this.ended = !0
        }
      }
      async apply(JJ, ZJ, cJ, eJ) {
        const {
          host: sJ
        } = this;
        if (JJ !== this.latest || sJ.stopped()) return;
        const nJ = (0, PJ.i)(cJ);
        if (this.texturesIn(ZJ, nJ) && 0 === this.swapping) return void this.settled(JJ, cJ, qJ(ZJ, nJ));
        let WJ;
        this.swapping++;
        let FJ = null;
        try {
          WJ = await sJ.terrain.swap((JJ => {
            var ZJ;
            sJ.warn(`texture pack texture ${null!==(ZJ=JJ.name)&&void 0!==ZJ?ZJ:"(all)"} failed`, JJ.error), null !== JJ.name && null === (0, xJ.i)(JJ.name) || (FJ = JJ.error)
          }), (async () => sJ.sourcesOf ? sJ.sourcesOf(ZJ) : null === ZJ ? (0, xJ.k)() : gJ(ZJ, await this.maxLayerWidth(), nJ)), {
            wholeAtlas: null !== ZJ,
            wanted: () => JJ === this.latest
          })
        } catch (iJ) {
          return sJ.warn("the texture pack's swap failed: the textures in stay", iJ), void this.settled(JJ, cJ, null, {
            error: iJ,
            source: eJ
          })
        } finally {
          this.swapping--
        }
        if (!0 !== WJ || this.ended) this.settled(JJ, cJ, null, {
          error: FJ,
          source: eJ
        });
        else {
          sJ.landed(), this.assets = ZJ, this.owner = nJ;
          try {
            sJ.packSwapped()
          } finally {
            this.settled(JJ, cJ, this.files())
          }
        }
      }
      async assetsFor(JJ) {
        var ZJ;
        return (null !== (ZJ = this.host.assetsOf) && void 0 !== ZJ ? ZJ : FJ.j)(JJ, await this.maxLayerWidth())
      }
      texturesIn(JJ, ZJ) {
        return JJ === this.assets && (null === JJ || ZJ === this.owner)
      }
      settled(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        JJ !== this.latest || this.ended || this.host.stopped() || this.host.settled(ZJ, cJ, eJ)
      }
    }
  },
  55303: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      followPagePackFiles: () => nJ
    });
    var eJ = cJ(55288),
      sJ = cJ(55299);

    function nJ(JJ, ZJ, cJ, nJ, WJ) {
      let PJ, xJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : JJ => (0, sJ.j)(JJ, (0, eJ.deviceMaxLayerWidth)(cJ)),
        FJ = 0,
        iJ = null;
      const hJ = () => {
          if (null === iJ || null !== iJ.gameSource && !ZJ.showsPage()) return;
          const cJ = null === iJ.gameSource ? iJ : JJ.playerState();
          if (cJ.pack === PJ) return;
          PJ = cJ.pack;
          const sJ = ++FJ;
          xJ(cJ).then((JJ => {
            sJ === FJ && nJ((0, eJ.packFilesOf)(JJ, "player"))
          }), (JJ => {
            sJ === FJ && (PJ = void 0), WJ("the texture pack's files couldn't be had for the previews: the files in stay", JJ)
          }))
        },
        SJ = JJ.subscribe((JJ => {
          iJ = JJ, hJ()
        })),
        RJ = JJ.onPlayerPackChange(hJ),
        CJ = ZJ.onPageShown(hJ);
      return () => {
        SJ(), RJ(), CJ(), FJ++
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);