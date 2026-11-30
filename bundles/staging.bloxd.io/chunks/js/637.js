export const id = 637;
export const ids = [637];
export const modules = {
  54707: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      _KTXTextureLoader: () => Os
    });
    var Ts = fs(40759);
    class ws {
      constructor(ss, Qs) {
        if (this.data = ss, this.isInvalid = !1, !ws.IsValid(ss)) return this.isInvalid = !0, void Ts.e.Error("texture missing KTX identifier");
        const fs = Uint32Array.BYTES_PER_ELEMENT,
          Ds = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * fs),
          Ks = 67305985 === Ds.getUint32(0, !0);
        return this.glType = Ds.getUint32(1 * fs, Ks), this.glTypeSize = Ds.getUint32(2 * fs, Ks), this.glFormat = Ds.getUint32(3 * fs, Ks), this.glInternalFormat = Ds.getUint32(4 * fs, Ks), this.glBaseInternalFormat = Ds.getUint32(5 * fs, Ks), this.pixelWidth = Ds.getUint32(6 * fs, Ks), this.pixelHeight = Ds.getUint32(7 * fs, Ks), this.pixelDepth = Ds.getUint32(8 * fs, Ks), this.numberOfArrayElements = Ds.getUint32(9 * fs, Ks), this.numberOfFaces = Ds.getUint32(10 * fs, Ks), this.numberOfMipmapLevels = Ds.getUint32(11 * fs, Ks), this.bytesOfKeyValueData = Ds.getUint32(12 * fs, Ks), 0 !== this.glType ? (Ts.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Ts.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Ts.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Qs ? (Ts.e.Error("number of faces expected" + Qs + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = ws.COMPRESSED_2D))
      }
      uploadLevels(ss, Qs) {
        switch (this.loadType) {
          case ws.COMPRESSED_2D:
            this._upload2DCompressedLevels(ss, Qs);
          case ws.TEX_2D:
          case ws.COMPRESSED_3D:
          case ws.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ss, Qs) {
        let fs = ws.HEADER_LEN + this.bytesOfKeyValueData,
          Ts = this.pixelWidth,
          Ds = this.pixelHeight;
        const Ks = Qs ? this.numberOfMipmapLevels : 1;
        for (let ws = 0; ws < Ks; ws++) {
          const Qs = new Int32Array(this.data.buffer, this.data.byteOffset + fs, 1)[0];
          fs += 4;
          for (let Ks = 0; Ks < this.numberOfFaces; Ks++) {
            const ls = new Uint8Array(this.data.buffer, this.data.byteOffset + fs, Qs);
            ss.tO()._uploadCompressedDataToTextureDirectly(ss, ss.format, Ts, Ds, ls, Ks, ws), fs += Qs, fs += 3 - (Qs + 3) % 4
          }
          Ts = Math.max(1, .5 * Ts), Ds = Math.max(1, .5 * Ds)
        }
      }
      static IsValid(ss) {
        if (ss.byteLength >= 12) {
          const Qs = new Uint8Array(ss.buffer, ss.byteOffset, 12);
          if (171 === Qs[0] && 75 === Qs[1] && 84 === Qs[2] && 88 === Qs[3] && 32 === Qs[4] && 49 === Qs[5] && 49 === Qs[6] && 187 === Qs[7] && 13 === Qs[8] && 10 === Qs[9] && 26 === Qs[10] && 10 === Qs[11]) return !0
        }
        return !1
      }
    }
    ws.HEADER_LEN = 64, ws.COMPRESSED_2D = 0, ws.COMPRESSED_3D = 1, ws.TEX_2D = 2, ws.TEX_3D = 3;
    var Ds, Ks, ls, Fs = fs(54716),
      vs = fs(42490);

    function Us(ss, Qs) {
      const fs = Qs?.jsDecoderModule || KTX2DECODER;
      ss && (ss.wasmBaseUrl && (fs.Transcoder.WasmBaseUrl = ss.wasmBaseUrl), ss.wasmUASTCToASTC && (fs.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ss.wasmUASTCToASTC), ss.wasmUASTCToBC7 && (fs.LiteTranscoder_UASTC_BC7.WasmModuleURL = ss.wasmUASTCToBC7), ss.wasmUASTCToRGBA_UNORM && (fs.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ss.wasmUASTCToRGBA_UNORM), ss.wasmUASTCToRGBA_SRGB && (fs.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ss.wasmUASTCToRGBA_SRGB), ss.wasmUASTCToR8_UNORM && (fs.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ss.wasmUASTCToR8_UNORM), ss.wasmUASTCToRG8_UNORM && (fs.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ss.wasmUASTCToRG8_UNORM), ss.jsMSCTranscoder && (fs.MSCTranscoder.JSModuleURL = ss.jsMSCTranscoder), ss.wasmMSCTranscoder && (fs.MSCTranscoder.WasmModuleURL = ss.wasmMSCTranscoder), ss.wasmZSTDDecoder && (fs.ZSTDDecoder.WasmModuleURL = ss.wasmZSTDDecoder)), Qs && (Qs.wasmUASTCToASTC && (fs.LiteTranscoder_UASTC_ASTC.WasmBinary = Qs.wasmUASTCToASTC), Qs.wasmUASTCToBC7 && (fs.LiteTranscoder_UASTC_BC7.WasmBinary = Qs.wasmUASTCToBC7), Qs.wasmUASTCToRGBA_UNORM && (fs.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Qs.wasmUASTCToRGBA_UNORM), Qs.wasmUASTCToRGBA_SRGB && (fs.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Qs.wasmUASTCToRGBA_SRGB), Qs.wasmUASTCToR8_UNORM && (fs.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Qs.wasmUASTCToR8_UNORM), Qs.wasmUASTCToRG8_UNORM && (fs.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Qs.wasmUASTCToRG8_UNORM), Qs.jsMSCTranscoder && (fs.MSCTranscoder.JSModule = Qs.jsMSCTranscoder), Qs.wasmMSCTranscoder && (fs.MSCTranscoder.WasmBinary = Qs.wasmMSCTranscoder), Qs.wasmZSTDDecoder && (fs.ZSTDDecoder.WasmBinary = Qs.wasmZSTDDecoder))
    }

    function Hs(ss) {
      let Qs;
      "undefined" === typeof ss && "undefined" !== typeof KTX2DECODER && (ss = KTX2DECODER), onmessage = fs => {
        if (fs.data) switch (fs.data.action) {
          case "init": {
            const Ts = fs.data.urls;
            Ts && (Ts.jsDecoderModule && "undefined" === typeof ss && (importScripts(Ts.jsDecoderModule), ss = KTX2DECODER), Us(Ts)), fs.data.wasmBinaries && Us(void 0, {
              ...fs.data.wasmBinaries,
              jsDecoderModule: ss
            }), Qs = new ss.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ss.KTX2Decoder.DefaultDecoderOptions = fs.data.options;
            break;
          case "decode":
            Qs.decode(fs.data.data, fs.data.caps, fs.data.options).then((ss => {
              const Qs = [];
              for (let fs = 0; fs < ss.mipmaps.length; ++fs) {
                const Ts = ss.mipmaps[fs];
                Ts && Ts.data && Qs.push(Ts.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ss
              }, Qs)
            })).catch((ss => {
              postMessage({
                action: "decoded",
                success: !1,
                iK: ss
              })
            }))
        }
      }
    }! function(ss) {
      ss[ss.ETC1S = 0] = "ETC1S", ss[ss.UASTC4x4 = 1] = "UASTC4x4", ss[ss.RGBA32 = 2] = "RGBA32"
    }(Ds || (Ds = {})),
    function(ss) {
      ss[ss.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ss[ss.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ss[ss.BC7_RGBA = 1] = "BC7_RGBA", ss[ss.BC3_RGBA = 2] = "BC3_RGBA", ss[ss.BC1_RGB = 3] = "BC1_RGB", ss[ss.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ss[ss.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ss[ss.ETC2_RGBA = 6] = "ETC2_RGBA", ss[ss.ETC1_RGB = 7] = "ETC1_RGB", ss[ss.RGBA32 = 8] = "RGBA32", ss[ss.R8 = 9] = "R8", ss[ss.RG8 = 10] = "RG8"
    }(Ks || (Ks = {})),
    function(ss) {
      ss[ss.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ss[ss.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ss[ss.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ss[ss.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ss[ss.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ss[ss.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ss[ss.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ss[ss.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ss[ss.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ss[ss.RGBA8Format = 32856] = "RGBA8Format", ss[ss.R8Format = 33321] = "R8Format", ss[ss.RG8Format = 33323] = "RG8Format"
    }(ls || (ls = {}));
    class as {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ss) {
        if (as._WorkerPoolPromise || as._DecoderModulePromise) return;
        const Qs = {
          wasmBaseUrl: vs.k.ScriptBaseUrl,
          jsDecoderModule: vs.k.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: vs.k.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: vs.k.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: vs.k.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: vs.k.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: vs.k.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: vs.k.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: vs.k.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: vs.k.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: vs.k.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ss && "function" === typeof Worker && "undefined" !== typeof URL ? as._WorkerPoolPromise = new Promise((fs => {
          const Ts = `${Us}(${Hs})()`,
            ws = URL.createObjectURL(new Blob([Ts], {
              type: "application/javascript"
            }));
          fs(new Fs.b(ss, (async () => await async function(ss, Qs, fs) {
            return await new Promise(((Ts, ws) => {
              const Ds = Qs => {
                  ss.removeEventListener("error", Ds), ss.removeEventListener("message", Ks), ws(Qs)
                },
                Ks = Qs => {
                  "init" === Qs.data.action && (ss.removeEventListener("error", Ds), ss.removeEventListener("message", Ks), Ts(ss))
                };
              ss.addEventListener("error", Ds), ss.addEventListener("message", Ks), ss.postMessage({
                action: "init",
                urls: fs,
                wasmBinaries: Qs
              })
            }))
          }(new Worker(ws), void 0, Qs))))
        })) : "undefined" === typeof as._KTX2DecoderModule ? as._DecoderModulePromise = vs.k.LoadBabylonScriptAsync(Qs.jsDecoderModule).then((() => (as._KTX2DecoderModule = KTX2DECODER, as._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, as._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Us(Qs, as._KTX2DecoderModule), new as._KTX2DecoderModule.KTX2Decoder))) : (as._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, as._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, as._DecoderModulePromise = Promise.resolve(new as._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as.DefaultNumWorkers;
        this._engine = ss;
        const fs = "object" === typeof Qs && Qs.workerPool || as.WorkerPool;
        if (fs) as._WorkerPoolPromise = Promise.resolve(fs);
        else {
          "object" === typeof Qs ? as._KTX2DecoderModule = Qs?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (as._KTX2DecoderModule = KTX2DECODER);
          const ss = "number" === typeof Qs ? Qs : Qs.numWorkers ?? as.DefaultNumWorkers;
          as._Initialize(ss)
        }
      }
      async _uploadAsync(ss, Qs, fs) {
        const Ts = await this._decodeAsync(ss, fs);
        this._createTexture(Ts, Qs, fs)
      }
      async _decodeAsync(ss, Qs) {
        const fs = this._engine.getCaps(),
          Ts = {
            astc: !!fs.astc,
            bptc: !!fs.bptc,
            s3tc: !!fs.s3tc,
            pvrtc: !!fs.pvrtc,
            etc2: !!fs.etc2,
            etc1: !!fs.etc1
          };
        if (as._WorkerPoolPromise) {
          const fs = await as._WorkerPoolPromise;
          return await new Promise(((ws, Ds) => {
            fs.push(((fs, Ks) => {
              const ls = ss => {
                  fs.removeEventListener("error", ls), fs.removeEventListener("message", Fs), Ds(ss), Ks()
                },
                Fs = ss => {
                  "decoded" === ss.data.action && (fs.removeEventListener("error", ls), fs.removeEventListener("message", Fs), ss.data.success ? ws(ss.data.decodedData) : Ds({
                    message: ss.data.iK
                  }), Ks())
                };
              fs.addEventListener("error", ls), fs.addEventListener("message", Fs), fs.postMessage({
                action: "setDefaultDecoderOptions",
                options: as.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const vs = new Uint8Array(ss.byteLength);
              vs.set(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength)), fs.postMessage({
                action: "decode",
                data: vs,
                caps: Ts,
                options: Qs
              }, [vs.buffer])
            }))
          }))
        }
        if (as._DecoderModulePromise) {
          const Ts = await as._DecoderModulePromise;
          return as.DefaultDecoderOptions.isDirty && (as._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = as.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((ws, Ds) => {
            Ts.decode(ss, fs, Qs).then((ss => {
              ws(ss)
            })).catch((ss => {
              Ds({
                message: ss
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ss, Qs, fs) {
        if ((ss.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Qs), fs && (fs.transcodedFormat = ss.transcodedFormat, fs.isInGammaSpace = ss.isInGammaSpace, fs.hasAlpha = ss.hasAlpha, fs.transcoderName = ss.transcoderName);
        let Ts = !0;
        switch (ss.transcodedFormat) {
          case 32856:
            Qs.type = 0, Qs.format = 5;
            break;
          case 33321:
            Qs.type = 0, Qs.format = 6;
            break;
          case 33323:
            Qs.type = 0, Qs.format = 7;
            break;
          default:
            Qs.format = ss.transcodedFormat, Ts = !1
        }
        if (Qs._gammaSpace = ss.isInGammaSpace, Qs.generateMipMaps = ss.mipmaps.length > 1, Qs.width = ss.mipmaps[0].width, Qs.height = ss.mipmaps[0].height, ss.errors) throw new Error("KTX2 container - could not transcode the data. " + ss.errors);
        for (let ws = 0; ws < ss.mipmaps.length; ++ws) {
          const fs = ss.mipmaps[ws];
          if (!fs || !fs.data) throw new Error("KTX2 container - could not transcode one of the image");
          Ts ? (Qs.width = fs.width, Qs.height = fs.height, this._engine._uploadDataToTextureDirectly(Qs, fs.data, 0, ws, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Qs, ss.transcodedFormat, fs.width, fs.height, fs.data, 0, ws)
        }
        Qs._extension = ".ktx2", Qs.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ss) {
        if (ss.byteLength >= 12) {
          const Qs = new Uint8Array(ss.buffer, ss.byteOffset, 12);
          if (171 === Qs[0] && 75 === Qs[1] && 84 === Qs[2] && 88 === Qs[3] && 32 === Qs[4] && 50 === Qs[5] && 48 === Qs[6] && 187 === Qs[7] && 13 === Qs[8] && 10 === Qs[9] && 26 === Qs[10] && 10 === Qs[11]) return !0
        }
        return !1
      }
    }

    function Bs(ss) {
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
    as.URLConfig = {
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
    }, as.DefaultNumWorkers = as.GetDefaultNumWorkers(), as.DefaultDecoderOptions = new class {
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
            transcodeFormat: [Ks.BC1_RGB, Ks.BC3_RGBA],
            yes: {
              transcodeFormat: Ks.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ss, ss
      }
    };
    class Os {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Qs, fs, Ts) {
        if (Array.isArray(ss)) return;
        Qs._invertVScale = !Qs.invertY;
        const Ds = Qs.tO(),
          Ks = new ws(ss, 6),
          ls = Bs(Ks.glInternalFormat);
        null !== ls ? (Qs.format = ls, Qs._useSRGBBuffer = Ds._getUseSRGBBuffer(!0, !Qs.generateMipMaps), Qs._gammaSpace = !0) : Qs.format = Ks.glInternalFormat;
        const Fs = Ks.numberOfMipmapLevels > 1 && Qs.generateMipMaps;
        Ds._unpackFlipY(!0), Ks.uploadLevels(Qs, Qs.generateMipMaps), Qs.width = Ks.pixelWidth, Qs.height = Ks.pixelHeight, Ds._setCubeMapTextureParams(Qs, Fs, Ks.numberOfMipmapLevels - 1), Qs.isReady = !0, Qs.onLoadedObservable.notifyObservers(Qs), Qs.onLoadedObservable.clear(), Ts && Ts()
      }
      loadData(ss, Qs, fs, Ds) {
        if (ws.IsValid(ss)) {
          Qs._invertVScale = !Qs.invertY;
          const Ts = new ws(ss, 1),
            Ds = Bs(Ts.glInternalFormat);
          null !== Ds ? (Qs.format = Ds, Qs._useSRGBBuffer = Qs.tO()._getUseSRGBBuffer(!0, !Qs.generateMipMaps), Qs._gammaSpace = !0) : Qs.format = Ts.glInternalFormat, fs(Ts.pixelWidth, Ts.pixelHeight, Qs.generateMipMaps, !0, (() => {
            Ts.uploadLevels(Qs, Qs.generateMipMaps)
          }), Ts.isInvalid)
        } else if (as.IsValid(ss)) {
          new as(Qs.tO())._uploadAsync(ss, Qs, Ds).then((() => {
            fs(Qs.width, Qs.height, Qs.generateMipMaps, !0, (() => {}), !1)
          }), (ss => {
            Ts.e.Warn(`Failed to load KTX2 texture data: ${ss.message}`), fs(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Ts.e.Error("texture missing KTX identifier"), fs(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  54716: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    class Ts {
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
        for (const Qs of this._workerInfos)
          if (Qs.idle) return this._execute(Qs, ss), !0;
        return !1
      }
      _execute(ss, Qs) {
        ss.idle = !1, ss.workerPromise.then((fs => {
          Qs(fs, (() => {
            const Qs = this._pendingActions.shift();
            Qs ? this._execute(ss, Qs) : ss.idle = !0
          }))
        }))
      }
    }
    class ws extends Ts {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws.DefaultOptions;
        super([]), this._maxWorkers = ss, this._createWorkerAsync = Qs, this._options = fs
      }
      push(ss) {
        if (!this._executeOnIdleWorker(ss))
          if (this._workerInfos.length < this._maxWorkers) {
            const Qs = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Qs), this._execute(Qs, ss)
          } else this._pendingActions.push(ss)
      }
      _execute(ss, Qs) {
        ss.timeoutId && (clearTimeout(ss.timeoutId), delete ss.timeoutId), super._execute(ss, ((fs, Ts) => {
          Qs(fs, (() => {
            Ts(), ss.idle && (ss.timeoutId = setTimeout((() => {
              ss.workerPromise.then((ss => {
                ss.terminate()
              }));
              const Qs = this._workerInfos.indexOf(ss); - 1 !== Qs && this._workerInfos.splice(Qs, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    ws.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);