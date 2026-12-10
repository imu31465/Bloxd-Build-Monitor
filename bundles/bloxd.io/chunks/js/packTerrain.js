export const id = 60;
export const ids = [60];
export const modules = {
  54250: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      MAX_LAYER_WIDTH: () => sf,
      PackTextures: () => Jf,
      deviceMaxLayerWidth: () => Df,
      layerWidthFor: () => Xf,
      packFileUrl: () => of,
      packFilesOf: () => Uf,
      packTerrainSources: () => Cf,
      webgl1GridColumns: () => zf,
      webgl1LayerWidth: () => uf
    });
    var bf = If(6154),
      ef = If(2838),
      Lf = If(39759),
      nf = If(39948),
      Ef = If(54256),
      af = If(39944),
      df = If(54264);
    const sf = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Df(ff) {
      return (0, ef.c)() || (0, bf.n)() ? Math.min(sf[ff], 64) : sf[ff]
    }

    function zf(ff) {
      const tf = Math.ceil(Math.log2(Math.max(1, ff)));
      return 2 ** Math.ceil(tf / 2)
    }

    function uf(ff, tf, If) {
      const bf = null !== If && If > 0 ? If : Lf.e.limits.MAX_TEXTURE_SIZE;
      return Xf(Math.max(1, Math.floor(bf / zf(tf))), ff)
    }

    function Xf(ff, tf) {
      let If = 1;
      for (; 2 * If <= Math.min(ff, tf);) If *= 2;
      return If
    }

    function of(ff, tf) {
      return "string" !== typeof ff || "" === ff ? null : "player" === tf || (0, Ef.c)(ff) ? ff : null
    }
    async function Cf(ff, tf, bf) {
      const ef = await If.e(10).then((() => If(37617))),
        {
          sheetLayout: Lf,
          sheetWidth: Ef
        } = ff;
      if (Ef > tf) throw new Error(`the pack's atlas is ${Ef} px wide, not within ${tf} px`);
      if (!(Lf.length === ef.imagesPerAtlas.length && Lf.every(((ff, tf) => ff === ef.imagesPerAtlas[tf])))) {
        const ff = `the pack's atlas is sheets of ${Lf.join(", ")} layers, the built atlas's ${ef.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Lf.length < ef.imagesPerAtlas.length) throw new Error(ff);
        console.warn(ff)
      }
      return {
        atlasSheets: [],
        heldUntil: ff.heldUntil,
        texture: tf => {
          var If, Lf, Ef;
          return null !== (If = null !== (Lf = null !== (Ef = of(ff.terrain.texture(tf), bf)) && void 0 !== Ef ? Ef : ef.animatedBlockTextures[tf]) && void 0 !== Lf ? Lf : ef.rotatedBlockTextures[tf]) && void 0 !== If ? If : function(ff, tf, If) {
            var bf, ef;
            const Lf = null !== (bf = nf.b[ff]) && void 0 !== bf ? bf : null;
            return null === Lf ? null : null !== (ef = of(tf.texture(ff), If)) && void 0 !== ef ? ef : Lf
          }(tf, ff, bf)
        },
        decoded: tf => {
          const If = (0, af.k)(tf);
          return null === If ? null : (async tf => {
            const If = ff.sheetPixels.at(tf);
            if (If) {
              ff.sheetPixels[tf] = null;
              const bf = Ef > 0 ? If.byteLength / (4 * Ef) : 0;
              return {
                width: Ef,
                height: bf,
                pixels: new Uint8Array(If.buffer, If.byteOffset, If.byteLength)
              }
            }
            const ef = ff.terrain.atlasSheets.at(tf);
            if (void 0 === ef) throw new Error(`the pack has no atlas sheet ${tf}`);
            const Lf = of(ef, bf);
            if (null === Lf) throw new Error(`the pack's atlas sheet ${tf} isn't a pack file`);
            return (0, af.q)(Lf)
          })(If)
        }
      }
    }
    const wf = new WeakMap;

    function Uf(ff, tf) {
      if (null === ff) return null;
      let If = wf.get(ff);
      void 0 === If && (If = {}, wf.set(ff, If));
      const bf = If[tf];
      if (void 0 !== bf) return bf;
      const {
        armourAtlasUrl: ef,
        texture: Lf,
        model: nf
      } = ff, Ef = {
        armourAtlasUrl: () => of(ef, tf),
        textureUrl: ff => of(Lf(ff), tf),
        modelUrl: ff => of(nf(ff), tf)
      };
      return If[tf] = Ef, Ef
    }
    class Jf {
      constructor(ff) {
        this.host = ff, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ff, tf, bf) => {
          const {
            backend: ef
          } = this.host, Lf = Df(ef);
          if ("webgl1" !== ef) return Lf;
          const [nf, Ef] = await Promise.all([If.e(10).then((() => If(37617))), null !== (ff = null === (tf = (bf = this.host).maxTextureSize) || void 0 === tf ? void 0 : tf.call(bf)) && void 0 !== ff ? ff : null]);
          return uf(Lf, nf.imagesPerAtlas.length * Math.max(0, ...nf.imagesPerAtlas), Ef)
        })().catch((ff => {
          throw this.maxWidth = null, ff
        })), this.maxWidth
      }
      files() {
        return Uf(this.assets, this.owner)
      }
      start() {
        let ff = null;
        const tf = this.host.feed.subscribe((tf => {
          const If = ++this.latest,
            bf = null !== tf.gameSource ? "game" : null !== ff && null !== ff.gameSource ? "join" : "page";
          ff = tf, this.host.settling(), this.assetsFor(tf).then((ff => this.apply(If, ff, tf, bf).catch((ff => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ff)
          }))), (ff => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ff), this.settled(If, tf, null, {
              error: ff,
              source: bf
            })
          }))
        }));
        return () => {
          tf(), this.latest++, this.ended = !0
        }
      }
      async apply(ff, tf, If, bf) {
        const {
          host: ef
        } = this;
        if (ff !== this.latest || ef.stopped()) return;
        const Lf = (0, Ef.k)(If);
        if (this.texturesIn(tf, Lf) && 0 === this.swapping) return void this.settled(ff, If, Uf(tf, Lf));
        let nf;
        this.swapping++;
        let df = null;
        try {
          nf = await ef.terrain.swap((ff => {
            var tf;
            ef.warn(`texture pack texture ${null!==(tf=ff.name)&&void 0!==tf?tf:"(all)"} failed`, ff.error), null !== ff.name && null === (0, af.k)(ff.name) || (df = ff.error)
          }), (async () => ef.sourcesOf ? ef.sourcesOf(tf) : null === tf ? (0, af.m)() : Cf(tf, await this.maxLayerWidth(), Lf)), {
            wholeAtlas: null !== tf,
            wanted: () => ff === this.latest
          })
        } catch (sf) {
          return ef.warn("the texture pack's swap failed: the textures in stay", sf), void this.settled(ff, If, null, {
            error: sf,
            source: bf
          })
        } finally {
          this.swapping--
        }
        if (!0 !== nf || this.ended) this.settled(ff, If, null, {
          error: df,
          source: bf
        });
        else {
          ef.landed(), this.assets = tf, this.owner = Lf;
          try {
            ef.packSwapped()
          } finally {
            this.settled(ff, If, this.files())
          }
        }
      }
      async assetsFor(ff) {
        var tf;
        return (null !== (tf = this.host.assetsOf) && void 0 !== tf ? tf : df.i)(ff, await this.maxLayerWidth())
      }
      texturesIn(ff, tf) {
        return ff === this.assets && (null === ff || tf === this.owner)
      }
      settled(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ff !== this.latest || this.ended || this.host.stopped() || this.host.settled(tf, If, bf)
      }
    }
  },
  54267: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      followPagePackFiles: () => Lf
    });
    var bf = If(54250),
      ef = If(54264);

    function Lf(ff, tf, If, Lf, nf) {
      let Ef, af = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ff => (0, ef.i)(ff, (0, bf.deviceMaxLayerWidth)(If)),
        df = 0,
        sf = null;
      const Df = () => {
          if (null === sf || null !== sf.gameSource && !tf.showsPage()) return;
          const If = null === sf.gameSource ? sf : ff.playerState();
          if (If.pack === Ef) return;
          Ef = If.pack;
          const ef = ++df;
          af(If).then((ff => {
            ef === df && Lf((0, bf.packFilesOf)(ff, "player"))
          }), (ff => {
            ef === df && (Ef = void 0), nf("the texture pack's files couldn't be had for the previews: the files in stay", ff)
          }))
        },
        zf = ff.subscribe((ff => {
          sf = ff, Df()
        })),
        uf = ff.onPlayerPackChange(Df),
        Xf = tf.onPageShown(Df);
      return () => {
        zf(), uf(), Xf(), df++
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);