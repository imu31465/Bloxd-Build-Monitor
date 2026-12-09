export const id = 675;
export const ids = [675];
export const modules = {
  57654: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      _KTXTextureLoader: () => we
    });
    var le = je(42668);
    class Me {
      constructor(ee, Qe) {
        if (this.data = ee, this.isInvalid = !1, !Me.IsValid(ee)) return this.isInvalid = !0, void le.d.Error("texture missing KTX identifier");
        const je = Uint32Array.BYTES_PER_ELEMENT,
          ae = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * je),
          Re = 67305985 === ae.getUint32(0, !0);
        return this.glType = ae.getUint32(1 * je, Re), this.glTypeSize = ae.getUint32(2 * je, Re), this.glFormat = ae.getUint32(3 * je, Re), this.glInternalFormat = ae.getUint32(4 * je, Re), this.glBaseInternalFormat = ae.getUint32(5 * je, Re), this.pixelWidth = ae.getUint32(6 * je, Re), this.pixelHeight = ae.getUint32(7 * je, Re), this.pixelDepth = ae.getUint32(8 * je, Re), this.numberOfArrayElements = ae.getUint32(9 * je, Re), this.numberOfFaces = ae.getUint32(10 * je, Re), this.numberOfMipmapLevels = ae.getUint32(11 * je, Re), this.bytesOfKeyValueData = ae.getUint32(12 * je, Re), 0 !== this.glType ? (le.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (le.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (le.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Qe ? (le.d.Error("number of faces expected" + Qe + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Me.COMPRESSED_2D))
      }
      uploadLevels(ee, Qe) {
        switch (this.loadType) {
          case Me.COMPRESSED_2D:
            this._upload2DCompressedLevels(ee, Qe);
          case Me.TEX_2D:
          case Me.COMPRESSED_3D:
          case Me.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ee, Qe) {
        let je = Me.HEADER_LEN + this.bytesOfKeyValueData,
          le = this.pixelWidth,
          ae = this.pixelHeight;
        const Re = Qe ? this.numberOfMipmapLevels : 1;
        for (let Me = 0; Me < Re; Me++) {
          const Qe = new Int32Array(this.data.buffer, this.data.byteOffset + je, 1)[0];
          je += 4;
          for (let Re = 0; Re < this.numberOfFaces; Re++) {
            const ne = new Uint8Array(this.data.buffer, this.data.byteOffset + je, Qe);
            ee.Dw()._uploadCompressedDataToTextureDirectly(ee, ee.format, le, ae, ne, Re, Me), je += Qe, je += 3 - (Qe + 3) % 4
          }
          le = Math.max(1, .5 * le), ae = Math.max(1, .5 * ae)
        }
      }
      static IsValid(ee) {
        if (ee.byteLength >= 12) {
          const Qe = new Uint8Array(ee.buffer, ee.byteOffset, 12);
          if (171 === Qe[0] && 75 === Qe[1] && 84 === Qe[2] && 88 === Qe[3] && 32 === Qe[4] && 49 === Qe[5] && 49 === Qe[6] && 187 === Qe[7] && 13 === Qe[8] && 10 === Qe[9] && 26 === Qe[10] && 10 === Qe[11]) return !0
        }
        return !1
      }
    }
    Me.HEADER_LEN = 64, Me.COMPRESSED_2D = 0, Me.COMPRESSED_3D = 1, Me.TEX_2D = 2, Me.TEX_3D = 3;
    var ae, Re, ne, Ye = je(57658),
      re = je(44522);

    function oe(ee, Qe) {
      const je = Qe?.jsDecoderModule || KTX2DECODER;
      ee && (ee.wasmBaseUrl && (je.Transcoder.WasmBaseUrl = ee.wasmBaseUrl), ee.wasmUASTCToASTC && (je.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ee.wasmUASTCToASTC), ee.wasmUASTCToBC7 && (je.LiteTranscoder_UASTC_BC7.WasmModuleURL = ee.wasmUASTCToBC7), ee.wasmUASTCToRGBA_UNORM && (je.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ee.wasmUASTCToRGBA_UNORM), ee.wasmUASTCToRGBA_SRGB && (je.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ee.wasmUASTCToRGBA_SRGB), ee.wasmUASTCToR8_UNORM && (je.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ee.wasmUASTCToR8_UNORM), ee.wasmUASTCToRG8_UNORM && (je.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ee.wasmUASTCToRG8_UNORM), ee.jsMSCTranscoder && (je.MSCTranscoder.JSModuleURL = ee.jsMSCTranscoder), ee.wasmMSCTranscoder && (je.MSCTranscoder.WasmModuleURL = ee.wasmMSCTranscoder), ee.wasmZSTDDecoder && (je.ZSTDDecoder.WasmModuleURL = ee.wasmZSTDDecoder)), Qe && (Qe.wasmUASTCToASTC && (je.LiteTranscoder_UASTC_ASTC.WasmBinary = Qe.wasmUASTCToASTC), Qe.wasmUASTCToBC7 && (je.LiteTranscoder_UASTC_BC7.WasmBinary = Qe.wasmUASTCToBC7), Qe.wasmUASTCToRGBA_UNORM && (je.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Qe.wasmUASTCToRGBA_UNORM), Qe.wasmUASTCToRGBA_SRGB && (je.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Qe.wasmUASTCToRGBA_SRGB), Qe.wasmUASTCToR8_UNORM && (je.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Qe.wasmUASTCToR8_UNORM), Qe.wasmUASTCToRG8_UNORM && (je.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Qe.wasmUASTCToRG8_UNORM), Qe.jsMSCTranscoder && (je.MSCTranscoder.JSModule = Qe.jsMSCTranscoder), Qe.wasmMSCTranscoder && (je.MSCTranscoder.WasmBinary = Qe.wasmMSCTranscoder), Qe.wasmZSTDDecoder && (je.ZSTDDecoder.WasmBinary = Qe.wasmZSTDDecoder))
    }

    function Ke(ee) {
      let Qe;
      "undefined" === typeof ee && "undefined" !== typeof KTX2DECODER && (ee = KTX2DECODER), onmessage = je => {
        if (je.data) switch (je.data.action) {
          case "init": {
            const le = je.data.urls;
            le && (le.jsDecoderModule && "undefined" === typeof ee && (importScripts(le.jsDecoderModule), ee = KTX2DECODER), oe(le)), je.data.wasmBinaries && oe(void 0, {
              ...je.data.wasmBinaries,
              jsDecoderModule: ee
            }), Qe = new ee.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ee.KTX2Decoder.DefaultDecoderOptions = je.data.options;
            break;
          case "decode":
            Qe.decode(je.data.data, je.data.caps, je.data.options).then((ee => {
              const Qe = [];
              for (let je = 0; je < ee.mipmaps.length; ++je) {
                const le = ee.mipmaps[je];
                le && le.data && Qe.push(le.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ee
              }, Qe)
            })).catch((ee => {
              postMessage({
                action: "decoded",
                success: !1,
                Dr: ee
              })
            }))
        }
      }
    }! function(ee) {
      ee[ee.ETC1S = 0] = "ETC1S", ee[ee.UASTC4x4 = 1] = "UASTC4x4", ee[ee.RGBA32 = 2] = "RGBA32"
    }(ae || (ae = {})),
    function(ee) {
      ee[ee.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ee[ee.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ee[ee.BC7_RGBA = 1] = "BC7_RGBA", ee[ee.BC3_RGBA = 2] = "BC3_RGBA", ee[ee.BC1_RGB = 3] = "BC1_RGB", ee[ee.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ee[ee.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ee[ee.ETC2_RGBA = 6] = "ETC2_RGBA", ee[ee.ETC1_RGB = 7] = "ETC1_RGB", ee[ee.RGBA32 = 8] = "RGBA32", ee[ee.R8 = 9] = "R8", ee[ee.RG8 = 10] = "RG8"
    }(Re || (Re = {})),
    function(ee) {
      ee[ee.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ee[ee.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ee[ee.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ee[ee.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ee[ee.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ee[ee.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ee[ee.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ee[ee.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ee[ee.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ee[ee.RGBA8Format = 32856] = "RGBA8Format", ee[ee.R8Format = 33321] = "R8Format", ee[ee.RG8Format = 33323] = "RG8Format"
    }(ne || (ne = {}));
    class ie {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ee) {
        if (ie._WorkerPoolPromise || ie._DecoderModulePromise) return;
        const Qe = {
          wasmBaseUrl: re.f.ScriptBaseUrl,
          jsDecoderModule: re.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: re.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: re.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: re.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: re.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: re.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: re.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: re.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: re.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: re.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ee && "function" === typeof Worker && "undefined" !== typeof URL ? ie._WorkerPoolPromise = new Promise((je => {
          const le = `${oe}(${Ke})()`,
            Me = URL.createObjectURL(new Blob([le], {
              type: "application/javascript"
            }));
          je(new Ye.b(ee, (async () => await async function(ee, Qe, je) {
            return await new Promise(((le, Me) => {
              const ae = Qe => {
                  ee.removeEventListener("error", ae), ee.removeEventListener("message", Re), Me(Qe)
                },
                Re = Qe => {
                  "init" === Qe.data.action && (ee.removeEventListener("error", ae), ee.removeEventListener("message", Re), le(ee))
                };
              ee.addEventListener("error", ae), ee.addEventListener("message", Re), ee.postMessage({
                action: "init",
                urls: je,
                wasmBinaries: Qe
              })
            }))
          }(new Worker(Me), void 0, Qe))))
        })) : "undefined" === typeof ie._KTX2DecoderModule ? ie._DecoderModulePromise = re.f.LoadBabylonScriptAsync(Qe.jsDecoderModule).then((() => (ie._KTX2DecoderModule = KTX2DECODER, ie._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, ie._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, oe(Qe, ie._KTX2DecoderModule), new ie._KTX2DecoderModule.KTX2Decoder))) : (ie._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, ie._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, ie._DecoderModulePromise = Promise.resolve(new ie._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ie.DefaultNumWorkers;
        this._engine = ee;
        const je = "object" === typeof Qe && Qe.workerPool || ie.WorkerPool;
        if (je) ie._WorkerPoolPromise = Promise.resolve(je);
        else {
          "object" === typeof Qe ? ie._KTX2DecoderModule = Qe?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (ie._KTX2DecoderModule = KTX2DECODER);
          const ee = "number" === typeof Qe ? Qe : Qe.numWorkers ?? ie.DefaultNumWorkers;
          ie._Initialize(ee)
        }
      }
      async _uploadAsync(ee, Qe, je) {
        const le = await this._decodeAsync(ee, je);
        this._createTexture(le, Qe, je)
      }
      async _decodeAsync(ee, Qe) {
        const je = this._engine.getCaps(),
          le = {
            astc: !!je.astc,
            bptc: !!je.bptc,
            s3tc: !!je.s3tc,
            pvrtc: !!je.pvrtc,
            etc2: !!je.etc2,
            etc1: !!je.etc1
          };
        if (ie._WorkerPoolPromise) {
          const je = await ie._WorkerPoolPromise;
          return await new Promise(((Me, ae) => {
            je.push(((je, Re) => {
              const ne = ee => {
                  je.removeEventListener("error", ne), je.removeEventListener("message", Ye), ae(ee), Re()
                },
                Ye = ee => {
                  "decoded" === ee.data.action && (je.removeEventListener("error", ne), je.removeEventListener("message", Ye), ee.data.success ? Me(ee.data.decodedData) : ae({
                    message: ee.data.Dr
                  }), Re())
                };
              je.addEventListener("error", ne), je.addEventListener("message", Ye), je.postMessage({
                action: "setDefaultDecoderOptions",
                options: ie.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const re = new Uint8Array(ee.byteLength);
              re.set(new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength)), je.postMessage({
                action: "decode",
                data: re,
                caps: le,
                options: Qe
              }, [re.buffer])
            }))
          }))
        }
        if (ie._DecoderModulePromise) {
          const le = await ie._DecoderModulePromise;
          return ie.DefaultDecoderOptions.isDirty && (ie._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = ie.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Me, ae) => {
            le.decode(ee, je, Qe).then((ee => {
              Me(ee)
            })).catch((ee => {
              ae({
                message: ee
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ee, Qe, je) {
        if ((ee.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Qe), je && (je.transcodedFormat = ee.transcodedFormat, je.isInGammaSpace = ee.isInGammaSpace, je.hasAlpha = ee.hasAlpha, je.transcoderName = ee.transcoderName);
        let le = !0;
        switch (ee.transcodedFormat) {
          case 32856:
            Qe.type = 0, Qe.format = 5;
            break;
          case 33321:
            Qe.type = 0, Qe.format = 6;
            break;
          case 33323:
            Qe.type = 0, Qe.format = 7;
            break;
          default:
            Qe.format = ee.transcodedFormat, le = !1
        }
        if (Qe._gammaSpace = ee.isInGammaSpace, Qe.generateMipMaps = ee.mipmaps.length > 1, Qe.width = ee.mipmaps[0].width, Qe.height = ee.mipmaps[0].height, ee.errors) throw new Error("KTX2 container - could not transcode the data. " + ee.errors);
        for (let Me = 0; Me < ee.mipmaps.length; ++Me) {
          const je = ee.mipmaps[Me];
          if (!je || !je.data) throw new Error("KTX2 container - could not transcode one of the image");
          le ? (Qe.width = je.width, Qe.height = je.height, this._engine._uploadDataToTextureDirectly(Qe, je.data, 0, Me, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Qe, ee.transcodedFormat, je.width, je.height, je.data, 0, Me)
        }
        Qe._extension = ".ktx2", Qe.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ee) {
        if (ee.byteLength >= 12) {
          const Qe = new Uint8Array(ee.buffer, ee.byteOffset, 12);
          if (171 === Qe[0] && 75 === Qe[1] && 84 === Qe[2] && 88 === Qe[3] && 32 === Qe[4] && 50 === Qe[5] && 48 === Qe[6] && 187 === Qe[7] && 13 === Qe[8] && 10 === Qe[9] && 26 === Qe[10] && 10 === Qe[11]) return !0
        }
        return !1
      }
    }

    function Ae(ee) {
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
    ie.URLConfig = {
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
    }, ie.DefaultNumWorkers = ie.GetDefaultNumWorkers(), ie.DefaultDecoderOptions = new class {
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
            transcodeFormat: [Re.BC1_RGB, Re.BC3_RGBA],
            yes: {
              transcodeFormat: Re.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ee, ee
      }
    };
    class we {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Qe, je, le) {
        if (Array.isArray(ee)) return;
        Qe._invertVScale = !Qe.invertY;
        const ae = Qe.Dw(),
          Re = new Me(ee, 6),
          ne = Ae(Re.glInternalFormat);
        null !== ne ? (Qe.format = ne, Qe._useSRGBBuffer = ae._getUseSRGBBuffer(!0, !Qe.generateMipMaps), Qe._gammaSpace = !0) : Qe.format = Re.glInternalFormat;
        const Ye = Re.numberOfMipmapLevels > 1 && Qe.generateMipMaps;
        ae._unpackFlipY(!0), Re.uploadLevels(Qe, Qe.generateMipMaps), Qe.width = Re.pixelWidth, Qe.height = Re.pixelHeight, ae._setCubeMapTextureParams(Qe, Ye, Re.numberOfMipmapLevels - 1), Qe.isReady = !0, Qe.onLoadedObservable.notifyObservers(Qe), Qe.onLoadedObservable.clear(), le && le()
      }
      loadData(ee, Qe, je, ae) {
        if (Me.IsValid(ee)) {
          Qe._invertVScale = !Qe.invertY;
          const le = new Me(ee, 1),
            ae = Ae(le.glInternalFormat);
          null !== ae ? (Qe.format = ae, Qe._useSRGBBuffer = Qe.Dw()._getUseSRGBBuffer(!0, !Qe.generateMipMaps), Qe._gammaSpace = !0) : Qe.format = le.glInternalFormat, je(le.pixelWidth, le.pixelHeight, Qe.generateMipMaps, !0, (() => {
            le.uploadLevels(Qe, Qe.generateMipMaps)
          }), le.isInvalid)
        } else if (ie.IsValid(ee)) {
          new ie(Qe.Dw())._uploadAsync(ee, Qe, ae).then((() => {
            je(Qe.width, Qe.height, Qe.generateMipMaps, !0, (() => {}), !1)
          }), (ee => {
            le.d.Warn(`Failed to load KTX2 texture data: ${ee.message}`), je(0, 0, !1, !1, (() => {}), !0)
          }))
        } else le.d.Error("texture missing KTX identifier"), je(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  57658: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me
    });
    class le {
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
        for (const Qe of this._workerInfos)
          if (Qe.idle) return this._execute(Qe, ee), !0;
        return !1
      }
      _execute(ee, Qe) {
        ee.idle = !1, ee.workerPromise.then((je => {
          Qe(je, (() => {
            const Qe = this._pendingActions.shift();
            Qe ? this._execute(ee, Qe) : ee.idle = !0
          }))
        }))
      }
    }
    class Me extends le {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.DefaultOptions;
        super([]), this._maxWorkers = ee, this._createWorkerAsync = Qe, this._options = je
      }
      push(ee) {
        if (!this._executeOnIdleWorker(ee))
          if (this._workerInfos.length < this._maxWorkers) {
            const Qe = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Qe), this._execute(Qe, ee)
          } else this._pendingActions.push(ee)
      }
      _execute(ee, Qe) {
        ee.timeoutId && (clearTimeout(ee.timeoutId), delete ee.timeoutId), super._execute(ee, ((je, le) => {
          Qe(je, (() => {
            le(), ee.idle && (ee.timeoutId = setTimeout((() => {
              ee.workerPromise.then((ee => {
                ee.terminate()
              }));
              const Qe = this._workerInfos.indexOf(ee); - 1 !== Qe && this._workerInfos.splice(Qe, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Me.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);