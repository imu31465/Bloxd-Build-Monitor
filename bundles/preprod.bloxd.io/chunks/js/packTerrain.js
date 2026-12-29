export const id = 64;
export const ids = [64];
export const modules = {
  56188: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      MAX_LAYER_WIDTH: () => Yk,
      PackTextures: () => Ak,
      deviceMaxLayerWidth: () => dk,
      layerWidthFor: () => Qk,
      packFileUrl: () => Jk,
      packFilesOf: () => ck,
      packTerrainSources: () => Pk,
      webgl1GridColumns: () => uk,
      webgl1LayerWidth: () => Kk
    });
    var Xk = Ck(7556),
      Sk = Ck(3288),
      Tk = Ck(42439),
      wk = Ck(42682),
      ik = Ck(56197),
      Gk = Ck(42676),
      Vk = Ck(56206);
    const Yk = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function dk(kk) {
      return (0, Sk.e)() || (0, Xk.l)() ? Math.min(Yk[kk], 64) : Yk[kk]
    }

    function uk(kk) {
      const ek = Math.ceil(Math.log2(Math.max(1, kk)));
      return 2 ** Math.ceil(ek / 2)
    }

    function Kk(kk, ek, Ck) {
      const Xk = null !== Ck && Ck > 0 ? Ck : Tk.c.limits.MAX_TEXTURE_SIZE;
      return Qk(Math.max(1, Math.floor(Xk / uk(ek))), kk)
    }

    function Qk(kk, ek) {
      let Ck = 1;
      for (; 2 * Ck <= Math.min(kk, ek);) Ck *= 2;
      return Ck
    }

    function Jk(kk, ek) {
      return "string" !== typeof kk || "" === kk ? null : "player" === ek || (0, ik.e)(kk) ? kk : null
    }
    async function Pk(kk, ek, Xk) {
      const Sk = await Ck.e(9).then((() => Ck(40385))),
        {
          sheetLayout: Tk,
          sheetWidth: ik
        } = kk;
      if (ik > ek) throw new Error(`the pack's atlas is ${ik} px wide, not within ${ek} px`);
      if (!(Tk.length === Sk.imagesPerAtlas.length && Tk.every(((kk, ek) => kk === Sk.imagesPerAtlas[ek])))) {
        const kk = `the pack's atlas is sheets of ${Tk.join(", ")} layers, the built atlas's ${Sk.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Tk.length < Sk.imagesPerAtlas.length) throw new Error(kk);
        console.warn(kk)
      }
      return {
        atlasSheets: [],
        heldUntil: kk.heldUntil,
        texture: ek => {
          var Ck, Tk, ik;
          return null !== (Ck = null !== (Tk = null !== (ik = Jk(kk.terrain.texture(ek), Xk)) && void 0 !== ik ? ik : Sk.animatedBlockTextures[ek]) && void 0 !== Tk ? Tk : Sk.rotatedBlockTextures[ek]) && void 0 !== Ck ? Ck : function(kk, ek, Ck) {
            var Xk, Sk;
            const Tk = null !== (Xk = wk.d[kk]) && void 0 !== Xk ? Xk : null;
            return null === Tk ? null : null !== (Sk = Jk(ek.texture(kk), Ck)) && void 0 !== Sk ? Sk : Tk
          }(ek, kk, Xk)
        },
        decoded: ek => {
          const Ck = (0, Gk.i)(ek);
          return null === Ck ? null : (async ek => {
            const Ck = kk.sheetPixels.at(ek);
            if (Ck) {
              kk.sheetPixels[ek] = null;
              const Xk = ik > 0 ? Ck.byteLength / (4 * ik) : 0;
              return {
                width: ik,
                height: Xk,
                pixels: new Uint8Array(Ck.buffer, Ck.byteOffset, Ck.byteLength)
              }
            }
            const Sk = kk.terrain.atlasSheets.at(ek);
            if (void 0 === Sk) throw new Error(`the pack has no atlas sheet ${ek}`);
            const Tk = Jk(Sk, Xk);
            if (null === Tk) throw new Error(`the pack's atlas sheet ${ek} isn't a pack file`);
            return (0, Gk.q)(Tk)
          })(Ck)
        }
      }
    }
    const xk = new WeakMap;

    function ck(kk, ek) {
      if (null === kk) return null;
      let Ck = xk.get(kk);
      void 0 === Ck && (Ck = {}, xk.set(kk, Ck));
      const Xk = Ck[ek];
      if (void 0 !== Xk) return Xk;
      const {
        armourAtlasUrl: Sk,
        texture: Tk,
        model: wk
      } = kk, ik = {
        armourAtlasUrl: () => Jk(Sk, ek),
        textureUrl: kk => Jk(Tk(kk), ek),
        modelUrl: kk => Jk(wk(kk), ek)
      };
      return Ck[ek] = ik, ik
    }
    class Ak {
      constructor(kk) {
        this.host = kk, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (kk, ek, Xk) => {
          const {
            backend: Sk
          } = this.host, Tk = dk(Sk);
          if ("webgl1" !== Sk) return Tk;
          const [wk, ik] = await Promise.all([Ck.e(9).then((() => Ck(40385))), null !== (kk = null === (ek = (Xk = this.host).maxTextureSize) || void 0 === ek ? void 0 : ek.call(Xk)) && void 0 !== kk ? kk : null]);
          return Kk(Tk, wk.imagesPerAtlas.length * Math.max(0, ...wk.imagesPerAtlas), ik)
        })().catch((kk => {
          throw this.maxWidth = null, kk
        })), this.maxWidth
      }
      files() {
        return ck(this.assets, this.owner)
      }
      start() {
        let kk = null;
        const ek = this.host.feed.subscribe((ek => {
          const Ck = ++this.latest,
            Xk = null !== ek.gameSource ? "game" : null !== kk && null !== kk.gameSource ? "join" : "page";
          kk = ek, this.host.settling(), this.assetsFor(ek).then((kk => this.apply(Ck, kk, ek, Xk).catch((kk => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", kk)
          }))), (kk => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", kk), this.settled(Ck, ek, null, {
              error: kk,
              source: Xk
            })
          }))
        }));
        return () => {
          ek(), this.latest++, this.ended = !0
        }
      }
      async apply(kk, ek, Ck, Xk) {
        const {
          host: Sk
        } = this;
        if (kk !== this.latest || Sk.stopped()) return;
        const Tk = (0, ik.k)(Ck);
        if (this.texturesIn(ek, Tk) && 0 === this.swapping) return void this.settled(kk, Ck, ck(ek, Tk));
        let wk;
        this.swapping++;
        let Vk = null;
        try {
          wk = await Sk.terrain.swap((kk => {
            var ek;
            Sk.warn(`texture pack texture ${null!==(ek=kk.name)&&void 0!==ek?ek:"(all)"} failed`, kk.error), null !== kk.name && null === (0, Gk.i)(kk.name) || (Vk = kk.error)
          }), (async () => Sk.sourcesOf ? Sk.sourcesOf(ek) : null === ek ? (0, Gk.m)() : Pk(ek, await this.maxLayerWidth(), Tk)), {
            wholeAtlas: null !== ek,
            wanted: () => kk === this.latest
          })
        } catch (Yk) {
          return Sk.warn("the texture pack's swap failed: the textures in stay", Yk), void this.settled(kk, Ck, null, {
            error: Yk,
            source: Xk
          })
        } finally {
          this.swapping--
        }
        if (!0 !== wk || this.ended) this.settled(kk, Ck, null, {
          error: Vk,
          source: Xk
        });
        else {
          Sk.landed(), this.assets = ek, this.owner = Tk;
          try {
            Sk.packSwapped()
          } finally {
            this.settled(kk, Ck, this.files())
          }
        }
      }
      async assetsFor(kk) {
        var ek;
        return (null !== (ek = this.host.assetsOf) && void 0 !== ek ? ek : Vk.j)(kk, await this.maxLayerWidth())
      }
      texturesIn(kk, ek) {
        return kk === this.assets && (null === kk || ek === this.owner)
      }
      settled(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        kk !== this.latest || this.ended || this.host.stopped() || this.host.settled(ek, Ck, Xk)
      }
    }
  },
  56213: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      followPagePackFiles: () => Tk
    });
    var Xk = Ck(56188),
      Sk = Ck(56206);

    function Tk(kk, ek, Ck, Tk, wk) {
      let ik, Gk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk => (0, Sk.j)(kk, (0, Xk.deviceMaxLayerWidth)(Ck)),
        Vk = 0,
        Yk = null;
      const dk = () => {
          if (null === Yk || null !== Yk.gameSource && !ek.showsPage()) return;
          const Ck = null === Yk.gameSource ? Yk : kk.playerState();
          if (Ck.pack === ik) return;
          ik = Ck.pack;
          const Sk = ++Vk;
          Gk(Ck).then((kk => {
            Sk === Vk && Tk((0, Xk.packFilesOf)(kk, "player"))
          }), (kk => {
            Sk === Vk && (ik = void 0), wk("the texture pack's files couldn't be had for the previews: the files in stay", kk)
          }))
        },
        uk = kk.subscribe((kk => {
          Yk = kk, dk()
        })),
        Kk = kk.onPlayerPackChange(dk),
        Qk = ek.onPageShown(dk);
      return () => {
        uk(), Kk(), Qk(), Vk++
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);