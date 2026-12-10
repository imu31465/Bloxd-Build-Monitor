export const id = 679;
export const ids = [679];
export const modules = {
  57736: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      _KTXTextureLoader: () => qs
    });
    var us = Gs(42727);
    class ns {
      constructor(ss, ws) {
        if (this.data = ss, this.isInvalid = !1, !ns.IsValid(ss)) return this.isInvalid = !0, void us.c.Error("texture missing KTX identifier");
        const Gs = Uint32Array.BYTES_PER_ELEMENT,
          cs = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Gs),
          Es = 67305985 === cs.getUint32(0, !0);
        return this.glType = cs.getUint32(1 * Gs, Es), this.glTypeSize = cs.getUint32(2 * Gs, Es), this.glFormat = cs.getUint32(3 * Gs, Es), this.glInternalFormat = cs.getUint32(4 * Gs, Es), this.glBaseInternalFormat = cs.getUint32(5 * Gs, Es), this.pixelWidth = cs.getUint32(6 * Gs, Es), this.pixelHeight = cs.getUint32(7 * Gs, Es), this.pixelDepth = cs.getUint32(8 * Gs, Es), this.numberOfArrayElements = cs.getUint32(9 * Gs, Es), this.numberOfFaces = cs.getUint32(10 * Gs, Es), this.numberOfMipmapLevels = cs.getUint32(11 * Gs, Es), this.bytesOfKeyValueData = cs.getUint32(12 * Gs, Es), 0 !== this.glType ? (us.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (us.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (us.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== ws ? (us.c.Error("number of faces expected" + ws + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = ns.COMPRESSED_2D))
      }
      uploadLevels(ss, ws) {
        switch (this.loadType) {
          case ns.COMPRESSED_2D:
            this._upload2DCompressedLevels(ss, ws);
          case ns.TEX_2D:
          case ns.COMPRESSED_3D:
          case ns.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ss, ws) {
        let Gs = ns.HEADER_LEN + this.bytesOfKeyValueData,
          us = this.pixelWidth,
          cs = this.pixelHeight;
        const Es = ws ? this.numberOfMipmapLevels : 1;
        for (let ns = 0; ns < Es; ns++) {
          const ws = new Int32Array(this.data.buffer, this.data.byteOffset + Gs, 1)[0];
          Gs += 4;
          for (let Es = 0; Es < this.numberOfFaces; Es++) {
            const Ks = new Uint8Array(this.data.buffer, this.data.byteOffset + Gs, ws);
            ss.NP()._uploadCompressedDataToTextureDirectly(ss, ss.format, us, cs, Ks, Es, ns), Gs += ws, Gs += 3 - (ws + 3) % 4
          }
          us = Math.max(1, .5 * us), cs = Math.max(1, .5 * cs)
        }
      }
      static IsValid(ss) {
        if (ss.byteLength >= 12) {
          const ws = new Uint8Array(ss.buffer, ss.byteOffset, 12);
          if (171 === ws[0] && 75 === ws[1] && 84 === ws[2] && 88 === ws[3] && 32 === ws[4] && 49 === ws[5] && 49 === ws[6] && 187 === ws[7] && 13 === ws[8] && 10 === ws[9] && 26 === ws[10] && 10 === ws[11]) return !0
        }
        return !1
      }
    }
    ns.HEADER_LEN = 64, ns.COMPRESSED_2D = 0, ns.COMPRESSED_3D = 1, ns.TEX_2D = 2, ns.TEX_3D = 3;
    var cs, Es, Ks, bs = Gs(57745),
      os = Gs(44603);

    function Zs(ss, ws) {
      const Gs = ws?.jsDecoderModule || KTX2DECODER;
      ss && (ss.wasmBaseUrl && (Gs.Transcoder.WasmBaseUrl = ss.wasmBaseUrl), ss.wasmUASTCToASTC && (Gs.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ss.wasmUASTCToASTC), ss.wasmUASTCToBC7 && (Gs.LiteTranscoder_UASTC_BC7.WasmModuleURL = ss.wasmUASTCToBC7), ss.wasmUASTCToRGBA_UNORM && (Gs.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ss.wasmUASTCToRGBA_UNORM), ss.wasmUASTCToRGBA_SRGB && (Gs.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ss.wasmUASTCToRGBA_SRGB), ss.wasmUASTCToR8_UNORM && (Gs.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ss.wasmUASTCToR8_UNORM), ss.wasmUASTCToRG8_UNORM && (Gs.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ss.wasmUASTCToRG8_UNORM), ss.jsMSCTranscoder && (Gs.MSCTranscoder.JSModuleURL = ss.jsMSCTranscoder), ss.wasmMSCTranscoder && (Gs.MSCTranscoder.WasmModuleURL = ss.wasmMSCTranscoder), ss.wasmZSTDDecoder && (Gs.ZSTDDecoder.WasmModuleURL = ss.wasmZSTDDecoder)), ws && (ws.wasmUASTCToASTC && (Gs.LiteTranscoder_UASTC_ASTC.WasmBinary = ws.wasmUASTCToASTC), ws.wasmUASTCToBC7 && (Gs.LiteTranscoder_UASTC_BC7.WasmBinary = ws.wasmUASTCToBC7), ws.wasmUASTCToRGBA_UNORM && (Gs.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = ws.wasmUASTCToRGBA_UNORM), ws.wasmUASTCToRGBA_SRGB && (Gs.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = ws.wasmUASTCToRGBA_SRGB), ws.wasmUASTCToR8_UNORM && (Gs.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = ws.wasmUASTCToR8_UNORM), ws.wasmUASTCToRG8_UNORM && (Gs.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = ws.wasmUASTCToRG8_UNORM), ws.jsMSCTranscoder && (Gs.MSCTranscoder.JSModule = ws.jsMSCTranscoder), ws.wasmMSCTranscoder && (Gs.MSCTranscoder.WasmBinary = ws.wasmMSCTranscoder), ws.wasmZSTDDecoder && (Gs.ZSTDDecoder.WasmBinary = ws.wasmZSTDDecoder))
    }

    function Us(ss) {
      let ws;
      "undefined" === typeof ss && "undefined" !== typeof KTX2DECODER && (ss = KTX2DECODER), onmessage = Gs => {
        if (Gs.data) switch (Gs.data.action) {
          case "init": {
            const us = Gs.data.urls;
            us && (us.jsDecoderModule && "undefined" === typeof ss && (importScripts(us.jsDecoderModule), ss = KTX2DECODER), Zs(us)), Gs.data.wasmBinaries && Zs(void 0, {
              ...Gs.data.wasmBinaries,
              jsDecoderModule: ss
            }), ws = new ss.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ss.KTX2Decoder.DefaultDecoderOptions = Gs.data.options;
            break;
          case "decode":
            ws.decode(Gs.data.data, Gs.data.caps, Gs.data.options).then((ss => {
              const ws = [];
              for (let Gs = 0; Gs < ss.mipmaps.length; ++Gs) {
                const us = ss.mipmaps[Gs];
                us && us.data && ws.push(us.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ss
              }, ws)
            })).catch((ss => {
              postMessage({
                action: "decoded",
                success: !1,
                Go: ss
              })
            }))
        }
      }
    }! function(ss) {
      ss[ss.ETC1S = 0] = "ETC1S", ss[ss.UASTC4x4 = 1] = "UASTC4x4", ss[ss.RGBA32 = 2] = "RGBA32"
    }(cs || (cs = {})),
    function(ss) {
      ss[ss.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ss[ss.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ss[ss.BC7_RGBA = 1] = "BC7_RGBA", ss[ss.BC3_RGBA = 2] = "BC3_RGBA", ss[ss.BC1_RGB = 3] = "BC1_RGB", ss[ss.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ss[ss.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ss[ss.ETC2_RGBA = 6] = "ETC2_RGBA", ss[ss.ETC1_RGB = 7] = "ETC1_RGB", ss[ss.RGBA32 = 8] = "RGBA32", ss[ss.R8 = 9] = "R8", ss[ss.RG8 = 10] = "RG8"
    }(Es || (Es = {})),
    function(ss) {
      ss[ss.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ss[ss.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ss[ss.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ss[ss.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ss[ss.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ss[ss.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ss[ss.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ss[ss.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ss[ss.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ss[ss.RGBA8Format = 32856] = "RGBA8Format", ss[ss.R8Format = 33321] = "R8Format", ss[ss.RG8Format = 33323] = "RG8Format"
    }(Ks || (Ks = {}));
    class Ps {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ss) {
        if (Ps._WorkerPoolPromise || Ps._DecoderModulePromise) return;
        const ws = {
          wasmBaseUrl: os.h.ScriptBaseUrl,
          jsDecoderModule: os.h.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: os.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: os.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: os.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: os.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: os.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: os.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: os.h.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: os.h.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: os.h.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ss && "function" === typeof Worker && "undefined" !== typeof URL ? Ps._WorkerPoolPromise = new Promise((Gs => {
          const us = `${Zs}(${Us})()`,
            ns = URL.createObjectURL(new Blob([us], {
              type: "application/javascript"
            }));
          Gs(new bs.c(ss, (async () => await async function(ss, ws, Gs) {
            return await new Promise(((us, ns) => {
              const cs = ws => {
                  ss.removeEventListener("error", cs), ss.removeEventListener("message", Es), ns(ws)
                },
                Es = ws => {
                  "init" === ws.data.action && (ss.removeEventListener("error", cs), ss.removeEventListener("message", Es), us(ss))
                };
              ss.addEventListener("error", cs), ss.addEventListener("message", Es), ss.postMessage({
                action: "init",
                urls: Gs,
                wasmBinaries: ws
              })
            }))
          }(new Worker(ns), void 0, ws))))
        })) : "undefined" === typeof Ps._KTX2DecoderModule ? Ps._DecoderModulePromise = os.h.LoadBabylonScriptAsync(ws.jsDecoderModule).then((() => (Ps._KTX2DecoderModule = KTX2DECODER, Ps._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Ps._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Zs(ws, Ps._KTX2DecoderModule), new Ps._KTX2DecoderModule.KTX2Decoder))) : (Ps._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Ps._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Ps._DecoderModulePromise = Promise.resolve(new Ps._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.DefaultNumWorkers;
        this._engine = ss;
        const Gs = "object" === typeof ws && ws.workerPool || Ps.WorkerPool;
        if (Gs) Ps._WorkerPoolPromise = Promise.resolve(Gs);
        else {
          "object" === typeof ws ? Ps._KTX2DecoderModule = ws?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Ps._KTX2DecoderModule = KTX2DECODER);
          const ss = "number" === typeof ws ? ws : ws.numWorkers ?? Ps.DefaultNumWorkers;
          Ps._Initialize(ss)
        }
      }
      async _uploadAsync(ss, ws, Gs) {
        const us = await this._decodeAsync(ss, Gs);
        this._createTexture(us, ws, Gs)
      }
      async _decodeAsync(ss, ws) {
        const Gs = this._engine.getCaps(),
          us = {
            astc: !!Gs.astc,
            bptc: !!Gs.bptc,
            s3tc: !!Gs.s3tc,
            pvrtc: !!Gs.pvrtc,
            etc2: !!Gs.etc2,
            etc1: !!Gs.etc1
          };
        if (Ps._WorkerPoolPromise) {
          const Gs = await Ps._WorkerPoolPromise;
          return await new Promise(((ns, cs) => {
            Gs.push(((Gs, Es) => {
              const Ks = ss => {
                  Gs.removeEventListener("error", Ks), Gs.removeEventListener("message", bs), cs(ss), Es()
                },
                bs = ss => {
                  "decoded" === ss.data.action && (Gs.removeEventListener("error", Ks), Gs.removeEventListener("message", bs), ss.data.success ? ns(ss.data.decodedData) : cs({
                    message: ss.data.Go
                  }), Es())
                };
              Gs.addEventListener("error", Ks), Gs.addEventListener("message", bs), Gs.postMessage({
                action: "setDefaultDecoderOptions",
                options: Ps.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const os = new Uint8Array(ss.byteLength);
              os.set(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength)), Gs.postMessage({
                action: "decode",
                data: os,
                caps: us,
                options: ws
              }, [os.buffer])
            }))
          }))
        }
        if (Ps._DecoderModulePromise) {
          const us = await Ps._DecoderModulePromise;
          return Ps.DefaultDecoderOptions.isDirty && (Ps._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Ps.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((ns, cs) => {
            us.decode(ss, Gs, ws).then((ss => {
              ns(ss)
            })).catch((ss => {
              cs({
                message: ss
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ss, ws, Gs) {
        if ((ss.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, ws), Gs && (Gs.transcodedFormat = ss.transcodedFormat, Gs.isInGammaSpace = ss.isInGammaSpace, Gs.hasAlpha = ss.hasAlpha, Gs.transcoderName = ss.transcoderName);
        let us = !0;
        switch (ss.transcodedFormat) {
          case 32856:
            ws.type = 0, ws.format = 5;
            break;
          case 33321:
            ws.type = 0, ws.format = 6;
            break;
          case 33323:
            ws.type = 0, ws.format = 7;
            break;
          default:
            ws.format = ss.transcodedFormat, us = !1
        }
        if (ws._gammaSpace = ss.isInGammaSpace, ws.generateMipMaps = ss.mipmaps.length > 1, ws.width = ss.mipmaps[0].width, ws.height = ss.mipmaps[0].height, ss.errors) throw new Error("KTX2 container - could not transcode the data. " + ss.errors);
        for (let ns = 0; ns < ss.mipmaps.length; ++ns) {
          const Gs = ss.mipmaps[ns];
          if (!Gs || !Gs.data) throw new Error("KTX2 container - could not transcode one of the image");
          us ? (ws.width = Gs.width, ws.height = Gs.height, this._engine._uploadDataToTextureDirectly(ws, Gs.data, 0, ns, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(ws, ss.transcodedFormat, Gs.width, Gs.height, Gs.data, 0, ns)
        }
        ws._extension = ".ktx2", ws.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ss) {
        if (ss.byteLength >= 12) {
          const ws = new Uint8Array(ss.buffer, ss.byteOffset, 12);
          if (171 === ws[0] && 75 === ws[1] && 84 === ws[2] && 88 === ws[3] && 32 === ws[4] && 50 === ws[5] && 48 === ws[6] && 187 === ws[7] && 13 === ws[8] && 10 === ws[9] && 26 === ws[10] && 10 === ws[11]) return !0
        }
        return !1
      }
    }

    function xs(ss) {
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
    Ps.URLConfig = {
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
    }, Ps.DefaultNumWorkers = Ps.GetDefaultNumWorkers(), Ps.DefaultDecoderOptions = new class {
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
            transcodeFormat: [Es.BC1_RGB, Es.BC3_RGBA],
            yes: {
              transcodeFormat: Es.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ss, ss
      }
    };
    class qs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, ws, Gs, us) {
        if (Array.isArray(ss)) return;
        ws._invertVScale = !ws.invertY;
        const cs = ws.NP(),
          Es = new ns(ss, 6),
          Ks = xs(Es.glInternalFormat);
        null !== Ks ? (ws.format = Ks, ws._useSRGBBuffer = cs._getUseSRGBBuffer(!0, !ws.generateMipMaps), ws._gammaSpace = !0) : ws.format = Es.glInternalFormat;
        const bs = Es.numberOfMipmapLevels > 1 && ws.generateMipMaps;
        cs._unpackFlipY(!0), Es.uploadLevels(ws, ws.generateMipMaps), ws.width = Es.pixelWidth, ws.height = Es.pixelHeight, cs._setCubeMapTextureParams(ws, bs, Es.numberOfMipmapLevels - 1), ws.isReady = !0, ws.onLoadedObservable.notifyObservers(ws), ws.onLoadedObservable.clear(), us && us()
      }
      loadData(ss, ws, Gs, cs) {
        if (ns.IsValid(ss)) {
          ws._invertVScale = !ws.invertY;
          const us = new ns(ss, 1),
            cs = xs(us.glInternalFormat);
          null !== cs ? (ws.format = cs, ws._useSRGBBuffer = ws.NP()._getUseSRGBBuffer(!0, !ws.generateMipMaps), ws._gammaSpace = !0) : ws.format = us.glInternalFormat, Gs(us.pixelWidth, us.pixelHeight, ws.generateMipMaps, !0, (() => {
            us.uploadLevels(ws, ws.generateMipMaps)
          }), us.isInvalid)
        } else if (Ps.IsValid(ss)) {
          new Ps(ws.NP())._uploadAsync(ss, ws, cs).then((() => {
            Gs(ws.width, ws.height, ws.generateMipMaps, !0, (() => {}), !1)
          }), (ss => {
            us.c.Warn(`Failed to load KTX2 texture data: ${ss.message}`), Gs(0, 0, !1, !1, (() => {}), !0)
          }))
        } else us.c.Error("texture missing KTX identifier"), Gs(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  57745: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    class us {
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
        for (const ws of this._workerInfos)
          if (ws.idle) return this._execute(ws, ss), !0;
        return !1
      }
      _execute(ss, ws) {
        ss.idle = !1, ss.workerPromise.then((Gs => {
          ws(Gs, (() => {
            const ws = this._pendingActions.shift();
            ws ? this._execute(ss, ws) : ss.idle = !0
          }))
        }))
      }
    }
    class ns extends us {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ns.DefaultOptions;
        super([]), this._maxWorkers = ss, this._createWorkerAsync = ws, this._options = Gs
      }
      push(ss) {
        if (!this._executeOnIdleWorker(ss))
          if (this._workerInfos.length < this._maxWorkers) {
            const ws = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(ws), this._execute(ws, ss)
          } else this._pendingActions.push(ss)
      }
      _execute(ss, ws) {
        ss.timeoutId && (clearTimeout(ss.timeoutId), delete ss.timeoutId), super._execute(ss, ((Gs, us) => {
          ws(Gs, (() => {
            us(), ss.idle && (ss.timeoutId = setTimeout((() => {
              ss.workerPromise.then((ss => {
                ss.terminate()
              }));
              const ws = this._workerInfos.indexOf(ss); - 1 !== ws && this._workerInfos.splice(ws, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    ns.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);