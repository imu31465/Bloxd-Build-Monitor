export const id = 644;
export const ids = [644];
export const modules = {
  55453: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      _BasisTextureLoader: () => ue
    });
    var Be, fe = Pe(43104),
      Ee = Pe(41287),
      Ne = Pe(43489),
      Qe = Pe(42853);

    function Fe() {
      const ee = 0,
        Me = 1,
        Pe = 2,
        Be = 3,
        fe = 6,
        Ee = 8,
        Ne = 9,
        Qe = 10,
        Fe = 14;
      let ge = null;

      function Ue(ee, Me, Pe, Be, fe) {
        const Ee = ee.getImageTranscodedSizeInBytes(Me, Pe, Be);
        let Ne = new Uint8Array(Ee);
        if (!ee.transcodeImage(Ne, Me, Pe, Be, 1, 0)) return null;
        if (fe) {
          Ne = function(ee, Me, Pe, Be) {
            const fe = new Uint16Array(4),
              Ee = new Uint16Array(Pe * Be),
              Ne = Pe / 4,
              Qe = Be / 4;
            for (let Fe = 0; Fe < Qe; Fe++)
              for (let Be = 0; Be < Ne; Be++) {
                const Qe = Me + 8 * (Fe * Ne + Be);
                fe[0] = ee[Qe] | ee[Qe + 1] << 8, fe[1] = ee[Qe + 2] | ee[Qe + 3] << 8, fe[2] = (2 * (31 & fe[0]) + 1 * (31 & fe[1])) / 3 | (2 * (2016 & fe[0]) + 1 * (2016 & fe[1])) / 3 & 2016 | (2 * (63488 & fe[0]) + 1 * (63488 & fe[1])) / 3 & 63488, fe[3] = (2 * (31 & fe[1]) + 1 * (31 & fe[0])) / 3 | (2 * (2016 & fe[1]) + 1 * (2016 & fe[0])) / 3 & 2016 | (2 * (63488 & fe[1]) + 1 * (63488 & fe[0])) / 3 & 63488;
                for (let Me = 0; Me < 4; Me++) {
                  const Ne = ee[Qe + 4 + Me];
                  let ge = (4 * Fe + Me) * Pe + 4 * Be;
                  Ee[ge++] = fe[3 & Ne], Ee[ge++] = fe[Ne >> 2 & 3], Ee[ge++] = fe[Ne >> 4 & 3], Ee[ge] = fe[Ne >> 6 & 3]
                }
              }
            return Ee
          }(Ne, 0, ee.getImageWidth(Me, Pe) + 3 & -4, ee.getImageHeight(Me, Pe) + 3 & -4)
        }
        return Ne
      }
      onmessage = Ke => {
        if ("init" === Ke.data.action) {
          if (Ke.data.url) try {
            importScripts(Ke.data.url)
          } catch (ke) {
            postMessage({
              action: "error",
              error: ke
            })
          }
          ge || (ge = BASIS({
            wasmBinary: Ke.data.wasmBinary
          })), null !== ge && ge.then((ee => {
            BASIS = ee, ee.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Ke.data.action) {
          const ge = Ke.data.config,
            ke = Ke.data.imageData,
            ie = new BASIS.BasisFile(ke),
            de = function(ee) {
              const Me = ee.getHasAlpha(),
                Pe = ee.getNumImages(),
                Be = [];
              for (let fe = 0; fe < Pe; fe++) {
                const Me = {
                    levels: []
                  },
                  Pe = ee.getNumLevels(fe);
                for (let Be = 0; Be < Pe; Be++) {
                  const Pe = {
                    width: ee.getImageWidth(fe, Be),
                    height: ee.getImageHeight(fe, Be)
                  };
                  Me.levels.push(Pe)
                }
                Be.push(Me)
              }
              return {
                hasAlpha: Me,
                images: Be
              }
            }(ie);
          let me = Ke.data.ignoreSupportedFormats ? null : function(ge, Ue) {
              let Ke = null;
              ge.supportedCompressionFormats && (Ke = ge.supportedCompressionFormats.astc ? Qe : ge.supportedCompressionFormats.bc7 ? fe : ge.supportedCompressionFormats.s3tc ? Ue.hasAlpha ? Be : Pe : ge.supportedCompressionFormats.pvrtc ? Ue.hasAlpha ? Ne : Ee : ge.supportedCompressionFormats.etc2 ? Me : ge.supportedCompressionFormats.etc1 ? ee : Fe);
              return Ke
            }(Ke.data.config, de),
            Oe = !1;
          null === me && (Oe = !0, me = de.hasAlpha ? Be : Pe);
          let Re = !0;
          ie.startTranscoding() || (Re = !1);
          const ue = [];
          for (let ee = 0; ee < de.images.length && Re; ee++) {
            const Me = de.images[ee];
            if (void 0 === ge.loadSingleImage || ge.loadSingleImage === ee) {
              let Pe = Me.levels.length;
              !1 === ge.loadMipmapLevels && (Pe = 1);
              for (let Be = 0; Be < Pe; Be++) {
                const Pe = Me.levels[Be],
                  fe = Ue(ie, ee, Be, me, Oe);
                if (!fe) {
                  Re = !1;
                  break
                }
                Pe.transcodedPixels = fe, ue.push(Pe.transcodedPixels.buffer)
              }
            }
          }
          ie.close(), ie.delete(), Oe && (me = -1), Re ? postMessage({
            action: "transcode",
            success: Re,
            id: Ke.data.id,
            fileInfo: de,
            format: me
          }, ue) : postMessage({
            action: "transcode",
            success: Re,
            id: Ke.data.id
          })
        }
      }
    }! function(ee) {
      ee[ee.cTFETC1 = 0] = "cTFETC1", ee[ee.cTFETC2 = 1] = "cTFETC2", ee[ee.cTFBC1 = 2] = "cTFBC1", ee[ee.cTFBC3 = 3] = "cTFBC3", ee[ee.cTFBC4 = 4] = "cTFBC4", ee[ee.cTFBC5 = 5] = "cTFBC5", ee[ee.cTFBC7 = 6] = "cTFBC7", ee[ee.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ee[ee.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ee[ee.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ee[ee.cTFATC_RGB = 11] = "cTFATC_RGB", ee[ee.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ee[ee.cTFRGBA32 = 13] = "cTFRGBA32", ee[ee.cTFRGB565 = 14] = "cTFRGB565", ee[ee.cTFBGR565 = 15] = "cTFBGR565", ee[ee.cTFRGBA4444 = 16] = "cTFRGBA4444", ee[ee.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ee[ee.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ee[ee.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ee[ee.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ee[ee.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Be || (Be = {}));
    const ge = {
      JSModuleURL: `${fe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${fe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Ue = null,
      Ke = null,
      ke = 0;
    const ie = async () => (Ue || (Ue = new Promise(((ee, Me) => {
      Ke ? ee(Ke) : fe.f.LoadFileAsync(fe.f.GetBabylonScriptURL(ge.WasmModuleURL)).then((Pe => {
        if ("function" !== typeof URL) return Me("Basis transcoder requires an environment with a URL constructor");
        const Be = URL.createObjectURL(new Blob([`(${Fe})()`], {
          type: "application/javascript"
        }));
        Ke = new Worker(Be), async function(ee, Me, Pe) {
          return await new Promise(((Be, Ee) => {
            const Ne = Me => {
              "init" === Me.data.action ? (ee.removeEventListener("message", Ne), Be(ee)) : "error" === Me.data.action && Ee(Me.data.error || "error initializing worker")
            };
            ee.addEventListener("message", Ne), ee.postMessage({
              action: "init",
              url: Pe ? fe.f.GetBabylonScriptURL(Pe) : void 0,
              wasmBinary: Me
            }, [Me])
          }))
        }(Ke, Pe, ge.JSModuleURL).then(ee, Me)
      })).catch(Me)
    }))), await Ue), de = async (ee, Me) => {
      const Pe = ee instanceof ArrayBuffer ? new Uint8Array(ee) : ee;
      return await new Promise(((ee, Be) => {
        ie().then((() => {
          const fe = ke++,
            Ee = Me => {
              "transcode" === Me.data.action && Me.data.id === fe && (Ke.removeEventListener("message", Ee), Me.data.success ? ee(Me.data) : Be("Transcode is not supported on this device"))
            };
          Ke.addEventListener("message", Ee);
          const Ne = new Uint8Array(Pe.byteLength);
          Ne.set(new Uint8Array(Pe.buffer, Pe.byteOffset, Pe.byteLength)), Ke.postMessage({
            action: "transcode",
            id: fe,
            imageData: Ne,
            config: Me,
            ignoreSupportedFormats: false
          }, [Ne.buffer])
        }), (ee => {
          Be(ee)
        }))
      }))
    }, me = (ee, Me) => {
      let Pe = Me._gl?.TEXTURE_2D;
      ee.isCube && (Pe = Me._gl?.TEXTURE_CUBE_MAP), Me._bindTextureDirectly(Pe, ee, !0)
    }, Oe = (ee, Me) => {
      const Pe = ee.xd();
      for (let fe = 0; fe < Me.fileInfo.images.length; fe++) {
        const Fe = Me.fileInfo.images[fe].levels[0];
        if (ee._invertVScale = ee.invertY, -1 === Me.format || Me.format === Be.cTFRGB565)
          if (ee.type = 10, ee.format = 4, !Pe._features.basisNeedsPOT || Math.log2(Fe.width) % 1 === 0 && Math.log2(Fe.height) % 1 === 0) ee._invertVScale = !ee.invertY, ee.width = Fe.width + 3 & -4, ee.height = Fe.height + 3 & -4, ee.samplingMode = 2, me(ee, Pe), Pe._uploadDataToTextureDirectly(ee, new Uint16Array(Fe.transcodedPixels.buffer), fe, 0, 4, !0);
          else {
            const Me = new Qe.b(Pe, 2);
            ee._invertVScale = ee.invertY, Me.type = 10, Me.format = 4, Me.width = Fe.width + 3 & -4, Me.height = Fe.height + 3 & -4, me(Me, Pe), Pe._uploadDataToTextureDirectly(Me, new Uint16Array(Fe.transcodedPixels.buffer), fe, 0, 4, !0), Pe._rescaleTexture(Me, ee, Pe.scenes[0], Pe._getInternalFormat(4), (() => {
              Pe._releaseTexture(Me), me(ee, Pe)
            }))
          }
        else {
          ee.width = Fe.width, ee.height = Fe.height, ee.generateMipMaps = Me.fileInfo.images[fe].levels.length > 1;
          const Be = Re.GetInternalFormatFromBasisFormat(Me.format, Pe);
          ee.format = Be, me(ee, Pe);
          const Qe = Me.fileInfo.images[fe].levels;
          for (let Me = 0; Me < Qe.length; Me++) {
            const Ee = Qe[Me];
            Pe._uploadCompressedDataToTextureDirectly(ee, Be, Ee.width, Ee.height, Ee.transcodedPixels, fe, Me)
          }!Pe._features.basisNeedsPOT || Math.log2(ee.width) % 1 === 0 && Math.log2(ee.height) % 1 === 0 || (Ee.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ee._cachedWrapU = Ne.d.CLAMP_ADDRESSMODE, ee._cachedWrapV = Ne.d.CLAMP_ADDRESSMODE)
        }
      }
    }, Re = {
      JSModuleURL: ge.JSModuleURL,
      WasmModuleURL: ge.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ee, Me) => {
        let Pe;
        switch (ee) {
          case Be.cTFETC1:
            Pe = 36196;
            break;
          case Be.cTFBC1:
            Pe = 33776;
            break;
          case Be.cTFBC4:
            Pe = 33779;
            break;
          case Be.cTFASTC_4x4:
            Pe = 37808;
            break;
          case Be.cTFETC2:
            Pe = 37496;
            break;
          case Be.cTFBC7:
            Pe = 36492
        }
        if (void 0 === Pe) throw "The chosen Basis transcoder format is not currently supported";
        return Pe
      },
      TranscodeAsync: de,
      LoadTextureFromTranscodeResult: Oe
    };
    class ue {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Me, Pe, Be, Ee) {
        if (Array.isArray(ee)) return;
        const Ne = Me.xd().getCaps(),
          Qe = {
            supportedCompressionFormats: {
              etc1: !!Ne.etc1,
              s3tc: !!Ne.s3tc,
              pvrtc: !!Ne.pvrtc,
              etc2: !!Ne.etc2,
              astc: !!Ne.astc,
              bc7: !!Ne.bptc
            }
          };
        de(ee, Qe).then((ee => {
          const Pe = ee.fileInfo.images[0].levels.length > 1 && Me.generateMipMaps;
          Oe(Me, ee), Me.xd()._setCubeMapTextureParams(Me, Pe), Me.isReady = !0, Me.onLoadedObservable.notifyObservers(Me), Me.onLoadedObservable.clear(), Be && Be()
        })).catch((ee => {
          fe.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Me.isReady = !0, Ee && Ee(ee)
        }))
      }
      loadData(ee, Me, Pe) {
        const Be = Me.xd().getCaps(),
          Ee = {
            supportedCompressionFormats: {
              etc1: !!Be.etc1,
              s3tc: !!Be.s3tc,
              pvrtc: !!Be.pvrtc,
              etc2: !!Be.etc2,
              astc: !!Be.astc,
              bc7: !!Be.bptc
            }
          };
        de(ee, Ee).then((ee => {
          const Be = ee.fileInfo.images[0].levels[0],
            fe = ee.fileInfo.images[0].levels.length > 1 && Me.generateMipMaps;
          Pe(Be.width, Be.height, fe, -1 !== ee.format, (() => {
            Oe(Me, ee)
          }))
        })).catch((ee => {
          fe.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), fe.f.Warn(`Failed to transcode Basis file: ${ee}`), Pe(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);