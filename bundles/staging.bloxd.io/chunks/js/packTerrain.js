export const id = 54;
export const ids = [54];
export const modules = {
  55049: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      MAX_LAYER_WIDTH: () => Jt,
      PackTextures: () => Rt,
      deviceMaxLayerWidth: () => Vt,
      layerWidthFor: () => Tt,
      packFileUrl: () => nt,
      packFilesOf: () => it,
      packTerrainSources: () => ot,
      webgl1GridColumns: () => pt,
      webgl1LayerWidth: () => It
    });
    var dt = bt(5114),
      qt = bt(4022),
      Kt = bt(42554),
      Wt = bt(42686),
      Dt = bt(55054),
      Qt = bt(42678),
      Ct = bt(55057);
    const Jt = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function Vt(tt) {
      return (0, qt.d)() || (0, dt.o)() ? Math.min(Jt[tt], 64) : Jt[tt]
    }

    function pt(tt) {
      const jt = Math.ceil(Math.log2(Math.max(1, tt)));
      return 2 ** Math.ceil(jt / 2)
    }

    function It(tt, jt, bt) {
      const dt = null !== bt && bt > 0 ? bt : Kt.d.limits.MAX_TEXTURE_SIZE;
      return Tt(Math.max(1, Math.floor(dt / pt(jt))), tt)
    }

    function Tt(tt, jt) {
      let bt = 1;
      for (; 2 * bt <= Math.min(tt, jt);) bt *= 2;
      return bt
    }

    function nt(tt, jt) {
      return "string" !== typeof tt || "" === tt ? null : "player" === jt || (0, Dt.e)(tt) ? tt : null
    }
    async function ot(tt, jt, dt) {
      const qt = await bt.e(235).then((() => bt(35575))),
        {
          sheetLayout: Kt,
          sheetWidth: Dt
        } = tt;
      if (Dt > jt) throw new Error(`the pack's atlas is ${Dt} px wide, not within ${jt} px`);
      if (!(Kt.length === qt.imagesPerAtlas.length && Kt.every(((tt, jt) => tt === qt.imagesPerAtlas[jt])))) {
        const tt = `the pack's atlas is sheets of ${Kt.join(", ")} layers, the built atlas's ${qt.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (Kt.length < qt.imagesPerAtlas.length) throw new Error(tt);
        console.warn(tt)
      }
      return {
        atlasSheets: [],
        heldUntil: tt.heldUntil,
        texture: jt => {
          var bt, Kt, Dt;
          return null !== (bt = null !== (Kt = null !== (Dt = nt(tt.terrain.texture(jt), dt)) && void 0 !== Dt ? Dt : qt.animatedBlockTextures[jt]) && void 0 !== Kt ? Kt : qt.rotatedBlockTextures[jt]) && void 0 !== bt ? bt : function(tt, jt, bt) {
            var dt, qt;
            const Kt = null !== (dt = Wt.d[tt]) && void 0 !== dt ? dt : null;
            return null === Kt ? null : null !== (qt = nt(jt.texture(tt), bt)) && void 0 !== qt ? qt : Kt
          }(jt, tt, dt)
        },
        decoded: jt => {
          const bt = (0, Qt.h)(jt);
          return null === bt ? null : (async jt => {
            const bt = tt.sheetPixels.at(jt);
            if (bt) {
              tt.sheetPixels[jt] = null;
              const dt = Dt > 0 ? bt.byteLength / (4 * Dt) : 0;
              return {
                width: Dt,
                height: dt,
                pixels: new Uint8Array(bt.buffer, bt.byteOffset, bt.byteLength)
              }
            }
            const qt = tt.terrain.atlasSheets.at(jt);
            if (void 0 === qt) throw new Error(`the pack has no atlas sheet ${jt}`);
            const Kt = nt(qt, dt);
            if (null === Kt) throw new Error(`the pack's atlas sheet ${jt} isn't a pack file`);
            return (0, Qt.l)(Kt)
          })(bt)
        }
      }
    }
    const rt = new WeakMap;

    function it(tt, jt) {
      if (null === tt) return null;
      let bt = rt.get(tt);
      void 0 === bt && (bt = {}, rt.set(tt, bt));
      const dt = bt[jt];
      if (void 0 !== dt) return dt;
      const {
        armourAtlasUrl: qt,
        texture: Kt,
        model: Wt
      } = tt, Dt = {
        armourAtlasUrl: () => nt(qt, jt),
        textureUrl: tt => nt(Kt(tt), jt),
        modelUrl: tt => nt(Wt(tt), jt)
      };
      return bt[jt] = Dt, Dt
    }
    class Rt {
      constructor(tt) {
        this.host = tt, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (tt, jt, dt) => {
          const {
            backend: qt
          } = this.host, Kt = Vt(qt);
          if ("webgl1" !== qt) return Kt;
          const [Wt, Dt] = await Promise.all([bt.e(235).then((() => bt(35575))), null !== (tt = null === (jt = (dt = this.host).maxTextureSize) || void 0 === jt ? void 0 : jt.call(dt)) && void 0 !== tt ? tt : null]);
          return It(Kt, Wt.imagesPerAtlas.length * Math.max(0, ...Wt.imagesPerAtlas), Dt)
        })().catch((tt => {
          throw this.maxWidth = null, tt
        })), this.maxWidth
      }
      files() {
        return it(this.assets, this.owner)
      }
      start() {
        let tt = null;
        const jt = this.host.feed.subscribe((jt => {
          const bt = ++this.latest,
            dt = null !== jt.gameSource ? "game" : null !== tt && null !== tt.gameSource ? "join" : "page";
          tt = jt, this.host.settling(), this.assetsFor(jt).then((tt => this.apply(bt, tt, jt, dt).catch((tt => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", tt)
          }))), (tt => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", tt), this.settled(bt, jt, null, {
              error: tt,
              source: dt
            })
          }))
        }));
        return () => {
          jt(), this.latest++, this.ended = !0
        }
      }
      async apply(tt, jt, bt, dt) {
        const {
          host: qt
        } = this;
        if (tt !== this.latest || qt.stopped()) return;
        const Kt = (0, Dt.m)(bt);
        if (this.texturesIn(jt, Kt) && 0 === this.swapping) return void this.settled(tt, bt, it(jt, Kt));
        let Wt;
        this.swapping++;
        let Ct = null;
        try {
          Wt = await qt.terrain.swap((tt => {
            var jt;
            qt.warn(`texture pack texture ${null!==(jt=tt.name)&&void 0!==jt?jt:"(all)"} failed`, tt.error), null !== tt.name && null === (0, Qt.h)(tt.name) || (Ct = tt.error)
          }), (async () => qt.sourcesOf ? qt.sourcesOf(jt) : null === jt ? (0, Qt.i)() : ot(jt, await this.maxLayerWidth(), Kt)), {
            wholeAtlas: null !== jt,
            wanted: () => tt === this.latest
          })
        } catch (Jt) {
          return qt.warn("the texture pack's swap failed: the textures in stay", Jt), void this.settled(tt, bt, null, {
            error: Jt,
            source: dt
          })
        } finally {
          this.swapping--
        }
        if (!0 !== Wt || this.ended) this.settled(tt, bt, null, {
          error: Ct,
          source: dt
        });
        else {
          qt.landed(), this.assets = jt, this.owner = Kt;
          try {
            qt.packSwapped()
          } finally {
            this.settled(tt, bt, this.files())
          }
        }
      }
      async assetsFor(tt) {
        var jt;
        return (null !== (jt = this.host.assetsOf) && void 0 !== jt ? jt : Ct.j)(tt, await this.maxLayerWidth())
      }
      texturesIn(tt, jt) {
        return tt === this.assets && (null === tt || jt === this.owner)
      }
      settled(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        tt !== this.latest || this.ended || this.host.stopped() || this.host.settled(jt, bt, dt)
      }
    }
  },
  55061: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      followPagePackFiles: () => Kt
    });
    var dt = bt(55049),
      qt = bt(55057);

    function Kt(tt, jt, bt, Kt, Wt) {
      let Dt, Qt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt => (0, qt.j)(tt, (0, dt.deviceMaxLayerWidth)(bt)),
        Ct = 0,
        Jt = null;
      const Vt = () => {
          if (null === Jt || null !== Jt.gameSource && !jt.showsPage()) return;
          const bt = null === Jt.gameSource ? Jt : tt.playerState();
          if (bt.pack === Dt) return;
          Dt = bt.pack;
          const qt = ++Ct;
          Qt(bt).then((tt => {
            qt === Ct && Kt((0, dt.packFilesOf)(tt, "player"))
          }), (tt => {
            qt === Ct && (Dt = void 0), Wt("the texture pack's files couldn't be had for the previews: the files in stay", tt)
          }))
        },
        pt = tt.subscribe((tt => {
          Jt = tt, Vt()
        })),
        It = tt.onPlayerPackChange(Vt),
        Tt = jt.onPageShown(Vt);
      return () => {
        pt(), It(), Tt(), Ct++
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);