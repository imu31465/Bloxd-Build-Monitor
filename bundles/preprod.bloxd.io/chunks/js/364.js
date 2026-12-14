export const id = 364;
export const ids = [364];
export const modules = {
  55174: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      _BasisTextureLoader: () => rp
    });
    var Zp, Tp = gp(42436),
      zp = gp(42162),
      Op = gp(44493),
      Dp = gp(42136);

    function ap() {
      const pp = 0,
        op = 1,
        gp = 2,
        Zp = 3,
        Tp = 6,
        zp = 8,
        Op = 9,
        Dp = 10,
        ap = 14;
      let Bp = null;

      function Ip(pp, op, gp, Zp, Tp) {
        const zp = pp.getImageTranscodedSizeInBytes(op, gp, Zp);
        let Op = new Uint8Array(zp);
        if (!pp.transcodeImage(Op, op, gp, Zp, 1, 0)) return null;
        if (Tp) {
          Op = function(pp, op, gp, Zp) {
            const Tp = new Uint16Array(4),
              zp = new Uint16Array(gp * Zp),
              Op = gp / 4,
              Dp = Zp / 4;
            for (let ap = 0; ap < Dp; ap++)
              for (let Zp = 0; Zp < Op; Zp++) {
                const Dp = op + 8 * (ap * Op + Zp);
                Tp[0] = pp[Dp] | pp[Dp + 1] << 8, Tp[1] = pp[Dp + 2] | pp[Dp + 3] << 8, Tp[2] = (2 * (31 & Tp[0]) + 1 * (31 & Tp[1])) / 3 | (2 * (2016 & Tp[0]) + 1 * (2016 & Tp[1])) / 3 & 2016 | (2 * (63488 & Tp[0]) + 1 * (63488 & Tp[1])) / 3 & 63488, Tp[3] = (2 * (31 & Tp[1]) + 1 * (31 & Tp[0])) / 3 | (2 * (2016 & Tp[1]) + 1 * (2016 & Tp[0])) / 3 & 2016 | (2 * (63488 & Tp[1]) + 1 * (63488 & Tp[0])) / 3 & 63488;
                for (let op = 0; op < 4; op++) {
                  const Op = pp[Dp + 4 + op];
                  let Bp = (4 * ap + op) * gp + 4 * Zp;
                  zp[Bp++] = Tp[3 & Op], zp[Bp++] = Tp[Op >> 2 & 3], zp[Bp++] = Tp[Op >> 4 & 3], zp[Bp] = Tp[Op >> 6 & 3]
                }
              }
            return zp
          }(Op, 0, pp.getImageWidth(op, gp) + 3 & -4, pp.getImageHeight(op, gp) + 3 & -4)
        }
        return Op
      }
      onmessage = lp => {
        if ("init" === lp.data.action) {
          if (lp.data.url) try {
            importScripts(lp.data.url)
          } catch (bp) {
            postMessage({
              action: "error",
              error: bp
            })
          }
          Bp || (Bp = BASIS({
            wasmBinary: lp.data.wasmBinary
          })), null !== Bp && Bp.then((pp => {
            BASIS = pp, pp.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === lp.data.action) {
          const Bp = lp.data.config,
            bp = lp.data.imageData,
            jp = new BASIS.BasisFile(bp),
            qp = function(pp) {
              const op = pp.getHasAlpha(),
                gp = pp.getNumImages(),
                Zp = [];
              for (let Tp = 0; Tp < gp; Tp++) {
                const op = {
                    levels: []
                  },
                  gp = pp.getNumLevels(Tp);
                for (let Zp = 0; Zp < gp; Zp++) {
                  const gp = {
                    width: pp.getImageWidth(Tp, Zp),
                    height: pp.getImageHeight(Tp, Zp)
                  };
                  op.levels.push(gp)
                }
                Zp.push(op)
              }
              return {
                hasAlpha: op,
                images: Zp
              }
            }(jp);
          let Cp = lp.data.ignoreSupportedFormats ? null : function(Bp, Ip) {
              let lp = null;
              Bp.supportedCompressionFormats && (lp = Bp.supportedCompressionFormats.astc ? Dp : Bp.supportedCompressionFormats.bc7 ? Tp : Bp.supportedCompressionFormats.s3tc ? Ip.hasAlpha ? Zp : gp : Bp.supportedCompressionFormats.pvrtc ? Ip.hasAlpha ? Op : zp : Bp.supportedCompressionFormats.etc2 ? op : Bp.supportedCompressionFormats.etc1 ? pp : ap);
              return lp
            }(lp.data.config, qp),
            ip = !1;
          null === Cp && (ip = !0, Cp = qp.hasAlpha ? Zp : gp);
          let Up = !0;
          jp.startTranscoding() || (Up = !1);
          const rp = [];
          for (let pp = 0; pp < qp.images.length && Up; pp++) {
            const op = qp.images[pp];
            if (void 0 === Bp.loadSingleImage || Bp.loadSingleImage === pp) {
              let gp = op.levels.length;
              !1 === Bp.loadMipmapLevels && (gp = 1);
              for (let Zp = 0; Zp < gp; Zp++) {
                const gp = op.levels[Zp],
                  Tp = Ip(jp, pp, Zp, Cp, ip);
                if (!Tp) {
                  Up = !1;
                  break
                }
                gp.transcodedPixels = Tp, rp.push(gp.transcodedPixels.buffer)
              }
            }
          }
          jp.close(), jp.delete(), ip && (Cp = -1), Up ? postMessage({
            action: "transcode",
            success: Up,
            id: lp.data.id,
            fileInfo: qp,
            format: Cp
          }, rp) : postMessage({
            action: "transcode",
            success: Up,
            id: lp.data.id
          })
        }
      }
    }! function(pp) {
      pp[pp.cTFETC1 = 0] = "cTFETC1", pp[pp.cTFETC2 = 1] = "cTFETC2", pp[pp.cTFBC1 = 2] = "cTFBC1", pp[pp.cTFBC3 = 3] = "cTFBC3", pp[pp.cTFBC4 = 4] = "cTFBC4", pp[pp.cTFBC5 = 5] = "cTFBC5", pp[pp.cTFBC7 = 6] = "cTFBC7", pp[pp.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", pp[pp.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", pp[pp.cTFASTC_4x4 = 10] = "cTFASTC_4x4", pp[pp.cTFATC_RGB = 11] = "cTFATC_RGB", pp[pp.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", pp[pp.cTFRGBA32 = 13] = "cTFRGBA32", pp[pp.cTFRGB565 = 14] = "cTFRGB565", pp[pp.cTFBGR565 = 15] = "cTFBGR565", pp[pp.cTFRGBA4444 = 16] = "cTFRGBA4444", pp[pp.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", pp[pp.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", pp[pp.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", pp[pp.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", pp[pp.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Zp || (Zp = {}));
    const Bp = {
      JSModuleURL: `${Tp.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Tp.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Ip = null,
      lp = null,
      bp = 0;
    const jp = async () => (Ip || (Ip = new Promise(((pp, op) => {
      lp ? pp(lp) : Tp.f.LoadFileAsync(Tp.f.GetBabylonScriptURL(Bp.WasmModuleURL)).then((gp => {
        if ("function" !== typeof URL) return op("Basis transcoder requires an environment with a URL constructor");
        const Zp = URL.createObjectURL(new Blob([`(${ap})()`], {
          type: "application/javascript"
        }));
        lp = new Worker(Zp), async function(pp, op, gp) {
          return await new Promise(((Zp, zp) => {
            const Op = op => {
              "init" === op.data.action ? (pp.removeEventListener("message", Op), Zp(pp)) : "error" === op.data.action && zp(op.data.error || "error initializing worker")
            };
            pp.addEventListener("message", Op), pp.postMessage({
              action: "init",
              url: gp ? Tp.f.GetBabylonScriptURL(gp) : void 0,
              wasmBinary: op
            }, [op])
          }))
        }(lp, gp, Bp.JSModuleURL).then(pp, op)
      })).catch(op)
    }))), await Ip), qp = async (pp, op) => {
      const gp = pp instanceof ArrayBuffer ? new Uint8Array(pp) : pp;
      return await new Promise(((pp, Zp) => {
        jp().then((() => {
          const Tp = bp++,
            zp = op => {
              "transcode" === op.data.action && op.data.id === Tp && (lp.removeEventListener("message", zp), op.data.success ? pp(op.data) : Zp("Transcode is not supported on this device"))
            };
          lp.addEventListener("message", zp);
          const Op = new Uint8Array(gp.byteLength);
          Op.set(new Uint8Array(gp.buffer, gp.byteOffset, gp.byteLength)), lp.postMessage({
            action: "transcode",
            id: Tp,
            imageData: Op,
            config: op,
            ignoreSupportedFormats: false
          }, [Op.buffer])
        }), (pp => {
          Zp(pp)
        }))
      }))
    }, Cp = (pp, op) => {
      let gp = op._gl?.TEXTURE_2D;
      pp.isCube && (gp = op._gl?.TEXTURE_CUBE_MAP), op._bindTextureDirectly(gp, pp, !0)
    }, ip = (pp, op) => {
      const gp = pp.kU();
      for (let Tp = 0; Tp < op.fileInfo.images.length; Tp++) {
        const ap = op.fileInfo.images[Tp].levels[0];
        if (pp._invertVScale = pp.invertY, -1 === op.format || op.format === Zp.cTFRGB565)
          if (pp.type = 10, pp.format = 4, !gp._features.basisNeedsPOT || Math.log2(ap.width) % 1 === 0 && Math.log2(ap.height) % 1 === 0) pp._invertVScale = !pp.invertY, pp.width = ap.width + 3 & -4, pp.height = ap.height + 3 & -4, pp.samplingMode = 2, Cp(pp, gp), gp._uploadDataToTextureDirectly(pp, new Uint16Array(ap.transcodedPixels.buffer), Tp, 0, 4, !0);
          else {
            const op = new Dp.d(gp, 2);
            pp._invertVScale = pp.invertY, op.type = 10, op.format = 4, op.width = ap.width + 3 & -4, op.height = ap.height + 3 & -4, Cp(op, gp), gp._uploadDataToTextureDirectly(op, new Uint16Array(ap.transcodedPixels.buffer), Tp, 0, 4, !0), gp._rescaleTexture(op, pp, gp.scenes[0], gp._getInternalFormat(4), (() => {
              gp._releaseTexture(op), Cp(pp, gp)
            }))
          }
        else {
          pp.width = ap.width, pp.height = ap.height, pp.generateMipMaps = op.fileInfo.images[Tp].levels.length > 1;
          const Zp = Up.GetInternalFormatFromBasisFormat(op.format, gp);
          pp.format = Zp, Cp(pp, gp);
          const Dp = op.fileInfo.images[Tp].levels;
          for (let op = 0; op < Dp.length; op++) {
            const zp = Dp[op];
            gp._uploadCompressedDataToTextureDirectly(pp, Zp, zp.width, zp.height, zp.transcodedPixels, Tp, op)
          }!gp._features.basisNeedsPOT || Math.log2(pp.width) % 1 === 0 && Math.log2(pp.height) % 1 === 0 || (zp.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), pp._cachedWrapU = Op.d.CLAMP_ADDRESSMODE, pp._cachedWrapV = Op.d.CLAMP_ADDRESSMODE)
        }
      }
    }, Up = {
      JSModuleURL: Bp.JSModuleURL,
      WasmModuleURL: Bp.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (pp, op) => {
        let gp;
        switch (pp) {
          case Zp.cTFETC1:
            gp = 36196;
            break;
          case Zp.cTFBC1:
            gp = 33776;
            break;
          case Zp.cTFBC4:
            gp = 33779;
            break;
          case Zp.cTFASTC_4x4:
            gp = 37808;
            break;
          case Zp.cTFETC2:
            gp = 37496;
            break;
          case Zp.cTFBC7:
            gp = 36492
        }
        if (void 0 === gp) throw "The chosen Basis transcoder format is not currently supported";
        return gp
      },
      TranscodeAsync: qp,
      LoadTextureFromTranscodeResult: ip
    };
    class rp {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(pp, op, gp, Zp, zp) {
        if (Array.isArray(pp)) return;
        const Op = op.kU().getCaps(),
          Dp = {
            supportedCompressionFormats: {
              etc1: !!Op.etc1,
              s3tc: !!Op.s3tc,
              pvrtc: !!Op.pvrtc,
              etc2: !!Op.etc2,
              astc: !!Op.astc,
              bc7: !!Op.bptc
            }
          };
        qp(pp, Dp).then((pp => {
          const gp = pp.fileInfo.images[0].levels.length > 1 && op.generateMipMaps;
          ip(op, pp), op.kU()._setCubeMapTextureParams(op, gp), op.isReady = !0, op.onLoadedObservable.notifyObservers(op), op.onLoadedObservable.clear(), Zp && Zp()
        })).catch((pp => {
          Tp.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), op.isReady = !0, zp && zp(pp)
        }))
      }
      loadData(pp, op, gp) {
        const Zp = op.kU().getCaps(),
          zp = {
            supportedCompressionFormats: {
              etc1: !!Zp.etc1,
              s3tc: !!Zp.s3tc,
              pvrtc: !!Zp.pvrtc,
              etc2: !!Zp.etc2,
              astc: !!Zp.astc,
              bc7: !!Zp.bptc
            }
          };
        qp(pp, zp).then((pp => {
          const Zp = pp.fileInfo.images[0].levels[0],
            Tp = pp.fileInfo.images[0].levels.length > 1 && op.generateMipMaps;
          gp(Zp.width, Zp.height, Tp, -1 !== pp.format, (() => {
            ip(op, pp)
          }))
        })).catch((pp => {
          Tp.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Tp.f.Warn(`Failed to transcode Basis file: ${pp}`), gp(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);