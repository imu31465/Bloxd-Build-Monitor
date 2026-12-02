export const id = 649;
export const ids = [649];
export const modules = {
  55598: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      _KTXTextureLoader: () => LV
    });
    var tV = PV(41666);
    class pV {
      constructor(VV, XV) {
        if (this.data = VV, this.isInvalid = !1, !pV.IsValid(VV)) return this.isInvalid = !0, void tV.d.Error("texture missing KTX identifier");
        const PV = Uint32Array.BYTES_PER_ELEMENT,
          fV = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * PV),
          IV = 67305985 === fV.getUint32(0, !0);
        return this.glType = fV.getUint32(1 * PV, IV), this.glTypeSize = fV.getUint32(2 * PV, IV), this.glFormat = fV.getUint32(3 * PV, IV), this.glInternalFormat = fV.getUint32(4 * PV, IV), this.glBaseInternalFormat = fV.getUint32(5 * PV, IV), this.pixelWidth = fV.getUint32(6 * PV, IV), this.pixelHeight = fV.getUint32(7 * PV, IV), this.pixelDepth = fV.getUint32(8 * PV, IV), this.numberOfArrayElements = fV.getUint32(9 * PV, IV), this.numberOfFaces = fV.getUint32(10 * PV, IV), this.numberOfMipmapLevels = fV.getUint32(11 * PV, IV), this.bytesOfKeyValueData = fV.getUint32(12 * PV, IV), 0 !== this.glType ? (tV.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (tV.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (tV.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== XV ? (tV.d.Error("number of faces expected" + XV + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = pV.COMPRESSED_2D))
      }
      uploadLevels(VV, XV) {
        switch (this.loadType) {
          case pV.COMPRESSED_2D:
            this._upload2DCompressedLevels(VV, XV);
          case pV.TEX_2D:
          case pV.COMPRESSED_3D:
          case pV.TEX_3D:
        }
      }
      _upload2DCompressedLevels(VV, XV) {
        let PV = pV.HEADER_LEN + this.bytesOfKeyValueData,
          tV = this.pixelWidth,
          fV = this.pixelHeight;
        const IV = XV ? this.numberOfMipmapLevels : 1;
        for (let pV = 0; pV < IV; pV++) {
          const XV = new Int32Array(this.data.buffer, this.data.byteOffset + PV, 1)[0];
          PV += 4;
          for (let IV = 0; IV < this.numberOfFaces; IV++) {
            const SV = new Uint8Array(this.data.buffer, this.data.byteOffset + PV, XV);
            VV.QL()._uploadCompressedDataToTextureDirectly(VV, VV.format, tV, fV, SV, IV, pV), PV += XV, PV += 3 - (XV + 3) % 4
          }
          tV = Math.max(1, .5 * tV), fV = Math.max(1, .5 * fV)
        }
      }
      static IsValid(VV) {
        if (VV.byteLength >= 12) {
          const XV = new Uint8Array(VV.buffer, VV.byteOffset, 12);
          if (171 === XV[0] && 75 === XV[1] && 84 === XV[2] && 88 === XV[3] && 32 === XV[4] && 49 === XV[5] && 49 === XV[6] && 187 === XV[7] && 13 === XV[8] && 10 === XV[9] && 26 === XV[10] && 10 === XV[11]) return !0
        }
        return !1
      }
    }
    pV.HEADER_LEN = 64, pV.COMPRESSED_2D = 0, pV.COMPRESSED_3D = 1, pV.TEX_2D = 2, pV.TEX_3D = 3;
    var fV, IV, SV, gV = PV(55605),
      jV = PV(43439);

    function ZV(VV, XV) {
      const PV = XV?.jsDecoderModule || KTX2DECODER;
      VV && (VV.wasmBaseUrl && (PV.Transcoder.WasmBaseUrl = VV.wasmBaseUrl), VV.wasmUASTCToASTC && (PV.LiteTranscoder_UASTC_ASTC.WasmModuleURL = VV.wasmUASTCToASTC), VV.wasmUASTCToBC7 && (PV.LiteTranscoder_UASTC_BC7.WasmModuleURL = VV.wasmUASTCToBC7), VV.wasmUASTCToRGBA_UNORM && (PV.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = VV.wasmUASTCToRGBA_UNORM), VV.wasmUASTCToRGBA_SRGB && (PV.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = VV.wasmUASTCToRGBA_SRGB), VV.wasmUASTCToR8_UNORM && (PV.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = VV.wasmUASTCToR8_UNORM), VV.wasmUASTCToRG8_UNORM && (PV.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = VV.wasmUASTCToRG8_UNORM), VV.jsMSCTranscoder && (PV.MSCTranscoder.JSModuleURL = VV.jsMSCTranscoder), VV.wasmMSCTranscoder && (PV.MSCTranscoder.WasmModuleURL = VV.wasmMSCTranscoder), VV.wasmZSTDDecoder && (PV.ZSTDDecoder.WasmModuleURL = VV.wasmZSTDDecoder)), XV && (XV.wasmUASTCToASTC && (PV.LiteTranscoder_UASTC_ASTC.WasmBinary = XV.wasmUASTCToASTC), XV.wasmUASTCToBC7 && (PV.LiteTranscoder_UASTC_BC7.WasmBinary = XV.wasmUASTCToBC7), XV.wasmUASTCToRGBA_UNORM && (PV.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = XV.wasmUASTCToRGBA_UNORM), XV.wasmUASTCToRGBA_SRGB && (PV.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = XV.wasmUASTCToRGBA_SRGB), XV.wasmUASTCToR8_UNORM && (PV.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = XV.wasmUASTCToR8_UNORM), XV.wasmUASTCToRG8_UNORM && (PV.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = XV.wasmUASTCToRG8_UNORM), XV.jsMSCTranscoder && (PV.MSCTranscoder.JSModule = XV.jsMSCTranscoder), XV.wasmMSCTranscoder && (PV.MSCTranscoder.WasmBinary = XV.wasmMSCTranscoder), XV.wasmZSTDDecoder && (PV.ZSTDDecoder.WasmBinary = XV.wasmZSTDDecoder))
    }

    function cV(VV) {
      let XV;
      "undefined" === typeof VV && "undefined" !== typeof KTX2DECODER && (VV = KTX2DECODER), onmessage = PV => {
        if (PV.data) switch (PV.data.action) {
          case "init": {
            const tV = PV.data.urls;
            tV && (tV.jsDecoderModule && "undefined" === typeof VV && (importScripts(tV.jsDecoderModule), VV = KTX2DECODER), ZV(tV)), PV.data.wasmBinaries && ZV(void 0, {
              ...PV.data.wasmBinaries,
              jsDecoderModule: VV
            }), XV = new VV.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            VV.KTX2Decoder.DefaultDecoderOptions = PV.data.options;
            break;
          case "decode":
            XV.decode(PV.data.data, PV.data.caps, PV.data.options).then((VV => {
              const XV = [];
              for (let PV = 0; PV < VV.mipmaps.length; ++PV) {
                const tV = VV.mipmaps[PV];
                tV && tV.data && XV.push(tV.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: VV
              }, XV)
            })).catch((VV => {
              postMessage({
                action: "decoded",
                success: !1,
                WI: VV
              })
            }))
        }
      }
    }! function(VV) {
      VV[VV.ETC1S = 0] = "ETC1S", VV[VV.UASTC4x4 = 1] = "UASTC4x4", VV[VV.RGBA32 = 2] = "RGBA32"
    }(fV || (fV = {})),
    function(VV) {
      VV[VV.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", VV[VV.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", VV[VV.BC7_RGBA = 1] = "BC7_RGBA", VV[VV.BC3_RGBA = 2] = "BC3_RGBA", VV[VV.BC1_RGB = 3] = "BC1_RGB", VV[VV.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", VV[VV.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", VV[VV.ETC2_RGBA = 6] = "ETC2_RGBA", VV[VV.ETC1_RGB = 7] = "ETC1_RGB", VV[VV.RGBA32 = 8] = "RGBA32", VV[VV.R8 = 9] = "R8", VV[VV.RG8 = 10] = "RG8"
    }(IV || (IV = {})),
    function(VV) {
      VV[VV.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", VV[VV.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", VV[VV.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", VV[VV.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", VV[VV.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", VV[VV.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", VV[VV.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", VV[VV.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", VV[VV.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", VV[VV.RGBA8Format = 32856] = "RGBA8Format", VV[VV.R8Format = 33321] = "R8Format", VV[VV.RG8Format = 33323] = "RG8Format"
    }(SV || (SV = {}));
    class bV {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(VV) {
        if (bV._WorkerPoolPromise || bV._DecoderModulePromise) return;
        const XV = {
          wasmBaseUrl: jV.i.ScriptBaseUrl,
          jsDecoderModule: jV.i.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: jV.i.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: jV.i.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: jV.i.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        VV && "function" === typeof Worker && "undefined" !== typeof URL ? bV._WorkerPoolPromise = new Promise((PV => {
          const tV = `${ZV}(${cV})()`,
            pV = URL.createObjectURL(new Blob([tV], {
              type: "application/javascript"
            }));
          PV(new gV.d(VV, (async () => await async function(VV, XV, PV) {
            return await new Promise(((tV, pV) => {
              const fV = XV => {
                  VV.removeEventListener("error", fV), VV.removeEventListener("message", IV), pV(XV)
                },
                IV = XV => {
                  "init" === XV.data.action && (VV.removeEventListener("error", fV), VV.removeEventListener("message", IV), tV(VV))
                };
              VV.addEventListener("error", fV), VV.addEventListener("message", IV), VV.postMessage({
                action: "init",
                urls: PV,
                wasmBinaries: XV
              })
            }))
          }(new Worker(pV), void 0, XV))))
        })) : "undefined" === typeof bV._KTX2DecoderModule ? bV._DecoderModulePromise = jV.i.LoadBabylonScriptAsync(XV.jsDecoderModule).then((() => (bV._KTX2DecoderModule = KTX2DECODER, bV._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, bV._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, ZV(XV, bV._KTX2DecoderModule), new bV._KTX2DecoderModule.KTX2Decoder))) : (bV._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, bV._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, bV._DecoderModulePromise = Promise.resolve(new bV._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bV.DefaultNumWorkers;
        this._engine = VV;
        const PV = "object" === typeof XV && XV.workerPool || bV.WorkerPool;
        if (PV) bV._WorkerPoolPromise = Promise.resolve(PV);
        else {
          "object" === typeof XV ? bV._KTX2DecoderModule = XV?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (bV._KTX2DecoderModule = KTX2DECODER);
          const VV = "number" === typeof XV ? XV : XV.numWorkers ?? bV.DefaultNumWorkers;
          bV._Initialize(VV)
        }
      }
      async _uploadAsync(VV, XV, PV) {
        const tV = await this._decodeAsync(VV, PV);
        this._createTexture(tV, XV, PV)
      }
      async _decodeAsync(VV, XV) {
        const PV = this._engine.getCaps(),
          tV = {
            astc: !!PV.astc,
            bptc: !!PV.bptc,
            s3tc: !!PV.s3tc,
            pvrtc: !!PV.pvrtc,
            etc2: !!PV.etc2,
            etc1: !!PV.etc1
          };
        if (bV._WorkerPoolPromise) {
          const PV = await bV._WorkerPoolPromise;
          return await new Promise(((pV, fV) => {
            PV.push(((PV, IV) => {
              const SV = VV => {
                  PV.removeEventListener("error", SV), PV.removeEventListener("message", gV), fV(VV), IV()
                },
                gV = VV => {
                  "decoded" === VV.data.action && (PV.removeEventListener("error", SV), PV.removeEventListener("message", gV), VV.data.success ? pV(VV.data.decodedData) : fV({
                    message: VV.data.WI
                  }), IV())
                };
              PV.addEventListener("error", SV), PV.addEventListener("message", gV), PV.postMessage({
                action: "setDefaultDecoderOptions",
                options: bV.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const jV = new Uint8Array(VV.byteLength);
              jV.set(new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength)), PV.postMessage({
                action: "decode",
                data: jV,
                caps: tV,
                options: XV
              }, [jV.buffer])
            }))
          }))
        }
        if (bV._DecoderModulePromise) {
          const tV = await bV._DecoderModulePromise;
          return bV.DefaultDecoderOptions.isDirty && (bV._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = bV.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((pV, fV) => {
            tV.decode(VV, PV, XV).then((VV => {
              pV(VV)
            })).catch((VV => {
              fV({
                message: VV
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(VV, XV, PV) {
        if ((VV.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, XV), PV && (PV.transcodedFormat = VV.transcodedFormat, PV.isInGammaSpace = VV.isInGammaSpace, PV.hasAlpha = VV.hasAlpha, PV.transcoderName = VV.transcoderName);
        let tV = !0;
        switch (VV.transcodedFormat) {
          case 32856:
            XV.type = 0, XV.format = 5;
            break;
          case 33321:
            XV.type = 0, XV.format = 6;
            break;
          case 33323:
            XV.type = 0, XV.format = 7;
            break;
          default:
            XV.format = VV.transcodedFormat, tV = !1
        }
        if (XV._gammaSpace = VV.isInGammaSpace, XV.generateMipMaps = VV.mipmaps.length > 1, XV.width = VV.mipmaps[0].width, XV.height = VV.mipmaps[0].height, VV.errors) throw new Error("KTX2 container - could not transcode the data. " + VV.errors);
        for (let pV = 0; pV < VV.mipmaps.length; ++pV) {
          const PV = VV.mipmaps[pV];
          if (!PV || !PV.data) throw new Error("KTX2 container - could not transcode one of the image");
          tV ? (XV.width = PV.width, XV.height = PV.height, this._engine._uploadDataToTextureDirectly(XV, PV.data, 0, pV, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(XV, VV.transcodedFormat, PV.width, PV.height, PV.data, 0, pV)
        }
        XV._extension = ".ktx2", XV.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(VV) {
        if (VV.byteLength >= 12) {
          const XV = new Uint8Array(VV.buffer, VV.byteOffset, 12);
          if (171 === XV[0] && 75 === XV[1] && 84 === XV[2] && 88 === XV[3] && 32 === XV[4] && 50 === XV[5] && 48 === XV[6] && 187 === XV[7] && 13 === XV[8] && 10 === XV[9] && 26 === XV[10] && 10 === XV[11]) return !0
        }
        return !1
      }
    }

    function kV(VV) {
      switch (VV) {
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
    bV.URLConfig = {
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
    }, bV.DefaultNumWorkers = bV.GetDefaultNumWorkers(), bV.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(VV) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== VV && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = VV, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(VV) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== VV && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = VV, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(VV) {
        this._forceRGBA !== VV && (this._forceRGBA = VV, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(VV) {
        this._forceR8 !== VV && (this._forceR8 = VV, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(VV) {
        this._forceRG8 !== VV && (this._forceRG8 = VV, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(VV) {
        this._bypassTranscoders !== VV && (this._bypassTranscoders = VV, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const VV = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (VV.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (VV.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (VV.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (VV.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (VV.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (VV.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [IV.BC1_RGB, IV.BC3_RGBA],
            yes: {
              transcodeFormat: IV.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = VV, VV
      }
    };
    class LV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(VV, XV, PV, tV) {
        if (Array.isArray(VV)) return;
        XV._invertVScale = !XV.invertY;
        const fV = XV.QL(),
          IV = new pV(VV, 6),
          SV = kV(IV.glInternalFormat);
        null !== SV ? (XV.format = SV, XV._useSRGBBuffer = fV._getUseSRGBBuffer(!0, !XV.generateMipMaps), XV._gammaSpace = !0) : XV.format = IV.glInternalFormat;
        const gV = IV.numberOfMipmapLevels > 1 && XV.generateMipMaps;
        fV._unpackFlipY(!0), IV.uploadLevels(XV, XV.generateMipMaps), XV.width = IV.pixelWidth, XV.height = IV.pixelHeight, fV._setCubeMapTextureParams(XV, gV, IV.numberOfMipmapLevels - 1), XV.isReady = !0, XV.onLoadedObservable.notifyObservers(XV), XV.onLoadedObservable.clear(), tV && tV()
      }
      loadData(VV, XV, PV, fV) {
        if (pV.IsValid(VV)) {
          XV._invertVScale = !XV.invertY;
          const tV = new pV(VV, 1),
            fV = kV(tV.glInternalFormat);
          null !== fV ? (XV.format = fV, XV._useSRGBBuffer = XV.QL()._getUseSRGBBuffer(!0, !XV.generateMipMaps), XV._gammaSpace = !0) : XV.format = tV.glInternalFormat, PV(tV.pixelWidth, tV.pixelHeight, XV.generateMipMaps, !0, (() => {
            tV.uploadLevels(XV, XV.generateMipMaps)
          }), tV.isInvalid)
        } else if (bV.IsValid(VV)) {
          new bV(XV.QL())._uploadAsync(VV, XV, fV).then((() => {
            PV(XV.width, XV.height, XV.generateMipMaps, !0, (() => {}), !1)
          }), (VV => {
            tV.d.Warn(`Failed to load KTX2 texture data: ${VV.message}`), PV(0, 0, !1, !1, (() => {}), !0)
          }))
        } else tV.d.Error("texture missing KTX identifier"), PV(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  55605: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    class tV {
      constructor(VV) {
        this._pendingActions = new Array, this._workerInfos = VV.map((VV => ({
          workerPromise: Promise.resolve(VV),
          idle: !0
        })))
      }
      dispose() {
        for (const VV of this._workerInfos) VV.workerPromise.then((VV => {
          VV.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(VV) {
        this._executeOnIdleWorker(VV) || this._pendingActions.push(VV)
      }
      _executeOnIdleWorker(VV) {
        for (const XV of this._workerInfos)
          if (XV.idle) return this._execute(XV, VV), !0;
        return !1
      }
      _execute(VV, XV) {
        VV.idle = !1, VV.workerPromise.then((PV => {
          XV(PV, (() => {
            const XV = this._pendingActions.shift();
            XV ? this._execute(VV, XV) : VV.idle = !0
          }))
        }))
      }
    }
    class pV extends tV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pV.DefaultOptions;
        super([]), this._maxWorkers = VV, this._createWorkerAsync = XV, this._options = PV
      }
      push(VV) {
        if (!this._executeOnIdleWorker(VV))
          if (this._workerInfos.length < this._maxWorkers) {
            const XV = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(XV), this._execute(XV, VV)
          } else this._pendingActions.push(VV)
      }
      _execute(VV, XV) {
        VV.timeoutId && (clearTimeout(VV.timeoutId), delete VV.timeoutId), super._execute(VV, ((PV, tV) => {
          XV(PV, (() => {
            tV(), VV.idle && (VV.timeoutId = setTimeout((() => {
              VV.workerPromise.then((VV => {
                VV.terminate()
              }));
              const XV = this._workerInfos.indexOf(VV); - 1 !== XV && this._workerInfos.splice(XV, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    pV.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);