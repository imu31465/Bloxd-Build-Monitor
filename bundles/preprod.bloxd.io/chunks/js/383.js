export const id = 383;
export const ids = [383];
export const modules = {
  55620: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      _BasisTextureLoader: () => Xe
    });
    var Me, qe = Ne(43243),
      ye = Ne(42956),
      Ye = Ne(45456),
      te = Ne(42931);

    function le() {
      const ee = 0,
        Pe = 1,
        Ne = 2,
        Me = 3,
        qe = 6,
        ye = 8,
        Ye = 9,
        te = 10,
        le = 14;
      let se = null;

      function Qe(ee, Pe, Ne, Me, qe) {
        const ye = ee.getImageTranscodedSizeInBytes(Pe, Ne, Me);
        let Ye = new Uint8Array(ye);
        if (!ee.transcodeImage(Ye, Pe, Ne, Me, 1, 0)) return null;
        if (qe) {
          Ye = function(ee, Pe, Ne, Me) {
            const qe = new Uint16Array(4),
              ye = new Uint16Array(Ne * Me),
              Ye = Ne / 4,
              te = Me / 4;
            for (let le = 0; le < te; le++)
              for (let Me = 0; Me < Ye; Me++) {
                const te = Pe + 8 * (le * Ye + Me);
                qe[0] = ee[te] | ee[te + 1] << 8, qe[1] = ee[te + 2] | ee[te + 3] << 8, qe[2] = (2 * (31 & qe[0]) + 1 * (31 & qe[1])) / 3 | (2 * (2016 & qe[0]) + 1 * (2016 & qe[1])) / 3 & 2016 | (2 * (63488 & qe[0]) + 1 * (63488 & qe[1])) / 3 & 63488, qe[3] = (2 * (31 & qe[1]) + 1 * (31 & qe[0])) / 3 | (2 * (2016 & qe[1]) + 1 * (2016 & qe[0])) / 3 & 2016 | (2 * (63488 & qe[1]) + 1 * (63488 & qe[0])) / 3 & 63488;
                for (let Pe = 0; Pe < 4; Pe++) {
                  const Ye = ee[te + 4 + Pe];
                  let se = (4 * le + Pe) * Ne + 4 * Me;
                  ye[se++] = qe[3 & Ye], ye[se++] = qe[Ye >> 2 & 3], ye[se++] = qe[Ye >> 4 & 3], ye[se] = qe[Ye >> 6 & 3]
                }
              }
            return ye
          }(Ye, 0, ee.getImageWidth(Pe, Ne) + 3 & -4, ee.getImageHeight(Pe, Ne) + 3 & -4)
        }
        return Ye
      }
      onmessage = xe => {
        if ("init" === xe.data.action) {
          if (xe.data.url) try {
            importScripts(xe.data.url)
          } catch (Re) {
            postMessage({
              action: "error",
              error: Re
            })
          }
          se || (se = BASIS({
            wasmBinary: xe.data.wasmBinary
          })), null !== se && se.then((ee => {
            BASIS = ee, ee.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === xe.data.action) {
          const se = xe.data.config,
            Re = xe.data.imageData,
            Le = new BASIS.BasisFile(Re),
            me = function(ee) {
              const Pe = ee.getHasAlpha(),
                Ne = ee.getNumImages(),
                Me = [];
              for (let qe = 0; qe < Ne; qe++) {
                const Pe = {
                    levels: []
                  },
                  Ne = ee.getNumLevels(qe);
                for (let Me = 0; Me < Ne; Me++) {
                  const Ne = {
                    width: ee.getImageWidth(qe, Me),
                    height: ee.getImageHeight(qe, Me)
                  };
                  Pe.levels.push(Ne)
                }
                Me.push(Pe)
              }
              return {
                hasAlpha: Pe,
                images: Me
              }
            }(Le);
          let he = xe.data.ignoreSupportedFormats ? null : function(se, Qe) {
              let xe = null;
              se.supportedCompressionFormats && (xe = se.supportedCompressionFormats.astc ? te : se.supportedCompressionFormats.bc7 ? qe : se.supportedCompressionFormats.s3tc ? Qe.hasAlpha ? Me : Ne : se.supportedCompressionFormats.pvrtc ? Qe.hasAlpha ? Ye : ye : se.supportedCompressionFormats.etc2 ? Pe : se.supportedCompressionFormats.etc1 ? ee : le);
              return xe
            }(xe.data.config, me),
            ue = !1;
          null === he && (ue = !0, he = me.hasAlpha ? Me : Ne);
          let He = !0;
          Le.startTranscoding() || (He = !1);
          const Xe = [];
          for (let ee = 0; ee < me.images.length && He; ee++) {
            const Pe = me.images[ee];
            if (void 0 === se.loadSingleImage || se.loadSingleImage === ee) {
              let Ne = Pe.levels.length;
              !1 === se.loadMipmapLevels && (Ne = 1);
              for (let Me = 0; Me < Ne; Me++) {
                const Ne = Pe.levels[Me],
                  qe = Qe(Le, ee, Me, he, ue);
                if (!qe) {
                  He = !1;
                  break
                }
                Ne.transcodedPixels = qe, Xe.push(Ne.transcodedPixels.buffer)
              }
            }
          }
          Le.close(), Le.delete(), ue && (he = -1), He ? postMessage({
            action: "transcode",
            success: He,
            id: xe.data.id,
            fileInfo: me,
            format: he
          }, Xe) : postMessage({
            action: "transcode",
            success: He,
            id: xe.data.id
          })
        }
      }
    }! function(ee) {
      ee[ee.cTFETC1 = 0] = "cTFETC1", ee[ee.cTFETC2 = 1] = "cTFETC2", ee[ee.cTFBC1 = 2] = "cTFBC1", ee[ee.cTFBC3 = 3] = "cTFBC3", ee[ee.cTFBC4 = 4] = "cTFBC4", ee[ee.cTFBC5 = 5] = "cTFBC5", ee[ee.cTFBC7 = 6] = "cTFBC7", ee[ee.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ee[ee.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ee[ee.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ee[ee.cTFATC_RGB = 11] = "cTFATC_RGB", ee[ee.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ee[ee.cTFRGBA32 = 13] = "cTFRGBA32", ee[ee.cTFRGB565 = 14] = "cTFRGB565", ee[ee.cTFBGR565 = 15] = "cTFBGR565", ee[ee.cTFRGBA4444 = 16] = "cTFRGBA4444", ee[ee.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ee[ee.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ee[ee.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ee[ee.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ee[ee.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Me || (Me = {}));
    const se = {
      JSModuleURL: `${qe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${qe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Qe = null,
      xe = null,
      Re = 0;
    const Le = async () => (Qe || (Qe = new Promise(((ee, Pe) => {
      xe ? ee(xe) : qe.f.LoadFileAsync(qe.f.GetBabylonScriptURL(se.WasmModuleURL)).then((Ne => {
        if ("function" !== typeof URL) return Pe("Basis transcoder requires an environment with a URL constructor");
        const Me = URL.createObjectURL(new Blob([`(${le})()`], {
          type: "application/javascript"
        }));
        xe = new Worker(Me), async function(ee, Pe, Ne) {
          return await new Promise(((Me, ye) => {
            const Ye = Pe => {
              "init" === Pe.data.action ? (ee.removeEventListener("message", Ye), Me(ee)) : "error" === Pe.data.action && ye(Pe.data.error || "error initializing worker")
            };
            ee.addEventListener("message", Ye), ee.postMessage({
              action: "init",
              url: Ne ? qe.f.GetBabylonScriptURL(Ne) : void 0,
              wasmBinary: Pe
            }, [Pe])
          }))
        }(xe, Ne, se.JSModuleURL).then(ee, Pe)
      })).catch(Pe)
    }))), await Qe), me = async (ee, Pe) => {
      const Ne = ee instanceof ArrayBuffer ? new Uint8Array(ee) : ee;
      return await new Promise(((ee, Me) => {
        Le().then((() => {
          const qe = Re++,
            ye = Pe => {
              "transcode" === Pe.data.action && Pe.data.id === qe && (xe.removeEventListener("message", ye), Pe.data.success ? ee(Pe.data) : Me("Transcode is not supported on this device"))
            };
          xe.addEventListener("message", ye);
          const Ye = new Uint8Array(Ne.byteLength);
          Ye.set(new Uint8Array(Ne.buffer, Ne.byteOffset, Ne.byteLength)), xe.postMessage({
            action: "transcode",
            id: qe,
            imageData: Ye,
            config: Pe,
            ignoreSupportedFormats: false
          }, [Ye.buffer])
        }), (ee => {
          Me(ee)
        }))
      }))
    }, he = (ee, Pe) => {
      let Ne = Pe._gl?.TEXTURE_2D;
      ee.isCube && (Ne = Pe._gl?.TEXTURE_CUBE_MAP), Pe._bindTextureDirectly(Ne, ee, !0)
    }, ue = (ee, Pe) => {
      const Ne = ee.IH();
      for (let qe = 0; qe < Pe.fileInfo.images.length; qe++) {
        const le = Pe.fileInfo.images[qe].levels[0];
        if (ee._invertVScale = ee.invertY, -1 === Pe.format || Pe.format === Me.cTFRGB565)
          if (ee.type = 10, ee.format = 4, !Ne._features.basisNeedsPOT || Math.log2(le.width) % 1 === 0 && Math.log2(le.height) % 1 === 0) ee._invertVScale = !ee.invertY, ee.width = le.width + 3 & -4, ee.height = le.height + 3 & -4, ee.samplingMode = 2, he(ee, Ne), Ne._uploadDataToTextureDirectly(ee, new Uint16Array(le.transcodedPixels.buffer), qe, 0, 4, !0);
          else {
            const Pe = new te.e(Ne, 2);
            ee._invertVScale = ee.invertY, Pe.type = 10, Pe.format = 4, Pe.width = le.width + 3 & -4, Pe.height = le.height + 3 & -4, he(Pe, Ne), Ne._uploadDataToTextureDirectly(Pe, new Uint16Array(le.transcodedPixels.buffer), qe, 0, 4, !0), Ne._rescaleTexture(Pe, ee, Ne.scenes[0], Ne._getInternalFormat(4), (() => {
              Ne._releaseTexture(Pe), he(ee, Ne)
            }))
          }
        else {
          ee.width = le.width, ee.height = le.height, ee.generateMipMaps = Pe.fileInfo.images[qe].levels.length > 1;
          const Me = He.GetInternalFormatFromBasisFormat(Pe.format, Ne);
          ee.format = Me, he(ee, Ne);
          const te = Pe.fileInfo.images[qe].levels;
          for (let Pe = 0; Pe < te.length; Pe++) {
            const ye = te[Pe];
            Ne._uploadCompressedDataToTextureDirectly(ee, Me, ye.width, ye.height, ye.transcodedPixels, qe, Pe)
          }!Ne._features.basisNeedsPOT || Math.log2(ee.width) % 1 === 0 && Math.log2(ee.height) % 1 === 0 || (ye.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ee._cachedWrapU = Ye.g.CLAMP_ADDRESSMODE, ee._cachedWrapV = Ye.g.CLAMP_ADDRESSMODE)
        }
      }
    }, He = {
      JSModuleURL: se.JSModuleURL,
      WasmModuleURL: se.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ee, Pe) => {
        let Ne;
        switch (ee) {
          case Me.cTFETC1:
            Ne = 36196;
            break;
          case Me.cTFBC1:
            Ne = 33776;
            break;
          case Me.cTFBC4:
            Ne = 33779;
            break;
          case Me.cTFASTC_4x4:
            Ne = 37808;
            break;
          case Me.cTFETC2:
            Ne = 37496;
            break;
          case Me.cTFBC7:
            Ne = 36492
        }
        if (void 0 === Ne) throw "The chosen Basis transcoder format is not currently supported";
        return Ne
      },
      TranscodeAsync: me,
      LoadTextureFromTranscodeResult: ue
    };
    class Xe {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Pe, Ne, Me, ye) {
        if (Array.isArray(ee)) return;
        const Ye = Pe.IH().getCaps(),
          te = {
            supportedCompressionFormats: {
              etc1: !!Ye.etc1,
              s3tc: !!Ye.s3tc,
              pvrtc: !!Ye.pvrtc,
              etc2: !!Ye.etc2,
              astc: !!Ye.astc,
              bc7: !!Ye.bptc
            }
          };
        me(ee, te).then((ee => {
          const Ne = ee.fileInfo.images[0].levels.length > 1 && Pe.generateMipMaps;
          ue(Pe, ee), Pe.IH()._setCubeMapTextureParams(Pe, Ne), Pe.isReady = !0, Pe.onLoadedObservable.notifyObservers(Pe), Pe.onLoadedObservable.clear(), Me && Me()
        })).catch((ee => {
          qe.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Pe.isReady = !0, ye && ye(ee)
        }))
      }
      loadData(ee, Pe, Ne) {
        const Me = Pe.IH().getCaps(),
          ye = {
            supportedCompressionFormats: {
              etc1: !!Me.etc1,
              s3tc: !!Me.s3tc,
              pvrtc: !!Me.pvrtc,
              etc2: !!Me.etc2,
              astc: !!Me.astc,
              bc7: !!Me.bptc
            }
          };
        me(ee, ye).then((ee => {
          const Me = ee.fileInfo.images[0].levels[0],
            qe = ee.fileInfo.images[0].levels.length > 1 && Pe.generateMipMaps;
          Ne(Me.width, Me.height, qe, -1 !== ee.format, (() => {
            ue(Pe, ee)
          }))
        })).catch((ee => {
          qe.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), qe.f.Warn(`Failed to transcode Basis file: ${ee}`), Ne(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);