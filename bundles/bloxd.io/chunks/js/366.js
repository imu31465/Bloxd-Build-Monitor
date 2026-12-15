export const id = 366;
export const ids = [366];
export const modules = {
  55035: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      _KTXTextureLoader: () => wO
    });
    var kO = EO(42079);
    class LO {
      constructor(OO, yO) {
        if (this.data = OO, this.isInvalid = !1, !LO.IsValid(OO)) return this.isInvalid = !0, void kO.e.Error("texture missing KTX identifier");
        const EO = Uint32Array.BYTES_PER_ELEMENT,
          zO = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * EO),
          nO = 67305985 === zO.getUint32(0, !0);
        return this.glType = zO.getUint32(1 * EO, nO), this.glTypeSize = zO.getUint32(2 * EO, nO), this.glFormat = zO.getUint32(3 * EO, nO), this.glInternalFormat = zO.getUint32(4 * EO, nO), this.glBaseInternalFormat = zO.getUint32(5 * EO, nO), this.pixelWidth = zO.getUint32(6 * EO, nO), this.pixelHeight = zO.getUint32(7 * EO, nO), this.pixelDepth = zO.getUint32(8 * EO, nO), this.numberOfArrayElements = zO.getUint32(9 * EO, nO), this.numberOfFaces = zO.getUint32(10 * EO, nO), this.numberOfMipmapLevels = zO.getUint32(11 * EO, nO), this.bytesOfKeyValueData = zO.getUint32(12 * EO, nO), 0 !== this.glType ? (kO.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (kO.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (kO.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== yO ? (kO.e.Error("number of faces expected" + yO + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = LO.COMPRESSED_2D))
      }
      uploadLevels(OO, yO) {
        switch (this.loadType) {
          case LO.COMPRESSED_2D:
            this._upload2DCompressedLevels(OO, yO);
          case LO.TEX_2D:
          case LO.COMPRESSED_3D:
          case LO.TEX_3D:
        }
      }
      _upload2DCompressedLevels(OO, yO) {
        let EO = LO.HEADER_LEN + this.bytesOfKeyValueData,
          kO = this.pixelWidth,
          zO = this.pixelHeight;
        const nO = yO ? this.numberOfMipmapLevels : 1;
        for (let LO = 0; LO < nO; LO++) {
          const yO = new Int32Array(this.data.buffer, this.data.byteOffset + EO, 1)[0];
          EO += 4;
          for (let nO = 0; nO < this.numberOfFaces; nO++) {
            const dO = new Uint8Array(this.data.buffer, this.data.byteOffset + EO, yO);
            OO.IU()._uploadCompressedDataToTextureDirectly(OO, OO.format, kO, zO, dO, nO, LO), EO += yO, EO += 3 - (yO + 3) % 4
          }
          kO = Math.max(1, .5 * kO), zO = Math.max(1, .5 * zO)
        }
      }
      static IsValid(OO) {
        if (OO.byteLength >= 12) {
          const yO = new Uint8Array(OO.buffer, OO.byteOffset, 12);
          if (171 === yO[0] && 75 === yO[1] && 84 === yO[2] && 88 === yO[3] && 32 === yO[4] && 49 === yO[5] && 49 === yO[6] && 187 === yO[7] && 13 === yO[8] && 10 === yO[9] && 26 === yO[10] && 10 === yO[11]) return !0
        }
        return !1
      }
    }
    LO.HEADER_LEN = 64, LO.COMPRESSED_2D = 0, LO.COMPRESSED_3D = 1, LO.TEX_2D = 2, LO.TEX_3D = 3;
    class zO {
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
        for (const yO of this._workerInfos)
          if (yO.idle) return this._execute(yO, OO), !0;
        return !1
      }
      _execute(OO, yO) {
        OO.idle = !1, OO.workerPromise.then((EO => {
          yO(EO, (() => {
            const yO = this._pendingActions.shift();
            yO ? this._execute(OO, yO) : OO.idle = !0
          }))
        }))
      }
    }
    class nO extends zO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nO.DefaultOptions;
        super([]), this._maxWorkers = OO, this._createWorkerAsync = yO, this._options = EO
      }
      push(OO) {
        if (!this._executeOnIdleWorker(OO))
          if (this._workerInfos.length < this._maxWorkers) {
            const yO = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(yO), this._execute(yO, OO)
          } else this._pendingActions.push(OO)
      }
      _execute(OO, yO) {
        OO.timeoutId && (clearTimeout(OO.timeoutId), delete OO.timeoutId), super._execute(OO, ((EO, kO) => {
          yO(EO, (() => {
            kO(), OO.idle && (OO.timeoutId = setTimeout((() => {
              OO.workerPromise.then((OO => {
                OO.terminate()
              }));
              const yO = this._workerInfos.indexOf(OO); - 1 !== yO && this._workerInfos.splice(yO, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    nO.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var dO, BO, HO, QO = EO(42358);

    function hO(OO, yO) {
      const EO = yO?.jsDecoderModule || KTX2DECODER;
      OO && (OO.wasmBaseUrl && (EO.Transcoder.WasmBaseUrl = OO.wasmBaseUrl), OO.wasmUASTCToASTC && (EO.LiteTranscoder_UASTC_ASTC.WasmModuleURL = OO.wasmUASTCToASTC), OO.wasmUASTCToBC7 && (EO.LiteTranscoder_UASTC_BC7.WasmModuleURL = OO.wasmUASTCToBC7), OO.wasmUASTCToRGBA_UNORM && (EO.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = OO.wasmUASTCToRGBA_UNORM), OO.wasmUASTCToRGBA_SRGB && (EO.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = OO.wasmUASTCToRGBA_SRGB), OO.wasmUASTCToR8_UNORM && (EO.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = OO.wasmUASTCToR8_UNORM), OO.wasmUASTCToRG8_UNORM && (EO.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = OO.wasmUASTCToRG8_UNORM), OO.jsMSCTranscoder && (EO.MSCTranscoder.JSModuleURL = OO.jsMSCTranscoder), OO.wasmMSCTranscoder && (EO.MSCTranscoder.WasmModuleURL = OO.wasmMSCTranscoder), OO.wasmZSTDDecoder && (EO.ZSTDDecoder.WasmModuleURL = OO.wasmZSTDDecoder)), yO && (yO.wasmUASTCToASTC && (EO.LiteTranscoder_UASTC_ASTC.WasmBinary = yO.wasmUASTCToASTC), yO.wasmUASTCToBC7 && (EO.LiteTranscoder_UASTC_BC7.WasmBinary = yO.wasmUASTCToBC7), yO.wasmUASTCToRGBA_UNORM && (EO.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = yO.wasmUASTCToRGBA_UNORM), yO.wasmUASTCToRGBA_SRGB && (EO.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = yO.wasmUASTCToRGBA_SRGB), yO.wasmUASTCToR8_UNORM && (EO.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = yO.wasmUASTCToR8_UNORM), yO.wasmUASTCToRG8_UNORM && (EO.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = yO.wasmUASTCToRG8_UNORM), yO.jsMSCTranscoder && (EO.MSCTranscoder.JSModule = yO.jsMSCTranscoder), yO.wasmMSCTranscoder && (EO.MSCTranscoder.WasmBinary = yO.wasmMSCTranscoder), yO.wasmZSTDDecoder && (EO.ZSTDDecoder.WasmBinary = yO.wasmZSTDDecoder))
    }

    function VO(OO) {
      let yO;
      "undefined" === typeof OO && "undefined" !== typeof KTX2DECODER && (OO = KTX2DECODER), onmessage = EO => {
        if (EO.data) switch (EO.data.action) {
          case "init": {
            const kO = EO.data.urls;
            kO && (kO.jsDecoderModule && "undefined" === typeof OO && (importScripts(kO.jsDecoderModule), OO = KTX2DECODER), hO(kO)), EO.data.wasmBinaries && hO(void 0, {
              ...EO.data.wasmBinaries,
              jsDecoderModule: OO
            }), yO = new OO.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            OO.KTX2Decoder.DefaultDecoderOptions = EO.data.options;
            break;
          case "decode":
            yO.decode(EO.data.data, EO.data.caps, EO.data.options).then((OO => {
              const yO = [];
              for (let EO = 0; EO < OO.mipmaps.length; ++EO) {
                const kO = OO.mipmaps[EO];
                kO && kO.data && yO.push(kO.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: OO
              }, yO)
            })).catch((OO => {
              postMessage({
                action: "decoded",
                success: !1,
                Rd: OO
              })
            }))
        }
      }
    }! function(OO) {
      OO[OO.ETC1S = 0] = "ETC1S", OO[OO.UASTC4x4 = 1] = "UASTC4x4", OO[OO.RGBA32 = 2] = "RGBA32"
    }(dO || (dO = {})),
    function(OO) {
      OO[OO.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", OO[OO.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", OO[OO.BC7_RGBA = 1] = "BC7_RGBA", OO[OO.BC3_RGBA = 2] = "BC3_RGBA", OO[OO.BC1_RGB = 3] = "BC1_RGB", OO[OO.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", OO[OO.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", OO[OO.ETC2_RGBA = 6] = "ETC2_RGBA", OO[OO.ETC1_RGB = 7] = "ETC1_RGB", OO[OO.RGBA32 = 8] = "RGBA32", OO[OO.R8 = 9] = "R8", OO[OO.RG8 = 10] = "RG8"
    }(BO || (BO = {})),
    function(OO) {
      OO[OO.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", OO[OO.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", OO[OO.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", OO[OO.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", OO[OO.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", OO[OO.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", OO[OO.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", OO[OO.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", OO[OO.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", OO[OO.RGBA8Format = 32856] = "RGBA8Format", OO[OO.R8Format = 33321] = "R8Format", OO[OO.RG8Format = 33323] = "RG8Format"
    }(HO || (HO = {}));
    class tO {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(OO) {
        if (tO._WorkerPoolPromise || tO._DecoderModulePromise) return;
        const yO = {
          wasmBaseUrl: QO.i.ScriptBaseUrl,
          jsDecoderModule: QO.i.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: QO.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: QO.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: QO.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: QO.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: QO.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: QO.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: QO.i.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: QO.i.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: QO.i.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        OO && "function" === typeof Worker && "undefined" !== typeof URL ? tO._WorkerPoolPromise = new Promise((EO => {
          const kO = `${hO}(${VO})()`,
            LO = URL.createObjectURL(new Blob([kO], {
              type: "application/javascript"
            }));
          EO(new nO(OO, (async () => await async function(OO, yO, EO) {
            return await new Promise(((kO, LO) => {
              const zO = yO => {
                  OO.removeEventListener("error", zO), OO.removeEventListener("message", nO), LO(yO)
                },
                nO = yO => {
                  "init" === yO.data.action && (OO.removeEventListener("error", zO), OO.removeEventListener("message", nO), kO(OO))
                };
              OO.addEventListener("error", zO), OO.addEventListener("message", nO), OO.postMessage({
                action: "init",
                urls: EO,
                wasmBinaries: yO
              })
            }))
          }(new Worker(LO), void 0, yO))))
        })) : "undefined" === typeof tO._KTX2DecoderModule ? tO._DecoderModulePromise = QO.i.LoadBabylonScriptAsync(yO.jsDecoderModule).then((() => (tO._KTX2DecoderModule = KTX2DECODER, tO._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, tO._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, hO(yO, tO._KTX2DecoderModule), new tO._KTX2DecoderModule.KTX2Decoder))) : (tO._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, tO._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, tO._DecoderModulePromise = Promise.resolve(new tO._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tO.DefaultNumWorkers;
        this._engine = OO;
        const EO = "object" === typeof yO && yO.workerPool || tO.WorkerPool;
        if (EO) tO._WorkerPoolPromise = Promise.resolve(EO);
        else {
          "object" === typeof yO ? tO._KTX2DecoderModule = yO?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (tO._KTX2DecoderModule = KTX2DECODER);
          const OO = "number" === typeof yO ? yO : yO.numWorkers ?? tO.DefaultNumWorkers;
          tO._Initialize(OO)
        }
      }
      async _uploadAsync(OO, yO, EO) {
        const kO = await this._decodeAsync(OO, EO);
        this._createTexture(kO, yO, EO)
      }
      async _decodeAsync(OO, yO) {
        const EO = this._engine.getCaps(),
          kO = {
            astc: !!EO.astc,
            bptc: !!EO.bptc,
            s3tc: !!EO.s3tc,
            pvrtc: !!EO.pvrtc,
            etc2: !!EO.etc2,
            etc1: !!EO.etc1
          };
        if (tO._WorkerPoolPromise) {
          const EO = await tO._WorkerPoolPromise;
          return await new Promise(((LO, zO) => {
            EO.push(((EO, nO) => {
              const dO = OO => {
                  EO.removeEventListener("error", dO), EO.removeEventListener("message", BO), zO(OO), nO()
                },
                BO = OO => {
                  "decoded" === OO.data.action && (EO.removeEventListener("error", dO), EO.removeEventListener("message", BO), OO.data.success ? LO(OO.data.decodedData) : zO({
                    message: OO.data.Rd
                  }), nO())
                };
              EO.addEventListener("error", dO), EO.addEventListener("message", BO), EO.postMessage({
                action: "setDefaultDecoderOptions",
                options: tO.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const HO = new Uint8Array(OO.byteLength);
              HO.set(new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength)), EO.postMessage({
                action: "decode",
                data: HO,
                caps: kO,
                options: yO
              }, [HO.buffer])
            }))
          }))
        }
        if (tO._DecoderModulePromise) {
          const kO = await tO._DecoderModulePromise;
          return tO.DefaultDecoderOptions.isDirty && (tO._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = tO.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((LO, zO) => {
            kO.decode(OO, EO, yO).then((OO => {
              LO(OO)
            })).catch((OO => {
              zO({
                message: OO
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(OO, yO, EO) {
        if ((OO.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, yO), EO && (EO.transcodedFormat = OO.transcodedFormat, EO.isInGammaSpace = OO.isInGammaSpace, EO.hasAlpha = OO.hasAlpha, EO.transcoderName = OO.transcoderName);
        let kO = !0;
        switch (OO.transcodedFormat) {
          case 32856:
            yO.type = 0, yO.format = 5;
            break;
          case 33321:
            yO.type = 0, yO.format = 6;
            break;
          case 33323:
            yO.type = 0, yO.format = 7;
            break;
          default:
            yO.format = OO.transcodedFormat, kO = !1
        }
        if (yO._gammaSpace = OO.isInGammaSpace, yO.generateMipMaps = OO.mipmaps.length > 1, yO.width = OO.mipmaps[0].width, yO.height = OO.mipmaps[0].height, OO.errors) throw new Error("KTX2 container - could not transcode the data. " + OO.errors);
        for (let LO = 0; LO < OO.mipmaps.length; ++LO) {
          const EO = OO.mipmaps[LO];
          if (!EO || !EO.data) throw new Error("KTX2 container - could not transcode one of the image");
          kO ? (yO.width = EO.width, yO.height = EO.height, this._engine._uploadDataToTextureDirectly(yO, EO.data, 0, LO, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(yO, OO.transcodedFormat, EO.width, EO.height, EO.data, 0, LO)
        }
        yO._extension = ".ktx2", yO.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(OO) {
        if (OO.byteLength >= 12) {
          const yO = new Uint8Array(OO.buffer, OO.byteOffset, 12);
          if (171 === yO[0] && 75 === yO[1] && 84 === yO[2] && 88 === yO[3] && 32 === yO[4] && 50 === yO[5] && 48 === yO[6] && 187 === yO[7] && 13 === yO[8] && 10 === yO[9] && 26 === yO[10] && 10 === yO[11]) return !0
        }
        return !1
      }
    }

    function gO(OO) {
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
    tO.URLConfig = {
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
    }, tO.DefaultNumWorkers = tO.GetDefaultNumWorkers(), tO.DefaultDecoderOptions = new class {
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
            transcodeFormat: [BO.BC1_RGB, BO.BC3_RGBA],
            yes: {
              transcodeFormat: BO.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = OO, OO
      }
    };
    class wO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(OO, yO, EO, kO) {
        if (Array.isArray(OO)) return;
        yO._invertVScale = !yO.invertY;
        const zO = yO.IU(),
          nO = new LO(OO, 6),
          dO = gO(nO.glInternalFormat);
        null !== dO ? (yO.format = dO, yO._useSRGBBuffer = zO._getUseSRGBBuffer(!0, !yO.generateMipMaps), yO._gammaSpace = !0) : yO.format = nO.glInternalFormat;
        const BO = nO.numberOfMipmapLevels > 1 && yO.generateMipMaps;
        zO._unpackFlipY(!0), nO.uploadLevels(yO, yO.generateMipMaps), yO.width = nO.pixelWidth, yO.height = nO.pixelHeight, zO._setCubeMapTextureParams(yO, BO, nO.numberOfMipmapLevels - 1), yO.isReady = !0, yO.onLoadedObservable.notifyObservers(yO), yO.onLoadedObservable.clear(), kO && kO()
      }
      loadData(OO, yO, EO, zO) {
        if (LO.IsValid(OO)) {
          yO._invertVScale = !yO.invertY;
          const kO = new LO(OO, 1),
            zO = gO(kO.glInternalFormat);
          null !== zO ? (yO.format = zO, yO._useSRGBBuffer = yO.IU()._getUseSRGBBuffer(!0, !yO.generateMipMaps), yO._gammaSpace = !0) : yO.format = kO.glInternalFormat, EO(kO.pixelWidth, kO.pixelHeight, yO.generateMipMaps, !0, (() => {
            kO.uploadLevels(yO, yO.generateMipMaps)
          }), kO.isInvalid)
        } else if (tO.IsValid(OO)) {
          new tO(yO.IU())._uploadAsync(OO, yO, zO).then((() => {
            EO(yO.width, yO.height, yO.generateMipMaps, !0, (() => {}), !1)
          }), (OO => {
            kO.e.Warn(`Failed to load KTX2 texture data: ${OO.message}`), EO(0, 0, !1, !1, (() => {}), !0)
          }))
        } else kO.e.Error("texture missing KTX identifier"), EO(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);