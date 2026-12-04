export const id = 59;
export const ids = [59];
export const modules = {
  57502: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      MAX_LAYER_WIDTH: () => zs,
      PackTextures: () => Gs,
      deviceMaxLayerWidth: () => Xs,
      layerWidthFor: () => Bs,
      packFileUrl: () => Os,
      packFilesOf: () => ts,
      packTerrainSources: () => is,
      webgl1GridColumns: () => ds,
      webgl1LayerWidth: () => os
    });
    var Ps = qs(5712),
      as = qs(4312),
      Ys = qs(38894),
      bs = qs(39059),
      gs = qs(57508),
      vs = qs(39051),
      Fs = qs(57517);
    const zs = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Xs(ss) {
      return (0, as.b)() || (0, Ps.i)() ? Math.min(zs[ss], 64) : zs[ss]
    }

    function ds(ss) {
      const Ms = Math.ceil(Math.log2(Math.max(1, ss)));
      return 2 ** Math.ceil(Ms / 2)
    }

    function os(ss, Ms, qs) {
      const Ps = null !== qs && qs > 0 ? qs : Ys.b.limits.MAX_TEXTURE_SIZE;
      return Bs(Math.max(1, Math.floor(Ps / ds(Ms))), ss)
    }

    function Bs(ss, Ms) {
      let qs = 1;
      for (; 2 * qs <= Math.min(ss, Ms);) qs *= 2;
      return qs
    }

    function Os(ss, Ms) {
      return "string" !== typeof ss || "" === ss ? null : "player" === Ms || (0, gs.e)(ss) ? ss : null
    }
    async function is(ss, Ms, Ps) {
      const as = await qs.e(259).then((() => qs(36648))),
        {
          sheetLayout: Ys,
          sheetWidth: gs
        } = ss;
      if (gs > Ms) throw new Error(`the pack's atlas is ${gs} px wide, not within ${Ms} px`);
      if (!(Ys.length === as.imagesPerAtlas.length && Ys.every(((ss, Ms) => ss === as.imagesPerAtlas[Ms])))) {
        const ss = `the pack's atlas is sheets of ${Ys.join(", ")} layers, the built atlas's ${as.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Ys.length < as.imagesPerAtlas.length) throw new Error(ss);
        console.warn(ss)
      }
      return {
        atlasSheets: [],
        heldUntil: ss.heldUntil,
        texture: Ms => {
          var qs, Ys, gs;
          return null !== (qs = null !== (Ys = null !== (gs = Os(ss.terrain.texture(Ms), Ps)) && void 0 !== gs ? gs : as.animatedBlockTextures[Ms]) && void 0 !== Ys ? Ys : as.rotatedBlockTextures[Ms]) && void 0 !== qs ? qs : function(ss, Ms, qs) {
            var Ps, as;
            const Ys = null !== (Ps = bs.c[ss]) && void 0 !== Ps ? Ps : null;
            return null === Ys ? null : null !== (as = Os(Ms.texture(ss), qs)) && void 0 !== as ? as : Ys
          }(Ms, ss, Ps)
        },
        decoded: Ms => {
          const qs = (0, vs.f)(Ms);
          return null === qs ? null : (async Ms => {
            const qs = ss.sheetPixels.at(Ms);
            if (qs) {
              ss.sheetPixels[Ms] = null;
              const Ps = gs > 0 ? qs.byteLength / (4 * gs) : 0;
              return {
                width: gs,
                height: Ps,
                pixels: new Uint8Array(qs.buffer, qs.byteOffset, qs.byteLength)
              }
            }
            const as = ss.terrain.atlasSheets.at(Ms);
            if (void 0 === as) throw new Error(`the pack has no atlas sheet ${Ms}`);
            const Ys = Os(as, Ps);
            if (null === Ys) throw new Error(`the pack's atlas sheet ${Ms} isn't a pack file`);
            return (0, vs.l)(Ys)
          })(qs)
        }
      }
    }
    const Ds = new WeakMap;

    function ts(ss, Ms) {
      if (null === ss) return null;
      let qs = Ds.get(ss);
      void 0 === qs && (qs = {}, Ds.set(ss, qs));
      const Ps = qs[Ms];
      if (void 0 !== Ps) return Ps;
      const {
        armourAtlasUrl: as,
        texture: Ys,
        model: bs
      } = ss, gs = {
        armourAtlasUrl: () => Os(as, Ms),
        textureUrl: ss => Os(Ys(ss), Ms),
        modelUrl: ss => Os(bs(ss), Ms)
      };
      return qs[Ms] = gs, gs
    }
    class Gs {
      constructor(ss) {
        this.host = ss, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ss, Ms, Ps) => {
          const {
            backend: as
          } = this.host, Ys = Xs(as);
          if ("webgl1" !== as) return Ys;
          const [bs, gs] = await Promise.all([qs.e(259).then((() => qs(36648))), null !== (ss = null === (Ms = (Ps = this.host).maxTextureSize) || void 0 === Ms ? void 0 : Ms.call(Ps)) && void 0 !== ss ? ss : null]);
          return os(Ys, bs.imagesPerAtlas.length * Math.max(0, ...bs.imagesPerAtlas), gs)
        })().catch((ss => {
          throw this.maxWidth = null, ss
        })), this.maxWidth
      }
      files() {
        return ts(this.assets, this.owner)
      }
      start() {
        let ss = null;
        const Ms = this.host.feed.subscribe((Ms => {
          const qs = ++this.latest,
            Ps = null !== Ms.gameSource ? "game" : null !== ss && null !== ss.gameSource ? "join" : "page";
          ss = Ms, this.host.settling(), this.assetsFor(Ms).then((ss => this.apply(qs, ss, Ms, Ps).catch((ss => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ss)
          }))), (ss => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ss), this.settled(qs, Ms, null, {
              error: ss,
              source: Ps
            })
          }))
        }));
        return () => {
          Ms(), this.latest++, this.ended = !0
        }
      }
      async apply(ss, Ms, qs, Ps) {
        const {
          host: as
        } = this;
        if (ss !== this.latest || as.stopped()) return;
        const Ys = (0, gs.n)(qs);
        if (this.texturesIn(Ms, Ys) && 0 === this.swapping) return void this.settled(ss, qs, ts(Ms, Ys));
        let bs;
        this.swapping++;
        let Fs = null;
        try {
          bs = await as.terrain.swap((ss => {
            var Ms;
            as.warn(`texture pack texture ${null!==(Ms=ss.name)&&void 0!==Ms?Ms:"(all)"} failed`, ss.error), null !== ss.name && null === (0, vs.f)(ss.name) || (Fs = ss.error)
          }), (async () => as.sourcesOf ? as.sourcesOf(Ms) : null === Ms ? (0, vs.h)() : is(Ms, await this.maxLayerWidth(), Ys)), {
            wholeAtlas: null !== Ms,
            wanted: () => ss === this.latest
          })
        } catch (zs) {
          return as.warn("the texture pack's swap failed: the textures in stay", zs), void this.settled(ss, qs, null, {
            error: zs,
            source: Ps
          })
        } finally {
          this.swapping--
        }
        if (!0 !== bs || this.ended) this.settled(ss, qs, null, {
          error: Fs,
          source: Ps
        });
        else {
          as.landed(), this.assets = Ms, this.owner = Ys;
          try {
            as.packSwapped()
          } finally {
            this.settled(ss, qs, this.files())
          }
        }
      }
      async assetsFor(ss) {
        var Ms;
        return (null !== (Ms = this.host.assetsOf) && void 0 !== Ms ? Ms : Fs.g)(ss, await this.maxLayerWidth())
      }
      texturesIn(ss, Ms) {
        return ss === this.assets && (null === ss || Ms === this.owner)
      }
      settled(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ss !== this.latest || this.ended || this.host.stopped() || this.host.settled(Ms, qs, Ps)
      }
    }
  },
  57519: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      followPagePackFiles: () => Ys
    });
    var Ps = qs(57502),
      as = qs(57517);

    function Ys(ss, Ms, qs, Ys, bs) {
      let gs, vs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => (0, as.g)(ss, (0, Ps.deviceMaxLayerWidth)(qs)),
        Fs = 0,
        zs = null;
      const Xs = () => {
          if (null === zs || null !== zs.gameSource && !Ms.showsPage()) return;
          const qs = null === zs.gameSource ? zs : ss.playerState();
          if (qs.pack === gs) return;
          gs = qs.pack;
          const as = ++Fs;
          vs(qs).then((ss => {
            as === Fs && Ys((0, Ps.packFilesOf)(ss, "player"))
          }), (ss => {
            as === Fs && (gs = void 0), bs("the texture pack's files couldn't be had for the previews: the files in stay", ss)
          }))
        },
        ds = ss.subscribe((ss => {
          zs = ss, Xs()
        })),
        os = ss.onPlayerPackChange(Xs),
        Bs = Ms.onPageShown(Xs);
      return () => {
        ds(), os(), Bs(), Fs++
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);