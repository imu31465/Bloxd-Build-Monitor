export const id = 65;
export const ids = [65];
export const modules = {
  56535: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      MAX_LAYER_WIDTH: () => QO,
      PackTextures: () => wO,
      deviceMaxLayerWidth: () => LO,
      layerWidthFor: () => EO,
      packFileUrl: () => PO,
      packFilesOf: () => pO,
      packTerrainSources: () => xO,
      webgl1GridColumns: () => gO,
      webgl1LayerWidth: () => zO
    });
    var TO = MO(6846),
      SO = MO(3096),
      HO = MO(41389),
      IO = MO(41606),
      uO = MO(56543),
      kO = MO(41601),
      aO = MO(56549);
    const QO = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function LO(OO) {
      return (0, SO.e)() || (0, TO.l)() ? Math.min(QO[OO], 64) : QO[OO]
    }

    function gO(OO) {
      const DO = Math.ceil(Math.log2(Math.max(1, OO)));
      return 2 ** Math.ceil(DO / 2)
    }

    function zO(OO, DO, MO) {
      const TO = null !== MO && MO > 0 ? MO : HO.c.limits.MAX_TEXTURE_SIZE;
      return EO(Math.max(1, Math.floor(TO / gO(DO))), OO)
    }

    function EO(OO, DO) {
      let MO = 1;
      for (; 2 * MO <= Math.min(OO, DO);) MO *= 2;
      return MO
    }

    function PO(OO, DO) {
      return "string" !== typeof OO || "" === OO ? null : "player" === DO || (0, uO.d)(OO) ? OO : null
    }
    async function xO(OO, DO, TO) {
      const SO = await MO.e(10).then((() => MO(39242))),
        {
          sheetLayout: HO,
          sheetWidth: uO
        } = OO;
      if (uO > DO) throw new Error(`the pack's atlas is ${uO} px wide, not within ${DO} px`);
      if (!(HO.length === SO.imagesPerAtlas.length && HO.every(((OO, DO) => OO === SO.imagesPerAtlas[DO])))) {
        const OO = `the pack's atlas is sheets of ${HO.join(", ")} layers, the built atlas's ${SO.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (HO.length < SO.imagesPerAtlas.length) throw new Error(OO);
        console.warn(OO)
      }
      return {
        atlasSheets: [],
        heldUntil: OO.heldUntil,
        texture: DO => {
          var MO, HO, uO;
          return null !== (MO = null !== (HO = null !== (uO = PO(OO.terrain.texture(DO), TO)) && void 0 !== uO ? uO : SO.animatedBlockTextures[DO]) && void 0 !== HO ? HO : SO.rotatedBlockTextures[DO]) && void 0 !== MO ? MO : function(OO, DO, MO) {
            var TO, SO;
            const HO = null !== (TO = IO.e[OO]) && void 0 !== TO ? TO : null;
            return null === HO ? null : null !== (SO = PO(DO.texture(OO), MO)) && void 0 !== SO ? SO : HO
          }(DO, OO, TO)
        },
        decoded: DO => {
          const MO = (0, kO.g)(DO);
          return null === MO ? null : (async DO => {
            const MO = OO.sheetPixels.at(DO);
            if (MO) {
              OO.sheetPixels[DO] = null;
              const TO = uO > 0 ? MO.byteLength / (4 * uO) : 0;
              return {
                width: uO,
                height: TO,
                pixels: new Uint8Array(MO.buffer, MO.byteOffset, MO.byteLength)
              }
            }
            const SO = OO.terrain.atlasSheets.at(DO);
            if (void 0 === SO) throw new Error(`the pack has no atlas sheet ${DO}`);
            const HO = PO(SO, TO);
            if (null === HO) throw new Error(`the pack's atlas sheet ${DO} isn't a pack file`);
            return (0, kO.m)(HO)
          })(MO)
        }
      }
    }
    const XO = new WeakMap;

    function pO(OO, DO) {
      if (null === OO) return null;
      let MO = XO.get(OO);
      void 0 === MO && (MO = {}, XO.set(OO, MO));
      const TO = MO[DO];
      if (void 0 !== TO) return TO;
      const {
        armourAtlasUrl: SO,
        texture: HO,
        model: IO
      } = OO, uO = {
        armourAtlasUrl: () => PO(SO, DO),
        textureUrl: OO => PO(HO(OO), DO),
        modelUrl: OO => PO(IO(OO), DO)
      };
      return MO[DO] = uO, uO
    }
    class wO {
      constructor(OO) {
        this.host = OO, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (OO, DO, TO) => {
          const {
            backend: SO
          } = this.host, HO = LO(SO);
          if ("webgl1" !== SO) return HO;
          const [IO, uO] = await Promise.all([MO.e(10).then((() => MO(39242))), null !== (OO = null === (DO = (TO = this.host).maxTextureSize) || void 0 === DO ? void 0 : DO.call(TO)) && void 0 !== OO ? OO : null]);
          return zO(HO, IO.imagesPerAtlas.length * Math.max(0, ...IO.imagesPerAtlas), uO)
        })().catch((OO => {
          throw this.maxWidth = null, OO
        })), this.maxWidth
      }
      files() {
        return pO(this.assets, this.owner)
      }
      start() {
        let OO = null;
        const DO = this.host.feed.subscribe((DO => {
          const MO = ++this.latest,
            TO = null !== DO.gameSource ? "game" : null !== OO && null !== OO.gameSource ? "join" : "page";
          OO = DO, this.host.settling(), this.assetsFor(DO).then((OO => this.apply(MO, OO, DO, TO).catch((OO => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", OO)
          }))), (OO => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", OO), this.settled(MO, DO, null, {
              error: OO,
              source: TO
            })
          }))
        }));
        return () => {
          DO(), this.latest++, this.ended = !0
        }
      }
      async apply(OO, DO, MO, TO) {
        const {
          host: SO
        } = this;
        if (OO !== this.latest || SO.stopped()) return;
        const HO = (0, uO.i)(MO);
        if (this.texturesIn(DO, HO) && 0 === this.swapping) return void this.settled(OO, MO, pO(DO, HO));
        let IO;
        this.swapping++;
        let aO = null;
        try {
          IO = await SO.terrain.swap((OO => {
            var DO;
            SO.warn(`texture pack texture ${null!==(DO=OO.name)&&void 0!==DO?DO:"(all)"} failed`, OO.error), null !== OO.name && null === (0, kO.g)(OO.name) || (aO = OO.error)
          }), (async () => SO.sourcesOf ? SO.sourcesOf(DO) : null === DO ? (0, kO.i)() : xO(DO, await this.maxLayerWidth(), HO)), {
            wholeAtlas: null !== DO,
            wanted: () => OO === this.latest
          })
        } catch (QO) {
          return SO.warn("the texture pack's swap failed: the textures in stay", QO), void this.settled(OO, MO, null, {
            error: QO,
            source: TO
          })
        } finally {
          this.swapping--
        }
        if (!0 !== IO || this.ended) this.settled(OO, MO, null, {
          error: aO,
          source: TO
        });
        else {
          SO.landed(), this.assets = DO, this.owner = HO;
          try {
            SO.packSwapped()
          } finally {
            this.settled(OO, MO, this.files())
          }
        }
      }
      async assetsFor(OO) {
        var DO;
        return (null !== (DO = this.host.assetsOf) && void 0 !== DO ? DO : aO.j)(OO, await this.maxLayerWidth())
      }
      texturesIn(OO, DO) {
        return OO === this.assets && (null === OO || DO === this.owner)
      }
      settled(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        OO !== this.latest || this.ended || this.host.stopped() || this.host.settled(DO, MO, TO)
      }
    }
  },
  56553: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      followPagePackFiles: () => HO
    });
    var TO = MO(56535),
      SO = MO(56549);

    function HO(OO, DO, MO, HO, IO) {
      let uO, kO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO => (0, SO.j)(OO, (0, TO.deviceMaxLayerWidth)(MO)),
        aO = 0,
        QO = null;
      const LO = () => {
          if (null === QO || null !== QO.gameSource && !DO.showsPage()) return;
          const MO = null === QO.gameSource ? QO : OO.playerState();
          if (MO.pack === uO) return;
          uO = MO.pack;
          const SO = ++aO;
          kO(MO).then((OO => {
            SO === aO && HO((0, TO.packFilesOf)(OO, "player"))
          }), (OO => {
            SO === aO && (uO = void 0), IO("the texture pack's files couldn't be had for the previews: the files in stay", OO)
          }))
        },
        gO = OO.subscribe((OO => {
          QO = OO, LO()
        })),
        zO = OO.onPlayerPackChange(LO),
        EO = DO.onPageShown(LO);
      return () => {
        gO(), zO(), EO(), aO++
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);