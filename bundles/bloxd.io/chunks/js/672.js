export const id = 672;
export const ids = [672];
export const modules = {
  57590: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      _BasisTextureLoader: () => me
    });
    var le, Me = je(44522),
      ae = je(42668),
      Re = je(44912),
      ne = je(44266);

    function Ye() {
      const ee = 0,
        Qe = 1,
        je = 2,
        le = 3,
        Me = 6,
        ae = 8,
        Re = 9,
        ne = 10,
        Ye = 14;
      let re = null;

      function oe(ee, Qe, je, le, Me) {
        const ae = ee.getImageTranscodedSizeInBytes(Qe, je, le);
        let Re = new Uint8Array(ae);
        if (!ee.transcodeImage(Re, Qe, je, le, 1, 0)) return null;
        if (Me) {
          Re = function(ee, Qe, je, le) {
            const Me = new Uint16Array(4),
              ae = new Uint16Array(je * le),
              Re = je / 4,
              ne = le / 4;
            for (let Ye = 0; Ye < ne; Ye++)
              for (let le = 0; le < Re; le++) {
                const ne = Qe + 8 * (Ye * Re + le);
                Me[0] = ee[ne] | ee[ne + 1] << 8, Me[1] = ee[ne + 2] | ee[ne + 3] << 8, Me[2] = (2 * (31 & Me[0]) + 1 * (31 & Me[1])) / 3 | (2 * (2016 & Me[0]) + 1 * (2016 & Me[1])) / 3 & 2016 | (2 * (63488 & Me[0]) + 1 * (63488 & Me[1])) / 3 & 63488, Me[3] = (2 * (31 & Me[1]) + 1 * (31 & Me[0])) / 3 | (2 * (2016 & Me[1]) + 1 * (2016 & Me[0])) / 3 & 2016 | (2 * (63488 & Me[1]) + 1 * (63488 & Me[0])) / 3 & 63488;
                for (let Qe = 0; Qe < 4; Qe++) {
                  const Re = ee[ne + 4 + Qe];
                  let re = (4 * Ye + Qe) * je + 4 * le;
                  ae[re++] = Me[3 & Re], ae[re++] = Me[Re >> 2 & 3], ae[re++] = Me[Re >> 4 & 3], ae[re] = Me[Re >> 6 & 3]
                }
              }
            return ae
          }(Re, 0, ee.getImageWidth(Qe, je) + 3 & -4, ee.getImageHeight(Qe, je) + 3 & -4)
        }
        return Re
      }
      onmessage = Ke => {
        if ("init" === Ke.data.action) {
          if (Ke.data.url) try {
            importScripts(Ke.data.url)
          } catch (ie) {
            postMessage({
              action: "error",
              error: ie
            })
          }
          re || (re = BASIS({
            wasmBinary: Ke.data.wasmBinary
          })), null !== re && re.then((ee => {
            BASIS = ee, ee.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Ke.data.action) {
          const re = Ke.data.config,
            ie = Ke.data.imageData,
            Ae = new BASIS.BasisFile(ie),
            we = function(ee) {
              const Qe = ee.getHasAlpha(),
                je = ee.getNumImages(),
                le = [];
              for (let Me = 0; Me < je; Me++) {
                const Qe = {
                    levels: []
                  },
                  je = ee.getNumLevels(Me);
                for (let le = 0; le < je; le++) {
                  const je = {
                    width: ee.getImageWidth(Me, le),
                    height: ee.getImageHeight(Me, le)
                  };
                  Qe.levels.push(je)
                }
                le.push(Qe)
              }
              return {
                hasAlpha: Qe,
                images: le
              }
            }(Ae);
          let fe = Ke.data.ignoreSupportedFormats ? null : function(re, oe) {
              let Ke = null;
              re.supportedCompressionFormats && (Ke = re.supportedCompressionFormats.astc ? ne : re.supportedCompressionFormats.bc7 ? Me : re.supportedCompressionFormats.s3tc ? oe.hasAlpha ? le : je : re.supportedCompressionFormats.pvrtc ? oe.hasAlpha ? Re : ae : re.supportedCompressionFormats.etc2 ? Qe : re.supportedCompressionFormats.etc1 ? ee : Ye);
              return Ke
            }(Ke.data.config, we),
            Ne = !1;
          null === fe && (Ne = !0, fe = we.hasAlpha ? le : je);
          let Pe = !0;
          Ae.startTranscoding() || (Pe = !1);
          const me = [];
          for (let ee = 0; ee < we.images.length && Pe; ee++) {
            const Qe = we.images[ee];
            if (void 0 === re.loadSingleImage || re.loadSingleImage === ee) {
              let je = Qe.levels.length;
              !1 === re.loadMipmapLevels && (je = 1);
              for (let le = 0; le < je; le++) {
                const je = Qe.levels[le],
                  Me = oe(Ae, ee, le, fe, Ne);
                if (!Me) {
                  Pe = !1;
                  break
                }
                je.transcodedPixels = Me, me.push(je.transcodedPixels.buffer)
              }
            }
          }
          Ae.close(), Ae.delete(), Ne && (fe = -1), Pe ? postMessage({
            action: "transcode",
            success: Pe,
            id: Ke.data.id,
            fileInfo: we,
            format: fe
          }, me) : postMessage({
            action: "transcode",
            success: Pe,
            id: Ke.data.id
          })
        }
      }
    }! function(ee) {
      ee[ee.cTFETC1 = 0] = "cTFETC1", ee[ee.cTFETC2 = 1] = "cTFETC2", ee[ee.cTFBC1 = 2] = "cTFBC1", ee[ee.cTFBC3 = 3] = "cTFBC3", ee[ee.cTFBC4 = 4] = "cTFBC4", ee[ee.cTFBC5 = 5] = "cTFBC5", ee[ee.cTFBC7 = 6] = "cTFBC7", ee[ee.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ee[ee.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ee[ee.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ee[ee.cTFATC_RGB = 11] = "cTFATC_RGB", ee[ee.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ee[ee.cTFRGBA32 = 13] = "cTFRGBA32", ee[ee.cTFRGB565 = 14] = "cTFRGB565", ee[ee.cTFBGR565 = 15] = "cTFBGR565", ee[ee.cTFRGBA4444 = 16] = "cTFRGBA4444", ee[ee.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ee[ee.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ee[ee.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ee[ee.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ee[ee.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(le || (le = {}));
    const re = {
      JSModuleURL: `${Me.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Me.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let oe = null,
      Ke = null,
      ie = 0;
    const Ae = async () => (oe || (oe = new Promise(((ee, Qe) => {
      Ke ? ee(Ke) : Me.f.LoadFileAsync(Me.f.GetBabylonScriptURL(re.WasmModuleURL)).then((je => {
        if ("function" !== typeof URL) return Qe("Basis transcoder requires an environment with a URL constructor");
        const le = URL.createObjectURL(new Blob([`(${Ye})()`], {
          type: "application/javascript"
        }));
        Ke = new Worker(le), async function(ee, Qe, je) {
          return await new Promise(((le, ae) => {
            const Re = Qe => {
              "init" === Qe.data.action ? (ee.removeEventListener("message", Re), le(ee)) : "error" === Qe.data.action && ae(Qe.data.error || "error initializing worker")
            };
            ee.addEventListener("message", Re), ee.postMessage({
              action: "init",
              url: je ? Me.f.GetBabylonScriptURL(je) : void 0,
              wasmBinary: Qe
            }, [Qe])
          }))
        }(Ke, je, re.JSModuleURL).then(ee, Qe)
      })).catch(Qe)
    }))), await oe), we = async (ee, Qe) => {
      const je = ee instanceof ArrayBuffer ? new Uint8Array(ee) : ee;
      return await new Promise(((ee, le) => {
        Ae().then((() => {
          const Me = ie++,
            ae = Qe => {
              "transcode" === Qe.data.action && Qe.data.id === Me && (Ke.removeEventListener("message", ae), Qe.data.success ? ee(Qe.data) : le("Transcode is not supported on this device"))
            };
          Ke.addEventListener("message", ae);
          const Re = new Uint8Array(je.byteLength);
          Re.set(new Uint8Array(je.buffer, je.byteOffset, je.byteLength)), Ke.postMessage({
            action: "transcode",
            id: Me,
            imageData: Re,
            config: Qe,
            ignoreSupportedFormats: false
          }, [Re.buffer])
        }), (ee => {
          le(ee)
        }))
      }))
    }, fe = (ee, Qe) => {
      let je = Qe._gl?.TEXTURE_2D;
      ee.isCube && (je = Qe._gl?.TEXTURE_CUBE_MAP), Qe._bindTextureDirectly(je, ee, !0)
    }, Ne = (ee, Qe) => {
      const je = ee.Dw();
      for (let Me = 0; Me < Qe.fileInfo.images.length; Me++) {
        const Ye = Qe.fileInfo.images[Me].levels[0];
        if (ee._invertVScale = ee.invertY, -1 === Qe.format || Qe.format === le.cTFRGB565)
          if (ee.type = 10, ee.format = 4, !je._features.basisNeedsPOT || Math.log2(Ye.width) % 1 === 0 && Math.log2(Ye.height) % 1 === 0) ee._invertVScale = !ee.invertY, ee.width = Ye.width + 3 & -4, ee.height = Ye.height + 3 & -4, ee.samplingMode = 2, fe(ee, je), je._uploadDataToTextureDirectly(ee, new Uint16Array(Ye.transcodedPixels.buffer), Me, 0, 4, !0);
          else {
            const Qe = new ne.c(je, 2);
            ee._invertVScale = ee.invertY, Qe.type = 10, Qe.format = 4, Qe.width = Ye.width + 3 & -4, Qe.height = Ye.height + 3 & -4, fe(Qe, je), je._uploadDataToTextureDirectly(Qe, new Uint16Array(Ye.transcodedPixels.buffer), Me, 0, 4, !0), je._rescaleTexture(Qe, ee, je.scenes[0], je._getInternalFormat(4), (() => {
              je._releaseTexture(Qe), fe(ee, je)
            }))
          }
        else {
          ee.width = Ye.width, ee.height = Ye.height, ee.generateMipMaps = Qe.fileInfo.images[Me].levels.length > 1;
          const le = Pe.GetInternalFormatFromBasisFormat(Qe.format, je);
          ee.format = le, fe(ee, je);
          const ne = Qe.fileInfo.images[Me].levels;
          for (let Qe = 0; Qe < ne.length; Qe++) {
            const ae = ne[Qe];
            je._uploadCompressedDataToTextureDirectly(ee, le, ae.width, ae.height, ae.transcodedPixels, Me, Qe)
          }!je._features.basisNeedsPOT || Math.log2(ee.width) % 1 === 0 && Math.log2(ee.height) % 1 === 0 || (ae.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ee._cachedWrapU = Re.d.CLAMP_ADDRESSMODE, ee._cachedWrapV = Re.d.CLAMP_ADDRESSMODE)
        }
      }
    }, Pe = {
      JSModuleURL: re.JSModuleURL,
      WasmModuleURL: re.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ee, Qe) => {
        let je;
        switch (ee) {
          case le.cTFETC1:
            je = 36196;
            break;
          case le.cTFBC1:
            je = 33776;
            break;
          case le.cTFBC4:
            je = 33779;
            break;
          case le.cTFASTC_4x4:
            je = 37808;
            break;
          case le.cTFETC2:
            je = 37496;
            break;
          case le.cTFBC7:
            je = 36492
        }
        if (void 0 === je) throw "The chosen Basis transcoder format is not currently supported";
        return je
      },
      TranscodeAsync: we,
      LoadTextureFromTranscodeResult: Ne
    };
    class me {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Qe, je, le, ae) {
        if (Array.isArray(ee)) return;
        const Re = Qe.Dw().getCaps(),
          ne = {
            supportedCompressionFormats: {
              etc1: !!Re.etc1,
              s3tc: !!Re.s3tc,
              pvrtc: !!Re.pvrtc,
              etc2: !!Re.etc2,
              astc: !!Re.astc,
              bc7: !!Re.bptc
            }
          };
        we(ee, ne).then((ee => {
          const je = ee.fileInfo.images[0].levels.length > 1 && Qe.generateMipMaps;
          Ne(Qe, ee), Qe.Dw()._setCubeMapTextureParams(Qe, je), Qe.isReady = !0, Qe.onLoadedObservable.notifyObservers(Qe), Qe.onLoadedObservable.clear(), le && le()
        })).catch((ee => {
          Me.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Qe.isReady = !0, ae && ae(ee)
        }))
      }
      loadData(ee, Qe, je) {
        const le = Qe.Dw().getCaps(),
          ae = {
            supportedCompressionFormats: {
              etc1: !!le.etc1,
              s3tc: !!le.s3tc,
              pvrtc: !!le.pvrtc,
              etc2: !!le.etc2,
              astc: !!le.astc,
              bc7: !!le.bptc
            }
          };
        we(ee, ae).then((ee => {
          const le = ee.fileInfo.images[0].levels[0],
            Me = ee.fileInfo.images[0].levels.length > 1 && Qe.generateMipMaps;
          je(le.width, le.height, Me, -1 !== ee.format, (() => {
            Ne(Qe, ee)
          }))
        })).catch((ee => {
          Me.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Me.f.Warn(`Failed to transcode Basis file: ${ee}`), je(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);