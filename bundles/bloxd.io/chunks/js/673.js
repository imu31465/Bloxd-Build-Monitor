export const id = 673;
export const ids = [673];
export const modules = {
  57463: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      _KTXTextureLoader: () => Gb
    });
    var Yb = Qb(42366);
    class Vb {
      constructor(bb, Lb) {
        if (this.data = bb, this.isInvalid = !1, !Vb.IsValid(bb)) return this.isInvalid = !0, void Yb.d.Error("texture missing KTX identifier");
        const Qb = Uint32Array.BYTES_PER_ELEMENT,
          Hb = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Qb),
          Sb = 67305985 === Hb.getUint32(0, !0);
        return this.glType = Hb.getUint32(1 * Qb, Sb), this.glTypeSize = Hb.getUint32(2 * Qb, Sb), this.glFormat = Hb.getUint32(3 * Qb, Sb), this.glInternalFormat = Hb.getUint32(4 * Qb, Sb), this.glBaseInternalFormat = Hb.getUint32(5 * Qb, Sb), this.pixelWidth = Hb.getUint32(6 * Qb, Sb), this.pixelHeight = Hb.getUint32(7 * Qb, Sb), this.pixelDepth = Hb.getUint32(8 * Qb, Sb), this.numberOfArrayElements = Hb.getUint32(9 * Qb, Sb), this.numberOfFaces = Hb.getUint32(10 * Qb, Sb), this.numberOfMipmapLevels = Hb.getUint32(11 * Qb, Sb), this.bytesOfKeyValueData = Hb.getUint32(12 * Qb, Sb), 0 !== this.glType ? (Yb.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Yb.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Yb.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Lb ? (Yb.d.Error("number of faces expected" + Lb + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Vb.COMPRESSED_2D))
      }
      uploadLevels(bb, Lb) {
        switch (this.loadType) {
          case Vb.COMPRESSED_2D:
            this._upload2DCompressedLevels(bb, Lb);
          case Vb.TEX_2D:
          case Vb.COMPRESSED_3D:
          case Vb.TEX_3D:
        }
      }
      _upload2DCompressedLevels(bb, Lb) {
        let Qb = Vb.HEADER_LEN + this.bytesOfKeyValueData,
          Yb = this.pixelWidth,
          Hb = this.pixelHeight;
        const Sb = Lb ? this.numberOfMipmapLevels : 1;
        for (let Vb = 0; Vb < Sb; Vb++) {
          const Lb = new Int32Array(this.data.buffer, this.data.byteOffset + Qb, 1)[0];
          Qb += 4;
          for (let Sb = 0; Sb < this.numberOfFaces; Sb++) {
            const rb = new Uint8Array(this.data.buffer, this.data.byteOffset + Qb, Lb);
            bb.MG()._uploadCompressedDataToTextureDirectly(bb, bb.format, Yb, Hb, rb, Sb, Vb), Qb += Lb, Qb += 3 - (Lb + 3) % 4
          }
          Yb = Math.max(1, .5 * Yb), Hb = Math.max(1, .5 * Hb)
        }
      }
      static IsValid(bb) {
        if (bb.byteLength >= 12) {
          const Lb = new Uint8Array(bb.buffer, bb.byteOffset, 12);
          if (171 === Lb[0] && 75 === Lb[1] && 84 === Lb[2] && 88 === Lb[3] && 32 === Lb[4] && 49 === Lb[5] && 49 === Lb[6] && 187 === Lb[7] && 13 === Lb[8] && 10 === Lb[9] && 26 === Lb[10] && 10 === Lb[11]) return !0
        }
        return !1
      }
    }
    Vb.HEADER_LEN = 64, Vb.COMPRESSED_2D = 0, Vb.COMPRESSED_3D = 1, Vb.TEX_2D = 2, Vb.TEX_3D = 3;
    var Hb, Sb, rb, fb = Qb(57466),
      mb = Qb(44290);

    function Ab(bb, Lb) {
      const Qb = Lb?.jsDecoderModule || KTX2DECODER;
      bb && (bb.wasmBaseUrl && (Qb.Transcoder.WasmBaseUrl = bb.wasmBaseUrl), bb.wasmUASTCToASTC && (Qb.LiteTranscoder_UASTC_ASTC.WasmModuleURL = bb.wasmUASTCToASTC), bb.wasmUASTCToBC7 && (Qb.LiteTranscoder_UASTC_BC7.WasmModuleURL = bb.wasmUASTCToBC7), bb.wasmUASTCToRGBA_UNORM && (Qb.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = bb.wasmUASTCToRGBA_UNORM), bb.wasmUASTCToRGBA_SRGB && (Qb.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = bb.wasmUASTCToRGBA_SRGB), bb.wasmUASTCToR8_UNORM && (Qb.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = bb.wasmUASTCToR8_UNORM), bb.wasmUASTCToRG8_UNORM && (Qb.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = bb.wasmUASTCToRG8_UNORM), bb.jsMSCTranscoder && (Qb.MSCTranscoder.JSModuleURL = bb.jsMSCTranscoder), bb.wasmMSCTranscoder && (Qb.MSCTranscoder.WasmModuleURL = bb.wasmMSCTranscoder), bb.wasmZSTDDecoder && (Qb.ZSTDDecoder.WasmModuleURL = bb.wasmZSTDDecoder)), Lb && (Lb.wasmUASTCToASTC && (Qb.LiteTranscoder_UASTC_ASTC.WasmBinary = Lb.wasmUASTCToASTC), Lb.wasmUASTCToBC7 && (Qb.LiteTranscoder_UASTC_BC7.WasmBinary = Lb.wasmUASTCToBC7), Lb.wasmUASTCToRGBA_UNORM && (Qb.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Lb.wasmUASTCToRGBA_UNORM), Lb.wasmUASTCToRGBA_SRGB && (Qb.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Lb.wasmUASTCToRGBA_SRGB), Lb.wasmUASTCToR8_UNORM && (Qb.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Lb.wasmUASTCToR8_UNORM), Lb.wasmUASTCToRG8_UNORM && (Qb.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Lb.wasmUASTCToRG8_UNORM), Lb.jsMSCTranscoder && (Qb.MSCTranscoder.JSModule = Lb.jsMSCTranscoder), Lb.wasmMSCTranscoder && (Qb.MSCTranscoder.WasmBinary = Lb.wasmMSCTranscoder), Lb.wasmZSTDDecoder && (Qb.ZSTDDecoder.WasmBinary = Lb.wasmZSTDDecoder))
    }

    function Fb(bb) {
      let Lb;
      "undefined" === typeof bb && "undefined" !== typeof KTX2DECODER && (bb = KTX2DECODER), onmessage = Qb => {
        if (Qb.data) switch (Qb.data.action) {
          case "init": {
            const Yb = Qb.data.urls;
            Yb && (Yb.jsDecoderModule && "undefined" === typeof bb && (importScripts(Yb.jsDecoderModule), bb = KTX2DECODER), Ab(Yb)), Qb.data.wasmBinaries && Ab(void 0, {
              ...Qb.data.wasmBinaries,
              jsDecoderModule: bb
            }), Lb = new bb.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            bb.KTX2Decoder.DefaultDecoderOptions = Qb.data.options;
            break;
          case "decode":
            Lb.decode(Qb.data.data, Qb.data.caps, Qb.data.options).then((bb => {
              const Lb = [];
              for (let Qb = 0; Qb < bb.mipmaps.length; ++Qb) {
                const Yb = bb.mipmaps[Qb];
                Yb && Yb.data && Lb.push(Yb.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: bb
              }, Lb)
            })).catch((bb => {
              postMessage({
                action: "decoded",
                success: !1,
                Nm: bb
              })
            }))
        }
      }
    }! function(bb) {
      bb[bb.ETC1S = 0] = "ETC1S", bb[bb.UASTC4x4 = 1] = "UASTC4x4", bb[bb.RGBA32 = 2] = "RGBA32"
    }(Hb || (Hb = {})),
    function(bb) {
      bb[bb.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", bb[bb.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", bb[bb.BC7_RGBA = 1] = "BC7_RGBA", bb[bb.BC3_RGBA = 2] = "BC3_RGBA", bb[bb.BC1_RGB = 3] = "BC1_RGB", bb[bb.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", bb[bb.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", bb[bb.ETC2_RGBA = 6] = "ETC2_RGBA", bb[bb.ETC1_RGB = 7] = "ETC1_RGB", bb[bb.RGBA32 = 8] = "RGBA32", bb[bb.R8 = 9] = "R8", bb[bb.RG8 = 10] = "RG8"
    }(Sb || (Sb = {})),
    function(bb) {
      bb[bb.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", bb[bb.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", bb[bb.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", bb[bb.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", bb[bb.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", bb[bb.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", bb[bb.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", bb[bb.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", bb[bb.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", bb[bb.RGBA8Format = 32856] = "RGBA8Format", bb[bb.R8Format = 33321] = "R8Format", bb[bb.RG8Format = 33323] = "RG8Format"
    }(rb || (rb = {}));
    class wb {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(bb) {
        if (wb._WorkerPoolPromise || wb._DecoderModulePromise) return;
        const Lb = {
          wasmBaseUrl: mb.g.ScriptBaseUrl,
          jsDecoderModule: mb.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: mb.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: mb.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: mb.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: mb.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        bb && "function" === typeof Worker && "undefined" !== typeof URL ? wb._WorkerPoolPromise = new Promise((Qb => {
          const Yb = `${Ab}(${Fb})()`,
            Vb = URL.createObjectURL(new Blob([Yb], {
              type: "application/javascript"
            }));
          Qb(new fb.b(bb, (async () => await async function(bb, Lb, Qb) {
            return await new Promise(((Yb, Vb) => {
              const Hb = Lb => {
                  bb.removeEventListener("error", Hb), bb.removeEventListener("message", Sb), Vb(Lb)
                },
                Sb = Lb => {
                  "init" === Lb.data.action && (bb.removeEventListener("error", Hb), bb.removeEventListener("message", Sb), Yb(bb))
                };
              bb.addEventListener("error", Hb), bb.addEventListener("message", Sb), bb.postMessage({
                action: "init",
                urls: Qb,
                wasmBinaries: Lb
              })
            }))
          }(new Worker(Vb), void 0, Lb))))
        })) : "undefined" === typeof wb._KTX2DecoderModule ? wb._DecoderModulePromise = mb.g.LoadBabylonScriptAsync(Lb.jsDecoderModule).then((() => (wb._KTX2DecoderModule = KTX2DECODER, wb._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, wb._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Ab(Lb, wb._KTX2DecoderModule), new wb._KTX2DecoderModule.KTX2Decoder))) : (wb._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, wb._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, wb._DecoderModulePromise = Promise.resolve(new wb._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wb.DefaultNumWorkers;
        this._engine = bb;
        const Qb = "object" === typeof Lb && Lb.workerPool || wb.WorkerPool;
        if (Qb) wb._WorkerPoolPromise = Promise.resolve(Qb);
        else {
          "object" === typeof Lb ? wb._KTX2DecoderModule = Lb?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (wb._KTX2DecoderModule = KTX2DECODER);
          const bb = "number" === typeof Lb ? Lb : Lb.numWorkers ?? wb.DefaultNumWorkers;
          wb._Initialize(bb)
        }
      }
      async _uploadAsync(bb, Lb, Qb) {
        const Yb = await this._decodeAsync(bb, Qb);
        this._createTexture(Yb, Lb, Qb)
      }
      async _decodeAsync(bb, Lb) {
        const Qb = this._engine.getCaps(),
          Yb = {
            astc: !!Qb.astc,
            bptc: !!Qb.bptc,
            s3tc: !!Qb.s3tc,
            pvrtc: !!Qb.pvrtc,
            etc2: !!Qb.etc2,
            etc1: !!Qb.etc1
          };
        if (wb._WorkerPoolPromise) {
          const Qb = await wb._WorkerPoolPromise;
          return await new Promise(((Vb, Hb) => {
            Qb.push(((Qb, Sb) => {
              const rb = bb => {
                  Qb.removeEventListener("error", rb), Qb.removeEventListener("message", fb), Hb(bb), Sb()
                },
                fb = bb => {
                  "decoded" === bb.data.action && (Qb.removeEventListener("error", rb), Qb.removeEventListener("message", fb), bb.data.success ? Vb(bb.data.decodedData) : Hb({
                    message: bb.data.Nm
                  }), Sb())
                };
              Qb.addEventListener("error", rb), Qb.addEventListener("message", fb), Qb.postMessage({
                action: "setDefaultDecoderOptions",
                options: wb.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const mb = new Uint8Array(bb.byteLength);
              mb.set(new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength)), Qb.postMessage({
                action: "decode",
                data: mb,
                caps: Yb,
                options: Lb
              }, [mb.buffer])
            }))
          }))
        }
        if (wb._DecoderModulePromise) {
          const Yb = await wb._DecoderModulePromise;
          return wb.DefaultDecoderOptions.isDirty && (wb._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = wb.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Vb, Hb) => {
            Yb.decode(bb, Qb, Lb).then((bb => {
              Vb(bb)
            })).catch((bb => {
              Hb({
                message: bb
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(bb, Lb, Qb) {
        if ((bb.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Lb), Qb && (Qb.transcodedFormat = bb.transcodedFormat, Qb.isInGammaSpace = bb.isInGammaSpace, Qb.hasAlpha = bb.hasAlpha, Qb.transcoderName = bb.transcoderName);
        let Yb = !0;
        switch (bb.transcodedFormat) {
          case 32856:
            Lb.type = 0, Lb.format = 5;
            break;
          case 33321:
            Lb.type = 0, Lb.format = 6;
            break;
          case 33323:
            Lb.type = 0, Lb.format = 7;
            break;
          default:
            Lb.format = bb.transcodedFormat, Yb = !1
        }
        if (Lb._gammaSpace = bb.isInGammaSpace, Lb.generateMipMaps = bb.mipmaps.length > 1, Lb.width = bb.mipmaps[0].width, Lb.height = bb.mipmaps[0].height, bb.errors) throw new Error("KTX2 container - could not transcode the data. " + bb.errors);
        for (let Vb = 0; Vb < bb.mipmaps.length; ++Vb) {
          const Qb = bb.mipmaps[Vb];
          if (!Qb || !Qb.data) throw new Error("KTX2 container - could not transcode one of the image");
          Yb ? (Lb.width = Qb.width, Lb.height = Qb.height, this._engine._uploadDataToTextureDirectly(Lb, Qb.data, 0, Vb, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Lb, bb.transcodedFormat, Qb.width, Qb.height, Qb.data, 0, Vb)
        }
        Lb._extension = ".ktx2", Lb.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(bb) {
        if (bb.byteLength >= 12) {
          const Lb = new Uint8Array(bb.buffer, bb.byteOffset, 12);
          if (171 === Lb[0] && 75 === Lb[1] && 84 === Lb[2] && 88 === Lb[3] && 32 === Lb[4] && 50 === Lb[5] && 48 === Lb[6] && 187 === Lb[7] && 13 === Lb[8] && 10 === Lb[9] && 26 === Lb[10] && 10 === Lb[11]) return !0
        }
        return !1
      }
    }

    function Xb(bb) {
      switch (bb) {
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
    wb.URLConfig = {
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
    }, wb.DefaultNumWorkers = wb.GetDefaultNumWorkers(), wb.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(bb) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== bb && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = bb, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(bb) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== bb && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = bb, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(bb) {
        this._forceRGBA !== bb && (this._forceRGBA = bb, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(bb) {
        this._forceR8 !== bb && (this._forceR8 = bb, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(bb) {
        this._forceRG8 !== bb && (this._forceRG8 = bb, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(bb) {
        this._bypassTranscoders !== bb && (this._bypassTranscoders = bb, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const bb = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (bb.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (bb.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (bb.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (bb.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (bb.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (bb.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [Sb.BC1_RGB, Sb.BC3_RGBA],
            yes: {
              transcodeFormat: Sb.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = bb, bb
      }
    };
    class Gb {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(bb, Lb, Qb, Yb) {
        if (Array.isArray(bb)) return;
        Lb._invertVScale = !Lb.invertY;
        const Hb = Lb.MG(),
          Sb = new Vb(bb, 6),
          rb = Xb(Sb.glInternalFormat);
        null !== rb ? (Lb.format = rb, Lb._useSRGBBuffer = Hb._getUseSRGBBuffer(!0, !Lb.generateMipMaps), Lb._gammaSpace = !0) : Lb.format = Sb.glInternalFormat;
        const fb = Sb.numberOfMipmapLevels > 1 && Lb.generateMipMaps;
        Hb._unpackFlipY(!0), Sb.uploadLevels(Lb, Lb.generateMipMaps), Lb.width = Sb.pixelWidth, Lb.height = Sb.pixelHeight, Hb._setCubeMapTextureParams(Lb, fb, Sb.numberOfMipmapLevels - 1), Lb.isReady = !0, Lb.onLoadedObservable.notifyObservers(Lb), Lb.onLoadedObservable.clear(), Yb && Yb()
      }
      loadData(bb, Lb, Qb, Hb) {
        if (Vb.IsValid(bb)) {
          Lb._invertVScale = !Lb.invertY;
          const Yb = new Vb(bb, 1),
            Hb = Xb(Yb.glInternalFormat);
          null !== Hb ? (Lb.format = Hb, Lb._useSRGBBuffer = Lb.MG()._getUseSRGBBuffer(!0, !Lb.generateMipMaps), Lb._gammaSpace = !0) : Lb.format = Yb.glInternalFormat, Qb(Yb.pixelWidth, Yb.pixelHeight, Lb.generateMipMaps, !0, (() => {
            Yb.uploadLevels(Lb, Lb.generateMipMaps)
          }), Yb.isInvalid)
        } else if (wb.IsValid(bb)) {
          new wb(Lb.MG())._uploadAsync(bb, Lb, Hb).then((() => {
            Qb(Lb.width, Lb.height, Lb.generateMipMaps, !0, (() => {}), !1)
          }), (bb => {
            Yb.d.Warn(`Failed to load KTX2 texture data: ${bb.message}`), Qb(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Yb.d.Error("texture missing KTX identifier"), Qb(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  57466: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    class Yb {
      constructor(bb) {
        this._pendingActions = new Array, this._workerInfos = bb.map((bb => ({
          workerPromise: Promise.resolve(bb),
          idle: !0
        })))
      }
      dispose() {
        for (const bb of this._workerInfos) bb.workerPromise.then((bb => {
          bb.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(bb) {
        this._executeOnIdleWorker(bb) || this._pendingActions.push(bb)
      }
      _executeOnIdleWorker(bb) {
        for (const Lb of this._workerInfos)
          if (Lb.idle) return this._execute(Lb, bb), !0;
        return !1
      }
      _execute(bb, Lb) {
        bb.idle = !1, bb.workerPromise.then((Qb => {
          Lb(Qb, (() => {
            const Lb = this._pendingActions.shift();
            Lb ? this._execute(bb, Lb) : bb.idle = !0
          }))
        }))
      }
    }
    class Vb extends Yb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb.DefaultOptions;
        super([]), this._maxWorkers = bb, this._createWorkerAsync = Lb, this._options = Qb
      }
      push(bb) {
        if (!this._executeOnIdleWorker(bb))
          if (this._workerInfos.length < this._maxWorkers) {
            const Lb = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Lb), this._execute(Lb, bb)
          } else this._pendingActions.push(bb)
      }
      _execute(bb, Lb) {
        bb.timeoutId && (clearTimeout(bb.timeoutId), delete bb.timeoutId), super._execute(bb, ((Qb, Yb) => {
          Lb(Qb, (() => {
            Yb(), bb.idle && (bb.timeoutId = setTimeout((() => {
              bb.workerPromise.then((bb => {
                bb.terminate()
              }));
              const Lb = this._workerInfos.indexOf(bb); - 1 !== Lb && this._workerInfos.splice(Lb, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Vb.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);