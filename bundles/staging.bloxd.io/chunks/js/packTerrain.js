export const id = 55;
export const ids = [55];
export const modules = {
  55428: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      MAX_LAYER_WIDTH: () => Us,
      PackTextures: () => ns,
      deviceMaxLayerWidth: () => Hs,
      layerWidthFor: () => Os,
      packFileUrl: () => As,
      packFilesOf: () => es,
      packTerrainSources: () => Ms,
      webgl1GridColumns: () => as,
      webgl1LayerWidth: () => Bs
    });
    var Ts = fs(5409),
      ws = fs(4180),
      Ds = fs(38137),
      Ks = fs(38323),
      ls = fs(55437),
      Fs = fs(38319),
      vs = fs(55441);
    const Us = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Hs(ss) {
      return (0, ws.b)() || (0, Ts.k)() ? Math.min(Us[ss], 64) : Us[ss]
    }

    function as(ss) {
      const Qs = Math.ceil(Math.log2(Math.max(1, ss)));
      return 2 ** Math.ceil(Qs / 2)
    }

    function Bs(ss, Qs, fs) {
      const Ts = null !== fs && fs > 0 ? fs : Ds.e.limits.MAX_TEXTURE_SIZE;
      return Os(Math.max(1, Math.floor(Ts / as(Qs))), ss)
    }

    function Os(ss, Qs) {
      let fs = 1;
      for (; 2 * fs <= Math.min(ss, Qs);) fs *= 2;
      return fs
    }

    function As(ss, Qs) {
      return "string" !== typeof ss || "" === ss ? null : "player" === Qs || (0, ls.b)(ss) ? ss : null
    }
    async function Ms(ss, Qs, Ts) {
      const ws = await fs.e(239).then((() => fs(35896))),
        {
          sheetLayout: Ds,
          sheetWidth: ls
        } = ss;
      if (ls > Qs) throw new Error(`the pack's atlas is ${ls} px wide, not within ${Qs} px`);
      if (!(Ds.length === ws.imagesPerAtlas.length && Ds.every(((ss, Qs) => ss === ws.imagesPerAtlas[Qs])))) {
        const ss = `the pack's atlas is sheets of ${Ds.join(", ")} layers, the built atlas's ${ws.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Ds.length < ws.imagesPerAtlas.length) throw new Error(ss);
        console.warn(ss)
      }
      return {
        atlasSheets: [],
        heldUntil: ss.heldUntil,
        texture: Qs => {
          var fs, Ds, ls;
          return null !== (fs = null !== (Ds = null !== (ls = As(ss.terrain.texture(Qs), Ts)) && void 0 !== ls ? ls : ws.animatedBlockTextures[Qs]) && void 0 !== Ds ? Ds : ws.rotatedBlockTextures[Qs]) && void 0 !== fs ? fs : function(ss, Qs, fs) {
            var Ts, ws;
            const Ds = null !== (Ts = Ks.d[ss]) && void 0 !== Ts ? Ts : null;
            return null === Ds ? null : null !== (ws = As(Qs.texture(ss), fs)) && void 0 !== ws ? ws : Ds
          }(Qs, ss, Ts)
        },
        decoded: Qs => {
          const fs = (0, Fs.e)(Qs);
          return null === fs ? null : (async Qs => {
            const fs = ss.sheetPixels.at(Qs);
            if (fs) {
              ss.sheetPixels[Qs] = null;
              const Ts = ls > 0 ? fs.byteLength / (4 * ls) : 0;
              return {
                width: ls,
                height: Ts,
                pixels: new Uint8Array(fs.buffer, fs.byteOffset, fs.byteLength)
              }
            }
            const ws = ss.terrain.atlasSheets.at(Qs);
            if (void 0 === ws) throw new Error(`the pack has no atlas sheet ${Qs}`);
            const Ds = As(ws, Ts);
            if (null === Ds) throw new Error(`the pack's atlas sheet ${Qs} isn't a pack file`);
            return (0, Fs.j)(Ds)
          })(fs)
        }
      }
    }
    const ys = new WeakMap;

    function es(ss, Qs) {
      if (null === ss) return null;
      let fs = ys.get(ss);
      void 0 === fs && (fs = {}, ys.set(ss, fs));
      const Ts = fs[Qs];
      if (void 0 !== Ts) return Ts;
      const {
        armourAtlasUrl: ws,
        texture: Ds,
        model: Ks
      } = ss, ls = {
        armourAtlasUrl: () => As(ws, Qs),
        textureUrl: ss => As(Ds(ss), Qs),
        modelUrl: ss => As(Ks(ss), Qs)
      };
      return fs[Qs] = ls, ls
    }
    class ns {
      constructor(ss) {
        this.host = ss, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ss, Qs, Ts) => {
          const {
            backend: ws
          } = this.host, Ds = Hs(ws);
          if ("webgl1" !== ws) return Ds;
          const [Ks, ls] = await Promise.all([fs.e(239).then((() => fs(35896))), null !== (ss = null === (Qs = (Ts = this.host).maxTextureSize) || void 0 === Qs ? void 0 : Qs.call(Ts)) && void 0 !== ss ? ss : null]);
          return Bs(Ds, Ks.imagesPerAtlas.length * Math.max(0, ...Ks.imagesPerAtlas), ls)
        })().catch((ss => {
          throw this.maxWidth = null, ss
        })), this.maxWidth
      }
      files() {
        return es(this.assets, this.owner)
      }
      start() {
        let ss = null;
        const Qs = this.host.feed.subscribe((Qs => {
          const fs = ++this.latest,
            Ts = null !== Qs.gameSource ? "game" : null !== ss && null !== ss.gameSource ? "join" : "page";
          ss = Qs, this.host.settling(), this.assetsFor(Qs).then((ss => this.apply(fs, ss, Qs, Ts).catch((ss => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ss)
          }))), (ss => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ss), this.settled(fs, Qs, null, {
              error: ss,
              source: Ts
            })
          }))
        }));
        return () => {
          Qs(), this.latest++, this.ended = !0
        }
      }
      async apply(ss, Qs, fs, Ts) {
        const {
          host: ws
        } = this;
        if (ss !== this.latest || ws.stopped()) return;
        const Ds = (0, ls.f)(fs);
        if (this.texturesIn(Qs, Ds) && 0 === this.swapping) return void this.settled(ss, fs, es(Qs, Ds));
        let Ks;
        this.swapping++;
        let vs = null;
        try {
          Ks = await ws.terrain.swap((ss => {
            var Qs;
            ws.warn(`texture pack texture ${null!==(Qs=ss.name)&&void 0!==Qs?Qs:"(all)"} failed`, ss.error), null !== ss.name && null === (0, Fs.e)(ss.name) || (vs = ss.error)
          }), (async () => ws.sourcesOf ? ws.sourcesOf(Qs) : null === Qs ? (0, Fs.h)() : Ms(Qs, await this.maxLayerWidth(), Ds)), {
            wholeAtlas: null !== Qs,
            wanted: () => ss === this.latest
          })
        } catch (Us) {
          return ws.warn("the texture pack's swap failed: the textures in stay", Us), void this.settled(ss, fs, null, {
            error: Us,
            source: Ts
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Ks || this.ended) this.settled(ss, fs, null, {
          error: vs,
          source: Ts
        });
        else {
          ws.landed(), this.assets = Qs, this.owner = Ds;
          try {
            ws.packSwapped()
          } finally {
            this.settled(ss, fs, this.files())
          }
        }
      }
      async assetsFor(ss) {
        var Qs;
        return (null !== (Qs = this.host.assetsOf) && void 0 !== Qs ? Qs : vs.j)(ss, await this.maxLayerWidth())
      }
      texturesIn(ss, Qs) {
        return ss === this.assets && (null === ss || Qs === this.owner)
      }
      settled(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ss !== this.latest || this.ended || this.host.stopped() || this.host.settled(Qs, fs, Ts)
      }
    }
  },
  55450: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      followPagePackFiles: () => Ds
    });
    var Ts = fs(55428),
      ws = fs(55441);

    function Ds(ss, Qs, fs, Ds, Ks) {
      let ls, Fs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => (0, ws.j)(ss, (0, Ts.deviceMaxLayerWidth)(fs)),
        vs = 0,
        Us = null;
      const Hs = () => {
          if (null === Us || null !== Us.gameSource && !Qs.showsPage()) return;
          const fs = null === Us.gameSource ? Us : ss.playerState();
          if (fs.pack === ls) return;
          ls = fs.pack;
          const ws = ++vs;
          Fs(fs).then((ss => {
            ws === vs && Ds((0, Ts.packFilesOf)(ss, "player"))
          }), (ss => {
            ws === vs && (ls = void 0), Ks("the texture pack's files couldn't be had for the previews: the files in stay", ss)
          }))
        },
        as = ss.subscribe((ss => {
          Us = ss, Hs()
        })),
        Bs = ss.onPlayerPackChange(Hs),
        Os = Qs.onPageShown(Hs);
      return () => {
        as(), Bs(), Os(), vs++
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);