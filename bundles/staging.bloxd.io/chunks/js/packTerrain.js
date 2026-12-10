export const id = 59;
export const ids = [59];
export const modules = {
  58476: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      MAX_LAYER_WIDTH: () => Zs,
      PackTextures: () => Cs,
      deviceMaxLayerWidth: () => Us,
      layerWidthFor: () => qs,
      packFileUrl: () => ks,
      packFilesOf: () => ls,
      packTerrainSources: () => Qs,
      webgl1GridColumns: () => Ps,
      webgl1LayerWidth: () => xs
    });
    var us = Gs(6150),
      ns = Gs(2743),
      cs = Gs(39798),
      Es = Gs(40037),
      Ks = Gs(58480),
      bs = Gs(40031),
      os = Gs(58482);
    const Zs = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Us(ss) {
      return (0, ns.b)() || (0, us.i)() ? Math.min(Zs[ss], 64) : Zs[ss]
    }

    function Ps(ss) {
      const ws = Math.ceil(Math.log2(Math.max(1, ss)));
      return 2 ** Math.ceil(ws / 2)
    }

    function xs(ss, ws, Gs) {
      const us = null !== Gs && Gs > 0 ? Gs : cs.e.limits.MAX_TEXTURE_SIZE;
      return qs(Math.max(1, Math.floor(us / Ps(ws))), ss)
    }

    function qs(ss, ws) {
      let Gs = 1;
      for (; 2 * Gs <= Math.min(ss, ws);) Gs *= 2;
      return Gs
    }

    function ks(ss, ws) {
      return "string" !== typeof ss || "" === ss ? null : "player" === ws || (0, Ks.d)(ss) ? ss : null
    }
    async function Qs(ss, ws, us) {
      const ns = await Gs.e(268).then((() => Gs(37562))),
        {
          sheetLayout: cs,
          sheetWidth: Ks
        } = ss;
      if (Ks > ws) throw new Error(`the pack's atlas is ${Ks} px wide, not within ${ws} px`);
      if (!(cs.length === ns.imagesPerAtlas.length && cs.every(((ss, ws) => ss === ns.imagesPerAtlas[ws])))) {
        const ss = `the pack's atlas is sheets of ${cs.join(", ")} layers, the built atlas's ${ns.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (cs.length < ns.imagesPerAtlas.length) throw new Error(ss);
        console.warn(ss)
      }
      return {
        atlasSheets: [],
        heldUntil: ss.heldUntil,
        texture: ws => {
          var Gs, cs, Ks;
          return null !== (Gs = null !== (cs = null !== (Ks = ks(ss.terrain.texture(ws), us)) && void 0 !== Ks ? Ks : ns.animatedBlockTextures[ws]) && void 0 !== cs ? cs : ns.rotatedBlockTextures[ws]) && void 0 !== Gs ? Gs : function(ss, ws, Gs) {
            var us, ns;
            const cs = null !== (us = Es.b[ss]) && void 0 !== us ? us : null;
            return null === cs ? null : null !== (ns = ks(ws.texture(ss), Gs)) && void 0 !== ns ? ns : cs
          }(ws, ss, us)
        },
        decoded: ws => {
          const Gs = (0, bs.i)(ws);
          return null === Gs ? null : (async ws => {
            const Gs = ss.sheetPixels.at(ws);
            if (Gs) {
              ss.sheetPixels[ws] = null;
              const us = Ks > 0 ? Gs.byteLength / (4 * Ks) : 0;
              return {
                width: Ks,
                height: us,
                pixels: new Uint8Array(Gs.buffer, Gs.byteOffset, Gs.byteLength)
              }
            }
            const ns = ss.terrain.atlasSheets.at(ws);
            if (void 0 === ns) throw new Error(`the pack has no atlas sheet ${ws}`);
            const cs = ks(ns, us);
            if (null === cs) throw new Error(`the pack's atlas sheet ${ws} isn't a pack file`);
            return (0, bs.m)(cs)
          })(Gs)
        }
      }
    }
    const Ms = new WeakMap;

    function ls(ss, ws) {
      if (null === ss) return null;
      let Gs = Ms.get(ss);
      void 0 === Gs && (Gs = {}, Ms.set(ss, Gs));
      const us = Gs[ws];
      if (void 0 !== us) return us;
      const {
        armourAtlasUrl: ns,
        texture: cs,
        model: Es
      } = ss, Ks = {
        armourAtlasUrl: () => ks(ns, ws),
        textureUrl: ss => ks(cs(ss), ws),
        modelUrl: ss => ks(Es(ss), ws)
      };
      return Gs[ws] = Ks, Ks
    }
    class Cs {
      constructor(ss) {
        this.host = ss, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ss, ws, us) => {
          const {
            backend: ns
          } = this.host, cs = Us(ns);
          if ("webgl1" !== ns) return cs;
          const [Es, Ks] = await Promise.all([Gs.e(268).then((() => Gs(37562))), null !== (ss = null === (ws = (us = this.host).maxTextureSize) || void 0 === ws ? void 0 : ws.call(us)) && void 0 !== ss ? ss : null]);
          return xs(cs, Es.imagesPerAtlas.length * Math.max(0, ...Es.imagesPerAtlas), Ks)
        })().catch((ss => {
          throw this.maxWidth = null, ss
        })), this.maxWidth
      }
      files() {
        return ls(this.assets, this.owner)
      }
      start() {
        let ss = null;
        const ws = this.host.feed.subscribe((ws => {
          const Gs = ++this.latest,
            us = null !== ws.gameSource ? "game" : null !== ss && null !== ss.gameSource ? "join" : "page";
          ss = ws, this.host.settling(), this.assetsFor(ws).then((ss => this.apply(Gs, ss, ws, us).catch((ss => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ss)
          }))), (ss => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ss), this.settled(Gs, ws, null, {
              error: ss,
              source: us
            })
          }))
        }));
        return () => {
          ws(), this.latest++, this.ended = !0
        }
      }
      async apply(ss, ws, Gs, us) {
        const {
          host: ns
        } = this;
        if (ss !== this.latest || ns.stopped()) return;
        const cs = (0, Ks.o)(Gs);
        if (this.texturesIn(ws, cs) && 0 === this.swapping) return void this.settled(ss, Gs, ls(ws, cs));
        let Es;
        this.swapping++;
        let os = null;
        try {
          Es = await ns.terrain.swap((ss => {
            var ws;
            ns.warn(`texture pack texture ${null!==(ws=ss.name)&&void 0!==ws?ws:"(all)"} failed`, ss.error), null !== ss.name && null === (0, bs.i)(ss.name) || (os = ss.error)
          }), (async () => ns.sourcesOf ? ns.sourcesOf(ws) : null === ws ? (0, bs.k)() : Qs(ws, await this.maxLayerWidth(), cs)), {
            wholeAtlas: null !== ws,
            wanted: () => ss === this.latest
          })
        } catch (Zs) {
          return ns.warn("the texture pack's swap failed: the textures in stay", Zs), void this.settled(ss, Gs, null, {
            error: Zs,
            source: us
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Es || this.ended) this.settled(ss, Gs, null, {
          error: os,
          source: us
        });
        else {
          ns.landed(), this.assets = ws, this.owner = cs;
          try {
            ns.packSwapped()
          } finally {
            this.settled(ss, Gs, this.files())
          }
        }
      }
      async assetsFor(ss) {
        var ws;
        return (null !== (ws = this.host.assetsOf) && void 0 !== ws ? ws : os.g)(ss, await this.maxLayerWidth())
      }
      texturesIn(ss, ws) {
        return ss === this.assets && (null === ss || ws === this.owner)
      }
      settled(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ss !== this.latest || this.ended || this.host.stopped() || this.host.settled(ws, Gs, us)
      }
    }
  },
  58485: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      followPagePackFiles: () => cs
    });
    var us = Gs(58476),
      ns = Gs(58482);

    function cs(ss, ws, Gs, cs, Es) {
      let Ks, bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => (0, ns.g)(ss, (0, us.deviceMaxLayerWidth)(Gs)),
        os = 0,
        Zs = null;
      const Us = () => {
          if (null === Zs || null !== Zs.gameSource && !ws.showsPage()) return;
          const Gs = null === Zs.gameSource ? Zs : ss.playerState();
          if (Gs.pack === Ks) return;
          Ks = Gs.pack;
          const ns = ++os;
          bs(Gs).then((ss => {
            ns === os && cs((0, us.packFilesOf)(ss, "player"))
          }), (ss => {
            ns === os && (Ks = void 0), Es("the texture pack's files couldn't be had for the previews: the files in stay", ss)
          }))
        },
        Ps = ss.subscribe((ss => {
          Zs = ss, Us()
        })),
        xs = ss.onPlayerPackChange(Us),
        qs = ws.onPageShown(Us);
      return () => {
        Ps(), xs(), qs(), os++
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);