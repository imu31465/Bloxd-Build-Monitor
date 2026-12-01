export const id = 647;
export const ids = [647];
export const modules = {
  55514: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      _KTXTextureLoader: () => de
    });
    var Be = Pe(41287);
    class fe {
      constructor(ee, Me) {
        if (this.data = ee, this.isInvalid = !1, !fe.IsValid(ee)) return this.isInvalid = !0, void Be.d.Error("texture missing KTX identifier");
        const Pe = Uint32Array.BYTES_PER_ELEMENT,
          Ee = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Pe),
          Ne = 67305985 === Ee.getUint32(0, !0);
        return this.glType = Ee.getUint32(1 * Pe, Ne), this.glTypeSize = Ee.getUint32(2 * Pe, Ne), this.glFormat = Ee.getUint32(3 * Pe, Ne), this.glInternalFormat = Ee.getUint32(4 * Pe, Ne), this.glBaseInternalFormat = Ee.getUint32(5 * Pe, Ne), this.pixelWidth = Ee.getUint32(6 * Pe, Ne), this.pixelHeight = Ee.getUint32(7 * Pe, Ne), this.pixelDepth = Ee.getUint32(8 * Pe, Ne), this.numberOfArrayElements = Ee.getUint32(9 * Pe, Ne), this.numberOfFaces = Ee.getUint32(10 * Pe, Ne), this.numberOfMipmapLevels = Ee.getUint32(11 * Pe, Ne), this.bytesOfKeyValueData = Ee.getUint32(12 * Pe, Ne), 0 !== this.glType ? (Be.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Be.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Be.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Me ? (Be.d.Error("number of faces expected" + Me + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = fe.COMPRESSED_2D))
      }
      uploadLevels(ee, Me) {
        switch (this.loadType) {
          case fe.COMPRESSED_2D:
            this._upload2DCompressedLevels(ee, Me);
          case fe.TEX_2D:
          case fe.COMPRESSED_3D:
          case fe.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ee, Me) {
        let Pe = fe.HEADER_LEN + this.bytesOfKeyValueData,
          Be = this.pixelWidth,
          Ee = this.pixelHeight;
        const Ne = Me ? this.numberOfMipmapLevels : 1;
        for (let fe = 0; fe < Ne; fe++) {
          const Me = new Int32Array(this.data.buffer, this.data.byteOffset + Pe, 1)[0];
          Pe += 4;
          for (let Ne = 0; Ne < this.numberOfFaces; Ne++) {
            const Qe = new Uint8Array(this.data.buffer, this.data.byteOffset + Pe, Me);
            ee.xd()._uploadCompressedDataToTextureDirectly(ee, ee.format, Be, Ee, Qe, Ne, fe), Pe += Me, Pe += 3 - (Me + 3) % 4
          }
          Be = Math.max(1, .5 * Be), Ee = Math.max(1, .5 * Ee)
        }
      }
      static IsValid(ee) {
        if (ee.byteLength >= 12) {
          const Me = new Uint8Array(ee.buffer, ee.byteOffset, 12);
          if (171 === Me[0] && 75 === Me[1] && 84 === Me[2] && 88 === Me[3] && 32 === Me[4] && 49 === Me[5] && 49 === Me[6] && 187 === Me[7] && 13 === Me[8] && 10 === Me[9] && 26 === Me[10] && 10 === Me[11]) return !0
        }
        return !1
      }
    }
    fe.HEADER_LEN = 64, fe.COMPRESSED_2D = 0, fe.COMPRESSED_3D = 1, fe.TEX_2D = 2, fe.TEX_3D = 3;
    var Ee, Ne, Qe, Fe = Pe(55520),
      ge = Pe(43104);

    function Ue(ee, Me) {
      const Pe = Me?.jsDecoderModule || KTX2DECODER;
      ee && (ee.wasmBaseUrl && (Pe.Transcoder.WasmBaseUrl = ee.wasmBaseUrl), ee.wasmUASTCToASTC && (Pe.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ee.wasmUASTCToASTC), ee.wasmUASTCToBC7 && (Pe.LiteTranscoder_UASTC_BC7.WasmModuleURL = ee.wasmUASTCToBC7), ee.wasmUASTCToRGBA_UNORM && (Pe.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ee.wasmUASTCToRGBA_UNORM), ee.wasmUASTCToRGBA_SRGB && (Pe.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ee.wasmUASTCToRGBA_SRGB), ee.wasmUASTCToR8_UNORM && (Pe.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ee.wasmUASTCToR8_UNORM), ee.wasmUASTCToRG8_UNORM && (Pe.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ee.wasmUASTCToRG8_UNORM), ee.jsMSCTranscoder && (Pe.MSCTranscoder.JSModuleURL = ee.jsMSCTranscoder), ee.wasmMSCTranscoder && (Pe.MSCTranscoder.WasmModuleURL = ee.wasmMSCTranscoder), ee.wasmZSTDDecoder && (Pe.ZSTDDecoder.WasmModuleURL = ee.wasmZSTDDecoder)), Me && (Me.wasmUASTCToASTC && (Pe.LiteTranscoder_UASTC_ASTC.WasmBinary = Me.wasmUASTCToASTC), Me.wasmUASTCToBC7 && (Pe.LiteTranscoder_UASTC_BC7.WasmBinary = Me.wasmUASTCToBC7), Me.wasmUASTCToRGBA_UNORM && (Pe.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Me.wasmUASTCToRGBA_UNORM), Me.wasmUASTCToRGBA_SRGB && (Pe.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Me.wasmUASTCToRGBA_SRGB), Me.wasmUASTCToR8_UNORM && (Pe.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Me.wasmUASTCToR8_UNORM), Me.wasmUASTCToRG8_UNORM && (Pe.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Me.wasmUASTCToRG8_UNORM), Me.jsMSCTranscoder && (Pe.MSCTranscoder.JSModule = Me.jsMSCTranscoder), Me.wasmMSCTranscoder && (Pe.MSCTranscoder.WasmBinary = Me.wasmMSCTranscoder), Me.wasmZSTDDecoder && (Pe.ZSTDDecoder.WasmBinary = Me.wasmZSTDDecoder))
    }

    function Ke(ee) {
      let Me;
      "undefined" === typeof ee && "undefined" !== typeof KTX2DECODER && (ee = KTX2DECODER), onmessage = Pe => {
        if (Pe.data) switch (Pe.data.action) {
          case "init": {
            const Be = Pe.data.urls;
            Be && (Be.jsDecoderModule && "undefined" === typeof ee && (importScripts(Be.jsDecoderModule), ee = KTX2DECODER), Ue(Be)), Pe.data.wasmBinaries && Ue(void 0, {
              ...Pe.data.wasmBinaries,
              jsDecoderModule: ee
            }), Me = new ee.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ee.KTX2Decoder.DefaultDecoderOptions = Pe.data.options;
            break;
          case "decode":
            Me.decode(Pe.data.data, Pe.data.caps, Pe.data.options).then((ee => {
              const Me = [];
              for (let Pe = 0; Pe < ee.mipmaps.length; ++Pe) {
                const Be = ee.mipmaps[Pe];
                Be && Be.data && Me.push(Be.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ee
              }, Me)
            })).catch((ee => {
              postMessage({
                action: "decoded",
                success: !1,
                lN: ee
              })
            }))
        }
      }
    }! function(ee) {
      ee[ee.ETC1S = 0] = "ETC1S", ee[ee.UASTC4x4 = 1] = "UASTC4x4", ee[ee.RGBA32 = 2] = "RGBA32"
    }(Ee || (Ee = {})),
    function(ee) {
      ee[ee.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ee[ee.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ee[ee.BC7_RGBA = 1] = "BC7_RGBA", ee[ee.BC3_RGBA = 2] = "BC3_RGBA", ee[ee.BC1_RGB = 3] = "BC1_RGB", ee[ee.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ee[ee.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ee[ee.ETC2_RGBA = 6] = "ETC2_RGBA", ee[ee.ETC1_RGB = 7] = "ETC1_RGB", ee[ee.RGBA32 = 8] = "RGBA32", ee[ee.R8 = 9] = "R8", ee[ee.RG8 = 10] = "RG8"
    }(Ne || (Ne = {})),
    function(ee) {
      ee[ee.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ee[ee.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ee[ee.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ee[ee.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ee[ee.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ee[ee.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ee[ee.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ee[ee.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ee[ee.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ee[ee.RGBA8Format = 32856] = "RGBA8Format", ee[ee.R8Format = 33321] = "R8Format", ee[ee.RG8Format = 33323] = "RG8Format"
    }(Qe || (Qe = {}));
    class ke {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ee) {
        if (ke._WorkerPoolPromise || ke._DecoderModulePromise) return;
        const Me = {
          wasmBaseUrl: ge.f.ScriptBaseUrl,
          jsDecoderModule: ge.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: ge.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: ge.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: ge.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: ge.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: ge.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: ge.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: ge.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: ge.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: ge.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ee && "function" === typeof Worker && "undefined" !== typeof URL ? ke._WorkerPoolPromise = new Promise((Pe => {
          const Be = `${Ue}(${Ke})()`,
            fe = URL.createObjectURL(new Blob([Be], {
              type: "application/javascript"
            }));
          Pe(new Fe.c(ee, (async () => await async function(ee, Me, Pe) {
            return await new Promise(((Be, fe) => {
              const Ee = Me => {
                  ee.removeEventListener("error", Ee), ee.removeEventListener("message", Ne), fe(Me)
                },
                Ne = Me => {
                  "init" === Me.data.action && (ee.removeEventListener("error", Ee), ee.removeEventListener("message", Ne), Be(ee))
                };
              ee.addEventListener("error", Ee), ee.addEventListener("message", Ne), ee.postMessage({
                action: "init",
                urls: Pe,
                wasmBinaries: Me
              })
            }))
          }(new Worker(fe), void 0, Me))))
        })) : "undefined" === typeof ke._KTX2DecoderModule ? ke._DecoderModulePromise = ge.f.LoadBabylonScriptAsync(Me.jsDecoderModule).then((() => (ke._KTX2DecoderModule = KTX2DECODER, ke._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, ke._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Ue(Me, ke._KTX2DecoderModule), new ke._KTX2DecoderModule.KTX2Decoder))) : (ke._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, ke._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, ke._DecoderModulePromise = Promise.resolve(new ke._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ke.DefaultNumWorkers;
        this._engine = ee;
        const Pe = "object" === typeof Me && Me.workerPool || ke.WorkerPool;
        if (Pe) ke._WorkerPoolPromise = Promise.resolve(Pe);
        else {
          "object" === typeof Me ? ke._KTX2DecoderModule = Me?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (ke._KTX2DecoderModule = KTX2DECODER);
          const ee = "number" === typeof Me ? Me : Me.numWorkers ?? ke.DefaultNumWorkers;
          ke._Initialize(ee)
        }
      }
      async _uploadAsync(ee, Me, Pe) {
        const Be = await this._decodeAsync(ee, Pe);
        this._createTexture(Be, Me, Pe)
      }
      async _decodeAsync(ee, Me) {
        const Pe = this._engine.getCaps(),
          Be = {
            astc: !!Pe.astc,
            bptc: !!Pe.bptc,
            s3tc: !!Pe.s3tc,
            pvrtc: !!Pe.pvrtc,
            etc2: !!Pe.etc2,
            etc1: !!Pe.etc1
          };
        if (ke._WorkerPoolPromise) {
          const Pe = await ke._WorkerPoolPromise;
          return await new Promise(((fe, Ee) => {
            Pe.push(((Pe, Ne) => {
              const Qe = ee => {
                  Pe.removeEventListener("error", Qe), Pe.removeEventListener("message", Fe), Ee(ee), Ne()
                },
                Fe = ee => {
                  "decoded" === ee.data.action && (Pe.removeEventListener("error", Qe), Pe.removeEventListener("message", Fe), ee.data.success ? fe(ee.data.decodedData) : Ee({
                    message: ee.data.lN
                  }), Ne())
                };
              Pe.addEventListener("error", Qe), Pe.addEventListener("message", Fe), Pe.postMessage({
                action: "setDefaultDecoderOptions",
                options: ke.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const ge = new Uint8Array(ee.byteLength);
              ge.set(new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength)), Pe.postMessage({
                action: "decode",
                data: ge,
                caps: Be,
                options: Me
              }, [ge.buffer])
            }))
          }))
        }
        if (ke._DecoderModulePromise) {
          const Be = await ke._DecoderModulePromise;
          return ke.DefaultDecoderOptions.isDirty && (ke._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = ke.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((fe, Ee) => {
            Be.decode(ee, Pe, Me).then((ee => {
              fe(ee)
            })).catch((ee => {
              Ee({
                message: ee
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ee, Me, Pe) {
        if ((ee.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Me), Pe && (Pe.transcodedFormat = ee.transcodedFormat, Pe.isInGammaSpace = ee.isInGammaSpace, Pe.hasAlpha = ee.hasAlpha, Pe.transcoderName = ee.transcoderName);
        let Be = !0;
        switch (ee.transcodedFormat) {
          case 32856:
            Me.type = 0, Me.format = 5;
            break;
          case 33321:
            Me.type = 0, Me.format = 6;
            break;
          case 33323:
            Me.type = 0, Me.format = 7;
            break;
          default:
            Me.format = ee.transcodedFormat, Be = !1
        }
        if (Me._gammaSpace = ee.isInGammaSpace, Me.generateMipMaps = ee.mipmaps.length > 1, Me.width = ee.mipmaps[0].width, Me.height = ee.mipmaps[0].height, ee.errors) throw new Error("KTX2 container - could not transcode the data. " + ee.errors);
        for (let fe = 0; fe < ee.mipmaps.length; ++fe) {
          const Pe = ee.mipmaps[fe];
          if (!Pe || !Pe.data) throw new Error("KTX2 container - could not transcode one of the image");
          Be ? (Me.width = Pe.width, Me.height = Pe.height, this._engine._uploadDataToTextureDirectly(Me, Pe.data, 0, fe, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Me, ee.transcodedFormat, Pe.width, Pe.height, Pe.data, 0, fe)
        }
        Me._extension = ".ktx2", Me.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ee) {
        if (ee.byteLength >= 12) {
          const Me = new Uint8Array(ee.buffer, ee.byteOffset, 12);
          if (171 === Me[0] && 75 === Me[1] && 84 === Me[2] && 88 === Me[3] && 32 === Me[4] && 50 === Me[5] && 48 === Me[6] && 187 === Me[7] && 13 === Me[8] && 10 === Me[9] && 26 === Me[10] && 10 === Me[11]) return !0
        }
        return !1
      }
    }

    function ie(ee) {
      switch (ee) {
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
    ke.URLConfig = {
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
    }, ke.DefaultNumWorkers = ke.GetDefaultNumWorkers(), ke.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(ee) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== ee && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = ee, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(ee) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== ee && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = ee, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(ee) {
        this._forceRGBA !== ee && (this._forceRGBA = ee, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(ee) {
        this._forceR8 !== ee && (this._forceR8 = ee, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(ee) {
        this._forceRG8 !== ee && (this._forceRG8 = ee, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(ee) {
        this._bypassTranscoders !== ee && (this._bypassTranscoders = ee, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const ee = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (ee.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (ee.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (ee.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (ee.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (ee.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (ee.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [Ne.BC1_RGB, Ne.BC3_RGBA],
            yes: {
              transcodeFormat: Ne.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ee, ee
      }
    };
    class de {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Me, Pe, Be) {
        if (Array.isArray(ee)) return;
        Me._invertVScale = !Me.invertY;
        const Ee = Me.xd(),
          Ne = new fe(ee, 6),
          Qe = ie(Ne.glInternalFormat);
        null !== Qe ? (Me.format = Qe, Me._useSRGBBuffer = Ee._getUseSRGBBuffer(!0, !Me.generateMipMaps), Me._gammaSpace = !0) : Me.format = Ne.glInternalFormat;
        const Fe = Ne.numberOfMipmapLevels > 1 && Me.generateMipMaps;
        Ee._unpackFlipY(!0), Ne.uploadLevels(Me, Me.generateMipMaps), Me.width = Ne.pixelWidth, Me.height = Ne.pixelHeight, Ee._setCubeMapTextureParams(Me, Fe, Ne.numberOfMipmapLevels - 1), Me.isReady = !0, Me.onLoadedObservable.notifyObservers(Me), Me.onLoadedObservable.clear(), Be && Be()
      }
      loadData(ee, Me, Pe, Ee) {
        if (fe.IsValid(ee)) {
          Me._invertVScale = !Me.invertY;
          const Be = new fe(ee, 1),
            Ee = ie(Be.glInternalFormat);
          null !== Ee ? (Me.format = Ee, Me._useSRGBBuffer = Me.xd()._getUseSRGBBuffer(!0, !Me.generateMipMaps), Me._gammaSpace = !0) : Me.format = Be.glInternalFormat, Pe(Be.pixelWidth, Be.pixelHeight, Me.generateMipMaps, !0, (() => {
            Be.uploadLevels(Me, Me.generateMipMaps)
          }), Be.isInvalid)
        } else if (ke.IsValid(ee)) {
          new ke(Me.xd())._uploadAsync(ee, Me, Ee).then((() => {
            Pe(Me.width, Me.height, Me.generateMipMaps, !0, (() => {}), !1)
          }), (ee => {
            Be.d.Warn(`Failed to load KTX2 texture data: ${ee.message}`), Pe(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Be.d.Error("texture missing KTX identifier"), Pe(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  55520: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    class Be {
      constructor(ee) {
        this._pendingActions = new Array, this._workerInfos = ee.map((ee => ({
          workerPromise: Promise.resolve(ee),
          idle: !0
        })))
      }
      dispose() {
        for (const ee of this._workerInfos) ee.workerPromise.then((ee => {
          ee.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(ee) {
        this._executeOnIdleWorker(ee) || this._pendingActions.push(ee)
      }
      _executeOnIdleWorker(ee) {
        for (const Me of this._workerInfos)
          if (Me.idle) return this._execute(Me, ee), !0;
        return !1
      }
      _execute(ee, Me) {
        ee.idle = !1, ee.workerPromise.then((Pe => {
          Me(Pe, (() => {
            const Me = this._pendingActions.shift();
            Me ? this._execute(ee, Me) : ee.idle = !0
          }))
        }))
      }
    }
    class fe extends Be {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe.DefaultOptions;
        super([]), this._maxWorkers = ee, this._createWorkerAsync = Me, this._options = Pe
      }
      push(ee) {
        if (!this._executeOnIdleWorker(ee))
          if (this._workerInfos.length < this._maxWorkers) {
            const Me = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Me), this._execute(Me, ee)
          } else this._pendingActions.push(ee)
      }
      _execute(ee, Me) {
        ee.timeoutId && (clearTimeout(ee.timeoutId), delete ee.timeoutId), super._execute(ee, ((Pe, Be) => {
          Me(Pe, (() => {
            Be(), ee.idle && (ee.timeoutId = setTimeout((() => {
              ee.workerPromise.then((ee => {
                ee.terminate()
              }));
              const Me = this._workerInfos.indexOf(ee); - 1 !== Me && this._workerInfos.splice(Me, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    fe.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);