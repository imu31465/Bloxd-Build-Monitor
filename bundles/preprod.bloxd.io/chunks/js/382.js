export const id = 382;
export const ids = [382];
export const modules = {
  56110: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      _KTXTextureLoader: () => PO
    });
    var TO = MO(43048);
    class SO {
      constructor(OO, DO) {
        if (this.data = OO, this.isInvalid = !1, !SO.IsValid(OO)) return this.isInvalid = !0, void TO.e.Error("texture missing KTX identifier");
        const MO = Uint32Array.BYTES_PER_ELEMENT,
          HO = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * MO),
          IO = 67305985 === HO.getUint32(0, !0);
        return this.glType = HO.getUint32(1 * MO, IO), this.glTypeSize = HO.getUint32(2 * MO, IO), this.glFormat = HO.getUint32(3 * MO, IO), this.glInternalFormat = HO.getUint32(4 * MO, IO), this.glBaseInternalFormat = HO.getUint32(5 * MO, IO), this.pixelWidth = HO.getUint32(6 * MO, IO), this.pixelHeight = HO.getUint32(7 * MO, IO), this.pixelDepth = HO.getUint32(8 * MO, IO), this.numberOfArrayElements = HO.getUint32(9 * MO, IO), this.numberOfFaces = HO.getUint32(10 * MO, IO), this.numberOfMipmapLevels = HO.getUint32(11 * MO, IO), this.bytesOfKeyValueData = HO.getUint32(12 * MO, IO), 0 !== this.glType ? (TO.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (TO.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (TO.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== DO ? (TO.e.Error("number of faces expected" + DO + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = SO.COMPRESSED_2D))
      }
      uploadLevels(OO, DO) {
        switch (this.loadType) {
          case SO.COMPRESSED_2D:
            this._upload2DCompressedLevels(OO, DO);
          case SO.TEX_2D:
          case SO.COMPRESSED_3D:
          case SO.TEX_3D:
        }
      }
      _upload2DCompressedLevels(OO, DO) {
        let MO = SO.HEADER_LEN + this.bytesOfKeyValueData,
          TO = this.pixelWidth,
          HO = this.pixelHeight;
        const IO = DO ? this.numberOfMipmapLevels : 1;
        for (let SO = 0; SO < IO; SO++) {
          const DO = new Int32Array(this.data.buffer, this.data.byteOffset + MO, 1)[0];
          MO += 4;
          for (let IO = 0; IO < this.numberOfFaces; IO++) {
            const uO = new Uint8Array(this.data.buffer, this.data.byteOffset + MO, DO);
            OO.Dp()._uploadCompressedDataToTextureDirectly(OO, OO.format, TO, HO, uO, IO, SO), MO += DO, MO += 3 - (DO + 3) % 4
          }
          TO = Math.max(1, .5 * TO), HO = Math.max(1, .5 * HO)
        }
      }
      static IsValid(OO) {
        if (OO.byteLength >= 12) {
          const DO = new Uint8Array(OO.buffer, OO.byteOffset, 12);
          if (171 === DO[0] && 75 === DO[1] && 84 === DO[2] && 88 === DO[3] && 32 === DO[4] && 49 === DO[5] && 49 === DO[6] && 187 === DO[7] && 13 === DO[8] && 10 === DO[9] && 26 === DO[10] && 10 === DO[11]) return !0
        }
        return !1
      }
    }
    SO.HEADER_LEN = 64, SO.COMPRESSED_2D = 0, SO.COMPRESSED_3D = 1, SO.TEX_2D = 2, SO.TEX_3D = 3;
    class HO {
      constructor(OO) {
        this._pendingActions = new Array, this._workerInfos = OO.map((OO => ({
          workerPromise: Promise.resolve(OO),
          idle: !0
        })))
      }
      dispose() {
        for (const OO of this._workerInfos) OO.workerPromise.then((OO => {
          OO.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(OO) {
        this._executeOnIdleWorker(OO) || this._pendingActions.push(OO)
      }
      _executeOnIdleWorker(OO) {
        for (const DO of this._workerInfos)
          if (DO.idle) return this._execute(DO, OO), !0;
        return !1
      }
      _execute(OO, DO) {
        OO.idle = !1, OO.workerPromise.then((MO => {
          DO(MO, (() => {
            const DO = this._pendingActions.shift();
            DO ? this._execute(OO, DO) : OO.idle = !0
          }))
        }))
      }
    }
    class IO extends HO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IO.DefaultOptions;
        super([]), this._maxWorkers = OO, this._createWorkerAsync = DO, this._options = MO
      }
      push(OO) {
        if (!this._executeOnIdleWorker(OO))
          if (this._workerInfos.length < this._maxWorkers) {
            const DO = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(DO), this._execute(DO, OO)
          } else this._pendingActions.push(OO)
      }
      _execute(OO, DO) {
        OO.timeoutId && (clearTimeout(OO.timeoutId), delete OO.timeoutId), super._execute(OO, ((MO, TO) => {
          DO(MO, (() => {
            TO(), OO.idle && (OO.timeoutId = setTimeout((() => {
              OO.workerPromise.then((OO => {
                OO.terminate()
              }));
              const DO = this._workerInfos.indexOf(OO); - 1 !== DO && this._workerInfos.splice(DO, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    IO.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var uO, kO, aO, QO = MO(43320);

    function LO(OO, DO) {
      const MO = DO?.jsDecoderModule || KTX2DECODER;
      OO && (OO.wasmBaseUrl && (MO.Transcoder.WasmBaseUrl = OO.wasmBaseUrl), OO.wasmUASTCToASTC && (MO.LiteTranscoder_UASTC_ASTC.WasmModuleURL = OO.wasmUASTCToASTC), OO.wasmUASTCToBC7 && (MO.LiteTranscoder_UASTC_BC7.WasmModuleURL = OO.wasmUASTCToBC7), OO.wasmUASTCToRGBA_UNORM && (MO.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = OO.wasmUASTCToRGBA_UNORM), OO.wasmUASTCToRGBA_SRGB && (MO.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = OO.wasmUASTCToRGBA_SRGB), OO.wasmUASTCToR8_UNORM && (MO.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = OO.wasmUASTCToR8_UNORM), OO.wasmUASTCToRG8_UNORM && (MO.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = OO.wasmUASTCToRG8_UNORM), OO.jsMSCTranscoder && (MO.MSCTranscoder.JSModuleURL = OO.jsMSCTranscoder), OO.wasmMSCTranscoder && (MO.MSCTranscoder.WasmModuleURL = OO.wasmMSCTranscoder), OO.wasmZSTDDecoder && (MO.ZSTDDecoder.WasmModuleURL = OO.wasmZSTDDecoder)), DO && (DO.wasmUASTCToASTC && (MO.LiteTranscoder_UASTC_ASTC.WasmBinary = DO.wasmUASTCToASTC), DO.wasmUASTCToBC7 && (MO.LiteTranscoder_UASTC_BC7.WasmBinary = DO.wasmUASTCToBC7), DO.wasmUASTCToRGBA_UNORM && (MO.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = DO.wasmUASTCToRGBA_UNORM), DO.wasmUASTCToRGBA_SRGB && (MO.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = DO.wasmUASTCToRGBA_SRGB), DO.wasmUASTCToR8_UNORM && (MO.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = DO.wasmUASTCToR8_UNORM), DO.wasmUASTCToRG8_UNORM && (MO.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = DO.wasmUASTCToRG8_UNORM), DO.jsMSCTranscoder && (MO.MSCTranscoder.JSModule = DO.jsMSCTranscoder), DO.wasmMSCTranscoder && (MO.MSCTranscoder.WasmBinary = DO.wasmMSCTranscoder), DO.wasmZSTDDecoder && (MO.ZSTDDecoder.WasmBinary = DO.wasmZSTDDecoder))
    }

    function gO(OO) {
      let DO;
      "undefined" === typeof OO && "undefined" !== typeof KTX2DECODER && (OO = KTX2DECODER), onmessage = MO => {
        if (MO.data) switch (MO.data.action) {
          case "init": {
            const TO = MO.data.urls;
            TO && (TO.jsDecoderModule && "undefined" === typeof OO && (importScripts(TO.jsDecoderModule), OO = KTX2DECODER), LO(TO)), MO.data.wasmBinaries && LO(void 0, {
              ...MO.data.wasmBinaries,
              jsDecoderModule: OO
            }), DO = new OO.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            OO.KTX2Decoder.DefaultDecoderOptions = MO.data.options;
            break;
          case "decode":
            DO.decode(MO.data.data, MO.data.caps, MO.data.options).then((OO => {
              const DO = [];
              for (let MO = 0; MO < OO.mipmaps.length; ++MO) {
                const TO = OO.mipmaps[MO];
                TO && TO.data && DO.push(TO.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: OO
              }, DO)
            })).catch((OO => {
              postMessage({
                action: "decoded",
                success: !1,
                xu: OO
              })
            }))
        }
      }
    }! function(OO) {
      OO[OO.ETC1S = 0] = "ETC1S", OO[OO.UASTC4x4 = 1] = "UASTC4x4", OO[OO.RGBA32 = 2] = "RGBA32"
    }(uO || (uO = {})),
    function(OO) {
      OO[OO.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", OO[OO.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", OO[OO.BC7_RGBA = 1] = "BC7_RGBA", OO[OO.BC3_RGBA = 2] = "BC3_RGBA", OO[OO.BC1_RGB = 3] = "BC1_RGB", OO[OO.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", OO[OO.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", OO[OO.ETC2_RGBA = 6] = "ETC2_RGBA", OO[OO.ETC1_RGB = 7] = "ETC1_RGB", OO[OO.RGBA32 = 8] = "RGBA32", OO[OO.R8 = 9] = "R8", OO[OO.RG8 = 10] = "RG8"
    }(kO || (kO = {})),
    function(OO) {
      OO[OO.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", OO[OO.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", OO[OO.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", OO[OO.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", OO[OO.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", OO[OO.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", OO[OO.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", OO[OO.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", OO[OO.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", OO[OO.RGBA8Format = 32856] = "RGBA8Format", OO[OO.R8Format = 33321] = "R8Format", OO[OO.RG8Format = 33323] = "RG8Format"
    }(aO || (aO = {}));
    class zO {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(OO) {
        if (zO._WorkerPoolPromise || zO._DecoderModulePromise) return;
        const DO = {
          wasmBaseUrl: QO.f.ScriptBaseUrl,
          jsDecoderModule: QO.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: QO.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: QO.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: QO.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: QO.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: QO.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: QO.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: QO.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: QO.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: QO.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        OO && "function" === typeof Worker && "undefined" !== typeof URL ? zO._WorkerPoolPromise = new Promise((MO => {
          const TO = `${LO}(${gO})()`,
            SO = URL.createObjectURL(new Blob([TO], {
              type: "application/javascript"
            }));
          MO(new IO(OO, (async () => await async function(OO, DO, MO) {
            return await new Promise(((TO, SO) => {
              const HO = DO => {
                  OO.removeEventListener("error", HO), OO.removeEventListener("message", IO), SO(DO)
                },
                IO = DO => {
                  "init" === DO.data.action && (OO.removeEventListener("error", HO), OO.removeEventListener("message", IO), TO(OO))
                };
              OO.addEventListener("error", HO), OO.addEventListener("message", IO), OO.postMessage({
                action: "init",
                urls: MO,
                wasmBinaries: DO
              })
            }))
          }(new Worker(SO), void 0, DO))))
        })) : "undefined" === typeof zO._KTX2DecoderModule ? zO._DecoderModulePromise = QO.f.LoadBabylonScriptAsync(DO.jsDecoderModule).then((() => (zO._KTX2DecoderModule = KTX2DECODER, zO._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, zO._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, LO(DO, zO._KTX2DecoderModule), new zO._KTX2DecoderModule.KTX2Decoder))) : (zO._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, zO._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, zO._DecoderModulePromise = Promise.resolve(new zO._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO.DefaultNumWorkers;
        this._engine = OO;
        const MO = "object" === typeof DO && DO.workerPool || zO.WorkerPool;
        if (MO) zO._WorkerPoolPromise = Promise.resolve(MO);
        else {
          "object" === typeof DO ? zO._KTX2DecoderModule = DO?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (zO._KTX2DecoderModule = KTX2DECODER);
          const OO = "number" === typeof DO ? DO : DO.numWorkers ?? zO.DefaultNumWorkers;
          zO._Initialize(OO)
        }
      }
      async _uploadAsync(OO, DO, MO) {
        const TO = await this._decodeAsync(OO, MO);
        this._createTexture(TO, DO, MO)
      }
      async _decodeAsync(OO, DO) {
        const MO = this._engine.getCaps(),
          TO = {
            astc: !!MO.astc,
            bptc: !!MO.bptc,
            s3tc: !!MO.s3tc,
            pvrtc: !!MO.pvrtc,
            etc2: !!MO.etc2,
            etc1: !!MO.etc1
          };
        if (zO._WorkerPoolPromise) {
          const MO = await zO._WorkerPoolPromise;
          return await new Promise(((SO, HO) => {
            MO.push(((MO, IO) => {
              const uO = OO => {
                  MO.removeEventListener("error", uO), MO.removeEventListener("message", kO), HO(OO), IO()
                },
                kO = OO => {
                  "decoded" === OO.data.action && (MO.removeEventListener("error", uO), MO.removeEventListener("message", kO), OO.data.success ? SO(OO.data.decodedData) : HO({
                    message: OO.data.xu
                  }), IO())
                };
              MO.addEventListener("error", uO), MO.addEventListener("message", kO), MO.postMessage({
                action: "setDefaultDecoderOptions",
                options: zO.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const aO = new Uint8Array(OO.byteLength);
              aO.set(new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength)), MO.postMessage({
                action: "decode",
                data: aO,
                caps: TO,
                options: DO
              }, [aO.buffer])
            }))
          }))
        }
        if (zO._DecoderModulePromise) {
          const TO = await zO._DecoderModulePromise;
          return zO.DefaultDecoderOptions.isDirty && (zO._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = zO.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((SO, HO) => {
            TO.decode(OO, MO, DO).then((OO => {
              SO(OO)
            })).catch((OO => {
              HO({
                message: OO
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(OO, DO, MO) {
        if ((OO.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, DO), MO && (MO.transcodedFormat = OO.transcodedFormat, MO.isInGammaSpace = OO.isInGammaSpace, MO.hasAlpha = OO.hasAlpha, MO.transcoderName = OO.transcoderName);
        let TO = !0;
        switch (OO.transcodedFormat) {
          case 32856:
            DO.type = 0, DO.format = 5;
            break;
          case 33321:
            DO.type = 0, DO.format = 6;
            break;
          case 33323:
            DO.type = 0, DO.format = 7;
            break;
          default:
            DO.format = OO.transcodedFormat, TO = !1
        }
        if (DO._gammaSpace = OO.isInGammaSpace, DO.generateMipMaps = OO.mipmaps.length > 1, DO.width = OO.mipmaps[0].width, DO.height = OO.mipmaps[0].height, OO.errors) throw new Error("KTX2 container - could not transcode the data. " + OO.errors);
        for (let SO = 0; SO < OO.mipmaps.length; ++SO) {
          const MO = OO.mipmaps[SO];
          if (!MO || !MO.data) throw new Error("KTX2 container - could not transcode one of the image");
          TO ? (DO.width = MO.width, DO.height = MO.height, this._engine._uploadDataToTextureDirectly(DO, MO.data, 0, SO, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(DO, OO.transcodedFormat, MO.width, MO.height, MO.data, 0, SO)
        }
        DO._extension = ".ktx2", DO.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(OO) {
        if (OO.byteLength >= 12) {
          const DO = new Uint8Array(OO.buffer, OO.byteOffset, 12);
          if (171 === DO[0] && 75 === DO[1] && 84 === DO[2] && 88 === DO[3] && 32 === DO[4] && 50 === DO[5] && 48 === DO[6] && 187 === DO[7] && 13 === DO[8] && 10 === DO[9] && 26 === DO[10] && 10 === DO[11]) return !0
        }
        return !1
      }
    }

    function EO(OO) {
      switch (OO) {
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
    zO.URLConfig = {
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
    }, zO.DefaultNumWorkers = zO.GetDefaultNumWorkers(), zO.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(OO) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== OO && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = OO, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(OO) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== OO && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = OO, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(OO) {
        this._forceRGBA !== OO && (this._forceRGBA = OO, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(OO) {
        this._forceR8 !== OO && (this._forceR8 = OO, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(OO) {
        this._forceRG8 !== OO && (this._forceRG8 = OO, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(OO) {
        this._bypassTranscoders !== OO && (this._bypassTranscoders = OO, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const OO = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (OO.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (OO.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (OO.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (OO.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (OO.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (OO.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [kO.BC1_RGB, kO.BC3_RGBA],
            yes: {
              transcodeFormat: kO.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = OO, OO
      }
    };
    class PO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(OO, DO, MO, TO) {
        if (Array.isArray(OO)) return;
        DO._invertVScale = !DO.invertY;
        const HO = DO.Dp(),
          IO = new SO(OO, 6),
          uO = EO(IO.glInternalFormat);
        null !== uO ? (DO.format = uO, DO._useSRGBBuffer = HO._getUseSRGBBuffer(!0, !DO.generateMipMaps), DO._gammaSpace = !0) : DO.format = IO.glInternalFormat;
        const kO = IO.numberOfMipmapLevels > 1 && DO.generateMipMaps;
        HO._unpackFlipY(!0), IO.uploadLevels(DO, DO.generateMipMaps), DO.width = IO.pixelWidth, DO.height = IO.pixelHeight, HO._setCubeMapTextureParams(DO, kO, IO.numberOfMipmapLevels - 1), DO.isReady = !0, DO.onLoadedObservable.notifyObservers(DO), DO.onLoadedObservable.clear(), TO && TO()
      }
      loadData(OO, DO, MO, HO) {
        if (SO.IsValid(OO)) {
          DO._invertVScale = !DO.invertY;
          const TO = new SO(OO, 1),
            HO = EO(TO.glInternalFormat);
          null !== HO ? (DO.format = HO, DO._useSRGBBuffer = DO.Dp()._getUseSRGBBuffer(!0, !DO.generateMipMaps), DO._gammaSpace = !0) : DO.format = TO.glInternalFormat, MO(TO.pixelWidth, TO.pixelHeight, DO.generateMipMaps, !0, (() => {
            TO.uploadLevels(DO, DO.generateMipMaps)
          }), TO.isInvalid)
        } else if (zO.IsValid(OO)) {
          new zO(DO.Dp())._uploadAsync(OO, DO, HO).then((() => {
            MO(DO.width, DO.height, DO.generateMipMaps, !0, (() => {}), !1)
          }), (OO => {
            TO.e.Warn(`Failed to load KTX2 texture data: ${OO.message}`), MO(0, 0, !1, !1, (() => {}), !0)
          }))
        } else TO.e.Error("texture missing KTX identifier"), MO(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);