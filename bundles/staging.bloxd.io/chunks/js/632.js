export const id = 632;
export const ids = [632];
export const modules = {
  54238: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      _KTXTextureLoader: () => Tt
    });
    var dt = bt(40187);
    class qt {
      constructor(tt, jt) {
        if (this.data = tt, this.isInvalid = !1, !qt.IsValid(tt)) return this.isInvalid = !0, void dt.d.Error("texture missing KTX identifier");
        const bt = Uint32Array.BYTES_PER_ELEMENT,
          Kt = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * bt),
          Wt = 67305985 === Kt.getUint32(0, !0);
        return this.glType = Kt.getUint32(1 * bt, Wt), this.glTypeSize = Kt.getUint32(2 * bt, Wt), this.glFormat = Kt.getUint32(3 * bt, Wt), this.glInternalFormat = Kt.getUint32(4 * bt, Wt), this.glBaseInternalFormat = Kt.getUint32(5 * bt, Wt), this.pixelWidth = Kt.getUint32(6 * bt, Wt), this.pixelHeight = Kt.getUint32(7 * bt, Wt), this.pixelDepth = Kt.getUint32(8 * bt, Wt), this.numberOfArrayElements = Kt.getUint32(9 * bt, Wt), this.numberOfFaces = Kt.getUint32(10 * bt, Wt), this.numberOfMipmapLevels = Kt.getUint32(11 * bt, Wt), this.bytesOfKeyValueData = Kt.getUint32(12 * bt, Wt), 0 !== this.glType ? (dt.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (dt.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (dt.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== jt ? (dt.d.Error("number of faces expected" + jt + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = qt.COMPRESSED_2D))
      }
      uploadLevels(tt, jt) {
        switch (this.loadType) {
          case qt.COMPRESSED_2D:
            this._upload2DCompressedLevels(tt, jt);
          case qt.TEX_2D:
          case qt.COMPRESSED_3D:
          case qt.TEX_3D:
        }
      }
      _upload2DCompressedLevels(tt, jt) {
        let bt = qt.HEADER_LEN + this.bytesOfKeyValueData,
          dt = this.pixelWidth,
          Kt = this.pixelHeight;
        const Wt = jt ? this.numberOfMipmapLevels : 1;
        for (let qt = 0; qt < Wt; qt++) {
          const jt = new Int32Array(this.data.buffer, this.data.byteOffset + bt, 1)[0];
          bt += 4;
          for (let Wt = 0; Wt < this.numberOfFaces; Wt++) {
            const Dt = new Uint8Array(this.data.buffer, this.data.byteOffset + bt, jt);
            tt.HI()._uploadCompressedDataToTextureDirectly(tt, tt.format, dt, Kt, Dt, Wt, qt), bt += jt, bt += 3 - (jt + 3) % 4
          }
          dt = Math.max(1, .5 * dt), Kt = Math.max(1, .5 * Kt)
        }
      }
      static IsValid(tt) {
        if (tt.byteLength >= 12) {
          const jt = new Uint8Array(tt.buffer, tt.byteOffset, 12);
          if (171 === jt[0] && 75 === jt[1] && 84 === jt[2] && 88 === jt[3] && 32 === jt[4] && 49 === jt[5] && 49 === jt[6] && 187 === jt[7] && 13 === jt[8] && 10 === jt[9] && 26 === jt[10] && 10 === jt[11]) return !0
        }
        return !1
      }
    }
    qt.HEADER_LEN = 64, qt.COMPRESSED_2D = 0, qt.COMPRESSED_3D = 1, qt.TEX_2D = 2, qt.TEX_3D = 3;
    var Kt, Wt, Dt, Qt = bt(54240),
      Ct = bt(41912);

    function Jt(tt, jt) {
      const bt = jt?.jsDecoderModule || KTX2DECODER;
      tt && (tt.wasmBaseUrl && (bt.Transcoder.WasmBaseUrl = tt.wasmBaseUrl), tt.wasmUASTCToASTC && (bt.LiteTranscoder_UASTC_ASTC.WasmModuleURL = tt.wasmUASTCToASTC), tt.wasmUASTCToBC7 && (bt.LiteTranscoder_UASTC_BC7.WasmModuleURL = tt.wasmUASTCToBC7), tt.wasmUASTCToRGBA_UNORM && (bt.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = tt.wasmUASTCToRGBA_UNORM), tt.wasmUASTCToRGBA_SRGB && (bt.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = tt.wasmUASTCToRGBA_SRGB), tt.wasmUASTCToR8_UNORM && (bt.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = tt.wasmUASTCToR8_UNORM), tt.wasmUASTCToRG8_UNORM && (bt.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = tt.wasmUASTCToRG8_UNORM), tt.jsMSCTranscoder && (bt.MSCTranscoder.JSModuleURL = tt.jsMSCTranscoder), tt.wasmMSCTranscoder && (bt.MSCTranscoder.WasmModuleURL = tt.wasmMSCTranscoder), tt.wasmZSTDDecoder && (bt.ZSTDDecoder.WasmModuleURL = tt.wasmZSTDDecoder)), jt && (jt.wasmUASTCToASTC && (bt.LiteTranscoder_UASTC_ASTC.WasmBinary = jt.wasmUASTCToASTC), jt.wasmUASTCToBC7 && (bt.LiteTranscoder_UASTC_BC7.WasmBinary = jt.wasmUASTCToBC7), jt.wasmUASTCToRGBA_UNORM && (bt.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = jt.wasmUASTCToRGBA_UNORM), jt.wasmUASTCToRGBA_SRGB && (bt.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = jt.wasmUASTCToRGBA_SRGB), jt.wasmUASTCToR8_UNORM && (bt.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = jt.wasmUASTCToR8_UNORM), jt.wasmUASTCToRG8_UNORM && (bt.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = jt.wasmUASTCToRG8_UNORM), jt.jsMSCTranscoder && (bt.MSCTranscoder.JSModule = jt.jsMSCTranscoder), jt.wasmMSCTranscoder && (bt.MSCTranscoder.WasmBinary = jt.wasmMSCTranscoder), jt.wasmZSTDDecoder && (bt.ZSTDDecoder.WasmBinary = jt.wasmZSTDDecoder))
    }

    function Vt(tt) {
      let jt;
      "undefined" === typeof tt && "undefined" !== typeof KTX2DECODER && (tt = KTX2DECODER), onmessage = bt => {
        if (bt.data) switch (bt.data.action) {
          case "init": {
            const dt = bt.data.urls;
            dt && (dt.jsDecoderModule && "undefined" === typeof tt && (importScripts(dt.jsDecoderModule), tt = KTX2DECODER), Jt(dt)), bt.data.wasmBinaries && Jt(void 0, {
              ...bt.data.wasmBinaries,
              jsDecoderModule: tt
            }), jt = new tt.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            tt.KTX2Decoder.DefaultDecoderOptions = bt.data.options;
            break;
          case "decode":
            jt.decode(bt.data.data, bt.data.caps, bt.data.options).then((tt => {
              const jt = [];
              for (let bt = 0; bt < tt.mipmaps.length; ++bt) {
                const dt = tt.mipmaps[bt];
                dt && dt.data && jt.push(dt.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: tt
              }, jt)
            })).catch((tt => {
              postMessage({
                action: "decoded",
                success: !1,
                VW: tt
              })
            }))
        }
      }
    }! function(tt) {
      tt[tt.ETC1S = 0] = "ETC1S", tt[tt.UASTC4x4 = 1] = "UASTC4x4", tt[tt.RGBA32 = 2] = "RGBA32"
    }(Kt || (Kt = {})),
    function(tt) {
      tt[tt.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", tt[tt.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", tt[tt.BC7_RGBA = 1] = "BC7_RGBA", tt[tt.BC3_RGBA = 2] = "BC3_RGBA", tt[tt.BC1_RGB = 3] = "BC1_RGB", tt[tt.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", tt[tt.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", tt[tt.ETC2_RGBA = 6] = "ETC2_RGBA", tt[tt.ETC1_RGB = 7] = "ETC1_RGB", tt[tt.RGBA32 = 8] = "RGBA32", tt[tt.R8 = 9] = "R8", tt[tt.RG8 = 10] = "RG8"
    }(Wt || (Wt = {})),
    function(tt) {
      tt[tt.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", tt[tt.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", tt[tt.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", tt[tt.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", tt[tt.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", tt[tt.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", tt[tt.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", tt[tt.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", tt[tt.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", tt[tt.RGBA8Format = 32856] = "RGBA8Format", tt[tt.R8Format = 33321] = "R8Format", tt[tt.RG8Format = 33323] = "RG8Format"
    }(Dt || (Dt = {}));
    class pt {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(tt) {
        if (pt._WorkerPoolPromise || pt._DecoderModulePromise) return;
        const jt = {
          wasmBaseUrl: Ct.e.ScriptBaseUrl,
          jsDecoderModule: Ct.e.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Ct.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Ct.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Ct.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Ct.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Ct.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Ct.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Ct.e.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Ct.e.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Ct.e.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        tt && "function" === typeof Worker && "undefined" !== typeof URL ? pt._WorkerPoolPromise = new Promise((bt => {
          const dt = `${Jt}(${Vt})()`,
            qt = URL.createObjectURL(new Blob([dt], {
              type: "application/javascript"
            }));
          bt(new Qt.e(tt, (async () => await async function(tt, jt, bt) {
            return await new Promise(((dt, qt) => {
              const Kt = jt => {
                  tt.removeEventListener("error", Kt), tt.removeEventListener("message", Wt), qt(jt)
                },
                Wt = jt => {
                  "init" === jt.data.action && (tt.removeEventListener("error", Kt), tt.removeEventListener("message", Wt), dt(tt))
                };
              tt.addEventListener("error", Kt), tt.addEventListener("message", Wt), tt.postMessage({
                action: "init",
                urls: bt,
                wasmBinaries: jt
              })
            }))
          }(new Worker(qt), void 0, jt))))
        })) : "undefined" === typeof pt._KTX2DecoderModule ? pt._DecoderModulePromise = Ct.e.LoadBabylonScriptAsync(jt.jsDecoderModule).then((() => (pt._KTX2DecoderModule = KTX2DECODER, pt._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, pt._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Jt(jt, pt._KTX2DecoderModule), new pt._KTX2DecoderModule.KTX2Decoder))) : (pt._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, pt._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, pt._DecoderModulePromise = Promise.resolve(new pt._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pt.DefaultNumWorkers;
        this._engine = tt;
        const bt = "object" === typeof jt && jt.workerPool || pt.WorkerPool;
        if (bt) pt._WorkerPoolPromise = Promise.resolve(bt);
        else {
          "object" === typeof jt ? pt._KTX2DecoderModule = jt?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (pt._KTX2DecoderModule = KTX2DECODER);
          const tt = "number" === typeof jt ? jt : jt.numWorkers ?? pt.DefaultNumWorkers;
          pt._Initialize(tt)
        }
      }
      async _uploadAsync(tt, jt, bt) {
        const dt = await this._decodeAsync(tt, bt);
        this._createTexture(dt, jt, bt)
      }
      async _decodeAsync(tt, jt) {
        const bt = this._engine.getCaps(),
          dt = {
            astc: !!bt.astc,
            bptc: !!bt.bptc,
            s3tc: !!bt.s3tc,
            pvrtc: !!bt.pvrtc,
            etc2: !!bt.etc2,
            etc1: !!bt.etc1
          };
        if (pt._WorkerPoolPromise) {
          const bt = await pt._WorkerPoolPromise;
          return await new Promise(((qt, Kt) => {
            bt.push(((bt, Wt) => {
              const Dt = tt => {
                  bt.removeEventListener("error", Dt), bt.removeEventListener("message", Qt), Kt(tt), Wt()
                },
                Qt = tt => {
                  "decoded" === tt.data.action && (bt.removeEventListener("error", Dt), bt.removeEventListener("message", Qt), tt.data.success ? qt(tt.data.decodedData) : Kt({
                    message: tt.data.VW
                  }), Wt())
                };
              bt.addEventListener("error", Dt), bt.addEventListener("message", Qt), bt.postMessage({
                action: "setDefaultDecoderOptions",
                options: pt.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Ct = new Uint8Array(tt.byteLength);
              Ct.set(new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength)), bt.postMessage({
                action: "decode",
                data: Ct,
                caps: dt,
                options: jt
              }, [Ct.buffer])
            }))
          }))
        }
        if (pt._DecoderModulePromise) {
          const dt = await pt._DecoderModulePromise;
          return pt.DefaultDecoderOptions.isDirty && (pt._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = pt.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((qt, Kt) => {
            dt.decode(tt, bt, jt).then((tt => {
              qt(tt)
            })).catch((tt => {
              Kt({
                message: tt
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(tt, jt, bt) {
        if ((tt.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, jt), bt && (bt.transcodedFormat = tt.transcodedFormat, bt.isInGammaSpace = tt.isInGammaSpace, bt.hasAlpha = tt.hasAlpha, bt.transcoderName = tt.transcoderName);
        let dt = !0;
        switch (tt.transcodedFormat) {
          case 32856:
            jt.type = 0, jt.format = 5;
            break;
          case 33321:
            jt.type = 0, jt.format = 6;
            break;
          case 33323:
            jt.type = 0, jt.format = 7;
            break;
          default:
            jt.format = tt.transcodedFormat, dt = !1
        }
        if (jt._gammaSpace = tt.isInGammaSpace, jt.generateMipMaps = tt.mipmaps.length > 1, jt.width = tt.mipmaps[0].width, jt.height = tt.mipmaps[0].height, tt.errors) throw new Error("KTX2 container - could not transcode the data. " + tt.errors);
        for (let qt = 0; qt < tt.mipmaps.length; ++qt) {
          const bt = tt.mipmaps[qt];
          if (!bt || !bt.data) throw new Error("KTX2 container - could not transcode one of the image");
          dt ? (jt.width = bt.width, jt.height = bt.height, this._engine._uploadDataToTextureDirectly(jt, bt.data, 0, qt, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(jt, tt.transcodedFormat, bt.width, bt.height, bt.data, 0, qt)
        }
        jt._extension = ".ktx2", jt.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(tt) {
        if (tt.byteLength >= 12) {
          const jt = new Uint8Array(tt.buffer, tt.byteOffset, 12);
          if (171 === jt[0] && 75 === jt[1] && 84 === jt[2] && 88 === jt[3] && 32 === jt[4] && 50 === jt[5] && 48 === jt[6] && 187 === jt[7] && 13 === jt[8] && 10 === jt[9] && 26 === jt[10] && 10 === jt[11]) return !0
        }
        return !1
      }
    }

    function It(tt) {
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
    pt.URLConfig = {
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
    }, pt.DefaultNumWorkers = pt.GetDefaultNumWorkers(), pt.DefaultDecoderOptions = new class {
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
            transcodeFormat: [Wt.BC1_RGB, Wt.BC3_RGBA],
            yes: {
              transcodeFormat: Wt.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = tt, tt
      }
    };
    class Tt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, jt, bt, dt) {
        if (Array.isArray(tt)) return;
        jt._invertVScale = !jt.invertY;
        const Kt = jt.HI(),
          Wt = new qt(tt, 6),
          Dt = It(Wt.glInternalFormat);
        null !== Dt ? (jt.format = Dt, jt._useSRGBBuffer = Kt._getUseSRGBBuffer(!0, !jt.generateMipMaps), jt._gammaSpace = !0) : jt.format = Wt.glInternalFormat;
        const Qt = Wt.numberOfMipmapLevels > 1 && jt.generateMipMaps;
        Kt._unpackFlipY(!0), Wt.uploadLevels(jt, jt.generateMipMaps), jt.width = Wt.pixelWidth, jt.height = Wt.pixelHeight, Kt._setCubeMapTextureParams(jt, Qt, Wt.numberOfMipmapLevels - 1), jt.isReady = !0, jt.onLoadedObservable.notifyObservers(jt), jt.onLoadedObservable.clear(), dt && dt()
      }
      loadData(tt, jt, bt, Kt) {
        if (qt.IsValid(tt)) {
          jt._invertVScale = !jt.invertY;
          const dt = new qt(tt, 1),
            Kt = It(dt.glInternalFormat);
          null !== Kt ? (jt.format = Kt, jt._useSRGBBuffer = jt.HI()._getUseSRGBBuffer(!0, !jt.generateMipMaps), jt._gammaSpace = !0) : jt.format = dt.glInternalFormat, bt(dt.pixelWidth, dt.pixelHeight, jt.generateMipMaps, !0, (() => {
            dt.uploadLevels(jt, jt.generateMipMaps)
          }), dt.isInvalid)
        } else if (pt.IsValid(tt)) {
          new pt(jt.HI())._uploadAsync(tt, jt, Kt).then((() => {
            bt(jt.width, jt.height, jt.generateMipMaps, !0, (() => {}), !1)
          }), (tt => {
            dt.d.Warn(`Failed to load KTX2 texture data: ${tt.message}`), bt(0, 0, !1, !1, (() => {}), !0)
          }))
        } else dt.d.Error("texture missing KTX identifier"), bt(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  54240: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    class dt {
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
        for (const jt of this._workerInfos)
          if (jt.idle) return this._execute(jt, tt), !0;
        return !1
      }
      _execute(tt, jt) {
        tt.idle = !1, tt.workerPromise.then((bt => {
          jt(bt, (() => {
            const jt = this._pendingActions.shift();
            jt ? this._execute(tt, jt) : tt.idle = !0
          }))
        }))
      }
    }
    class qt extends dt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qt.DefaultOptions;
        super([]), this._maxWorkers = tt, this._createWorkerAsync = jt, this._options = bt
      }
      push(tt) {
        if (!this._executeOnIdleWorker(tt))
          if (this._workerInfos.length < this._maxWorkers) {
            const jt = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(jt), this._execute(jt, tt)
          } else this._pendingActions.push(tt)
      }
      _execute(tt, jt) {
        tt.timeoutId && (clearTimeout(tt.timeoutId), delete tt.timeoutId), super._execute(tt, ((bt, dt) => {
          jt(bt, (() => {
            dt(), tt.idle && (tt.timeoutId = setTimeout((() => {
              tt.workerPromise.then((tt => {
                tt.terminate()
              }));
              const jt = this._workerInfos.indexOf(tt); - 1 !== jt && this._workerInfos.splice(jt, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    qt.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);