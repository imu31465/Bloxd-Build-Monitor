export const id = 637;
export const ids = [637];
export const modules = {
  55234: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      _KTXTextureLoader: () => Ix
    });
    var rx = Ox(41066);
    class Kx {
      constructor(xx, Hx) {
        if (this.data = xx, this.isInvalid = !1, !Kx.IsValid(xx)) return this.isInvalid = !0, void rx.d.Error("texture missing KTX identifier");
        const Ox = Uint32Array.BYTES_PER_ELEMENT,
          hx = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Ox),
          cx = 67305985 === hx.getUint32(0, !0);
        return this.glType = hx.getUint32(1 * Ox, cx), this.glTypeSize = hx.getUint32(2 * Ox, cx), this.glFormat = hx.getUint32(3 * Ox, cx), this.glInternalFormat = hx.getUint32(4 * Ox, cx), this.glBaseInternalFormat = hx.getUint32(5 * Ox, cx), this.pixelWidth = hx.getUint32(6 * Ox, cx), this.pixelHeight = hx.getUint32(7 * Ox, cx), this.pixelDepth = hx.getUint32(8 * Ox, cx), this.numberOfArrayElements = hx.getUint32(9 * Ox, cx), this.numberOfFaces = hx.getUint32(10 * Ox, cx), this.numberOfMipmapLevels = hx.getUint32(11 * Ox, cx), this.bytesOfKeyValueData = hx.getUint32(12 * Ox, cx), 0 !== this.glType ? (rx.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (rx.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (rx.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Hx ? (rx.d.Error("number of faces expected" + Hx + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Kx.COMPRESSED_2D))
      }
      uploadLevels(xx, Hx) {
        switch (this.loadType) {
          case Kx.COMPRESSED_2D:
            this._upload2DCompressedLevels(xx, Hx);
          case Kx.TEX_2D:
          case Kx.COMPRESSED_3D:
          case Kx.TEX_3D:
        }
      }
      _upload2DCompressedLevels(xx, Hx) {
        let Ox = Kx.HEADER_LEN + this.bytesOfKeyValueData,
          rx = this.pixelWidth,
          hx = this.pixelHeight;
        const cx = Hx ? this.numberOfMipmapLevels : 1;
        for (let Kx = 0; Kx < cx; Kx++) {
          const Hx = new Int32Array(this.data.buffer, this.data.byteOffset + Ox, 1)[0];
          Ox += 4;
          for (let cx = 0; cx < this.numberOfFaces; cx++) {
            const Jx = new Uint8Array(this.data.buffer, this.data.byteOffset + Ox, Hx);
            xx.rj()._uploadCompressedDataToTextureDirectly(xx, xx.format, rx, hx, Jx, cx, Kx), Ox += Hx, Ox += 3 - (Hx + 3) % 4
          }
          rx = Math.max(1, .5 * rx), hx = Math.max(1, .5 * hx)
        }
      }
      static IsValid(xx) {
        if (xx.byteLength >= 12) {
          const Hx = new Uint8Array(xx.buffer, xx.byteOffset, 12);
          if (171 === Hx[0] && 75 === Hx[1] && 84 === Hx[2] && 88 === Hx[3] && 32 === Hx[4] && 49 === Hx[5] && 49 === Hx[6] && 187 === Hx[7] && 13 === Hx[8] && 10 === Hx[9] && 26 === Hx[10] && 10 === Hx[11]) return !0
        }
        return !1
      }
    }
    Kx.HEADER_LEN = 64, Kx.COMPRESSED_2D = 0, Kx.COMPRESSED_3D = 1, Kx.TEX_2D = 2, Kx.TEX_3D = 3;
    var hx, cx, Jx, tx = Ox(55238),
      Sx = Ox(42853);

    function Dx(xx, Hx) {
      const Ox = Hx?.jsDecoderModule || KTX2DECODER;
      xx && (xx.wasmBaseUrl && (Ox.Transcoder.WasmBaseUrl = xx.wasmBaseUrl), xx.wasmUASTCToASTC && (Ox.LiteTranscoder_UASTC_ASTC.WasmModuleURL = xx.wasmUASTCToASTC), xx.wasmUASTCToBC7 && (Ox.LiteTranscoder_UASTC_BC7.WasmModuleURL = xx.wasmUASTCToBC7), xx.wasmUASTCToRGBA_UNORM && (Ox.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = xx.wasmUASTCToRGBA_UNORM), xx.wasmUASTCToRGBA_SRGB && (Ox.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = xx.wasmUASTCToRGBA_SRGB), xx.wasmUASTCToR8_UNORM && (Ox.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = xx.wasmUASTCToR8_UNORM), xx.wasmUASTCToRG8_UNORM && (Ox.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = xx.wasmUASTCToRG8_UNORM), xx.jsMSCTranscoder && (Ox.MSCTranscoder.JSModuleURL = xx.jsMSCTranscoder), xx.wasmMSCTranscoder && (Ox.MSCTranscoder.WasmModuleURL = xx.wasmMSCTranscoder), xx.wasmZSTDDecoder && (Ox.ZSTDDecoder.WasmModuleURL = xx.wasmZSTDDecoder)), Hx && (Hx.wasmUASTCToASTC && (Ox.LiteTranscoder_UASTC_ASTC.WasmBinary = Hx.wasmUASTCToASTC), Hx.wasmUASTCToBC7 && (Ox.LiteTranscoder_UASTC_BC7.WasmBinary = Hx.wasmUASTCToBC7), Hx.wasmUASTCToRGBA_UNORM && (Ox.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Hx.wasmUASTCToRGBA_UNORM), Hx.wasmUASTCToRGBA_SRGB && (Ox.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Hx.wasmUASTCToRGBA_SRGB), Hx.wasmUASTCToR8_UNORM && (Ox.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Hx.wasmUASTCToR8_UNORM), Hx.wasmUASTCToRG8_UNORM && (Ox.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Hx.wasmUASTCToRG8_UNORM), Hx.jsMSCTranscoder && (Ox.MSCTranscoder.JSModule = Hx.jsMSCTranscoder), Hx.wasmMSCTranscoder && (Ox.MSCTranscoder.WasmBinary = Hx.wasmMSCTranscoder), Hx.wasmZSTDDecoder && (Ox.ZSTDDecoder.WasmBinary = Hx.wasmZSTDDecoder))
    }

    function ox(xx) {
      let Hx;
      "undefined" === typeof xx && "undefined" !== typeof KTX2DECODER && (xx = KTX2DECODER), onmessage = Ox => {
        if (Ox.data) switch (Ox.data.action) {
          case "init": {
            const rx = Ox.data.urls;
            rx && (rx.jsDecoderModule && "undefined" === typeof xx && (importScripts(rx.jsDecoderModule), xx = KTX2DECODER), Dx(rx)), Ox.data.wasmBinaries && Dx(void 0, {
              ...Ox.data.wasmBinaries,
              jsDecoderModule: xx
            }), Hx = new xx.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            xx.KTX2Decoder.DefaultDecoderOptions = Ox.data.options;
            break;
          case "decode":
            Hx.decode(Ox.data.data, Ox.data.caps, Ox.data.options).then((xx => {
              const Hx = [];
              for (let Ox = 0; Ox < xx.mipmaps.length; ++Ox) {
                const rx = xx.mipmaps[Ox];
                rx && rx.data && Hx.push(rx.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: xx
              }, Hx)
            })).catch((xx => {
              postMessage({
                action: "decoded",
                success: !1,
                Uc: xx
              })
            }))
        }
      }
    }! function(xx) {
      xx[xx.ETC1S = 0] = "ETC1S", xx[xx.UASTC4x4 = 1] = "UASTC4x4", xx[xx.RGBA32 = 2] = "RGBA32"
    }(hx || (hx = {})),
    function(xx) {
      xx[xx.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", xx[xx.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", xx[xx.BC7_RGBA = 1] = "BC7_RGBA", xx[xx.BC3_RGBA = 2] = "BC3_RGBA", xx[xx.BC1_RGB = 3] = "BC1_RGB", xx[xx.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", xx[xx.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", xx[xx.ETC2_RGBA = 6] = "ETC2_RGBA", xx[xx.ETC1_RGB = 7] = "ETC1_RGB", xx[xx.RGBA32 = 8] = "RGBA32", xx[xx.R8 = 9] = "R8", xx[xx.RG8 = 10] = "RG8"
    }(cx || (cx = {})),
    function(xx) {
      xx[xx.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", xx[xx.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", xx[xx.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", xx[xx.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", xx[xx.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", xx[xx.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", xx[xx.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", xx[xx.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", xx[xx.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", xx[xx.RGBA8Format = 32856] = "RGBA8Format", xx[xx.R8Format = 33321] = "R8Format", xx[xx.RG8Format = 33323] = "RG8Format"
    }(Jx || (Jx = {}));
    class ix {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(xx) {
        if (ix._WorkerPoolPromise || ix._DecoderModulePromise) return;
        const Hx = {
          wasmBaseUrl: Sx.h.ScriptBaseUrl,
          jsDecoderModule: Sx.h.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Sx.h.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        xx && "function" === typeof Worker && "undefined" !== typeof URL ? ix._WorkerPoolPromise = new Promise((Ox => {
          const rx = `${Dx}(${ox})()`,
            Kx = URL.createObjectURL(new Blob([rx], {
              type: "application/javascript"
            }));
          Ox(new tx.b(xx, (async () => await async function(xx, Hx, Ox) {
            return await new Promise(((rx, Kx) => {
              const hx = Hx => {
                  xx.removeEventListener("error", hx), xx.removeEventListener("message", cx), Kx(Hx)
                },
                cx = Hx => {
                  "init" === Hx.data.action && (xx.removeEventListener("error", hx), xx.removeEventListener("message", cx), rx(xx))
                };
              xx.addEventListener("error", hx), xx.addEventListener("message", cx), xx.postMessage({
                action: "init",
                urls: Ox,
                wasmBinaries: Hx
              })
            }))
          }(new Worker(Kx), void 0, Hx))))
        })) : "undefined" === typeof ix._KTX2DecoderModule ? ix._DecoderModulePromise = Sx.h.LoadBabylonScriptAsync(Hx.jsDecoderModule).then((() => (ix._KTX2DecoderModule = KTX2DECODER, ix._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, ix._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Dx(Hx, ix._KTX2DecoderModule), new ix._KTX2DecoderModule.KTX2Decoder))) : (ix._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, ix._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, ix._DecoderModulePromise = Promise.resolve(new ix._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ix.DefaultNumWorkers;
        this._engine = xx;
        const Ox = "object" === typeof Hx && Hx.workerPool || ix.WorkerPool;
        if (Ox) ix._WorkerPoolPromise = Promise.resolve(Ox);
        else {
          "object" === typeof Hx ? ix._KTX2DecoderModule = Hx?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (ix._KTX2DecoderModule = KTX2DECODER);
          const xx = "number" === typeof Hx ? Hx : Hx.numWorkers ?? ix.DefaultNumWorkers;
          ix._Initialize(xx)
        }
      }
      async _uploadAsync(xx, Hx, Ox) {
        const rx = await this._decodeAsync(xx, Ox);
        this._createTexture(rx, Hx, Ox)
      }
      async _decodeAsync(xx, Hx) {
        const Ox = this._engine.getCaps(),
          rx = {
            astc: !!Ox.astc,
            bptc: !!Ox.bptc,
            s3tc: !!Ox.s3tc,
            pvrtc: !!Ox.pvrtc,
            etc2: !!Ox.etc2,
            etc1: !!Ox.etc1
          };
        if (ix._WorkerPoolPromise) {
          const Ox = await ix._WorkerPoolPromise;
          return await new Promise(((Kx, hx) => {
            Ox.push(((Ox, cx) => {
              const Jx = xx => {
                  Ox.removeEventListener("error", Jx), Ox.removeEventListener("message", tx), hx(xx), cx()
                },
                tx = xx => {
                  "decoded" === xx.data.action && (Ox.removeEventListener("error", Jx), Ox.removeEventListener("message", tx), xx.data.success ? Kx(xx.data.decodedData) : hx({
                    message: xx.data.Uc
                  }), cx())
                };
              Ox.addEventListener("error", Jx), Ox.addEventListener("message", tx), Ox.postMessage({
                action: "setDefaultDecoderOptions",
                options: ix.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Sx = new Uint8Array(xx.byteLength);
              Sx.set(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength)), Ox.postMessage({
                action: "decode",
                data: Sx,
                caps: rx,
                options: Hx
              }, [Sx.buffer])
            }))
          }))
        }
        if (ix._DecoderModulePromise) {
          const rx = await ix._DecoderModulePromise;
          return ix.DefaultDecoderOptions.isDirty && (ix._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = ix.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Kx, hx) => {
            rx.decode(xx, Ox, Hx).then((xx => {
              Kx(xx)
            })).catch((xx => {
              hx({
                message: xx
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(xx, Hx, Ox) {
        if ((xx.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Hx), Ox && (Ox.transcodedFormat = xx.transcodedFormat, Ox.isInGammaSpace = xx.isInGammaSpace, Ox.hasAlpha = xx.hasAlpha, Ox.transcoderName = xx.transcoderName);
        let rx = !0;
        switch (xx.transcodedFormat) {
          case 32856:
            Hx.type = 0, Hx.format = 5;
            break;
          case 33321:
            Hx.type = 0, Hx.format = 6;
            break;
          case 33323:
            Hx.type = 0, Hx.format = 7;
            break;
          default:
            Hx.format = xx.transcodedFormat, rx = !1
        }
        if (Hx._gammaSpace = xx.isInGammaSpace, Hx.generateMipMaps = xx.mipmaps.length > 1, Hx.width = xx.mipmaps[0].width, Hx.height = xx.mipmaps[0].height, xx.errors) throw new Error("KTX2 container - could not transcode the data. " + xx.errors);
        for (let Kx = 0; Kx < xx.mipmaps.length; ++Kx) {
          const Ox = xx.mipmaps[Kx];
          if (!Ox || !Ox.data) throw new Error("KTX2 container - could not transcode one of the image");
          rx ? (Hx.width = Ox.width, Hx.height = Ox.height, this._engine._uploadDataToTextureDirectly(Hx, Ox.data, 0, Kx, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Hx, xx.transcodedFormat, Ox.width, Ox.height, Ox.data, 0, Kx)
        }
        Hx._extension = ".ktx2", Hx.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(xx) {
        if (xx.byteLength >= 12) {
          const Hx = new Uint8Array(xx.buffer, xx.byteOffset, 12);
          if (171 === Hx[0] && 75 === Hx[1] && 84 === Hx[2] && 88 === Hx[3] && 32 === Hx[4] && 50 === Hx[5] && 48 === Hx[6] && 187 === Hx[7] && 13 === Hx[8] && 10 === Hx[9] && 26 === Hx[10] && 10 === Hx[11]) return !0
        }
        return !1
      }
    }

    function Xx(xx) {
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
    ix.URLConfig = {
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
    }, ix.DefaultNumWorkers = ix.GetDefaultNumWorkers(), ix.DefaultDecoderOptions = new class {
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
            transcodeFormat: [cx.BC1_RGB, cx.BC3_RGBA],
            yes: {
              transcodeFormat: cx.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = xx, xx
      }
    };
    class Ix {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, Hx, Ox, rx) {
        if (Array.isArray(xx)) return;
        Hx._invertVScale = !Hx.invertY;
        const hx = Hx.rj(),
          cx = new Kx(xx, 6),
          Jx = Xx(cx.glInternalFormat);
        null !== Jx ? (Hx.format = Jx, Hx._useSRGBBuffer = hx._getUseSRGBBuffer(!0, !Hx.generateMipMaps), Hx._gammaSpace = !0) : Hx.format = cx.glInternalFormat;
        const tx = cx.numberOfMipmapLevels > 1 && Hx.generateMipMaps;
        hx._unpackFlipY(!0), cx.uploadLevels(Hx, Hx.generateMipMaps), Hx.width = cx.pixelWidth, Hx.height = cx.pixelHeight, hx._setCubeMapTextureParams(Hx, tx, cx.numberOfMipmapLevels - 1), Hx.isReady = !0, Hx.onLoadedObservable.notifyObservers(Hx), Hx.onLoadedObservable.clear(), rx && rx()
      }
      loadData(xx, Hx, Ox, hx) {
        if (Kx.IsValid(xx)) {
          Hx._invertVScale = !Hx.invertY;
          const rx = new Kx(xx, 1),
            hx = Xx(rx.glInternalFormat);
          null !== hx ? (Hx.format = hx, Hx._useSRGBBuffer = Hx.rj()._getUseSRGBBuffer(!0, !Hx.generateMipMaps), Hx._gammaSpace = !0) : Hx.format = rx.glInternalFormat, Ox(rx.pixelWidth, rx.pixelHeight, Hx.generateMipMaps, !0, (() => {
            rx.uploadLevels(Hx, Hx.generateMipMaps)
          }), rx.isInvalid)
        } else if (ix.IsValid(xx)) {
          new ix(Hx.rj())._uploadAsync(xx, Hx, hx).then((() => {
            Ox(Hx.width, Hx.height, Hx.generateMipMaps, !0, (() => {}), !1)
          }), (xx => {
            rx.d.Warn(`Failed to load KTX2 texture data: ${xx.message}`), Ox(0, 0, !1, !1, (() => {}), !0)
          }))
        } else rx.d.Error("texture missing KTX identifier"), Ox(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  55238: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    class rx {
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
        for (const Hx of this._workerInfos)
          if (Hx.idle) return this._execute(Hx, xx), !0;
        return !1
      }
      _execute(xx, Hx) {
        xx.idle = !1, xx.workerPromise.then((Ox => {
          Hx(Ox, (() => {
            const Hx = this._pendingActions.shift();
            Hx ? this._execute(xx, Hx) : xx.idle = !0
          }))
        }))
      }
    }
    class Kx extends rx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx.DefaultOptions;
        super([]), this._maxWorkers = xx, this._createWorkerAsync = Hx, this._options = Ox
      }
      push(xx) {
        if (!this._executeOnIdleWorker(xx))
          if (this._workerInfos.length < this._maxWorkers) {
            const Hx = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Hx), this._execute(Hx, xx)
          } else this._pendingActions.push(xx)
      }
      _execute(xx, Hx) {
        xx.timeoutId && (clearTimeout(xx.timeoutId), delete xx.timeoutId), super._execute(xx, ((Ox, rx) => {
          Hx(Ox, (() => {
            rx(), xx.idle && (xx.timeoutId = setTimeout((() => {
              xx.workerPromise.then((xx => {
                xx.terminate()
              }));
              const Hx = this._workerInfos.indexOf(xx); - 1 !== Hx && this._workerInfos.splice(Hx, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Kx.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);