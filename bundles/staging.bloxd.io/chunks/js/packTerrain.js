export const id = 55;
export const ids = [55];
export const modules = {
  56002: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      MAX_LAYER_WIDTH: () => Dx,
      PackTextures: () => Tx,
      deviceMaxLayerWidth: () => ox,
      layerWidthFor: () => Ix,
      packFileUrl: () => jx,
      packFilesOf: () => fx,
      packTerrainSources: () => Nx,
      webgl1GridColumns: () => ix,
      webgl1LayerWidth: () => Xx
    });
    var rx = Ox(5458),
      Kx = Ox(4255),
      hx = Ox(38463),
      cx = Ox(38661),
      Jx = Ox(56010),
      tx = Ox(38657),
      Sx = Ox(56018);
    const Dx = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function ox(xx) {
      return (0, Kx.d)() || (0, rx.h)() ? Math.min(Dx[xx], 64) : Dx[xx]
    }

    function ix(xx) {
      const Hx = Math.ceil(Math.log2(Math.max(1, xx)));
      return 2 ** Math.ceil(Hx / 2)
    }

    function Xx(xx, Hx, Ox) {
      const rx = null !== Ox && Ox > 0 ? Ox : hx.e.limits.MAX_TEXTURE_SIZE;
      return Ix(Math.max(1, Math.floor(rx / ix(Hx))), xx)
    }

    function Ix(xx, Hx) {
      let Ox = 1;
      for (; 2 * Ox <= Math.min(xx, Hx);) Ox *= 2;
      return Ox
    }

    function jx(xx, Hx) {
      return "string" !== typeof xx || "" === xx ? null : "player" === Hx || (0, Jx.d)(xx) ? xx : null
    }
    async function Nx(xx, Hx, rx) {
      const Kx = await Ox.e(239).then((() => Ox(36166))),
        {
          sheetLayout: hx,
          sheetWidth: Jx
        } = xx;
      if (Jx > Hx) throw new Error(`the pack's atlas is ${Jx} px wide, not within ${Hx} px`);
      if (!(hx.length === Kx.imagesPerAtlas.length && hx.every(((xx, Hx) => xx === Kx.imagesPerAtlas[Hx])))) {
        const xx = `the pack's atlas is sheets of ${hx.join(", ")} layers, the built atlas's ${Kx.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (hx.length < Kx.imagesPerAtlas.length) throw new Error(xx);
        console.warn(xx)
      }
      return {
        atlasSheets: [],
        heldUntil: xx.heldUntil,
        texture: Hx => {
          var Ox, hx, Jx;
          return null !== (Ox = null !== (hx = null !== (Jx = jx(xx.terrain.texture(Hx), rx)) && void 0 !== Jx ? Jx : Kx.animatedBlockTextures[Hx]) && void 0 !== hx ? hx : Kx.rotatedBlockTextures[Hx]) && void 0 !== Ox ? Ox : function(xx, Hx, Ox) {
            var rx, Kx;
            const hx = null !== (rx = cx.c[xx]) && void 0 !== rx ? rx : null;
            return null === hx ? null : null !== (Kx = jx(Hx.texture(xx), Ox)) && void 0 !== Kx ? Kx : hx
          }(Hx, xx, rx)
        },
        decoded: Hx => {
          const Ox = (0, tx.g)(Hx);
          return null === Ox ? null : (async Hx => {
            const Ox = xx.sheetPixels.at(Hx);
            if (Ox) {
              xx.sheetPixels[Hx] = null;
              const rx = Jx > 0 ? Ox.byteLength / (4 * Jx) : 0;
              return {
                width: Jx,
                height: rx,
                pixels: new Uint8Array(Ox.buffer, Ox.byteOffset, Ox.byteLength)
              }
            }
            const Kx = xx.terrain.atlasSheets.at(Hx);
            if (void 0 === Kx) throw new Error(`the pack has no atlas sheet ${Hx}`);
            const hx = jx(Kx, rx);
            if (null === hx) throw new Error(`the pack's atlas sheet ${Hx} isn't a pack file`);
            return (0, tx.i)(hx)
          })(Ox)
        }
      }
    }
    const Ax = new WeakMap;

    function fx(xx, Hx) {
      if (null === xx) return null;
      let Ox = Ax.get(xx);
      void 0 === Ox && (Ox = {}, Ax.set(xx, Ox));
      const rx = Ox[Hx];
      if (void 0 !== rx) return rx;
      const {
        armourAtlasUrl: Kx,
        texture: hx,
        model: cx
      } = xx, Jx = {
        armourAtlasUrl: () => jx(Kx, Hx),
        textureUrl: xx => jx(hx(xx), Hx),
        modelUrl: xx => jx(cx(xx), Hx)
      };
      return Ox[Hx] = Jx, Jx
    }
    class Tx {
      constructor(xx) {
        this.host = xx, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (xx, Hx, rx) => {
          const {
            backend: Kx
          } = this.host, hx = ox(Kx);
          if ("webgl1" !== Kx) return hx;
          const [cx, Jx] = await Promise.all([Ox.e(239).then((() => Ox(36166))), null !== (xx = null === (Hx = (rx = this.host).maxTextureSize) || void 0 === Hx ? void 0 : Hx.call(rx)) && void 0 !== xx ? xx : null]);
          return Xx(hx, cx.imagesPerAtlas.length * Math.max(0, ...cx.imagesPerAtlas), Jx)
        })().catch((xx => {
          throw this.maxWidth = null, xx
        })), this.maxWidth
      }
      files() {
        return fx(this.assets, this.owner)
      }
      start() {
        let xx = null;
        const Hx = this.host.feed.subscribe((Hx => {
          const Ox = ++this.latest,
            rx = null !== Hx.gameSource ? "game" : null !== xx && null !== xx.gameSource ? "join" : "page";
          xx = Hx, this.host.settling(), this.assetsFor(Hx).then((xx => this.apply(Ox, xx, Hx, rx).catch((xx => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", xx)
          }))), (xx => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", xx), this.settled(Ox, Hx, null, {
              error: xx,
              source: rx
            })
          }))
        }));
        return () => {
          Hx(), this.latest++, this.ended = !0
        }
      }
      async apply(xx, Hx, Ox, rx) {
        const {
          host: Kx
        } = this;
        if (xx !== this.latest || Kx.stopped()) return;
        const hx = (0, Jx.i)(Ox);
        if (this.texturesIn(Hx, hx) && 0 === this.swapping) return void this.settled(xx, Ox, fx(Hx, hx));
        let cx;
        this.swapping++;
        let Sx = null;
        try {
          cx = await Kx.terrain.swap((xx => {
            var Hx;
            Kx.warn(`texture pack texture ${null!==(Hx=xx.name)&&void 0!==Hx?Hx:"(all)"} failed`, xx.error), null !== xx.name && null === (0, tx.g)(xx.name) || (Sx = xx.error)
          }), (async () => Kx.sourcesOf ? Kx.sourcesOf(Hx) : null === Hx ? (0, tx.h)() : Nx(Hx, await this.maxLayerWidth(), hx)), {
            wholeAtlas: null !== Hx,
            wanted: () => xx === this.latest
          })
        } catch (Dx) {
          return Kx.warn("the texture pack's swap failed: the textures in stay", Dx), void this.settled(xx, Ox, null, {
            error: Dx,
            source: rx
          })
        } finally {
          this.swapping--
        }
        if (!0 !== cx || this.ended) this.settled(xx, Ox, null, {
          error: Sx,
          source: rx
        });
        else {
          Kx.landed(), this.assets = Hx, this.owner = hx;
          try {
            Kx.packSwapped()
          } finally {
            this.settled(xx, Ox, this.files())
          }
        }
      }
      async assetsFor(xx) {
        var Hx;
        return (null !== (Hx = this.host.assetsOf) && void 0 !== Hx ? Hx : Sx.d)(xx, await this.maxLayerWidth())
      }
      texturesIn(xx, Hx) {
        return xx === this.assets && (null === xx || Hx === this.owner)
      }
      settled(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        xx !== this.latest || this.ended || this.host.stopped() || this.host.settled(Hx, Ox, rx)
      }
    }
  },
  56025: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      followPagePackFiles: () => hx
    });
    var rx = Ox(56002),
      Kx = Ox(56018);

    function hx(xx, Hx, Ox, hx, cx) {
      let Jx, tx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx => (0, Kx.d)(xx, (0, rx.deviceMaxLayerWidth)(Ox)),
        Sx = 0,
        Dx = null;
      const ox = () => {
          if (null === Dx || null !== Dx.gameSource && !Hx.showsPage()) return;
          const Ox = null === Dx.gameSource ? Dx : xx.playerState();
          if (Ox.pack === Jx) return;
          Jx = Ox.pack;
          const Kx = ++Sx;
          tx(Ox).then((xx => {
            Kx === Sx && hx((0, rx.packFilesOf)(xx, "player"))
          }), (xx => {
            Kx === Sx && (Jx = void 0), cx("the texture pack's files couldn't be had for the previews: the files in stay", xx)
          }))
        },
        ix = xx.subscribe((xx => {
          Dx = xx, ox()
        })),
        Xx = xx.onPlayerPackChange(ox),
        Ix = Hx.onPageShown(ox);
      return () => {
        ix(), Xx(), Ix(), Sx++
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);