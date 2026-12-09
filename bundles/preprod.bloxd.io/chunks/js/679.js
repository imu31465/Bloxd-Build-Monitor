export const id = 679;
export const ids = [679];
export const modules = {
  58009: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      _KTXTextureLoader: () => rt
    });
    var Lt = ht(42964);
    class Rt {
      constructor(tt, pt) {
        if (this.data = tt, this.isInvalid = !1, !Rt.IsValid(tt)) return this.isInvalid = !0, void Lt.c.Error("texture missing KTX identifier");
        const ht = Uint32Array.BYTES_PER_ELEMENT,
          At = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * ht),
          bt = 67305985 === At.getUint32(0, !0);
        return this.glType = At.getUint32(1 * ht, bt), this.glTypeSize = At.getUint32(2 * ht, bt), this.glFormat = At.getUint32(3 * ht, bt), this.glInternalFormat = At.getUint32(4 * ht, bt), this.glBaseInternalFormat = At.getUint32(5 * ht, bt), this.pixelWidth = At.getUint32(6 * ht, bt), this.pixelHeight = At.getUint32(7 * ht, bt), this.pixelDepth = At.getUint32(8 * ht, bt), this.numberOfArrayElements = At.getUint32(9 * ht, bt), this.numberOfFaces = At.getUint32(10 * ht, bt), this.numberOfMipmapLevels = At.getUint32(11 * ht, bt), this.bytesOfKeyValueData = At.getUint32(12 * ht, bt), 0 !== this.glType ? (Lt.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Lt.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Lt.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== pt ? (Lt.c.Error("number of faces expected" + pt + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Rt.COMPRESSED_2D))
      }
      uploadLevels(tt, pt) {
        switch (this.loadType) {
          case Rt.COMPRESSED_2D:
            this._upload2DCompressedLevels(tt, pt);
          case Rt.TEX_2D:
          case Rt.COMPRESSED_3D:
          case Rt.TEX_3D:
        }
      }
      _upload2DCompressedLevels(tt, pt) {
        let ht = Rt.HEADER_LEN + this.bytesOfKeyValueData,
          Lt = this.pixelWidth,
          At = this.pixelHeight;
        const bt = pt ? this.numberOfMipmapLevels : 1;
        for (let Rt = 0; Rt < bt; Rt++) {
          const pt = new Int32Array(this.data.buffer, this.data.byteOffset + ht, 1)[0];
          ht += 4;
          for (let bt = 0; bt < this.numberOfFaces; bt++) {
            const Ut = new Uint8Array(this.data.buffer, this.data.byteOffset + ht, pt);
            tt.Vr()._uploadCompressedDataToTextureDirectly(tt, tt.format, Lt, At, Ut, bt, Rt), ht += pt, ht += 3 - (pt + 3) % 4
          }
          Lt = Math.max(1, .5 * Lt), At = Math.max(1, .5 * At)
        }
      }
      static IsValid(tt) {
        if (tt.byteLength >= 12) {
          const pt = new Uint8Array(tt.buffer, tt.byteOffset, 12);
          if (171 === pt[0] && 75 === pt[1] && 84 === pt[2] && 88 === pt[3] && 32 === pt[4] && 49 === pt[5] && 49 === pt[6] && 187 === pt[7] && 13 === pt[8] && 10 === pt[9] && 26 === pt[10] && 10 === pt[11]) return !0
        }
        return !1
      }
    }
    Rt.HEADER_LEN = 64, Rt.COMPRESSED_2D = 0, Rt.COMPRESSED_3D = 1, Rt.TEX_2D = 2, Rt.TEX_3D = 3;
    var At, bt, Ut, Gt = ht(58018),
      et = ht(44928);

    function kt(tt, pt) {
      const ht = pt?.jsDecoderModule || KTX2DECODER;
      tt && (tt.wasmBaseUrl && (ht.Transcoder.WasmBaseUrl = tt.wasmBaseUrl), tt.wasmUASTCToASTC && (ht.LiteTranscoder_UASTC_ASTC.WasmModuleURL = tt.wasmUASTCToASTC), tt.wasmUASTCToBC7 && (ht.LiteTranscoder_UASTC_BC7.WasmModuleURL = tt.wasmUASTCToBC7), tt.wasmUASTCToRGBA_UNORM && (ht.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = tt.wasmUASTCToRGBA_UNORM), tt.wasmUASTCToRGBA_SRGB && (ht.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = tt.wasmUASTCToRGBA_SRGB), tt.wasmUASTCToR8_UNORM && (ht.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = tt.wasmUASTCToR8_UNORM), tt.wasmUASTCToRG8_UNORM && (ht.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = tt.wasmUASTCToRG8_UNORM), tt.jsMSCTranscoder && (ht.MSCTranscoder.JSModuleURL = tt.jsMSCTranscoder), tt.wasmMSCTranscoder && (ht.MSCTranscoder.WasmModuleURL = tt.wasmMSCTranscoder), tt.wasmZSTDDecoder && (ht.ZSTDDecoder.WasmModuleURL = tt.wasmZSTDDecoder)), pt && (pt.wasmUASTCToASTC && (ht.LiteTranscoder_UASTC_ASTC.WasmBinary = pt.wasmUASTCToASTC), pt.wasmUASTCToBC7 && (ht.LiteTranscoder_UASTC_BC7.WasmBinary = pt.wasmUASTCToBC7), pt.wasmUASTCToRGBA_UNORM && (ht.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = pt.wasmUASTCToRGBA_UNORM), pt.wasmUASTCToRGBA_SRGB && (ht.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = pt.wasmUASTCToRGBA_SRGB), pt.wasmUASTCToR8_UNORM && (ht.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = pt.wasmUASTCToR8_UNORM), pt.wasmUASTCToRG8_UNORM && (ht.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = pt.wasmUASTCToRG8_UNORM), pt.jsMSCTranscoder && (ht.MSCTranscoder.JSModule = pt.jsMSCTranscoder), pt.wasmMSCTranscoder && (ht.MSCTranscoder.WasmBinary = pt.wasmMSCTranscoder), pt.wasmZSTDDecoder && (ht.ZSTDDecoder.WasmBinary = pt.wasmZSTDDecoder))
    }

    function mt(tt) {
      let pt;
      "undefined" === typeof tt && "undefined" !== typeof KTX2DECODER && (tt = KTX2DECODER), onmessage = ht => {
        if (ht.data) switch (ht.data.action) {
          case "init": {
            const Lt = ht.data.urls;
            Lt && (Lt.jsDecoderModule && "undefined" === typeof tt && (importScripts(Lt.jsDecoderModule), tt = KTX2DECODER), kt(Lt)), ht.data.wasmBinaries && kt(void 0, {
              ...ht.data.wasmBinaries,
              jsDecoderModule: tt
            }), pt = new tt.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            tt.KTX2Decoder.DefaultDecoderOptions = ht.data.options;
            break;
          case "decode":
            pt.decode(ht.data.data, ht.data.caps, ht.data.options).then((tt => {
              const pt = [];
              for (let ht = 0; ht < tt.mipmaps.length; ++ht) {
                const Lt = tt.mipmaps[ht];
                Lt && Lt.data && pt.push(Lt.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: tt
              }, pt)
            })).catch((tt => {
              postMessage({
                action: "decoded",
                success: !1,
                Jk: tt
              })
            }))
        }
      }
    }! function(tt) {
      tt[tt.ETC1S = 0] = "ETC1S", tt[tt.UASTC4x4 = 1] = "UASTC4x4", tt[tt.RGBA32 = 2] = "RGBA32"
    }(At || (At = {})),
    function(tt) {
      tt[tt.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", tt[tt.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", tt[tt.BC7_RGBA = 1] = "BC7_RGBA", tt[tt.BC3_RGBA = 2] = "BC3_RGBA", tt[tt.BC1_RGB = 3] = "BC1_RGB", tt[tt.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", tt[tt.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", tt[tt.ETC2_RGBA = 6] = "ETC2_RGBA", tt[tt.ETC1_RGB = 7] = "ETC1_RGB", tt[tt.RGBA32 = 8] = "RGBA32", tt[tt.R8 = 9] = "R8", tt[tt.RG8 = 10] = "RG8"
    }(bt || (bt = {})),
    function(tt) {
      tt[tt.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", tt[tt.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", tt[tt.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", tt[tt.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", tt[tt.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", tt[tt.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", tt[tt.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", tt[tt.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", tt[tt.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", tt[tt.RGBA8Format = 32856] = "RGBA8Format", tt[tt.R8Format = 33321] = "R8Format", tt[tt.RG8Format = 33323] = "RG8Format"
    }(Ut || (Ut = {}));
    class Tt {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(tt) {
        if (Tt._WorkerPoolPromise || Tt._DecoderModulePromise) return;
        const pt = {
          wasmBaseUrl: et.j.ScriptBaseUrl,
          jsDecoderModule: et.j.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: et.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: et.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: et.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: et.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: et.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: et.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: et.j.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: et.j.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: et.j.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        tt && "function" === typeof Worker && "undefined" !== typeof URL ? Tt._WorkerPoolPromise = new Promise((ht => {
          const Lt = `${kt}(${mt})()`,
            Rt = URL.createObjectURL(new Blob([Lt], {
              type: "application/javascript"
            }));
          ht(new Gt.c(tt, (async () => await async function(tt, pt, ht) {
            return await new Promise(((Lt, Rt) => {
              const At = pt => {
                  tt.removeEventListener("error", At), tt.removeEventListener("message", bt), Rt(pt)
                },
                bt = pt => {
                  "init" === pt.data.action && (tt.removeEventListener("error", At), tt.removeEventListener("message", bt), Lt(tt))
                };
              tt.addEventListener("error", At), tt.addEventListener("message", bt), tt.postMessage({
                action: "init",
                urls: ht,
                wasmBinaries: pt
              })
            }))
          }(new Worker(Rt), void 0, pt))))
        })) : "undefined" === typeof Tt._KTX2DecoderModule ? Tt._DecoderModulePromise = et.j.LoadBabylonScriptAsync(pt.jsDecoderModule).then((() => (Tt._KTX2DecoderModule = KTX2DECODER, Tt._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Tt._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, kt(pt, Tt._KTX2DecoderModule), new Tt._KTX2DecoderModule.KTX2Decoder))) : (Tt._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Tt._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Tt._DecoderModulePromise = Promise.resolve(new Tt._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tt.DefaultNumWorkers;
        this._engine = tt;
        const ht = "object" === typeof pt && pt.workerPool || Tt.WorkerPool;
        if (ht) Tt._WorkerPoolPromise = Promise.resolve(ht);
        else {
          "object" === typeof pt ? Tt._KTX2DecoderModule = pt?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Tt._KTX2DecoderModule = KTX2DECODER);
          const tt = "number" === typeof pt ? pt : pt.numWorkers ?? Tt.DefaultNumWorkers;
          Tt._Initialize(tt)
        }
      }
      async _uploadAsync(tt, pt, ht) {
        const Lt = await this._decodeAsync(tt, ht);
        this._createTexture(Lt, pt, ht)
      }
      async _decodeAsync(tt, pt) {
        const ht = this._engine.getCaps(),
          Lt = {
            astc: !!ht.astc,
            bptc: !!ht.bptc,
            s3tc: !!ht.s3tc,
            pvrtc: !!ht.pvrtc,
            etc2: !!ht.etc2,
            etc1: !!ht.etc1
          };
        if (Tt._WorkerPoolPromise) {
          const ht = await Tt._WorkerPoolPromise;
          return await new Promise(((Rt, At) => {
            ht.push(((ht, bt) => {
              const Ut = tt => {
                  ht.removeEventListener("error", Ut), ht.removeEventListener("message", Gt), At(tt), bt()
                },
                Gt = tt => {
                  "decoded" === tt.data.action && (ht.removeEventListener("error", Ut), ht.removeEventListener("message", Gt), tt.data.success ? Rt(tt.data.decodedData) : At({
                    message: tt.data.Jk
                  }), bt())
                };
              ht.addEventListener("error", Ut), ht.addEventListener("message", Gt), ht.postMessage({
                action: "setDefaultDecoderOptions",
                options: Tt.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const et = new Uint8Array(tt.byteLength);
              et.set(new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength)), ht.postMessage({
                action: "decode",
                data: et,
                caps: Lt,
                options: pt
              }, [et.buffer])
            }))
          }))
        }
        if (Tt._DecoderModulePromise) {
          const Lt = await Tt._DecoderModulePromise;
          return Tt.DefaultDecoderOptions.isDirty && (Tt._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Tt.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Rt, At) => {
            Lt.decode(tt, ht, pt).then((tt => {
              Rt(tt)
            })).catch((tt => {
              At({
                message: tt
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(tt, pt, ht) {
        if ((tt.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, pt), ht && (ht.transcodedFormat = tt.transcodedFormat, ht.isInGammaSpace = tt.isInGammaSpace, ht.hasAlpha = tt.hasAlpha, ht.transcoderName = tt.transcoderName);
        let Lt = !0;
        switch (tt.transcodedFormat) {
          case 32856:
            pt.type = 0, pt.format = 5;
            break;
          case 33321:
            pt.type = 0, pt.format = 6;
            break;
          case 33323:
            pt.type = 0, pt.format = 7;
            break;
          default:
            pt.format = tt.transcodedFormat, Lt = !1
        }
        if (pt._gammaSpace = tt.isInGammaSpace, pt.generateMipMaps = tt.mipmaps.length > 1, pt.width = tt.mipmaps[0].width, pt.height = tt.mipmaps[0].height, tt.errors) throw new Error("KTX2 container - could not transcode the data. " + tt.errors);
        for (let Rt = 0; Rt < tt.mipmaps.length; ++Rt) {
          const ht = tt.mipmaps[Rt];
          if (!ht || !ht.data) throw new Error("KTX2 container - could not transcode one of the image");
          Lt ? (pt.width = ht.width, pt.height = ht.height, this._engine._uploadDataToTextureDirectly(pt, ht.data, 0, Rt, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(pt, tt.transcodedFormat, ht.width, ht.height, ht.data, 0, Rt)
        }
        pt._extension = ".ktx2", pt.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(tt) {
        if (tt.byteLength >= 12) {
          const pt = new Uint8Array(tt.buffer, tt.byteOffset, 12);
          if (171 === pt[0] && 75 === pt[1] && 84 === pt[2] && 88 === pt[3] && 32 === pt[4] && 50 === pt[5] && 48 === pt[6] && 187 === pt[7] && 13 === pt[8] && 10 === pt[9] && 26 === pt[10] && 10 === pt[11]) return !0
        }
        return !1
      }
    }

    function Ot(tt) {
      switch (tt) {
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
    Tt.URLConfig = {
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
    }, Tt.DefaultNumWorkers = Tt.GetDefaultNumWorkers(), Tt.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(tt) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== tt && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = tt, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(tt) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== tt && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = tt, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(tt) {
        this._forceRGBA !== tt && (this._forceRGBA = tt, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(tt) {
        this._forceR8 !== tt && (this._forceR8 = tt, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(tt) {
        this._forceRG8 !== tt && (this._forceRG8 = tt, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(tt) {
        this._bypassTranscoders !== tt && (this._bypassTranscoders = tt, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const tt = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (tt.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (tt.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (tt.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (tt.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (tt.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (tt.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [bt.BC1_RGB, bt.BC3_RGBA],
            yes: {
              transcodeFormat: bt.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = tt, tt
      }
    };
    class rt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, pt, ht, Lt) {
        if (Array.isArray(tt)) return;
        pt._invertVScale = !pt.invertY;
        const At = pt.Vr(),
          bt = new Rt(tt, 6),
          Ut = Ot(bt.glInternalFormat);
        null !== Ut ? (pt.format = Ut, pt._useSRGBBuffer = At._getUseSRGBBuffer(!0, !pt.generateMipMaps), pt._gammaSpace = !0) : pt.format = bt.glInternalFormat;
        const Gt = bt.numberOfMipmapLevels > 1 && pt.generateMipMaps;
        At._unpackFlipY(!0), bt.uploadLevels(pt, pt.generateMipMaps), pt.width = bt.pixelWidth, pt.height = bt.pixelHeight, At._setCubeMapTextureParams(pt, Gt, bt.numberOfMipmapLevels - 1), pt.isReady = !0, pt.onLoadedObservable.notifyObservers(pt), pt.onLoadedObservable.clear(), Lt && Lt()
      }
      loadData(tt, pt, ht, At) {
        if (Rt.IsValid(tt)) {
          pt._invertVScale = !pt.invertY;
          const Lt = new Rt(tt, 1),
            At = Ot(Lt.glInternalFormat);
          null !== At ? (pt.format = At, pt._useSRGBBuffer = pt.Vr()._getUseSRGBBuffer(!0, !pt.generateMipMaps), pt._gammaSpace = !0) : pt.format = Lt.glInternalFormat, ht(Lt.pixelWidth, Lt.pixelHeight, pt.generateMipMaps, !0, (() => {
            Lt.uploadLevels(pt, pt.generateMipMaps)
          }), Lt.isInvalid)
        } else if (Tt.IsValid(tt)) {
          new Tt(pt.Vr())._uploadAsync(tt, pt, At).then((() => {
            ht(pt.width, pt.height, pt.generateMipMaps, !0, (() => {}), !1)
          }), (tt => {
            Lt.c.Warn(`Failed to load KTX2 texture data: ${tt.message}`), ht(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Lt.c.Error("texture missing KTX identifier"), ht(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  58018: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    class Lt {
      constructor(tt) {
        this._pendingActions = new Array, this._workerInfos = tt.map((tt => ({
          workerPromise: Promise.resolve(tt),
          idle: !0
        })))
      }
      dispose() {
        for (const tt of this._workerInfos) tt.workerPromise.then((tt => {
          tt.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(tt) {
        this._executeOnIdleWorker(tt) || this._pendingActions.push(tt)
      }
      _executeOnIdleWorker(tt) {
        for (const pt of this._workerInfos)
          if (pt.idle) return this._execute(pt, tt), !0;
        return !1
      }
      _execute(tt, pt) {
        tt.idle = !1, tt.workerPromise.then((ht => {
          pt(ht, (() => {
            const pt = this._pendingActions.shift();
            pt ? this._execute(tt, pt) : tt.idle = !0
          }))
        }))
      }
    }
    class Rt extends Lt {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt.DefaultOptions;
        super([]), this._maxWorkers = tt, this._createWorkerAsync = pt, this._options = ht
      }
      push(tt) {
        if (!this._executeOnIdleWorker(tt))
          if (this._workerInfos.length < this._maxWorkers) {
            const pt = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(pt), this._execute(pt, tt)
          } else this._pendingActions.push(tt)
      }
      _execute(tt, pt) {
        tt.timeoutId && (clearTimeout(tt.timeoutId), delete tt.timeoutId), super._execute(tt, ((ht, Lt) => {
          pt(ht, (() => {
            Lt(), tt.idle && (tt.timeoutId = setTimeout((() => {
              tt.workerPromise.then((tt => {
                tt.terminate()
              }));
              const pt = this._workerInfos.indexOf(tt); - 1 !== pt && this._workerInfos.splice(pt, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Rt.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);