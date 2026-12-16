export const id = 65;
export const ids = [65];
export const modules = {
  56427: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      MAX_LAYER_WIDTH: () => Kw,
      PackTextures: () => nw,
      deviceMaxLayerWidth: () => tw,
      layerWidthFor: () => hw,
      packFileUrl: () => Ew,
      packFilesOf: () => Ww,
      packTerrainSources: () => Zw,
      webgl1GridColumns: () => ew,
      webgl1LayerWidth: () => Qw
    });
    var Fw = Uw(6829),
      Dw = Uw(3135),
      uw = Uw(41306),
      jw = Uw(41552),
      pw = Uw(56436),
      ow = Uw(41545),
      Lw = Uw(56444);
    const Kw = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function tw(ww) {
      return (0, Dw.b)() || (0, Fw.j)() ? Math.min(Kw[ww], 64) : Kw[ww]
    }

    function ew(ww) {
      const Pw = Math.ceil(Math.log2(Math.max(1, ww)));
      return 2 ** Math.ceil(Pw / 2)
    }

    function Qw(ww, Pw, Uw) {
      const Fw = null !== Uw && Uw > 0 ? Uw : uw.e.limits.MAX_TEXTURE_SIZE;
      return hw(Math.max(1, Math.floor(Fw / ew(Pw))), ww)
    }

    function hw(ww, Pw) {
      let Uw = 1;
      for (; 2 * Uw <= Math.min(ww, Pw);) Uw *= 2;
      return Uw
    }

    function Ew(ww, Pw) {
      return "string" !== typeof ww || "" === ww ? null : "player" === Pw || (0, pw.e)(ww) ? ww : null
    }
    async function Zw(ww, Pw, Fw) {
      const Dw = await Uw.e(10).then((() => Uw(39122))),
        {
          sheetLayout: uw,
          sheetWidth: pw
        } = ww;
      if (pw > Pw) throw new Error(`the pack's atlas is ${pw} px wide, not within ${Pw} px`);
      if (!(uw.length === Dw.imagesPerAtlas.length && uw.every(((ww, Pw) => ww === Dw.imagesPerAtlas[Pw])))) {
        const ww = `the pack's atlas is sheets of ${uw.join(", ")} layers, the built atlas's ${Dw.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (uw.length < Dw.imagesPerAtlas.length) throw new Error(ww);
        console.warn(ww)
      }
      return {
        atlasSheets: [],
        heldUntil: ww.heldUntil,
        texture: Pw => {
          var Uw, uw, pw;
          return null !== (Uw = null !== (uw = null !== (pw = Ew(ww.terrain.texture(Pw), Fw)) && void 0 !== pw ? pw : Dw.animatedBlockTextures[Pw]) && void 0 !== uw ? uw : Dw.rotatedBlockTextures[Pw]) && void 0 !== Uw ? Uw : function(ww, Pw, Uw) {
            var Fw, Dw;
            const uw = null !== (Fw = jw.c[ww]) && void 0 !== Fw ? Fw : null;
            return null === uw ? null : null !== (Dw = Ew(Pw.texture(ww), Uw)) && void 0 !== Dw ? Dw : uw
          }(Pw, ww, Fw)
        },
        decoded: Pw => {
          const Uw = (0, ow.k)(Pw);
          return null === Uw ? null : (async Pw => {
            const Uw = ww.sheetPixels.at(Pw);
            if (Uw) {
              ww.sheetPixels[Pw] = null;
              const Fw = pw > 0 ? Uw.byteLength / (4 * pw) : 0;
              return {
                width: pw,
                height: Fw,
                pixels: new Uint8Array(Uw.buffer, Uw.byteOffset, Uw.byteLength)
              }
            }
            const Dw = ww.terrain.atlasSheets.at(Pw);
            if (void 0 === Dw) throw new Error(`the pack has no atlas sheet ${Pw}`);
            const uw = Ew(Dw, Fw);
            if (null === uw) throw new Error(`the pack's atlas sheet ${Pw} isn't a pack file`);
            return (0, ow.o)(uw)
          })(Uw)
        }
      }
    }
    const gw = new WeakMap;

    function Ww(ww, Pw) {
      if (null === ww) return null;
      let Uw = gw.get(ww);
      void 0 === Uw && (Uw = {}, gw.set(ww, Uw));
      const Fw = Uw[Pw];
      if (void 0 !== Fw) return Fw;
      const {
        armourAtlasUrl: Dw,
        texture: uw,
        model: jw
      } = ww, pw = {
        armourAtlasUrl: () => Ew(Dw, Pw),
        textureUrl: ww => Ew(uw(ww), Pw),
        modelUrl: ww => Ew(jw(ww), Pw)
      };
      return Uw[Pw] = pw, pw
    }
    class nw {
      constructor(ww) {
        this.host = ww, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (ww, Pw, Fw) => {
          const {
            backend: Dw
          } = this.host, uw = tw(Dw);
          if ("webgl1" !== Dw) return uw;
          const [jw, pw] = await Promise.all([Uw.e(10).then((() => Uw(39122))), null !== (ww = null === (Pw = (Fw = this.host).maxTextureSize) || void 0 === Pw ? void 0 : Pw.call(Fw)) && void 0 !== ww ? ww : null]);
          return Qw(uw, jw.imagesPerAtlas.length * Math.max(0, ...jw.imagesPerAtlas), pw)
        })().catch((ww => {
          throw this.maxWidth = null, ww
        })), this.maxWidth
      }
      files() {
        return Ww(this.assets, this.owner)
      }
      start() {
        let ww = null;
        const Pw = this.host.feed.subscribe((Pw => {
          const Uw = ++this.latest,
            Fw = null !== Pw.gameSource ? "game" : null !== ww && null !== ww.gameSource ? "join" : "page";
          ww = Pw, this.host.settling(), this.assetsFor(Pw).then((ww => this.apply(Uw, ww, Pw, Fw).catch((ww => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", ww)
          }))), (ww => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", ww), this.settled(Uw, Pw, null, {
              error: ww,
              source: Fw
            })
          }))
        }));
        return () => {
          Pw(), this.latest++, this.ended = !0
        }
      }
      async apply(ww, Pw, Uw, Fw) {
        const {
          host: Dw
        } = this;
        if (ww !== this.latest || Dw.stopped()) return;
        const uw = (0, pw.k)(Uw);
        if (this.texturesIn(Pw, uw) && 0 === this.swapping) return void this.settled(ww, Uw, Ww(Pw, uw));
        let jw;
        this.swapping++;
        let Lw = null;
        try {
          jw = await Dw.terrain.swap((ww => {
            var Pw;
            Dw.warn(`texture pack texture ${null!==(Pw=ww.name)&&void 0!==Pw?Pw:"(all)"} failed`, ww.error), null !== ww.name && null === (0, ow.k)(ww.name) || (Lw = ww.error)
          }), (async () => Dw.sourcesOf ? Dw.sourcesOf(Pw) : null === Pw ? (0, ow.n)() : Zw(Pw, await this.maxLayerWidth(), uw)), {
            wholeAtlas: null !== Pw,
            wanted: () => ww === this.latest
          })
        } catch (Kw) {
          return Dw.warn("the texture pack's swap failed: the textures in stay", Kw), void this.settled(ww, Uw, null, {
            error: Kw,
            source: Fw
          })
        } finally {
          this.swapping--
        }
        if (!0 !== jw || this.ended) this.settled(ww, Uw, null, {
          error: Lw,
          source: Fw
        });
        else {
          Dw.landed(), this.assets = Pw, this.owner = uw;
          try {
            Dw.packSwapped()
          } finally {
            this.settled(ww, Uw, this.files())
          }
        }
      }
      async assetsFor(ww) {
        var Pw;
        return (null !== (Pw = this.host.assetsOf) && void 0 !== Pw ? Pw : Lw.i)(ww, await this.maxLayerWidth())
      }
      texturesIn(ww, Pw) {
        return ww === this.assets && (null === ww || Pw === this.owner)
      }
      settled(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ww !== this.latest || this.ended || this.host.stopped() || this.host.settled(Pw, Uw, Fw)
      }
    }
  },
  56452: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      followPagePackFiles: () => uw
    });
    var Fw = Uw(56427),
      Dw = Uw(56444);

    function uw(ww, Pw, Uw, uw, jw) {
      let pw, ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ww => (0, Dw.i)(ww, (0, Fw.deviceMaxLayerWidth)(Uw)),
        Lw = 0,
        Kw = null;
      const tw = () => {
          if (null === Kw || null !== Kw.gameSource && !Pw.showsPage()) return;
          const Uw = null === Kw.gameSource ? Kw : ww.playerState();
          if (Uw.pack === pw) return;
          pw = Uw.pack;
          const Dw = ++Lw;
          ow(Uw).then((ww => {
            Dw === Lw && uw((0, Fw.packFilesOf)(ww, "player"))
          }), (ww => {
            Dw === Lw && (pw = void 0), jw("the texture pack's files couldn't be had for the previews: the files in stay", ww)
          }))
        },
        ew = ww.subscribe((ww => {
          Kw = ww, tw()
        })),
        Qw = ww.onPlayerPackChange(tw),
        hw = Pw.onPageShown(tw);
      return () => {
        ew(), Qw(), hw(), Lw++
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);