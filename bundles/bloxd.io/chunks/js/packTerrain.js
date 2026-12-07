export const id = 59;
export const ids = [59];
export const modules = {
  58027: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      MAX_LAYER_WIDTH: () => kx,
      PackTextures: () => dx,
      deviceMaxLayerWidth: () => sx,
      layerWidthFor: () => Nx,
      packFileUrl: () => lx,
      packFilesOf: () => vx,
      packTerrainSources: () => Ix,
      webgl1GridColumns: () => ax,
      webgl1LayerWidth: () => wx
    });
    var Zx = gx(5926),
      Px = gx(4465),
      Ux = gx(39445),
      bx = gx(39628),
      Fx = gx(58033),
      fx = gx(39619),
      zx = gx(58042);
    const kx = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function sx(xx) {
      return (0, Px.d)() || (0, Zx.h)() ? Math.min(kx[xx], 64) : kx[xx]
    }

    function ax(xx) {
      const px = Math.ceil(Math.log2(Math.max(1, xx)));
      return 2 ** Math.ceil(px / 2)
    }

    function wx(xx, px, gx) {
      const Zx = null !== gx && gx > 0 ? gx : Ux.c.limits.MAX_TEXTURE_SIZE;
      return Nx(Math.max(1, Math.floor(Zx / ax(px))), xx)
    }

    function Nx(xx, px) {
      let gx = 1;
      for (; 2 * gx <= Math.min(xx, px);) gx *= 2;
      return gx
    }

    function lx(xx, px) {
      return "string" !== typeof xx || "" === xx ? null : "player" === px || (0, Fx.b)(xx) ? xx : null
    }
    async function Ix(xx, px, Zx) {
      const Px = await gx.e(262).then((() => gx(37166))),
        {
          sheetLayout: Ux,
          sheetWidth: Fx
        } = xx;
      if (Fx > px) throw new Error(`the pack's atlas is ${Fx} px wide, not within ${px} px`);
      if (!(Ux.length === Px.imagesPerAtlas.length && Ux.every(((xx, px) => xx === Px.imagesPerAtlas[px])))) {
        const xx = `the pack's atlas is sheets of ${Ux.join(", ")} layers, the built atlas's ${Px.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Ux.length < Px.imagesPerAtlas.length) throw new Error(xx);
        console.warn(xx)
      }
      return {
        atlasSheets: [],
        heldUntil: xx.heldUntil,
        texture: px => {
          var gx, Ux, Fx;
          return null !== (gx = null !== (Ux = null !== (Fx = lx(xx.terrain.texture(px), Zx)) && void 0 !== Fx ? Fx : Px.animatedBlockTextures[px]) && void 0 !== Ux ? Ux : Px.rotatedBlockTextures[px]) && void 0 !== gx ? gx : function(xx, px, gx) {
            var Zx, Px;
            const Ux = null !== (Zx = bx.b[xx]) && void 0 !== Zx ? Zx : null;
            return null === Ux ? null : null !== (Px = lx(px.texture(xx), gx)) && void 0 !== Px ? Px : Ux
          }(px, xx, Zx)
        },
        decoded: px => {
          const gx = (0, fx.j)(px);
          return null === gx ? null : (async px => {
            const gx = xx.sheetPixels.at(px);
            if (gx) {
              xx.sheetPixels[px] = null;
              const Zx = Fx > 0 ? gx.byteLength / (4 * Fx) : 0;
              return {
                width: Fx,
                height: Zx,
                pixels: new Uint8Array(gx.buffer, gx.byteOffset, gx.byteLength)
              }
            }
            const Px = xx.terrain.atlasSheets.at(px);
            if (void 0 === Px) throw new Error(`the pack has no atlas sheet ${px}`);
            const Ux = lx(Px, Zx);
            if (null === Ux) throw new Error(`the pack's atlas sheet ${px} isn't a pack file`);
            return (0, fx.o)(Ux)
          })(gx)
        }
      }
    }
    const cx = new WeakMap;

    function vx(xx, px) {
      if (null === xx) return null;
      let gx = cx.get(xx);
      void 0 === gx && (gx = {}, cx.set(xx, gx));
      const Zx = gx[px];
      if (void 0 !== Zx) return Zx;
      const {
        armourAtlasUrl: Px,
        texture: Ux,
        model: bx
      } = xx, Fx = {
        armourAtlasUrl: () => lx(Px, px),
        textureUrl: xx => lx(Ux(xx), px),
        modelUrl: xx => lx(bx(xx), px)
      };
      return gx[px] = Fx, Fx
    }
    class dx {
      constructor(xx) {
        this.host = xx, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (xx, px, Zx) => {
          const {
            backend: Px
          } = this.host, Ux = sx(Px);
          if ("webgl1" !== Px) return Ux;
          const [bx, Fx] = await Promise.all([gx.e(262).then((() => gx(37166))), null !== (xx = null === (px = (Zx = this.host).maxTextureSize) || void 0 === px ? void 0 : px.call(Zx)) && void 0 !== xx ? xx : null]);
          return wx(Ux, bx.imagesPerAtlas.length * Math.max(0, ...bx.imagesPerAtlas), Fx)
        })().catch((xx => {
          throw this.maxWidth = null, xx
        })), this.maxWidth
      }
      files() {
        return vx(this.assets, this.owner)
      }
      start() {
        let xx = null;
        const px = this.host.feed.subscribe((px => {
          const gx = ++this.latest,
            Zx = null !== px.gameSource ? "game" : null !== xx && null !== xx.gameSource ? "join" : "page";
          xx = px, this.host.settling(), this.assetsFor(px).then((xx => this.apply(gx, xx, px, Zx).catch((xx => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", xx)
          }))), (xx => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", xx), this.settled(gx, px, null, {
              error: xx,
              source: Zx
            })
          }))
        }));
        return () => {
          px(), this.latest++, this.ended = !0
        }
      }
      async apply(xx, px, gx, Zx) {
        const {
          host: Px
        } = this;
        if (xx !== this.latest || Px.stopped()) return;
        const Ux = (0, Fx.i)(gx);
        if (this.texturesIn(px, Ux) && 0 === this.swapping) return void this.settled(xx, gx, vx(px, Ux));
        let bx;
        this.swapping++;
        let zx = null;
        try {
          bx = await Px.terrain.swap((xx => {
            var px;
            Px.warn(`texture pack texture ${null!==(px=xx.name)&&void 0!==px?px:"(all)"} failed`, xx.error), null !== xx.name && null === (0, fx.j)(xx.name) || (zx = xx.error)
          }), (async () => Px.sourcesOf ? Px.sourcesOf(px) : null === px ? (0, fx.l)() : Ix(px, await this.maxLayerWidth(), Ux)), {
            wholeAtlas: null !== px,
            wanted: () => xx === this.latest
          })
        } catch (kx) {
          return Px.warn("the texture pack's swap failed: the textures in stay", kx), void this.settled(xx, gx, null, {
            error: kx,
            source: Zx
          })
        } finally {
          this.swapping--
        }
        if (!0 !== bx || this.ended) this.settled(xx, gx, null, {
          error: zx,
          source: Zx
        });
        else {
          Px.landed(), this.assets = px, this.owner = Ux;
          try {
            Px.packSwapped()
          } finally {
            this.settled(xx, gx, this.files())
          }
        }
      }
      async assetsFor(xx) {
        var px;
        return (null !== (px = this.host.assetsOf) && void 0 !== px ? px : zx.g)(xx, await this.maxLayerWidth())
      }
      texturesIn(xx, px) {
        return xx === this.assets && (null === xx || px === this.owner)
      }
      settled(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        xx !== this.latest || this.ended || this.host.stopped() || this.host.settled(px, gx, Zx)
      }
    }
  },
  58051: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      followPagePackFiles: () => Ux
    });
    var Zx = gx(58027),
      Px = gx(58042);

    function Ux(xx, px, gx, Ux, bx) {
      let Fx, fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx => (0, Px.g)(xx, (0, Zx.deviceMaxLayerWidth)(gx)),
        zx = 0,
        kx = null;
      const sx = () => {
          if (null === kx || null !== kx.gameSource && !px.showsPage()) return;
          const gx = null === kx.gameSource ? kx : xx.playerState();
          if (gx.pack === Fx) return;
          Fx = gx.pack;
          const Px = ++zx;
          fx(gx).then((xx => {
            Px === zx && Ux((0, Zx.packFilesOf)(xx, "player"))
          }), (xx => {
            Px === zx && (Fx = void 0), bx("the texture pack's files couldn't be had for the previews: the files in stay", xx)
          }))
        },
        ax = xx.subscribe((xx => {
          kx = xx, sx()
        })),
        wx = xx.onPlayerPackChange(sx),
        Nx = px.onPageShown(sx);
      return () => {
        ax(), wx(), Nx(), zx++
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);