export const id = 57;
export const ids = [57];
export const modules = {
  55856: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      MAX_LAYER_WIDTH: () => Rr,
      PackTextures: () => wr,
      deviceMaxLayerWidth: () => Nr,
      layerWidthFor: () => Br,
      packFileUrl: () => ar,
      packFilesOf: () => vr,
      packTerrainSources: () => er,
      webgl1GridColumns: () => yr,
      webgl1LayerWidth: () => qr
    });
    var pr = tr(5473),
      sr = tr(4306),
      Kr = tr(38275),
      Cr = tr(38479),
      br = tr(55864),
      kr = tr(38473),
      Sr = tr(55867);
    const Rr = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Nr(rr) {
      return (0, sr.e)() || (0, pr.h)() ? Math.min(Rr[rr], 64) : Rr[rr]
    }

    function yr(rr) {
      const Lr = Math.ceil(Math.log2(Math.max(1, rr)));
      return 2 ** Math.ceil(Lr / 2)
    }

    function qr(rr, Lr, tr) {
      const pr = null !== tr && tr > 0 ? tr : Kr.b.limits.MAX_TEXTURE_SIZE;
      return Br(Math.max(1, Math.floor(pr / yr(Lr))), rr)
    }

    function Br(rr, Lr) {
      let tr = 1;
      for (; 2 * tr <= Math.min(rr, Lr);) tr *= 2;
      return tr
    }

    function ar(rr, Lr) {
      return "string" !== typeof rr || "" === rr ? null : "player" === Lr || (0, br.d)(rr) ? rr : null
    }
    async function er(rr, Lr, pr) {
      const sr = await tr.e(250).then((() => tr(36146))),
        {
          sheetLayout: Kr,
          sheetWidth: br
        } = rr;
      if (br > Lr) throw new Error(`the pack's atlas is ${br} px wide, not within ${Lr} px`);
      if (!(Kr.length === sr.imagesPerAtlas.length && Kr.every(((rr, Lr) => rr === sr.imagesPerAtlas[Lr])))) {
        const rr = `the pack's atlas is sheets of ${Kr.join(", ")} layers, the built atlas's ${sr.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Kr.length < sr.imagesPerAtlas.length) throw new Error(rr);
        console.warn(rr)
      }
      return {
        atlasSheets: [],
        heldUntil: rr.heldUntil,
        texture: Lr => {
          var tr, Kr, br;
          return null !== (tr = null !== (Kr = null !== (br = ar(rr.terrain.texture(Lr), pr)) && void 0 !== br ? br : sr.animatedBlockTextures[Lr]) && void 0 !== Kr ? Kr : sr.rotatedBlockTextures[Lr]) && void 0 !== tr ? tr : function(rr, Lr, tr) {
            var pr, sr;
            const Kr = null !== (pr = Cr.b[rr]) && void 0 !== pr ? pr : null;
            return null === Kr ? null : null !== (sr = ar(Lr.texture(rr), tr)) && void 0 !== sr ? sr : Kr
          }(Lr, rr, pr)
        },
        decoded: Lr => {
          const tr = (0, kr.g)(Lr);
          return null === tr ? null : (async Lr => {
            const tr = rr.sheetPixels.at(Lr);
            if (tr) {
              rr.sheetPixels[Lr] = null;
              const pr = br > 0 ? tr.byteLength / (4 * br) : 0;
              return {
                width: br,
                height: pr,
                pixels: new Uint8Array(tr.buffer, tr.byteOffset, tr.byteLength)
              }
            }
            const sr = rr.terrain.atlasSheets.at(Lr);
            if (void 0 === sr) throw new Error(`the pack has no atlas sheet ${Lr}`);
            const Kr = ar(sr, pr);
            if (null === Kr) throw new Error(`the pack's atlas sheet ${Lr} isn't a pack file`);
            return (0, kr.m)(Kr)
          })(tr)
        }
      }
    }
    const Zr = new WeakMap;

    function vr(rr, Lr) {
      if (null === rr) return null;
      let tr = Zr.get(rr);
      void 0 === tr && (tr = {}, Zr.set(rr, tr));
      const pr = tr[Lr];
      if (void 0 !== pr) return pr;
      const {
        armourAtlasUrl: sr,
        texture: Kr,
        model: Cr
      } = rr, br = {
        armourAtlasUrl: () => ar(sr, Lr),
        textureUrl: rr => ar(Kr(rr), Lr),
        modelUrl: rr => ar(Cr(rr), Lr)
      };
      return tr[Lr] = br, br
    }
    class wr {
      constructor(rr) {
        this.host = rr, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (rr, Lr, pr) => {
          const {
            backend: sr
          } = this.host, Kr = Nr(sr);
          if ("webgl1" !== sr) return Kr;
          const [Cr, br] = await Promise.all([tr.e(250).then((() => tr(36146))), null !== (rr = null === (Lr = (pr = this.host).maxTextureSize) || void 0 === Lr ? void 0 : Lr.call(pr)) && void 0 !== rr ? rr : null]);
          return qr(Kr, Cr.imagesPerAtlas.length * Math.max(0, ...Cr.imagesPerAtlas), br)
        })().catch((rr => {
          throw this.maxWidth = null, rr
        })), this.maxWidth
      }
      files() {
        return vr(this.assets, this.owner)
      }
      start() {
        let rr = null;
        const Lr = this.host.feed.subscribe((Lr => {
          const tr = ++this.latest,
            pr = null !== Lr.gameSource ? "game" : null !== rr && null !== rr.gameSource ? "join" : "page";
          rr = Lr, this.host.settling(), this.assetsFor(Lr).then((rr => this.apply(tr, rr, Lr, pr).catch((rr => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", rr)
          }))), (rr => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", rr), this.settled(tr, Lr, null, {
              error: rr,
              source: pr
            })
          }))
        }));
        return () => {
          Lr(), this.latest++, this.ended = !0
        }
      }
      async apply(rr, Lr, tr, pr) {
        const {
          host: sr
        } = this;
        if (rr !== this.latest || sr.stopped()) return;
        const Kr = (0, br.l)(tr);
        if (this.texturesIn(Lr, Kr) && 0 === this.swapping) return void this.settled(rr, tr, vr(Lr, Kr));
        let Cr;
        this.swapping++;
        let Sr = null;
        try {
          Cr = await sr.terrain.swap((rr => {
            var Lr;
            sr.warn(`texture pack texture ${null!==(Lr=rr.name)&&void 0!==Lr?Lr:"(all)"} failed`, rr.error), null !== rr.name && null === (0, kr.g)(rr.name) || (Sr = rr.error)
          }), (async () => sr.sourcesOf ? sr.sourcesOf(Lr) : null === Lr ? (0, kr.j)() : er(Lr, await this.maxLayerWidth(), Kr)), {
            wholeAtlas: null !== Lr,
            wanted: () => rr === this.latest
          })
        } catch (Rr) {
          return sr.warn("the texture pack's swap failed: the textures in stay", Rr), void this.settled(rr, tr, null, {
            error: Rr,
            source: pr
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Cr || this.ended) this.settled(rr, tr, null, {
          error: Sr,
          source: pr
        });
        else {
          sr.landed(), this.assets = Lr, this.owner = Kr;
          try {
            sr.packSwapped()
          } finally {
            this.settled(rr, tr, this.files())
          }
        }
      }
      async assetsFor(rr) {
        var Lr;
        return (null !== (Lr = this.host.assetsOf) && void 0 !== Lr ? Lr : Sr.j)(rr, await this.maxLayerWidth())
      }
      texturesIn(rr, Lr) {
        return rr === this.assets && (null === rr || Lr === this.owner)
      }
      settled(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        rr !== this.latest || this.ended || this.host.stopped() || this.host.settled(Lr, tr, pr)
      }
    }
  },
  55869: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      followPagePackFiles: () => Kr
    });
    var pr = tr(55856),
      sr = tr(55867);

    function Kr(rr, Lr, tr, Kr, Cr) {
      let br, kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr => (0, sr.j)(rr, (0, pr.deviceMaxLayerWidth)(tr)),
        Sr = 0,
        Rr = null;
      const Nr = () => {
          if (null === Rr || null !== Rr.gameSource && !Lr.showsPage()) return;
          const tr = null === Rr.gameSource ? Rr : rr.playerState();
          if (tr.pack === br) return;
          br = tr.pack;
          const sr = ++Sr;
          kr(tr).then((rr => {
            sr === Sr && Kr((0, pr.packFilesOf)(rr, "player"))
          }), (rr => {
            sr === Sr && (br = void 0), Cr("the texture pack's files couldn't be had for the previews: the files in stay", rr)
          }))
        },
        yr = rr.subscribe((rr => {
          Rr = rr, Nr()
        })),
        qr = rr.onPlayerPackChange(Nr),
        Br = Lr.onPageShown(Nr);
      return () => {
        yr(), qr(), Br(), Sr++
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);