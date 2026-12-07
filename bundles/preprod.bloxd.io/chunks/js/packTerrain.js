export const id = 59;
export const ids = [59];
export const modules = {
  58216: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      MAX_LAYER_WIDTH: () => Ab,
      PackTextures: () => lb,
      deviceMaxLayerWidth: () => Fb,
      layerWidthFor: () => Gb,
      packFileUrl: () => Tb,
      packFilesOf: () => ab,
      packTerrainSources: () => kb,
      webgl1GridColumns: () => wb,
      webgl1LayerWidth: () => Xb
    });
    var Yb = Qb(5923),
      Vb = Qb(4413),
      Hb = Qb(39345),
      Sb = Qb(39564),
      rb = Qb(58219),
      fb = Qb(39557),
      mb = Qb(58227);
    const Ab = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Fb(bb) {
      return (0, Vb.d)() || (0, Yb.i)() ? Math.min(Ab[bb], 64) : Ab[bb]
    }

    function wb(bb) {
      const Lb = Math.ceil(Math.log2(Math.max(1, bb)));
      return 2 ** Math.ceil(Lb / 2)
    }

    function Xb(bb, Lb, Qb) {
      const Yb = null !== Qb && Qb > 0 ? Qb : Hb.e.limits.MAX_TEXTURE_SIZE;
      return Gb(Math.max(1, Math.floor(Yb / wb(Lb))), bb)
    }

    function Gb(bb, Lb) {
      let Qb = 1;
      for (; 2 * Qb <= Math.min(bb, Lb);) Qb *= 2;
      return Qb
    }

    function Tb(bb, Lb) {
      return "string" !== typeof bb || "" === bb ? null : "player" === Lb || (0, rb.d)(bb) ? bb : null
    }
    async function kb(bb, Lb, Yb) {
      const Vb = await Qb.e(262).then((() => Qb(37066))),
        {
          sheetLayout: Hb,
          sheetWidth: rb
        } = bb;
      if (rb > Lb) throw new Error(`the pack's atlas is ${rb} px wide, not within ${Lb} px`);
      if (!(Hb.length === Vb.imagesPerAtlas.length && Hb.every(((bb, Lb) => bb === Vb.imagesPerAtlas[Lb])))) {
        const bb = `the pack's atlas is sheets of ${Hb.join(", ")} layers, the built atlas's ${Vb.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Hb.length < Vb.imagesPerAtlas.length) throw new Error(bb);
        console.warn(bb)
      }
      return {
        atlasSheets: [],
        heldUntil: bb.heldUntil,
        texture: Lb => {
          var Qb, Hb, rb;
          return null !== (Qb = null !== (Hb = null !== (rb = Tb(bb.terrain.texture(Lb), Yb)) && void 0 !== rb ? rb : Vb.animatedBlockTextures[Lb]) && void 0 !== Hb ? Hb : Vb.rotatedBlockTextures[Lb]) && void 0 !== Qb ? Qb : function(bb, Lb, Qb) {
            var Yb, Vb;
            const Hb = null !== (Yb = Sb.c[bb]) && void 0 !== Yb ? Yb : null;
            return null === Hb ? null : null !== (Vb = Tb(Lb.texture(bb), Qb)) && void 0 !== Vb ? Vb : Hb
          }(Lb, bb, Yb)
        },
        decoded: Lb => {
          const Qb = (0, fb.i)(Lb);
          return null === Qb ? null : (async Lb => {
            const Qb = bb.sheetPixels.at(Lb);
            if (Qb) {
              bb.sheetPixels[Lb] = null;
              const Yb = rb > 0 ? Qb.byteLength / (4 * rb) : 0;
              return {
                width: rb,
                height: Yb,
                pixels: new Uint8Array(Qb.buffer, Qb.byteOffset, Qb.byteLength)
              }
            }
            const Vb = bb.terrain.atlasSheets.at(Lb);
            if (void 0 === Vb) throw new Error(`the pack has no atlas sheet ${Lb}`);
            const Hb = Tb(Vb, Yb);
            if (null === Hb) throw new Error(`the pack's atlas sheet ${Lb} isn't a pack file`);
            return (0, fb.m)(Hb)
          })(Qb)
        }
      }
    }
    const ib = new WeakMap;

    function ab(bb, Lb) {
      if (null === bb) return null;
      let Qb = ib.get(bb);
      void 0 === Qb && (Qb = {}, ib.set(bb, Qb));
      const Yb = Qb[Lb];
      if (void 0 !== Yb) return Yb;
      const {
        armourAtlasUrl: Vb,
        texture: Hb,
        model: Sb
      } = bb, rb = {
        armourAtlasUrl: () => Tb(Vb, Lb),
        textureUrl: bb => Tb(Hb(bb), Lb),
        modelUrl: bb => Tb(Sb(bb), Lb)
      };
      return Qb[Lb] = rb, rb
    }
    class lb {
      constructor(bb) {
        this.host = bb, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (bb, Lb, Yb) => {
          const {
            backend: Vb
          } = this.host, Hb = Fb(Vb);
          if ("webgl1" !== Vb) return Hb;
          const [Sb, rb] = await Promise.all([Qb.e(262).then((() => Qb(37066))), null !== (bb = null === (Lb = (Yb = this.host).maxTextureSize) || void 0 === Lb ? void 0 : Lb.call(Yb)) && void 0 !== bb ? bb : null]);
          return Xb(Hb, Sb.imagesPerAtlas.length * Math.max(0, ...Sb.imagesPerAtlas), rb)
        })().catch((bb => {
          throw this.maxWidth = null, bb
        })), this.maxWidth
      }
      files() {
        return ab(this.assets, this.owner)
      }
      start() {
        let bb = null;
        const Lb = this.host.feed.subscribe((Lb => {
          const Qb = ++this.latest,
            Yb = null !== Lb.gameSource ? "game" : null !== bb && null !== bb.gameSource ? "join" : "page";
          bb = Lb, this.host.settling(), this.assetsFor(Lb).then((bb => this.apply(Qb, bb, Lb, Yb).catch((bb => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", bb)
          }))), (bb => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", bb), this.settled(Qb, Lb, null, {
              error: bb,
              source: Yb
            })
          }))
        }));
        return () => {
          Lb(), this.latest++, this.ended = !0
        }
      }
      async apply(bb, Lb, Qb, Yb) {
        const {
          host: Vb
        } = this;
        if (bb !== this.latest || Vb.stopped()) return;
        const Hb = (0, rb.l)(Qb);
        if (this.texturesIn(Lb, Hb) && 0 === this.swapping) return void this.settled(bb, Qb, ab(Lb, Hb));
        let Sb;
        this.swapping++;
        let mb = null;
        try {
          Sb = await Vb.terrain.swap((bb => {
            var Lb;
            Vb.warn(`texture pack texture ${null!==(Lb=bb.name)&&void 0!==Lb?Lb:"(all)"} failed`, bb.error), null !== bb.name && null === (0, fb.i)(bb.name) || (mb = bb.error)
          }), (async () => Vb.sourcesOf ? Vb.sourcesOf(Lb) : null === Lb ? (0, fb.l)() : kb(Lb, await this.maxLayerWidth(), Hb)), {
            wholeAtlas: null !== Lb,
            wanted: () => bb === this.latest
          })
        } catch (Ab) {
          return Vb.warn("the texture pack's swap failed: the textures in stay", Ab), void this.settled(bb, Qb, null, {
            error: Ab,
            source: Yb
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Sb || this.ended) this.settled(bb, Qb, null, {
          error: mb,
          source: Yb
        });
        else {
          Vb.landed(), this.assets = Lb, this.owner = Hb;
          try {
            Vb.packSwapped()
          } finally {
            this.settled(bb, Qb, this.files())
          }
        }
      }
      async assetsFor(bb) {
        var Lb;
        return (null !== (Lb = this.host.assetsOf) && void 0 !== Lb ? Lb : mb.e)(bb, await this.maxLayerWidth())
      }
      texturesIn(bb, Lb) {
        return bb === this.assets && (null === bb || Lb === this.owner)
      }
      settled(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        bb !== this.latest || this.ended || this.host.stopped() || this.host.settled(Lb, Qb, Yb)
      }
    }
  },
  58235: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      followPagePackFiles: () => Hb
    });
    var Yb = Qb(58216),
      Vb = Qb(58227);

    function Hb(bb, Lb, Qb, Hb, Sb) {
      let rb, fb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bb => (0, Vb.e)(bb, (0, Yb.deviceMaxLayerWidth)(Qb)),
        mb = 0,
        Ab = null;
      const Fb = () => {
          if (null === Ab || null !== Ab.gameSource && !Lb.showsPage()) return;
          const Qb = null === Ab.gameSource ? Ab : bb.playerState();
          if (Qb.pack === rb) return;
          rb = Qb.pack;
          const Vb = ++mb;
          fb(Qb).then((bb => {
            Vb === mb && Hb((0, Yb.packFilesOf)(bb, "player"))
          }), (bb => {
            Vb === mb && (rb = void 0), Sb("the texture pack's files couldn't be had for the previews: the files in stay", bb)
          }))
        },
        wb = bb.subscribe((bb => {
          Ab = bb, Fb()
        })),
        Xb = bb.onPlayerPackChange(Fb),
        Gb = Lb.onPageShown(Fb);
      return () => {
        wb(), Xb(), Gb(), mb++
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);