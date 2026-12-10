export const id = 336;
export const ids = [336];
export const modules = {
  53794: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      _BasisTextureLoader: () => Uf
    });
    var bf, ef = If(41438),
      Lf = If(41192),
      nf = If(43400),
      Ef = If(41162);

    function af() {
      const ff = 0,
        tf = 1,
        If = 2,
        bf = 3,
        ef = 6,
        Lf = 8,
        nf = 9,
        Ef = 10,
        af = 14;
      let df = null;

      function sf(ff, tf, If, bf, ef) {
        const Lf = ff.getImageTranscodedSizeInBytes(tf, If, bf);
        let nf = new Uint8Array(Lf);
        if (!ff.transcodeImage(nf, tf, If, bf, 1, 0)) return null;
        if (ef) {
          nf = function(ff, tf, If, bf) {
            const ef = new Uint16Array(4),
              Lf = new Uint16Array(If * bf),
              nf = If / 4,
              Ef = bf / 4;
            for (let af = 0; af < Ef; af++)
              for (let bf = 0; bf < nf; bf++) {
                const Ef = tf + 8 * (af * nf + bf);
                ef[0] = ff[Ef] | ff[Ef + 1] << 8, ef[1] = ff[Ef + 2] | ff[Ef + 3] << 8, ef[2] = (2 * (31 & ef[0]) + 1 * (31 & ef[1])) / 3 | (2 * (2016 & ef[0]) + 1 * (2016 & ef[1])) / 3 & 2016 | (2 * (63488 & ef[0]) + 1 * (63488 & ef[1])) / 3 & 63488, ef[3] = (2 * (31 & ef[1]) + 1 * (31 & ef[0])) / 3 | (2 * (2016 & ef[1]) + 1 * (2016 & ef[0])) / 3 & 2016 | (2 * (63488 & ef[1]) + 1 * (63488 & ef[0])) / 3 & 63488;
                for (let tf = 0; tf < 4; tf++) {
                  const nf = ff[Ef + 4 + tf];
                  let df = (4 * af + tf) * If + 4 * bf;
                  Lf[df++] = ef[3 & nf], Lf[df++] = ef[nf >> 2 & 3], Lf[df++] = ef[nf >> 4 & 3], Lf[df] = ef[nf >> 6 & 3]
                }
              }
            return Lf
          }(nf, 0, ff.getImageWidth(tf, If) + 3 & -4, ff.getImageHeight(tf, If) + 3 & -4)
        }
        return nf
      }
      onmessage = Df => {
        if ("init" === Df.data.action) {
          if (Df.data.url) try {
            importScripts(Df.data.url)
          } catch (zf) {
            postMessage({
              action: "error",
              error: zf
            })
          }
          df || (df = BASIS({
            wasmBinary: Df.data.wasmBinary
          })), null !== df && df.then((ff => {
            BASIS = ff, ff.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Df.data.action) {
          const df = Df.data.config,
            zf = Df.data.imageData,
            uf = new BASIS.BasisFile(zf),
            Xf = function(ff) {
              const tf = ff.getHasAlpha(),
                If = ff.getNumImages(),
                bf = [];
              for (let ef = 0; ef < If; ef++) {
                const tf = {
                    levels: []
                  },
                  If = ff.getNumLevels(ef);
                for (let bf = 0; bf < If; bf++) {
                  const If = {
                    width: ff.getImageWidth(ef, bf),
                    height: ff.getImageHeight(ef, bf)
                  };
                  tf.levels.push(If)
                }
                bf.push(tf)
              }
              return {
                hasAlpha: tf,
                images: bf
              }
            }(uf);
          let of = Df.data.ignoreSupportedFormats ? null : function(df, sf) {
            let Df = null;
            df.supportedCompressionFormats && (Df = df.supportedCompressionFormats.astc ? Ef : df.supportedCompressionFormats.bc7 ? ef : df.supportedCompressionFormats.s3tc ? sf.hasAlpha ? bf : If : df.supportedCompressionFormats.pvrtc ? sf.hasAlpha ? nf : Lf : df.supportedCompressionFormats.etc2 ? tf : df.supportedCompressionFormats.etc1 ? ff : af);
            return Df
          }(Df.data.config, Xf), Cf = !1;
          null === of && (Cf = !0, of = Xf.hasAlpha ? bf : If);
          let wf = !0;
          uf.startTranscoding() || (wf = !1);
          const Uf = [];
          for (let ff = 0; ff < Xf.images.length && wf; ff++) {
            const tf = Xf.images[ff];
            if (void 0 === df.loadSingleImage || df.loadSingleImage === ff) {
              let If = tf.levels.length;
              !1 === df.loadMipmapLevels && (If = 1);
              for (let bf = 0; bf < If; bf++) {
                const If = tf.levels[bf],
                  ef = sf(uf, ff, bf, of, Cf);
                if (!ef) {
                  wf = !1;
                  break
                }
                If.transcodedPixels = ef, Uf.push(If.transcodedPixels.buffer)
              }
            }
          }
          uf.close(), uf.delete(), Cf && (of = -1), wf ? postMessage({
            action: "transcode",
            success: wf,
            id: Df.data.id,
            fileInfo: Xf,
            format: of
          }, Uf) : postMessage({
            action: "transcode",
            success: wf,
            id: Df.data.id
          })
        }
      }
    }! function(ff) {
      ff[ff.cTFETC1 = 0] = "cTFETC1", ff[ff.cTFETC2 = 1] = "cTFETC2", ff[ff.cTFBC1 = 2] = "cTFBC1", ff[ff.cTFBC3 = 3] = "cTFBC3", ff[ff.cTFBC4 = 4] = "cTFBC4", ff[ff.cTFBC5 = 5] = "cTFBC5", ff[ff.cTFBC7 = 6] = "cTFBC7", ff[ff.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ff[ff.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ff[ff.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ff[ff.cTFATC_RGB = 11] = "cTFATC_RGB", ff[ff.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ff[ff.cTFRGBA32 = 13] = "cTFRGBA32", ff[ff.cTFRGB565 = 14] = "cTFRGB565", ff[ff.cTFBGR565 = 15] = "cTFBGR565", ff[ff.cTFRGBA4444 = 16] = "cTFRGBA4444", ff[ff.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ff[ff.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ff[ff.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ff[ff.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ff[ff.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(bf || (bf = {}));
    const df = {
      JSModuleURL: `${ef.d._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${ef.d._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let sf = null,
      Df = null,
      zf = 0;
    const uf = async () => (sf || (sf = new Promise(((ff, tf) => {
      Df ? ff(Df) : ef.d.LoadFileAsync(ef.d.GetBabylonScriptURL(df.WasmModuleURL)).then((If => {
        if ("function" !== typeof URL) return tf("Basis transcoder requires an environment with a URL constructor");
        const bf = URL.createObjectURL(new Blob([`(${af})()`], {
          type: "application/javascript"
        }));
        Df = new Worker(bf), async function(ff, tf, If) {
          return await new Promise(((bf, Lf) => {
            const nf = tf => {
              "init" === tf.data.action ? (ff.removeEventListener("message", nf), bf(ff)) : "error" === tf.data.action && Lf(tf.data.error || "error initializing worker")
            };
            ff.addEventListener("message", nf), ff.postMessage({
              action: "init",
              url: If ? ef.d.GetBabylonScriptURL(If) : void 0,
              wasmBinary: tf
            }, [tf])
          }))
        }(Df, If, df.JSModuleURL).then(ff, tf)
      })).catch(tf)
    }))), await sf), Xf = async (ff, tf) => {
      const If = ff instanceof ArrayBuffer ? new Uint8Array(ff) : ff;
      return await new Promise(((ff, bf) => {
        uf().then((() => {
          const ef = zf++,
            Lf = tf => {
              "transcode" === tf.data.action && tf.data.id === ef && (Df.removeEventListener("message", Lf), tf.data.success ? ff(tf.data) : bf("Transcode is not supported on this device"))
            };
          Df.addEventListener("message", Lf);
          const nf = new Uint8Array(If.byteLength);
          nf.set(new Uint8Array(If.buffer, If.byteOffset, If.byteLength)), Df.postMessage({
            action: "transcode",
            id: ef,
            imageData: nf,
            config: tf,
            ignoreSupportedFormats: false
          }, [nf.buffer])
        }), (ff => {
          bf(ff)
        }))
      }))
    }, of = (ff, tf) => {
      let If = tf._gl?.TEXTURE_2D;
      ff.isCube && (If = tf._gl?.TEXTURE_CUBE_MAP), tf._bindTextureDirectly(If, ff, !0)
    }, Cf = (ff, tf) => {
      const If = ff.mC();
      for (let ef = 0; ef < tf.fileInfo.images.length; ef++) {
        const af = tf.fileInfo.images[ef].levels[0];
        if (ff._invertVScale = ff.invertY, -1 === tf.format || tf.format === bf.cTFRGB565)
          if (ff.type = 10, ff.format = 4, !If._features.basisNeedsPOT || Math.log2(af.width) % 1 === 0 && Math.log2(af.height) % 1 === 0) ff._invertVScale = !ff.invertY, ff.width = af.width + 3 & -4, ff.height = af.height + 3 & -4, ff.samplingMode = 2, of(ff, If), If._uploadDataToTextureDirectly(ff, new Uint16Array(af.transcodedPixels.buffer), ef, 0, 4, !0);
          else {
            const tf = new Ef.e(If, 2);
            ff._invertVScale = ff.invertY, tf.type = 10, tf.format = 4, tf.width = af.width + 3 & -4, tf.height = af.height + 3 & -4, of(tf, If), If._uploadDataToTextureDirectly(tf, new Uint16Array(af.transcodedPixels.buffer), ef, 0, 4, !0), If._rescaleTexture(tf, ff, If.scenes[0], If._getInternalFormat(4), (() => {
              If._releaseTexture(tf), of(ff, If)
            }))
          }
        else {
          ff.width = af.width, ff.height = af.height, ff.generateMipMaps = tf.fileInfo.images[ef].levels.length > 1;
          const bf = wf.GetInternalFormatFromBasisFormat(tf.format, If);
          ff.format = bf, of(ff, If);
          const Ef = tf.fileInfo.images[ef].levels;
          for (let tf = 0; tf < Ef.length; tf++) {
            const Lf = Ef[tf];
            If._uploadCompressedDataToTextureDirectly(ff, bf, Lf.width, Lf.height, Lf.transcodedPixels, ef, tf)
          }!If._features.basisNeedsPOT || Math.log2(ff.width) % 1 === 0 && Math.log2(ff.height) % 1 === 0 || (Lf.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ff._cachedWrapU = nf.d.CLAMP_ADDRESSMODE, ff._cachedWrapV = nf.d.CLAMP_ADDRESSMODE)
        }
      }
    }, wf = {
      JSModuleURL: df.JSModuleURL,
      WasmModuleURL: df.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ff, tf) => {
        let If;
        switch (ff) {
          case bf.cTFETC1:
            If = 36196;
            break;
          case bf.cTFBC1:
            If = 33776;
            break;
          case bf.cTFBC4:
            If = 33779;
            break;
          case bf.cTFASTC_4x4:
            If = 37808;
            break;
          case bf.cTFETC2:
            If = 37496;
            break;
          case bf.cTFBC7:
            If = 36492
        }
        if (void 0 === If) throw "The chosen Basis transcoder format is not currently supported";
        return If
      },
      TranscodeAsync: Xf,
      LoadTextureFromTranscodeResult: Cf
    };
    class Uf {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ff, tf, If, bf, Lf) {
        if (Array.isArray(ff)) return;
        const nf = tf.mC().getCaps(),
          Ef = {
            supportedCompressionFormats: {
              etc1: !!nf.etc1,
              s3tc: !!nf.s3tc,
              pvrtc: !!nf.pvrtc,
              etc2: !!nf.etc2,
              astc: !!nf.astc,
              bc7: !!nf.bptc
            }
          };
        Xf(ff, Ef).then((ff => {
          const If = ff.fileInfo.images[0].levels.length > 1 && tf.generateMipMaps;
          Cf(tf, ff), tf.mC()._setCubeMapTextureParams(tf, If), tf.isReady = !0, tf.onLoadedObservable.notifyObservers(tf), tf.onLoadedObservable.clear(), bf && bf()
        })).catch((ff => {
          ef.d.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), tf.isReady = !0, Lf && Lf(ff)
        }))
      }
      loadData(ff, tf, If) {
        const bf = tf.mC().getCaps(),
          Lf = {
            supportedCompressionFormats: {
              etc1: !!bf.etc1,
              s3tc: !!bf.s3tc,
              pvrtc: !!bf.pvrtc,
              etc2: !!bf.etc2,
              astc: !!bf.astc,
              bc7: !!bf.bptc
            }
          };
        Xf(ff, Lf).then((ff => {
          const bf = ff.fileInfo.images[0].levels[0],
            ef = ff.fileInfo.images[0].levels.length > 1 && tf.generateMipMaps;
          If(bf.width, bf.height, ef, -1 !== ff.format, (() => {
            Cf(tf, ff)
          }))
        })).catch((ff => {
          ef.d.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), ef.d.Warn(`Failed to transcode Basis file: ${ff}`), If(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);