export const id = 60;
export const ids = [60];
export const modules = {
  55792: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      MAX_LAYER_WIDTH: () => pY,
      PackTextures: () => DY,
      deviceMaxLayerWidth: () => ZY,
      layerWidthFor: () => oY,
      packFileUrl: () => FY,
      packFilesOf: () => eY,
      packTerrainSources: () => xY,
      webgl1GridColumns: () => fY,
      webgl1LayerWidth: () => CY
    });
    var lY = bY(6534),
      HY = bY(2989),
      vY = bY(41006),
      qY = bY(41207),
      BY = bY(55797),
      VY = bY(41200),
      yY = bY(55800);
    const pY = {
      webgpu: 128,
      webgl: 128,
      webgl1: 64
    };

    function ZY(YY) {
      return (0, HY.c)() || (0, lY.i)() ? Math.min(pY[YY], 64) : pY[YY]
    }

    function fY(YY) {
      const QY = Math.ceil(Math.log2(Math.max(1, YY)));
      return 2 ** Math.ceil(QY / 2)
    }

    function CY(YY, QY, bY) {
      const lY = null !== bY && bY > 0 ? bY : vY.d.limits.MAX_TEXTURE_SIZE;
      return oY(Math.max(1, Math.floor(lY / fY(QY))), YY)
    }

    function oY(YY, QY) {
      let bY = 1;
      for (; 2 * bY <= Math.min(YY, QY);) bY *= 2;
      return bY
    }

    function FY(YY, QY) {
      return "string" !== typeof YY || "" === YY ? null : "player" === QY || (0, BY.d)(YY) ? YY : null
    }
    async function xY(YY, QY, lY) {
      const HY = await bY.e(10).then((() => bY(38768))),
        {
          sheetLayout: vY,
          sheetWidth: BY
        } = YY;
      if (BY > QY) throw new Error(`the pack's atlas is ${BY} px wide, not within ${QY} px`);
      if (!(vY.length === HY.imagesPerAtlas.length && vY.every(((YY, QY) => YY === HY.imagesPerAtlas[QY])))) {
        const YY = `the pack's atlas is sheets of ${vY.join(", ")} layers, the built atlas's ${HY.imagesPerAtlas.join(", ")}: run npm run buildAtlas`;
        if (vY.length < HY.imagesPerAtlas.length) throw new Error(YY);
        console.warn(YY)
      }
      return {
        atlasSheets: [],
        heldUntil: YY.heldUntil,
        texture: QY => {
          var bY, vY, BY;
          return null !== (bY = null !== (vY = null !== (BY = FY(YY.terrain.texture(QY), lY)) && void 0 !== BY ? BY : HY.animatedBlockTextures[QY]) && void 0 !== vY ? vY : HY.rotatedBlockTextures[QY]) && void 0 !== bY ? bY : function(YY, QY, bY) {
            var lY, HY;
            const vY = null !== (lY = qY.b[YY]) && void 0 !== lY ? lY : null;
            return null === vY ? null : null !== (HY = FY(QY.texture(YY), bY)) && void 0 !== HY ? HY : vY
          }(QY, YY, lY)
        },
        decoded: QY => {
          const bY = (0, VY.g)(QY);
          return null === bY ? null : (async QY => {
            const bY = YY.sheetPixels.at(QY);
            if (bY) {
              YY.sheetPixels[QY] = null;
              const lY = BY > 0 ? bY.byteLength / (4 * BY) : 0;
              return {
                width: BY,
                height: lY,
                pixels: new Uint8Array(bY.buffer, bY.byteOffset, bY.byteLength)
              }
            }
            const HY = YY.terrain.atlasSheets.at(QY);
            if (void 0 === HY) throw new Error(`the pack has no atlas sheet ${QY}`);
            const vY = FY(HY, lY);
            if (null === vY) throw new Error(`the pack's atlas sheet ${QY} isn't a pack file`);
            return (0, VY.l)(vY)
          })(bY)
        }
      }
    }
    const KY = new WeakMap;

    function eY(YY, QY) {
      if (null === YY) return null;
      let bY = KY.get(YY);
      void 0 === bY && (bY = {}, KY.set(YY, bY));
      const lY = bY[QY];
      if (void 0 !== lY) return lY;
      const {
        armourAtlasUrl: HY,
        texture: vY,
        model: qY
      } = YY, BY = {
        armourAtlasUrl: () => FY(HY, QY),
        textureUrl: YY => FY(vY(YY), QY),
        modelUrl: YY => FY(qY(YY), QY)
      };
      return bY[QY] = BY, BY
    }
    class DY {
      constructor(YY) {
        this.host = YY, this.assets = null, this.owner = "player", this.latest = 0, this.swapping = 0, this.ended = !1, this.maxWidth = null
      }
      maxLayerWidth() {
        return this.maxWidth ??= (async (YY, QY, lY) => {
          const {
            backend: HY
          } = this.host, vY = ZY(HY);
          if ("webgl1" !== HY) return vY;
          const [qY, BY] = await Promise.all([bY.e(10).then((() => bY(38768))), null !== (YY = null === (QY = (lY = this.host).maxTextureSize) || void 0 === QY ? void 0 : QY.call(lY)) && void 0 !== YY ? YY : null]);
          return CY(vY, qY.imagesPerAtlas.length * Math.max(0, ...qY.imagesPerAtlas), BY)
        })().catch((YY => {
          throw this.maxWidth = null, YY
        })), this.maxWidth
      }
      files() {
        return eY(this.assets, this.owner)
      }
      start() {
        let YY = null;
        const QY = this.host.feed.subscribe((QY => {
          const bY = ++this.latest,
            lY = null !== QY.gameSource ? "game" : null !== YY && null !== YY.gameSource ? "join" : "page";
          YY = QY, this.host.settling(), this.assetsFor(QY).then((YY => this.apply(bY, YY, QY, lY).catch((YY => {
            this.host.warn("the texture pack landed, but reloading what it overrides failed", YY)
          }))), (YY => {
            this.host.warn("the texture pack's atlas couldn't be generated: the textures in stay", YY), this.settled(bY, QY, null, {
              error: YY,
              source: lY
            })
          }))
        }));
        return () => {
          QY(), this.latest++, this.ended = !0
        }
      }
      async apply(YY, QY, bY, lY) {
        const {
          host: HY
        } = this;
        if (YY !== this.latest || HY.stopped()) return;
        const vY = (0, BY.m)(bY);
        if (this.texturesIn(QY, vY) && 0 === this.swapping) return void this.settled(YY, bY, eY(QY, vY));
        let qY;
        this.swapping++;
        let yY = null;
        try {
          qY = await HY.terrain.swap((YY => {
            var QY;
            HY.warn(`texture pack texture ${null!==(QY=YY.name)&&void 0!==QY?QY:"(all)"} failed`, YY.error), null !== YY.name && null === (0, VY.g)(YY.name) || (yY = YY.error)
          }), (async () => HY.sourcesOf ? HY.sourcesOf(QY) : null === QY ? (0, VY.i)() : xY(QY, await this.maxLayerWidth(), vY)), {
            wholeAtlas: null !== QY,
            wanted: () => YY === this.latest
          })
        } catch (pY) {
          return HY.warn("the texture pack's swap failed: the textures in stay", pY), void this.settled(YY, bY, null, {
            error: pY,
            source: lY
          })
        } finally {
          this.swapping--
        }
        if (!0 !== qY || this.ended) this.settled(YY, bY, null, {
          error: yY,
          source: lY
        });
        else {
          HY.landed(), this.assets = QY, this.owner = vY;
          try {
            HY.packSwapped()
          } finally {
            this.settled(YY, bY, this.files())
          }
        }
      }
      async assetsFor(YY) {
        var QY;
        return (null !== (QY = this.host.assetsOf) && void 0 !== QY ? QY : yY.k)(YY, await this.maxLayerWidth())
      }
      texturesIn(YY, QY) {
        return YY === this.assets && (null === YY || QY === this.owner)
      }
      settled(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        YY !== this.latest || this.ended || this.host.stopped() || this.host.settled(QY, bY, lY)
      }
    }
  },
  55804: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      followPagePackFiles: () => vY
    });
    var lY = bY(55792),
      HY = bY(55800);

    function vY(YY, QY, bY, vY, qY) {
      let BY, VY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : YY => (0, HY.k)(YY, (0, lY.deviceMaxLayerWidth)(bY)),
        yY = 0,
        pY = null;
      const ZY = () => {
          if (null === pY || null !== pY.gameSource && !QY.showsPage()) return;
          const bY = null === pY.gameSource ? pY : YY.playerState();
          if (bY.pack === BY) return;
          BY = bY.pack;
          const HY = ++yY;
          VY(bY).then((YY => {
            HY === yY && vY((0, lY.packFilesOf)(YY, "player"))
          }), (YY => {
            HY === yY && (BY = void 0), qY("the texture pack's files couldn't be had for the previews: the files in stay", YY)
          }))
        },
        fY = YY.subscribe((YY => {
          pY = YY, ZY()
        })),
        CY = YY.onPlayerPackChange(ZY),
        oY = QY.onPageShown(ZY);
      return () => {
        fY(), CY(), oY(), yY++
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);