export const id = 59;
export const ids = [59];
export const modules = {
  58830: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      MAX_LAYER_WIDTH: () => fN,
      PackTextures: () => XN,
      deviceMaxLayerWidth: () => rN,
      layerWidthFor: () => BN,
      packFileUrl: () => jN,
      packFilesOf: () => RN,
      packTerrainSources: () => TN,
      webgl1GridColumns: () => dN,
      webgl1LayerWidth: () => LN
    });
    var tN = eN(6321),
      ON = eN(2883),
      VN = eN(39935),
      uN = eN(40160),
      KN = eN(58835),
      HN = eN(40154),
      FN = eN(58839);
    const fN = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function rN(NN) {
      return (0, ON.e)() || (0, tN.l)() ? Math.min(fN[NN], 64) : fN[NN]
    }

    function dN(NN) {
      const nN = Math.ceil(Math.log2(Math.max(1, NN)));
      return 2 ** Math.ceil(nN / 2)
    }

    function LN(NN, nN, eN) {
      const tN = null !== eN && eN > 0 ? eN : VN.d.limits.MAX_TEXTURE_SIZE;
      return BN(Math.max(1, Math.floor(tN / dN(nN))), NN)
    }

    function BN(NN, nN) {
      let eN = 1;
      for (; 2 * eN <= Math.min(NN, nN);) eN *= 2;
      return eN
    }

    function jN(NN, nN) {
      return "string" !== typeof NN || "" === NN ? null : "player" === nN || (0, KN.b)(NN) ? NN : null
    }
    async function TN(NN, nN, tN) {
      const ON = await eN.e(268).then((() => eN(37637))),
        {
          sheetLayout: VN,
          sheetWidth: KN
        } = NN;
      if (KN > nN) throw new Error(`the pack's atlas is ${KN} px wide, not within ${nN} px`);
      if (!(VN.length === ON.imagesPerAtlas.length && VN.every(((NN, nN) => NN === ON.imagesPerAtlas[nN])))) {
        const NN = `the pack's atlas is sheets of ${VN.join(", ")} layers, the built atlas's ${ON.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (VN.length < ON.imagesPerAtlas.length) throw new Error(NN);
        console.warn(NN)
      }
      return {
        atlasSheets: [],
        heldUntil: NN.heldUntil,
        texture: nN => {
          var eN, VN, KN;
          return null !== (eN = null !== (VN = null !== (KN = jN(NN.terrain.texture(nN), tN)) && void 0 !== KN ? KN : ON.animatedBlockTextures[nN]) && void 0 !== VN ? VN : ON.rotatedBlockTextures[nN]) && void 0 !== eN ? eN : function(NN, nN, eN) {
            var tN, ON;
            const VN = null !== (tN = uN.b[NN]) && void 0 !== tN ? tN : null;
            return null === VN ? null : null !== (ON = jN(nN.texture(NN), eN)) && void 0 !== ON ? ON : VN
          }(nN, NN, tN)
        },
        decoded: nN => {
          const eN = (0, HN.d)(nN);
          return null === eN ? null : (async nN => {
            const eN = NN.sheetPixels.at(nN);
            if (eN) {
              NN.sheetPixels[nN] = null;
              const tN = KN > 0 ? eN.byteLength / (4 * KN) : 0;
              return {
                width: KN,
                height: tN,
                pixels: new Uint8Array(eN.buffer, eN.byteOffset, eN.byteLength)
              }
            }
            const ON = NN.terrain.atlasSheets.at(nN);
            if (void 0 === ON) throw new Error(`the pack has no atlas sheet ${nN}`);
            const VN = jN(ON, tN);
            if (null === VN) throw new Error(`the pack's atlas sheet ${nN} isn't a pack file`);
            return (0, HN.k)(VN)
          })(eN)
        }
      }
    }
    const hN = new WeakMap;

    function RN(NN, nN) {
      if (null === NN) return null;
      let eN = hN.get(NN);
      void 0 === eN && (eN = {}, hN.set(NN, eN));
      const tN = eN[nN];
      if (void 0 !== tN) return tN;
      const {
        armourAtlasUrl: ON,
        texture: VN,
        model: uN
      } = NN, KN = {
        armourAtlasUrl: () => jN(ON, nN),
        textureUrl: NN => jN(VN(NN), nN),
        modelUrl: NN => jN(uN(NN), nN)
      };
      return eN[nN] = KN, KN
    }
    class XN {
      constructor(NN) {
        this.host = NN, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (NN, nN, tN) => {
          const {
            backend: ON
          } = this.host, VN = rN(ON);
          if ("webgl1" !== ON) return VN;
          const [uN, KN] = await Promise.all([eN.e(268).then((() => eN(37637))), null !== (NN = null === (nN = (tN = this.host).maxTextureSize) || void 0 === nN ? void 0 : nN.call(tN)) && void 0 !== NN ? NN : null]);
          return LN(VN, uN.imagesPerAtlas.length * Math.max(0, ...uN.imagesPerAtlas), KN)
        })().catch((NN => {
          throw this.maxWidth = null, NN
        })), this.maxWidth
      }
      files() {
        return RN(this.assets, this.owner)
      }
      start() {
        let NN = null;
        const nN = this.host.feed.subscribe((nN => {
          const eN = ++this.latest,
            tN = null !== nN.gameSource ? "game" : null !== NN && null !== NN.gameSource ? "join" : "page";
          NN = nN, this.host.settling(), this.assetsFor(nN).then((NN => this.apply(eN, NN, nN, tN).catch((NN => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", NN)
          }))), (NN => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", NN), this.settled(eN, nN, null, {
              error: NN,
              source: tN
            })
          }))
        }));
        return () => {
          nN(), this.latest++, this.ended = !0
        }
      }
      async apply(NN, nN, eN, tN) {
        const {
          host: ON
        } = this;
        if (NN !== this.latest || ON.stopped()) return;
        const VN = (0, KN.l)(eN);
        if (this.texturesIn(nN, VN) && 0 === this.swapping) return void this.settled(NN, eN, RN(nN, VN));
        let uN;
        this.swapping++;
        let FN = null;
        try {
          uN = await ON.terrain.swap((NN => {
            var nN;
            ON.warn(`texture pack texture ${null!==(nN=NN.name)&&void 0!==nN?nN:"(all)"} failed`, NN.error), null !== NN.name && null === (0, HN.d)(NN.name) || (FN = NN.error)
          }), (async () => ON.sourcesOf ? ON.sourcesOf(nN) : null === nN ? (0, HN.h)() : TN(nN, await this.maxLayerWidth(), VN)), {
            wholeAtlas: null !== nN,
            wanted: () => NN === this.latest
          })
        } catch (fN) {
          return ON.warn("the texture pack's swap failed: the textures in stay", fN), void this.settled(NN, eN, null, {
            error: fN,
            source: tN
          })
        } finally {
          this.swapping--
        }
        if (!0 !== uN || this.ended) this.settled(NN, eN, null, {
          error: FN,
          source: tN
        });
        else {
          ON.landed(), this.assets = nN, this.owner = VN;
          try {
            ON.packSwapped()
          } finally {
            this.settled(NN, eN, this.files())
          }
        }
      }
      async assetsFor(NN) {
        var nN;
        return (null !== (nN = this.host.assetsOf) && void 0 !== nN ? nN : FN.g)(NN, await this.maxLayerWidth())
      }
      texturesIn(NN, nN) {
        return NN === this.assets && (null === NN || nN === this.owner)
      }
      settled(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        NN !== this.latest || this.ended || this.host.stopped() || this.host.settled(nN, eN, tN)
      }
    }
  },
  58846: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      followPagePackFiles: () => VN
    });
    var tN = eN(58830),
      ON = eN(58839);

    function VN(NN, nN, eN, VN, uN) {
      let KN, HN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : NN => (0, ON.g)(NN, (0, tN.deviceMaxLayerWidth)(eN)),
        FN = 0,
        fN = null;
      const rN = () => {
          if (null === fN || null !== fN.gameSource && !nN.showsPage()) return;
          const eN = null === fN.gameSource ? fN : NN.playerState();
          if (eN.pack === KN) return;
          KN = eN.pack;
          const ON = ++FN;
          HN(eN).then((NN => {
            ON === FN && VN((0, tN.packFilesOf)(NN, "player"))
          }), (NN => {
            ON === FN && (KN = void 0), uN("the texture pack's files couldn't be had for the previews: the files in stay", NN)
          }))
        },
        dN = NN.subscribe((NN => {
          fN = NN, rN()
        })),
        LN = NN.onPlayerPackChange(rN),
        BN = nN.onPageShown(rN);
      return () => {
        dN(), LN(), BN(), FN++
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);