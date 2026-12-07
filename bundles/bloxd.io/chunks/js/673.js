export const id = 673;
export const ids = [673];
export const modules = {
  57278: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      _KTXTextureLoader: () => Nx
    });
    var Zx = gx(42401);
    class Px {
      constructor(xx, px) {
        if (this.data = xx, this.isInvalid = !1, !Px.IsValid(xx)) return this.isInvalid = !0, void Zx.c.Error("texture missing KTX identifier");
        const gx = Uint32Array.BYTES_PER_ELEMENT,
          Ux = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * gx),
          bx = 67305985 === Ux.getUint32(0, !0);
        return this.glType = Ux.getUint32(1 * gx, bx), this.glTypeSize = Ux.getUint32(2 * gx, bx), this.glFormat = Ux.getUint32(3 * gx, bx), this.glInternalFormat = Ux.getUint32(4 * gx, bx), this.glBaseInternalFormat = Ux.getUint32(5 * gx, bx), this.pixelWidth = Ux.getUint32(6 * gx, bx), this.pixelHeight = Ux.getUint32(7 * gx, bx), this.pixelDepth = Ux.getUint32(8 * gx, bx), this.numberOfArrayElements = Ux.getUint32(9 * gx, bx), this.numberOfFaces = Ux.getUint32(10 * gx, bx), this.numberOfMipmapLevels = Ux.getUint32(11 * gx, bx), this.bytesOfKeyValueData = Ux.getUint32(12 * gx, bx), 0 !== this.glType ? (Zx.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Zx.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Zx.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== px ? (Zx.c.Error("number of faces expected" + px + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Px.COMPRESSED_2D))
      }
      uploadLevels(xx, px) {
        switch (this.loadType) {
          case Px.COMPRESSED_2D:
            this._upload2DCompressedLevels(xx, px);
          case Px.TEX_2D:
          case Px.COMPRESSED_3D:
          case Px.TEX_3D:
        }
      }
      _upload2DCompressedLevels(xx, px) {
        let gx = Px.HEADER_LEN + this.bytesOfKeyValueData,
          Zx = this.pixelWidth,
          Ux = this.pixelHeight;
        const bx = px ? this.numberOfMipmapLevels : 1;
        for (let Px = 0; Px < bx; Px++) {
          const px = new Int32Array(this.data.buffer, this.data.byteOffset + gx, 1)[0];
          gx += 4;
          for (let bx = 0; bx < this.numberOfFaces; bx++) {
            const Fx = new Uint8Array(this.data.buffer, this.data.byteOffset + gx, px);
            xx.uN()._uploadCompressedDataToTextureDirectly(xx, xx.format, Zx, Ux, Fx, bx, Px), gx += px, gx += 3 - (px + 3) % 4
          }
          Zx = Math.max(1, .5 * Zx), Ux = Math.max(1, .5 * Ux)
        }
      }
      static IsValid(xx) {
        if (xx.byteLength >= 12) {
          const px = new Uint8Array(xx.buffer, xx.byteOffset, 12);
          if (171 === px[0] && 75 === px[1] && 84 === px[2] && 88 === px[3] && 32 === px[4] && 49 === px[5] && 49 === px[6] && 187 === px[7] && 13 === px[8] && 10 === px[9] && 26 === px[10] && 10 === px[11]) return !0
        }
        return !1
      }
    }
    Px.HEADER_LEN = 64, Px.COMPRESSED_2D = 0, Px.COMPRESSED_3D = 1, Px.TEX_2D = 2, Px.TEX_3D = 3;
    var Ux, bx, Fx, fx = gx(57285),
      zx = gx(44214);

    function kx(xx, px) {
      const gx = px?.jsDecoderModule || KTX2DECODER;
      xx && (xx.wasmBaseUrl && (gx.Transcoder.WasmBaseUrl = xx.wasmBaseUrl), xx.wasmUASTCToASTC && (gx.LiteTranscoder_UASTC_ASTC.WasmModuleURL = xx.wasmUASTCToASTC), xx.wasmUASTCToBC7 && (gx.LiteTranscoder_UASTC_BC7.WasmModuleURL = xx.wasmUASTCToBC7), xx.wasmUASTCToRGBA_UNORM && (gx.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = xx.wasmUASTCToRGBA_UNORM), xx.wasmUASTCToRGBA_SRGB && (gx.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = xx.wasmUASTCToRGBA_SRGB), xx.wasmUASTCToR8_UNORM && (gx.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = xx.wasmUASTCToR8_UNORM), xx.wasmUASTCToRG8_UNORM && (gx.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = xx.wasmUASTCToRG8_UNORM), xx.jsMSCTranscoder && (gx.MSCTranscoder.JSModuleURL = xx.jsMSCTranscoder), xx.wasmMSCTranscoder && (gx.MSCTranscoder.WasmModuleURL = xx.wasmMSCTranscoder), xx.wasmZSTDDecoder && (gx.ZSTDDecoder.WasmModuleURL = xx.wasmZSTDDecoder)), px && (px.wasmUASTCToASTC && (gx.LiteTranscoder_UASTC_ASTC.WasmBinary = px.wasmUASTCToASTC), px.wasmUASTCToBC7 && (gx.LiteTranscoder_UASTC_BC7.WasmBinary = px.wasmUASTCToBC7), px.wasmUASTCToRGBA_UNORM && (gx.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = px.wasmUASTCToRGBA_UNORM), px.wasmUASTCToRGBA_SRGB && (gx.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = px.wasmUASTCToRGBA_SRGB), px.wasmUASTCToR8_UNORM && (gx.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = px.wasmUASTCToR8_UNORM), px.wasmUASTCToRG8_UNORM && (gx.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = px.wasmUASTCToRG8_UNORM), px.jsMSCTranscoder && (gx.MSCTranscoder.JSModule = px.jsMSCTranscoder), px.wasmMSCTranscoder && (gx.MSCTranscoder.WasmBinary = px.wasmMSCTranscoder), px.wasmZSTDDecoder && (gx.ZSTDDecoder.WasmBinary = px.wasmZSTDDecoder))
    }

    function sx(xx) {
      let px;
      "undefined" === typeof xx && "undefined" !== typeof KTX2DECODER && (xx = KTX2DECODER), onmessage = gx => {
        if (gx.data) switch (gx.data.action) {
          case "init": {
            const Zx = gx.data.urls;
            Zx && (Zx.jsDecoderModule && "undefined" === typeof xx && (importScripts(Zx.jsDecoderModule), xx = KTX2DECODER), kx(Zx)), gx.data.wasmBinaries && kx(void 0, {
              ...gx.data.wasmBinaries,
              jsDecoderModule: xx
            }), px = new xx.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            xx.KTX2Decoder.DefaultDecoderOptions = gx.data.options;
            break;
          case "decode":
            px.decode(gx.data.data, gx.data.caps, gx.data.options).then((xx => {
              const px = [];
              for (let gx = 0; gx < xx.mipmaps.length; ++gx) {
                const Zx = xx.mipmaps[gx];
                Zx && Zx.data && px.push(Zx.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: xx
              }, px)
            })).catch((xx => {
              postMessage({
                action: "decoded",
                success: !1,
                vz: xx
              })
            }))
        }
      }
    }! function(xx) {
      xx[xx.ETC1S = 0] = "ETC1S", xx[xx.UASTC4x4 = 1] = "UASTC4x4", xx[xx.RGBA32 = 2] = "RGBA32"
    }(Ux || (Ux = {})),
    function(xx) {
      xx[xx.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", xx[xx.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", xx[xx.BC7_RGBA = 1] = "BC7_RGBA", xx[xx.BC3_RGBA = 2] = "BC3_RGBA", xx[xx.BC1_RGB = 3] = "BC1_RGB", xx[xx.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", xx[xx.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", xx[xx.ETC2_RGBA = 6] = "ETC2_RGBA", xx[xx.ETC1_RGB = 7] = "ETC1_RGB", xx[xx.RGBA32 = 8] = "RGBA32", xx[xx.R8 = 9] = "R8", xx[xx.RG8 = 10] = "RG8"
    }(bx || (bx = {})),
    function(xx) {
      xx[xx.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", xx[xx.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", xx[xx.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", xx[xx.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", xx[xx.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", xx[xx.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", xx[xx.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", xx[xx.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", xx[xx.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", xx[xx.RGBA8Format = 32856] = "RGBA8Format", xx[xx.R8Format = 33321] = "R8Format", xx[xx.RG8Format = 33323] = "RG8Format"
    }(Fx || (Fx = {}));
    class ax {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(xx) {
        if (ax._WorkerPoolPromise || ax._DecoderModulePromise) return;
        const px = {
          wasmBaseUrl: zx.e.ScriptBaseUrl,
          jsDecoderModule: zx.e.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: zx.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: zx.e.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: zx.e.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: zx.e.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        xx && "function" === typeof Worker && "undefined" !== typeof URL ? ax._WorkerPoolPromise = new Promise((gx => {
          const Zx = `${kx}(${sx})()`,
            Px = URL.createObjectURL(new Blob([Zx], {
              type: "application/javascript"
            }));
          gx(new fx.b(xx, (async () => await async function(xx, px, gx) {
            return await new Promise(((Zx, Px) => {
              const Ux = px => {
                  xx.removeEventListener("error", Ux), xx.removeEventListener("message", bx), Px(px)
                },
                bx = px => {
                  "init" === px.data.action && (xx.removeEventListener("error", Ux), xx.removeEventListener("message", bx), Zx(xx))
                };
              xx.addEventListener("error", Ux), xx.addEventListener("message", bx), xx.postMessage({
                action: "init",
                urls: gx,
                wasmBinaries: px
              })
            }))
          }(new Worker(Px), void 0, px))))
        })) : "undefined" === typeof ax._KTX2DecoderModule ? ax._DecoderModulePromise = zx.e.LoadBabylonScriptAsync(px.jsDecoderModule).then((() => (ax._KTX2DecoderModule = KTX2DECODER, ax._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, ax._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, kx(px, ax._KTX2DecoderModule), new ax._KTX2DecoderModule.KTX2Decoder))) : (ax._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, ax._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, ax._DecoderModulePromise = Promise.resolve(new ax._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ax.DefaultNumWorkers;
        this._engine = xx;
        const gx = "object" === typeof px && px.workerPool || ax.WorkerPool;
        if (gx) ax._WorkerPoolPromise = Promise.resolve(gx);
        else {
          "object" === typeof px ? ax._KTX2DecoderModule = px?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (ax._KTX2DecoderModule = KTX2DECODER);
          const xx = "number" === typeof px ? px : px.numWorkers ?? ax.DefaultNumWorkers;
          ax._Initialize(xx)
        }
      }
      async _uploadAsync(xx, px, gx) {
        const Zx = await this._decodeAsync(xx, gx);
        this._createTexture(Zx, px, gx)
      }
      async _decodeAsync(xx, px) {
        const gx = this._engine.getCaps(),
          Zx = {
            astc: !!gx.astc,
            bptc: !!gx.bptc,
            s3tc: !!gx.s3tc,
            pvrtc: !!gx.pvrtc,
            etc2: !!gx.etc2,
            etc1: !!gx.etc1
          };
        if (ax._WorkerPoolPromise) {
          const gx = await ax._WorkerPoolPromise;
          return await new Promise(((Px, Ux) => {
            gx.push(((gx, bx) => {
              const Fx = xx => {
                  gx.removeEventListener("error", Fx), gx.removeEventListener("message", fx), Ux(xx), bx()
                },
                fx = xx => {
                  "decoded" === xx.data.action && (gx.removeEventListener("error", Fx), gx.removeEventListener("message", fx), xx.data.success ? Px(xx.data.decodedData) : Ux({
                    message: xx.data.vz
                  }), bx())
                };
              gx.addEventListener("error", Fx), gx.addEventListener("message", fx), gx.postMessage({
                action: "setDefaultDecoderOptions",
                options: ax.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const zx = new Uint8Array(xx.byteLength);
              zx.set(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength)), gx.postMessage({
                action: "decode",
                data: zx,
                caps: Zx,
                options: px
              }, [zx.buffer])
            }))
          }))
        }
        if (ax._DecoderModulePromise) {
          const Zx = await ax._DecoderModulePromise;
          return ax.DefaultDecoderOptions.isDirty && (ax._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = ax.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Px, Ux) => {
            Zx.decode(xx, gx, px).then((xx => {
              Px(xx)
            })).catch((xx => {
              Ux({
                message: xx
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(xx, px, gx) {
        if ((xx.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, px), gx && (gx.transcodedFormat = xx.transcodedFormat, gx.isInGammaSpace = xx.isInGammaSpace, gx.hasAlpha = xx.hasAlpha, gx.transcoderName = xx.transcoderName);
        let Zx = !0;
        switch (xx.transcodedFormat) {
          case 32856:
            px.type = 0, px.format = 5;
            break;
          case 33321:
            px.type = 0, px.format = 6;
            break;
          case 33323:
            px.type = 0, px.format = 7;
            break;
          default:
            px.format = xx.transcodedFormat, Zx = !1
        }
        if (px._gammaSpace = xx.isInGammaSpace, px.generateMipMaps = xx.mipmaps.length > 1, px.width = xx.mipmaps[0].width, px.height = xx.mipmaps[0].height, xx.errors) throw new Error("KTX2 container - could not transcode the data. " + xx.errors);
        for (let Px = 0; Px < xx.mipmaps.length; ++Px) {
          const gx = xx.mipmaps[Px];
          if (!gx || !gx.data) throw new Error("KTX2 container - could not transcode one of the image");
          Zx ? (px.width = gx.width, px.height = gx.height, this._engine._uploadDataToTextureDirectly(px, gx.data, 0, Px, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(px, xx.transcodedFormat, gx.width, gx.height, gx.data, 0, Px)
        }
        px._extension = ".ktx2", px.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(xx) {
        if (xx.byteLength >= 12) {
          const px = new Uint8Array(xx.buffer, xx.byteOffset, 12);
          if (171 === px[0] && 75 === px[1] && 84 === px[2] && 88 === px[3] && 32 === px[4] && 50 === px[5] && 48 === px[6] && 187 === px[7] && 13 === px[8] && 10 === px[9] && 26 === px[10] && 10 === px[11]) return !0
        }
        return !1
      }
    }

    function wx(xx) {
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
    ax.URLConfig = {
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
    }, ax.DefaultNumWorkers = ax.GetDefaultNumWorkers(), ax.DefaultDecoderOptions = new class {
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
            transcodeFormat: [bx.BC1_RGB, bx.BC3_RGBA],
            yes: {
              transcodeFormat: bx.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = xx, xx
      }
    };
    class Nx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, px, gx, Zx) {
        if (Array.isArray(xx)) return;
        px._invertVScale = !px.invertY;
        const Ux = px.uN(),
          bx = new Px(xx, 6),
          Fx = wx(bx.glInternalFormat);
        null !== Fx ? (px.format = Fx, px._useSRGBBuffer = Ux._getUseSRGBBuffer(!0, !px.generateMipMaps), px._gammaSpace = !0) : px.format = bx.glInternalFormat;
        const fx = bx.numberOfMipmapLevels > 1 && px.generateMipMaps;
        Ux._unpackFlipY(!0), bx.uploadLevels(px, px.generateMipMaps), px.width = bx.pixelWidth, px.height = bx.pixelHeight, Ux._setCubeMapTextureParams(px, fx, bx.numberOfMipmapLevels - 1), px.isReady = !0, px.onLoadedObservable.notifyObservers(px), px.onLoadedObservable.clear(), Zx && Zx()
      }
      loadData(xx, px, gx, Ux) {
        if (Px.IsValid(xx)) {
          px._invertVScale = !px.invertY;
          const Zx = new Px(xx, 1),
            Ux = wx(Zx.glInternalFormat);
          null !== Ux ? (px.format = Ux, px._useSRGBBuffer = px.uN()._getUseSRGBBuffer(!0, !px.generateMipMaps), px._gammaSpace = !0) : px.format = Zx.glInternalFormat, gx(Zx.pixelWidth, Zx.pixelHeight, px.generateMipMaps, !0, (() => {
            Zx.uploadLevels(px, px.generateMipMaps)
          }), Zx.isInvalid)
        } else if (ax.IsValid(xx)) {
          new ax(px.uN())._uploadAsync(xx, px, Ux).then((() => {
            gx(px.width, px.height, px.generateMipMaps, !0, (() => {}), !1)
          }), (xx => {
            Zx.c.Warn(`Failed to load KTX2 texture data: ${xx.message}`), gx(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Zx.c.Error("texture missing KTX identifier"), gx(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  57285: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    class Zx {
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
        for (const px of this._workerInfos)
          if (px.idle) return this._execute(px, xx), !0;
        return !1
      }
      _execute(xx, px) {
        xx.idle = !1, xx.workerPromise.then((gx => {
          px(gx, (() => {
            const px = this._pendingActions.shift();
            px ? this._execute(xx, px) : xx.idle = !0
          }))
        }))
      }
    }
    class Px extends Zx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Px.DefaultOptions;
        super([]), this._maxWorkers = xx, this._createWorkerAsync = px, this._options = gx
      }
      push(xx) {
        if (!this._executeOnIdleWorker(xx))
          if (this._workerInfos.length < this._maxWorkers) {
            const px = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(px), this._execute(px, xx)
          } else this._pendingActions.push(xx)
      }
      _execute(xx, px) {
        xx.timeoutId && (clearTimeout(xx.timeoutId), delete xx.timeoutId), super._execute(xx, ((gx, Zx) => {
          px(gx, (() => {
            Zx(), xx.idle && (xx.timeoutId = setTimeout((() => {
              xx.workerPromise.then((xx => {
                xx.terminate()
              }));
              const px = this._workerInfos.indexOf(xx); - 1 !== px && this._workerInfos.splice(px, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Px.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);