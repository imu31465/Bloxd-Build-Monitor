export const id = 59;
export const ids = [59];
export const modules = {
  57488: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      MAX_LAYER_WIDTH: () => lI,
      PackTextures: () => kI,
      deviceMaxLayerWidth: () => AI,
      layerWidthFor: () => JI,
      packFileUrl: () => qI,
      packFilesOf: () => EI,
      packTerrainSources: () => XI,
      webgl1GridColumns: () => cI,
      webgl1LayerWidth: () => zI
    });
    var WI = sI(5833),
      QI = sI(4369),
      TI = sI(39132),
      eI = sI(39295),
      gI = sI(57493),
      MI = sI(39290),
      OI = sI(57499);
    const lI = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function AI(II) {
      return (0, QI.c)() || (0, WI.i)() ? Math.min(lI[II], 64) : lI[II]
    }

    function cI(II) {
      const RI = Math.ceil(Math.log2(Math.max(1, II)));
      return 2 ** Math.ceil(RI / 2)
    }

    function zI(II, RI, sI) {
      const WI = null !== sI && sI > 0 ? sI : TI.c.limits.MAX_TEXTURE_SIZE;
      return JI(Math.max(1, Math.floor(WI / cI(RI))), II)
    }

    function JI(II, RI) {
      let sI = 1;
      for (; 2 * sI <= Math.min(II, RI);) sI *= 2;
      return sI
    }

    function qI(II, RI) {
      return "string" !== typeof II || "" === II ? null : "player" === RI || (0, gI.b)(II) ? II : null
    }
    async function XI(II, RI, WI) {
      const QI = await sI.e(259).then((() => sI(36822))),
        {
          sheetLayout: TI,
          sheetWidth: gI
        } = II;
      if (gI > RI) throw new Error(`the pack's atlas is ${gI} px wide, not within ${RI} px`);
      if (!(TI.length === QI.imagesPerAtlas.length && TI.every(((II, RI) => II === QI.imagesPerAtlas[RI])))) {
        const II = `the pack's atlas is sheets of ${TI.join(", ")} layers, the built atlas's ${QI.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (TI.length < QI.imagesPerAtlas.length) throw new Error(II);
        console.warn(II)
      }
      return {
        atlasSheets: [],
        heldUntil: II.heldUntil,
        texture: RI => {
          var sI, TI, gI;
          return null !== (sI = null !== (TI = null !== (gI = qI(II.terrain.texture(RI), WI)) && void 0 !== gI ? gI : QI.animatedBlockTextures[RI]) && void 0 !== TI ? TI : QI.rotatedBlockTextures[RI]) && void 0 !== sI ? sI : function(II, RI, sI) {
            var WI, QI;
            const TI = null !== (WI = eI.d[II]) && void 0 !== WI ? WI : null;
            return null === TI ? null : null !== (QI = qI(RI.texture(II), sI)) && void 0 !== QI ? QI : TI
          }(RI, II, WI)
        },
        decoded: RI => {
          const sI = (0, MI.j)(RI);
          return null === sI ? null : (async RI => {
            const sI = II.sheetPixels.at(RI);
            if (sI) {
              II.sheetPixels[RI] = null;
              const WI = gI > 0 ? sI.byteLength / (4 * gI) : 0;
              return {
                width: gI,
                height: WI,
                pixels: new Uint8Array(sI.buffer, sI.byteOffset, sI.byteLength)
              }
            }
            const QI = II.terrain.atlasSheets.at(RI);
            if (void 0 === QI) throw new Error(`the pack has no atlas sheet ${RI}`);
            const TI = qI(QI, WI);
            if (null === TI) throw new Error(`the pack's atlas sheet ${RI} isn't a pack file`);
            return (0, MI.m)(TI)
          })(sI)
        }
      }
    }
    const wI = new WeakMap;

    function EI(II, RI) {
      if (null === II) return null;
      let sI = wI.get(II);
      void 0 === sI && (sI = {}, wI.set(II, sI));
      const WI = sI[RI];
      if (void 0 !== WI) return WI;
      const {
        armourAtlasUrl: QI,
        texture: TI,
        model: eI
      } = II, gI = {
        armourAtlasUrl: () => qI(QI, RI),
        textureUrl: II => qI(TI(II), RI),
        modelUrl: II => qI(eI(II), RI)
      };
      return sI[RI] = gI, gI
    }
    class kI {
      constructor(II) {
        this.host = II, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (II, RI, WI) => {
          const {
            backend: QI
          } = this.host, TI = AI(QI);
          if ("webgl1" !== QI) return TI;
          const [eI, gI] = await Promise.all([sI.e(259).then((() => sI(36822))), null !== (II = null === (RI = (WI = this.host).maxTextureSize) || void 0 === RI ? void 0 : RI.call(WI)) && void 0 !== II ? II : null]);
          return zI(TI, eI.imagesPerAtlas.length * Math.max(0, ...eI.imagesPerAtlas), gI)
        })().catch((II => {
          throw this.maxWidth = null, II
        })), this.maxWidth
      }
      files() {
        return EI(this.assets, this.owner)
      }
      start() {
        let II = null;
        const RI = this.host.feed.subscribe((RI => {
          const sI = ++this.latest,
            WI = null !== RI.gameSource ? "game" : null !== II && null !== II.gameSource ? "join" : "page";
          II = RI, this.host.settling(), this.assetsFor(RI).then((II => this.apply(sI, II, RI, WI).catch((II => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", II)
          }))), (II => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", II), this.settled(sI, RI, null, {
              error: II,
              source: WI
            })
          }))
        }));
        return () => {
          RI(), this.latest++, this.ended = !0
        }
      }
      async apply(II, RI, sI, WI) {
        const {
          host: QI
        } = this;
        if (II !== this.latest || QI.stopped()) return;
        const TI = (0, gI.i)(sI);
        if (this.texturesIn(RI, TI) && 0 === this.swapping) return void this.settled(II, sI, EI(RI, TI));
        let eI;
        this.swapping++;
        let OI = null;
        try {
          eI = await QI.terrain.swap((II => {
            var RI;
            QI.warn(`texture pack texture ${null!==(RI=II.name)&&void 0!==RI?RI:"(all)"} failed`, II.error), null !== II.name && null === (0, MI.j)(II.name) || (OI = II.error)
          }), (async () => QI.sourcesOf ? QI.sourcesOf(RI) : null === RI ? (0, MI.l)() : XI(RI, await this.maxLayerWidth(), TI)), {
            wholeAtlas: null !== RI,
            wanted: () => II === this.latest
          })
        } catch (lI) {
          return QI.warn("the texture pack's swap failed: the textures in stay", lI), void this.settled(II, sI, null, {
            error: lI,
            source: WI
          })
        } finally {
          this.swapping--
        }
        if (!0 !== eI || this.ended) this.settled(II, sI, null, {
          error: OI,
          source: WI
        });
        else {
          QI.landed(), this.assets = RI, this.owner = TI;
          try {
            QI.packSwapped()
          } finally {
            this.settled(II, sI, this.files())
          }
        }
      }
      async assetsFor(II) {
        var RI;
        return (null !== (RI = this.host.assetsOf) && void 0 !== RI ? RI : OI.l)(II, await this.maxLayerWidth())
      }
      texturesIn(II, RI) {
        return II === this.assets && (null === II || RI === this.owner)
      }
      settled(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        II !== this.latest || this.ended || this.host.stopped() || this.host.settled(RI, sI, WI)
      }
    }
  },
  57502: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      followPagePackFiles: () => TI
    });
    var WI = sI(57488),
      QI = sI(57499);

    function TI(II, RI, sI, TI, eI) {
      let gI, MI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II => (0, QI.l)(II, (0, WI.deviceMaxLayerWidth)(sI)),
        OI = 0,
        lI = null;
      const AI = () => {
          if (null === lI || null !== lI.gameSource && !RI.showsPage()) return;
          const sI = null === lI.gameSource ? lI : II.playerState();
          if (sI.pack === gI) return;
          gI = sI.pack;
          const QI = ++OI;
          MI(sI).then((II => {
            QI === OI && TI((0, WI.packFilesOf)(II, "player"))
          }), (II => {
            QI === OI && (gI = void 0), eI("the texture pack's files couldn't be had for the previews: the files in stay", II)
          }))
        },
        cI = II.subscribe((II => {
          lI = II, AI()
        })),
        zI = II.onPlayerPackChange(AI),
        JI = RI.onPageShown(AI);
      return () => {
        cI(), zI(), JI(), OI++
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);