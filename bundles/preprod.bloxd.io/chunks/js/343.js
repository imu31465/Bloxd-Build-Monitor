export const id = 343;
export const ids = [343];
export const modules = {
  54014: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      _KTXTextureLoader: () => jx
    });
    var Kx = Hx(41392);
    class rx {
      constructor(xx, Ex) {
        if (this.data = xx, this.isInvalid = !1, !rx.IsValid(xx)) return this.isInvalid = !0, void Kx.d.Error("texture missing KTX identifier");
        const Hx = Uint32Array.BYTES_PER_ELEMENT,
          vx = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Hx),
          Bx = 67305985 === vx.getUint32(0, !0);
        return this.glType = vx.getUint32(1 * Hx, Bx), this.glTypeSize = vx.getUint32(2 * Hx, Bx), this.glFormat = vx.getUint32(3 * Hx, Bx), this.glInternalFormat = vx.getUint32(4 * Hx, Bx), this.glBaseInternalFormat = vx.getUint32(5 * Hx, Bx), this.pixelWidth = vx.getUint32(6 * Hx, Bx), this.pixelHeight = vx.getUint32(7 * Hx, Bx), this.pixelDepth = vx.getUint32(8 * Hx, Bx), this.numberOfArrayElements = vx.getUint32(9 * Hx, Bx), this.numberOfFaces = vx.getUint32(10 * Hx, Bx), this.numberOfMipmapLevels = vx.getUint32(11 * Hx, Bx), this.bytesOfKeyValueData = vx.getUint32(12 * Hx, Bx), 0 !== this.glType ? (Kx.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Kx.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Kx.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Ex ? (Kx.d.Error("number of faces expected" + Ex + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = rx.COMPRESSED_2D))
      }
      uploadLevels(xx, Ex) {
        switch (this.loadType) {
          case rx.COMPRESSED_2D:
            this._upload2DCompressedLevels(xx, Ex);
          case rx.TEX_2D:
          case rx.COMPRESSED_3D:
          case rx.TEX_3D:
        }
      }
      _upload2DCompressedLevels(xx, Ex) {
        let Hx = rx.HEADER_LEN + this.bytesOfKeyValueData,
          Kx = this.pixelWidth,
          vx = this.pixelHeight;
        const Bx = Ex ? this.numberOfMipmapLevels : 1;
        for (let rx = 0; rx < Bx; rx++) {
          const Ex = new Int32Array(this.data.buffer, this.data.byteOffset + Hx, 1)[0];
          Hx += 4;
          for (let Bx = 0; Bx < this.numberOfFaces; Bx++) {
            const ox = new Uint8Array(this.data.buffer, this.data.byteOffset + Hx, Ex);
            xx.bS()._uploadCompressedDataToTextureDirectly(xx, xx.format, Kx, vx, ox, Bx, rx), Hx += Ex, Hx += 3 - (Ex + 3) % 4
          }
          Kx = Math.max(1, .5 * Kx), vx = Math.max(1, .5 * vx)
        }
      }
      static IsValid(xx) {
        if (xx.byteLength >= 12) {
          const Ex = new Uint8Array(xx.buffer, xx.byteOffset, 12);
          if (171 === Ex[0] && 75 === Ex[1] && 84 === Ex[2] && 88 === Ex[3] && 32 === Ex[4] && 49 === Ex[5] && 49 === Ex[6] && 187 === Ex[7] && 13 === Ex[8] && 10 === Ex[9] && 26 === Ex[10] && 10 === Ex[11]) return !0
        }
        return !1
      }
    }
    rx.HEADER_LEN = 64, rx.COMPRESSED_2D = 0, rx.COMPRESSED_3D = 1, rx.TEX_2D = 2, rx.TEX_3D = 3;
    class vx {
      constructor(xx) {
        this._pendingActions = new Array, this._workerInfos = xx.map((xx => ({
          workerPromise: Promise.resolve(xx),
          idle: !0
        })))
      }
      dispose() {
        for (const xx of this._workerInfos) xx.workerPromise.then((xx => {
          xx.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(xx) {
        this._executeOnIdleWorker(xx) || this._pendingActions.push(xx)
      }
      _executeOnIdleWorker(xx) {
        for (const Ex of this._workerInfos)
          if (Ex.idle) return this._execute(Ex, xx), !0;
        return !1
      }
      _execute(xx, Ex) {
        xx.idle = !1, xx.workerPromise.then((Hx => {
          Ex(Hx, (() => {
            const Ex = this._pendingActions.shift();
            Ex ? this._execute(xx, Ex) : xx.idle = !0
          }))
        }))
      }
    }
    class Bx extends vx {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bx.DefaultOptions;
        super([]), this._maxWorkers = xx, this._createWorkerAsync = Ex, this._options = Hx
      }
      push(xx) {
        if (!this._executeOnIdleWorker(xx))
          if (this._workerInfos.length < this._maxWorkers) {
            const Ex = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Ex), this._execute(Ex, xx)
          } else this._pendingActions.push(xx)
      }
      _execute(xx, Ex) {
        xx.timeoutId && (clearTimeout(xx.timeoutId), delete xx.timeoutId), super._execute(xx, ((Hx, Kx) => {
          Ex(Hx, (() => {
            Kx(), xx.idle && (xx.timeoutId = setTimeout((() => {
              xx.workerPromise.then((xx => {
                xx.terminate()
              }));
              const Ex = this._workerInfos.indexOf(xx); - 1 !== Ex && this._workerInfos.splice(Ex, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Bx.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var ox, fx, cx, Tx = Hx(41636);

    function px(xx, Ex) {
      const Hx = Ex?.jsDecoderModule || KTX2DECODER;
      xx && (xx.wasmBaseUrl && (Hx.Transcoder.WasmBaseUrl = xx.wasmBaseUrl), xx.wasmUASTCToASTC && (Hx.LiteTranscoder_UASTC_ASTC.WasmModuleURL = xx.wasmUASTCToASTC), xx.wasmUASTCToBC7 && (Hx.LiteTranscoder_UASTC_BC7.WasmModuleURL = xx.wasmUASTCToBC7), xx.wasmUASTCToRGBA_UNORM && (Hx.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = xx.wasmUASTCToRGBA_UNORM), xx.wasmUASTCToRGBA_SRGB && (Hx.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = xx.wasmUASTCToRGBA_SRGB), xx.wasmUASTCToR8_UNORM && (Hx.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = xx.wasmUASTCToR8_UNORM), xx.wasmUASTCToRG8_UNORM && (Hx.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = xx.wasmUASTCToRG8_UNORM), xx.jsMSCTranscoder && (Hx.MSCTranscoder.JSModuleURL = xx.jsMSCTranscoder), xx.wasmMSCTranscoder && (Hx.MSCTranscoder.WasmModuleURL = xx.wasmMSCTranscoder), xx.wasmZSTDDecoder && (Hx.ZSTDDecoder.WasmModuleURL = xx.wasmZSTDDecoder)), Ex && (Ex.wasmUASTCToASTC && (Hx.LiteTranscoder_UASTC_ASTC.WasmBinary = Ex.wasmUASTCToASTC), Ex.wasmUASTCToBC7 && (Hx.LiteTranscoder_UASTC_BC7.WasmBinary = Ex.wasmUASTCToBC7), Ex.wasmUASTCToRGBA_UNORM && (Hx.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Ex.wasmUASTCToRGBA_UNORM), Ex.wasmUASTCToRGBA_SRGB && (Hx.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Ex.wasmUASTCToRGBA_SRGB), Ex.wasmUASTCToR8_UNORM && (Hx.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Ex.wasmUASTCToR8_UNORM), Ex.wasmUASTCToRG8_UNORM && (Hx.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Ex.wasmUASTCToRG8_UNORM), Ex.jsMSCTranscoder && (Hx.MSCTranscoder.JSModule = Ex.jsMSCTranscoder), Ex.wasmMSCTranscoder && (Hx.MSCTranscoder.WasmBinary = Ex.wasmMSCTranscoder), Ex.wasmZSTDDecoder && (Hx.ZSTDDecoder.WasmBinary = Ex.wasmZSTDDecoder))
    }

    function hx(xx) {
      let Ex;
      "undefined" === typeof xx && "undefined" !== typeof KTX2DECODER && (xx = KTX2DECODER), onmessage = Hx => {
        if (Hx.data) switch (Hx.data.action) {
          case "init": {
            const Kx = Hx.data.urls;
            Kx && (Kx.jsDecoderModule && "undefined" === typeof xx && (importScripts(Kx.jsDecoderModule), xx = KTX2DECODER), px(Kx)), Hx.data.wasmBinaries && px(void 0, {
              ...Hx.data.wasmBinaries,
              jsDecoderModule: xx
            }), Ex = new xx.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            xx.KTX2Decoder.DefaultDecoderOptions = Hx.data.options;
            break;
          case "decode":
            Ex.decode(Hx.data.data, Hx.data.caps, Hx.data.options).then((xx => {
              const Ex = [];
              for (let Hx = 0; Hx < xx.mipmaps.length; ++Hx) {
                const Kx = xx.mipmaps[Hx];
                Kx && Kx.data && Ex.push(Kx.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: xx
              }, Ex)
            })).catch((xx => {
              postMessage({
                action: "decoded",
                success: !1,
                TT: xx
              })
            }))
        }
      }
    }! function(xx) {
      xx[xx.ETC1S = 0] = "ETC1S", xx[xx.UASTC4x4 = 1] = "UASTC4x4", xx[xx.RGBA32 = 2] = "RGBA32"
    }(ox || (ox = {})),
    function(xx) {
      xx[xx.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", xx[xx.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", xx[xx.BC7_RGBA = 1] = "BC7_RGBA", xx[xx.BC3_RGBA = 2] = "BC3_RGBA", xx[xx.BC1_RGB = 3] = "BC1_RGB", xx[xx.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", xx[xx.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", xx[xx.ETC2_RGBA = 6] = "ETC2_RGBA", xx[xx.ETC1_RGB = 7] = "ETC1_RGB", xx[xx.RGBA32 = 8] = "RGBA32", xx[xx.R8 = 9] = "R8", xx[xx.RG8 = 10] = "RG8"
    }(fx || (fx = {})),
    function(xx) {
      xx[xx.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", xx[xx.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", xx[xx.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", xx[xx.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", xx[xx.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", xx[xx.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", xx[xx.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", xx[xx.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", xx[xx.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", xx[xx.RGBA8Format = 32856] = "RGBA8Format", xx[xx.R8Format = 33321] = "R8Format", xx[xx.RG8Format = 33323] = "RG8Format"
    }(cx || (cx = {}));
    class Px {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(xx) {
        if (Px._WorkerPoolPromise || Px._DecoderModulePromise) return;
        const Ex = {
          wasmBaseUrl: Tx.e.ScriptBaseUrl,
          jsDecoderModule: Tx.e.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Tx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Tx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Tx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Tx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Tx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Tx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Tx.e.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Tx.e.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Tx.e.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        xx && "function" === typeof Worker && "undefined" !== typeof URL ? Px._WorkerPoolPromise = new Promise((Hx => {
          const Kx = `${px}(${hx})()`,
            rx = URL.createObjectURL(new Blob([Kx], {
              type: "application/javascript"
            }));
          Hx(new Bx(xx, (async () => await async function(xx, Ex, Hx) {
            return await new Promise(((Kx, rx) => {
              const vx = Ex => {
                  xx.removeEventListener("error", vx), xx.removeEventListener("message", Bx), rx(Ex)
                },
                Bx = Ex => {
                  "init" === Ex.data.action && (xx.removeEventListener("error", vx), xx.removeEventListener("message", Bx), Kx(xx))
                };
              xx.addEventListener("error", vx), xx.addEventListener("message", Bx), xx.postMessage({
                action: "init",
                urls: Hx,
                wasmBinaries: Ex
              })
            }))
          }(new Worker(rx), void 0, Ex))))
        })) : "undefined" === typeof Px._KTX2DecoderModule ? Px._DecoderModulePromise = Tx.e.LoadBabylonScriptAsync(Ex.jsDecoderModule).then((() => (Px._KTX2DecoderModule = KTX2DECODER, Px._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Px._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, px(Ex, Px._KTX2DecoderModule), new Px._KTX2DecoderModule.KTX2Decoder))) : (Px._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Px._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Px._DecoderModulePromise = Promise.resolve(new Px._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px.DefaultNumWorkers;
        this._engine = xx;
        const Hx = "object" === typeof Ex && Ex.workerPool || Px.WorkerPool;
        if (Hx) Px._WorkerPoolPromise = Promise.resolve(Hx);
        else {
          "object" === typeof Ex ? Px._KTX2DecoderModule = Ex?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Px._KTX2DecoderModule = KTX2DECODER);
          const xx = "number" === typeof Ex ? Ex : Ex.numWorkers ?? Px.DefaultNumWorkers;
          Px._Initialize(xx)
        }
      }
      async _uploadAsync(xx, Ex, Hx) {
        const Kx = await this._decodeAsync(xx, Hx);
        this._createTexture(Kx, Ex, Hx)
      }
      async _decodeAsync(xx, Ex) {
        const Hx = this._engine.getCaps(),
          Kx = {
            astc: !!Hx.astc,
            bptc: !!Hx.bptc,
            s3tc: !!Hx.s3tc,
            pvrtc: !!Hx.pvrtc,
            etc2: !!Hx.etc2,
            etc1: !!Hx.etc1
          };
        if (Px._WorkerPoolPromise) {
          const Hx = await Px._WorkerPoolPromise;
          return await new Promise(((rx, vx) => {
            Hx.push(((Hx, Bx) => {
              const ox = xx => {
                  Hx.removeEventListener("error", ox), Hx.removeEventListener("message", fx), vx(xx), Bx()
                },
                fx = xx => {
                  "decoded" === xx.data.action && (Hx.removeEventListener("error", ox), Hx.removeEventListener("message", fx), xx.data.success ? rx(xx.data.decodedData) : vx({
                    message: xx.data.TT
                  }), Bx())
                };
              Hx.addEventListener("error", ox), Hx.addEventListener("message", fx), Hx.postMessage({
                action: "setDefaultDecoderOptions",
                options: Px.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const cx = new Uint8Array(xx.byteLength);
              cx.set(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength)), Hx.postMessage({
                action: "decode",
                data: cx,
                caps: Kx,
                options: Ex
              }, [cx.buffer])
            }))
          }))
        }
        if (Px._DecoderModulePromise) {
          const Kx = await Px._DecoderModulePromise;
          return Px.DefaultDecoderOptions.isDirty && (Px._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Px.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((rx, vx) => {
            Kx.decode(xx, Hx, Ex).then((xx => {
              rx(xx)
            })).catch((xx => {
              vx({
                message: xx
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(xx, Ex, Hx) {
        if ((xx.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Ex), Hx && (Hx.transcodedFormat = xx.transcodedFormat, Hx.isInGammaSpace = xx.isInGammaSpace, Hx.hasAlpha = xx.hasAlpha, Hx.transcoderName = xx.transcoderName);
        let Kx = !0;
        switch (xx.transcodedFormat) {
          case 32856:
            Ex.type = 0, Ex.format = 5;
            break;
          case 33321:
            Ex.type = 0, Ex.format = 6;
            break;
          case 33323:
            Ex.type = 0, Ex.format = 7;
            break;
          default:
            Ex.format = xx.transcodedFormat, Kx = !1
        }
        if (Ex._gammaSpace = xx.isInGammaSpace, Ex.generateMipMaps = xx.mipmaps.length > 1, Ex.width = xx.mipmaps[0].width, Ex.height = xx.mipmaps[0].height, xx.errors) throw new Error("KTX2 container - could not transcode the data. " + xx.errors);
        for (let rx = 0; rx < xx.mipmaps.length; ++rx) {
          const Hx = xx.mipmaps[rx];
          if (!Hx || !Hx.data) throw new Error("KTX2 container - could not transcode one of the image");
          Kx ? (Ex.width = Hx.width, Ex.height = Hx.height, this._engine._uploadDataToTextureDirectly(Ex, Hx.data, 0, rx, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Ex, xx.transcodedFormat, Hx.width, Hx.height, Hx.data, 0, rx)
        }
        Ex._extension = ".ktx2", Ex.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(xx) {
        if (xx.byteLength >= 12) {
          const Ex = new Uint8Array(xx.buffer, xx.byteOffset, 12);
          if (171 === Ex[0] && 75 === Ex[1] && 84 === Ex[2] && 88 === Ex[3] && 32 === Ex[4] && 50 === Ex[5] && 48 === Ex[6] && 187 === Ex[7] && 13 === Ex[8] && 10 === Ex[9] && 26 === Ex[10] && 10 === Ex[11]) return !0
        }
        return !1
      }
    }

    function Zx(xx) {
      switch (xx) {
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
    Px.URLConfig = {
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
    }, Px.DefaultNumWorkers = Px.GetDefaultNumWorkers(), Px.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(xx) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== xx && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = xx, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(xx) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== xx && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = xx, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(xx) {
        this._forceRGBA !== xx && (this._forceRGBA = xx, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(xx) {
        this._forceR8 !== xx && (this._forceR8 = xx, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(xx) {
        this._forceRG8 !== xx && (this._forceRG8 = xx, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(xx) {
        this._bypassTranscoders !== xx && (this._bypassTranscoders = xx, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const xx = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (xx.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (xx.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (xx.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (xx.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (xx.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (xx.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [fx.BC1_RGB, fx.BC3_RGBA],
            yes: {
              transcodeFormat: fx.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = xx, xx
      }
    };
    class jx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, Ex, Hx, Kx) {
        if (Array.isArray(xx)) return;
        Ex._invertVScale = !Ex.invertY;
        const vx = Ex.bS(),
          Bx = new rx(xx, 6),
          ox = Zx(Bx.glInternalFormat);
        null !== ox ? (Ex.format = ox, Ex._useSRGBBuffer = vx._getUseSRGBBuffer(!0, !Ex.generateMipMaps), Ex._gammaSpace = !0) : Ex.format = Bx.glInternalFormat;
        const fx = Bx.numberOfMipmapLevels > 1 && Ex.generateMipMaps;
        vx._unpackFlipY(!0), Bx.uploadLevels(Ex, Ex.generateMipMaps), Ex.width = Bx.pixelWidth, Ex.height = Bx.pixelHeight, vx._setCubeMapTextureParams(Ex, fx, Bx.numberOfMipmapLevels - 1), Ex.isReady = !0, Ex.onLoadedObservable.notifyObservers(Ex), Ex.onLoadedObservable.clear(), Kx && Kx()
      }
      loadData(xx, Ex, Hx, vx) {
        if (rx.IsValid(xx)) {
          Ex._invertVScale = !Ex.invertY;
          const Kx = new rx(xx, 1),
            vx = Zx(Kx.glInternalFormat);
          null !== vx ? (Ex.format = vx, Ex._useSRGBBuffer = Ex.bS()._getUseSRGBBuffer(!0, !Ex.generateMipMaps), Ex._gammaSpace = !0) : Ex.format = Kx.glInternalFormat, Hx(Kx.pixelWidth, Kx.pixelHeight, Ex.generateMipMaps, !0, (() => {
            Kx.uploadLevels(Ex, Ex.generateMipMaps)
          }), Kx.isInvalid)
        } else if (Px.IsValid(xx)) {
          new Px(Ex.bS())._uploadAsync(xx, Ex, vx).then((() => {
            Hx(Ex.width, Ex.height, Ex.generateMipMaps, !0, (() => {}), !1)
          }), (xx => {
            Kx.d.Warn(`Failed to load KTX2 texture data: ${xx.message}`), Hx(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Kx.d.Error("texture missing KTX identifier"), Hx(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);