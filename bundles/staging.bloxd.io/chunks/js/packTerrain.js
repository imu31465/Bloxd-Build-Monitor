export const id = 59;
export const ids = [59];
export const modules = {
  58378: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      MAX_LAYER_WIDTH: () => oe,
      PackTextures: () => pe,
      deviceMaxLayerWidth: () => Ke,
      layerWidthFor: () => we,
      packFileUrl: () => fe,
      packFilesOf: () => me,
      packTerrainSources: () => Ne,
      webgl1GridColumns: () => ie,
      webgl1LayerWidth: () => Ae
    });
    var le = je(5953),
      Me = je(4458),
      ae = je(39593),
      Re = je(39803),
      ne = je(58381),
      Ye = je(39800),
      re = je(58386);
    const oe = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Ke(ee) {
      return (0, Me.b)() || (0, le.m)() ? Math.min(oe[ee], 64) : oe[ee]
    }

    function ie(ee) {
      const Qe = Math.ceil(Math.log2(Math.max(1, ee)));
      return 2 ** Math.ceil(Qe / 2)
    }

    function Ae(ee, Qe, je) {
      const le = null !== je && je > 0 ? je : ae.e.limits.MAX_TEXTURE_SIZE;
      return we(Math.max(1, Math.floor(le / ie(Qe))), ee)
    }

    function we(ee, Qe) {
      let je = 1;
      for (; 2 * je <= Math.min(ee, Qe);) je *= 2;
      return je
    }

    function fe(ee, Qe) {
      return "string" !== typeof ee || "" === ee ? null : "player" === Qe || (0, ne.e)(ee) ? ee : null
    }
    async function Ne(ee, Qe, le) {
      const Me = await je.e(263).then((() => je(37348))),
        {
          sheetLayout: ae,
          sheetWidth: ne
        } = ee;
      if (ne > Qe) throw new Error(`the pack's atlas is ${ne} px wide, not within ${Qe} px`);
      if (!(ae.length === Me.imagesPerAtlas.length && ae.every(((ee, Qe) => ee === Me.imagesPerAtlas[Qe])))) {
        const ee = `the pack's atlas is sheets of ${ae.join(", ")} layers, the built atlas's ${Me.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (ae.length < Me.imagesPerAtlas.length) throw new Error(ee);
        console.warn(ee)
      }
      return {
        atlasSheets: [],
        heldUntil: ee.heldUntil,
        texture: Qe => {
          var je, ae, ne;
          return null !== (je = null !== (ae = null !== (ne = fe(ee.terrain.texture(Qe), le)) && void 0 !== ne ? ne : Me.animatedBlockTextures[Qe]) && void 0 !== ae ? ae : Me.rotatedBlockTextures[Qe]) && void 0 !== je ? je : function(ee, Qe, je) {
            var le, Me;
            const ae = null !== (le = Re.d[ee]) && void 0 !== le ? le : null;
            return null === ae ? null : null !== (Me = fe(Qe.texture(ee), je)) && void 0 !== Me ? Me : ae
          }(Qe, ee, le)
        },
        decoded: Qe => {
          const je = (0, Ye.h)(Qe);
          return null === je ? null : (async Qe => {
            const je = ee.sheetPixels.at(Qe);
            if (je) {
              ee.sheetPixels[Qe] = null;
              const le = ne > 0 ? je.byteLength / (4 * ne) : 0;
              return {
                width: ne,
                height: le,
                pixels: new Uint8Array(je.buffer, je.byteOffset, je.byteLength)
              }
            }
            const Me = ee.terrain.atlasSheets.at(Qe);
            if (void 0 === Me) throw new Error(`the pack has no atlas sheet ${Qe}`);
            const ae = fe(Me, le);
            if (null === ae) throw new Error(`the pack's atlas sheet ${Qe} isn't a pack file`);
            return (0, Ye.n)(ae)
          })(je)
        }
      }
    }
    const Pe = new WeakMap;

    function me(ee, Qe) {
      if (null === ee) return null;
      let je = Pe.get(ee);
      void 0 === je && (je = {}, Pe.set(ee, je));
      const le = je[Qe];
      if (void 0 !== le) return le;
      const {
        armourAtlasUrl: Me,
        texture: ae,
        model: Re
      } = ee, ne = {
        armourAtlasUrl: () => fe(Me, Qe),
        textureUrl: ee => fe(ae(ee), Qe),
        modelUrl: ee => fe(Re(ee), Qe)
      };
      return je[Qe] = ne, ne
    }
    class pe {
      constructor(ee) {
        this.host = ee, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ee, Qe, le) => {
          const {
            backend: Me
          } = this.host, ae = Ke(Me);
          if ("webgl1" !== Me) return ae;
          const [Re, ne] = await Promise.all([je.e(263).then((() => je(37348))), null !== (ee = null === (Qe = (le = this.host).maxTextureSize) || void 0 === Qe ? void 0 : Qe.call(le)) && void 0 !== ee ? ee : null]);
          return Ae(ae, Re.imagesPerAtlas.length * Math.max(0, ...Re.imagesPerAtlas), ne)
        })().catch((ee => {
          throw this.maxWidth = null, ee
        })), this.maxWidth
      }
      files() {
        return me(this.assets, this.owner)
      }
      start() {
        let ee = null;
        const Qe = this.host.feed.subscribe((Qe => {
          const je = ++this.latest,
            le = null !== Qe.gameSource ? "game" : null !== ee && null !== ee.gameSource ? "join" : "page";
          ee = Qe, this.host.settling(), this.assetsFor(Qe).then((ee => this.apply(je, ee, Qe, le).catch((ee => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ee)
          }))), (ee => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ee), this.settled(je, Qe, null, {
              error: ee,
              source: le
            })
          }))
        }));
        return () => {
          Qe(), this.latest++, this.ended = !0
        }
      }
      async apply(ee, Qe, je, le) {
        const {
          host: Me
        } = this;
        if (ee !== this.latest || Me.stopped()) return;
        const ae = (0, ne.p)(je);
        if (this.texturesIn(Qe, ae) && 0 === this.swapping) return void this.settled(ee, je, me(Qe, ae));
        let Re;
        this.swapping++;
        let re = null;
        try {
          Re = await Me.terrain.swap((ee => {
            var Qe;
            Me.warn(`texture pack texture ${null!==(Qe=ee.name)&&void 0!==Qe?Qe:"(all)"} failed`, ee.error), null !== ee.name && null === (0, Ye.h)(ee.name) || (re = ee.error)
          }), (async () => Me.sourcesOf ? Me.sourcesOf(Qe) : null === Qe ? (0, Ye.k)() : Ne(Qe, await this.maxLayerWidth(), ae)), {
            wholeAtlas: null !== Qe,
            wanted: () => ee === this.latest
          })
        } catch (oe) {
          return Me.warn("the texture pack's swap failed: the textures in stay", oe), void this.settled(ee, je, null, {
            error: oe,
            source: le
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Re || this.ended) this.settled(ee, je, null, {
          error: re,
          source: le
        });
        else {
          Me.landed(), this.assets = Qe, this.owner = ae;
          try {
            Me.packSwapped()
          } finally {
            this.settled(ee, je, this.files())
          }
        }
      }
      async assetsFor(ee) {
        var Qe;
        return (null !== (Qe = this.host.assetsOf) && void 0 !== Qe ? Qe : re.h)(ee, await this.maxLayerWidth())
      }
      texturesIn(ee, Qe) {
        return ee === this.assets && (null === ee || Qe === this.owner)
      }
      settled(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ee !== this.latest || this.ended || this.host.stopped() || this.host.settled(Qe, je, le)
      }
    }
  },
  58393: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      followPagePackFiles: () => ae
    });
    var le = je(58378),
      Me = je(58386);

    function ae(ee, Qe, je, ae, Re) {
      let ne, Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee => (0, Me.h)(ee, (0, le.deviceMaxLayerWidth)(je)),
        re = 0,
        oe = null;
      const Ke = () => {
          if (null === oe || null !== oe.gameSource && !Qe.showsPage()) return;
          const je = null === oe.gameSource ? oe : ee.playerState();
          if (je.pack === ne) return;
          ne = je.pack;
          const Me = ++re;
          Ye(je).then((ee => {
            Me === re && ae((0, le.packFilesOf)(ee, "player"))
          }), (ee => {
            Me === re && (ne = void 0), Re("the texture pack's files couldn't be had for the previews: the files in stay", ee)
          }))
        },
        ie = ee.subscribe((ee => {
          oe = ee, Ke()
        })),
        Ae = ee.onPlayerPackChange(Ke),
        we = Qe.onPageShown(Ke);
      return () => {
        ie(), Ae(), we(), re++
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);