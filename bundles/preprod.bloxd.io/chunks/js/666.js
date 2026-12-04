export const id = 666;
export const ids = [666];
export const modules = {
  56738: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      _KTXTextureLoader: () => Ls
    });
    var fs = xs(42004);
    class Bs {
      constructor(ss, ds) {
        if (this.data = ss, this.isInvalid = !1, !Bs.IsValid(ss)) return this.isInvalid = !0, void fs.d.Error("texture missing KTX identifier");
        const xs = Uint32Array.BYTES_PER_ELEMENT,
          Gs = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * xs),
          Ys = 67305985 === Gs.getUint32(0, !0);
        return this.glType = Gs.getUint32(1 * xs, Ys), this.glTypeSize = Gs.getUint32(2 * xs, Ys), this.glFormat = Gs.getUint32(3 * xs, Ys), this.glInternalFormat = Gs.getUint32(4 * xs, Ys), this.glBaseInternalFormat = Gs.getUint32(5 * xs, Ys), this.pixelWidth = Gs.getUint32(6 * xs, Ys), this.pixelHeight = Gs.getUint32(7 * xs, Ys), this.pixelDepth = Gs.getUint32(8 * xs, Ys), this.numberOfArrayElements = Gs.getUint32(9 * xs, Ys), this.numberOfFaces = Gs.getUint32(10 * xs, Ys), this.numberOfMipmapLevels = Gs.getUint32(11 * xs, Ys), this.bytesOfKeyValueData = Gs.getUint32(12 * xs, Ys), 0 !== this.glType ? (fs.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (fs.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (fs.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== ds ? (fs.d.Error("number of faces expected" + ds + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Bs.COMPRESSED_2D))
      }
      uploadLevels(ss, ds) {
        switch (this.loadType) {
          case Bs.COMPRESSED_2D:
            this._upload2DCompressedLevels(ss, ds);
          case Bs.TEX_2D:
          case Bs.COMPRESSED_3D:
          case Bs.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ss, ds) {
        let xs = Bs.HEADER_LEN + this.bytesOfKeyValueData,
          fs = this.pixelWidth,
          Gs = this.pixelHeight;
        const Ys = ds ? this.numberOfMipmapLevels : 1;
        for (let Bs = 0; Bs < Ys; Bs++) {
          const ds = new Int32Array(this.data.buffer, this.data.byteOffset + xs, 1)[0];
          xs += 4;
          for (let Ys = 0; Ys < this.numberOfFaces; Ys++) {
            const Xs = new Uint8Array(this.data.buffer, this.data.byteOffset + xs, ds);
            ss.IK()._uploadCompressedDataToTextureDirectly(ss, ss.format, fs, Gs, Xs, Ys, Bs), xs += ds, xs += 3 - (ds + 3) % 4
          }
          fs = Math.max(1, .5 * fs), Gs = Math.max(1, .5 * Gs)
        }
      }
      static IsValid(ss) {
        if (ss.byteLength >= 12) {
          const ds = new Uint8Array(ss.buffer, ss.byteOffset, 12);
          if (171 === ds[0] && 75 === ds[1] && 84 === ds[2] && 88 === ds[3] && 32 === ds[4] && 49 === ds[5] && 49 === ds[6] && 187 === ds[7] && 13 === ds[8] && 10 === ds[9] && 26 === ds[10] && 10 === ds[11]) return !0
        }
        return !1
      }
    }
    Bs.HEADER_LEN = 64, Bs.COMPRESSED_2D = 0, Bs.COMPRESSED_3D = 1, Bs.TEX_2D = 2, Bs.TEX_3D = 3;
    var Gs, Ys, Xs, rs = xs(56744),
      Es = xs(43823);

    function qs(ss, ds) {
      const xs = ds?.jsDecoderModule || KTX2DECODER;
      ss && (ss.wasmBaseUrl && (xs.Transcoder.WasmBaseUrl = ss.wasmBaseUrl), ss.wasmUASTCToASTC && (xs.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ss.wasmUASTCToASTC), ss.wasmUASTCToBC7 && (xs.LiteTranscoder_UASTC_BC7.WasmModuleURL = ss.wasmUASTCToBC7), ss.wasmUASTCToRGBA_UNORM && (xs.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ss.wasmUASTCToRGBA_UNORM), ss.wasmUASTCToRGBA_SRGB && (xs.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ss.wasmUASTCToRGBA_SRGB), ss.wasmUASTCToR8_UNORM && (xs.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ss.wasmUASTCToR8_UNORM), ss.wasmUASTCToRG8_UNORM && (xs.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ss.wasmUASTCToRG8_UNORM), ss.jsMSCTranscoder && (xs.MSCTranscoder.JSModuleURL = ss.jsMSCTranscoder), ss.wasmMSCTranscoder && (xs.MSCTranscoder.WasmModuleURL = ss.wasmMSCTranscoder), ss.wasmZSTDDecoder && (xs.ZSTDDecoder.WasmModuleURL = ss.wasmZSTDDecoder)), ds && (ds.wasmUASTCToASTC && (xs.LiteTranscoder_UASTC_ASTC.WasmBinary = ds.wasmUASTCToASTC), ds.wasmUASTCToBC7 && (xs.LiteTranscoder_UASTC_BC7.WasmBinary = ds.wasmUASTCToBC7), ds.wasmUASTCToRGBA_UNORM && (xs.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = ds.wasmUASTCToRGBA_UNORM), ds.wasmUASTCToRGBA_SRGB && (xs.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = ds.wasmUASTCToRGBA_SRGB), ds.wasmUASTCToR8_UNORM && (xs.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = ds.wasmUASTCToR8_UNORM), ds.wasmUASTCToRG8_UNORM && (xs.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = ds.wasmUASTCToRG8_UNORM), ds.jsMSCTranscoder && (xs.MSCTranscoder.JSModule = ds.jsMSCTranscoder), ds.wasmMSCTranscoder && (xs.MSCTranscoder.WasmBinary = ds.wasmMSCTranscoder), ds.wasmZSTDDecoder && (xs.ZSTDDecoder.WasmBinary = ds.wasmZSTDDecoder))
    }

    function Ns(ss) {
      let ds;
      "undefined" === typeof ss && "undefined" !== typeof KTX2DECODER && (ss = KTX2DECODER), onmessage = xs => {
        if (xs.data) switch (xs.data.action) {
          case "init": {
            const fs = xs.data.urls;
            fs && (fs.jsDecoderModule && "undefined" === typeof ss && (importScripts(fs.jsDecoderModule), ss = KTX2DECODER), qs(fs)), xs.data.wasmBinaries && qs(void 0, {
              ...xs.data.wasmBinaries,
              jsDecoderModule: ss
            }), ds = new ss.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ss.KTX2Decoder.DefaultDecoderOptions = xs.data.options;
            break;
          case "decode":
            ds.decode(xs.data.data, xs.data.caps, xs.data.options).then((ss => {
              const ds = [];
              for (let xs = 0; xs < ss.mipmaps.length; ++xs) {
                const fs = ss.mipmaps[xs];
                fs && fs.data && ds.push(fs.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ss
              }, ds)
            })).catch((ss => {
              postMessage({
                action: "decoded",
                success: !1,
                XX: ss
              })
            }))
        }
      }
    }! function(ss) {
      ss[ss.ETC1S = 0] = "ETC1S", ss[ss.UASTC4x4 = 1] = "UASTC4x4", ss[ss.RGBA32 = 2] = "RGBA32"
    }(Gs || (Gs = {})),
    function(ss) {
      ss[ss.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ss[ss.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ss[ss.BC7_RGBA = 1] = "BC7_RGBA", ss[ss.BC3_RGBA = 2] = "BC3_RGBA", ss[ss.BC1_RGB = 3] = "BC1_RGB", ss[ss.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ss[ss.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ss[ss.ETC2_RGBA = 6] = "ETC2_RGBA", ss[ss.ETC1_RGB = 7] = "ETC1_RGB", ss[ss.RGBA32 = 8] = "RGBA32", ss[ss.R8 = 9] = "R8", ss[ss.RG8 = 10] = "RG8"
    }(Ys || (Ys = {})),
    function(ss) {
      ss[ss.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ss[ss.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ss[ss.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ss[ss.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ss[ss.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ss[ss.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ss[ss.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ss[ss.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ss[ss.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ss[ss.RGBA8Format = 32856] = "RGBA8Format", ss[ss.R8Format = 33321] = "R8Format", ss[ss.RG8Format = 33323] = "RG8Format"
    }(Xs || (Xs = {}));
    class Ks {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ss) {
        if (Ks._WorkerPoolPromise || Ks._DecoderModulePromise) return;
        const ds = {
          wasmBaseUrl: Es.f.ScriptBaseUrl,
          jsDecoderModule: Es.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Es.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Es.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Es.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Es.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Es.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Es.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Es.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Es.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Es.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ss && "function" === typeof Worker && "undefined" !== typeof URL ? Ks._WorkerPoolPromise = new Promise((xs => {
          const fs = `${qs}(${Ns})()`,
            Bs = URL.createObjectURL(new Blob([fs], {
              type: "application/javascript"
            }));
          xs(new rs.b(ss, (async () => await async function(ss, ds, xs) {
            return await new Promise(((fs, Bs) => {
              const Gs = ds => {
                  ss.removeEventListener("error", Gs), ss.removeEventListener("message", Ys), Bs(ds)
                },
                Ys = ds => {
                  "init" === ds.data.action && (ss.removeEventListener("error", Gs), ss.removeEventListener("message", Ys), fs(ss))
                };
              ss.addEventListener("error", Gs), ss.addEventListener("message", Ys), ss.postMessage({
                action: "init",
                urls: xs,
                wasmBinaries: ds
              })
            }))
          }(new Worker(Bs), void 0, ds))))
        })) : "undefined" === typeof Ks._KTX2DecoderModule ? Ks._DecoderModulePromise = Es.f.LoadBabylonScriptAsync(ds.jsDecoderModule).then((() => (Ks._KTX2DecoderModule = KTX2DECODER, Ks._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Ks._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, qs(ds, Ks._KTX2DecoderModule), new Ks._KTX2DecoderModule.KTX2Decoder))) : (Ks._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Ks._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Ks._DecoderModulePromise = Promise.resolve(new Ks._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks.DefaultNumWorkers;
        this._engine = ss;
        const xs = "object" === typeof ds && ds.workerPool || Ks.WorkerPool;
        if (xs) Ks._WorkerPoolPromise = Promise.resolve(xs);
        else {
          "object" === typeof ds ? Ks._KTX2DecoderModule = ds?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Ks._KTX2DecoderModule = KTX2DECODER);
          const ss = "number" === typeof ds ? ds : ds.numWorkers ?? Ks.DefaultNumWorkers;
          Ks._Initialize(ss)
        }
      }
      async _uploadAsync(ss, ds, xs) {
        const fs = await this._decodeAsync(ss, xs);
        this._createTexture(fs, ds, xs)
      }
      async _decodeAsync(ss, ds) {
        const xs = this._engine.getCaps(),
          fs = {
            astc: !!xs.astc,
            bptc: !!xs.bptc,
            s3tc: !!xs.s3tc,
            pvrtc: !!xs.pvrtc,
            etc2: !!xs.etc2,
            etc1: !!xs.etc1
          };
        if (Ks._WorkerPoolPromise) {
          const xs = await Ks._WorkerPoolPromise;
          return await new Promise(((Bs, Gs) => {
            xs.push(((xs, Ys) => {
              const Xs = ss => {
                  xs.removeEventListener("error", Xs), xs.removeEventListener("message", rs), Gs(ss), Ys()
                },
                rs = ss => {
                  "decoded" === ss.data.action && (xs.removeEventListener("error", Xs), xs.removeEventListener("message", rs), ss.data.success ? Bs(ss.data.decodedData) : Gs({
                    message: ss.data.XX
                  }), Ys())
                };
              xs.addEventListener("error", Xs), xs.addEventListener("message", rs), xs.postMessage({
                action: "setDefaultDecoderOptions",
                options: Ks.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Es = new Uint8Array(ss.byteLength);
              Es.set(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength)), xs.postMessage({
                action: "decode",
                data: Es,
                caps: fs,
                options: ds
              }, [Es.buffer])
            }))
          }))
        }
        if (Ks._DecoderModulePromise) {
          const fs = await Ks._DecoderModulePromise;
          return Ks.DefaultDecoderOptions.isDirty && (Ks._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Ks.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Bs, Gs) => {
            fs.decode(ss, xs, ds).then((ss => {
              Bs(ss)
            })).catch((ss => {
              Gs({
                message: ss
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ss, ds, xs) {
        if ((ss.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, ds), xs && (xs.transcodedFormat = ss.transcodedFormat, xs.isInGammaSpace = ss.isInGammaSpace, xs.hasAlpha = ss.hasAlpha, xs.transcoderName = ss.transcoderName);
        let fs = !0;
        switch (ss.transcodedFormat) {
          case 32856:
            ds.type = 0, ds.format = 5;
            break;
          case 33321:
            ds.type = 0, ds.format = 6;
            break;
          case 33323:
            ds.type = 0, ds.format = 7;
            break;
          default:
            ds.format = ss.transcodedFormat, fs = !1
        }
        if (ds._gammaSpace = ss.isInGammaSpace, ds.generateMipMaps = ss.mipmaps.length > 1, ds.width = ss.mipmaps[0].width, ds.height = ss.mipmaps[0].height, ss.errors) throw new Error("KTX2 container - could not transcode the data. " + ss.errors);
        for (let Bs = 0; Bs < ss.mipmaps.length; ++Bs) {
          const xs = ss.mipmaps[Bs];
          if (!xs || !xs.data) throw new Error("KTX2 container - could not transcode one of the image");
          fs ? (ds.width = xs.width, ds.height = xs.height, this._engine._uploadDataToTextureDirectly(ds, xs.data, 0, Bs, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(ds, ss.transcodedFormat, xs.width, xs.height, xs.data, 0, Bs)
        }
        ds._extension = ".ktx2", ds.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ss) {
        if (ss.byteLength >= 12) {
          const ds = new Uint8Array(ss.buffer, ss.byteOffset, 12);
          if (171 === ds[0] && 75 === ds[1] && 84 === ds[2] && 88 === ds[3] && 32 === ds[4] && 50 === ds[5] && 48 === ds[6] && 187 === ds[7] && 13 === ds[8] && 10 === ds[9] && 26 === ds[10] && 10 === ds[11]) return !0
        }
        return !1
      }
    }

    function ws(ss) {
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
    Ks.URLConfig = {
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
    }, Ks.DefaultNumWorkers = Ks.GetDefaultNumWorkers(), Ks.DefaultDecoderOptions = new class {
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
            transcodeFormat: [Ys.BC1_RGB, Ys.BC3_RGBA],
            yes: {
              transcodeFormat: Ys.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ss, ss
      }
    };
    class Ls {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, ds, xs, fs) {
        if (Array.isArray(ss)) return;
        ds._invertVScale = !ds.invertY;
        const Gs = ds.IK(),
          Ys = new Bs(ss, 6),
          Xs = ws(Ys.glInternalFormat);
        null !== Xs ? (ds.format = Xs, ds._useSRGBBuffer = Gs._getUseSRGBBuffer(!0, !ds.generateMipMaps), ds._gammaSpace = !0) : ds.format = Ys.glInternalFormat;
        const rs = Ys.numberOfMipmapLevels > 1 && ds.generateMipMaps;
        Gs._unpackFlipY(!0), Ys.uploadLevels(ds, ds.generateMipMaps), ds.width = Ys.pixelWidth, ds.height = Ys.pixelHeight, Gs._setCubeMapTextureParams(ds, rs, Ys.numberOfMipmapLevels - 1), ds.isReady = !0, ds.onLoadedObservable.notifyObservers(ds), ds.onLoadedObservable.clear(), fs && fs()
      }
      loadData(ss, ds, xs, Gs) {
        if (Bs.IsValid(ss)) {
          ds._invertVScale = !ds.invertY;
          const fs = new Bs(ss, 1),
            Gs = ws(fs.glInternalFormat);
          null !== Gs ? (ds.format = Gs, ds._useSRGBBuffer = ds.IK()._getUseSRGBBuffer(!0, !ds.generateMipMaps), ds._gammaSpace = !0) : ds.format = fs.glInternalFormat, xs(fs.pixelWidth, fs.pixelHeight, ds.generateMipMaps, !0, (() => {
            fs.uploadLevels(ds, ds.generateMipMaps)
          }), fs.isInvalid)
        } else if (Ks.IsValid(ss)) {
          new Ks(ds.IK())._uploadAsync(ss, ds, Gs).then((() => {
            xs(ds.width, ds.height, ds.generateMipMaps, !0, (() => {}), !1)
          }), (ss => {
            fs.d.Warn(`Failed to load KTX2 texture data: ${ss.message}`), xs(0, 0, !1, !1, (() => {}), !0)
          }))
        } else fs.d.Error("texture missing KTX identifier"), xs(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  56744: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    class fs {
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
        for (const ds of this._workerInfos)
          if (ds.idle) return this._execute(ds, ss), !0;
        return !1
      }
      _execute(ss, ds) {
        ss.idle = !1, ss.workerPromise.then((xs => {
          ds(xs, (() => {
            const ds = this._pendingActions.shift();
            ds ? this._execute(ss, ds) : ss.idle = !0
          }))
        }))
      }
    }
    class Bs extends fs {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bs.DefaultOptions;
        super([]), this._maxWorkers = ss, this._createWorkerAsync = ds, this._options = xs
      }
      push(ss) {
        if (!this._executeOnIdleWorker(ss))
          if (this._workerInfos.length < this._maxWorkers) {
            const ds = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(ds), this._execute(ds, ss)
          } else this._pendingActions.push(ss)
      }
      _execute(ss, ds) {
        ss.timeoutId && (clearTimeout(ss.timeoutId), delete ss.timeoutId), super._execute(ss, ((xs, fs) => {
          ds(xs, (() => {
            fs(), ss.idle && (ss.timeoutId = setTimeout((() => {
              ss.workerPromise.then((ss => {
                ss.terminate()
              }));
              const ds = this._workerInfos.indexOf(ss); - 1 !== ds && this._workerInfos.splice(ds, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Bs.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);