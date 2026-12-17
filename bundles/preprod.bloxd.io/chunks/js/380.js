export const id = 380;
export const ids = [380];
export const modules = {
  56089: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      _BasisTextureLoader: () => pO
    });
    var TO, SO = MO(43320),
      HO = MO(43048),
      IO = MO(45678),
      uO = MO(43022);

    function kO() {
      const OO = 0,
        DO = 1,
        MO = 2,
        TO = 3,
        SO = 6,
        HO = 8,
        IO = 9,
        uO = 10,
        kO = 14;
      let aO = null;

      function QO(OO, DO, MO, TO, SO) {
        const HO = OO.getImageTranscodedSizeInBytes(DO, MO, TO);
        let IO = new Uint8Array(HO);
        if (!OO.transcodeImage(IO, DO, MO, TO, 1, 0)) return null;
        if (SO) {
          IO = function(OO, DO, MO, TO) {
            const SO = new Uint16Array(4),
              HO = new Uint16Array(MO * TO),
              IO = MO / 4,
              uO = TO / 4;
            for (let kO = 0; kO < uO; kO++)
              for (let TO = 0; TO < IO; TO++) {
                const uO = DO + 8 * (kO * IO + TO);
                SO[0] = OO[uO] | OO[uO + 1] << 8, SO[1] = OO[uO + 2] | OO[uO + 3] << 8, SO[2] = (2 * (31 & SO[0]) + 1 * (31 & SO[1])) / 3 | (2 * (2016 & SO[0]) + 1 * (2016 & SO[1])) / 3 & 2016 | (2 * (63488 & SO[0]) + 1 * (63488 & SO[1])) / 3 & 63488, SO[3] = (2 * (31 & SO[1]) + 1 * (31 & SO[0])) / 3 | (2 * (2016 & SO[1]) + 1 * (2016 & SO[0])) / 3 & 2016 | (2 * (63488 & SO[1]) + 1 * (63488 & SO[0])) / 3 & 63488;
                for (let DO = 0; DO < 4; DO++) {
                  const IO = OO[uO + 4 + DO];
                  let aO = (4 * kO + DO) * MO + 4 * TO;
                  HO[aO++] = SO[3 & IO], HO[aO++] = SO[IO >> 2 & 3], HO[aO++] = SO[IO >> 4 & 3], HO[aO] = SO[IO >> 6 & 3]
                }
              }
            return HO
          }(IO, 0, OO.getImageWidth(DO, MO) + 3 & -4, OO.getImageHeight(DO, MO) + 3 & -4)
        }
        return IO
      }
      onmessage = LO => {
        if ("init" === LO.data.action) {
          if (LO.data.url) try {
            importScripts(LO.data.url)
          } catch (gO) {
            postMessage({
              action: "error",
              error: gO
            })
          }
          aO || (aO = BASIS({
            wasmBinary: LO.data.wasmBinary
          })), null !== aO && aO.then((OO => {
            BASIS = OO, OO.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === LO.data.action) {
          const aO = LO.data.config,
            gO = LO.data.imageData,
            zO = new BASIS.BasisFile(gO),
            EO = function(OO) {
              const DO = OO.getHasAlpha(),
                MO = OO.getNumImages(),
                TO = [];
              for (let SO = 0; SO < MO; SO++) {
                const DO = {
                    levels: []
                  },
                  MO = OO.getNumLevels(SO);
                for (let TO = 0; TO < MO; TO++) {
                  const MO = {
                    width: OO.getImageWidth(SO, TO),
                    height: OO.getImageHeight(SO, TO)
                  };
                  DO.levels.push(MO)
                }
                TO.push(DO)
              }
              return {
                hasAlpha: DO,
                images: TO
              }
            }(zO);
          let PO = LO.data.ignoreSupportedFormats ? null : function(aO, QO) {
              let LO = null;
              aO.supportedCompressionFormats && (LO = aO.supportedCompressionFormats.astc ? uO : aO.supportedCompressionFormats.bc7 ? SO : aO.supportedCompressionFormats.s3tc ? QO.hasAlpha ? TO : MO : aO.supportedCompressionFormats.pvrtc ? QO.hasAlpha ? IO : HO : aO.supportedCompressionFormats.etc2 ? DO : aO.supportedCompressionFormats.etc1 ? OO : kO);
              return LO
            }(LO.data.config, EO),
            xO = !1;
          null === PO && (xO = !0, PO = EO.hasAlpha ? TO : MO);
          let XO = !0;
          zO.startTranscoding() || (XO = !1);
          const pO = [];
          for (let OO = 0; OO < EO.images.length && XO; OO++) {
            const DO = EO.images[OO];
            if (void 0 === aO.loadSingleImage || aO.loadSingleImage === OO) {
              let MO = DO.levels.length;
              !1 === aO.loadMipmapLevels && (MO = 1);
              for (let TO = 0; TO < MO; TO++) {
                const MO = DO.levels[TO],
                  SO = QO(zO, OO, TO, PO, xO);
                if (!SO) {
                  XO = !1;
                  break
                }
                MO.transcodedPixels = SO, pO.push(MO.transcodedPixels.buffer)
              }
            }
          }
          zO.close(), zO.delete(), xO && (PO = -1), XO ? postMessage({
            action: "transcode",
            success: XO,
            id: LO.data.id,
            fileInfo: EO,
            format: PO
          }, pO) : postMessage({
            action: "transcode",
            success: XO,
            id: LO.data.id
          })
        }
      }
    }! function(OO) {
      OO[OO.cTFETC1 = 0] = "cTFETC1", OO[OO.cTFETC2 = 1] = "cTFETC2", OO[OO.cTFBC1 = 2] = "cTFBC1", OO[OO.cTFBC3 = 3] = "cTFBC3", OO[OO.cTFBC4 = 4] = "cTFBC4", OO[OO.cTFBC5 = 5] = "cTFBC5", OO[OO.cTFBC7 = 6] = "cTFBC7", OO[OO.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", OO[OO.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", OO[OO.cTFASTC_4x4 = 10] = "cTFASTC_4x4", OO[OO.cTFATC_RGB = 11] = "cTFATC_RGB", OO[OO.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", OO[OO.cTFRGBA32 = 13] = "cTFRGBA32", OO[OO.cTFRGB565 = 14] = "cTFRGB565", OO[OO.cTFBGR565 = 15] = "cTFBGR565", OO[OO.cTFRGBA4444 = 16] = "cTFRGBA4444", OO[OO.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", OO[OO.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", OO[OO.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", OO[OO.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", OO[OO.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(TO || (TO = {}));
    const aO = {
      JSModuleURL: `${SO.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${SO.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let QO = null,
      LO = null,
      gO = 0;
    const zO = async () => (QO || (QO = new Promise(((OO, DO) => {
      LO ? OO(LO) : SO.f.LoadFileAsync(SO.f.GetBabylonScriptURL(aO.WasmModuleURL)).then((MO => {
        if ("function" !== typeof URL) return DO("Basis transcoder requires an environment with a URL constructor");
        const TO = URL.createObjectURL(new Blob([`(${kO})()`], {
          type: "application/javascript"
        }));
        LO = new Worker(TO), async function(OO, DO, MO) {
          return await new Promise(((TO, HO) => {
            const IO = DO => {
              "init" === DO.data.action ? (OO.removeEventListener("message", IO), TO(OO)) : "error" === DO.data.action && HO(DO.data.error || "error initializing worker")
            };
            OO.addEventListener("message", IO), OO.postMessage({
              action: "init",
              url: MO ? SO.f.GetBabylonScriptURL(MO) : void 0,
              wasmBinary: DO
            }, [DO])
          }))
        }(LO, MO, aO.JSModuleURL).then(OO, DO)
      })).catch(DO)
    }))), await QO), EO = async (OO, DO) => {
      const MO = OO instanceof ArrayBuffer ? new Uint8Array(OO) : OO;
      return await new Promise(((OO, TO) => {
        zO().then((() => {
          const SO = gO++,
            HO = DO => {
              "transcode" === DO.data.action && DO.data.id === SO && (LO.removeEventListener("message", HO), DO.data.success ? OO(DO.data) : TO("Transcode is not supported on this device"))
            };
          LO.addEventListener("message", HO);
          const IO = new Uint8Array(MO.byteLength);
          IO.set(new Uint8Array(MO.buffer, MO.byteOffset, MO.byteLength)), LO.postMessage({
            action: "transcode",
            id: SO,
            imageData: IO,
            config: DO,
            ignoreSupportedFormats: false
          }, [IO.buffer])
        }), (OO => {
          TO(OO)
        }))
      }))
    }, PO = (OO, DO) => {
      let MO = DO._gl?.TEXTURE_2D;
      OO.isCube && (MO = DO._gl?.TEXTURE_CUBE_MAP), DO._bindTextureDirectly(MO, OO, !0)
    }, xO = (OO, DO) => {
      const MO = OO.Dp();
      for (let SO = 0; SO < DO.fileInfo.images.length; SO++) {
        const kO = DO.fileInfo.images[SO].levels[0];
        if (OO._invertVScale = OO.invertY, -1 === DO.format || DO.format === TO.cTFRGB565)
          if (OO.type = 10, OO.format = 4, !MO._features.basisNeedsPOT || Math.log2(kO.width) % 1 === 0 && Math.log2(kO.height) % 1 === 0) OO._invertVScale = !OO.invertY, OO.width = kO.width + 3 & -4, OO.height = kO.height + 3 & -4, OO.samplingMode = 2, PO(OO, MO), MO._uploadDataToTextureDirectly(OO, new Uint16Array(kO.transcodedPixels.buffer), SO, 0, 4, !0);
          else {
            const DO = new uO.e(MO, 2);
            OO._invertVScale = OO.invertY, DO.type = 10, DO.format = 4, DO.width = kO.width + 3 & -4, DO.height = kO.height + 3 & -4, PO(DO, MO), MO._uploadDataToTextureDirectly(DO, new Uint16Array(kO.transcodedPixels.buffer), SO, 0, 4, !0), MO._rescaleTexture(DO, OO, MO.scenes[0], MO._getInternalFormat(4), (() => {
              MO._releaseTexture(DO), PO(OO, MO)
            }))
          }
        else {
          OO.width = kO.width, OO.height = kO.height, OO.generateMipMaps = DO.fileInfo.images[SO].levels.length > 1;
          const TO = XO.GetInternalFormatFromBasisFormat(DO.format, MO);
          OO.format = TO, PO(OO, MO);
          const uO = DO.fileInfo.images[SO].levels;
          for (let DO = 0; DO < uO.length; DO++) {
            const HO = uO[DO];
            MO._uploadCompressedDataToTextureDirectly(OO, TO, HO.width, HO.height, HO.transcodedPixels, SO, DO)
          }!MO._features.basisNeedsPOT || Math.log2(OO.width) % 1 === 0 && Math.log2(OO.height) % 1 === 0 || (HO.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), OO._cachedWrapU = IO.g.CLAMP_ADDRESSMODE, OO._cachedWrapV = IO.g.CLAMP_ADDRESSMODE)
        }
      }
    }, XO = {
      JSModuleURL: aO.JSModuleURL,
      WasmModuleURL: aO.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (OO, DO) => {
        let MO;
        switch (OO) {
          case TO.cTFETC1:
            MO = 36196;
            break;
          case TO.cTFBC1:
            MO = 33776;
            break;
          case TO.cTFBC4:
            MO = 33779;
            break;
          case TO.cTFASTC_4x4:
            MO = 37808;
            break;
          case TO.cTFETC2:
            MO = 37496;
            break;
          case TO.cTFBC7:
            MO = 36492
        }
        if (void 0 === MO) throw "The chosen Basis transcoder format is not currently supported";
        return MO
      },
      TranscodeAsync: EO,
      LoadTextureFromTranscodeResult: xO
    };
    class pO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(OO, DO, MO, TO, HO) {
        if (Array.isArray(OO)) return;
        const IO = DO.Dp().getCaps(),
          uO = {
            supportedCompressionFormats: {
              etc1: !!IO.etc1,
              s3tc: !!IO.s3tc,
              pvrtc: !!IO.pvrtc,
              etc2: !!IO.etc2,
              astc: !!IO.astc,
              bc7: !!IO.bptc
            }
          };
        EO(OO, uO).then((OO => {
          const MO = OO.fileInfo.images[0].levels.length > 1 && DO.generateMipMaps;
          xO(DO, OO), DO.Dp()._setCubeMapTextureParams(DO, MO), DO.isReady = !0, DO.onLoadedObservable.notifyObservers(DO), DO.onLoadedObservable.clear(), TO && TO()
        })).catch((OO => {
          SO.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), DO.isReady = !0, HO && HO(OO)
        }))
      }
      loadData(OO, DO, MO) {
        const TO = DO.Dp().getCaps(),
          HO = {
            supportedCompressionFormats: {
              etc1: !!TO.etc1,
              s3tc: !!TO.s3tc,
              pvrtc: !!TO.pvrtc,
              etc2: !!TO.etc2,
              astc: !!TO.astc,
              bc7: !!TO.bptc
            }
          };
        EO(OO, HO).then((OO => {
          const TO = OO.fileInfo.images[0].levels[0],
            SO = OO.fileInfo.images[0].levels.length > 1 && DO.generateMipMaps;
          MO(TO.width, TO.height, SO, -1 !== OO.format, (() => {
            xO(DO, OO)
          }))
        })).catch((OO => {
          SO.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), SO.f.Warn(`Failed to transcode Basis file: ${OO}`), MO(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);