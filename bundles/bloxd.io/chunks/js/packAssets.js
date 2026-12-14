export const id = 59;
export const ids = [59, 286];
export const modules = {
  38764: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => FY,
      g: () => oY,
      h: () => KY,
      k: () => qY,
      m: () => BY,
      o: () => vY,
      q: () => xY,
      s: () => fY,
      t: () => CY,
      x: () => VY,
      A: () => ZY
    });
    const lY = 1179937895,
      HY = 1313821514;
    class vY extends Error {
      constructor(YY) {
        super(`GLB refused: it ${YY}`), this.reason = YY, this.name = "GlbRefused"
      }
    }
    class qY extends Error {
      constructor(YY) {
        super(YY), this.name = "GlbError"
      }
    }
    class BY extends qY {
      constructor(YY, QY, bY) {
        super(`fetching ${YY} failed: ${0===QY?bY:`${QY} ${bY}`}`), this.status = QY
      }
    }

    function VY(YY) {
      return Reflect.get(YY, "scene")
    }
    const yY = 5130562,
      pY = "is not a binary glTF 2.0 file";

    function ZY(YY) {
      var QY;
      const bY = YY instanceof Uint8Array ? YY : new Uint8Array(YY),
        qY = function(YY) {
          const QY = new DataView(YY.buffer, YY.byteOffset, YY.byteLength);
          if (YY.byteLength < 20 || QY.getUint32(0, !0) !== lY || 2 !== QY.getUint32(4, !0)) return null;
          const bY = Math.min(QY.getUint32(8, !0), YY.byteLength),
            vY = QY.getUint32(12, !0);
          if (QY.getUint32(16, !0) !== HY || 20 + vY > bY) return null;
          let qY;
          try {
            qY = JSON.parse((new TextDecoder).decode(YY.subarray(20, 20 + vY)))
          } catch {
            return null
          }
          return "object" === typeof qY && null !== qY ? {
            json: qY,
            jsonEnd: 20 + vY,
            length: bY
          } : null
        }(bY);
      if (null === qY) throw new vY(pY);
      const BY = qY.json,
        {
          jsonEnd: VY,
          length: ZY
        } = qY,
        fY = new DataView(bY.buffer, bY.byteOffset, bY.byteLength);
      let CY = -1,
        oY = 0;
      for (let lY = VY; lY < ZY;) {
        if (lY + 8 > ZY) throw new vY(pY);
        const YY = fY.getUint32(lY, !0),
          QY = fY.getUint32(lY + 4, !0);
        if (lY + 8 + YY > ZY || QY === HY || QY === yY && -1 !== CY) throw new vY(pY);
        QY === yY && (CY = lY + 8, oY = YY), lY += 8 + YY
      }
      let FY = null;
      const xY = null === (QY = BY.buffers) || void 0 === QY ? void 0 : QY[0];
      if (-1 !== CY && xY && void 0 === xY.uri) {
        if (!(xY.byteLength >= 0) || xY.byteLength > oY) throw new vY(pY);
        FY = new Uint8Array(bY.buffer, bY.byteOffset + CY, xY.byteLength)
      }
      return {
        json: BY,
        bin: FY,
        fileBytes: bY.byteLength
      }
    }

    function fY(YY) {
      const QY = YY.slice(YY.indexOf(",") + 1),
        bY = Uint8Array.fromBase64;
      if (bY) return bY(QY).buffer;
      const lY = atob(QY),
        HY = new Uint8Array(lY.length);
      for (let vY = 0; vY < lY.length; vY++) HY[vY] = lY.charCodeAt(vY);
      return HY.buffer
    }
    async function CY(YY) {
      if (YY.startsWith("data:")) return fY(YY);
      const QY = await fetch(YY);
      if (!QY.ok) throw new BY(YY, QY.status, QY.statusText);
      try {
        return await QY.arrayBuffer()
      } catch (bY) {
        if (bY instanceof TypeError) throw new BY(YY, 0, `its download was cut off: ${bY.message}`);
        throw bY
      }
    }
    const oY = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      FY = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      xY = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      KY = [
        ["POSITION", "position"],
        ["NORMAL", "normal"],
        ["TANGENT", "tangent"],
        ["TEXCOORD_0", "uv"],
        ["TEXCOORD_1", "uv2"],
        ["TEXCOORD_2", "uv3"],
        ["TEXCOORD_3", "uv4"],
        ["TEXCOORD_4", "uv5"],
        ["TEXCOORD_5", "uv6"],
        ["COLOR_0", "color"]
      ]
  },
  38758: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      packDisplayName: () => FY,
      packModelMessage: () => xY,
      packModelSummary: () => eY,
      refusedPackModels: () => KY
    });
    var lY = bY(38762),
      HY = bY(38764);
    const vY = "DRACO",
      qY = 0,
      BY = 1,
      VY = 0,
      yY = 1,
      pY = 32768;

    function ZY(YY) {
      const QY = new DataView(YY.buffer, YY.byteOffset, YY.byteLength);
      let bY = 0;
      const lY = () => {
          if (bY >= YY.byteLength) throw new RangeError("past the stream");
          return YY[bY++]
        },
        HY = () => {
          if (bY + 4 > YY.byteLength) throw new RangeError("past the stream");
          const lY = QY.getUint32(bY, !0);
          return bY += 4, lY
        },
        ZY = () => {
          let YY = 0;
          for (let QY = 0; QY < 35; QY += 7) {
            const bY = lY();
            if (YY += (127 & bY) * 2 ** QY, 0 === (128 & bY)) return YY
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let YY = 0; YY < vY.length; YY++)
          if (lY() !== vY.charCodeAt(YY)) return null;
        const QY = lY(),
          fY = lY(),
          CY = lY(),
          oY = lY(),
          FY = lY() | lY() << 8;
        if (2 !== QY) return null;
        0 !== (FY & pY) && function(YY, QY, bY) {
          const lY = () => {
              QY(bY())
            },
            HY = () => {
              let bY = 1,
                HY = !0;
              for (; bY > 0;) {
                bY--, HY || lY(), HY = !1;
                const vY = YY();
                for (let bY = 0; bY < vY; bY++) lY(), QY(YY());
                bY += YY()
              }
            },
            vY = YY();
          for (let qY = 0; qY < vY; qY++) YY(), HY();
          HY()
        }(ZY, (QY => {
          if (bY + QY > YY.byteLength) throw new RangeError("past the stream");
          bY += QY
        }), lY);
        const xY = fY < 2 ? HY : ZY;
        if (CY === qY) return {
          faces: 0,
          vertices: HY(),
          minor: fY
        };
        if (CY !== BY) return null;
        if (oY === VY) {
          return {
            faces: xY(),
            vertices: xY(),
            minor: fY
          }
        }
        if (oY !== yY) return null;
        lY(), fY < 2 && ZY();
        const KY = ZY();
        return {
          faces: ZY(),
          vertices: KY,
          minor: fY
        }
      } catch {
        return null
      }
    }

    function fY(YY, QY, bY) {
      var lY, HY;
      if (null === (lY = null === (HY = YY.extensionsUsed) || void 0 === HY ? void 0 : HY.includes("KHR_draco_mesh_compression")) || void 0 === lY || !lY) return null;
      for (const FY of null !== (vY = YY.meshes) && void 0 !== vY ? vY : []) {
        var vY;
        for (const lY of FY.primitives) {
          var qY, BY, VY, yY, pY, fY;
          const HY = null === (qY = lY.extensions) || void 0 === qY ? void 0 : qY.KHR_draco_mesh_compression;
          if ("object" !== typeof HY || null === HY) continue;
          const vY = null === (BY = YY.bufferViews) || void 0 === BY ? void 0 : BY[HY.bufferView];
          if (null === QY || void 0 === vY) return CY;
          const FY = null !== (VY = vY.byteOffset) && void 0 !== VY ? VY : 0,
            xY = ZY(QY.subarray(FY, FY + vY.byteLength));
          if (null === xY && !bY) continue;
          const KY = null !== (yY = YY.accessors) && void 0 !== yY ? yY : [],
            eY = null === (pY = KY[lY.attributes.POSITION]) || void 0 === pY ? void 0 : pY.count,
            DY = void 0 === lY.indices ? 0 : null === (fY = KY[lY.indices]) || void 0 === fY ? void 0 : fY.count;
          if (null === xY || void 0 === eY || void 0 === DY || 3 * xY.faces !== DY || xY.vertices > eY) return CY;
          if (bY && xY.minor < 2) return oY
        }
      }
      return null
    }
    const CY = "has a Draco stream whose counts don't match its accessors",
      oY = "has a Draco stream too old to decode: export it again";

    function FY(YY) {
      var QY;
      return null !== (QY = YY.name) && void 0 !== QY ? QY : YY.fromFolderName || YY.id
    }

    function xY(YY, QY, bY) {
      return `Texture pack "${YY}": model "${QY}" was not loaded because it ${bY}. The default model is used instead.`
    }

    function KY(YY, QY, bY) {
      let {
        strictDraco: vY = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const qY = {};
      for (const [BY, VY] of Object.entries(QY)) {
        let QY;
        if (VY.startsWith("data:")) try {
          const YY = new Uint8Array((0, HY.s)(VY));
          if (QY = (0, lY.d)(YY), null === QY) {
            const {
              json: bY,
              bin: lY
            } = (0, HY.A)(YY);
            QY = fY(bY, lY, vY)
          }
        } catch {
          QY = "is not a binary glTF 2.0 file"
        } else QY = "loads data from outside the file";
        QY && (qY[BY] = QY, bY && console.warn(xY(YY, BY, QY)))
      }
      return qY
    }

    function eY(YY, QY) {
      const bY = Object.keys(QY);
      if (0 === bY.length) return null;
      if (1 === bY.length) return xY(YY, bY[0], QY[bY[0]]);
      const lY = bY.map((YY => `"${YY}" ${QY[YY]}`)).join("; ");
      return `Texture pack "${YY}": ${bY.length} models were not loaded (${lY}). The default models are used instead.`
    }
  },
  66453: (YY, QY, bY) => {
    bY.d(QY, {
      packAssets: () => KY
    });
    var lY = bY(2900),
      HY = bY(2879),
      vY = bY(38758),
      qY = bY(5858),
      BY = bY(5887);

    function VY(YY, QY, bY, lY) {
      const HY = `${(0,qY.b)(YY,QY)}|sheets${bY}`;
      return lY === BY.e ? HY : `${HY}|layers${lY}`
    }
    var yY = bY(5892),
      pY = bY(5829),
      ZY = bY(5818),
      fY = bY(5861);
    var CY = bY(55797);
    const oY = 256;
    let FY = null,
      xY = null;

    function KY(YY) {
      var QY;
      let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BY.e;
      if ((null === (QY = FY) || void 0 === QY ? void 0 : QY.pack) === YY.pack && FY.maxLayerWidth === bY) return FY.assets;
      const KY = (0, CY.h)(YY.pack, (0, CY.m)(YY));
      if (null === KY || !(0, HY.h)(KY)) return Promise.resolve(null);
      const DY = async function(YY, QY, bY) {
        var CY;
        const FY = null !== (CY = YY.textureOverrides) && void 0 !== CY ? CY : {},
          {
            id: KY,
            version: DY
          } = YY.metaData,
          GY = QY && KY !== lY.n.CUSTOM,
          AY = {};
        GY && (xY = AY);
        let LY, mY, PY = GY ? await async function(YY, QY, bY, lY) {
          const HY = VY(YY, QY, bY, BY.e),
            vY = VY(YY, QY, bY, lY),
            yY = await (0, qY.h)((YY => YY === HY || YY === vY));
          return null !== yY && (lY === BY.e || yY.blockAtlasWidth <= lY) ? yY : null
        }(KY, DY, oY, bY): null;
        if (null === PY) {
          const {
            blockMetadata: YY,
            getDefaultTexture: QY,
            textureNameToIndex: vY
          } = await (0, HY.l)(), BY = (0, pY.d)(YY, ((YY, bY) => ({
            url: eY(FY, QY, YY, "block" === bY ? ZY.f.BLOCK : ZY.f.ITEM)
          }))), yY = await
          function(YY, QY, bY, lY, HY, vY) {
            return (0, fY.b)((qY => qY.WasmTextureWorker.generateRequired(YY, QY, bY, lY, HY, vY)))
          }(YY, vY, BY, KY === lY.c, bY, oY), CY = yY.assets;
          PY = {
            ...CY,
            averageColors: {}
          }, LY = yY.averageColors(), GY && (mY = LY.then((async YY => {
            null !== YY && xY === AY && await
            function(YY, QY, bY, lY, HY) {
              return (0, qY.m)(VY(YY, QY, lY, HY), bY)
            }(KY, DY, {
              ...CY,
              averageColors: YY
            }, oY, yY.layerCap)
          })))
        }
        return function(YY, QY) {
          var bY, lY;
          let HY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((BY = YY.averageColors, 0 === Object.keys(null !== BY && void 0 !== BY ? BY : {}).length ? null : YY.averageColors)),
            qY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var BY;
          const VY = null !== (bY = QY.textureOverrides) && void 0 !== bY ? bY : {},
            pY = null !== (lY = QY.modelOverrides) && void 0 !== lY ? lY : {},
            ZY = 0 === Object.keys(pY).length ? {} : (0, vY.refusedPackModels)((0, vY.packDisplayName)(QY.metaData), pY, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: fY,
              rotatedBlockTextures: CY
            } = YY,
            oY = YY => {
              var QY, bY;
              return null !== (QY = null !== (bY = fY[YY]) && void 0 !== bY ? bY : CY[YY]) && void 0 !== QY ? QY : null
            };
          return {
            terrain: {
              atlasSheets: YY.blockAtlasArr,
              texture: oY
            },
            sheetPixels: [...YY.blockAtlasPixels],
            heldUntil: qY,
            sheetLayout: YY.imagesPerAtlas,
            sheetWidth: YY.blockAtlasWidth,
            armourAtlasUrl: YY.armourAtlas,
            texture: YY => {
              var QY, bY;
              return null !== (QY = null !== (bY = oY(YY)) && void 0 !== bY ? bY : (0, yY.e)(VY, YY)) && void 0 !== QY ? QY : null
            },
            model: YY => void 0 === ZY[YY] && pY[YY] || null,
            averageColours: HY
          }
        }(PY, YY, LY, mY)
      }(KY, null === YY.gameSource, bY), GY = {
        pack: YY.pack,
        maxLayerWidth: bY,
        assets: DY
      };
      return FY = GY, DY.catch((() => {
        FY === GY && (FY = null)
      })), DY
    }

    function eY(YY, QY, lY, HY) {
      const vY = (0, yY.d)(YY, lY);
      if (vY) return vY;
      try {
        return QY(lY, HY).url
      } catch {
        return bY(5936)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);