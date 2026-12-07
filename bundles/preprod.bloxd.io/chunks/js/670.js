export const id = 670;
export const ids = [670];
export const modules = {
  57411: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      _BasisTextureLoader: () => ab
    });
    var Yb, Vb = Qb(44290),
      Hb = Qb(42366),
      Sb = Qb(44671),
      rb = Qb(44007);

    function fb() {
      const bb = 0,
        Lb = 1,
        Qb = 2,
        Yb = 3,
        Vb = 6,
        Hb = 8,
        Sb = 9,
        rb = 10,
        fb = 14;
      let mb = null;

      function Ab(bb, Lb, Qb, Yb, Vb) {
        const Hb = bb.getImageTranscodedSizeInBytes(Lb, Qb, Yb);
        let Sb = new Uint8Array(Hb);
        if (!bb.transcodeImage(Sb, Lb, Qb, Yb, 1, 0)) return null;
        if (Vb) {
          Sb = function(bb, Lb, Qb, Yb) {
            const Vb = new Uint16Array(4),
              Hb = new Uint16Array(Qb * Yb),
              Sb = Qb / 4,
              rb = Yb / 4;
            for (let fb = 0; fb < rb; fb++)
              for (let Yb = 0; Yb < Sb; Yb++) {
                const rb = Lb + 8 * (fb * Sb + Yb);
                Vb[0] = bb[rb] | bb[rb + 1] << 8, Vb[1] = bb[rb + 2] | bb[rb + 3] << 8, Vb[2] = (2 * (31 & Vb[0]) + 1 * (31 & Vb[1])) / 3 | (2 * (2016 & Vb[0]) + 1 * (2016 & Vb[1])) / 3 & 2016 | (2 * (63488 & Vb[0]) + 1 * (63488 & Vb[1])) / 3 & 63488, Vb[3] = (2 * (31 & Vb[1]) + 1 * (31 & Vb[0])) / 3 | (2 * (2016 & Vb[1]) + 1 * (2016 & Vb[0])) / 3 & 2016 | (2 * (63488 & Vb[1]) + 1 * (63488 & Vb[0])) / 3 & 63488;
                for (let Lb = 0; Lb < 4; Lb++) {
                  const Sb = bb[rb + 4 + Lb];
                  let mb = (4 * fb + Lb) * Qb + 4 * Yb;
                  Hb[mb++] = Vb[3 & Sb], Hb[mb++] = Vb[Sb >> 2 & 3], Hb[mb++] = Vb[Sb >> 4 & 3], Hb[mb] = Vb[Sb >> 6 & 3]
                }
              }
            return Hb
          }(Sb, 0, bb.getImageWidth(Lb, Qb) + 3 & -4, bb.getImageHeight(Lb, Qb) + 3 & -4)
        }
        return Sb
      }
      onmessage = Fb => {
        if ("init" === Fb.data.action) {
          if (Fb.data.url) try {
            importScripts(Fb.data.url)
          } catch (wb) {
            postMessage({
              action: "error",
              error: wb
            })
          }
          mb || (mb = BASIS({
            wasmBinary: Fb.data.wasmBinary
          })), null !== mb && mb.then((bb => {
            BASIS = bb, bb.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Fb.data.action) {
          const mb = Fb.data.config,
            wb = Fb.data.imageData,
            Xb = new BASIS.BasisFile(wb),
            Gb = function(bb) {
              const Lb = bb.getHasAlpha(),
                Qb = bb.getNumImages(),
                Yb = [];
              for (let Vb = 0; Vb < Qb; Vb++) {
                const Lb = {
                    levels: []
                  },
                  Qb = bb.getNumLevels(Vb);
                for (let Yb = 0; Yb < Qb; Yb++) {
                  const Qb = {
                    width: bb.getImageWidth(Vb, Yb),
                    height: bb.getImageHeight(Vb, Yb)
                  };
                  Lb.levels.push(Qb)
                }
                Yb.push(Lb)
              }
              return {
                hasAlpha: Lb,
                images: Yb
              }
            }(Xb);
          let Tb = Fb.data.ignoreSupportedFormats ? null : function(mb, Ab) {
              let Fb = null;
              mb.supportedCompressionFormats && (Fb = mb.supportedCompressionFormats.astc ? rb : mb.supportedCompressionFormats.bc7 ? Vb : mb.supportedCompressionFormats.s3tc ? Ab.hasAlpha ? Yb : Qb : mb.supportedCompressionFormats.pvrtc ? Ab.hasAlpha ? Sb : Hb : mb.supportedCompressionFormats.etc2 ? Lb : mb.supportedCompressionFormats.etc1 ? bb : fb);
              return Fb
            }(Fb.data.config, Gb),
            kb = !1;
          null === Tb && (kb = !0, Tb = Gb.hasAlpha ? Yb : Qb);
          let ib = !0;
          Xb.startTranscoding() || (ib = !1);
          const ab = [];
          for (let bb = 0; bb < Gb.images.length && ib; bb++) {
            const Lb = Gb.images[bb];
            if (void 0 === mb.loadSingleImage || mb.loadSingleImage === bb) {
              let Qb = Lb.levels.length;
              !1 === mb.loadMipmapLevels && (Qb = 1);
              for (let Yb = 0; Yb < Qb; Yb++) {
                const Qb = Lb.levels[Yb],
                  Vb = Ab(Xb, bb, Yb, Tb, kb);
                if (!Vb) {
                  ib = !1;
                  break
                }
                Qb.transcodedPixels = Vb, ab.push(Qb.transcodedPixels.buffer)
              }
            }
          }
          Xb.close(), Xb.delete(), kb && (Tb = -1), ib ? postMessage({
            action: "transcode",
            success: ib,
            id: Fb.data.id,
            fileInfo: Gb,
            format: Tb
          }, ab) : postMessage({
            action: "transcode",
            success: ib,
            id: Fb.data.id
          })
        }
      }
    }! function(bb) {
      bb[bb.cTFETC1 = 0] = "cTFETC1", bb[bb.cTFETC2 = 1] = "cTFETC2", bb[bb.cTFBC1 = 2] = "cTFBC1", bb[bb.cTFBC3 = 3] = "cTFBC3", bb[bb.cTFBC4 = 4] = "cTFBC4", bb[bb.cTFBC5 = 5] = "cTFBC5", bb[bb.cTFBC7 = 6] = "cTFBC7", bb[bb.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", bb[bb.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", bb[bb.cTFASTC_4x4 = 10] = "cTFASTC_4x4", bb[bb.cTFATC_RGB = 11] = "cTFATC_RGB", bb[bb.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", bb[bb.cTFRGBA32 = 13] = "cTFRGBA32", bb[bb.cTFRGB565 = 14] = "cTFRGB565", bb[bb.cTFBGR565 = 15] = "cTFBGR565", bb[bb.cTFRGBA4444 = 16] = "cTFRGBA4444", bb[bb.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", bb[bb.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", bb[bb.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", bb[bb.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", bb[bb.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Yb || (Yb = {}));
    const mb = {
      JSModuleURL: `${Vb.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Vb.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Ab = null,
      Fb = null,
      wb = 0;
    const Xb = async () => (Ab || (Ab = new Promise(((bb, Lb) => {
      Fb ? bb(Fb) : Vb.g.LoadFileAsync(Vb.g.GetBabylonScriptURL(mb.WasmModuleURL)).then((Qb => {
        if ("function" !== typeof URL) return Lb("Basis transcoder requires an environment with a URL constructor");
        const Yb = URL.createObjectURL(new Blob([`(${fb})()`], {
          type: "application/javascript"
        }));
        Fb = new Worker(Yb), async function(bb, Lb, Qb) {
          return await new Promise(((Yb, Hb) => {
            const Sb = Lb => {
              "init" === Lb.data.action ? (bb.removeEventListener("message", Sb), Yb(bb)) : "error" === Lb.data.action && Hb(Lb.data.error || "error initializing worker")
            };
            bb.addEventListener("message", Sb), bb.postMessage({
              action: "init",
              url: Qb ? Vb.g.GetBabylonScriptURL(Qb) : void 0,
              wasmBinary: Lb
            }, [Lb])
          }))
        }(Fb, Qb, mb.JSModuleURL).then(bb, Lb)
      })).catch(Lb)
    }))), await Ab), Gb = async (bb, Lb) => {
      const Qb = bb instanceof ArrayBuffer ? new Uint8Array(bb) : bb;
      return await new Promise(((bb, Yb) => {
        Xb().then((() => {
          const Vb = wb++,
            Hb = Lb => {
              "transcode" === Lb.data.action && Lb.data.id === Vb && (Fb.removeEventListener("message", Hb), Lb.data.success ? bb(Lb.data) : Yb("Transcode is not supported on this device"))
            };
          Fb.addEventListener("message", Hb);
          const Sb = new Uint8Array(Qb.byteLength);
          Sb.set(new Uint8Array(Qb.buffer, Qb.byteOffset, Qb.byteLength)), Fb.postMessage({
            action: "transcode",
            id: Vb,
            imageData: Sb,
            config: Lb,
            ignoreSupportedFormats: false
          }, [Sb.buffer])
        }), (bb => {
          Yb(bb)
        }))
      }))
    }, Tb = (bb, Lb) => {
      let Qb = Lb._gl?.TEXTURE_2D;
      bb.isCube && (Qb = Lb._gl?.TEXTURE_CUBE_MAP), Lb._bindTextureDirectly(Qb, bb, !0)
    }, kb = (bb, Lb) => {
      const Qb = bb.MG();
      for (let Vb = 0; Vb < Lb.fileInfo.images.length; Vb++) {
        const fb = Lb.fileInfo.images[Vb].levels[0];
        if (bb._invertVScale = bb.invertY, -1 === Lb.format || Lb.format === Yb.cTFRGB565)
          if (bb.type = 10, bb.format = 4, !Qb._features.basisNeedsPOT || Math.log2(fb.width) % 1 === 0 && Math.log2(fb.height) % 1 === 0) bb._invertVScale = !bb.invertY, bb.width = fb.width + 3 & -4, bb.height = fb.height + 3 & -4, bb.samplingMode = 2, Tb(bb, Qb), Qb._uploadDataToTextureDirectly(bb, new Uint16Array(fb.transcodedPixels.buffer), Vb, 0, 4, !0);
          else {
            const Lb = new rb.e(Qb, 2);
            bb._invertVScale = bb.invertY, Lb.type = 10, Lb.format = 4, Lb.width = fb.width + 3 & -4, Lb.height = fb.height + 3 & -4, Tb(Lb, Qb), Qb._uploadDataToTextureDirectly(Lb, new Uint16Array(fb.transcodedPixels.buffer), Vb, 0, 4, !0), Qb._rescaleTexture(Lb, bb, Qb.scenes[0], Qb._getInternalFormat(4), (() => {
              Qb._releaseTexture(Lb), Tb(bb, Qb)
            }))
          }
        else {
          bb.width = fb.width, bb.height = fb.height, bb.generateMipMaps = Lb.fileInfo.images[Vb].levels.length > 1;
          const Yb = ib.GetInternalFormatFromBasisFormat(Lb.format, Qb);
          bb.format = Yb, Tb(bb, Qb);
          const rb = Lb.fileInfo.images[Vb].levels;
          for (let Lb = 0; Lb < rb.length; Lb++) {
            const Hb = rb[Lb];
            Qb._uploadCompressedDataToTextureDirectly(bb, Yb, Hb.width, Hb.height, Hb.transcodedPixels, Vb, Lb)
          }!Qb._features.basisNeedsPOT || Math.log2(bb.width) % 1 === 0 && Math.log2(bb.height) % 1 === 0 || (Hb.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), bb._cachedWrapU = Sb.f.CLAMP_ADDRESSMODE, bb._cachedWrapV = Sb.f.CLAMP_ADDRESSMODE)
        }
      }
    }, ib = {
      JSModuleURL: mb.JSModuleURL,
      WasmModuleURL: mb.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (bb, Lb) => {
        let Qb;
        switch (bb) {
          case Yb.cTFETC1:
            Qb = 36196;
            break;
          case Yb.cTFBC1:
            Qb = 33776;
            break;
          case Yb.cTFBC4:
            Qb = 33779;
            break;
          case Yb.cTFASTC_4x4:
            Qb = 37808;
            break;
          case Yb.cTFETC2:
            Qb = 37496;
            break;
          case Yb.cTFBC7:
            Qb = 36492
        }
        if (void 0 === Qb) throw "The chosen Basis transcoder format is not currently supported";
        return Qb
      },
      TranscodeAsync: Gb,
      LoadTextureFromTranscodeResult: kb
    };
    class ab {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(bb, Lb, Qb, Yb, Hb) {
        if (Array.isArray(bb)) return;
        const Sb = Lb.MG().getCaps(),
          rb = {
            supportedCompressionFormats: {
              etc1: !!Sb.etc1,
              s3tc: !!Sb.s3tc,
              pvrtc: !!Sb.pvrtc,
              etc2: !!Sb.etc2,
              astc: !!Sb.astc,
              bc7: !!Sb.bptc
            }
          };
        Gb(bb, rb).then((bb => {
          const Qb = bb.fileInfo.images[0].levels.length > 1 && Lb.generateMipMaps;
          kb(Lb, bb), Lb.MG()._setCubeMapTextureParams(Lb, Qb), Lb.isReady = !0, Lb.onLoadedObservable.notifyObservers(Lb), Lb.onLoadedObservable.clear(), Yb && Yb()
        })).catch((bb => {
          Vb.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Lb.isReady = !0, Hb && Hb(bb)
        }))
      }
      loadData(bb, Lb, Qb) {
        const Yb = Lb.MG().getCaps(),
          Hb = {
            supportedCompressionFormats: {
              etc1: !!Yb.etc1,
              s3tc: !!Yb.s3tc,
              pvrtc: !!Yb.pvrtc,
              etc2: !!Yb.etc2,
              astc: !!Yb.astc,
              bc7: !!Yb.bptc
            }
          };
        Gb(bb, Hb).then((bb => {
          const Yb = bb.fileInfo.images[0].levels[0],
            Vb = bb.fileInfo.images[0].levels.length > 1 && Lb.generateMipMaps;
          Qb(Yb.width, Yb.height, Vb, -1 !== bb.format, (() => {
            kb(Lb, bb)
          }))
        })).catch((bb => {
          Vb.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Vb.g.Warn(`Failed to transcode Basis file: ${bb}`), Qb(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);