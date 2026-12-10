export const id = 679;
export const ids = [679];
export const modules = {
  58075: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      _KTXTextureLoader: () => BN
    });
    var tN = eN(42991);
    class ON {
      constructor(NN, nN) {
        if (this.data = NN, this.isInvalid = !1, !ON.IsValid(NN)) return this.isInvalid = !0, void tN.c.Error("texture missing KTX identifier");
        const eN = Uint32Array.BYTES_PER_ELEMENT,
          VN = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * eN),
          uN = 67305985 === VN.getUint32(0, !0);
        return this.glType = VN.getUint32(1 * eN, uN), this.glTypeSize = VN.getUint32(2 * eN, uN), this.glFormat = VN.getUint32(3 * eN, uN), this.glInternalFormat = VN.getUint32(4 * eN, uN), this.glBaseInternalFormat = VN.getUint32(5 * eN, uN), this.pixelWidth = VN.getUint32(6 * eN, uN), this.pixelHeight = VN.getUint32(7 * eN, uN), this.pixelDepth = VN.getUint32(8 * eN, uN), this.numberOfArrayElements = VN.getUint32(9 * eN, uN), this.numberOfFaces = VN.getUint32(10 * eN, uN), this.numberOfMipmapLevels = VN.getUint32(11 * eN, uN), this.bytesOfKeyValueData = VN.getUint32(12 * eN, uN), 0 !== this.glType ? (tN.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (tN.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (tN.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== nN ? (tN.c.Error("number of faces expected" + nN + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = ON.COMPRESSED_2D))
      }
      uploadLevels(NN, nN) {
        switch (this.loadType) {
          case ON.COMPRESSED_2D:
            this._upload2DCompressedLevels(NN, nN);
          case ON.TEX_2D:
          case ON.COMPRESSED_3D:
          case ON.TEX_3D:
        }
      }
      _upload2DCompressedLevels(NN, nN) {
        let eN = ON.HEADER_LEN + this.bytesOfKeyValueData,
          tN = this.pixelWidth,
          VN = this.pixelHeight;
        const uN = nN ? this.numberOfMipmapLevels : 1;
        for (let ON = 0; ON < uN; ON++) {
          const nN = new Int32Array(this.data.buffer, this.data.byteOffset + eN, 1)[0];
          eN += 4;
          for (let uN = 0; uN < this.numberOfFaces; uN++) {
            const KN = new Uint8Array(this.data.buffer, this.data.byteOffset + eN, nN);
            NN.zB()._uploadCompressedDataToTextureDirectly(NN, NN.format, tN, VN, KN, uN, ON), eN += nN, eN += 3 - (nN + 3) % 4
          }
          tN = Math.max(1, .5 * tN), VN = Math.max(1, .5 * VN)
        }
      }
      static IsValid(NN) {
        if (NN.byteLength >= 12) {
          const nN = new Uint8Array(NN.buffer, NN.byteOffset, 12);
          if (171 === nN[0] && 75 === nN[1] && 84 === nN[2] && 88 === nN[3] && 32 === nN[4] && 49 === nN[5] && 49 === nN[6] && 187 === nN[7] && 13 === nN[8] && 10 === nN[9] && 26 === nN[10] && 10 === nN[11]) return !0
        }
        return !1
      }
    }
    ON.HEADER_LEN = 64, ON.COMPRESSED_2D = 0, ON.COMPRESSED_3D = 1, ON.TEX_2D = 2, ON.TEX_3D = 3;
    var VN, uN, KN, HN = eN(58077),
      FN = eN(44874);

    function fN(NN, nN) {
      const eN = nN?.jsDecoderModule || KTX2DECODER;
      NN && (NN.wasmBaseUrl && (eN.Transcoder.WasmBaseUrl = NN.wasmBaseUrl), NN.wasmUASTCToASTC && (eN.LiteTranscoder_UASTC_ASTC.WasmModuleURL = NN.wasmUASTCToASTC), NN.wasmUASTCToBC7 && (eN.LiteTranscoder_UASTC_BC7.WasmModuleURL = NN.wasmUASTCToBC7), NN.wasmUASTCToRGBA_UNORM && (eN.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = NN.wasmUASTCToRGBA_UNORM), NN.wasmUASTCToRGBA_SRGB && (eN.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = NN.wasmUASTCToRGBA_SRGB), NN.wasmUASTCToR8_UNORM && (eN.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = NN.wasmUASTCToR8_UNORM), NN.wasmUASTCToRG8_UNORM && (eN.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = NN.wasmUASTCToRG8_UNORM), NN.jsMSCTranscoder && (eN.MSCTranscoder.JSModuleURL = NN.jsMSCTranscoder), NN.wasmMSCTranscoder && (eN.MSCTranscoder.WasmModuleURL = NN.wasmMSCTranscoder), NN.wasmZSTDDecoder && (eN.ZSTDDecoder.WasmModuleURL = NN.wasmZSTDDecoder)), nN && (nN.wasmUASTCToASTC && (eN.LiteTranscoder_UASTC_ASTC.WasmBinary = nN.wasmUASTCToASTC), nN.wasmUASTCToBC7 && (eN.LiteTranscoder_UASTC_BC7.WasmBinary = nN.wasmUASTCToBC7), nN.wasmUASTCToRGBA_UNORM && (eN.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = nN.wasmUASTCToRGBA_UNORM), nN.wasmUASTCToRGBA_SRGB && (eN.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = nN.wasmUASTCToRGBA_SRGB), nN.wasmUASTCToR8_UNORM && (eN.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = nN.wasmUASTCToR8_UNORM), nN.wasmUASTCToRG8_UNORM && (eN.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = nN.wasmUASTCToRG8_UNORM), nN.jsMSCTranscoder && (eN.MSCTranscoder.JSModule = nN.jsMSCTranscoder), nN.wasmMSCTranscoder && (eN.MSCTranscoder.WasmBinary = nN.wasmMSCTranscoder), nN.wasmZSTDDecoder && (eN.ZSTDDecoder.WasmBinary = nN.wasmZSTDDecoder))
    }

    function rN(NN) {
      let nN;
      "undefined" === typeof NN && "undefined" !== typeof KTX2DECODER && (NN = KTX2DECODER), onmessage = eN => {
        if (eN.data) switch (eN.data.action) {
          case "init": {
            const tN = eN.data.urls;
            tN && (tN.jsDecoderModule && "undefined" === typeof NN && (importScripts(tN.jsDecoderModule), NN = KTX2DECODER), fN(tN)), eN.data.wasmBinaries && fN(void 0, {
              ...eN.data.wasmBinaries,
              jsDecoderModule: NN
            }), nN = new NN.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            NN.KTX2Decoder.DefaultDecoderOptions = eN.data.options;
            break;
          case "decode":
            nN.decode(eN.data.data, eN.data.caps, eN.data.options).then((NN => {
              const nN = [];
              for (let eN = 0; eN < NN.mipmaps.length; ++eN) {
                const tN = NN.mipmaps[eN];
                tN && tN.data && nN.push(tN.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: NN
              }, nN)
            })).catch((NN => {
              postMessage({
                action: "decoded",
                success: !1,
                tr: NN
              })
            }))
        }
      }
    }! function(NN) {
      NN[NN.ETC1S = 0] = "ETC1S", NN[NN.UASTC4x4 = 1] = "UASTC4x4", NN[NN.RGBA32 = 2] = "RGBA32"
    }(VN || (VN = {})),
    function(NN) {
      NN[NN.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", NN[NN.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", NN[NN.BC7_RGBA = 1] = "BC7_RGBA", NN[NN.BC3_RGBA = 2] = "BC3_RGBA", NN[NN.BC1_RGB = 3] = "BC1_RGB", NN[NN.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", NN[NN.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", NN[NN.ETC2_RGBA = 6] = "ETC2_RGBA", NN[NN.ETC1_RGB = 7] = "ETC1_RGB", NN[NN.RGBA32 = 8] = "RGBA32", NN[NN.R8 = 9] = "R8", NN[NN.RG8 = 10] = "RG8"
    }(uN || (uN = {})),
    function(NN) {
      NN[NN.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", NN[NN.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", NN[NN.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", NN[NN.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", NN[NN.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", NN[NN.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", NN[NN.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", NN[NN.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", NN[NN.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", NN[NN.RGBA8Format = 32856] = "RGBA8Format", NN[NN.R8Format = 33321] = "R8Format", NN[NN.RG8Format = 33323] = "RG8Format"
    }(KN || (KN = {}));
    class dN {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(NN) {
        if (dN._WorkerPoolPromise || dN._DecoderModulePromise) return;
        const nN = {
          wasmBaseUrl: FN.l.ScriptBaseUrl,
          jsDecoderModule: FN.l.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: FN.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: FN.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: FN.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: FN.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: FN.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: FN.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: FN.l.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: FN.l.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: FN.l.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        NN && "function" === typeof Worker && "undefined" !== typeof URL ? dN._WorkerPoolPromise = new Promise((eN => {
          const tN = `${fN}(${rN})()`,
            ON = URL.createObjectURL(new Blob([tN], {
              type: "application/javascript"
            }));
          eN(new HN.d(NN, (async () => await async function(NN, nN, eN) {
            return await new Promise(((tN, ON) => {
              const VN = nN => {
                  NN.removeEventListener("error", VN), NN.removeEventListener("message", uN), ON(nN)
                },
                uN = nN => {
                  "init" === nN.data.action && (NN.removeEventListener("error", VN), NN.removeEventListener("message", uN), tN(NN))
                };
              NN.addEventListener("error", VN), NN.addEventListener("message", uN), NN.postMessage({
                action: "init",
                urls: eN,
                wasmBinaries: nN
              })
            }))
          }(new Worker(ON), void 0, nN))))
        })) : "undefined" === typeof dN._KTX2DecoderModule ? dN._DecoderModulePromise = FN.l.LoadBabylonScriptAsync(nN.jsDecoderModule).then((() => (dN._KTX2DecoderModule = KTX2DECODER, dN._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, dN._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, fN(nN, dN._KTX2DecoderModule), new dN._KTX2DecoderModule.KTX2Decoder))) : (dN._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, dN._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, dN._DecoderModulePromise = Promise.resolve(new dN._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dN.DefaultNumWorkers;
        this._engine = NN;
        const eN = "object" === typeof nN && nN.workerPool || dN.WorkerPool;
        if (eN) dN._WorkerPoolPromise = Promise.resolve(eN);
        else {
          "object" === typeof nN ? dN._KTX2DecoderModule = nN?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (dN._KTX2DecoderModule = KTX2DECODER);
          const NN = "number" === typeof nN ? nN : nN.numWorkers ?? dN.DefaultNumWorkers;
          dN._Initialize(NN)
        }
      }
      async _uploadAsync(NN, nN, eN) {
        const tN = await this._decodeAsync(NN, eN);
        this._createTexture(tN, nN, eN)
      }
      async _decodeAsync(NN, nN) {
        const eN = this._engine.getCaps(),
          tN = {
            astc: !!eN.astc,
            bptc: !!eN.bptc,
            s3tc: !!eN.s3tc,
            pvrtc: !!eN.pvrtc,
            etc2: !!eN.etc2,
            etc1: !!eN.etc1
          };
        if (dN._WorkerPoolPromise) {
          const eN = await dN._WorkerPoolPromise;
          return await new Promise(((ON, VN) => {
            eN.push(((eN, uN) => {
              const KN = NN => {
                  eN.removeEventListener("error", KN), eN.removeEventListener("message", HN), VN(NN), uN()
                },
                HN = NN => {
                  "decoded" === NN.data.action && (eN.removeEventListener("error", KN), eN.removeEventListener("message", HN), NN.data.success ? ON(NN.data.decodedData) : VN({
                    message: NN.data.tr
                  }), uN())
                };
              eN.addEventListener("error", KN), eN.addEventListener("message", HN), eN.postMessage({
                action: "setDefaultDecoderOptions",
                options: dN.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const FN = new Uint8Array(NN.byteLength);
              FN.set(new Uint8Array(NN.buffer, NN.byteOffset, NN.byteLength)), eN.postMessage({
                action: "decode",
                data: FN,
                caps: tN,
                options: nN
              }, [FN.buffer])
            }))
          }))
        }
        if (dN._DecoderModulePromise) {
          const tN = await dN._DecoderModulePromise;
          return dN.DefaultDecoderOptions.isDirty && (dN._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = dN.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((ON, VN) => {
            tN.decode(NN, eN, nN).then((NN => {
              ON(NN)
            })).catch((NN => {
              VN({
                message: NN
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(NN, nN, eN) {
        if ((NN.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, nN), eN && (eN.transcodedFormat = NN.transcodedFormat, eN.isInGammaSpace = NN.isInGammaSpace, eN.hasAlpha = NN.hasAlpha, eN.transcoderName = NN.transcoderName);
        let tN = !0;
        switch (NN.transcodedFormat) {
          case 32856:
            nN.type = 0, nN.format = 5;
            break;
          case 33321:
            nN.type = 0, nN.format = 6;
            break;
          case 33323:
            nN.type = 0, nN.format = 7;
            break;
          default:
            nN.format = NN.transcodedFormat, tN = !1
        }
        if (nN._gammaSpace = NN.isInGammaSpace, nN.generateMipMaps = NN.mipmaps.length > 1, nN.width = NN.mipmaps[0].width, nN.height = NN.mipmaps[0].height, NN.errors) throw new Error("KTX2 container - could not transcode the data. " + NN.errors);
        for (let ON = 0; ON < NN.mipmaps.length; ++ON) {
          const eN = NN.mipmaps[ON];
          if (!eN || !eN.data) throw new Error("KTX2 container - could not transcode one of the image");
          tN ? (nN.width = eN.width, nN.height = eN.height, this._engine._uploadDataToTextureDirectly(nN, eN.data, 0, ON, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(nN, NN.transcodedFormat, eN.width, eN.height, eN.data, 0, ON)
        }
        nN._extension = ".ktx2", nN.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(NN) {
        if (NN.byteLength >= 12) {
          const nN = new Uint8Array(NN.buffer, NN.byteOffset, 12);
          if (171 === nN[0] && 75 === nN[1] && 84 === nN[2] && 88 === nN[3] && 32 === nN[4] && 50 === nN[5] && 48 === nN[6] && 187 === nN[7] && 13 === nN[8] && 10 === nN[9] && 26 === nN[10] && 10 === nN[11]) return !0
        }
        return !1
      }
    }

    function LN(NN) {
      switch (NN) {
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
    dN.URLConfig = {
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
    }, dN.DefaultNumWorkers = dN.GetDefaultNumWorkers(), dN.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(NN) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== NN && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = NN, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(NN) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== NN && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = NN, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(NN) {
        this._forceRGBA !== NN && (this._forceRGBA = NN, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(NN) {
        this._forceR8 !== NN && (this._forceR8 = NN, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(NN) {
        this._forceRG8 !== NN && (this._forceRG8 = NN, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(NN) {
        this._bypassTranscoders !== NN && (this._bypassTranscoders = NN, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const NN = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (NN.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (NN.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (NN.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (NN.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (NN.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (NN.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [uN.BC1_RGB, uN.BC3_RGBA],
            yes: {
              transcodeFormat: uN.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = NN, NN
      }
    };
    class BN {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(NN, nN, eN, tN) {
        if (Array.isArray(NN)) return;
        nN._invertVScale = !nN.invertY;
        const VN = nN.zB(),
          uN = new ON(NN, 6),
          KN = LN(uN.glInternalFormat);
        null !== KN ? (nN.format = KN, nN._useSRGBBuffer = VN._getUseSRGBBuffer(!0, !nN.generateMipMaps), nN._gammaSpace = !0) : nN.format = uN.glInternalFormat;
        const HN = uN.numberOfMipmapLevels > 1 && nN.generateMipMaps;
        VN._unpackFlipY(!0), uN.uploadLevels(nN, nN.generateMipMaps), nN.width = uN.pixelWidth, nN.height = uN.pixelHeight, VN._setCubeMapTextureParams(nN, HN, uN.numberOfMipmapLevels - 1), nN.isReady = !0, nN.onLoadedObservable.notifyObservers(nN), nN.onLoadedObservable.clear(), tN && tN()
      }
      loadData(NN, nN, eN, VN) {
        if (ON.IsValid(NN)) {
          nN._invertVScale = !nN.invertY;
          const tN = new ON(NN, 1),
            VN = LN(tN.glInternalFormat);
          null !== VN ? (nN.format = VN, nN._useSRGBBuffer = nN.zB()._getUseSRGBBuffer(!0, !nN.generateMipMaps), nN._gammaSpace = !0) : nN.format = tN.glInternalFormat, eN(tN.pixelWidth, tN.pixelHeight, nN.generateMipMaps, !0, (() => {
            tN.uploadLevels(nN, nN.generateMipMaps)
          }), tN.isInvalid)
        } else if (dN.IsValid(NN)) {
          new dN(nN.zB())._uploadAsync(NN, nN, VN).then((() => {
            eN(nN.width, nN.height, nN.generateMipMaps, !0, (() => {}), !1)
          }), (NN => {
            tN.c.Warn(`Failed to load KTX2 texture data: ${NN.message}`), eN(0, 0, !1, !1, (() => {}), !0)
          }))
        } else tN.c.Error("texture missing KTX identifier"), eN(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  58077: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON
    });
    class tN {
      constructor(NN) {
        this._pendingActions = new Array, this._workerInfos = NN.map((NN => ({
          workerPromise: Promise.resolve(NN),
          idle: !0
        })))
      }
      dispose() {
        for (const NN of this._workerInfos) NN.workerPromise.then((NN => {
          NN.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(NN) {
        this._executeOnIdleWorker(NN) || this._pendingActions.push(NN)
      }
      _executeOnIdleWorker(NN) {
        for (const nN of this._workerInfos)
          if (nN.idle) return this._execute(nN, NN), !0;
        return !1
      }
      _execute(NN, nN) {
        NN.idle = !1, NN.workerPromise.then((eN => {
          nN(eN, (() => {
            const nN = this._pendingActions.shift();
            nN ? this._execute(NN, nN) : NN.idle = !0
          }))
        }))
      }
    }
    class ON extends tN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ON.DefaultOptions;
        super([]), this._maxWorkers = NN, this._createWorkerAsync = nN, this._options = eN
      }
      push(NN) {
        if (!this._executeOnIdleWorker(NN))
          if (this._workerInfos.length < this._maxWorkers) {
            const nN = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(nN), this._execute(nN, NN)
          } else this._pendingActions.push(NN)
      }
      _execute(NN, nN) {
        NN.timeoutId && (clearTimeout(NN.timeoutId), delete NN.timeoutId), super._execute(NN, ((eN, tN) => {
          nN(eN, (() => {
            tN(), NN.idle && (NN.timeoutId = setTimeout((() => {
              NN.workerPromise.then((NN => {
                NN.terminate()
              }));
              const nN = this._workerInfos.indexOf(NN); - 1 !== nN && this._workerInfos.splice(nN, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    ON.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);