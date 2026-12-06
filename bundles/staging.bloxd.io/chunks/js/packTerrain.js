export const id = 59;
export const ids = [59];
export const modules = {
  57474: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      MAX_LAYER_WIDTH: () => ps,
      PackTextures: () => Xs,
      deviceMaxLayerWidth: () => xs,
      layerWidthFor: () => fs,
      packFileUrl: () => Hs,
      packFilesOf: () => ws,
      packTerrainSources: () => Ts,
      webgl1GridColumns: () => Ds,
      webgl1LayerWidth: () => qs
    });
    var ks = ts(5793),
      os = ts(4388),
      Es = ts(39049),
      Ps = ts(39222),
      Os = ts(57481),
      zs = ts(39214),
      hs = ts(57483);
    const ps = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function xs(ss) {
      return (0, os.c)() || (0, ks.o)() ? Math.min(ps[ss], 64) : ps[ss]
    }

    function Ds(ss) {
      const Cs = Math.ceil(Math.log2(Math.max(1, ss)));
      return 2 ** Math.ceil(Cs / 2)
    }

    function qs(ss, Cs, ts) {
      const ks = null !== ts && ts > 0 ? ts : Es.e.limits.MAX_TEXTURE_SIZE;
      return fs(Math.max(1, Math.floor(ks / Ds(Cs))), ss)
    }

    function fs(ss, Cs) {
      let ts = 1;
      for (; 2 * ts <= Math.min(ss, Cs);) ts *= 2;
      return ts
    }

    function Hs(ss, Cs) {
      return "string" !== typeof ss || "" === ss ? null : "player" === Cs || (0, Os.b)(ss) ? ss : null
    }
    async function Ts(ss, Cs, ks) {
      const os = await ts.e(259).then((() => ts(36749))),
        {
          sheetLayout: Es,
          sheetWidth: Os
        } = ss;
      if (Os > Cs) throw new Error(`the pack's atlas is ${Os} px wide, not within ${Cs} px`);
      if (!(Es.length === os.imagesPerAtlas.length && Es.every(((ss, Cs) => ss === os.imagesPerAtlas[Cs])))) {
        const ss = `the pack's atlas is sheets of ${Es.join(", ")} layers, the built atlas's ${os.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Es.length < os.imagesPerAtlas.length) throw new Error(ss);
        console.warn(ss)
      }
      return {
        atlasSheets: [],
        heldUntil: ss.heldUntil,
        texture: Cs => {
          var ts, Es, Os;
          return null !== (ts = null !== (Es = null !== (Os = Hs(ss.terrain.texture(Cs), ks)) && void 0 !== Os ? Os : os.animatedBlockTextures[Cs]) && void 0 !== Es ? Es : os.rotatedBlockTextures[Cs]) && void 0 !== ts ? ts : function(ss, Cs, ts) {
            var ks, os;
            const Es = null !== (ks = Ps.d[ss]) && void 0 !== ks ? ks : null;
            return null === Es ? null : null !== (os = Hs(Cs.texture(ss), ts)) && void 0 !== os ? os : Es
          }(Cs, ss, ks)
        },
        decoded: Cs => {
          const ts = (0, zs.i)(Cs);
          return null === ts ? null : (async Cs => {
            const ts = ss.sheetPixels.at(Cs);
            if (ts) {
              ss.sheetPixels[Cs] = null;
              const ks = Os > 0 ? ts.byteLength / (4 * Os) : 0;
              return {
                width: Os,
                height: ks,
                pixels: new Uint8Array(ts.buffer, ts.byteOffset, ts.byteLength)
              }
            }
            const os = ss.terrain.atlasSheets.at(Cs);
            if (void 0 === os) throw new Error(`the pack has no atlas sheet ${Cs}`);
            const Es = Hs(os, ks);
            if (null === Es) throw new Error(`the pack's atlas sheet ${Cs} isn't a pack file`);
            return (0, zs.m)(Es)
          })(ts)
        }
      }
    }
    const Ms = new WeakMap;

    function ws(ss, Cs) {
      if (null === ss) return null;
      let ts = Ms.get(ss);
      void 0 === ts && (ts = {}, Ms.set(ss, ts));
      const ks = ts[Cs];
      if (void 0 !== ks) return ks;
      const {
        armourAtlasUrl: os,
        texture: Es,
        model: Ps
      } = ss, Os = {
        armourAtlasUrl: () => Hs(os, Cs),
        textureUrl: ss => Hs(Es(ss), Cs),
        modelUrl: ss => Hs(Ps(ss), Cs)
      };
      return ts[Cs] = Os, Os
    }
    class Xs {
      constructor(ss) {
        this.host = ss, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ss, Cs, ks) => {
          const {
            backend: os
          } = this.host, Es = xs(os);
          if ("webgl1" !== os) return Es;
          const [Ps, Os] = await Promise.all([ts.e(259).then((() => ts(36749))), null !== (ss = null === (Cs = (ks = this.host).maxTextureSize) || void 0 === Cs ? void 0 : Cs.call(ks)) && void 0 !== ss ? ss : null]);
          return qs(Es, Ps.imagesPerAtlas.length * Math.max(0, ...Ps.imagesPerAtlas), Os)
        })().catch((ss => {
          throw this.maxWidth = null, ss
        })), this.maxWidth
      }
      files() {
        return ws(this.assets, this.owner)
      }
      start() {
        let ss = null;
        const Cs = this.host.feed.subscribe((Cs => {
          const ts = ++this.latest,
            ks = null !== Cs.gameSource ? "game" : null !== ss && null !== ss.gameSource ? "join" : "page";
          ss = Cs, this.host.settling(), this.assetsFor(Cs).then((ss => this.apply(ts, ss, Cs, ks).catch((ss => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ss)
          }))), (ss => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ss), this.settled(ts, Cs, null, {
              error: ss,
              source: ks
            })
          }))
        }));
        return () => {
          Cs(), this.latest++, this.ended = !0
        }
      }
      async apply(ss, Cs, ts, ks) {
        const {
          host: os
        } = this;
        if (ss !== this.latest || os.stopped()) return;
        const Es = (0, Os.h)(ts);
        if (this.texturesIn(Cs, Es) && 0 === this.swapping) return void this.settled(ss, ts, ws(Cs, Es));
        let Ps;
        this.swapping++;
        let hs = null;
        try {
          Ps = await os.terrain.swap((ss => {
            var Cs;
            os.warn(`texture pack texture ${null!==(Cs=ss.name)&&void 0!==Cs?Cs:"(all)"} failed`, ss.error), null !== ss.name && null === (0, zs.i)(ss.name) || (hs = ss.error)
          }), (async () => os.sourcesOf ? os.sourcesOf(Cs) : null === Cs ? (0, zs.k)() : Ts(Cs, await this.maxLayerWidth(), Es)), {
            wholeAtlas: null !== Cs,
            wanted: () => ss === this.latest
          })
        } catch (ps) {
          return os.warn("the texture pack's swap failed: the textures in stay", ps), void this.settled(ss, ts, null, {
            error: ps,
            source: ks
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Ps || this.ended) this.settled(ss, ts, null, {
          error: hs,
          source: ks
        });
        else {
          os.landed(), this.assets = Cs, this.owner = Es;
          try {
            os.packSwapped()
          } finally {
            this.settled(ss, ts, this.files())
          }
        }
      }
      async assetsFor(ss) {
        var Cs;
        return (null !== (Cs = this.host.assetsOf) && void 0 !== Cs ? Cs : hs.i)(ss, await this.maxLayerWidth())
      }
      texturesIn(ss, Cs) {
        return ss === this.assets && (null === ss || Cs === this.owner)
      }
      settled(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ss !== this.latest || this.ended || this.host.stopped() || this.host.settled(Cs, ts, ks)
      }
    }
  },
  57490: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      followPagePackFiles: () => Es
    });
    var ks = ts(57474),
      os = ts(57483);

    function Es(ss, Cs, ts, Es, Ps) {
      let Os, zs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => (0, os.i)(ss, (0, ks.deviceMaxLayerWidth)(ts)),
        hs = 0,
        ps = null;
      const xs = () => {
          if (null === ps || null !== ps.gameSource && !Cs.showsPage()) return;
          const ts = null === ps.gameSource ? ps : ss.playerState();
          if (ts.pack === Os) return;
          Os = ts.pack;
          const os = ++hs;
          zs(ts).then((ss => {
            os === hs && Es((0, ks.packFilesOf)(ss, "player"))
          }), (ss => {
            os === hs && (Os = void 0), Ps("the texture pack's files couldn't be had for the previews: the files in stay", ss)
          }))
        },
        Ds = ss.subscribe((ss => {
          ps = ss, xs()
        })),
        qs = ss.onPlayerPackChange(xs),
        fs = Cs.onPageShown(xs);
      return () => {
        Ds(), qs(), fs(), hs++
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);