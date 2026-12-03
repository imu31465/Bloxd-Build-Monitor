export const id = 661;
export const ids = [661];
export const modules = {
  56855: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      _ENVTextureLoader: () => hU
    });
    var tU = FU(43705),
      aU = FU(40401),
      gU = FU(40429),
      pU = FU(43759),
      nU = FU(43616),
      NU = FU(43761),
      dU = (FU(43850), FU(56862)),
      AU = FU(42047),
      oU = (FU(56877), FU(56888), FU(43825));
    const WU = "image/png",
      KU = [134, 22, 135, 150, 246, 214, 150, 54];

    function xU(UU) {
      const uU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      let FU = 0;
      for (let pU = 0; pU < KU.length; pU++)
        if (uU.getUint8(FU++) !== KU[pU]) return AU.c.Error("Not a babylon environment map"), null;
      let tU, aU = "";
      for (; tU = uU.getUint8(FU++);) aU += String.fromCharCode(tU);
      let gU = JSON.parse(aU);
      return gU = LU(gU), gU.binaryDataPosition = FU, gU.specular && (gU.specular.lodGenerationScale = gU.specular.lodGenerationScale || .8), gU
    }

    function LU(UU) {
      if (UU.version > 2) throw new Error(`Unsupported babylon environment map version "${UU.version}". Latest supported version is "2".`);
      return 2 === UU.version ? UU : UU = {
        ...UU,
        version: 2,
        imageType: WU
      }
    }

    function eU(UU, uU) {
      const FU = (uU = LU(uU)).specular;
      let tU = Math.log2(uU.width);
      if (tU = Math.round(tU) + 1, FU.mipmaps.length !== 6 * tU) throw new Error(`Unsupported specular mipmaps number "${FU.mipmaps.length}"`);
      const aU = new Array(tU);
      for (let gU = 0; gU < tU; gU++) {
        aU[gU] = new Array(6);
        for (let tU = 0; tU < 6; tU++) {
          const pU = FU.mipmaps[6 * gU + tU];
          aU[gU][tU] = new Uint8Array(UU.buffer, UU.byteOffset + uU.binaryDataPosition + pU.position, pU.length)
        }
      }
      return aU
    }

    function bU(UU, uU) {
      uU = LU(uU);
      const FU = new Array(6),
        tU = uU.irradiance?.irradianceTexture;
      if (tU) {
        if (6 !== tU.faces.length) throw new Error(`Incorrect irradiance texture faces number "${tU.faces.length}"`);
        for (let aU = 0; aU < 6; aU++) {
          const gU = tU.faces[aU];
          FU[aU] = new Uint8Array(UU.buffer, UU.byteOffset + uU.binaryDataPosition + gU.position, gU.length)
        }
      }
      return FU
    }

    function qU(UU, uU, FU) {
      const tU = (FU = LU(FU)).specular;
      if (!tU) return Promise.resolve([]);
      UU._lodGenerationScale = tU.lodGenerationScale;
      const gU = [],
        pU = eU(uU, FU);
      gU.push(vU(UU, pU, FU.imageType));
      const nU = FU.irradiance?.irradianceTexture;
      if (nU) {
        const tU = bU(uU, FU);
        let pU = null;
        FU.irradiance?.irradianceTexture?.dominantDirection && (pU = aU.p.FromArray(FU.irradiance.irradianceTexture.dominantDirection)), gU.push(iU(UU, tU, nU.size, FU.imageType, pU))
      }
      return Promise.all(gU)
    }
    async function CU(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
      return await new Promise(((oU, WU) => {
        if (FU) {
          const FU = uU.createTexture(null, !0, !0, null, 1, null, (UU => {
            WU(UU)
          }), UU);
          tU?.onEffectCreatedObservable.addOnce((nU => {
            nU.executeWhenCompiled((() => {
              tU.externalTextureSamplerBinding = !0, tU.onApply = tU => {
                tU._bindTexture("textureSampler", FU), tU.setFloat2("scale", 1, uU._features.needsInvertingBitmap && UU instanceof ImageBitmap ? -1 : 1)
              }, uU.scenes.length && (uU.scenes[0].postProcessManager.directRender([tU], dU, !0, gU, pU), uU.restoreDefaultFramebuffer(), FU.dispose(), URL.revokeObjectURL(aU), oU())
            }))
          }))
        } else {
          if (uU._uploadImageToTexture(AU, UU, gU, pU), nU) {
            const FU = NU[pU];
            FU && uU._uploadImageToTexture(FU._texture, UU, gU, 0)
          }
          oU()
        }
      }))
    }
    async function vU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WU;
      const tU = UU.uL();
      UU.format = 5, UU.type = 0, UU.generateMipMaps = !0, UU._cachedAnisotropicFilteringLevel = null, tU.updateTextureSamplingMode(3, UU), await sU(UU, uU, !0, FU), UU.isReady = !0
    }
    async function iU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WU,
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const gU = UU.uL(),
        pU = new nU.b(gU, 5),
        dU = new NU.e(gU, pU);
      UU._irradianceTexture = dU, dU._dominantDirection = aU, pU.isCube = !0, pU.format = 5, pU.type = 0, pU.generateMipMaps = !0, pU._cachedAnisotropicFilteringLevel = null, pU.generateMipMaps = !0, pU.width = FU, pU.height = FU, gU.updateTextureSamplingMode(3, pU), await sU(pU, [uU], !1, tU), gU.generateMipMapsForCubemap(pU), pU.isReady = !0
    }
    async function sU(UU, uU, aU) {
      let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WU;
      if (!(0, tU.g)(UU.width)) throw new Error("Texture size must be a power of two");
      const AU = (0, gU.ILog2)(UU.width) + 1,
        KU = UU.uL();
      let xU = !1,
        LU = !1,
        eU = null,
        bU = null,
        qU = null;
      const vU = KU.getCaps();
      vU.textureLOD ? KU._features.supportRenderAndCopyToLodForFloatTextures ? vU.textureHalfFloatRender && vU.textureHalfFloatLinearFiltering ? (xU = !0, UU.type = 2) : vU.textureFloatRender && vU.textureFloatLinearFiltering && (xU = !0, UU.type = 1) : xU = !1 : (xU = !1, LU = aU);
      let iU = 0;
      if (xU) KU.isWebGPU ? (iU = 1, await FU.e(695).then((() => FU(67460)))) : await FU.e(677).then((() => FU(67462))), eU = new dU.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, KU, !1, void 0, UU.type, void 0, null, !1, void 0, iU), UU._isRGBD = !1, UU.invertY = !1, bU = KU.createRenderTargetCubeTexture(UU.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: UU.type,
        format: 5
      });
      else if (UU._isRGBD = !0, UU.invertY = !0, LU) {
        const uU = 3;
        qU = {};
        const FU = UU._lodGenerationScale,
          tU = UU._lodGenerationOffset;
        for (let aU = 0; aU < uU; aU++) {
          const gU = (AU - 1) * FU + tU,
            pU = tU + (gU - tU) * (1 - aU / (uU - 1)),
            dU = Math.round(Math.min(Math.max(pU, 0), gU)),
            oU = new nU.b(KU, 2);
          oU.isCube = !0, oU.invertY = !0, oU.generateMipMaps = !1, KU.updateTextureSamplingMode(2, oU);
          const WU = new NU.e(null);
          switch (WU._isCube = !0, WU._texture = oU, qU[dU] = WU, aU) {
            case 0:
              UU._lodTextureLow = WU;
              break;
            case 1:
              UU._lodTextureMid = WU;
              break;
            case 2:
              UU._lodTextureHigh = WU
          }
        }
      }
      const sU = [];
      for (let FU = 0; FU < uU.length; FU++)
        for (let tU = 0; tU < 6; tU++) {
          const aU = uU[FU][tU],
            gU = (0, oU.n)(aU),
            nU = new Blob([gU], {
              type: pU
            }),
            NU = URL.createObjectURL(nU);
          let dU;
          if (KU._features.forceBitmapOverHTMLImageElement) dU = KU.createImageBitmap(nU, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async uU => await CU(uU, KU, xU, eU, NU, tU, FU, LU, qU, bU, UU)));
          else {
            const uU = new Image;
            uU.src = NU, dU = new Promise(((aU, gU) => {
              uU.onload = () => {
                CU(uU, KU, xU, eU, NU, tU, FU, LU, qU, bU, UU).then((() => aU())).catch((UU => {
                  gU(UU)
                }))
              }, uU.onerror = UU => {
                gU(UU)
              }
            }))
          }
          sU.push(dU)
        }
      if (await Promise.all(sU), uU.length < AU) {
        let FU;
        const tU = Math.pow(2, AU - 1 - uU.length),
          aU = tU * tU * 4;
        switch (UU.type) {
          case 0:
            FU = new Uint8Array(aU);
            break;
          case 2:
            FU = new Uint16Array(aU);
            break;
          case 1:
            FU = new Float32Array(aU)
        }
        for (let gU = uU.length; gU < AU; gU++)
          for (let uU = 0; uU < 6; uU++) KU._uploadArrayBufferViewToTexture(bU?.texture || UU, FU, uU, gU)
      }
      if (bU) {
        const uU = UU._irradianceTexture;
        UU._irradianceTexture = null, KU._releaseTexture(UU), bU._swapAndDie(UU), UU._irradianceTexture = uU
      }
      eU && eU.dispose(), LU && (UU._lodTextureHigh && UU._lodTextureHigh._texture && (UU._lodTextureHigh._texture.isReady = !0), UU._lodTextureMid && UU._lodTextureMid._texture && (UU._lodTextureMid._texture.isReady = !0), UU._lodTextureLow && UU._lodTextureLow._texture && (UU._lodTextureLow._texture.isReady = !0))
    }

    function GU(UU, uU) {
      const FU = (uU = LU(uU)).irradiance;
      if (!FU) return;
      const tU = new pU.e;
      aU.p.FromArrayToRef(FU.x, 0, tU.x), aU.p.FromArrayToRef(FU.y, 0, tU.y), aU.p.FromArrayToRef(FU.z, 0, tU.z), aU.p.FromArrayToRef(FU.xx, 0, tU.xx), aU.p.FromArrayToRef(FU.yy, 0, tU.yy), aU.p.FromArrayToRef(FU.zz, 0, tU.zz), aU.p.FromArrayToRef(FU.yz, 0, tU.yz), aU.p.FromArrayToRef(FU.zx, 0, tU.zx), aU.p.FromArrayToRef(FU.xy, 0, tU.xy), UU._sphericalPolynomial = tU
    }
    var PU = FU(56891);
    class hU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, uU, FU, tU, aU) {
        if (Array.isArray(UU)) return;
        const gU = xU(UU);
        if (gU) {
          uU.width = gU.width, uU.height = gU.width;
          try {
            (0, PU.c)(), GU(uU, gU), qU(uU, UU, gU).then((() => {
              uU.isReady = !0, uU.onLoadedObservable.notifyObservers(uU), uU.onLoadedObservable.clear(), tU && tU()
            }), (UU => {
              aU?.("Can not upload environment levels", UU)
            }))
          } catch (pU) {
            aU?.("Can not upload environment file", pU)
          }
        } else aU && aU("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  56891: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU = FU(56837),
      aU = FU(43761);
    let gU = !1;

    function pU() {
      gU || (gU = !0, aU.e.prototype._sphericalPolynomialTargetSize = 0, aU.e.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(aU.e.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((UU => {
              this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(UU) {
          this._texture && (this._texture._sphericalPolynomial = UU)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  56837: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU
    });
    var tU = FU(40401),
      aU = FU(40429),
      gU = FU(43759),
      pU = FU(40409),
      nU = FU(40516);
    class NU {
      constructor(UU, uU, FU, tU) {
        this.name = UU, this.worldAxisForNormal = uU, this.worldAxisForFileX = FU, this.worldAxisForFileY = tU
      }
    }
    class dU {
      static _NearestPow2Floor(UU) {
        return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(UU) {
        if (!UU.isCube) return null;
        UU.vY()?.uL().flushFramebuffer();
        const uU = UU.getSize().width,
          FU = UU._sphericalPolynomialTargetSize,
          tU = FU > 0 ? this._NearestPow2Floor(FU) : 0,
          aU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
          gU = tU > 0 && tU < uU && aU,
          pU = gU ? Math.max(0, Math.round(Math.log2(uU / tU))) : 0,
          nU = gU ? Math.max(1, Math.floor(uU / Math.pow(2, pU))) : uU,
          NU = UU.readPixels(0, pU, void 0, !1),
          dU = UU.readPixels(1, pU, void 0, !1);
        let AU, oU;
        UU.isRenderTarget ? (AU = UU.readPixels(3, pU, void 0, !1), oU = UU.readPixels(2, pU, void 0, !1)) : (AU = UU.readPixels(2, pU, void 0, !1), oU = UU.readPixels(3, pU, void 0, !1));
        const WU = UU.readPixels(4, pU, void 0, !1),
          KU = UU.readPixels(5, pU, void 0, !1),
          xU = UU.gammaSpace,
          LU = tU > 0 && tU < uU && !gU;
        return new Promise((UU => {
          Promise.all([dU, NU, AU, oU, WU, KU]).then((FU => {
            let [aU, gU, pU, NU, dU, AU] = FU, oU = nU;
            if (LU) {
              const UU = 4;
              aU = this._DownsampleFace(aU, uU, tU, UU), gU = this._DownsampleFace(gU, uU, tU, UU), pU = this._DownsampleFace(pU, uU, tU, UU), NU = this._DownsampleFace(NU, uU, tU, UU), dU = this._DownsampleFace(dU, uU, tU, UU), AU = this._DownsampleFace(AU, uU, tU, UU), oU = tU
            }
            const WU = {
              size: oU,
              right: gU,
              left: aU,
              up: pU,
              down: NU,
              front: dU,
              back: AU,
              format: 5,
              type: aU instanceof Float32Array ? 1 : 0,
              gammaSpace: xU
            };
            UU(this.ConvertCubeMapToSphericalPolynomial(WU))
          }))
        }))
      }
      static _AreaElement(UU, uU) {
        return Math.atan2(UU * uU, Math.sqrt(UU * UU + uU * uU + 1))
      }
      static _DownsampleFace(UU, uU, FU, tU) {
        const aU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
          gU = FU * FU * tU,
          pU = new Float32Array(gU),
          nU = uU / FU,
          NU = 1 / (nU * nU);
        for (let AU = 0; AU < FU; AU++) {
          const UU = Math.floor(AU * nU),
            gU = Math.floor((AU + 1) * nU);
          for (let dU = 0; dU < FU; dU++) {
            const oU = Math.floor(dU * nU),
              WU = Math.floor((dU + 1) * nU),
              KU = (AU * FU + dU) * tU;
            for (let FU = 0; FU < tU; FU++) {
              let nU = 0;
              for (let pU = UU; pU < gU; pU++)
                for (let UU = oU; UU < WU; UU++) nU += aU[(pU * uU + UU) * tU + FU];
              pU[KU + FU] = nU * NU
            }
          }
        }
        if (UU instanceof Float32Array) return pU;
        const dU = new(0, UU.constructor)(gU);
        for (let AU = 0; AU < gU; AU++) dU[AU] = pU[AU] + .5 | 0;
        return dU
      }
      static ConvertCubeMapToSphericalPolynomial(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FU = uU > 0 ? this._NearestPow2Floor(uU) : 0;
        if (FU > 0 && UU.size > FU) {
          const uU = 5 === UU.format ? 4 : 3,
            tU = ["right", "left", "up", "down", "front", "back"],
            aU = {};
          for (const gU of tU) aU[gU] = this._DownsampleFace(UU[gU], UU.size, FU, uU);
          UU = {
            ...UU,
            ...aU,
            size: FU
          }
        }
        const tU = new gU.b;
        let NU = 0;
        const dU = 2 / UU.size,
          AU = dU,
          oU = .5 * dU,
          WU = oU - 1;
        for (let gU = 0; gU < 6; gU++) {
          const uU = this._FileFaces[gU],
            FU = UU[uU.name];
          let KU = WU;
          const xU = 5 === UU.format ? 4 : 3;
          for (let gU = 0; gU < UU.size; gU++) {
            let LU = WU;
            for (let AU = 0; AU < UU.size; AU++) {
              const WU = uU.worldAxisForFileX.scale(LU).add(uU.worldAxisForFileY.scale(KU)).add(uU.worldAxisForNormal);
              WU.normalize();
              const eU = this._AreaElement(LU - oU, KU - oU) - this._AreaElement(LU - oU, KU + oU) - this._AreaElement(LU + oU, KU - oU) + this._AreaElement(LU + oU, KU + oU);
              let bU = FU[gU * UU.size * xU + AU * xU + 0],
                qU = FU[gU * UU.size * xU + AU * xU + 1],
                CU = FU[gU * UU.size * xU + AU * xU + 2];
              isNaN(bU) && (bU = 0), isNaN(qU) && (qU = 0), isNaN(CU) && (CU = 0), 0 === UU.type && (bU /= 255, qU /= 255, CU /= 255), UU.gammaSpace && (bU = Math.pow((0, aU.Clamp)(bU), pU.k), qU = Math.pow((0, aU.Clamp)(qU), pU.k), CU = Math.pow((0, aU.Clamp)(CU), pU.k));
              const vU = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const UU = Math.max(bU, qU, CU);
                if (UU > vU) {
                  const uU = vU / UU;
                  bU *= uU, qU *= uU, CU *= uU
                }
              } else bU = (0, aU.Clamp)(bU, 0, vU), qU = (0, aU.Clamp)(qU, 0, vU), CU = (0, aU.Clamp)(CU, 0, vU);
              const iU = new nU.c(bU, qU, CU);
              tU.addLight(WU, iU, eU), NU += eU, LU += dU
            }
            KU += AU
          }
        }
        const KU = 6 * (4 * Math.PI) / 6 / NU;
        return tU.scaleInPlace(KU), tU.convertIncidentRadianceToIrradiance(), tU.convertIrradianceToLambertianRadiance(), gU.e.FromHarmonics(tU)
      }
    }
    dU._FileFaces = [new NU("right", new tU.p(1, 0, 0), new tU.p(0, 0, -1), new tU.p(0, -1, 0)), new NU("left", new tU.p(-1, 0, 0), new tU.p(0, 0, 1), new tU.p(0, -1, 0)), new NU("up", new tU.p(0, 1, 0), new tU.p(1, 0, 0), new tU.p(0, 0, 1)), new NU("down", new tU.p(0, -1, 0), new tU.p(1, 0, 0), new tU.p(0, 0, -1)), new NU("front", new tU.p(0, 0, 1), new tU.p(1, 0, 0), new tU.p(0, -1, 0)), new NU("back", new tU.p(0, 0, -1), new tU.p(-1, 0, 0), new tU.p(0, -1, 0))], dU.MAX_HDRI_VALUE = 4096, dU.PRESERVE_CLAMPED_COLORS = !1
  },
  56877: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(56862),
      aU = FU(56880);
    class gU {
      static ExpandRGBDTexture(UU) {
        const uU = UU._texture;
        if (!uU || !UU.isRGBD) return;
        const aU = uU.uL(),
          gU = aU.getCaps(),
          pU = uU.isReady;
        let nU = !1;
        gU.textureHalfFloatRender && gU.textureHalfFloatLinearFiltering ? (nU = !0, uU.type = 2) : gU.textureFloatRender && gU.textureFloatLinearFiltering && (nU = !0, uU.type = 1), nU && (uU.isReady = !1, uU._isRGBD = !1, uU.invertY = !1);
        const NU = async () => {
          const gU = aU.isWebGPU,
            pU = gU ? 1 : 0;
          uU.isReady = !1, gU ? await FU.e(695).then((() => FU(67460))) : await FU.e(677).then((() => FU(67462)));
          const nU = new tU.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, aU, !1, void 0, uU.type, void 0, null, !1, void 0, pU);
          nU.externalTextureSamplerBinding = !0;
          const NU = aU.createRenderTargetTexture(uU.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: uU.samplingMode,
            type: uU.type,
            format: 5
          });
          nU.onEffectCreatedObservable.addOnce((FU => {
            FU.executeWhenCompiled((() => {
              nU.onApply = UU => {
                UU._bindTexture("textureSampler", uU), UU.setFloat2("scale", 1, 1)
              }, UU.vY()?.postProcessManager.directRender([nU], NU, !0), aU.restoreDefaultFramebuffer(), aU._releaseTexture(uU), nU && nU.dispose(), NU._swapAndDie(uU), uU.isReady = !0
            }))
          }))
        };
        nU && (pU ? NU() : UU.onLoadObservable.addOnce(NU))
      }
      static async EncodeTextureToRGBD(UU, uU) {
        let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return uU.uL().isWebGPU ? await FU.e(696).then((() => FU(67478))) : await FU.e(678).then((() => FU(67472))), await (0, aU.c)("rgbdEncode", UU, uU, tU, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);