export const id = 65;
export const ids = [65];
export const modules = {
  56335: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      MAX_LAYER_WIDTH: () => Uk,
      PackTextures: () => Ik,
      deviceMaxLayerWidth: () => Ak,
      layerWidthFor: () => Gk,
      packFileUrl: () => Lk,
      packFilesOf: () => Bk,
      packTerrainSources: () => Dk,
      webgl1GridColumns: () => Ck,
      webgl1LayerWidth: () => Ek
    });
    var rk = jk(6871),
      Yk = jk(3125),
      Qk = jk(41567),
      wk = jk(41792),
      Tk = jk(56339),
      ck = jk(41788),
      yk = jk(56343);
    const Uk = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Ak(kk) {
      return (0, Yk.e)() || (0, rk.n)() ? Math.min(Uk[kk], 64) : Uk[kk]
    }

    function Ck(kk) {
      const Rk = Math.ceil(Math.log2(Math.max(1, kk)));
      return 2 ** Math.ceil(Rk / 2)
    }

    function Ek(kk, Rk, jk) {
      const rk = null !== jk && jk > 0 ? jk : Qk.e.limits.MAX_TEXTURE_SIZE;
      return Gk(Math.max(1, Math.floor(rk / Ck(Rk))), kk)
    }

    function Gk(kk, Rk) {
      let jk = 1;
      for (; 2 * jk <= Math.min(kk, Rk);) jk *= 2;
      return jk
    }

    function Lk(kk, Rk) {
      return "string" !== typeof kk || "" === kk ? null : "player" === Rk || (0, Tk.c)(kk) ? kk : null
    }
    async function Dk(kk, Rk, rk) {
      const Yk = await jk.e(10).then((() => jk(39373))),
        {
          sheetLayout: Qk,
          sheetWidth: Tk
        } = kk;
      if (Tk > Rk) throw new Error(`the pack's atlas is ${Tk} px wide, not within ${Rk} px`);
      if (!(Qk.length === Yk.imagesPerAtlas.length && Qk.every(((kk, Rk) => kk === Yk.imagesPerAtlas[Rk])))) {
        const kk = `the pack's atlas is sheets of ${Qk.join(", ")} layers, the built atlas's ${Yk.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Qk.length < Yk.imagesPerAtlas.length) throw new Error(kk);
        console.warn(kk)
      }
      return {
        atlasSheets: [],
        heldUntil: kk.heldUntil,
        texture: Rk => {
          var jk, Qk, Tk;
          return null !== (jk = null !== (Qk = null !== (Tk = Lk(kk.terrain.texture(Rk), rk)) && void 0 !== Tk ? Tk : Yk.animatedBlockTextures[Rk]) && void 0 !== Qk ? Qk : Yk.rotatedBlockTextures[Rk]) && void 0 !== jk ? jk : function(kk, Rk, jk) {
            var rk, Yk;
            const Qk = null !== (rk = wk.c[kk]) && void 0 !== rk ? rk : null;
            return null === Qk ? null : null !== (Yk = Lk(Rk.texture(kk), jk)) && void 0 !== Yk ? Yk : Qk
          }(Rk, kk, rk)
        },
        decoded: Rk => {
          const jk = (0, ck.j)(Rk);
          return null === jk ? null : (async Rk => {
            const jk = kk.sheetPixels.at(Rk);
            if (jk) {
              kk.sheetPixels[Rk] = null;
              const rk = Tk > 0 ? jk.byteLength / (4 * Tk) : 0;
              return {
                width: Tk,
                height: rk,
                pixels: new Uint8Array(jk.buffer, jk.byteOffset, jk.byteLength)
              }
            }
            const Yk = kk.terrain.atlasSheets.at(Rk);
            if (void 0 === Yk) throw new Error(`the pack has no atlas sheet ${Rk}`);
            const Qk = Lk(Yk, rk);
            if (null === Qk) throw new Error(`the pack's atlas sheet ${Rk} isn't a pack file`);
            return (0, ck.n)(Qk)
          })(jk)
        }
      }
    }
    const bk = new WeakMap;

    function Bk(kk, Rk) {
      if (null === kk) return null;
      let jk = bk.get(kk);
      void 0 === jk && (jk = {}, bk.set(kk, jk));
      const rk = jk[Rk];
      if (void 0 !== rk) return rk;
      const {
        armourAtlasUrl: Yk,
        texture: Qk,
        model: wk
      } = kk, Tk = {
        armourAtlasUrl: () => Lk(Yk, Rk),
        textureUrl: kk => Lk(Qk(kk), Rk),
        modelUrl: kk => Lk(wk(kk), Rk)
      };
      return jk[Rk] = Tk, Tk
    }
    class Ik {
      constructor(kk) {
        this.host = kk, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (kk, Rk, rk) => {
          const {
            backend: Yk
          } = this.host, Qk = Ak(Yk);
          if ("webgl1" !== Yk) return Qk;
          const [wk, Tk] = await Promise.all([jk.e(10).then((() => jk(39373))), null !== (kk = null === (Rk = (rk = this.host).maxTextureSize) || void 0 === Rk ? void 0 : Rk.call(rk)) && void 0 !== kk ? kk : null]);
          return Ek(Qk, wk.imagesPerAtlas.length * Math.max(0, ...wk.imagesPerAtlas), Tk)
        })().catch((kk => {
          throw this.maxWidth = null, kk
        })), this.maxWidth
      }
      files() {
        return Bk(this.assets, this.owner)
      }
      start() {
        let kk = null;
        const Rk = this.host.feed.subscribe((Rk => {
          const jk = ++this.latest,
            rk = null !== Rk.gameSource ? "game" : null !== kk && null !== kk.gameSource ? "join" : "page";
          kk = Rk, this.host.settling(), this.assetsFor(Rk).then((kk => this.apply(jk, kk, Rk, rk).catch((kk => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", kk)
          }))), (kk => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", kk), this.settled(jk, Rk, null, {
              error: kk,
              source: rk
            })
          }))
        }));
        return () => {
          Rk(), this.latest++, this.ended = !0
        }
      }
      async apply(kk, Rk, jk, rk) {
        const {
          host: Yk
        } = this;
        if (kk !== this.latest || Yk.stopped()) return;
        const Qk = (0, Tk.n)(jk);
        if (this.texturesIn(Rk, Qk) && 0 === this.swapping) return void this.settled(kk, jk, Bk(Rk, Qk));
        let wk;
        this.swapping++;
        let yk = null;
        try {
          wk = await Yk.terrain.swap((kk => {
            var Rk;
            Yk.warn(`texture pack texture ${null!==(Rk=kk.name)&&void 0!==Rk?Rk:"(all)"} failed`, kk.error), null !== kk.name && null === (0, ck.j)(kk.name) || (yk = kk.error)
          }), (async () => Yk.sourcesOf ? Yk.sourcesOf(Rk) : null === Rk ? (0, ck.m)() : Dk(Rk, await this.maxLayerWidth(), Qk)), {
            wholeAtlas: null !== Rk,
            wanted: () => kk === this.latest
          })
        } catch (Uk) {
          return Yk.warn("the texture pack's swap failed: the textures in stay", Uk), void this.settled(kk, jk, null, {
            error: Uk,
            source: rk
          })
        } finally {
          this.swapping--
        }
        if (!0 !== wk || this.ended) this.settled(kk, jk, null, {
          error: yk,
          source: rk
        });
        else {
          Yk.landed(), this.assets = Rk, this.owner = Qk;
          try {
            Yk.packSwapped()
          } finally {
            this.settled(kk, jk, this.files())
          }
        }
      }
      async assetsFor(kk) {
        var Rk;
        return (null !== (Rk = this.host.assetsOf) && void 0 !== Rk ? Rk : yk.g)(kk, await this.maxLayerWidth())
      }
      texturesIn(kk, Rk) {
        return kk === this.assets && (null === kk || Rk === this.owner)
      }
      settled(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        kk !== this.latest || this.ended || this.host.stopped() || this.host.settled(Rk, jk, rk)
      }
    }
  },
  56345: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      followPagePackFiles: () => Qk
    });
    var rk = jk(56335),
      Yk = jk(56343);

    function Qk(kk, Rk, jk, Qk, wk) {
      let Tk, ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk => (0, Yk.g)(kk, (0, rk.deviceMaxLayerWidth)(jk)),
        yk = 0,
        Uk = null;
      const Ak = () => {
          if (null === Uk || null !== Uk.gameSource && !Rk.showsPage()) return;
          const jk = null === Uk.gameSource ? Uk : kk.playerState();
          if (jk.pack === Tk) return;
          Tk = jk.pack;
          const Yk = ++yk;
          ck(jk).then((kk => {
            Yk === yk && Qk((0, rk.packFilesOf)(kk, "player"))
          }), (kk => {
            Yk === yk && (Tk = void 0), wk("the texture pack's files couldn't be had for the previews: the files in stay", kk)
          }))
        },
        Ck = kk.subscribe((kk => {
          Uk = kk, Ak()
        })),
        Ek = kk.onPlayerPackChange(Ak),
        Gk = Rk.onPageShown(Ak);
      return () => {
        Ck(), Ek(), Gk(), yk++
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);