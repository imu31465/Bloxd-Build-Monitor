export const id = 665;
export const ids = [665];
export const modules = {
  56732: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      _KTXTextureLoader: () => fs
    });
    var ks = ts(41872);
    class os {
      constructor(ss, Cs) {
        if (this.data = ss, this.isInvalid = !1, !os.IsValid(ss)) return this.isInvalid = !0, void ks.e.Error("texture missing KTX identifier");
        const ts = Uint32Array.BYTES_PER_ELEMENT,
          Es = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * ts),
          Ps = 67305985 === Es.getUint32(0, !0);
        return this.glType = Es.getUint32(1 * ts, Ps), this.glTypeSize = Es.getUint32(2 * ts, Ps), this.glFormat = Es.getUint32(3 * ts, Ps), this.glInternalFormat = Es.getUint32(4 * ts, Ps), this.glBaseInternalFormat = Es.getUint32(5 * ts, Ps), this.pixelWidth = Es.getUint32(6 * ts, Ps), this.pixelHeight = Es.getUint32(7 * ts, Ps), this.pixelDepth = Es.getUint32(8 * ts, Ps), this.numberOfArrayElements = Es.getUint32(9 * ts, Ps), this.numberOfFaces = Es.getUint32(10 * ts, Ps), this.numberOfMipmapLevels = Es.getUint32(11 * ts, Ps), this.bytesOfKeyValueData = Es.getUint32(12 * ts, Ps), 0 !== this.glType ? (ks.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (ks.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (ks.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Cs ? (ks.e.Error("number of faces expected" + Cs + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = os.COMPRESSED_2D))
      }
      uploadLevels(ss, Cs) {
        switch (this.loadType) {
          case os.COMPRESSED_2D:
            this._upload2DCompressedLevels(ss, Cs);
          case os.TEX_2D:
          case os.COMPRESSED_3D:
          case os.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ss, Cs) {
        let ts = os.HEADER_LEN + this.bytesOfKeyValueData,
          ks = this.pixelWidth,
          Es = this.pixelHeight;
        const Ps = Cs ? this.numberOfMipmapLevels : 1;
        for (let os = 0; os < Ps; os++) {
          const Cs = new Int32Array(this.data.buffer, this.data.byteOffset + ts, 1)[0];
          ts += 4;
          for (let Ps = 0; Ps < this.numberOfFaces; Ps++) {
            const Os = new Uint8Array(this.data.buffer, this.data.byteOffset + ts, Cs);
            ss.zH()._uploadCompressedDataToTextureDirectly(ss, ss.format, ks, Es, Os, Ps, os), ts += Cs, ts += 3 - (Cs + 3) % 4
          }
          ks = Math.max(1, .5 * ks), Es = Math.max(1, .5 * Es)
        }
      }
      static IsValid(ss) {
        if (ss.byteLength >= 12) {
          const Cs = new Uint8Array(ss.buffer, ss.byteOffset, 12);
          if (171 === Cs[0] && 75 === Cs[1] && 84 === Cs[2] && 88 === Cs[3] && 32 === Cs[4] && 49 === Cs[5] && 49 === Cs[6] && 187 === Cs[7] && 13 === Cs[8] && 10 === Cs[9] && 26 === Cs[10] && 10 === Cs[11]) return !0
        }
        return !1
      }
    }
    os.HEADER_LEN = 64, os.COMPRESSED_2D = 0, os.COMPRESSED_3D = 1, os.TEX_2D = 2, os.TEX_3D = 3;
    var Es, Ps, Os, zs = ts(56737),
      hs = ts(43686);

    function ps(ss, Cs) {
      const ts = Cs?.jsDecoderModule || KTX2DECODER;
      ss && (ss.wasmBaseUrl && (ts.Transcoder.WasmBaseUrl = ss.wasmBaseUrl), ss.wasmUASTCToASTC && (ts.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ss.wasmUASTCToASTC), ss.wasmUASTCToBC7 && (ts.LiteTranscoder_UASTC_BC7.WasmModuleURL = ss.wasmUASTCToBC7), ss.wasmUASTCToRGBA_UNORM && (ts.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ss.wasmUASTCToRGBA_UNORM), ss.wasmUASTCToRGBA_SRGB && (ts.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ss.wasmUASTCToRGBA_SRGB), ss.wasmUASTCToR8_UNORM && (ts.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ss.wasmUASTCToR8_UNORM), ss.wasmUASTCToRG8_UNORM && (ts.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ss.wasmUASTCToRG8_UNORM), ss.jsMSCTranscoder && (ts.MSCTranscoder.JSModuleURL = ss.jsMSCTranscoder), ss.wasmMSCTranscoder && (ts.MSCTranscoder.WasmModuleURL = ss.wasmMSCTranscoder), ss.wasmZSTDDecoder && (ts.ZSTDDecoder.WasmModuleURL = ss.wasmZSTDDecoder)), Cs && (Cs.wasmUASTCToASTC && (ts.LiteTranscoder_UASTC_ASTC.WasmBinary = Cs.wasmUASTCToASTC), Cs.wasmUASTCToBC7 && (ts.LiteTranscoder_UASTC_BC7.WasmBinary = Cs.wasmUASTCToBC7), Cs.wasmUASTCToRGBA_UNORM && (ts.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Cs.wasmUASTCToRGBA_UNORM), Cs.wasmUASTCToRGBA_SRGB && (ts.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Cs.wasmUASTCToRGBA_SRGB), Cs.wasmUASTCToR8_UNORM && (ts.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Cs.wasmUASTCToR8_UNORM), Cs.wasmUASTCToRG8_UNORM && (ts.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Cs.wasmUASTCToRG8_UNORM), Cs.jsMSCTranscoder && (ts.MSCTranscoder.JSModule = Cs.jsMSCTranscoder), Cs.wasmMSCTranscoder && (ts.MSCTranscoder.WasmBinary = Cs.wasmMSCTranscoder), Cs.wasmZSTDDecoder && (ts.ZSTDDecoder.WasmBinary = Cs.wasmZSTDDecoder))
    }

    function xs(ss) {
      let Cs;
      "undefined" === typeof ss && "undefined" !== typeof KTX2DECODER && (ss = KTX2DECODER), onmessage = ts => {
        if (ts.data) switch (ts.data.action) {
          case "init": {
            const ks = ts.data.urls;
            ks && (ks.jsDecoderModule && "undefined" === typeof ss && (importScripts(ks.jsDecoderModule), ss = KTX2DECODER), ps(ks)), ts.data.wasmBinaries && ps(void 0, {
              ...ts.data.wasmBinaries,
              jsDecoderModule: ss
            }), Cs = new ss.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ss.KTX2Decoder.DefaultDecoderOptions = ts.data.options;
            break;
          case "decode":
            Cs.decode(ts.data.data, ts.data.caps, ts.data.options).then((ss => {
              const Cs = [];
              for (let ts = 0; ts < ss.mipmaps.length; ++ts) {
                const ks = ss.mipmaps[ts];
                ks && ks.data && Cs.push(ks.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ss
              }, Cs)
            })).catch((ss => {
              postMessage({
                action: "decoded",
                success: !1,
                zx: ss
              })
            }))
        }
      }
    }! function(ss) {
      ss[ss.ETC1S = 0] = "ETC1S", ss[ss.UASTC4x4 = 1] = "UASTC4x4", ss[ss.RGBA32 = 2] = "RGBA32"
    }(Es || (Es = {})),
    function(ss) {
      ss[ss.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ss[ss.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ss[ss.BC7_RGBA = 1] = "BC7_RGBA", ss[ss.BC3_RGBA = 2] = "BC3_RGBA", ss[ss.BC1_RGB = 3] = "BC1_RGB", ss[ss.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ss[ss.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ss[ss.ETC2_RGBA = 6] = "ETC2_RGBA", ss[ss.ETC1_RGB = 7] = "ETC1_RGB", ss[ss.RGBA32 = 8] = "RGBA32", ss[ss.R8 = 9] = "R8", ss[ss.RG8 = 10] = "RG8"
    }(Ps || (Ps = {})),
    function(ss) {
      ss[ss.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ss[ss.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ss[ss.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ss[ss.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ss[ss.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ss[ss.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ss[ss.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ss[ss.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ss[ss.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ss[ss.RGBA8Format = 32856] = "RGBA8Format", ss[ss.R8Format = 33321] = "R8Format", ss[ss.RG8Format = 33323] = "RG8Format"
    }(Os || (Os = {}));
    class Ds {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ss) {
        if (Ds._WorkerPoolPromise || Ds._DecoderModulePromise) return;
        const Cs = {
          wasmBaseUrl: hs.h.ScriptBaseUrl,
          jsDecoderModule: hs.h.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: hs.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: hs.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: hs.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: hs.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: hs.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: hs.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: hs.h.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: hs.h.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: hs.h.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ss && "function" === typeof Worker && "undefined" !== typeof URL ? Ds._WorkerPoolPromise = new Promise((ts => {
          const ks = `${ps}(${xs})()`,
            os = URL.createObjectURL(new Blob([ks], {
              type: "application/javascript"
            }));
          ts(new zs.b(ss, (async () => await async function(ss, Cs, ts) {
            return await new Promise(((ks, os) => {
              const Es = Cs => {
                  ss.removeEventListener("error", Es), ss.removeEventListener("message", Ps), os(Cs)
                },
                Ps = Cs => {
                  "init" === Cs.data.action && (ss.removeEventListener("error", Es), ss.removeEventListener("message", Ps), ks(ss))
                };
              ss.addEventListener("error", Es), ss.addEventListener("message", Ps), ss.postMessage({
                action: "init",
                urls: ts,
                wasmBinaries: Cs
              })
            }))
          }(new Worker(os), void 0, Cs))))
        })) : "undefined" === typeof Ds._KTX2DecoderModule ? Ds._DecoderModulePromise = hs.h.LoadBabylonScriptAsync(Cs.jsDecoderModule).then((() => (Ds._KTX2DecoderModule = KTX2DECODER, Ds._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Ds._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, ps(Cs, Ds._KTX2DecoderModule), new Ds._KTX2DecoderModule.KTX2Decoder))) : (Ds._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Ds._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Ds._DecoderModulePromise = Promise.resolve(new Ds._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ds.DefaultNumWorkers;
        this._engine = ss;
        const ts = "object" === typeof Cs && Cs.workerPool || Ds.WorkerPool;
        if (ts) Ds._WorkerPoolPromise = Promise.resolve(ts);
        else {
          "object" === typeof Cs ? Ds._KTX2DecoderModule = Cs?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Ds._KTX2DecoderModule = KTX2DECODER);
          const ss = "number" === typeof Cs ? Cs : Cs.numWorkers ?? Ds.DefaultNumWorkers;
          Ds._Initialize(ss)
        }
      }
      async _uploadAsync(ss, Cs, ts) {
        const ks = await this._decodeAsync(ss, ts);
        this._createTexture(ks, Cs, ts)
      }
      async _decodeAsync(ss, Cs) {
        const ts = this._engine.getCaps(),
          ks = {
            astc: !!ts.astc,
            bptc: !!ts.bptc,
            s3tc: !!ts.s3tc,
            pvrtc: !!ts.pvrtc,
            etc2: !!ts.etc2,
            etc1: !!ts.etc1
          };
        if (Ds._WorkerPoolPromise) {
          const ts = await Ds._WorkerPoolPromise;
          return await new Promise(((os, Es) => {
            ts.push(((ts, Ps) => {
              const Os = ss => {
                  ts.removeEventListener("error", Os), ts.removeEventListener("message", zs), Es(ss), Ps()
                },
                zs = ss => {
                  "decoded" === ss.data.action && (ts.removeEventListener("error", Os), ts.removeEventListener("message", zs), ss.data.success ? os(ss.data.decodedData) : Es({
                    message: ss.data.zx
                  }), Ps())
                };
              ts.addEventListener("error", Os), ts.addEventListener("message", zs), ts.postMessage({
                action: "setDefaultDecoderOptions",
                options: Ds.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const hs = new Uint8Array(ss.byteLength);
              hs.set(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength)), ts.postMessage({
                action: "decode",
                data: hs,
                caps: ks,
                options: Cs
              }, [hs.buffer])
            }))
          }))
        }
        if (Ds._DecoderModulePromise) {
          const ks = await Ds._DecoderModulePromise;
          return Ds.DefaultDecoderOptions.isDirty && (Ds._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Ds.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((os, Es) => {
            ks.decode(ss, ts, Cs).then((ss => {
              os(ss)
            })).catch((ss => {
              Es({
                message: ss
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ss, Cs, ts) {
        if ((ss.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Cs), ts && (ts.transcodedFormat = ss.transcodedFormat, ts.isInGammaSpace = ss.isInGammaSpace, ts.hasAlpha = ss.hasAlpha, ts.transcoderName = ss.transcoderName);
        let ks = !0;
        switch (ss.transcodedFormat) {
          case 32856:
            Cs.type = 0, Cs.format = 5;
            break;
          case 33321:
            Cs.type = 0, Cs.format = 6;
            break;
          case 33323:
            Cs.type = 0, Cs.format = 7;
            break;
          default:
            Cs.format = ss.transcodedFormat, ks = !1
        }
        if (Cs._gammaSpace = ss.isInGammaSpace, Cs.generateMipMaps = ss.mipmaps.length > 1, Cs.width = ss.mipmaps[0].width, Cs.height = ss.mipmaps[0].height, ss.errors) throw new Error("KTX2 container - could not transcode the data. " + ss.errors);
        for (let os = 0; os < ss.mipmaps.length; ++os) {
          const ts = ss.mipmaps[os];
          if (!ts || !ts.data) throw new Error("KTX2 container - could not transcode one of the image");
          ks ? (Cs.width = ts.width, Cs.height = ts.height, this._engine._uploadDataToTextureDirectly(Cs, ts.data, 0, os, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Cs, ss.transcodedFormat, ts.width, ts.height, ts.data, 0, os)
        }
        Cs._extension = ".ktx2", Cs.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ss) {
        if (ss.byteLength >= 12) {
          const Cs = new Uint8Array(ss.buffer, ss.byteOffset, 12);
          if (171 === Cs[0] && 75 === Cs[1] && 84 === Cs[2] && 88 === Cs[3] && 32 === Cs[4] && 50 === Cs[5] && 48 === Cs[6] && 187 === Cs[7] && 13 === Cs[8] && 10 === Cs[9] && 26 === Cs[10] && 10 === Cs[11]) return !0
        }
        return !1
      }
    }

    function qs(ss) {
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
    Ds.URLConfig = {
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
    }, Ds.DefaultNumWorkers = Ds.GetDefaultNumWorkers(), Ds.DefaultDecoderOptions = new class {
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
            transcodeFormat: [Ps.BC1_RGB, Ps.BC3_RGBA],
            yes: {
              transcodeFormat: Ps.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ss, ss
      }
    };
    class fs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Cs, ts, ks) {
        if (Array.isArray(ss)) return;
        Cs._invertVScale = !Cs.invertY;
        const Es = Cs.zH(),
          Ps = new os(ss, 6),
          Os = qs(Ps.glInternalFormat);
        null !== Os ? (Cs.format = Os, Cs._useSRGBBuffer = Es._getUseSRGBBuffer(!0, !Cs.generateMipMaps), Cs._gammaSpace = !0) : Cs.format = Ps.glInternalFormat;
        const zs = Ps.numberOfMipmapLevels > 1 && Cs.generateMipMaps;
        Es._unpackFlipY(!0), Ps.uploadLevels(Cs, Cs.generateMipMaps), Cs.width = Ps.pixelWidth, Cs.height = Ps.pixelHeight, Es._setCubeMapTextureParams(Cs, zs, Ps.numberOfMipmapLevels - 1), Cs.isReady = !0, Cs.onLoadedObservable.notifyObservers(Cs), Cs.onLoadedObservable.clear(), ks && ks()
      }
      loadData(ss, Cs, ts, Es) {
        if (os.IsValid(ss)) {
          Cs._invertVScale = !Cs.invertY;
          const ks = new os(ss, 1),
            Es = qs(ks.glInternalFormat);
          null !== Es ? (Cs.format = Es, Cs._useSRGBBuffer = Cs.zH()._getUseSRGBBuffer(!0, !Cs.generateMipMaps), Cs._gammaSpace = !0) : Cs.format = ks.glInternalFormat, ts(ks.pixelWidth, ks.pixelHeight, Cs.generateMipMaps, !0, (() => {
            ks.uploadLevels(Cs, Cs.generateMipMaps)
          }), ks.isInvalid)
        } else if (Ds.IsValid(ss)) {
          new Ds(Cs.zH())._uploadAsync(ss, Cs, Es).then((() => {
            ts(Cs.width, Cs.height, Cs.generateMipMaps, !0, (() => {}), !1)
          }), (ss => {
            ks.e.Warn(`Failed to load KTX2 texture data: ${ss.message}`), ts(0, 0, !1, !1, (() => {}), !0)
          }))
        } else ks.e.Error("texture missing KTX identifier"), ts(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  56737: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    class ks {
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
        for (const Cs of this._workerInfos)
          if (Cs.idle) return this._execute(Cs, ss), !0;
        return !1
      }
      _execute(ss, Cs) {
        ss.idle = !1, ss.workerPromise.then((ts => {
          Cs(ts, (() => {
            const Cs = this._pendingActions.shift();
            Cs ? this._execute(ss, Cs) : ss.idle = !0
          }))
        }))
      }
    }
    class os extends ks {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : os.DefaultOptions;
        super([]), this._maxWorkers = ss, this._createWorkerAsync = Cs, this._options = ts
      }
      push(ss) {
        if (!this._executeOnIdleWorker(ss))
          if (this._workerInfos.length < this._maxWorkers) {
            const Cs = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Cs), this._execute(Cs, ss)
          } else this._pendingActions.push(ss)
      }
      _execute(ss, Cs) {
        ss.timeoutId && (clearTimeout(ss.timeoutId), delete ss.timeoutId), super._execute(ss, ((ts, ks) => {
          Cs(ts, (() => {
            ks(), ss.idle && (ss.timeoutId = setTimeout((() => {
              ss.workerPromise.then((ss => {
                ss.terminate()
              }));
              const Cs = this._workerInfos.indexOf(ss); - 1 !== Cs && this._workerInfos.splice(Cs, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    os.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);