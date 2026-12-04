export const id = 59;
export const ids = [59];
export const modules = {
  57508: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      MAX_LAYER_WIDTH: () => qs,
      PackTextures: () => ps,
      deviceMaxLayerWidth: () => Ns,
      layerWidthFor: () => Ls,
      packFileUrl: () => Vs,
      packFilesOf: () => Os,
      packTerrainSources: () => Fs,
      webgl1GridColumns: () => Ks,
      webgl1LayerWidth: () => ws
    });
    var fs = xs(5747),
      Bs = xs(4343),
      Gs = xs(39108),
      Ys = xs(39291),
      Xs = xs(57516),
      rs = xs(39286),
      Es = xs(57524);
    const qs = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Ns(ss) {
      return (0, Bs.e)() || (0, fs.j)() ? Math.min(qs[ss], 64) : qs[ss]
    }

    function Ks(ss) {
      const ds = Math.ceil(Math.log2(Math.max(1, ss)));
      return 2 ** Math.ceil(ds / 2)
    }

    function ws(ss, ds, xs) {
      const fs = null !== xs && xs > 0 ? xs : Gs.b.limits.MAX_TEXTURE_SIZE;
      return Ls(Math.max(1, Math.floor(fs / Ks(ds))), ss)
    }

    function Ls(ss, ds) {
      let xs = 1;
      for (; 2 * xs <= Math.min(ss, ds);) xs *= 2;
      return xs
    }

    function Vs(ss, ds) {
      return "string" !== typeof ss || "" === ss ? null : "player" === ds || (0, Xs.b)(ss) ? ss : null
    }
    async function Fs(ss, ds, fs) {
      const Bs = await xs.e(259).then((() => xs(36915))),
        {
          sheetLayout: Gs,
          sheetWidth: Xs
        } = ss;
      if (Xs > ds) throw new Error(`the pack's atlas is ${Xs} px wide, not within ${ds} px`);
      if (!(Gs.length === Bs.imagesPerAtlas.length && Gs.every(((ss, ds) => ss === Bs.imagesPerAtlas[ds])))) {
        const ss = `the pack's atlas is sheets of ${Gs.join(", ")} layers, the built atlas's ${Bs.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Gs.length < Bs.imagesPerAtlas.length) throw new Error(ss);
        console.warn(ss)
      }
      return {
        atlasSheets: [],
        heldUntil: ss.heldUntil,
        texture: ds => {
          var xs, Gs, Xs;
          return null !== (xs = null !== (Gs = null !== (Xs = Vs(ss.terrain.texture(ds), fs)) && void 0 !== Xs ? Xs : Bs.animatedBlockTextures[ds]) && void 0 !== Gs ? Gs : Bs.rotatedBlockTextures[ds]) && void 0 !== xs ? xs : function(ss, ds, xs) {
            var fs, Bs;
            const Gs = null !== (fs = Ys.b[ss]) && void 0 !== fs ? fs : null;
            return null === Gs ? null : null !== (Bs = Vs(ds.texture(ss), xs)) && void 0 !== Bs ? Bs : Gs
          }(ds, ss, fs)
        },
        decoded: ds => {
          const xs = (0, rs.g)(ds);
          return null === xs ? null : (async ds => {
            const xs = ss.sheetPixels.at(ds);
            if (xs) {
              ss.sheetPixels[ds] = null;
              const fs = Xs > 0 ? xs.byteLength / (4 * Xs) : 0;
              return {
                width: Xs,
                height: fs,
                pixels: new Uint8Array(xs.buffer, xs.byteOffset, xs.byteLength)
              }
            }
            const Bs = ss.terrain.atlasSheets.at(ds);
            if (void 0 === Bs) throw new Error(`the pack has no atlas sheet ${ds}`);
            const Gs = Vs(Bs, fs);
            if (null === Gs) throw new Error(`the pack's atlas sheet ${ds} isn't a pack file`);
            return (0, rs.m)(Gs)
          })(xs)
        }
      }
    }
    const is = new WeakMap;

    function Os(ss, ds) {
      if (null === ss) return null;
      let xs = is.get(ss);
      void 0 === xs && (xs = {}, is.set(ss, xs));
      const fs = xs[ds];
      if (void 0 !== fs) return fs;
      const {
        armourAtlasUrl: Bs,
        texture: Gs,
        model: Ys
      } = ss, Xs = {
        armourAtlasUrl: () => Vs(Bs, ds),
        textureUrl: ss => Vs(Gs(ss), ds),
        modelUrl: ss => Vs(Ys(ss), ds)
      };
      return xs[ds] = Xs, Xs
    }
    class ps {
      constructor(ss) {
        this.host = ss, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ss, ds, fs) => {
          const {
            backend: Bs
          } = this.host, Gs = Ns(Bs);
          if ("webgl1" !== Bs) return Gs;
          const [Ys, Xs] = await Promise.all([xs.e(259).then((() => xs(36915))), null !== (ss = null === (ds = (fs = this.host).maxTextureSize) || void 0 === ds ? void 0 : ds.call(fs)) && void 0 !== ss ? ss : null]);
          return ws(Gs, Ys.imagesPerAtlas.length * Math.max(0, ...Ys.imagesPerAtlas), Xs)
        })().catch((ss => {
          throw this.maxWidth = null, ss
        })), this.maxWidth
      }
      files() {
        return Os(this.assets, this.owner)
      }
      start() {
        let ss = null;
        const ds = this.host.feed.subscribe((ds => {
          const xs = ++this.latest,
            fs = null !== ds.gameSource ? "game" : null !== ss && null !== ss.gameSource ? "join" : "page";
          ss = ds, this.host.settling(), this.assetsFor(ds).then((ss => this.apply(xs, ss, ds, fs).catch((ss => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ss)
          }))), (ss => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ss), this.settled(xs, ds, null, {
              error: ss,
              source: fs
            })
          }))
        }));
        return () => {
          ds(), this.latest++, this.ended = !0
        }
      }
      async apply(ss, ds, xs, fs) {
        const {
          host: Bs
        } = this;
        if (ss !== this.latest || Bs.stopped()) return;
        const Gs = (0, Xs.g)(xs);
        if (this.texturesIn(ds, Gs) && 0 === this.swapping) return void this.settled(ss, xs, Os(ds, Gs));
        let Ys;
        this.swapping++;
        let Es = null;
        try {
          Ys = await Bs.terrain.swap((ss => {
            var ds;
            Bs.warn(`texture pack texture ${null!==(ds=ss.name)&&void 0!==ds?ds:"(all)"} failed`, ss.error), null !== ss.name && null === (0, rs.g)(ss.name) || (Es = ss.error)
          }), (async () => Bs.sourcesOf ? Bs.sourcesOf(ds) : null === ds ? (0, rs.k)() : Fs(ds, await this.maxLayerWidth(), Gs)), {
            wholeAtlas: null !== ds,
            wanted: () => ss === this.latest
          })
        } catch (qs) {
          return Bs.warn("the texture pack's swap failed: the textures in stay", qs), void this.settled(ss, xs, null, {
            error: qs,
            source: fs
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Ys || this.ended) this.settled(ss, xs, null, {
          error: Es,
          source: fs
        });
        else {
          Bs.landed(), this.assets = ds, this.owner = Gs;
          try {
            Bs.packSwapped()
          } finally {
            this.settled(ss, xs, this.files())
          }
        }
      }
      async assetsFor(ss) {
        var ds;
        return (null !== (ds = this.host.assetsOf) && void 0 !== ds ? ds : Es.i)(ss, await this.maxLayerWidth())
      }
      texturesIn(ss, ds) {
        return ss === this.assets && (null === ss || ds === this.owner)
      }
      settled(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ss !== this.latest || this.ended || this.host.stopped() || this.host.settled(ds, xs, fs)
      }
    }
  },
  57533: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      followPagePackFiles: () => Gs
    });
    var fs = xs(57508),
      Bs = xs(57524);

    function Gs(ss, ds, xs, Gs, Ys) {
      let Xs, rs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => (0, Bs.i)(ss, (0, fs.deviceMaxLayerWidth)(xs)),
        Es = 0,
        qs = null;
      const Ns = () => {
          if (null === qs || null !== qs.gameSource && !ds.showsPage()) return;
          const xs = null === qs.gameSource ? qs : ss.playerState();
          if (xs.pack === Xs) return;
          Xs = xs.pack;
          const Bs = ++Es;
          rs(xs).then((ss => {
            Bs === Es && Gs((0, fs.packFilesOf)(ss, "player"))
          }), (ss => {
            Bs === Es && (Xs = void 0), Ys("the texture pack's files couldn't be had for the previews: the files in stay", ss)
          }))
        },
        Ks = ss.subscribe((ss => {
          qs = ss, Ns()
        })),
        ws = ss.onPlayerPackChange(Ns),
        Ls = ds.onPageShown(Ns);
      return () => {
        Ks(), ws(), Ls(), Es++
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);