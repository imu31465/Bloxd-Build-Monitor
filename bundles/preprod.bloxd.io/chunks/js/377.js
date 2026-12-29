export const id = 377;
export const ids = [377];
export const modules = {
  55801: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      _BasisTextureLoader: () => ck
    });
    var Xk, Sk = Ck(44267),
      Tk = Ck(44041),
      wk = Ck(55803),
      ik = Ck(44006);

    function Gk() {
      const kk = 0,
        ek = 1,
        Ck = 2,
        Xk = 3,
        Sk = 6,
        Tk = 8,
        wk = 9,
        ik = 10,
        Gk = 14;
      let Vk = null;

      function Yk(kk, ek, Ck, Xk, Sk) {
        const Tk = kk.getImageTranscodedSizeInBytes(ek, Ck, Xk);
        let wk = new Uint8Array(Tk);
        if (!kk.transcodeImage(wk, ek, Ck, Xk, 1, 0)) return null;
        if (Sk) {
          wk = function(kk, ek, Ck, Xk) {
            const Sk = new Uint16Array(4),
              Tk = new Uint16Array(Ck * Xk),
              wk = Ck / 4,
              ik = Xk / 4;
            for (let Gk = 0; Gk < ik; Gk++)
              for (let Xk = 0; Xk < wk; Xk++) {
                const ik = ek + 8 * (Gk * wk + Xk);
                Sk[0] = kk[ik] | kk[ik + 1] << 8, Sk[1] = kk[ik + 2] | kk[ik + 3] << 8, Sk[2] = (2 * (31 & Sk[0]) + 1 * (31 & Sk[1])) / 3 | (2 * (2016 & Sk[0]) + 1 * (2016 & Sk[1])) / 3 & 2016 | (2 * (63488 & Sk[0]) + 1 * (63488 & Sk[1])) / 3 & 63488, Sk[3] = (2 * (31 & Sk[1]) + 1 * (31 & Sk[0])) / 3 | (2 * (2016 & Sk[1]) + 1 * (2016 & Sk[0])) / 3 & 2016 | (2 * (63488 & Sk[1]) + 1 * (63488 & Sk[0])) / 3 & 63488;
                for (let ek = 0; ek < 4; ek++) {
                  const wk = kk[ik + 4 + ek];
                  let Vk = (4 * Gk + ek) * Ck + 4 * Xk;
                  Tk[Vk++] = Sk[3 & wk], Tk[Vk++] = Sk[wk >> 2 & 3], Tk[Vk++] = Sk[wk >> 4 & 3], Tk[Vk] = Sk[wk >> 6 & 3]
                }
              }
            return Tk
          }(wk, 0, kk.getImageWidth(ek, Ck) + 3 & -4, kk.getImageHeight(ek, Ck) + 3 & -4)
        }
        return wk
      }
      onmessage = dk => {
        if ("init" === dk.data.action) {
          if (dk.data.url) try {
            importScripts(dk.data.url)
          } catch (uk) {
            postMessage({
              action: "error",
              error: uk
            })
          }
          Vk || (Vk = BASIS({
            wasmBinary: dk.data.wasmBinary
          })), null !== Vk && Vk.then((kk => {
            BASIS = kk, kk.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === dk.data.action) {
          const Vk = dk.data.config,
            uk = dk.data.imageData,
            Kk = new BASIS.BasisFile(uk),
            Qk = function(kk) {
              const ek = kk.getHasAlpha(),
                Ck = kk.getNumImages(),
                Xk = [];
              for (let Sk = 0; Sk < Ck; Sk++) {
                const ek = {
                    levels: []
                  },
                  Ck = kk.getNumLevels(Sk);
                for (let Xk = 0; Xk < Ck; Xk++) {
                  const Ck = {
                    width: kk.getImageWidth(Sk, Xk),
                    height: kk.getImageHeight(Sk, Xk)
                  };
                  ek.levels.push(Ck)
                }
                Xk.push(ek)
              }
              return {
                hasAlpha: ek,
                images: Xk
              }
            }(Kk);
          let Jk = dk.data.ignoreSupportedFormats ? null : function(Vk, Yk) {
              let dk = null;
              Vk.supportedCompressionFormats && (dk = Vk.supportedCompressionFormats.astc ? ik : Vk.supportedCompressionFormats.bc7 ? Sk : Vk.supportedCompressionFormats.s3tc ? Yk.hasAlpha ? Xk : Ck : Vk.supportedCompressionFormats.pvrtc ? Yk.hasAlpha ? wk : Tk : Vk.supportedCompressionFormats.etc2 ? ek : Vk.supportedCompressionFormats.etc1 ? kk : Gk);
              return dk
            }(dk.data.config, Qk),
            Pk = !1;
          null === Jk && (Pk = !0, Jk = Qk.hasAlpha ? Xk : Ck);
          let xk = !0;
          Kk.startTranscoding() || (xk = !1);
          const ck = [];
          for (let kk = 0; kk < Qk.images.length && xk; kk++) {
            const ek = Qk.images[kk];
            if (void 0 === Vk.loadSingleImage || Vk.loadSingleImage === kk) {
              let Ck = ek.levels.length;
              !1 === Vk.loadMipmapLevels && (Ck = 1);
              for (let Xk = 0; Xk < Ck; Xk++) {
                const Ck = ek.levels[Xk],
                  Sk = Yk(Kk, kk, Xk, Jk, Pk);
                if (!Sk) {
                  xk = !1;
                  break
                }
                Ck.transcodedPixels = Sk, ck.push(Ck.transcodedPixels.buffer)
              }
            }
          }
          Kk.close(), Kk.delete(), Pk && (Jk = -1), xk ? postMessage({
            action: "transcode",
            success: xk,
            id: dk.data.id,
            fileInfo: Qk,
            format: Jk
          }, ck) : postMessage({
            action: "transcode",
            success: xk,
            id: dk.data.id
          })
        }
      }
    }! function(kk) {
      kk[kk.cTFETC1 = 0] = "cTFETC1", kk[kk.cTFETC2 = 1] = "cTFETC2", kk[kk.cTFBC1 = 2] = "cTFBC1", kk[kk.cTFBC3 = 3] = "cTFBC3", kk[kk.cTFBC4 = 4] = "cTFBC4", kk[kk.cTFBC5 = 5] = "cTFBC5", kk[kk.cTFBC7 = 6] = "cTFBC7", kk[kk.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", kk[kk.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", kk[kk.cTFASTC_4x4 = 10] = "cTFASTC_4x4", kk[kk.cTFATC_RGB = 11] = "cTFATC_RGB", kk[kk.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", kk[kk.cTFRGBA32 = 13] = "cTFRGBA32", kk[kk.cTFRGB565 = 14] = "cTFRGB565", kk[kk.cTFBGR565 = 15] = "cTFBGR565", kk[kk.cTFRGBA4444 = 16] = "cTFRGBA4444", kk[kk.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", kk[kk.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", kk[kk.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", kk[kk.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", kk[kk.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Xk || (Xk = {}));
    const Vk = {
      JSModuleURL: `${Sk.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Sk.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Yk = null,
      dk = null,
      uk = 0;
    const Kk = async () => (Yk || (Yk = new Promise(((kk, ek) => {
      dk ? kk(dk) : Sk.g.LoadFileAsync(Sk.g.GetBabylonScriptURL(Vk.WasmModuleURL)).then((Ck => {
        if ("function" !== typeof URL) return ek("Basis transcoder requires an environment with a URL constructor");
        const Xk = URL.createObjectURL(new Blob([`(${Gk})()`], {
          type: "application/javascript"
        }));
        dk = new Worker(Xk), async function(kk, ek, Ck) {
          return await new Promise(((Xk, Tk) => {
            const wk = ek => {
              "init" === ek.data.action ? (kk.removeEventListener("message", wk), Xk(kk)) : "error" === ek.data.action && Tk(ek.data.error || "error initializing worker")
            };
            kk.addEventListener("message", wk), kk.postMessage({
              action: "init",
              url: Ck ? Sk.g.GetBabylonScriptURL(Ck) : void 0,
              wasmBinary: ek
            }, [ek])
          }))
        }(dk, Ck, Vk.JSModuleURL).then(kk, ek)
      })).catch(ek)
    }))), await Yk), Qk = async (kk, ek) => {
      const Ck = kk instanceof ArrayBuffer ? new Uint8Array(kk) : kk;
      return await new Promise(((kk, Xk) => {
        Kk().then((() => {
          const Sk = uk++,
            Tk = ek => {
              "transcode" === ek.data.action && ek.data.id === Sk && (dk.removeEventListener("message", Tk), ek.data.success ? kk(ek.data) : Xk("Transcode is not supported on this device"))
            };
          dk.addEventListener("message", Tk);
          const wk = new Uint8Array(Ck.byteLength);
          wk.set(new Uint8Array(Ck.buffer, Ck.byteOffset, Ck.byteLength)), dk.postMessage({
            action: "transcode",
            id: Sk,
            imageData: wk,
            config: ek,
            ignoreSupportedFormats: false
          }, [wk.buffer])
        }), (kk => {
          Xk(kk)
        }))
      }))
    }, Jk = (kk, ek) => {
      let Ck = ek._gl?.TEXTURE_2D;
      kk.isCube && (Ck = ek._gl?.TEXTURE_CUBE_MAP), ek._bindTextureDirectly(Ck, kk, !0)
    }, Pk = (kk, ek) => {
      const Ck = kk.xJ();
      for (let Sk = 0; Sk < ek.fileInfo.images.length; Sk++) {
        const Gk = ek.fileInfo.images[Sk].levels[0];
        if (kk._invertVScale = kk.invertY, -1 === ek.format || ek.format === Xk.cTFRGB565)
          if (kk.type = 10, kk.format = 4, !Ck._features.basisNeedsPOT || Math.log2(Gk.width) % 1 === 0 && Math.log2(Gk.height) % 1 === 0) kk._invertVScale = !kk.invertY, kk.width = Gk.width + 3 & -4, kk.height = Gk.height + 3 & -4, kk.samplingMode = 2, Jk(kk, Ck), Ck._uploadDataToTextureDirectly(kk, new Uint16Array(Gk.transcodedPixels.buffer), Sk, 0, 4, !0);
          else {
            const ek = new ik.b(Ck, 2);
            kk._invertVScale = kk.invertY, ek.type = 10, ek.format = 4, ek.width = Gk.width + 3 & -4, ek.height = Gk.height + 3 & -4, Jk(ek, Ck), Ck._uploadDataToTextureDirectly(ek, new Uint16Array(Gk.transcodedPixels.buffer), Sk, 0, 4, !0), Ck._rescaleTexture(ek, kk, Ck.scenes[0], Ck._getInternalFormat(4), (() => {
              Ck._releaseTexture(ek), Jk(kk, Ck)
            }))
          }
        else {
          kk.width = Gk.width, kk.height = Gk.height, kk.generateMipMaps = ek.fileInfo.images[Sk].levels.length > 1;
          const Xk = xk.GetInternalFormatFromBasisFormat(ek.format, Ck);
          kk.format = Xk, Jk(kk, Ck);
          const ik = ek.fileInfo.images[Sk].levels;
          for (let ek = 0; ek < ik.length; ek++) {
            const Tk = ik[ek];
            Ck._uploadCompressedDataToTextureDirectly(kk, Xk, Tk.width, Tk.height, Tk.transcodedPixels, Sk, ek)
          }!Ck._features.basisNeedsPOT || Math.log2(kk.width) % 1 === 0 && Math.log2(kk.height) % 1 === 0 || (Tk.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), kk._cachedWrapU = wk.d.CLAMP_ADDRESSMODE, kk._cachedWrapV = wk.d.CLAMP_ADDRESSMODE)
        }
      }
    }, xk = {
      JSModuleURL: Vk.JSModuleURL,
      WasmModuleURL: Vk.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (kk, ek) => {
        let Ck;
        switch (kk) {
          case Xk.cTFETC1:
            Ck = 36196;
            break;
          case Xk.cTFBC1:
            Ck = 33776;
            break;
          case Xk.cTFBC4:
            Ck = 33779;
            break;
          case Xk.cTFASTC_4x4:
            Ck = 37808;
            break;
          case Xk.cTFETC2:
            Ck = 37496;
            break;
          case Xk.cTFBC7:
            Ck = 36492
        }
        if (void 0 === Ck) throw "The chosen Basis transcoder format is not currently supported";
        return Ck
      },
      TranscodeAsync: Qk,
      LoadTextureFromTranscodeResult: Pk
    };
    class ck {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, ek, Ck, Xk, Tk) {
        if (Array.isArray(kk)) return;
        const wk = ek.xJ().getCaps(),
          ik = {
            supportedCompressionFormats: {
              etc1: !!wk.etc1,
              s3tc: !!wk.s3tc,
              pvrtc: !!wk.pvrtc,
              etc2: !!wk.etc2,
              astc: !!wk.astc,
              bc7: !!wk.bptc
            }
          };
        Qk(kk, ik).then((kk => {
          const Ck = kk.fileInfo.images[0].levels.length > 1 && ek.generateMipMaps;
          Pk(ek, kk), ek.xJ()._setCubeMapTextureParams(ek, Ck), ek.isReady = !0, ek.onLoadedObservable.notifyObservers(ek), ek.onLoadedObservable.clear(), Xk && Xk()
        })).catch((kk => {
          Sk.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), ek.isReady = !0, Tk && Tk(kk)
        }))
      }
      loadData(kk, ek, Ck) {
        const Xk = ek.xJ().getCaps(),
          Tk = {
            supportedCompressionFormats: {
              etc1: !!Xk.etc1,
              s3tc: !!Xk.s3tc,
              pvrtc: !!Xk.pvrtc,
              etc2: !!Xk.etc2,
              astc: !!Xk.astc,
              bc7: !!Xk.bptc
            }
          };
        Qk(kk, Tk).then((kk => {
          const Xk = kk.fileInfo.images[0].levels[0],
            Sk = kk.fileInfo.images[0].levels.length > 1 && ek.generateMipMaps;
          Ck(Xk.width, Xk.height, Sk, -1 !== kk.format, (() => {
            Pk(ek, kk)
          }))
        })).catch((kk => {
          Sk.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Sk.g.Warn(`Failed to transcode Basis file: ${kk}`), Ck(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);