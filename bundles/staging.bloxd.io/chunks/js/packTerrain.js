export const id = 59;
export const ids = [59];
export const modules = {
  58768: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      MAX_LAYER_WIDTH: () => kt,
      PackTextures: () => ot,
      deviceMaxLayerWidth: () => mt,
      layerWidthFor: () => rt,
      packFileUrl: () => ft,
      packFilesOf: () => qt,
      packTerrainSources: () => Kt,
      webgl1GridColumns: () => Tt,
      webgl1LayerWidth: () => Ot
    });
    var Lt = ht(6230),
      Rt = ht(2784),
      At = ht(39949),
      bt = ht(40169),
      Ut = ht(58777),
      Gt = ht(40167),
      et = ht(58780);
    const kt = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function mt(tt) {
      return (0, Rt.e)() || (0, Lt.m)() ? Math.min(kt[tt], 64) : kt[tt]
    }

    function Tt(tt) {
      const pt = Math.ceil(Math.log2(Math.max(1, tt)));
      return 2 ** Math.ceil(pt / 2)
    }

    function Ot(tt, pt, ht) {
      const Lt = null !== ht && ht > 0 ? ht : At.b.limits.MAX_TEXTURE_SIZE;
      return rt(Math.max(1, Math.floor(Lt / Tt(pt))), tt)
    }

    function rt(tt, pt) {
      let ht = 1;
      for (; 2 * ht <= Math.min(tt, pt);) ht *= 2;
      return ht
    }

    function ft(tt, pt) {
      return "string" !== typeof tt || "" === tt ? null : "player" === pt || (0, Ut.c)(tt) ? tt : null
    }
    async function Kt(tt, pt, Lt) {
      const Rt = await ht.e(268).then((() => ht(37657))),
        {
          sheetLayout: At,
          sheetWidth: Ut
        } = tt;
      if (Ut > pt) throw new Error(`the pack's atlas is ${Ut} px wide, not within ${pt} px`);
      if (!(At.length === Rt.imagesPerAtlas.length && At.every(((tt, pt) => tt === Rt.imagesPerAtlas[pt])))) {
        const tt = `the pack's atlas is sheets of ${At.join(", ")} layers, the built atlas's ${Rt.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (At.length < Rt.imagesPerAtlas.length) throw new Error(tt);
        console.warn(tt)
      }
      return {
        atlasSheets: [],
        heldUntil: tt.heldUntil,
        texture: pt => {
          var ht, At, Ut;
          return null !== (ht = null !== (At = null !== (Ut = ft(tt.terrain.texture(pt), Lt)) && void 0 !== Ut ? Ut : Rt.animatedBlockTextures[pt]) && void 0 !== At ? At : Rt.rotatedBlockTextures[pt]) && void 0 !== ht ? ht : function(tt, pt, ht) {
            var Lt, Rt;
            const At = null !== (Lt = bt.e[tt]) && void 0 !== Lt ? Lt : null;
            return null === At ? null : null !== (Rt = ft(pt.texture(tt), ht)) && void 0 !== Rt ? Rt : At
          }(pt, tt, Lt)
        },
        decoded: pt => {
          const ht = (0, Gt.h)(pt);
          return null === ht ? null : (async pt => {
            const ht = tt.sheetPixels.at(pt);
            if (ht) {
              tt.sheetPixels[pt] = null;
              const Lt = Ut > 0 ? ht.byteLength / (4 * Ut) : 0;
              return {
                width: Ut,
                height: Lt,
                pixels: new Uint8Array(ht.buffer, ht.byteOffset, ht.byteLength)
              }
            }
            const Rt = tt.terrain.atlasSheets.at(pt);
            if (void 0 === Rt) throw new Error(`the pack has no atlas sheet ${pt}`);
            const At = ft(Rt, Lt);
            if (null === At) throw new Error(`the pack's atlas sheet ${pt} isn't a pack file`);
            return (0, Gt.p)(At)
          })(ht)
        }
      }
    }
    const it = new WeakMap;

    function qt(tt, pt) {
      if (null === tt) return null;
      let ht = it.get(tt);
      void 0 === ht && (ht = {}, it.set(tt, ht));
      const Lt = ht[pt];
      if (void 0 !== Lt) return Lt;
      const {
        armourAtlasUrl: Rt,
        texture: At,
        model: bt
      } = tt, Ut = {
        armourAtlasUrl: () => ft(Rt, pt),
        textureUrl: tt => ft(At(tt), pt),
        modelUrl: tt => ft(bt(tt), pt)
      };
      return ht[pt] = Ut, Ut
    }
    class ot {
      constructor(tt) {
        this.host = tt, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (tt, pt, Lt) => {
          const {
            backend: Rt
          } = this.host, At = mt(Rt);
          if ("webgl1" !== Rt) return At;
          const [bt, Ut] = await Promise.all([ht.e(268).then((() => ht(37657))), null !== (tt = null === (pt = (Lt = this.host).maxTextureSize) || void 0 === pt ? void 0 : pt.call(Lt)) && void 0 !== tt ? tt : null]);
          return Ot(At, bt.imagesPerAtlas.length * Math.max(0, ...bt.imagesPerAtlas), Ut)
        })().catch((tt => {
          throw this.maxWidth = null, tt
        })), this.maxWidth
      }
      files() {
        return qt(this.assets, this.owner)
      }
      start() {
        let tt = null;
        const pt = this.host.feed.subscribe((pt => {
          const ht = ++this.latest,
            Lt = null !== pt.gameSource ? "game" : null !== tt && null !== tt.gameSource ? "join" : "page";
          tt = pt, this.host.settling(), this.assetsFor(pt).then((tt => this.apply(ht, tt, pt, Lt).catch((tt => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", tt)
          }))), (tt => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", tt), this.settled(ht, pt, null, {
              error: tt,
              source: Lt
            })
          }))
        }));
        return () => {
          pt(), this.latest++, this.ended = !0
        }
      }
      async apply(tt, pt, ht, Lt) {
        const {
          host: Rt
        } = this;
        if (tt !== this.latest || Rt.stopped()) return;
        const At = (0, Ut.j)(ht);
        if (this.texturesIn(pt, At) && 0 === this.swapping) return void this.settled(tt, ht, qt(pt, At));
        let bt;
        this.swapping++;
        let et = null;
        try {
          bt = await Rt.terrain.swap((tt => {
            var pt;
            Rt.warn(`texture pack texture ${null!==(pt=tt.name)&&void 0!==pt?pt:"(all)"} failed`, tt.error), null !== tt.name && null === (0, Gt.h)(tt.name) || (et = tt.error)
          }), (async () => Rt.sourcesOf ? Rt.sourcesOf(pt) : null === pt ? (0, Gt.l)() : Kt(pt, await this.maxLayerWidth(), At)), {
            wholeAtlas: null !== pt,
            wanted: () => tt === this.latest
          })
        } catch (kt) {
          return Rt.warn("the texture pack's swap failed: the textures in stay", kt), void this.settled(tt, ht, null, {
            error: kt,
            source: Lt
          })
        } finally {
          this.swapping--
        }
        if (!0 !== bt || this.ended) this.settled(tt, ht, null, {
          error: et,
          source: Lt
        });
        else {
          Rt.landed(), this.assets = pt, this.owner = At;
          try {
            Rt.packSwapped()
          } finally {
            this.settled(tt, ht, this.files())
          }
        }
      }
      async assetsFor(tt) {
        var pt;
        return (null !== (pt = this.host.assetsOf) && void 0 !== pt ? pt : et.k)(tt, await this.maxLayerWidth())
      }
      texturesIn(tt, pt) {
        return tt === this.assets && (null === tt || pt === this.owner)
      }
      settled(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        tt !== this.latest || this.ended || this.host.stopped() || this.host.settled(pt, ht, Lt)
      }
    }
  },
  58787: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      followPagePackFiles: () => At
    });
    var Lt = ht(58768),
      Rt = ht(58780);

    function At(tt, pt, ht, At, bt) {
      let Ut, Gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt => (0, Rt.k)(tt, (0, Lt.deviceMaxLayerWidth)(ht)),
        et = 0,
        kt = null;
      const mt = () => {
          if (null === kt || null !== kt.gameSource && !pt.showsPage()) return;
          const ht = null === kt.gameSource ? kt : tt.playerState();
          if (ht.pack === Ut) return;
          Ut = ht.pack;
          const Rt = ++et;
          Gt(ht).then((tt => {
            Rt === et && At((0, Lt.packFilesOf)(tt, "player"))
          }), (tt => {
            Rt === et && (Ut = void 0), bt("the texture pack's files couldn't be had for the previews: the files in stay", tt)
          }))
        },
        Tt = tt.subscribe((tt => {
          kt = tt, mt()
        })),
        Ot = tt.onPlayerPackChange(mt),
        rt = pt.onPageShown(mt);
      return () => {
        Tt(), Ot(), rt(), et++
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);