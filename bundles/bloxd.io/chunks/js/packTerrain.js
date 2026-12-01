export const id = 57;
export const ids = [57];
export const modules = {
  56313: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      MAX_LAYER_WIDTH: () => Ue,
      PackTextures: () => Ze,
      deviceMaxLayerWidth: () => Ke,
      layerWidthFor: () => de,
      packFileUrl: () => me,
      packFilesOf: () => ue,
      packTerrainSources: () => Oe,
      webgl1GridColumns: () => ke,
      webgl1LayerWidth: () => ie
    });
    var Be = Pe(5343),
      fe = Pe(4171),
      Ee = Pe(38575),
      Ne = Pe(38769),
      Qe = Pe(56322),
      Fe = Pe(38765),
      ge = Pe(56324);
    const Ue = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Ke(ee) {
      return (0, fe.b)() || (0, Be.i)() ? Math.min(Ue[ee], 64) : Ue[ee]
    }

    function ke(ee) {
      const Me = Math.ceil(Math.log2(Math.max(1, ee)));
      return 2 ** Math.ceil(Me / 2)
    }

    function ie(ee, Me, Pe) {
      const Be = null !== Pe && Pe > 0 ? Pe : Ee.b.limits.MAX_TEXTURE_SIZE;
      return de(Math.max(1, Math.floor(Be / ke(Me))), ee)
    }

    function de(ee, Me) {
      let Pe = 1;
      for (; 2 * Pe <= Math.min(ee, Me);) Pe *= 2;
      return Pe
    }

    function me(ee, Me) {
      return "string" !== typeof ee || "" === ee ? null : "player" === Me || (0, Qe.d)(ee) ? ee : null
    }
    async function Oe(ee, Me, Be) {
      const fe = await Pe.e(249).then((() => Pe(36333))),
        {
          sheetLayout: Ee,
          sheetWidth: Qe
        } = ee;
      if (Qe > Me) throw new Error(`the pack's atlas is ${Qe} px wide, not within ${Me} px`);
      if (!(Ee.length === fe.imagesPerAtlas.length && Ee.every(((ee, Me) => ee === fe.imagesPerAtlas[Me])))) {
        const ee = `the pack's atlas is sheets of ${Ee.join(", ")} layers, the built atlas's ${fe.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Ee.length < fe.imagesPerAtlas.length) throw new Error(ee);
        console.warn(ee)
      }
      return {
        atlasSheets: [],
        heldUntil: ee.heldUntil,
        texture: Me => {
          var Pe, Ee, Qe;
          return null !== (Pe = null !== (Ee = null !== (Qe = me(ee.terrain.texture(Me), Be)) && void 0 !== Qe ? Qe : fe.animatedBlockTextures[Me]) && void 0 !== Ee ? Ee : fe.rotatedBlockTextures[Me]) && void 0 !== Pe ? Pe : function(ee, Me, Pe) {
            var Be, fe;
            const Ee = null !== (Be = Ne.d[ee]) && void 0 !== Be ? Be : null;
            return null === Ee ? null : null !== (fe = me(Me.texture(ee), Pe)) && void 0 !== fe ? fe : Ee
          }(Me, ee, Be)
        },
        decoded: Me => {
          const Pe = (0, Fe.k)(Me);
          return null === Pe ? null : (async Me => {
            const Pe = ee.sheetPixels.at(Me);
            if (Pe) {
              ee.sheetPixels[Me] = null;
              const Be = Qe > 0 ? Pe.byteLength / (4 * Qe) : 0;
              return {
                width: Qe,
                height: Be,
                pixels: new Uint8Array(Pe.buffer, Pe.byteOffset, Pe.byteLength)
              }
            }
            const fe = ee.terrain.atlasSheets.at(Me);
            if (void 0 === fe) throw new Error(`the pack has no atlas sheet ${Me}`);
            const Ee = me(fe, Be);
            if (null === Ee) throw new Error(`the pack's atlas sheet ${Me} isn't a pack file`);
            return (0, Fe.m)(Ee)
          })(Pe)
        }
      }
    }
    const Re = new WeakMap;

    function ue(ee, Me) {
      if (null === ee) return null;
      let Pe = Re.get(ee);
      void 0 === Pe && (Pe = {}, Re.set(ee, Pe));
      const Be = Pe[Me];
      if (void 0 !== Be) return Be;
      const {
        armourAtlasUrl: fe,
        texture: Ee,
        model: Ne
      } = ee, Qe = {
        armourAtlasUrl: () => me(fe, Me),
        textureUrl: ee => me(Ee(ee), Me),
        modelUrl: ee => me(Ne(ee), Me)
      };
      return Pe[Me] = Qe, Qe
    }
    class Ze {
      constructor(ee) {
        this.host = ee, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ee, Me, Be) => {
          const {
            backend: fe
          } = this.host, Ee = Ke(fe);
          if ("webgl1" !== fe) return Ee;
          const [Ne, Qe] = await Promise.all([Pe.e(249).then((() => Pe(36333))), null !== (ee = null === (Me = (Be = this.host).maxTextureSize) || void 0 === Me ? void 0 : Me.call(Be)) && void 0 !== ee ? ee : null]);
          return ie(Ee, Ne.imagesPerAtlas.length * Math.max(0, ...Ne.imagesPerAtlas), Qe)
        })().catch((ee => {
          throw this.maxWidth = null, ee
        })), this.maxWidth
      }
      files() {
        return ue(this.assets, this.owner)
      }
      start() {
        let ee = null;
        const Me = this.host.feed.subscribe((Me => {
          const Pe = ++this.latest,
            Be = null !== Me.gameSource ? "game" : null !== ee && null !== ee.gameSource ? "join" : "page";
          ee = Me, this.host.settling(), this.assetsFor(Me).then((ee => this.apply(Pe, ee, Me, Be).catch((ee => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ee)
          }))), (ee => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ee), this.settled(Pe, Me, null, {
              error: ee,
              source: Be
            })
          }))
        }));
        return () => {
          Me(), this.latest++, this.ended = !0
        }
      }
      async apply(ee, Me, Pe, Be) {
        const {
          host: fe
        } = this;
        if (ee !== this.latest || fe.stopped()) return;
        const Ee = (0, Qe.k)(Pe);
        if (this.texturesIn(Me, Ee) && 0 === this.swapping) return void this.settled(ee, Pe, ue(Me, Ee));
        let Ne;
        this.swapping++;
        let ge = null;
        try {
          Ne = await fe.terrain.swap((ee => {
            var Me;
            fe.warn(`texture pack texture ${null!==(Me=ee.name)&&void 0!==Me?Me:"(all)"} failed`, ee.error), null !== ee.name && null === (0, Fe.k)(ee.name) || (ge = ee.error)
          }), (async () => fe.sourcesOf ? fe.sourcesOf(Me) : null === Me ? (0, Fe.l)() : Oe(Me, await this.maxLayerWidth(), Ee)), {
            wholeAtlas: null !== Me,
            wanted: () => ee === this.latest
          })
        } catch (Ue) {
          return fe.warn("the texture pack's swap failed: the textures in stay", Ue), void this.settled(ee, Pe, null, {
            error: Ue,
            source: Be
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Ne || this.ended) this.settled(ee, Pe, null, {
          error: ge,
          source: Be
        });
        else {
          fe.landed(), this.assets = Me, this.owner = Ee;
          try {
            fe.packSwapped()
          } finally {
            this.settled(ee, Pe, this.files())
          }
        }
      }
      async assetsFor(ee) {
        var Me;
        return (null !== (Me = this.host.assetsOf) && void 0 !== Me ? Me : ge.h)(ee, await this.maxLayerWidth())
      }
      texturesIn(ee, Me) {
        return ee === this.assets && (null === ee || Me === this.owner)
      }
      settled(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ee !== this.latest || this.ended || this.host.stopped() || this.host.settled(Me, Pe, Be)
      }
    }
  },
  56331: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      followPagePackFiles: () => Ee
    });
    var Be = Pe(56313),
      fe = Pe(56324);

    function Ee(ee, Me, Pe, Ee, Ne) {
      let Qe, Fe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee => (0, fe.h)(ee, (0, Be.deviceMaxLayerWidth)(Pe)),
        ge = 0,
        Ue = null;
      const Ke = () => {
          if (null === Ue || null !== Ue.gameSource && !Me.showsPage()) return;
          const Pe = null === Ue.gameSource ? Ue : ee.playerState();
          if (Pe.pack === Qe) return;
          Qe = Pe.pack;
          const fe = ++ge;
          Fe(Pe).then((ee => {
            fe === ge && Ee((0, Be.packFilesOf)(ee, "player"))
          }), (ee => {
            fe === ge && (Qe = void 0), Ne("the texture pack's files couldn't be had for the previews: the files in stay", ee)
          }))
        },
        ke = ee.subscribe((ee => {
          Ue = ee, Ke()
        })),
        ie = ee.onPlayerPackChange(Ke),
        de = Me.onPageShown(Ke);
      return () => {
        ke(), ie(), de(), ge++
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);