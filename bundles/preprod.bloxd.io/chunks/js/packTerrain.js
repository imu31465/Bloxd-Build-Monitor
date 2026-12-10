export const id = 60;
export const ids = [60];
export const modules = {
  54246: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      MAX_LAYER_WIDTH: () => Xr,
      PackTextures: () => pr,
      deviceMaxLayerWidth: () => nr,
      layerWidthFor: () => Br,
      packFileUrl: () => Nr,
      packFilesOf: () => Dr,
      packTerrainSources: () => Ur,
      webgl1GridColumns: () => Sr,
      webgl1LayerWidth: () => Er
    });
    var mr = or(6176),
      xr = or(2755),
      Vr = or(39740),
      Zr = or(39955),
      dr = or(54249),
      Rr = or(39946),
      gr = or(54251);
    const Xr = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function nr(rr) {
      return (0, xr.e)() || (0, mr.j)() ? Math.min(Xr[rr], 64) : Xr[rr]
    }

    function Sr(rr) {
      const Wr = Math.ceil(Math.log2(Math.max(1, rr)));
      return 2 ** Math.ceil(Wr / 2)
    }

    function Er(rr, Wr, or) {
      const mr = null !== or && or > 0 ? or : Vr.c.limits.MAX_TEXTURE_SIZE;
      return Br(Math.max(1, Math.floor(mr / Sr(Wr))), rr)
    }

    function Br(rr, Wr) {
      let or = 1;
      for (; 2 * or <= Math.min(rr, Wr);) or *= 2;
      return or
    }

    function Nr(rr, Wr) {
      return "string" !== typeof rr || "" === rr ? null : "player" === Wr || (0, dr.d)(rr) ? rr : null
    }
    async function Ur(rr, Wr, mr) {
      const xr = await or.e(10).then((() => or(37635))),
        {
          sheetLayout: Vr,
          sheetWidth: dr
        } = rr;
      if (dr > Wr) throw new Error(`the pack's atlas is ${dr} px wide, not within ${Wr} px`);
      if (!(Vr.length === xr.imagesPerAtlas.length && Vr.every(((rr, Wr) => rr === xr.imagesPerAtlas[Wr])))) {
        const rr = `the pack's atlas is sheets of ${Vr.join(", ")} layers, the built atlas's ${xr.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Vr.length < xr.imagesPerAtlas.length) throw new Error(rr);
        console.warn(rr)
      }
      return {
        atlasSheets: [],
        heldUntil: rr.heldUntil,
        texture: Wr => {
          var or, Vr, dr;
          return null !== (or = null !== (Vr = null !== (dr = Nr(rr.terrain.texture(Wr), mr)) && void 0 !== dr ? dr : xr.animatedBlockTextures[Wr]) && void 0 !== Vr ? Vr : xr.rotatedBlockTextures[Wr]) && void 0 !== or ? or : function(rr, Wr, or) {
            var mr, xr;
            const Vr = null !== (mr = Zr.d[rr]) && void 0 !== mr ? mr : null;
            return null === Vr ? null : null !== (xr = Nr(Wr.texture(rr), or)) && void 0 !== xr ? xr : Vr
          }(Wr, rr, mr)
        },
        decoded: Wr => {
          const or = (0, Rr.g)(Wr);
          return null === or ? null : (async Wr => {
            const or = rr.sheetPixels.at(Wr);
            if (or) {
              rr.sheetPixels[Wr] = null;
              const mr = dr > 0 ? or.byteLength / (4 * dr) : 0;
              return {
                width: dr,
                height: mr,
                pixels: new Uint8Array(or.buffer, or.byteOffset, or.byteLength)
              }
            }
            const xr = rr.terrain.atlasSheets.at(Wr);
            if (void 0 === xr) throw new Error(`the pack has no atlas sheet ${Wr}`);
            const Vr = Nr(xr, mr);
            if (null === Vr) throw new Error(`the pack's atlas sheet ${Wr} isn't a pack file`);
            return (0, Rr.m)(Vr)
          })(or)
        }
      }
    }
    const zr = new WeakMap;

    function Dr(rr, Wr) {
      if (null === rr) return null;
      let or = zr.get(rr);
      void 0 === or && (or = {}, zr.set(rr, or));
      const mr = or[Wr];
      if (void 0 !== mr) return mr;
      const {
        armourAtlasUrl: xr,
        texture: Vr,
        model: Zr
      } = rr, dr = {
        armourAtlasUrl: () => Nr(xr, Wr),
        textureUrl: rr => Nr(Vr(rr), Wr),
        modelUrl: rr => Nr(Zr(rr), Wr)
      };
      return or[Wr] = dr, dr
    }
    class pr {
      constructor(rr) {
        this.host = rr, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (rr, Wr, mr) => {
          const {
            backend: xr
          } = this.host, Vr = nr(xr);
          if ("webgl1" !== xr) return Vr;
          const [Zr, dr] = await Promise.all([or.e(10).then((() => or(37635))), null !== (rr = null === (Wr = (mr = this.host).maxTextureSize) || void 0 === Wr ? void 0 : Wr.call(mr)) && void 0 !== rr ? rr : null]);
          return Er(Vr, Zr.imagesPerAtlas.length * Math.max(0, ...Zr.imagesPerAtlas), dr)
        })().catch((rr => {
          throw this.maxWidth = null, rr
        })), this.maxWidth
      }
      files() {
        return Dr(this.assets, this.owner)
      }
      start() {
        let rr = null;
        const Wr = this.host.feed.subscribe((Wr => {
          const or = ++this.latest,
            mr = null !== Wr.gameSource ? "game" : null !== rr && null !== rr.gameSource ? "join" : "page";
          rr = Wr, this.host.settling(), this.assetsFor(Wr).then((rr => this.apply(or, rr, Wr, mr).catch((rr => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", rr)
          }))), (rr => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", rr), this.settled(or, Wr, null, {
              error: rr,
              source: mr
            })
          }))
        }));
        return () => {
          Wr(), this.latest++, this.ended = !0
        }
      }
      async apply(rr, Wr, or, mr) {
        const {
          host: xr
        } = this;
        if (rr !== this.latest || xr.stopped()) return;
        const Vr = (0, dr.l)(or);
        if (this.texturesIn(Wr, Vr) && 0 === this.swapping) return void this.settled(rr, or, Dr(Wr, Vr));
        let Zr;
        this.swapping++;
        let gr = null;
        try {
          Zr = await xr.terrain.swap((rr => {
            var Wr;
            xr.warn(`texture pack texture ${null!==(Wr=rr.name)&&void 0!==Wr?Wr:"(all)"} failed`, rr.error), null !== rr.name && null === (0, Rr.g)(rr.name) || (gr = rr.error)
          }), (async () => xr.sourcesOf ? xr.sourcesOf(Wr) : null === Wr ? (0, Rr.i)() : Ur(Wr, await this.maxLayerWidth(), Vr)), {
            wholeAtlas: null !== Wr,
            wanted: () => rr === this.latest
          })
        } catch (Xr) {
          return xr.warn("the texture pack's swap failed: the textures in stay", Xr), void this.settled(rr, or, null, {
            error: Xr,
            source: mr
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Zr || this.ended) this.settled(rr, or, null, {
          error: gr,
          source: mr
        });
        else {
          xr.landed(), this.assets = Wr, this.owner = Vr;
          try {
            xr.packSwapped()
          } finally {
            this.settled(rr, or, this.files())
          }
        }
      }
      async assetsFor(rr) {
        var Wr;
        return (null !== (Wr = this.host.assetsOf) && void 0 !== Wr ? Wr : gr.f)(rr, await this.maxLayerWidth())
      }
      texturesIn(rr, Wr) {
        return rr === this.assets && (null === rr || Wr === this.owner)
      }
      settled(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        rr !== this.latest || this.ended || this.host.stopped() || this.host.settled(Wr, or, mr)
      }
    }
  },
  54259: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      followPagePackFiles: () => Vr
    });
    var mr = or(54246),
      xr = or(54251);

    function Vr(rr, Wr, or, Vr, Zr) {
      let dr, Rr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr => (0, xr.f)(rr, (0, mr.deviceMaxLayerWidth)(or)),
        gr = 0,
        Xr = null;
      const nr = () => {
          if (null === Xr || null !== Xr.gameSource && !Wr.showsPage()) return;
          const or = null === Xr.gameSource ? Xr : rr.playerState();
          if (or.pack === dr) return;
          dr = or.pack;
          const xr = ++gr;
          Rr(or).then((rr => {
            xr === gr && Vr((0, mr.packFilesOf)(rr, "player"))
          }), (rr => {
            xr === gr && (dr = void 0), Zr("the texture pack's files couldn't be had for the previews: the files in stay", rr)
          }))
        },
        Sr = rr.subscribe((rr => {
          Xr = rr, nr()
        })),
        Er = rr.onPlayerPackChange(nr),
        Br = Wr.onPageShown(nr);
      return () => {
        Sr(), Er(), Br(), gr++
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);