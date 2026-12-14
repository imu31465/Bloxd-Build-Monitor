export const id = 60;
export const ids = [60];
export const modules = {
  55592: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      MAX_LAYER_WIDTH: () => Ip,
      PackTextures: () => dp,
      deviceMaxLayerWidth: () => lp,
      layerWidthFor: () => qp,
      packFileUrl: () => Cp,
      packFilesOf: () => rp,
      packTerrainSources: () => ip,
      webgl1GridColumns: () => bp,
      webgl1LayerWidth: () => jp
    });
    var Zp = gp(6546),
      Tp = gp(3075),
      zp = gp(40792),
      Op = gp(41001),
      Dp = gp(55597),
      ap = gp(40992),
      Bp = gp(55603);
    const Ip = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function lp(pp) {
      return (0, Tp.b)() || (0, Zp.p)() ? Math.min(Ip[pp], 64) : Ip[pp]
    }

    function bp(pp) {
      const op = Math.ceil(Math.log2(Math.max(1, pp)));
      return 2 ** Math.ceil(op / 2)
    }

    function jp(pp, op, gp) {
      const Zp = null !== gp && gp > 0 ? gp : zp.c.limits.MAX_TEXTURE_SIZE;
      return qp(Math.max(1, Math.floor(Zp / bp(op))), pp)
    }

    function qp(pp, op) {
      let gp = 1;
      for (; 2 * gp <= Math.min(pp, op);) gp *= 2;
      return gp
    }

    function Cp(pp, op) {
      return "string" !== typeof pp || "" === pp ? null : "player" === op || (0, Dp.d)(pp) ? pp : null
    }
    async function ip(pp, op, Zp) {
      const Tp = await gp.e(10).then((() => gp(38640))),
        {
          sheetLayout: zp,
          sheetWidth: Dp
        } = pp;
      if (Dp > op) throw new Error(`the pack's atlas is ${Dp} px wide, not within ${op} px`);
      if (!(zp.length === Tp.imagesPerAtlas.length && zp.every(((pp, op) => pp === Tp.imagesPerAtlas[op])))) {
        const pp = `the pack's atlas is sheets of ${zp.join(", ")} layers, the built atlas's ${Tp.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (zp.length < Tp.imagesPerAtlas.length) throw new Error(pp);
        console.warn(pp)
      }
      return {
        atlasSheets: [],
        heldUntil: pp.heldUntil,
        texture: op => {
          var gp, zp, Dp;
          return null !== (gp = null !== (zp = null !== (Dp = Cp(pp.terrain.texture(op), Zp)) && void 0 !== Dp ? Dp : Tp.animatedBlockTextures[op]) && void 0 !== zp ? zp : Tp.rotatedBlockTextures[op]) && void 0 !== gp ? gp : function(pp, op, gp) {
            var Zp, Tp;
            const zp = null !== (Zp = Op.b[pp]) && void 0 !== Zp ? Zp : null;
            return null === zp ? null : null !== (Tp = Cp(op.texture(pp), gp)) && void 0 !== Tp ? Tp : zp
          }(op, pp, Zp)
        },
        decoded: op => {
          const gp = (0, ap.k)(op);
          return null === gp ? null : (async op => {
            const gp = pp.sheetPixels.at(op);
            if (gp) {
              pp.sheetPixels[op] = null;
              const Zp = Dp > 0 ? gp.byteLength / (4 * Dp) : 0;
              return {
                width: Dp,
                height: Zp,
                pixels: new Uint8Array(gp.buffer, gp.byteOffset, gp.byteLength)
              }
            }
            const Tp = pp.terrain.atlasSheets.at(op);
            if (void 0 === Tp) throw new Error(`the pack has no atlas sheet ${op}`);
            const zp = Cp(Tp, Zp);
            if (null === zp) throw new Error(`the pack's atlas sheet ${op} isn't a pack file`);
            return (0, ap.o)(zp)
          })(gp)
        }
      }
    }
    const Up = new WeakMap;

    function rp(pp, op) {
      if (null === pp) return null;
      let gp = Up.get(pp);
      void 0 === gp && (gp = {}, Up.set(pp, gp));
      const Zp = gp[op];
      if (void 0 !== Zp) return Zp;
      const {
        armourAtlasUrl: Tp,
        texture: zp,
        model: Op
      } = pp, Dp = {
        armourAtlasUrl: () => Cp(Tp, op),
        textureUrl: pp => Cp(zp(pp), op),
        modelUrl: pp => Cp(Op(pp), op)
      };
      return gp[op] = Dp, Dp
    }
    class dp {
      constructor(pp) {
        this.host = pp, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (pp, op, Zp) => {
          const {
            backend: Tp
          } = this.host, zp = lp(Tp);
          if ("webgl1" !== Tp) return zp;
          const [Op, Dp] = await Promise.all([gp.e(10).then((() => gp(38640))), null !== (pp = null === (op = (Zp = this.host).maxTextureSize) || void 0 === op ? void 0 : op.call(Zp)) && void 0 !== pp ? pp : null]);
          return jp(zp, Op.imagesPerAtlas.length * Math.max(0, ...Op.imagesPerAtlas), Dp)
        })().catch((pp => {
          throw this.maxWidth = null, pp
        })), this.maxWidth
      }
      files() {
        return rp(this.assets, this.owner)
      }
      start() {
        let pp = null;
        const op = this.host.feed.subscribe((op => {
          const gp = ++this.latest,
            Zp = null !== op.gameSource ? "game" : null !== pp && null !== pp.gameSource ? "join" : "page";
          pp = op, this.host.settling(), this.assetsFor(op).then((pp => this.apply(gp, pp, op, Zp).catch((pp => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", pp)
          }))), (pp => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", pp), this.settled(gp, op, null, {
              error: pp,
              source: Zp
            })
          }))
        }));
        return () => {
          op(), this.latest++, this.ended = !0
        }
      }
      async apply(pp, op, gp, Zp) {
        const {
          host: Tp
        } = this;
        if (pp !== this.latest || Tp.stopped()) return;
        const zp = (0, Dp.k)(gp);
        if (this.texturesIn(op, zp) && 0 === this.swapping) return void this.settled(pp, gp, rp(op, zp));
        let Op;
        this.swapping++;
        let Bp = null;
        try {
          Op = await Tp.terrain.swap((pp => {
            var op;
            Tp.warn(`texture pack texture ${null!==(op=pp.name)&&void 0!==op?op:"(all)"} failed`, pp.error), null !== pp.name && null === (0, ap.k)(pp.name) || (Bp = pp.error)
          }), (async () => Tp.sourcesOf ? Tp.sourcesOf(op) : null === op ? (0, ap.l)() : ip(op, await this.maxLayerWidth(), zp)), {
            wholeAtlas: null !== op,
            wanted: () => pp === this.latest
          })
        } catch (Ip) {
          return Tp.warn("the texture pack's swap failed: the textures in stay", Ip), void this.settled(pp, gp, null, {
            error: Ip,
            source: Zp
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Op || this.ended) this.settled(pp, gp, null, {
          error: Bp,
          source: Zp
        });
        else {
          Tp.landed(), this.assets = op, this.owner = zp;
          try {
            Tp.packSwapped()
          } finally {
            this.settled(pp, gp, this.files())
          }
        }
      }
      async assetsFor(pp) {
        var op;
        return (null !== (op = this.host.assetsOf) && void 0 !== op ? op : Bp.h)(pp, await this.maxLayerWidth())
      }
      texturesIn(pp, op) {
        return pp === this.assets && (null === pp || op === this.owner)
      }
      settled(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        pp !== this.latest || this.ended || this.host.stopped() || this.host.settled(op, gp, Zp)
      }
    }
  },
  55605: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      followPagePackFiles: () => zp
    });
    var Zp = gp(55592),
      Tp = gp(55603);

    function zp(pp, op, gp, zp, Op) {
      let Dp, ap = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pp => (0, Tp.h)(pp, (0, Zp.deviceMaxLayerWidth)(gp)),
        Bp = 0,
        Ip = null;
      const lp = () => {
          if (null === Ip || null !== Ip.gameSource && !op.showsPage()) return;
          const gp = null === Ip.gameSource ? Ip : pp.playerState();
          if (gp.pack === Dp) return;
          Dp = gp.pack;
          const Tp = ++Bp;
          ap(gp).then((pp => {
            Tp === Bp && zp((0, Zp.packFilesOf)(pp, "player"))
          }), (pp => {
            Tp === Bp && (Dp = void 0), Op("the texture pack's files couldn't be had for the previews: the files in stay", pp)
          }))
        },
        bp = pp.subscribe((pp => {
          Ip = pp, lp()
        })),
        jp = pp.onPlayerPackChange(lp),
        qp = op.onPageShown(lp);
      return () => {
        bp(), jp(), qp(), Bp++
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);