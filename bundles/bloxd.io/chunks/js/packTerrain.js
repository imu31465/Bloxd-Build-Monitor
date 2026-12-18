export const id = 65;
export const ids = [65];
export const modules = {
  56056: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      MAX_LAYER_WIDTH: () => Qe,
      PackTextures: () => de,
      deviceMaxLayerWidth: () => xe,
      layerWidthFor: () => me,
      packFileUrl: () => he,
      packFilesOf: () => Xe,
      packTerrainSources: () => ue,
      webgl1GridColumns: () => Re,
      webgl1LayerWidth: () => Le
    });
    var Me = Ne(6877),
      qe = Ne(3149),
      ye = Ne(41323),
      Ye = Ne(41571),
      te = Ne(56058),
      le = Ne(41562),
      se = Ne(56060);
    const Qe = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function xe(ee) {
      return (0, qe.c)() || (0, Me.g)() ? Math.min(Qe[ee], 64) : Qe[ee]
    }

    function Re(ee) {
      const Pe = Math.ceil(Math.log2(Math.max(1, ee)));
      return 2 ** Math.ceil(Pe / 2)
    }

    function Le(ee, Pe, Ne) {
      const Me = null !== Ne && Ne > 0 ? Ne : ye.e.limits.MAX_TEXTURE_SIZE;
      return me(Math.max(1, Math.floor(Me / Re(Pe))), ee)
    }

    function me(ee, Pe) {
      let Ne = 1;
      for (; 2 * Ne <= Math.min(ee, Pe);) Ne *= 2;
      return Ne
    }

    function he(ee, Pe) {
      return "string" !== typeof ee || "" === ee ? null : "player" === Pe || (0, te.c)(ee) ? ee : null
    }
    async function ue(ee, Pe, Me) {
      const qe = await Ne.e(10).then((() => Ne(39170))),
        {
          sheetLayout: ye,
          sheetWidth: te
        } = ee;
      if (te > Pe) throw new Error(`the pack's atlas is ${te} px wide, not within ${Pe} px`);
      if (!(ye.length === qe.imagesPerAtlas.length && ye.every(((ee, Pe) => ee === qe.imagesPerAtlas[Pe])))) {
        const ee = `the pack's atlas is sheets of ${ye.join(", ")} layers, the built atlas's ${qe.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (ye.length < qe.imagesPerAtlas.length) throw new Error(ee);
        console.warn(ee)
      }
      return {
        atlasSheets: [],
        heldUntil: ee.heldUntil,
        texture: Pe => {
          var Ne, ye, te;
          return null !== (Ne = null !== (ye = null !== (te = he(ee.terrain.texture(Pe), Me)) && void 0 !== te ? te : qe.animatedBlockTextures[Pe]) && void 0 !== ye ? ye : qe.rotatedBlockTextures[Pe]) && void 0 !== Ne ? Ne : function(ee, Pe, Ne) {
            var Me, qe;
            const ye = null !== (Me = Ye.b[ee]) && void 0 !== Me ? Me : null;
            return null === ye ? null : null !== (qe = he(Pe.texture(ee), Ne)) && void 0 !== qe ? qe : ye
          }(Pe, ee, Me)
        },
        decoded: Pe => {
          const Ne = (0, le.j)(Pe);
          return null === Ne ? null : (async Pe => {
            const Ne = ee.sheetPixels.at(Pe);
            if (Ne) {
              ee.sheetPixels[Pe] = null;
              const Me = te > 0 ? Ne.byteLength / (4 * te) : 0;
              return {
                width: te,
                height: Me,
                pixels: new Uint8Array(Ne.buffer, Ne.byteOffset, Ne.byteLength)
              }
            }
            const qe = ee.terrain.atlasSheets.at(Pe);
            if (void 0 === qe) throw new Error(`the pack has no atlas sheet ${Pe}`);
            const ye = he(qe, Me);
            if (null === ye) throw new Error(`the pack's atlas sheet ${Pe} isn't a pack file`);
            return (0, le.p)(ye)
          })(Ne)
        }
      }
    }
    const He = new WeakMap;

    function Xe(ee, Pe) {
      if (null === ee) return null;
      let Ne = He.get(ee);
      void 0 === Ne && (Ne = {}, He.set(ee, Ne));
      const Me = Ne[Pe];
      if (void 0 !== Me) return Me;
      const {
        armourAtlasUrl: qe,
        texture: ye,
        model: Ye
      } = ee, te = {
        armourAtlasUrl: () => he(qe, Pe),
        textureUrl: ee => he(ye(ee), Pe),
        modelUrl: ee => he(Ye(ee), Pe)
      };
      return Ne[Pe] = te, te
    }
    class de {
      constructor(ee) {
        this.host = ee, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ee, Pe, Me) => {
          const {
            backend: qe
          } = this.host, ye = xe(qe);
          if ("webgl1" !== qe) return ye;
          const [Ye, te] = await Promise.all([Ne.e(10).then((() => Ne(39170))), null !== (ee = null === (Pe = (Me = this.host).maxTextureSize) || void 0 === Pe ? void 0 : Pe.call(Me)) && void 0 !== ee ? ee : null]);
          return Le(ye, Ye.imagesPerAtlas.length * Math.max(0, ...Ye.imagesPerAtlas), te)
        })().catch((ee => {
          throw this.maxWidth = null, ee
        })), this.maxWidth
      }
      files() {
        return Xe(this.assets, this.owner)
      }
      start() {
        let ee = null;
        const Pe = this.host.feed.subscribe((Pe => {
          const Ne = ++this.latest,
            Me = null !== Pe.gameSource ? "game" : null !== ee && null !== ee.gameSource ? "join" : "page";
          ee = Pe, this.host.settling(), this.assetsFor(Pe).then((ee => this.apply(Ne, ee, Pe, Me).catch((ee => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ee)
          }))), (ee => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ee), this.settled(Ne, Pe, null, {
              error: ee,
              source: Me
            })
          }))
        }));
        return () => {
          Pe(), this.latest++, this.ended = !0
        }
      }
      async apply(ee, Pe, Ne, Me) {
        const {
          host: qe
        } = this;
        if (ee !== this.latest || qe.stopped()) return;
        const ye = (0, te.i)(Ne);
        if (this.texturesIn(Pe, ye) && 0 === this.swapping) return void this.settled(ee, Ne, Xe(Pe, ye));
        let Ye;
        this.swapping++;
        let se = null;
        try {
          Ye = await qe.terrain.swap((ee => {
            var Pe;
            qe.warn(`texture pack texture ${null!==(Pe=ee.name)&&void 0!==Pe?Pe:"(all)"} failed`, ee.error), null !== ee.name && null === (0, le.j)(ee.name) || (se = ee.error)
          }), (async () => qe.sourcesOf ? qe.sourcesOf(Pe) : null === Pe ? (0, le.n)() : ue(Pe, await this.maxLayerWidth(), ye)), {
            wholeAtlas: null !== Pe,
            wanted: () => ee === this.latest
          })
        } catch (Qe) {
          return qe.warn("the texture pack's swap failed: the textures in stay", Qe), void this.settled(ee, Ne, null, {
            error: Qe,
            source: Me
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Ye || this.ended) this.settled(ee, Ne, null, {
          error: se,
          source: Me
        });
        else {
          qe.landed(), this.assets = Pe, this.owner = ye;
          try {
            qe.packSwapped()
          } finally {
            this.settled(ee, Ne, this.files())
          }
        }
      }
      async assetsFor(ee) {
        var Pe;
        return (null !== (Pe = this.host.assetsOf) && void 0 !== Pe ? Pe : se.i)(ee, await this.maxLayerWidth())
      }
      texturesIn(ee, Pe) {
        return ee === this.assets && (null === ee || Pe === this.owner)
      }
      settled(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ee !== this.latest || this.ended || this.host.stopped() || this.host.settled(Pe, Ne, Me)
      }
    }
  },
  56064: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      followPagePackFiles: () => ye
    });
    var Me = Ne(56056),
      qe = Ne(56060);

    function ye(ee, Pe, Ne, ye, Ye) {
      let te, le = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee => (0, qe.i)(ee, (0, Me.deviceMaxLayerWidth)(Ne)),
        se = 0,
        Qe = null;
      const xe = () => {
          if (null === Qe || null !== Qe.gameSource && !Pe.showsPage()) return;
          const Ne = null === Qe.gameSource ? Qe : ee.playerState();
          if (Ne.pack === te) return;
          te = Ne.pack;
          const qe = ++se;
          le(Ne).then((ee => {
            qe === se && ye((0, Me.packFilesOf)(ee, "player"))
          }), (ee => {
            qe === se && (te = void 0), Ye("the texture pack's files couldn't be had for the previews: the files in stay", ee)
          }))
        },
        Re = ee.subscribe((ee => {
          Qe = ee, xe()
        })),
        Le = ee.onPlayerPackChange(xe),
        me = Pe.onPageShown(xe);
      return () => {
        Re(), Le(), me(), se++
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);