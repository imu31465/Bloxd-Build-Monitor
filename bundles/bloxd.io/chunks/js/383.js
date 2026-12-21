export const id = 383;
export const ids = [383];
export const modules = {
  55875: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      _BasisTextureLoader: () => Bk
    });
    var rk, Yk = jk(43420),
      Qk = jk(43185),
      wk = jk(45615),
      Tk = jk(43162);

    function ck() {
      const kk = 0,
        Rk = 1,
        jk = 2,
        rk = 3,
        Yk = 6,
        Qk = 8,
        wk = 9,
        Tk = 10,
        ck = 14;
      let yk = null;

      function Uk(kk, Rk, jk, rk, Yk) {
        const Qk = kk.getImageTranscodedSizeInBytes(Rk, jk, rk);
        let wk = new Uint8Array(Qk);
        if (!kk.transcodeImage(wk, Rk, jk, rk, 1, 0)) return null;
        if (Yk) {
          wk = function(kk, Rk, jk, rk) {
            const Yk = new Uint16Array(4),
              Qk = new Uint16Array(jk * rk),
              wk = jk / 4,
              Tk = rk / 4;
            for (let ck = 0; ck < Tk; ck++)
              for (let rk = 0; rk < wk; rk++) {
                const Tk = Rk + 8 * (ck * wk + rk);
                Yk[0] = kk[Tk] | kk[Tk + 1] << 8, Yk[1] = kk[Tk + 2] | kk[Tk + 3] << 8, Yk[2] = (2 * (31 & Yk[0]) + 1 * (31 & Yk[1])) / 3 | (2 * (2016 & Yk[0]) + 1 * (2016 & Yk[1])) / 3 & 2016 | (2 * (63488 & Yk[0]) + 1 * (63488 & Yk[1])) / 3 & 63488, Yk[3] = (2 * (31 & Yk[1]) + 1 * (31 & Yk[0])) / 3 | (2 * (2016 & Yk[1]) + 1 * (2016 & Yk[0])) / 3 & 2016 | (2 * (63488 & Yk[1]) + 1 * (63488 & Yk[0])) / 3 & 63488;
                for (let Rk = 0; Rk < 4; Rk++) {
                  const wk = kk[Tk + 4 + Rk];
                  let yk = (4 * ck + Rk) * jk + 4 * rk;
                  Qk[yk++] = Yk[3 & wk], Qk[yk++] = Yk[wk >> 2 & 3], Qk[yk++] = Yk[wk >> 4 & 3], Qk[yk] = Yk[wk >> 6 & 3]
                }
              }
            return Qk
          }(wk, 0, kk.getImageWidth(Rk, jk) + 3 & -4, kk.getImageHeight(Rk, jk) + 3 & -4)
        }
        return wk
      }
      onmessage = Ak => {
        if ("init" === Ak.data.action) {
          if (Ak.data.url) try {
            importScripts(Ak.data.url)
          } catch (Ck) {
            postMessage({
              action: "error",
              error: Ck
            })
          }
          yk || (yk = BASIS({
            wasmBinary: Ak.data.wasmBinary
          })), null !== yk && yk.then((kk => {
            BASIS = kk, kk.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Ak.data.action) {
          const yk = Ak.data.config,
            Ck = Ak.data.imageData,
            Ek = new BASIS.BasisFile(Ck),
            Gk = function(kk) {
              const Rk = kk.getHasAlpha(),
                jk = kk.getNumImages(),
                rk = [];
              for (let Yk = 0; Yk < jk; Yk++) {
                const Rk = {
                    levels: []
                  },
                  jk = kk.getNumLevels(Yk);
                for (let rk = 0; rk < jk; rk++) {
                  const jk = {
                    width: kk.getImageWidth(Yk, rk),
                    height: kk.getImageHeight(Yk, rk)
                  };
                  Rk.levels.push(jk)
                }
                rk.push(Rk)
              }
              return {
                hasAlpha: Rk,
                images: rk
              }
            }(Ek);
          let Lk = Ak.data.ignoreSupportedFormats ? null : function(yk, Uk) {
              let Ak = null;
              yk.supportedCompressionFormats && (Ak = yk.supportedCompressionFormats.astc ? Tk : yk.supportedCompressionFormats.bc7 ? Yk : yk.supportedCompressionFormats.s3tc ? Uk.hasAlpha ? rk : jk : yk.supportedCompressionFormats.pvrtc ? Uk.hasAlpha ? wk : Qk : yk.supportedCompressionFormats.etc2 ? Rk : yk.supportedCompressionFormats.etc1 ? kk : ck);
              return Ak
            }(Ak.data.config, Gk),
            Dk = !1;
          null === Lk && (Dk = !0, Lk = Gk.hasAlpha ? rk : jk);
          let bk = !0;
          Ek.startTranscoding() || (bk = !1);
          const Bk = [];
          for (let kk = 0; kk < Gk.images.length && bk; kk++) {
            const Rk = Gk.images[kk];
            if (void 0 === yk.loadSingleImage || yk.loadSingleImage === kk) {
              let jk = Rk.levels.length;
              !1 === yk.loadMipmapLevels && (jk = 1);
              for (let rk = 0; rk < jk; rk++) {
                const jk = Rk.levels[rk],
                  Yk = Uk(Ek, kk, rk, Lk, Dk);
                if (!Yk) {
                  bk = !1;
                  break
                }
                jk.transcodedPixels = Yk, Bk.push(jk.transcodedPixels.buffer)
              }
            }
          }
          Ek.close(), Ek.delete(), Dk && (Lk = -1), bk ? postMessage({
            action: "transcode",
            success: bk,
            id: Ak.data.id,
            fileInfo: Gk,
            format: Lk
          }, Bk) : postMessage({
            action: "transcode",
            success: bk,
            id: Ak.data.id
          })
        }
      }
    }! function(kk) {
      kk[kk.cTFETC1 = 0] = "cTFETC1", kk[kk.cTFETC2 = 1] = "cTFETC2", kk[kk.cTFBC1 = 2] = "cTFBC1", kk[kk.cTFBC3 = 3] = "cTFBC3", kk[kk.cTFBC4 = 4] = "cTFBC4", kk[kk.cTFBC5 = 5] = "cTFBC5", kk[kk.cTFBC7 = 6] = "cTFBC7", kk[kk.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", kk[kk.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", kk[kk.cTFASTC_4x4 = 10] = "cTFASTC_4x4", kk[kk.cTFATC_RGB = 11] = "cTFATC_RGB", kk[kk.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", kk[kk.cTFRGBA32 = 13] = "cTFRGBA32", kk[kk.cTFRGB565 = 14] = "cTFRGB565", kk[kk.cTFBGR565 = 15] = "cTFBGR565", kk[kk.cTFRGBA4444 = 16] = "cTFRGBA4444", kk[kk.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", kk[kk.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", kk[kk.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", kk[kk.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", kk[kk.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(rk || (rk = {}));
    const yk = {
      JSModuleURL: `${Yk.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Yk.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Uk = null,
      Ak = null,
      Ck = 0;
    const Ek = async () => (Uk || (Uk = new Promise(((kk, Rk) => {
      Ak ? kk(Ak) : Yk.f.LoadFileAsync(Yk.f.GetBabylonScriptURL(yk.WasmModuleURL)).then((jk => {
        if ("function" !== typeof URL) return Rk("Basis transcoder requires an environment with a URL constructor");
        const rk = URL.createObjectURL(new Blob([`(${ck})()`], {
          type: "application/javascript"
        }));
        Ak = new Worker(rk), async function(kk, Rk, jk) {
          return await new Promise(((rk, Qk) => {
            const wk = Rk => {
              "init" === Rk.data.action ? (kk.removeEventListener("message", wk), rk(kk)) : "error" === Rk.data.action && Qk(Rk.data.error || "error initializing worker")
            };
            kk.addEventListener("message", wk), kk.postMessage({
              action: "init",
              url: jk ? Yk.f.GetBabylonScriptURL(jk) : void 0,
              wasmBinary: Rk
            }, [Rk])
          }))
        }(Ak, jk, yk.JSModuleURL).then(kk, Rk)
      })).catch(Rk)
    }))), await Uk), Gk = async (kk, Rk) => {
      const jk = kk instanceof ArrayBuffer ? new Uint8Array(kk) : kk;
      return await new Promise(((kk, rk) => {
        Ek().then((() => {
          const Yk = Ck++,
            Qk = Rk => {
              "transcode" === Rk.data.action && Rk.data.id === Yk && (Ak.removeEventListener("message", Qk), Rk.data.success ? kk(Rk.data) : rk("Transcode is not supported on this device"))
            };
          Ak.addEventListener("message", Qk);
          const wk = new Uint8Array(jk.byteLength);
          wk.set(new Uint8Array(jk.buffer, jk.byteOffset, jk.byteLength)), Ak.postMessage({
            action: "transcode",
            id: Yk,
            imageData: wk,
            config: Rk,
            ignoreSupportedFormats: false
          }, [wk.buffer])
        }), (kk => {
          rk(kk)
        }))
      }))
    }, Lk = (kk, Rk) => {
      let jk = Rk._gl?.TEXTURE_2D;
      kk.isCube && (jk = Rk._gl?.TEXTURE_CUBE_MAP), Rk._bindTextureDirectly(jk, kk, !0)
    }, Dk = (kk, Rk) => {
      const jk = kk.YB();
      for (let Yk = 0; Yk < Rk.fileInfo.images.length; Yk++) {
        const ck = Rk.fileInfo.images[Yk].levels[0];
        if (kk._invertVScale = kk.invertY, -1 === Rk.format || Rk.format === rk.cTFRGB565)
          if (kk.type = 10, kk.format = 4, !jk._features.basisNeedsPOT || Math.log2(ck.width) % 1 === 0 && Math.log2(ck.height) % 1 === 0) kk._invertVScale = !kk.invertY, kk.width = ck.width + 3 & -4, kk.height = ck.height + 3 & -4, kk.samplingMode = 2, Lk(kk, jk), jk._uploadDataToTextureDirectly(kk, new Uint16Array(ck.transcodedPixels.buffer), Yk, 0, 4, !0);
          else {
            const Rk = new Tk.e(jk, 2);
            kk._invertVScale = kk.invertY, Rk.type = 10, Rk.format = 4, Rk.width = ck.width + 3 & -4, Rk.height = ck.height + 3 & -4, Lk(Rk, jk), jk._uploadDataToTextureDirectly(Rk, new Uint16Array(ck.transcodedPixels.buffer), Yk, 0, 4, !0), jk._rescaleTexture(Rk, kk, jk.scenes[0], jk._getInternalFormat(4), (() => {
              jk._releaseTexture(Rk), Lk(kk, jk)
            }))
          }
        else {
          kk.width = ck.width, kk.height = ck.height, kk.generateMipMaps = Rk.fileInfo.images[Yk].levels.length > 1;
          const rk = bk.GetInternalFormatFromBasisFormat(Rk.format, jk);
          kk.format = rk, Lk(kk, jk);
          const Tk = Rk.fileInfo.images[Yk].levels;
          for (let Rk = 0; Rk < Tk.length; Rk++) {
            const Qk = Tk[Rk];
            jk._uploadCompressedDataToTextureDirectly(kk, rk, Qk.width, Qk.height, Qk.transcodedPixels, Yk, Rk)
          }!jk._features.basisNeedsPOT || Math.log2(kk.width) % 1 === 0 && Math.log2(kk.height) % 1 === 0 || (Qk.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), kk._cachedWrapU = wk.g.CLAMP_ADDRESSMODE, kk._cachedWrapV = wk.g.CLAMP_ADDRESSMODE)
        }
      }
    }, bk = {
      JSModuleURL: yk.JSModuleURL,
      WasmModuleURL: yk.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (kk, Rk) => {
        let jk;
        switch (kk) {
          case rk.cTFETC1:
            jk = 36196;
            break;
          case rk.cTFBC1:
            jk = 33776;
            break;
          case rk.cTFBC4:
            jk = 33779;
            break;
          case rk.cTFASTC_4x4:
            jk = 37808;
            break;
          case rk.cTFETC2:
            jk = 37496;
            break;
          case rk.cTFBC7:
            jk = 36492
        }
        if (void 0 === jk) throw "The chosen Basis transcoder format is not currently supported";
        return jk
      },
      TranscodeAsync: Gk,
      LoadTextureFromTranscodeResult: Dk
    };
    class Bk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, Rk, jk, rk, Qk) {
        if (Array.isArray(kk)) return;
        const wk = Rk.YB().getCaps(),
          Tk = {
            supportedCompressionFormats: {
              etc1: !!wk.etc1,
              s3tc: !!wk.s3tc,
              pvrtc: !!wk.pvrtc,
              etc2: !!wk.etc2,
              astc: !!wk.astc,
              bc7: !!wk.bptc
            }
          };
        Gk(kk, Tk).then((kk => {
          const jk = kk.fileInfo.images[0].levels.length > 1 && Rk.generateMipMaps;
          Dk(Rk, kk), Rk.YB()._setCubeMapTextureParams(Rk, jk), Rk.isReady = !0, Rk.onLoadedObservable.notifyObservers(Rk), Rk.onLoadedObservable.clear(), rk && rk()
        })).catch((kk => {
          Yk.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Rk.isReady = !0, Qk && Qk(kk)
        }))
      }
      loadData(kk, Rk, jk) {
        const rk = Rk.YB().getCaps(),
          Qk = {
            supportedCompressionFormats: {
              etc1: !!rk.etc1,
              s3tc: !!rk.s3tc,
              pvrtc: !!rk.pvrtc,
              etc2: !!rk.etc2,
              astc: !!rk.astc,
              bc7: !!rk.bptc
            }
          };
        Gk(kk, Qk).then((kk => {
          const rk = kk.fileInfo.images[0].levels[0],
            Yk = kk.fileInfo.images[0].levels.length > 1 && Rk.generateMipMaps;
          jk(rk.width, rk.height, Yk, -1 !== kk.format, (() => {
            Dk(Rk, kk)
          }))
        })).catch((kk => {
          Yk.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Yk.f.Warn(`Failed to transcode Basis file: ${kk}`), jk(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);