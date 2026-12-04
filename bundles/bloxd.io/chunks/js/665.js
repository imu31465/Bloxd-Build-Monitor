export const id = 665;
export const ids = [665];
export const modules = {
  56766: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      _KTXTextureLoader: () => Bs
    });
    var Ps = qs(41789);
    class as {
      constructor(ss, Ms) {
        if (this.data = ss, this.isInvalid = !1, !as.IsValid(ss)) return this.isInvalid = !0, void Ps.e.Error("texture missing KTX identifier");
        const qs = Uint32Array.BYTES_PER_ELEMENT,
          Ys = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * qs),
          bs = 67305985 === Ys.getUint32(0, !0);
        return this.glType = Ys.getUint32(1 * qs, bs), this.glTypeSize = Ys.getUint32(2 * qs, bs), this.glFormat = Ys.getUint32(3 * qs, bs), this.glInternalFormat = Ys.getUint32(4 * qs, bs), this.glBaseInternalFormat = Ys.getUint32(5 * qs, bs), this.pixelWidth = Ys.getUint32(6 * qs, bs), this.pixelHeight = Ys.getUint32(7 * qs, bs), this.pixelDepth = Ys.getUint32(8 * qs, bs), this.numberOfArrayElements = Ys.getUint32(9 * qs, bs), this.numberOfFaces = Ys.getUint32(10 * qs, bs), this.numberOfMipmapLevels = Ys.getUint32(11 * qs, bs), this.bytesOfKeyValueData = Ys.getUint32(12 * qs, bs), 0 !== this.glType ? (Ps.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Ps.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Ps.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Ms ? (Ps.e.Error("number of faces expected" + Ms + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = as.COMPRESSED_2D))
      }
      uploadLevels(ss, Ms) {
        switch (this.loadType) {
          case as.COMPRESSED_2D:
            this._upload2DCompressedLevels(ss, Ms);
          case as.TEX_2D:
          case as.COMPRESSED_3D:
          case as.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ss, Ms) {
        let qs = as.HEADER_LEN + this.bytesOfKeyValueData,
          Ps = this.pixelWidth,
          Ys = this.pixelHeight;
        const bs = Ms ? this.numberOfMipmapLevels : 1;
        for (let as = 0; as < bs; as++) {
          const Ms = new Int32Array(this.data.buffer, this.data.byteOffset + qs, 1)[0];
          qs += 4;
          for (let bs = 0; bs < this.numberOfFaces; bs++) {
            const gs = new Uint8Array(this.data.buffer, this.data.byteOffset + qs, Ms);
            ss.hB()._uploadCompressedDataToTextureDirectly(ss, ss.format, Ps, Ys, gs, bs, as), qs += Ms, qs += 3 - (Ms + 3) % 4
          }
          Ps = Math.max(1, .5 * Ps), Ys = Math.max(1, .5 * Ys)
        }
      }
      static IsValid(ss) {
        if (ss.byteLength >= 12) {
          const Ms = new Uint8Array(ss.buffer, ss.byteOffset, 12);
          if (171 === Ms[0] && 75 === Ms[1] && 84 === Ms[2] && 88 === Ms[3] && 32 === Ms[4] && 49 === Ms[5] && 49 === Ms[6] && 187 === Ms[7] && 13 === Ms[8] && 10 === Ms[9] && 26 === Ms[10] && 10 === Ms[11]) return !0
        }
        return !1
      }
    }
    as.HEADER_LEN = 64, as.COMPRESSED_2D = 0, as.COMPRESSED_3D = 1, as.TEX_2D = 2, as.TEX_3D = 3;
    var Ys, bs, gs, vs = qs(56774),
      Fs = qs(43637);

    function zs(ss, Ms) {
      const qs = Ms?.jsDecoderModule || KTX2DECODER;
      ss && (ss.wasmBaseUrl && (qs.Transcoder.WasmBaseUrl = ss.wasmBaseUrl), ss.wasmUASTCToASTC && (qs.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ss.wasmUASTCToASTC), ss.wasmUASTCToBC7 && (qs.LiteTranscoder_UASTC_BC7.WasmModuleURL = ss.wasmUASTCToBC7), ss.wasmUASTCToRGBA_UNORM && (qs.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ss.wasmUASTCToRGBA_UNORM), ss.wasmUASTCToRGBA_SRGB && (qs.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ss.wasmUASTCToRGBA_SRGB), ss.wasmUASTCToR8_UNORM && (qs.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ss.wasmUASTCToR8_UNORM), ss.wasmUASTCToRG8_UNORM && (qs.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ss.wasmUASTCToRG8_UNORM), ss.jsMSCTranscoder && (qs.MSCTranscoder.JSModuleURL = ss.jsMSCTranscoder), ss.wasmMSCTranscoder && (qs.MSCTranscoder.WasmModuleURL = ss.wasmMSCTranscoder), ss.wasmZSTDDecoder && (qs.ZSTDDecoder.WasmModuleURL = ss.wasmZSTDDecoder)), Ms && (Ms.wasmUASTCToASTC && (qs.LiteTranscoder_UASTC_ASTC.WasmBinary = Ms.wasmUASTCToASTC), Ms.wasmUASTCToBC7 && (qs.LiteTranscoder_UASTC_BC7.WasmBinary = Ms.wasmUASTCToBC7), Ms.wasmUASTCToRGBA_UNORM && (qs.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Ms.wasmUASTCToRGBA_UNORM), Ms.wasmUASTCToRGBA_SRGB && (qs.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Ms.wasmUASTCToRGBA_SRGB), Ms.wasmUASTCToR8_UNORM && (qs.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Ms.wasmUASTCToR8_UNORM), Ms.wasmUASTCToRG8_UNORM && (qs.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Ms.wasmUASTCToRG8_UNORM), Ms.jsMSCTranscoder && (qs.MSCTranscoder.JSModule = Ms.jsMSCTranscoder), Ms.wasmMSCTranscoder && (qs.MSCTranscoder.WasmBinary = Ms.wasmMSCTranscoder), Ms.wasmZSTDDecoder && (qs.ZSTDDecoder.WasmBinary = Ms.wasmZSTDDecoder))
    }

    function Xs(ss) {
      let Ms;
      "undefined" === typeof ss && "undefined" !== typeof KTX2DECODER && (ss = KTX2DECODER), onmessage = qs => {
        if (qs.data) switch (qs.data.action) {
          case "init": {
            const Ps = qs.data.urls;
            Ps && (Ps.jsDecoderModule && "undefined" === typeof ss && (importScripts(Ps.jsDecoderModule), ss = KTX2DECODER), zs(Ps)), qs.data.wasmBinaries && zs(void 0, {
              ...qs.data.wasmBinaries,
              jsDecoderModule: ss
            }), Ms = new ss.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ss.KTX2Decoder.DefaultDecoderOptions = qs.data.options;
            break;
          case "decode":
            Ms.decode(qs.data.data, qs.data.caps, qs.data.options).then((ss => {
              const Ms = [];
              for (let qs = 0; qs < ss.mipmaps.length; ++qs) {
                const Ps = ss.mipmaps[qs];
                Ps && Ps.data && Ms.push(Ps.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ss
              }, Ms)
            })).catch((ss => {
              postMessage({
                action: "decoded",
                success: !1,
                pz: ss
              })
            }))
        }
      }
    }! function(ss) {
      ss[ss.ETC1S = 0] = "ETC1S", ss[ss.UASTC4x4 = 1] = "UASTC4x4", ss[ss.RGBA32 = 2] = "RGBA32"
    }(Ys || (Ys = {})),
    function(ss) {
      ss[ss.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ss[ss.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ss[ss.BC7_RGBA = 1] = "BC7_RGBA", ss[ss.BC3_RGBA = 2] = "BC3_RGBA", ss[ss.BC1_RGB = 3] = "BC1_RGB", ss[ss.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ss[ss.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ss[ss.ETC2_RGBA = 6] = "ETC2_RGBA", ss[ss.ETC1_RGB = 7] = "ETC1_RGB", ss[ss.RGBA32 = 8] = "RGBA32", ss[ss.R8 = 9] = "R8", ss[ss.RG8 = 10] = "RG8"
    }(bs || (bs = {})),
    function(ss) {
      ss[ss.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ss[ss.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ss[ss.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ss[ss.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ss[ss.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ss[ss.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ss[ss.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ss[ss.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ss[ss.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ss[ss.RGBA8Format = 32856] = "RGBA8Format", ss[ss.R8Format = 33321] = "R8Format", ss[ss.RG8Format = 33323] = "RG8Format"
    }(gs || (gs = {}));
    class ds {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ss) {
        if (ds._WorkerPoolPromise || ds._DecoderModulePromise) return;
        const Ms = {
          wasmBaseUrl: Fs.j.ScriptBaseUrl,
          jsDecoderModule: Fs.j.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Fs.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Fs.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Fs.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Fs.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Fs.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Fs.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Fs.j.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Fs.j.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Fs.j.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ss && "function" === typeof Worker && "undefined" !== typeof URL ? ds._WorkerPoolPromise = new Promise((qs => {
          const Ps = `${zs}(${Xs})()`,
            as = URL.createObjectURL(new Blob([Ps], {
              type: "application/javascript"
            }));
          qs(new vs.d(ss, (async () => await async function(ss, Ms, qs) {
            return await new Promise(((Ps, as) => {
              const Ys = Ms => {
                  ss.removeEventListener("error", Ys), ss.removeEventListener("message", bs), as(Ms)
                },
                bs = Ms => {
                  "init" === Ms.data.action && (ss.removeEventListener("error", Ys), ss.removeEventListener("message", bs), Ps(ss))
                };
              ss.addEventListener("error", Ys), ss.addEventListener("message", bs), ss.postMessage({
                action: "init",
                urls: qs,
                wasmBinaries: Ms
              })
            }))
          }(new Worker(as), void 0, Ms))))
        })) : "undefined" === typeof ds._KTX2DecoderModule ? ds._DecoderModulePromise = Fs.j.LoadBabylonScriptAsync(Ms.jsDecoderModule).then((() => (ds._KTX2DecoderModule = KTX2DECODER, ds._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, ds._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, zs(Ms, ds._KTX2DecoderModule), new ds._KTX2DecoderModule.KTX2Decoder))) : (ds._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, ds._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, ds._DecoderModulePromise = Promise.resolve(new ds._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ds.DefaultNumWorkers;
        this._engine = ss;
        const qs = "object" === typeof Ms && Ms.workerPool || ds.WorkerPool;
        if (qs) ds._WorkerPoolPromise = Promise.resolve(qs);
        else {
          "object" === typeof Ms ? ds._KTX2DecoderModule = Ms?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (ds._KTX2DecoderModule = KTX2DECODER);
          const ss = "number" === typeof Ms ? Ms : Ms.numWorkers ?? ds.DefaultNumWorkers;
          ds._Initialize(ss)
        }
      }
      async _uploadAsync(ss, Ms, qs) {
        const Ps = await this._decodeAsync(ss, qs);
        this._createTexture(Ps, Ms, qs)
      }
      async _decodeAsync(ss, Ms) {
        const qs = this._engine.getCaps(),
          Ps = {
            astc: !!qs.astc,
            bptc: !!qs.bptc,
            s3tc: !!qs.s3tc,
            pvrtc: !!qs.pvrtc,
            etc2: !!qs.etc2,
            etc1: !!qs.etc1
          };
        if (ds._WorkerPoolPromise) {
          const qs = await ds._WorkerPoolPromise;
          return await new Promise(((as, Ys) => {
            qs.push(((qs, bs) => {
              const gs = ss => {
                  qs.removeEventListener("error", gs), qs.removeEventListener("message", vs), Ys(ss), bs()
                },
                vs = ss => {
                  "decoded" === ss.data.action && (qs.removeEventListener("error", gs), qs.removeEventListener("message", vs), ss.data.success ? as(ss.data.decodedData) : Ys({
                    message: ss.data.pz
                  }), bs())
                };
              qs.addEventListener("error", gs), qs.addEventListener("message", vs), qs.postMessage({
                action: "setDefaultDecoderOptions",
                options: ds.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Fs = new Uint8Array(ss.byteLength);
              Fs.set(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength)), qs.postMessage({
                action: "decode",
                data: Fs,
                caps: Ps,
                options: Ms
              }, [Fs.buffer])
            }))
          }))
        }
        if (ds._DecoderModulePromise) {
          const Ps = await ds._DecoderModulePromise;
          return ds.DefaultDecoderOptions.isDirty && (ds._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = ds.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((as, Ys) => {
            Ps.decode(ss, qs, Ms).then((ss => {
              as(ss)
            })).catch((ss => {
              Ys({
                message: ss
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ss, Ms, qs) {
        if ((ss.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Ms), qs && (qs.transcodedFormat = ss.transcodedFormat, qs.isInGammaSpace = ss.isInGammaSpace, qs.hasAlpha = ss.hasAlpha, qs.transcoderName = ss.transcoderName);
        let Ps = !0;
        switch (ss.transcodedFormat) {
          case 32856:
            Ms.type = 0, Ms.format = 5;
            break;
          case 33321:
            Ms.type = 0, Ms.format = 6;
            break;
          case 33323:
            Ms.type = 0, Ms.format = 7;
            break;
          default:
            Ms.format = ss.transcodedFormat, Ps = !1
        }
        if (Ms._gammaSpace = ss.isInGammaSpace, Ms.generateMipMaps = ss.mipmaps.length > 1, Ms.width = ss.mipmaps[0].width, Ms.height = ss.mipmaps[0].height, ss.errors) throw new Error("KTX2 container - could not transcode the data. " + ss.errors);
        for (let as = 0; as < ss.mipmaps.length; ++as) {
          const qs = ss.mipmaps[as];
          if (!qs || !qs.data) throw new Error("KTX2 container - could not transcode one of the image");
          Ps ? (Ms.width = qs.width, Ms.height = qs.height, this._engine._uploadDataToTextureDirectly(Ms, qs.data, 0, as, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Ms, ss.transcodedFormat, qs.width, qs.height, qs.data, 0, as)
        }
        Ms._extension = ".ktx2", Ms.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ss) {
        if (ss.byteLength >= 12) {
          const Ms = new Uint8Array(ss.buffer, ss.byteOffset, 12);
          if (171 === Ms[0] && 75 === Ms[1] && 84 === Ms[2] && 88 === Ms[3] && 32 === Ms[4] && 50 === Ms[5] && 48 === Ms[6] && 187 === Ms[7] && 13 === Ms[8] && 10 === Ms[9] && 26 === Ms[10] && 10 === Ms[11]) return !0
        }
        return !1
      }
    }

    function os(ss) {
      switch (ss) {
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
    ds.URLConfig = {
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
    }, ds.DefaultNumWorkers = ds.GetDefaultNumWorkers(), ds.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(ss) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== ss && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = ss, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(ss) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== ss && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = ss, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(ss) {
        this._forceRGBA !== ss && (this._forceRGBA = ss, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(ss) {
        this._forceR8 !== ss && (this._forceR8 = ss, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(ss) {
        this._forceRG8 !== ss && (this._forceRG8 = ss, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(ss) {
        this._bypassTranscoders !== ss && (this._bypassTranscoders = ss, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const ss = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (ss.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (ss.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (ss.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (ss.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (ss.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (ss.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [bs.BC1_RGB, bs.BC3_RGBA],
            yes: {
              transcodeFormat: bs.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ss, ss
      }
    };
    class Bs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Ms, qs, Ps) {
        if (Array.isArray(ss)) return;
        Ms._invertVScale = !Ms.invertY;
        const Ys = Ms.hB(),
          bs = new as(ss, 6),
          gs = os(bs.glInternalFormat);
        null !== gs ? (Ms.format = gs, Ms._useSRGBBuffer = Ys._getUseSRGBBuffer(!0, !Ms.generateMipMaps), Ms._gammaSpace = !0) : Ms.format = bs.glInternalFormat;
        const vs = bs.numberOfMipmapLevels > 1 && Ms.generateMipMaps;
        Ys._unpackFlipY(!0), bs.uploadLevels(Ms, Ms.generateMipMaps), Ms.width = bs.pixelWidth, Ms.height = bs.pixelHeight, Ys._setCubeMapTextureParams(Ms, vs, bs.numberOfMipmapLevels - 1), Ms.isReady = !0, Ms.onLoadedObservable.notifyObservers(Ms), Ms.onLoadedObservable.clear(), Ps && Ps()
      }
      loadData(ss, Ms, qs, Ys) {
        if (as.IsValid(ss)) {
          Ms._invertVScale = !Ms.invertY;
          const Ps = new as(ss, 1),
            Ys = os(Ps.glInternalFormat);
          null !== Ys ? (Ms.format = Ys, Ms._useSRGBBuffer = Ms.hB()._getUseSRGBBuffer(!0, !Ms.generateMipMaps), Ms._gammaSpace = !0) : Ms.format = Ps.glInternalFormat, qs(Ps.pixelWidth, Ps.pixelHeight, Ms.generateMipMaps, !0, (() => {
            Ps.uploadLevels(Ms, Ms.generateMipMaps)
          }), Ps.isInvalid)
        } else if (ds.IsValid(ss)) {
          new ds(Ms.hB())._uploadAsync(ss, Ms, Ys).then((() => {
            qs(Ms.width, Ms.height, Ms.generateMipMaps, !0, (() => {}), !1)
          }), (ss => {
            Ps.e.Warn(`Failed to load KTX2 texture data: ${ss.message}`), qs(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Ps.e.Error("texture missing KTX identifier"), qs(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  56774: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    class Ps {
      constructor(ss) {
        this._pendingActions = new Array, this._workerInfos = ss.map((ss => ({
          workerPromise: Promise.resolve(ss),
          idle: !0
        })))
      }
      dispose() {
        for (const ss of this._workerInfos) ss.workerPromise.then((ss => {
          ss.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(ss) {
        this._executeOnIdleWorker(ss) || this._pendingActions.push(ss)
      }
      _executeOnIdleWorker(ss) {
        for (const Ms of this._workerInfos)
          if (Ms.idle) return this._execute(Ms, ss), !0;
        return !1
      }
      _execute(ss, Ms) {
        ss.idle = !1, ss.workerPromise.then((qs => {
          Ms(qs, (() => {
            const Ms = this._pendingActions.shift();
            Ms ? this._execute(ss, Ms) : ss.idle = !0
          }))
        }))
      }
    }
    class as extends Ps {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : as.DefaultOptions;
        super([]), this._maxWorkers = ss, this._createWorkerAsync = Ms, this._options = qs
      }
      push(ss) {
        if (!this._executeOnIdleWorker(ss))
          if (this._workerInfos.length < this._maxWorkers) {
            const Ms = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Ms), this._execute(Ms, ss)
          } else this._pendingActions.push(ss)
      }
      _execute(ss, Ms) {
        ss.timeoutId && (clearTimeout(ss.timeoutId), delete ss.timeoutId), super._execute(ss, ((qs, Ps) => {
          Ms(qs, (() => {
            Ps(), ss.idle && (ss.timeoutId = setTimeout((() => {
              ss.workerPromise.then((ss => {
                ss.terminate()
              }));
              const Ms = this._workerInfos.indexOf(ss); - 1 !== Ms && this._workerInfos.splice(Ms, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    as.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);