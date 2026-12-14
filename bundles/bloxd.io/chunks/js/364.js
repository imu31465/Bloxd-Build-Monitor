export const id = 364;
export const ids = [364];
export const modules = {
  55326: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      _BasisTextureLoader: () => eY
    });
    var lY, HY = bY(42706),
      vY = bY(42441),
      qY = bY(44742),
      BY = bY(42414);

    function VY() {
      const YY = 0,
        QY = 1,
        bY = 2,
        lY = 3,
        HY = 6,
        vY = 8,
        qY = 9,
        BY = 10,
        VY = 14;
      let yY = null;

      function pY(YY, QY, bY, lY, HY) {
        const vY = YY.getImageTranscodedSizeInBytes(QY, bY, lY);
        let qY = new Uint8Array(vY);
        if (!YY.transcodeImage(qY, QY, bY, lY, 1, 0)) return null;
        if (HY) {
          qY = function(YY, QY, bY, lY) {
            const HY = new Uint16Array(4),
              vY = new Uint16Array(bY * lY),
              qY = bY / 4,
              BY = lY / 4;
            for (let VY = 0; VY < BY; VY++)
              for (let lY = 0; lY < qY; lY++) {
                const BY = QY + 8 * (VY * qY + lY);
                HY[0] = YY[BY] | YY[BY + 1] << 8, HY[1] = YY[BY + 2] | YY[BY + 3] << 8, HY[2] = (2 * (31 & HY[0]) + 1 * (31 & HY[1])) / 3 | (2 * (2016 & HY[0]) + 1 * (2016 & HY[1])) / 3 & 2016 | (2 * (63488 & HY[0]) + 1 * (63488 & HY[1])) / 3 & 63488, HY[3] = (2 * (31 & HY[1]) + 1 * (31 & HY[0])) / 3 | (2 * (2016 & HY[1]) + 1 * (2016 & HY[0])) / 3 & 2016 | (2 * (63488 & HY[1]) + 1 * (63488 & HY[0])) / 3 & 63488;
                for (let QY = 0; QY < 4; QY++) {
                  const qY = YY[BY + 4 + QY];
                  let yY = (4 * VY + QY) * bY + 4 * lY;
                  vY[yY++] = HY[3 & qY], vY[yY++] = HY[qY >> 2 & 3], vY[yY++] = HY[qY >> 4 & 3], vY[yY] = HY[qY >> 6 & 3]
                }
              }
            return vY
          }(qY, 0, YY.getImageWidth(QY, bY) + 3 & -4, YY.getImageHeight(QY, bY) + 3 & -4)
        }
        return qY
      }
      onmessage = ZY => {
        if ("init" === ZY.data.action) {
          if (ZY.data.url) try {
            importScripts(ZY.data.url)
          } catch (fY) {
            postMessage({
              action: "error",
              error: fY
            })
          }
          yY || (yY = BASIS({
            wasmBinary: ZY.data.wasmBinary
          })), null !== yY && yY.then((YY => {
            BASIS = YY, YY.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === ZY.data.action) {
          const yY = ZY.data.config,
            fY = ZY.data.imageData,
            CY = new BASIS.BasisFile(fY),
            oY = function(YY) {
              const QY = YY.getHasAlpha(),
                bY = YY.getNumImages(),
                lY = [];
              for (let HY = 0; HY < bY; HY++) {
                const QY = {
                    levels: []
                  },
                  bY = YY.getNumLevels(HY);
                for (let lY = 0; lY < bY; lY++) {
                  const bY = {
                    width: YY.getImageWidth(HY, lY),
                    height: YY.getImageHeight(HY, lY)
                  };
                  QY.levels.push(bY)
                }
                lY.push(QY)
              }
              return {
                hasAlpha: QY,
                images: lY
              }
            }(CY);
          let FY = ZY.data.ignoreSupportedFormats ? null : function(yY, pY) {
              let ZY = null;
              yY.supportedCompressionFormats && (ZY = yY.supportedCompressionFormats.astc ? BY : yY.supportedCompressionFormats.bc7 ? HY : yY.supportedCompressionFormats.s3tc ? pY.hasAlpha ? lY : bY : yY.supportedCompressionFormats.pvrtc ? pY.hasAlpha ? qY : vY : yY.supportedCompressionFormats.etc2 ? QY : yY.supportedCompressionFormats.etc1 ? YY : VY);
              return ZY
            }(ZY.data.config, oY),
            xY = !1;
          null === FY && (xY = !0, FY = oY.hasAlpha ? lY : bY);
          let KY = !0;
          CY.startTranscoding() || (KY = !1);
          const eY = [];
          for (let YY = 0; YY < oY.images.length && KY; YY++) {
            const QY = oY.images[YY];
            if (void 0 === yY.loadSingleImage || yY.loadSingleImage === YY) {
              let bY = QY.levels.length;
              !1 === yY.loadMipmapLevels && (bY = 1);
              for (let lY = 0; lY < bY; lY++) {
                const bY = QY.levels[lY],
                  HY = pY(CY, YY, lY, FY, xY);
                if (!HY) {
                  KY = !1;
                  break
                }
                bY.transcodedPixels = HY, eY.push(bY.transcodedPixels.buffer)
              }
            }
          }
          CY.close(), CY.delete(), xY && (FY = -1), KY ? postMessage({
            action: "transcode",
            success: KY,
            id: ZY.data.id,
            fileInfo: oY,
            format: FY
          }, eY) : postMessage({
            action: "transcode",
            success: KY,
            id: ZY.data.id
          })
        }
      }
    }! function(YY) {
      YY[YY.cTFETC1 = 0] = "cTFETC1", YY[YY.cTFETC2 = 1] = "cTFETC2", YY[YY.cTFBC1 = 2] = "cTFBC1", YY[YY.cTFBC3 = 3] = "cTFBC3", YY[YY.cTFBC4 = 4] = "cTFBC4", YY[YY.cTFBC5 = 5] = "cTFBC5", YY[YY.cTFBC7 = 6] = "cTFBC7", YY[YY.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", YY[YY.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", YY[YY.cTFASTC_4x4 = 10] = "cTFASTC_4x4", YY[YY.cTFATC_RGB = 11] = "cTFATC_RGB", YY[YY.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", YY[YY.cTFRGBA32 = 13] = "cTFRGBA32", YY[YY.cTFRGB565 = 14] = "cTFRGB565", YY[YY.cTFBGR565 = 15] = "cTFBGR565", YY[YY.cTFRGBA4444 = 16] = "cTFRGBA4444", YY[YY.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", YY[YY.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", YY[YY.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", YY[YY.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", YY[YY.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(lY || (lY = {}));
    const yY = {
      JSModuleURL: `${HY.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${HY.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let pY = null,
      ZY = null,
      fY = 0;
    const CY = async () => (pY || (pY = new Promise(((YY, QY) => {
      ZY ? YY(ZY) : HY.f.LoadFileAsync(HY.f.GetBabylonScriptURL(yY.WasmModuleURL)).then((bY => {
        if ("function" !== typeof URL) return QY("Basis transcoder requires an environment with a URL constructor");
        const lY = URL.createObjectURL(new Blob([`(${VY})()`], {
          type: "application/javascript"
        }));
        ZY = new Worker(lY), async function(YY, QY, bY) {
          return await new Promise(((lY, vY) => {
            const qY = QY => {
              "init" === QY.data.action ? (YY.removeEventListener("message", qY), lY(YY)) : "error" === QY.data.action && vY(QY.data.error || "error initializing worker")
            };
            YY.addEventListener("message", qY), YY.postMessage({
              action: "init",
              url: bY ? HY.f.GetBabylonScriptURL(bY) : void 0,
              wasmBinary: QY
            }, [QY])
          }))
        }(ZY, bY, yY.JSModuleURL).then(YY, QY)
      })).catch(QY)
    }))), await pY), oY = async (YY, QY) => {
      const bY = YY instanceof ArrayBuffer ? new Uint8Array(YY) : YY;
      return await new Promise(((YY, lY) => {
        CY().then((() => {
          const HY = fY++,
            vY = QY => {
              "transcode" === QY.data.action && QY.data.id === HY && (ZY.removeEventListener("message", vY), QY.data.success ? YY(QY.data) : lY("Transcode is not supported on this device"))
            };
          ZY.addEventListener("message", vY);
          const qY = new Uint8Array(bY.byteLength);
          qY.set(new Uint8Array(bY.buffer, bY.byteOffset, bY.byteLength)), ZY.postMessage({
            action: "transcode",
            id: HY,
            imageData: qY,
            config: QY,
            ignoreSupportedFormats: false
          }, [qY.buffer])
        }), (YY => {
          lY(YY)
        }))
      }))
    }, FY = (YY, QY) => {
      let bY = QY._gl?.TEXTURE_2D;
      YY.isCube && (bY = QY._gl?.TEXTURE_CUBE_MAP), QY._bindTextureDirectly(bY, YY, !0)
    }, xY = (YY, QY) => {
      const bY = YY.GK();
      for (let HY = 0; HY < QY.fileInfo.images.length; HY++) {
        const VY = QY.fileInfo.images[HY].levels[0];
        if (YY._invertVScale = YY.invertY, -1 === QY.format || QY.format === lY.cTFRGB565)
          if (YY.type = 10, YY.format = 4, !bY._features.basisNeedsPOT || Math.log2(VY.width) % 1 === 0 && Math.log2(VY.height) % 1 === 0) YY._invertVScale = !YY.invertY, YY.width = VY.width + 3 & -4, YY.height = VY.height + 3 & -4, YY.samplingMode = 2, FY(YY, bY), bY._uploadDataToTextureDirectly(YY, new Uint16Array(VY.transcodedPixels.buffer), HY, 0, 4, !0);
          else {
            const QY = new BY.b(bY, 2);
            YY._invertVScale = YY.invertY, QY.type = 10, QY.format = 4, QY.width = VY.width + 3 & -4, QY.height = VY.height + 3 & -4, FY(QY, bY), bY._uploadDataToTextureDirectly(QY, new Uint16Array(VY.transcodedPixels.buffer), HY, 0, 4, !0), bY._rescaleTexture(QY, YY, bY.scenes[0], bY._getInternalFormat(4), (() => {
              bY._releaseTexture(QY), FY(YY, bY)
            }))
          }
        else {
          YY.width = VY.width, YY.height = VY.height, YY.generateMipMaps = QY.fileInfo.images[HY].levels.length > 1;
          const lY = KY.GetInternalFormatFromBasisFormat(QY.format, bY);
          YY.format = lY, FY(YY, bY);
          const BY = QY.fileInfo.images[HY].levels;
          for (let QY = 0; QY < BY.length; QY++) {
            const vY = BY[QY];
            bY._uploadCompressedDataToTextureDirectly(YY, lY, vY.width, vY.height, vY.transcodedPixels, HY, QY)
          }!bY._features.basisNeedsPOT || Math.log2(YY.width) % 1 === 0 && Math.log2(YY.height) % 1 === 0 || (vY.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), YY._cachedWrapU = qY.f.CLAMP_ADDRESSMODE, YY._cachedWrapV = qY.f.CLAMP_ADDRESSMODE)
        }
      }
    }, KY = {
      JSModuleURL: yY.JSModuleURL,
      WasmModuleURL: yY.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (YY, QY) => {
        let bY;
        switch (YY) {
          case lY.cTFETC1:
            bY = 36196;
            break;
          case lY.cTFBC1:
            bY = 33776;
            break;
          case lY.cTFBC4:
            bY = 33779;
            break;
          case lY.cTFASTC_4x4:
            bY = 37808;
            break;
          case lY.cTFETC2:
            bY = 37496;
            break;
          case lY.cTFBC7:
            bY = 36492
        }
        if (void 0 === bY) throw "The chosen Basis transcoder format is not currently supported";
        return bY
      },
      TranscodeAsync: oY,
      LoadTextureFromTranscodeResult: xY
    };
    class eY {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(YY, QY, bY, lY, vY) {
        if (Array.isArray(YY)) return;
        const qY = QY.GK().getCaps(),
          BY = {
            supportedCompressionFormats: {
              etc1: !!qY.etc1,
              s3tc: !!qY.s3tc,
              pvrtc: !!qY.pvrtc,
              etc2: !!qY.etc2,
              astc: !!qY.astc,
              bc7: !!qY.bptc
            }
          };
        oY(YY, BY).then((YY => {
          const bY = YY.fileInfo.images[0].levels.length > 1 && QY.generateMipMaps;
          xY(QY, YY), QY.GK()._setCubeMapTextureParams(QY, bY), QY.isReady = !0, QY.onLoadedObservable.notifyObservers(QY), QY.onLoadedObservable.clear(), lY && lY()
        })).catch((YY => {
          HY.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), QY.isReady = !0, vY && vY(YY)
        }))
      }
      loadData(YY, QY, bY) {
        const lY = QY.GK().getCaps(),
          vY = {
            supportedCompressionFormats: {
              etc1: !!lY.etc1,
              s3tc: !!lY.s3tc,
              pvrtc: !!lY.pvrtc,
              etc2: !!lY.etc2,
              astc: !!lY.astc,
              bc7: !!lY.bptc
            }
          };
        oY(YY, vY).then((YY => {
          const lY = YY.fileInfo.images[0].levels[0],
            HY = YY.fileInfo.images[0].levels.length > 1 && QY.generateMipMaps;
          bY(lY.width, lY.height, HY, -1 !== YY.format, (() => {
            xY(QY, YY)
          }))
        })).catch((YY => {
          HY.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), HY.f.Warn(`Failed to transcode Basis file: ${YY}`), bY(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);