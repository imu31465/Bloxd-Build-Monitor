export const id = 629;
export const ids = [629];
export const modules = {
  54172: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      _BasisTextureLoader: () => it
    });
    var dt, qt = bt(41912),
      Kt = bt(40187),
      Wt = bt(42298),
      Dt = bt(41653);

    function Qt() {
      const tt = 0,
        jt = 1,
        bt = 2,
        dt = 3,
        qt = 6,
        Kt = 8,
        Wt = 9,
        Dt = 10,
        Qt = 14;
      let Ct = null;

      function Jt(tt, jt, bt, dt, qt) {
        const Kt = tt.getImageTranscodedSizeInBytes(jt, bt, dt);
        let Wt = new Uint8Array(Kt);
        if (!tt.transcodeImage(Wt, jt, bt, dt, 1, 0)) return null;
        if (qt) {
          Wt = function(tt, jt, bt, dt) {
            const qt = new Uint16Array(4),
              Kt = new Uint16Array(bt * dt),
              Wt = bt / 4,
              Dt = dt / 4;
            for (let Qt = 0; Qt < Dt; Qt++)
              for (let dt = 0; dt < Wt; dt++) {
                const Dt = jt + 8 * (Qt * Wt + dt);
                qt[0] = tt[Dt] | tt[Dt + 1] << 8, qt[1] = tt[Dt + 2] | tt[Dt + 3] << 8, qt[2] = (2 * (31 & qt[0]) + 1 * (31 & qt[1])) / 3 | (2 * (2016 & qt[0]) + 1 * (2016 & qt[1])) / 3 & 2016 | (2 * (63488 & qt[0]) + 1 * (63488 & qt[1])) / 3 & 63488, qt[3] = (2 * (31 & qt[1]) + 1 * (31 & qt[0])) / 3 | (2 * (2016 & qt[1]) + 1 * (2016 & qt[0])) / 3 & 2016 | (2 * (63488 & qt[1]) + 1 * (63488 & qt[0])) / 3 & 63488;
                for (let jt = 0; jt < 4; jt++) {
                  const Wt = tt[Dt + 4 + jt];
                  let Ct = (4 * Qt + jt) * bt + 4 * dt;
                  Kt[Ct++] = qt[3 & Wt], Kt[Ct++] = qt[Wt >> 2 & 3], Kt[Ct++] = qt[Wt >> 4 & 3], Kt[Ct] = qt[Wt >> 6 & 3]
                }
              }
            return Kt
          }(Wt, 0, tt.getImageWidth(jt, bt) + 3 & -4, tt.getImageHeight(jt, bt) + 3 & -4)
        }
        return Wt
      }
      onmessage = Vt => {
        if ("init" === Vt.data.action) {
          if (Vt.data.url) try {
            importScripts(Vt.data.url)
          } catch (pt) {
            postMessage({
              action: "error",
              error: pt
            })
          }
          Ct || (Ct = BASIS({
            wasmBinary: Vt.data.wasmBinary
          })), null !== Ct && Ct.then((tt => {
            BASIS = tt, tt.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Vt.data.action) {
          const Ct = Vt.data.config,
            pt = Vt.data.imageData,
            It = new BASIS.BasisFile(pt),
            Tt = function(tt) {
              const jt = tt.getHasAlpha(),
                bt = tt.getNumImages(),
                dt = [];
              for (let qt = 0; qt < bt; qt++) {
                const jt = {
                    levels: []
                  },
                  bt = tt.getNumLevels(qt);
                for (let dt = 0; dt < bt; dt++) {
                  const bt = {
                    width: tt.getImageWidth(qt, dt),
                    height: tt.getImageHeight(qt, dt)
                  };
                  jt.levels.push(bt)
                }
                dt.push(jt)
              }
              return {
                hasAlpha: jt,
                images: dt
              }
            }(It);
          let nt = Vt.data.ignoreSupportedFormats ? null : function(Ct, Jt) {
              let Vt = null;
              Ct.supportedCompressionFormats && (Vt = Ct.supportedCompressionFormats.astc ? Dt : Ct.supportedCompressionFormats.bc7 ? qt : Ct.supportedCompressionFormats.s3tc ? Jt.hasAlpha ? dt : bt : Ct.supportedCompressionFormats.pvrtc ? Jt.hasAlpha ? Wt : Kt : Ct.supportedCompressionFormats.etc2 ? jt : Ct.supportedCompressionFormats.etc1 ? tt : Qt);
              return Vt
            }(Vt.data.config, Tt),
            ot = !1;
          null === nt && (ot = !0, nt = Tt.hasAlpha ? dt : bt);
          let rt = !0;
          It.startTranscoding() || (rt = !1);
          const it = [];
          for (let tt = 0; tt < Tt.images.length && rt; tt++) {
            const jt = Tt.images[tt];
            if (void 0 === Ct.loadSingleImage || Ct.loadSingleImage === tt) {
              let bt = jt.levels.length;
              !1 === Ct.loadMipmapLevels && (bt = 1);
              for (let dt = 0; dt < bt; dt++) {
                const bt = jt.levels[dt],
                  qt = Jt(It, tt, dt, nt, ot);
                if (!qt) {
                  rt = !1;
                  break
                }
                bt.transcodedPixels = qt, it.push(bt.transcodedPixels.buffer)
              }
            }
          }
          It.close(), It.delete(), ot && (nt = -1), rt ? postMessage({
            action: "transcode",
            success: rt,
            id: Vt.data.id,
            fileInfo: Tt,
            format: nt
          }, it) : postMessage({
            action: "transcode",
            success: rt,
            id: Vt.data.id
          })
        }
      }
    }! function(tt) {
      tt[tt.cTFETC1 = 0] = "cTFETC1", tt[tt.cTFETC2 = 1] = "cTFETC2", tt[tt.cTFBC1 = 2] = "cTFBC1", tt[tt.cTFBC3 = 3] = "cTFBC3", tt[tt.cTFBC4 = 4] = "cTFBC4", tt[tt.cTFBC5 = 5] = "cTFBC5", tt[tt.cTFBC7 = 6] = "cTFBC7", tt[tt.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", tt[tt.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", tt[tt.cTFASTC_4x4 = 10] = "cTFASTC_4x4", tt[tt.cTFATC_RGB = 11] = "cTFATC_RGB", tt[tt.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", tt[tt.cTFRGBA32 = 13] = "cTFRGBA32", tt[tt.cTFRGB565 = 14] = "cTFRGB565", tt[tt.cTFBGR565 = 15] = "cTFBGR565", tt[tt.cTFRGBA4444 = 16] = "cTFRGBA4444", tt[tt.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", tt[tt.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", tt[tt.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", tt[tt.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", tt[tt.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(dt || (dt = {}));
    const Ct = {
      JSModuleURL: `${qt.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${qt.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Jt = null,
      Vt = null,
      pt = 0;
    const It = async () => (Jt || (Jt = new Promise(((tt, jt) => {
      Vt ? tt(Vt) : qt.e.LoadFileAsync(qt.e.GetBabylonScriptURL(Ct.WasmModuleURL)).then((bt => {
        if ("function" !== typeof URL) return jt("Basis transcoder requires an environment with a URL constructor");
        const dt = URL.createObjectURL(new Blob([`(${Qt})()`], {
          type: "application/javascript"
        }));
        Vt = new Worker(dt), async function(tt, jt, bt) {
          return await new Promise(((dt, Kt) => {
            const Wt = jt => {
              "init" === jt.data.action ? (tt.removeEventListener("message", Wt), dt(tt)) : "error" === jt.data.action && Kt(jt.data.error || "error initializing worker")
            };
            tt.addEventListener("message", Wt), tt.postMessage({
              action: "init",
              url: bt ? qt.e.GetBabylonScriptURL(bt) : void 0,
              wasmBinary: jt
            }, [jt])
          }))
        }(Vt, bt, Ct.JSModuleURL).then(tt, jt)
      })).catch(jt)
    }))), await Jt), Tt = async (tt, jt) => {
      const bt = tt instanceof ArrayBuffer ? new Uint8Array(tt) : tt;
      return await new Promise(((tt, dt) => {
        It().then((() => {
          const qt = pt++,
            Kt = jt => {
              "transcode" === jt.data.action && jt.data.id === qt && (Vt.removeEventListener("message", Kt), jt.data.success ? tt(jt.data) : dt("Transcode is not supported on this device"))
            };
          Vt.addEventListener("message", Kt);
          const Wt = new Uint8Array(bt.byteLength);
          Wt.set(new Uint8Array(bt.buffer, bt.byteOffset, bt.byteLength)), Vt.postMessage({
            action: "transcode",
            id: qt,
            imageData: Wt,
            config: jt,
            ignoreSupportedFormats: false
          }, [Wt.buffer])
        }), (tt => {
          dt(tt)
        }))
      }))
    }, nt = (tt, jt) => {
      let bt = jt._gl?.TEXTURE_2D;
      tt.isCube && (bt = jt._gl?.TEXTURE_CUBE_MAP), jt._bindTextureDirectly(bt, tt, !0)
    }, ot = (tt, jt) => {
      const bt = tt.HI();
      for (let qt = 0; qt < jt.fileInfo.images.length; qt++) {
        const Qt = jt.fileInfo.images[qt].levels[0];
        if (tt._invertVScale = tt.invertY, -1 === jt.format || jt.format === dt.cTFRGB565)
          if (tt.type = 10, tt.format = 4, !bt._features.basisNeedsPOT || Math.log2(Qt.width) % 1 === 0 && Math.log2(Qt.height) % 1 === 0) tt._invertVScale = !tt.invertY, tt.width = Qt.width + 3 & -4, tt.height = Qt.height + 3 & -4, tt.samplingMode = 2, nt(tt, bt), bt._uploadDataToTextureDirectly(tt, new Uint16Array(Qt.transcodedPixels.buffer), qt, 0, 4, !0);
          else {
            const jt = new Dt.d(bt, 2);
            tt._invertVScale = tt.invertY, jt.type = 10, jt.format = 4, jt.width = Qt.width + 3 & -4, jt.height = Qt.height + 3 & -4, nt(jt, bt), bt._uploadDataToTextureDirectly(jt, new Uint16Array(Qt.transcodedPixels.buffer), qt, 0, 4, !0), bt._rescaleTexture(jt, tt, bt.scenes[0], bt._getInternalFormat(4), (() => {
              bt._releaseTexture(jt), nt(tt, bt)
            }))
          }
        else {
          tt.width = Qt.width, tt.height = Qt.height, tt.generateMipMaps = jt.fileInfo.images[qt].levels.length > 1;
          const dt = rt.GetInternalFormatFromBasisFormat(jt.format, bt);
          tt.format = dt, nt(tt, bt);
          const Dt = jt.fileInfo.images[qt].levels;
          for (let jt = 0; jt < Dt.length; jt++) {
            const Kt = Dt[jt];
            bt._uploadCompressedDataToTextureDirectly(tt, dt, Kt.width, Kt.height, Kt.transcodedPixels, qt, jt)
          }!bt._features.basisNeedsPOT || Math.log2(tt.width) % 1 === 0 && Math.log2(tt.height) % 1 === 0 || (Kt.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), tt._cachedWrapU = Wt.g.CLAMP_ADDRESSMODE, tt._cachedWrapV = Wt.g.CLAMP_ADDRESSMODE)
        }
      }
    }, rt = {
      JSModuleURL: Ct.JSModuleURL,
      WasmModuleURL: Ct.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (tt, jt) => {
        let bt;
        switch (tt) {
          case dt.cTFETC1:
            bt = 36196;
            break;
          case dt.cTFBC1:
            bt = 33776;
            break;
          case dt.cTFBC4:
            bt = 33779;
            break;
          case dt.cTFASTC_4x4:
            bt = 37808;
            break;
          case dt.cTFETC2:
            bt = 37496;
            break;
          case dt.cTFBC7:
            bt = 36492
        }
        if (void 0 === bt) throw "The chosen Basis transcoder format is not currently supported";
        return bt
      },
      TranscodeAsync: Tt,
      LoadTextureFromTranscodeResult: ot
    };
    class it {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, jt, bt, dt, Kt) {
        if (Array.isArray(tt)) return;
        const Wt = jt.HI().getCaps(),
          Dt = {
            supportedCompressionFormats: {
              etc1: !!Wt.etc1,
              s3tc: !!Wt.s3tc,
              pvrtc: !!Wt.pvrtc,
              etc2: !!Wt.etc2,
              astc: !!Wt.astc,
              bc7: !!Wt.bptc
            }
          };
        Tt(tt, Dt).then((tt => {
          const bt = tt.fileInfo.images[0].levels.length > 1 && jt.generateMipMaps;
          ot(jt, tt), jt.HI()._setCubeMapTextureParams(jt, bt), jt.isReady = !0, jt.onLoadedObservable.notifyObservers(jt), jt.onLoadedObservable.clear(), dt && dt()
        })).catch((tt => {
          qt.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), jt.isReady = !0, Kt && Kt(tt)
        }))
      }
      loadData(tt, jt, bt) {
        const dt = jt.HI().getCaps(),
          Kt = {
            supportedCompressionFormats: {
              etc1: !!dt.etc1,
              s3tc: !!dt.s3tc,
              pvrtc: !!dt.pvrtc,
              etc2: !!dt.etc2,
              astc: !!dt.astc,
              bc7: !!dt.bptc
            }
          };
        Tt(tt, Kt).then((tt => {
          const dt = tt.fileInfo.images[0].levels[0],
            qt = tt.fileInfo.images[0].levels.length > 1 && jt.generateMipMaps;
          bt(dt.width, dt.height, qt, -1 !== tt.format, (() => {
            ot(jt, tt)
          }))
        })).catch((tt => {
          qt.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), qt.e.Warn(`Failed to transcode Basis file: ${tt}`), bt(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);