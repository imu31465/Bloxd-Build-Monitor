export const id = 60;
export const ids = [60];
export const modules = {
  54422: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      MAX_LAYER_WIDTH: () => Tx,
      PackTextures: () => Gx,
      deviceMaxLayerWidth: () => px,
      layerWidthFor: () => Zx,
      packFileUrl: () => jx,
      packFilesOf: () => dx,
      packTerrainSources: () => Yx,
      webgl1GridColumns: () => hx,
      webgl1LayerWidth: () => Px
    });
    var Kx = Hx(6310),
      rx = Hx(2879),
      vx = Hx(39953),
      Bx = Hx(40152),
      ox = Hx(54429),
      fx = Hx(40150),
      cx = Hx(54434);
    const Tx = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function px(xx) {
      return (0, rx.c)() || (0, Kx.l)() ? Math.min(Tx[xx], 64) : Tx[xx]
    }

    function hx(xx) {
      const Ex = Math.ceil(Math.log2(Math.max(1, xx)));
      return 2 ** Math.ceil(Ex / 2)
    }

    function Px(xx, Ex, Hx) {
      const Kx = null !== Hx && Hx > 0 ? Hx : vx.b.limits.MAX_TEXTURE_SIZE;
      return Zx(Math.max(1, Math.floor(Kx / hx(Ex))), xx)
    }

    function Zx(xx, Ex) {
      let Hx = 1;
      for (; 2 * Hx <= Math.min(xx, Ex);) Hx *= 2;
      return Hx
    }

    function jx(xx, Ex) {
      return "string" !== typeof xx || "" === xx ? null : "player" === Ex || (0, ox.e)(xx) ? xx : null
    }
    async function Yx(xx, Ex, Kx) {
      const rx = await Hx.e(10).then((() => Hx(37714))),
        {
          sheetLayout: vx,
          sheetWidth: ox
        } = xx;
      if (ox > Ex) throw new Error(`the pack's atlas is ${ox} px wide, not within ${Ex} px`);
      if (!(vx.length === rx.imagesPerAtlas.length && vx.every(((xx, Ex) => xx === rx.imagesPerAtlas[Ex])))) {
        const xx = `the pack's atlas is sheets of ${vx.join(", ")} layers, the built atlas's ${rx.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (vx.length < rx.imagesPerAtlas.length) throw new Error(xx);
        console.warn(xx)
      }
      return {
        atlasSheets: [],
        heldUntil: xx.heldUntil,
        texture: Ex => {
          var Hx, vx, ox;
          return null !== (Hx = null !== (vx = null !== (ox = jx(xx.terrain.texture(Ex), Kx)) && void 0 !== ox ? ox : rx.animatedBlockTextures[Ex]) && void 0 !== vx ? vx : rx.rotatedBlockTextures[Ex]) && void 0 !== Hx ? Hx : function(xx, Ex, Hx) {
            var Kx, rx;
            const vx = null !== (Kx = Bx.e[xx]) && void 0 !== Kx ? Kx : null;
            return null === vx ? null : null !== (rx = jx(Ex.texture(xx), Hx)) && void 0 !== rx ? rx : vx
          }(Ex, xx, Kx)
        },
        decoded: Ex => {
          const Hx = (0, fx.i)(Ex);
          return null === Hx ? null : (async Ex => {
            const Hx = xx.sheetPixels.at(Ex);
            if (Hx) {
              xx.sheetPixels[Ex] = null;
              const Kx = ox > 0 ? Hx.byteLength / (4 * ox) : 0;
              return {
                width: ox,
                height: Kx,
                pixels: new Uint8Array(Hx.buffer, Hx.byteOffset, Hx.byteLength)
              }
            }
            const rx = xx.terrain.atlasSheets.at(Ex);
            if (void 0 === rx) throw new Error(`the pack has no atlas sheet ${Ex}`);
            const vx = jx(rx, Kx);
            if (null === vx) throw new Error(`the pack's atlas sheet ${Ex} isn't a pack file`);
            return (0, fx.l)(vx)
          })(Hx)
        }
      }
    }
    const Sx = new WeakMap;

    function dx(xx, Ex) {
      if (null === xx) return null;
      let Hx = Sx.get(xx);
      void 0 === Hx && (Hx = {}, Sx.set(xx, Hx));
      const Kx = Hx[Ex];
      if (void 0 !== Kx) return Kx;
      const {
        armourAtlasUrl: rx,
        texture: vx,
        model: Bx
      } = xx, ox = {
        armourAtlasUrl: () => jx(rx, Ex),
        textureUrl: xx => jx(vx(xx), Ex),
        modelUrl: xx => jx(Bx(xx), Ex)
      };
      return Hx[Ex] = ox, ox
    }
    class Gx {
      constructor(xx) {
        this.host = xx, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (xx, Ex, Kx) => {
          const {
            backend: rx
          } = this.host, vx = px(rx);
          if ("webgl1" !== rx) return vx;
          const [Bx, ox] = await Promise.all([Hx.e(10).then((() => Hx(37714))), null !== (xx = null === (Ex = (Kx = this.host).maxTextureSize) || void 0 === Ex ? void 0 : Ex.call(Kx)) && void 0 !== xx ? xx : null]);
          return Px(vx, Bx.imagesPerAtlas.length * Math.max(0, ...Bx.imagesPerAtlas), ox)
        })().catch((xx => {
          throw this.maxWidth = null, xx
        })), this.maxWidth
      }
      files() {
        return dx(this.assets, this.owner)
      }
      start() {
        let xx = null;
        const Ex = this.host.feed.subscribe((Ex => {
          const Hx = ++this.latest,
            Kx = null !== Ex.gameSource ? "game" : null !== xx && null !== xx.gameSource ? "join" : "page";
          xx = Ex, this.host.settling(), this.assetsFor(Ex).then((xx => this.apply(Hx, xx, Ex, Kx).catch((xx => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", xx)
          }))), (xx => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", xx), this.settled(Hx, Ex, null, {
              error: xx,
              source: Kx
            })
          }))
        }));
        return () => {
          Ex(), this.latest++, this.ended = !0
        }
      }
      async apply(xx, Ex, Hx, Kx) {
        const {
          host: rx
        } = this;
        if (xx !== this.latest || rx.stopped()) return;
        const vx = (0, ox.n)(Hx);
        if (this.texturesIn(Ex, vx) && 0 === this.swapping) return void this.settled(xx, Hx, dx(Ex, vx));
        let Bx;
        this.swapping++;
        let cx = null;
        try {
          Bx = await rx.terrain.swap((xx => {
            var Ex;
            rx.warn(`texture pack texture ${null!==(Ex=xx.name)&&void 0!==Ex?Ex:"(all)"} failed`, xx.error), null !== xx.name && null === (0, fx.i)(xx.name) || (cx = xx.error)
          }), (async () => rx.sourcesOf ? rx.sourcesOf(Ex) : null === Ex ? (0, fx.k)() : Yx(Ex, await this.maxLayerWidth(), vx)), {
            wholeAtlas: null !== Ex,
            wanted: () => xx === this.latest
          })
        } catch (Tx) {
          return rx.warn("the texture pack's swap failed: the textures in stay", Tx), void this.settled(xx, Hx, null, {
            error: Tx,
            source: Kx
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Bx || this.ended) this.settled(xx, Hx, null, {
          error: cx,
          source: Kx
        });
        else {
          rx.landed(), this.assets = Ex, this.owner = vx;
          try {
            rx.packSwapped()
          } finally {
            this.settled(xx, Hx, this.files())
          }
        }
      }
      async assetsFor(xx) {
        var Ex;
        return (null !== (Ex = this.host.assetsOf) && void 0 !== Ex ? Ex : cx.m)(xx, await this.maxLayerWidth())
      }
      texturesIn(xx, Ex) {
        return xx === this.assets && (null === xx || Ex === this.owner)
      }
      settled(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        xx !== this.latest || this.ended || this.host.stopped() || this.host.settled(Ex, Hx, Kx)
      }
    }
  },
  54443: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      followPagePackFiles: () => vx
    });
    var Kx = Hx(54422),
      rx = Hx(54434);

    function vx(xx, Ex, Hx, vx, Bx) {
      let ox, fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx => (0, rx.m)(xx, (0, Kx.deviceMaxLayerWidth)(Hx)),
        cx = 0,
        Tx = null;
      const px = () => {
          if (null === Tx || null !== Tx.gameSource && !Ex.showsPage()) return;
          const Hx = null === Tx.gameSource ? Tx : xx.playerState();
          if (Hx.pack === ox) return;
          ox = Hx.pack;
          const rx = ++cx;
          fx(Hx).then((xx => {
            rx === cx && vx((0, Kx.packFilesOf)(xx, "player"))
          }), (xx => {
            rx === cx && (ox = void 0), Bx("the texture pack's files couldn't be had for the previews: the files in stay", xx)
          }))
        },
        hx = xx.subscribe((xx => {
          Tx = xx, px()
        })),
        Px = xx.onPlayerPackChange(px),
        Zx = Ex.onPageShown(px);
      return () => {
        hx(), Px(), Zx(), cx++
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);