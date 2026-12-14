export const id = 352;
export const ids = [352];
export const modules = {
  53967: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      _KTXTextureLoader: () => FT
    });
    var dT = NT(41165);
    class yT {
      constructor(TT, wT) {
        if (this.data = TT, this.isInvalid = !1, !yT.IsValid(TT)) return this.isInvalid = !0, void dT.b.Error("texture missing KTX identifier");
        const NT = Uint32Array.BYTES_PER_ELEMENT,
          rT = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * NT),
          xT = 67305985 === rT.getUint32(0, !0);
        return this.glType = rT.getUint32(1 * NT, xT), this.glTypeSize = rT.getUint32(2 * NT, xT), this.glFormat = rT.getUint32(3 * NT, xT), this.glInternalFormat = rT.getUint32(4 * NT, xT), this.glBaseInternalFormat = rT.getUint32(5 * NT, xT), this.pixelWidth = rT.getUint32(6 * NT, xT), this.pixelHeight = rT.getUint32(7 * NT, xT), this.pixelDepth = rT.getUint32(8 * NT, xT), this.numberOfArrayElements = rT.getUint32(9 * NT, xT), this.numberOfFaces = rT.getUint32(10 * NT, xT), this.numberOfMipmapLevels = rT.getUint32(11 * NT, xT), this.bytesOfKeyValueData = rT.getUint32(12 * NT, xT), 0 !== this.glType ? (dT.b.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (dT.b.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (dT.b.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== wT ? (dT.b.Error("number of faces expected" + wT + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = yT.COMPRESSED_2D))
      }
      uploadLevels(TT, wT) {
        switch (this.loadType) {
          case yT.COMPRESSED_2D:
            this._upload2DCompressedLevels(TT, wT);
          case yT.TEX_2D:
          case yT.COMPRESSED_3D:
          case yT.TEX_3D:
        }
      }
      _upload2DCompressedLevels(TT, wT) {
        let NT = yT.HEADER_LEN + this.bytesOfKeyValueData,
          dT = this.pixelWidth,
          rT = this.pixelHeight;
        const xT = wT ? this.numberOfMipmapLevels : 1;
        for (let yT = 0; yT < xT; yT++) {
          const wT = new Int32Array(this.data.buffer, this.data.byteOffset + NT, 1)[0];
          NT += 4;
          for (let xT = 0; xT < this.numberOfFaces; xT++) {
            const YT = new Uint8Array(this.data.buffer, this.data.byteOffset + NT, wT);
            TT.bS()._uploadCompressedDataToTextureDirectly(TT, TT.format, dT, rT, YT, xT, yT), NT += wT, NT += 3 - (wT + 3) % 4
          }
          dT = Math.max(1, .5 * dT), rT = Math.max(1, .5 * rT)
        }
      }
      static IsValid(TT) {
        if (TT.byteLength >= 12) {
          const wT = new Uint8Array(TT.buffer, TT.byteOffset, 12);
          if (171 === wT[0] && 75 === wT[1] && 84 === wT[2] && 88 === wT[3] && 32 === wT[4] && 49 === wT[5] && 49 === wT[6] && 187 === wT[7] && 13 === wT[8] && 10 === wT[9] && 26 === wT[10] && 10 === wT[11]) return !0
        }
        return !1
      }
    }
    yT.HEADER_LEN = 64, yT.COMPRESSED_2D = 0, yT.COMPRESSED_3D = 1, yT.TEX_2D = 2, yT.TEX_3D = 3;
    class rT {
      constructor(TT) {
        this._pendingActions = new Array, this._workerInfos = TT.map((TT => ({
          workerPromise: Promise.resolve(TT),
          idle: !0
        })))
      }
      dispose() {
        for (const TT of this._workerInfos) TT.workerPromise.then((TT => {
          TT.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(TT) {
        this._executeOnIdleWorker(TT) || this._pendingActions.push(TT)
      }
      _executeOnIdleWorker(TT) {
        for (const wT of this._workerInfos)
          if (wT.idle) return this._execute(wT, TT), !0;
        return !1
      }
      _execute(TT, wT) {
        TT.idle = !1, TT.workerPromise.then((NT => {
          wT(NT, (() => {
            const wT = this._pendingActions.shift();
            wT ? this._execute(TT, wT) : TT.idle = !0
          }))
        }))
      }
    }
    class xT extends rT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xT.DefaultOptions;
        super([]), this._maxWorkers = TT, this._createWorkerAsync = wT, this._options = NT
      }
      push(TT) {
        if (!this._executeOnIdleWorker(TT))
          if (this._workerInfos.length < this._maxWorkers) {
            const wT = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(wT), this._execute(wT, TT)
          } else this._pendingActions.push(TT)
      }
      _execute(TT, wT) {
        TT.timeoutId && (clearTimeout(TT.timeoutId), delete TT.timeoutId), super._execute(TT, ((NT, dT) => {
          wT(NT, (() => {
            dT(), TT.idle && (TT.timeoutId = setTimeout((() => {
              TT.workerPromise.then((TT => {
                TT.terminate()
              }));
              const wT = this._workerInfos.indexOf(TT); - 1 !== wT && this._workerInfos.splice(wT, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    xT.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var YT, GT, oT, VT = NT(41408);

    function hT(TT, wT) {
      const NT = wT?.jsDecoderModule || KTX2DECODER;
      TT && (TT.wasmBaseUrl && (NT.Transcoder.WasmBaseUrl = TT.wasmBaseUrl), TT.wasmUASTCToASTC && (NT.LiteTranscoder_UASTC_ASTC.WasmModuleURL = TT.wasmUASTCToASTC), TT.wasmUASTCToBC7 && (NT.LiteTranscoder_UASTC_BC7.WasmModuleURL = TT.wasmUASTCToBC7), TT.wasmUASTCToRGBA_UNORM && (NT.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = TT.wasmUASTCToRGBA_UNORM), TT.wasmUASTCToRGBA_SRGB && (NT.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = TT.wasmUASTCToRGBA_SRGB), TT.wasmUASTCToR8_UNORM && (NT.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = TT.wasmUASTCToR8_UNORM), TT.wasmUASTCToRG8_UNORM && (NT.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = TT.wasmUASTCToRG8_UNORM), TT.jsMSCTranscoder && (NT.MSCTranscoder.JSModuleURL = TT.jsMSCTranscoder), TT.wasmMSCTranscoder && (NT.MSCTranscoder.WasmModuleURL = TT.wasmMSCTranscoder), TT.wasmZSTDDecoder && (NT.ZSTDDecoder.WasmModuleURL = TT.wasmZSTDDecoder)), wT && (wT.wasmUASTCToASTC && (NT.LiteTranscoder_UASTC_ASTC.WasmBinary = wT.wasmUASTCToASTC), wT.wasmUASTCToBC7 && (NT.LiteTranscoder_UASTC_BC7.WasmBinary = wT.wasmUASTCToBC7), wT.wasmUASTCToRGBA_UNORM && (NT.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = wT.wasmUASTCToRGBA_UNORM), wT.wasmUASTCToRGBA_SRGB && (NT.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = wT.wasmUASTCToRGBA_SRGB), wT.wasmUASTCToR8_UNORM && (NT.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = wT.wasmUASTCToR8_UNORM), wT.wasmUASTCToRG8_UNORM && (NT.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = wT.wasmUASTCToRG8_UNORM), wT.jsMSCTranscoder && (NT.MSCTranscoder.JSModule = wT.jsMSCTranscoder), wT.wasmMSCTranscoder && (NT.MSCTranscoder.WasmBinary = wT.wasmMSCTranscoder), wT.wasmZSTDDecoder && (NT.ZSTDDecoder.WasmBinary = wT.wasmZSTDDecoder))
    }

    function mT(TT) {
      let wT;
      "undefined" === typeof TT && "undefined" !== typeof KTX2DECODER && (TT = KTX2DECODER), onmessage = NT => {
        if (NT.data) switch (NT.data.action) {
          case "init": {
            const dT = NT.data.urls;
            dT && (dT.jsDecoderModule && "undefined" === typeof TT && (importScripts(dT.jsDecoderModule), TT = KTX2DECODER), hT(dT)), NT.data.wasmBinaries && hT(void 0, {
              ...NT.data.wasmBinaries,
              jsDecoderModule: TT
            }), wT = new TT.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            TT.KTX2Decoder.DefaultDecoderOptions = NT.data.options;
            break;
          case "decode":
            wT.decode(NT.data.data, NT.data.caps, NT.data.options).then((TT => {
              const wT = [];
              for (let NT = 0; NT < TT.mipmaps.length; ++NT) {
                const dT = TT.mipmaps[NT];
                dT && dT.data && wT.push(dT.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: TT
              }, wT)
            })).catch((TT => {
              postMessage({
                action: "decoded",
                success: !1,
                BV: TT
              })
            }))
        }
      }
    }! function(TT) {
      TT[TT.ETC1S = 0] = "ETC1S", TT[TT.UASTC4x4 = 1] = "UASTC4x4", TT[TT.RGBA32 = 2] = "RGBA32"
    }(YT || (YT = {})),
    function(TT) {
      TT[TT.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", TT[TT.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", TT[TT.BC7_RGBA = 1] = "BC7_RGBA", TT[TT.BC3_RGBA = 2] = "BC3_RGBA", TT[TT.BC1_RGB = 3] = "BC1_RGB", TT[TT.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", TT[TT.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", TT[TT.ETC2_RGBA = 6] = "ETC2_RGBA", TT[TT.ETC1_RGB = 7] = "ETC1_RGB", TT[TT.RGBA32 = 8] = "RGBA32", TT[TT.R8 = 9] = "R8", TT[TT.RG8 = 10] = "RG8"
    }(GT || (GT = {})),
    function(TT) {
      TT[TT.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", TT[TT.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", TT[TT.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", TT[TT.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", TT[TT.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", TT[TT.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", TT[TT.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", TT[TT.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", TT[TT.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", TT[TT.RGBA8Format = 32856] = "RGBA8Format", TT[TT.R8Format = 33321] = "R8Format", TT[TT.RG8Format = 33323] = "RG8Format"
    }(oT || (oT = {}));
    class WT {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(TT) {
        if (WT._WorkerPoolPromise || WT._DecoderModulePromise) return;
        const wT = {
          wasmBaseUrl: VT.e.ScriptBaseUrl,
          jsDecoderModule: VT.e.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: VT.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: VT.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: VT.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: VT.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: VT.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: VT.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: VT.e.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: VT.e.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: VT.e.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        TT && "function" === typeof Worker && "undefined" !== typeof URL ? WT._WorkerPoolPromise = new Promise((NT => {
          const dT = `${hT}(${mT})()`,
            yT = URL.createObjectURL(new Blob([dT], {
              type: "application/javascript"
            }));
          NT(new xT(TT, (async () => await async function(TT, wT, NT) {
            return await new Promise(((dT, yT) => {
              const rT = wT => {
                  TT.removeEventListener("error", rT), TT.removeEventListener("message", xT), yT(wT)
                },
                xT = wT => {
                  "init" === wT.data.action && (TT.removeEventListener("error", rT), TT.removeEventListener("message", xT), dT(TT))
                };
              TT.addEventListener("error", rT), TT.addEventListener("message", xT), TT.postMessage({
                action: "init",
                urls: NT,
                wasmBinaries: wT
              })
            }))
          }(new Worker(yT), void 0, wT))))
        })) : "undefined" === typeof WT._KTX2DecoderModule ? WT._DecoderModulePromise = VT.e.LoadBabylonScriptAsync(wT.jsDecoderModule).then((() => (WT._KTX2DecoderModule = KTX2DECODER, WT._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, WT._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, hT(wT, WT._KTX2DecoderModule), new WT._KTX2DecoderModule.KTX2Decoder))) : (WT._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, WT._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, WT._DecoderModulePromise = Promise.resolve(new WT._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WT.DefaultNumWorkers;
        this._engine = TT;
        const NT = "object" === typeof wT && wT.workerPool || WT.WorkerPool;
        if (NT) WT._WorkerPoolPromise = Promise.resolve(NT);
        else {
          "object" === typeof wT ? WT._KTX2DecoderModule = wT?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (WT._KTX2DecoderModule = KTX2DECODER);
          const TT = "number" === typeof wT ? wT : wT.numWorkers ?? WT.DefaultNumWorkers;
          WT._Initialize(TT)
        }
      }
      async _uploadAsync(TT, wT, NT) {
        const dT = await this._decodeAsync(TT, NT);
        this._createTexture(dT, wT, NT)
      }
      async _decodeAsync(TT, wT) {
        const NT = this._engine.getCaps(),
          dT = {
            astc: !!NT.astc,
            bptc: !!NT.bptc,
            s3tc: !!NT.s3tc,
            pvrtc: !!NT.pvrtc,
            etc2: !!NT.etc2,
            etc1: !!NT.etc1
          };
        if (WT._WorkerPoolPromise) {
          const NT = await WT._WorkerPoolPromise;
          return await new Promise(((yT, rT) => {
            NT.push(((NT, xT) => {
              const YT = TT => {
                  NT.removeEventListener("error", YT), NT.removeEventListener("message", GT), rT(TT), xT()
                },
                GT = TT => {
                  "decoded" === TT.data.action && (NT.removeEventListener("error", YT), NT.removeEventListener("message", GT), TT.data.success ? yT(TT.data.decodedData) : rT({
                    message: TT.data.BV
                  }), xT())
                };
              NT.addEventListener("error", YT), NT.addEventListener("message", GT), NT.postMessage({
                action: "setDefaultDecoderOptions",
                options: WT.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const oT = new Uint8Array(TT.byteLength);
              oT.set(new Uint8Array(TT.buffer, TT.byteOffset, TT.byteLength)), NT.postMessage({
                action: "decode",
                data: oT,
                caps: dT,
                options: wT
              }, [oT.buffer])
            }))
          }))
        }
        if (WT._DecoderModulePromise) {
          const dT = await WT._DecoderModulePromise;
          return WT.DefaultDecoderOptions.isDirty && (WT._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = WT.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((yT, rT) => {
            dT.decode(TT, NT, wT).then((TT => {
              yT(TT)
            })).catch((TT => {
              rT({
                message: TT
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(TT, wT, NT) {
        if ((TT.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, wT), NT && (NT.transcodedFormat = TT.transcodedFormat, NT.isInGammaSpace = TT.isInGammaSpace, NT.hasAlpha = TT.hasAlpha, NT.transcoderName = TT.transcoderName);
        let dT = !0;
        switch (TT.transcodedFormat) {
          case 32856:
            wT.type = 0, wT.format = 5;
            break;
          case 33321:
            wT.type = 0, wT.format = 6;
            break;
          case 33323:
            wT.type = 0, wT.format = 7;
            break;
          default:
            wT.format = TT.transcodedFormat, dT = !1
        }
        if (wT._gammaSpace = TT.isInGammaSpace, wT.generateMipMaps = TT.mipmaps.length > 1, wT.width = TT.mipmaps[0].width, wT.height = TT.mipmaps[0].height, TT.errors) throw new Error("KTX2 container - could not transcode the data. " + TT.errors);
        for (let yT = 0; yT < TT.mipmaps.length; ++yT) {
          const NT = TT.mipmaps[yT];
          if (!NT || !NT.data) throw new Error("KTX2 container - could not transcode one of the image");
          dT ? (wT.width = NT.width, wT.height = NT.height, this._engine._uploadDataToTextureDirectly(wT, NT.data, 0, yT, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(wT, TT.transcodedFormat, NT.width, NT.height, NT.data, 0, yT)
        }
        wT._extension = ".ktx2", wT.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(TT) {
        if (TT.byteLength >= 12) {
          const wT = new Uint8Array(TT.buffer, TT.byteOffset, 12);
          if (171 === wT[0] && 75 === wT[1] && 84 === wT[2] && 88 === wT[3] && 32 === wT[4] && 50 === wT[5] && 48 === wT[6] && 187 === wT[7] && 13 === wT[8] && 10 === wT[9] && 26 === wT[10] && 10 === wT[11]) return !0
        }
        return !1
      }
    }

    function BT(TT) {
      switch (TT) {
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
    WT.URLConfig = {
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
    }, WT.DefaultNumWorkers = WT.GetDefaultNumWorkers(), WT.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(TT) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== TT && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = TT, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(TT) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== TT && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = TT, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(TT) {
        this._forceRGBA !== TT && (this._forceRGBA = TT, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(TT) {
        this._forceR8 !== TT && (this._forceR8 = TT, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(TT) {
        this._forceRG8 !== TT && (this._forceRG8 = TT, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(TT) {
        this._bypassTranscoders !== TT && (this._bypassTranscoders = TT, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const TT = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (TT.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (TT.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (TT.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (TT.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (TT.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (TT.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [GT.BC1_RGB, GT.BC3_RGBA],
            yes: {
              transcodeFormat: GT.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = TT, TT
      }
    };
    class FT {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(TT, wT, NT, dT) {
        if (Array.isArray(TT)) return;
        wT._invertVScale = !wT.invertY;
        const rT = wT.bS(),
          xT = new yT(TT, 6),
          YT = BT(xT.glInternalFormat);
        null !== YT ? (wT.format = YT, wT._useSRGBBuffer = rT._getUseSRGBBuffer(!0, !wT.generateMipMaps), wT._gammaSpace = !0) : wT.format = xT.glInternalFormat;
        const GT = xT.numberOfMipmapLevels > 1 && wT.generateMipMaps;
        rT._unpackFlipY(!0), xT.uploadLevels(wT, wT.generateMipMaps), wT.width = xT.pixelWidth, wT.height = xT.pixelHeight, rT._setCubeMapTextureParams(wT, GT, xT.numberOfMipmapLevels - 1), wT.isReady = !0, wT.onLoadedObservable.notifyObservers(wT), wT.onLoadedObservable.clear(), dT && dT()
      }
      loadData(TT, wT, NT, rT) {
        if (yT.IsValid(TT)) {
          wT._invertVScale = !wT.invertY;
          const dT = new yT(TT, 1),
            rT = BT(dT.glInternalFormat);
          null !== rT ? (wT.format = rT, wT._useSRGBBuffer = wT.bS()._getUseSRGBBuffer(!0, !wT.generateMipMaps), wT._gammaSpace = !0) : wT.format = dT.glInternalFormat, NT(dT.pixelWidth, dT.pixelHeight, wT.generateMipMaps, !0, (() => {
            dT.uploadLevels(wT, wT.generateMipMaps)
          }), dT.isInvalid)
        } else if (WT.IsValid(TT)) {
          new WT(wT.bS())._uploadAsync(TT, wT, rT).then((() => {
            NT(wT.width, wT.height, wT.generateMipMaps, !0, (() => {}), !1)
          }), (TT => {
            dT.b.Warn(`Failed to load KTX2 texture data: ${TT.message}`), NT(0, 0, !1, !1, (() => {}), !0)
          }))
        } else dT.b.Error("texture missing KTX identifier"), NT(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);