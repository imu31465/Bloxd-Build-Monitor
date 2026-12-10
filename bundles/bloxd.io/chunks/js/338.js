export const id = 338;
export const ids = [338];
export const modules = {
  53826: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      _KTXTextureLoader: () => of
    });
    var bf = If(41192);
    class ef {
      constructor(ff, tf) {
        if (this.data = ff, this.isInvalid = !1, !ef.IsValid(ff)) return this.isInvalid = !0, void bf.c.Error("texture missing KTX identifier");
        const If = Uint32Array.BYTES_PER_ELEMENT,
          Lf = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * If),
          nf = 67305985 === Lf.getUint32(0, !0);
        return this.glType = Lf.getUint32(1 * If, nf), this.glTypeSize = Lf.getUint32(2 * If, nf), this.glFormat = Lf.getUint32(3 * If, nf), this.glInternalFormat = Lf.getUint32(4 * If, nf), this.glBaseInternalFormat = Lf.getUint32(5 * If, nf), this.pixelWidth = Lf.getUint32(6 * If, nf), this.pixelHeight = Lf.getUint32(7 * If, nf), this.pixelDepth = Lf.getUint32(8 * If, nf), this.numberOfArrayElements = Lf.getUint32(9 * If, nf), this.numberOfFaces = Lf.getUint32(10 * If, nf), this.numberOfMipmapLevels = Lf.getUint32(11 * If, nf), this.bytesOfKeyValueData = Lf.getUint32(12 * If, nf), 0 !== this.glType ? (bf.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (bf.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (bf.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== tf ? (bf.c.Error("number of faces expected" + tf + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = ef.COMPRESSED_2D))
      }
      uploadLevels(ff, tf) {
        switch (this.loadType) {
          case ef.COMPRESSED_2D:
            this._upload2DCompressedLevels(ff, tf);
          case ef.TEX_2D:
          case ef.COMPRESSED_3D:
          case ef.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ff, tf) {
        let If = ef.HEADER_LEN + this.bytesOfKeyValueData,
          bf = this.pixelWidth,
          Lf = this.pixelHeight;
        const nf = tf ? this.numberOfMipmapLevels : 1;
        for (let ef = 0; ef < nf; ef++) {
          const tf = new Int32Array(this.data.buffer, this.data.byteOffset + If, 1)[0];
          If += 4;
          for (let nf = 0; nf < this.numberOfFaces; nf++) {
            const Ef = new Uint8Array(this.data.buffer, this.data.byteOffset + If, tf);
            ff.mC()._uploadCompressedDataToTextureDirectly(ff, ff.format, bf, Lf, Ef, nf, ef), If += tf, If += 3 - (tf + 3) % 4
          }
          bf = Math.max(1, .5 * bf), Lf = Math.max(1, .5 * Lf)
        }
      }
      static IsValid(ff) {
        if (ff.byteLength >= 12) {
          const tf = new Uint8Array(ff.buffer, ff.byteOffset, 12);
          if (171 === tf[0] && 75 === tf[1] && 84 === tf[2] && 88 === tf[3] && 32 === tf[4] && 49 === tf[5] && 49 === tf[6] && 187 === tf[7] && 13 === tf[8] && 10 === tf[9] && 26 === tf[10] && 10 === tf[11]) return !0
        }
        return !1
      }
    }
    ef.HEADER_LEN = 64, ef.COMPRESSED_2D = 0, ef.COMPRESSED_3D = 1, ef.TEX_2D = 2, ef.TEX_3D = 3;
    class Lf {
      constructor(ff) {
        this._pendingActions = new Array, this._workerInfos = ff.map((ff => ({
          workerPromise: Promise.resolve(ff),
          idle: !0
        })))
      }
      dispose() {
        for (const ff of this._workerInfos) ff.workerPromise.then((ff => {
          ff.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(ff) {
        this._executeOnIdleWorker(ff) || this._pendingActions.push(ff)
      }
      _executeOnIdleWorker(ff) {
        for (const tf of this._workerInfos)
          if (tf.idle) return this._execute(tf, ff), !0;
        return !1
      }
      _execute(ff, tf) {
        ff.idle = !1, ff.workerPromise.then((If => {
          tf(If, (() => {
            const tf = this._pendingActions.shift();
            tf ? this._execute(ff, tf) : ff.idle = !0
          }))
        }))
      }
    }
    class nf extends Lf {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nf.DefaultOptions;
        super([]), this._maxWorkers = ff, this._createWorkerAsync = tf, this._options = If
      }
      push(ff) {
        if (!this._executeOnIdleWorker(ff))
          if (this._workerInfos.length < this._maxWorkers) {
            const tf = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(tf), this._execute(tf, ff)
          } else this._pendingActions.push(ff)
      }
      _execute(ff, tf) {
        ff.timeoutId && (clearTimeout(ff.timeoutId), delete ff.timeoutId), super._execute(ff, ((If, bf) => {
          tf(If, (() => {
            bf(), ff.idle && (ff.timeoutId = setTimeout((() => {
              ff.workerPromise.then((ff => {
                ff.terminate()
              }));
              const tf = this._workerInfos.indexOf(ff); - 1 !== tf && this._workerInfos.splice(tf, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    nf.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var Ef, af, df, sf = If(41438);

    function Df(ff, tf) {
      const If = tf?.jsDecoderModule || KTX2DECODER;
      ff && (ff.wasmBaseUrl && (If.Transcoder.WasmBaseUrl = ff.wasmBaseUrl), ff.wasmUASTCToASTC && (If.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ff.wasmUASTCToASTC), ff.wasmUASTCToBC7 && (If.LiteTranscoder_UASTC_BC7.WasmModuleURL = ff.wasmUASTCToBC7), ff.wasmUASTCToRGBA_UNORM && (If.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ff.wasmUASTCToRGBA_UNORM), ff.wasmUASTCToRGBA_SRGB && (If.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ff.wasmUASTCToRGBA_SRGB), ff.wasmUASTCToR8_UNORM && (If.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ff.wasmUASTCToR8_UNORM), ff.wasmUASTCToRG8_UNORM && (If.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ff.wasmUASTCToRG8_UNORM), ff.jsMSCTranscoder && (If.MSCTranscoder.JSModuleURL = ff.jsMSCTranscoder), ff.wasmMSCTranscoder && (If.MSCTranscoder.WasmModuleURL = ff.wasmMSCTranscoder), ff.wasmZSTDDecoder && (If.ZSTDDecoder.WasmModuleURL = ff.wasmZSTDDecoder)), tf && (tf.wasmUASTCToASTC && (If.LiteTranscoder_UASTC_ASTC.WasmBinary = tf.wasmUASTCToASTC), tf.wasmUASTCToBC7 && (If.LiteTranscoder_UASTC_BC7.WasmBinary = tf.wasmUASTCToBC7), tf.wasmUASTCToRGBA_UNORM && (If.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = tf.wasmUASTCToRGBA_UNORM), tf.wasmUASTCToRGBA_SRGB && (If.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = tf.wasmUASTCToRGBA_SRGB), tf.wasmUASTCToR8_UNORM && (If.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = tf.wasmUASTCToR8_UNORM), tf.wasmUASTCToRG8_UNORM && (If.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = tf.wasmUASTCToRG8_UNORM), tf.jsMSCTranscoder && (If.MSCTranscoder.JSModule = tf.jsMSCTranscoder), tf.wasmMSCTranscoder && (If.MSCTranscoder.WasmBinary = tf.wasmMSCTranscoder), tf.wasmZSTDDecoder && (If.ZSTDDecoder.WasmBinary = tf.wasmZSTDDecoder))
    }

    function zf(ff) {
      let tf;
      "undefined" === typeof ff && "undefined" !== typeof KTX2DECODER && (ff = KTX2DECODER), onmessage = If => {
        if (If.data) switch (If.data.action) {
          case "init": {
            const bf = If.data.urls;
            bf && (bf.jsDecoderModule && "undefined" === typeof ff && (importScripts(bf.jsDecoderModule), ff = KTX2DECODER), Df(bf)), If.data.wasmBinaries && Df(void 0, {
              ...If.data.wasmBinaries,
              jsDecoderModule: ff
            }), tf = new ff.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ff.KTX2Decoder.DefaultDecoderOptions = If.data.options;
            break;
          case "decode":
            tf.decode(If.data.data, If.data.caps, If.data.options).then((ff => {
              const tf = [];
              for (let If = 0; If < ff.mipmaps.length; ++If) {
                const bf = ff.mipmaps[If];
                bf && bf.data && tf.push(bf.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ff
              }, tf)
            })).catch((ff => {
              postMessage({
                action: "decoded",
                success: !1,
                Xn: ff
              })
            }))
        }
      }
    }! function(ff) {
      ff[ff.ETC1S = 0] = "ETC1S", ff[ff.UASTC4x4 = 1] = "UASTC4x4", ff[ff.RGBA32 = 2] = "RGBA32"
    }(Ef || (Ef = {})),
    function(ff) {
      ff[ff.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ff[ff.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ff[ff.BC7_RGBA = 1] = "BC7_RGBA", ff[ff.BC3_RGBA = 2] = "BC3_RGBA", ff[ff.BC1_RGB = 3] = "BC1_RGB", ff[ff.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ff[ff.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ff[ff.ETC2_RGBA = 6] = "ETC2_RGBA", ff[ff.ETC1_RGB = 7] = "ETC1_RGB", ff[ff.RGBA32 = 8] = "RGBA32", ff[ff.R8 = 9] = "R8", ff[ff.RG8 = 10] = "RG8"
    }(af || (af = {})),
    function(ff) {
      ff[ff.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ff[ff.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ff[ff.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ff[ff.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ff[ff.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ff[ff.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ff[ff.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ff[ff.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ff[ff.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ff[ff.RGBA8Format = 32856] = "RGBA8Format", ff[ff.R8Format = 33321] = "R8Format", ff[ff.RG8Format = 33323] = "RG8Format"
    }(df || (df = {}));
    class uf {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ff) {
        if (uf._WorkerPoolPromise || uf._DecoderModulePromise) return;
        const tf = {
          wasmBaseUrl: sf.d.ScriptBaseUrl,
          jsDecoderModule: sf.d.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: sf.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: sf.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: sf.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: sf.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: sf.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: sf.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: sf.d.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: sf.d.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: sf.d.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ff && "function" === typeof Worker && "undefined" !== typeof URL ? uf._WorkerPoolPromise = new Promise((If => {
          const bf = `${Df}(${zf})()`,
            ef = URL.createObjectURL(new Blob([bf], {
              type: "application/javascript"
            }));
          If(new nf(ff, (async () => await async function(ff, tf, If) {
            return await new Promise(((bf, ef) => {
              const Lf = tf => {
                  ff.removeEventListener("error", Lf), ff.removeEventListener("message", nf), ef(tf)
                },
                nf = tf => {
                  "init" === tf.data.action && (ff.removeEventListener("error", Lf), ff.removeEventListener("message", nf), bf(ff))
                };
              ff.addEventListener("error", Lf), ff.addEventListener("message", nf), ff.postMessage({
                action: "init",
                urls: If,
                wasmBinaries: tf
              })
            }))
          }(new Worker(ef), void 0, tf))))
        })) : "undefined" === typeof uf._KTX2DecoderModule ? uf._DecoderModulePromise = sf.d.LoadBabylonScriptAsync(tf.jsDecoderModule).then((() => (uf._KTX2DecoderModule = KTX2DECODER, uf._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, uf._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Df(tf, uf._KTX2DecoderModule), new uf._KTX2DecoderModule.KTX2Decoder))) : (uf._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, uf._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, uf._DecoderModulePromise = Promise.resolve(new uf._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uf.DefaultNumWorkers;
        this._engine = ff;
        const If = "object" === typeof tf && tf.workerPool || uf.WorkerPool;
        if (If) uf._WorkerPoolPromise = Promise.resolve(If);
        else {
          "object" === typeof tf ? uf._KTX2DecoderModule = tf?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (uf._KTX2DecoderModule = KTX2DECODER);
          const ff = "number" === typeof tf ? tf : tf.numWorkers ?? uf.DefaultNumWorkers;
          uf._Initialize(ff)
        }
      }
      async _uploadAsync(ff, tf, If) {
        const bf = await this._decodeAsync(ff, If);
        this._createTexture(bf, tf, If)
      }
      async _decodeAsync(ff, tf) {
        const If = this._engine.getCaps(),
          bf = {
            astc: !!If.astc,
            bptc: !!If.bptc,
            s3tc: !!If.s3tc,
            pvrtc: !!If.pvrtc,
            etc2: !!If.etc2,
            etc1: !!If.etc1
          };
        if (uf._WorkerPoolPromise) {
          const If = await uf._WorkerPoolPromise;
          return await new Promise(((ef, Lf) => {
            If.push(((If, nf) => {
              const Ef = ff => {
                  If.removeEventListener("error", Ef), If.removeEventListener("message", af), Lf(ff), nf()
                },
                af = ff => {
                  "decoded" === ff.data.action && (If.removeEventListener("error", Ef), If.removeEventListener("message", af), ff.data.success ? ef(ff.data.decodedData) : Lf({
                    message: ff.data.Xn
                  }), nf())
                };
              If.addEventListener("error", Ef), If.addEventListener("message", af), If.postMessage({
                action: "setDefaultDecoderOptions",
                options: uf.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const df = new Uint8Array(ff.byteLength);
              df.set(new Uint8Array(ff.buffer, ff.byteOffset, ff.byteLength)), If.postMessage({
                action: "decode",
                data: df,
                caps: bf,
                options: tf
              }, [df.buffer])
            }))
          }))
        }
        if (uf._DecoderModulePromise) {
          const bf = await uf._DecoderModulePromise;
          return uf.DefaultDecoderOptions.isDirty && (uf._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = uf.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((ef, Lf) => {
            bf.decode(ff, If, tf).then((ff => {
              ef(ff)
            })).catch((ff => {
              Lf({
                message: ff
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ff, tf, If) {
        if ((ff.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, tf), If && (If.transcodedFormat = ff.transcodedFormat, If.isInGammaSpace = ff.isInGammaSpace, If.hasAlpha = ff.hasAlpha, If.transcoderName = ff.transcoderName);
        let bf = !0;
        switch (ff.transcodedFormat) {
          case 32856:
            tf.type = 0, tf.format = 5;
            break;
          case 33321:
            tf.type = 0, tf.format = 6;
            break;
          case 33323:
            tf.type = 0, tf.format = 7;
            break;
          default:
            tf.format = ff.transcodedFormat, bf = !1
        }
        if (tf._gammaSpace = ff.isInGammaSpace, tf.generateMipMaps = ff.mipmaps.length > 1, tf.width = ff.mipmaps[0].width, tf.height = ff.mipmaps[0].height, ff.errors) throw new Error("KTX2 container - could not transcode the data. " + ff.errors);
        for (let ef = 0; ef < ff.mipmaps.length; ++ef) {
          const If = ff.mipmaps[ef];
          if (!If || !If.data) throw new Error("KTX2 container - could not transcode one of the image");
          bf ? (tf.width = If.width, tf.height = If.height, this._engine._uploadDataToTextureDirectly(tf, If.data, 0, ef, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(tf, ff.transcodedFormat, If.width, If.height, If.data, 0, ef)
        }
        tf._extension = ".ktx2", tf.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ff) {
        if (ff.byteLength >= 12) {
          const tf = new Uint8Array(ff.buffer, ff.byteOffset, 12);
          if (171 === tf[0] && 75 === tf[1] && 84 === tf[2] && 88 === tf[3] && 32 === tf[4] && 50 === tf[5] && 48 === tf[6] && 187 === tf[7] && 13 === tf[8] && 10 === tf[9] && 26 === tf[10] && 10 === tf[11]) return !0
        }
        return !1
      }
    }

    function Xf(ff) {
      switch (ff) {
        case 35916:
          return 33776;
        case 35918:
          return 33778;
        case 35919:
          return 33779;
        case 37493:
          return 37492;
        case 37497:
          return 37496;
        case 37495:
          return 37494;
        case 37840:
          return 37808;
        case 37841:
          return 37809;
        case 37842:
          return 37810;
        case 37843:
          return 37811;
        case 37844:
          return 37812;
        case 37845:
          return 37813;
        case 37846:
          return 37814;
        case 37847:
          return 37815;
        case 37848:
          return 37816;
        case 37849:
          return 37817;
        case 37850:
          return 37818;
        case 37851:
          return 37819;
        case 37852:
          return 37820;
        case 37853:
          return 37821;
        case 36493:
          return 36492
      }
      return null
    }
    uf.URLConfig = {
      jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
      wasmUASTCToASTC: null,
      wasmUASTCToBC7: null,
      wasmUASTCToRGBA_UNORM: null,
      wasmUASTCToRGBA_SRGB: null,
      wasmUASTCToR8_UNORM: null,
      wasmUASTCToRG8_UNORM: null,
      jsMSCTranscoder: null,
      wasmMSCTranscoder: null,
      wasmZSTDDecoder: null
    }, uf.DefaultNumWorkers = uf.GetDefaultNumWorkers(), uf.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(ff) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== ff && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = ff, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(ff) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== ff && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = ff, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(ff) {
        this._forceRGBA !== ff && (this._forceRGBA = ff, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(ff) {
        this._forceR8 !== ff && (this._forceR8 = ff, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(ff) {
        this._forceRG8 !== ff && (this._forceRG8 = ff, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(ff) {
        this._bypassTranscoders !== ff && (this._bypassTranscoders = ff, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const ff = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (ff.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (ff.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (ff.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (ff.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (ff.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (ff.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [af.BC1_RGB, af.BC3_RGBA],
            yes: {
              transcodeFormat: af.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ff, ff
      }
    };
    class of {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ff, tf, If, bf) {
        if (Array.isArray(ff)) return;
        tf._invertVScale = !tf.invertY;
        const Lf = tf.mC(),
          nf = new ef(ff, 6),
          Ef = Xf(nf.glInternalFormat);
        null !== Ef ? (tf.format = Ef, tf._useSRGBBuffer = Lf._getUseSRGBBuffer(!0, !tf.generateMipMaps), tf._gammaSpace = !0) : tf.format = nf.glInternalFormat;
        const af = nf.numberOfMipmapLevels > 1 && tf.generateMipMaps;
        Lf._unpackFlipY(!0), nf.uploadLevels(tf, tf.generateMipMaps), tf.width = nf.pixelWidth, tf.height = nf.pixelHeight, Lf._setCubeMapTextureParams(tf, af, nf.numberOfMipmapLevels - 1), tf.isReady = !0, tf.onLoadedObservable.notifyObservers(tf), tf.onLoadedObservable.clear(), bf && bf()
      }
      loadData(ff, tf, If, Lf) {
        if (ef.IsValid(ff)) {
          tf._invertVScale = !tf.invertY;
          const bf = new ef(ff, 1),
            Lf = Xf(bf.glInternalFormat);
          null !== Lf ? (tf.format = Lf, tf._useSRGBBuffer = tf.mC()._getUseSRGBBuffer(!0, !tf.generateMipMaps), tf._gammaSpace = !0) : tf.format = bf.glInternalFormat, If(bf.pixelWidth, bf.pixelHeight, tf.generateMipMaps, !0, (() => {
            bf.uploadLevels(tf, tf.generateMipMaps)
          }), bf.isInvalid)
        } else if (uf.IsValid(ff)) {
          new uf(tf.mC())._uploadAsync(ff, tf, Lf).then((() => {
            If(tf.width, tf.height, tf.generateMipMaps, !0, (() => {}), !1)
          }), (ff => {
            bf.c.Warn(`Failed to load KTX2 texture data: ${ff.message}`), If(0, 0, !1, !1, (() => {}), !0)
          }))
        } else bf.c.Error("texture missing KTX identifier"), If(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);