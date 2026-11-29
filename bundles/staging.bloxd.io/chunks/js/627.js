export const id = 627;
export const ids = [627];
export const modules = {
  54183: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      _ENVTextureLoader: () => ZX
    });
    var fX = CX(41911),
      aX = CX(38547),
      nX = CX(38584),
      AX = CX(41958),
      oX = CX(41806),
      iX = CX(41962),
      LX = (CX(42062), CX(54192)),
      cX = CX(40278),
      dX = (CX(54202), CX(54226), CX(42042));
    const hX = "image/png",
      PX = [134, 22, 135, 150, 246, 214, 150, 54];

    function GX(XX) {
      const RX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
      let CX = 0;
      for (let AX = 0; AX < PX.length; AX++)
        if (RX.getUint8(CX++) !== PX[AX]) return cX.e.Error("Not a babylon environment map"), null;
      let fX, aX = "";
      for (; fX = RX.getUint8(CX++);) aX += String.fromCharCode(fX);
      let nX = JSON.parse(aX);
      return nX = NX(nX), nX.binaryDataPosition = CX, nX.specular && (nX.specular.lodGenerationScale = nX.specular.lodGenerationScale || .8), nX
    }

    function NX(XX) {
      if (XX.version > 2) throw new Error(`Unsupported babylon environment map version "${XX.version}". Latest supported version is "2".`);
      return 2 === XX.version ? XX : XX = {
        ...XX,
        version: 2,
        imageType: hX
      }
    }

    function eX(XX, RX) {
      const CX = (RX = NX(RX)).specular;
      let fX = Math.log2(RX.width);
      if (fX = Math.round(fX) + 1, CX.mipmaps.length !== 6 * fX) throw new Error(`Unsupported specular mipmaps number "${CX.mipmaps.length}"`);
      const aX = new Array(fX);
      for (let nX = 0; nX < fX; nX++) {
        aX[nX] = new Array(6);
        for (let fX = 0; fX < 6; fX++) {
          const AX = CX.mipmaps[6 * nX + fX];
          aX[nX][fX] = new Uint8Array(XX.buffer, XX.byteOffset + RX.binaryDataPosition + AX.position, AX.length)
        }
      }
      return aX
    }

    function bX(XX, RX) {
      RX = NX(RX);
      const CX = new Array(6),
        fX = RX.irradiance?.irradianceTexture;
      if (fX) {
        if (6 !== fX.faces.length) throw new Error(`Incorrect irradiance texture faces number "${fX.faces.length}"`);
        for (let aX = 0; aX < 6; aX++) {
          const nX = fX.faces[aX];
          CX[aX] = new Uint8Array(XX.buffer, XX.byteOffset + RX.binaryDataPosition + nX.position, nX.length)
        }
      }
      return CX
    }

    function QX(XX, RX, CX) {
      const fX = (CX = NX(CX)).specular;
      if (!fX) return Promise.resolve([]);
      XX._lodGenerationScale = fX.lodGenerationScale;
      const nX = [],
        AX = eX(RX, CX);
      nX.push(uX(XX, AX, CX.imageType));
      const oX = CX.irradiance?.irradianceTexture;
      if (oX) {
        const fX = bX(RX, CX);
        let AX = null;
        CX.irradiance?.irradianceTexture?.dominantDirection && (AX = aX.r.FromArray(CX.irradiance.irradianceTexture.dominantDirection)), nX.push(jX(XX, fX, oX.size, CX.imageType, AX))
      }
      return Promise.all(nX)
    }
    async function TX(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
      return await new Promise(((dX, hX) => {
        if (CX) {
          const CX = RX.createTexture(null, !0, !0, null, 1, null, (XX => {
            hX(XX)
          }), XX);
          fX?.onEffectCreatedObservable.addOnce((oX => {
            oX.executeWhenCompiled((() => {
              fX.externalTextureSamplerBinding = !0, fX.onApply = fX => {
                fX._bindTexture("textureSampler", CX), fX.setFloat2("scale", 1, RX._features.needsInvertingBitmap && XX instanceof ImageBitmap ? -1 : 1)
              }, RX.scenes.length && (RX.scenes[0].postProcessManager.directRender([fX], LX, !0, nX, AX), RX.restoreDefaultFramebuffer(), CX.dispose(), URL.revokeObjectURL(aX), dX())
            }))
          }))
        } else {
          if (RX._uploadImageToTexture(cX, XX, nX, AX), oX) {
            const CX = iX[AX];
            CX && RX._uploadImageToTexture(CX._texture, XX, nX, 0)
          }
          dX()
        }
      }))
    }
    async function uX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hX;
      const fX = XX.gG();
      XX.format = 5, XX.type = 0, XX.generateMipMaps = !0, XX._cachedAnisotropicFilteringLevel = null, fX.updateTextureSamplingMode(3, XX), await SX(XX, RX, !0, CX), XX.isReady = !0
    }
    async function jX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hX,
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const nX = XX.gG(),
        AX = new oX.b(nX, 5),
        LX = new iX.c(nX, AX);
      XX._irradianceTexture = LX, LX._dominantDirection = aX, AX.isCube = !0, AX.format = 5, AX.type = 0, AX.generateMipMaps = !0, AX._cachedAnisotropicFilteringLevel = null, AX.generateMipMaps = !0, AX.width = CX, AX.height = CX, nX.updateTextureSamplingMode(3, AX), await SX(AX, [RX], !1, fX), nX.generateMipMapsForCubemap(AX), AX.isReady = !0
    }
    async function SX(XX, RX, aX) {
      let AX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hX;
      if (!(0, fX.i)(XX.width)) throw new Error("Texture size must be a power of two");
      const cX = (0, nX.ILog2)(XX.width) + 1,
        PX = XX.gG();
      let GX = !1,
        NX = !1,
        eX = null,
        bX = null,
        QX = null;
      const uX = PX.getCaps();
      uX.textureLOD ? PX._features.supportRenderAndCopyToLodForFloatTextures ? uX.textureHalfFloatRender && uX.textureHalfFloatLinearFiltering ? (GX = !0, XX.type = 2) : uX.textureFloatRender && uX.textureFloatLinearFiltering && (GX = !0, XX.type = 1) : GX = !1 : (GX = !1, NX = aX);
      let jX = 0;
      if (GX) PX.isWebGPU ? (jX = 1, await CX.e(661).then((() => CX(64902)))) : await CX.e(643).then((() => CX(64907))), eX = new LX.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, PX, !1, void 0, XX.type, void 0, null, !1, void 0, jX), XX._isRGBD = !1, XX.invertY = !1, bX = PX.createRenderTargetCubeTexture(XX.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: XX.type,
        format: 5
      });
      else if (XX._isRGBD = !0, XX.invertY = !0, NX) {
        const RX = 3;
        QX = {};
        const CX = XX._lodGenerationScale,
          fX = XX._lodGenerationOffset;
        for (let aX = 0; aX < RX; aX++) {
          const nX = (cX - 1) * CX + fX,
            AX = fX + (nX - fX) * (1 - aX / (RX - 1)),
            LX = Math.round(Math.min(Math.max(AX, 0), nX)),
            dX = new oX.b(PX, 2);
          dX.isCube = !0, dX.invertY = !0, dX.generateMipMaps = !1, PX.updateTextureSamplingMode(2, dX);
          const hX = new iX.c(null);
          switch (hX._isCube = !0, hX._texture = dX, QX[LX] = hX, aX) {
            case 0:
              XX._lodTextureLow = hX;
              break;
            case 1:
              XX._lodTextureMid = hX;
              break;
            case 2:
              XX._lodTextureHigh = hX
          }
        }
      }
      const SX = [];
      for (let CX = 0; CX < RX.length; CX++)
        for (let fX = 0; fX < 6; fX++) {
          const aX = RX[CX][fX],
            nX = (0, dX.l)(aX),
            oX = new Blob([nX], {
              type: AX
            }),
            iX = URL.createObjectURL(oX);
          let LX;
          if (PX._features.forceBitmapOverHTMLImageElement) LX = PX.createImageBitmap(oX, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async RX => await TX(RX, PX, GX, eX, iX, fX, CX, NX, QX, bX, XX)));
          else {
            const RX = new Image;
            RX.src = iX, LX = new Promise(((aX, nX) => {
              RX.onload = () => {
                TX(RX, PX, GX, eX, iX, fX, CX, NX, QX, bX, XX).then((() => aX())).catch((XX => {
                  nX(XX)
                }))
              }, RX.onerror = XX => {
                nX(XX)
              }
            }))
          }
          SX.push(LX)
        }
      if (await Promise.all(SX), RX.length < cX) {
        let CX;
        const fX = Math.pow(2, cX - 1 - RX.length),
          aX = fX * fX * 4;
        switch (XX.type) {
          case 0:
            CX = new Uint8Array(aX);
            break;
          case 2:
            CX = new Uint16Array(aX);
            break;
          case 1:
            CX = new Float32Array(aX)
        }
        for (let nX = RX.length; nX < cX; nX++)
          for (let RX = 0; RX < 6; RX++) PX._uploadArrayBufferViewToTexture(bX?.texture || XX, CX, RX, nX)
      }
      if (bX) {
        const RX = XX._irradianceTexture;
        XX._irradianceTexture = null, PX._releaseTexture(XX), bX._swapAndDie(XX), XX._irradianceTexture = RX
      }
      eX && eX.dispose(), NX && (XX._lodTextureHigh && XX._lodTextureHigh._texture && (XX._lodTextureHigh._texture.isReady = !0), XX._lodTextureMid && XX._lodTextureMid._texture && (XX._lodTextureMid._texture.isReady = !0), XX._lodTextureLow && XX._lodTextureLow._texture && (XX._lodTextureLow._texture.isReady = !0))
    }

    function zX(XX, RX) {
      const CX = (RX = NX(RX)).irradiance;
      if (!CX) return;
      const fX = new AX.c;
      aX.r.FromArrayToRef(CX.x, 0, fX.x), aX.r.FromArrayToRef(CX.y, 0, fX.y), aX.r.FromArrayToRef(CX.z, 0, fX.z), aX.r.FromArrayToRef(CX.xx, 0, fX.xx), aX.r.FromArrayToRef(CX.yy, 0, fX.yy), aX.r.FromArrayToRef(CX.zz, 0, fX.zz), aX.r.FromArrayToRef(CX.yz, 0, fX.yz), aX.r.FromArrayToRef(CX.zx, 0, fX.zx), aX.r.FromArrayToRef(CX.xy, 0, fX.xy), XX._sphericalPolynomial = fX
    }
    var WX = CX(54229);
    class ZX {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(XX, RX, CX, fX, aX) {
        if (Array.isArray(XX)) return;
        const nX = GX(XX);
        if (nX) {
          RX.width = nX.width, RX.height = nX.width;
          try {
            (0, WX.b)(), zX(RX, nX), QX(RX, XX, nX).then((() => {
              RX.isReady = !0, RX.onLoadedObservable.notifyObservers(RX), RX.onLoadedObservable.clear(), fX && fX()
            }), (XX => {
              aX?.("Can not upload environment levels", XX)
            }))
          } catch (AX) {
            aX?.("Can not upload environment file", AX)
          }
        } else aX && aX("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  54229: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(54158),
      aX = CX(41962);
    let nX = !1;

    function AX() {
      nX || (nX = !0, aX.c.prototype._sphericalPolynomialTargetSize = 0, aX.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(aX.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = fX.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((XX => {
              this._texture._sphericalPolynomial = XX, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(XX) {
          this._texture && (this._texture._sphericalPolynomial = XX)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  54158: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX
    });
    var fX = CX(38547),
      aX = CX(38584),
      nX = CX(41958),
      AX = CX(38552),
      oX = CX(38664);
    class iX {
      constructor(XX, RX, CX, fX) {
        this.name = XX, this.worldAxisForNormal = RX, this.worldAxisForFileX = CX, this.worldAxisForFileY = fX
      }
    }
    class LX {
      static _NearestPow2Floor(XX) {
        return XX <= 1 ? 1 : 1 << Math.floor(Math.log2(XX))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(XX) {
        if (!XX.isCube) return null;
        XX.Bx()?.gG().flushFramebuffer();
        const RX = XX.getSize().width,
          CX = XX._sphericalPolynomialTargetSize,
          fX = CX > 0 ? this._NearestPow2Floor(CX) : 0,
          aX = !XX.noMipmap && !0 === XX._texture?.generateMipMaps,
          nX = fX > 0 && fX < RX && aX,
          AX = nX ? Math.max(0, Math.round(Math.log2(RX / fX))) : 0,
          oX = nX ? Math.max(1, Math.floor(RX / Math.pow(2, AX))) : RX,
          iX = XX.readPixels(0, AX, void 0, !1),
          LX = XX.readPixels(1, AX, void 0, !1);
        let cX, dX;
        XX.isRenderTarget ? (cX = XX.readPixels(3, AX, void 0, !1), dX = XX.readPixels(2, AX, void 0, !1)) : (cX = XX.readPixels(2, AX, void 0, !1), dX = XX.readPixels(3, AX, void 0, !1));
        const hX = XX.readPixels(4, AX, void 0, !1),
          PX = XX.readPixels(5, AX, void 0, !1),
          GX = XX.gammaSpace,
          NX = fX > 0 && fX < RX && !nX;
        return new Promise((XX => {
          Promise.all([LX, iX, cX, dX, hX, PX]).then((CX => {
            let [aX, nX, AX, iX, LX, cX] = CX, dX = oX;
            if (NX) {
              const XX = 4;
              aX = this._DownsampleFace(aX, RX, fX, XX), nX = this._DownsampleFace(nX, RX, fX, XX), AX = this._DownsampleFace(AX, RX, fX, XX), iX = this._DownsampleFace(iX, RX, fX, XX), LX = this._DownsampleFace(LX, RX, fX, XX), cX = this._DownsampleFace(cX, RX, fX, XX), dX = fX
            }
            const hX = {
              size: dX,
              right: nX,
              left: aX,
              up: AX,
              down: iX,
              front: LX,
              back: cX,
              format: 5,
              type: aX instanceof Float32Array ? 1 : 0,
              gammaSpace: GX
            };
            XX(this.ConvertCubeMapToSphericalPolynomial(hX))
          }))
        }))
      }
      static _AreaElement(XX, RX) {
        return Math.atan2(XX * RX, Math.sqrt(XX * XX + RX * RX + 1))
      }
      static _DownsampleFace(XX, RX, CX, fX) {
        const aX = XX instanceof Float32Array ? XX : Float32Array.from(XX),
          nX = CX * CX * fX,
          AX = new Float32Array(nX),
          oX = RX / CX,
          iX = 1 / (oX * oX);
        for (let cX = 0; cX < CX; cX++) {
          const XX = Math.floor(cX * oX),
            nX = Math.floor((cX + 1) * oX);
          for (let LX = 0; LX < CX; LX++) {
            const dX = Math.floor(LX * oX),
              hX = Math.floor((LX + 1) * oX),
              PX = (cX * CX + LX) * fX;
            for (let CX = 0; CX < fX; CX++) {
              let oX = 0;
              for (let AX = XX; AX < nX; AX++)
                for (let XX = dX; XX < hX; XX++) oX += aX[(AX * RX + XX) * fX + CX];
              AX[PX + CX] = oX * iX
            }
          }
        }
        if (XX instanceof Float32Array) return AX;
        const LX = new(0, XX.constructor)(nX);
        for (let cX = 0; cX < nX; cX++) LX[cX] = AX[cX] + .5 | 0;
        return LX
      }
      static ConvertCubeMapToSphericalPolynomial(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const CX = RX > 0 ? this._NearestPow2Floor(RX) : 0;
        if (CX > 0 && XX.size > CX) {
          const RX = 5 === XX.format ? 4 : 3,
            fX = ["right", "left", "up", "down", "front", "back"],
            aX = {};
          for (const nX of fX) aX[nX] = this._DownsampleFace(XX[nX], XX.size, CX, RX);
          XX = {
            ...XX,
            ...aX,
            size: CX
          }
        }
        const fX = new nX.b;
        let iX = 0;
        const LX = 2 / XX.size,
          cX = LX,
          dX = .5 * LX,
          hX = dX - 1;
        for (let nX = 0; nX < 6; nX++) {
          const RX = this._FileFaces[nX],
            CX = XX[RX.name];
          let PX = hX;
          const GX = 5 === XX.format ? 4 : 3;
          for (let nX = 0; nX < XX.size; nX++) {
            let NX = hX;
            for (let cX = 0; cX < XX.size; cX++) {
              const hX = RX.worldAxisForFileX.scale(NX).add(RX.worldAxisForFileY.scale(PX)).add(RX.worldAxisForNormal);
              hX.normalize();
              const eX = this._AreaElement(NX - dX, PX - dX) - this._AreaElement(NX - dX, PX + dX) - this._AreaElement(NX + dX, PX - dX) + this._AreaElement(NX + dX, PX + dX);
              let bX = CX[nX * XX.size * GX + cX * GX + 0],
                QX = CX[nX * XX.size * GX + cX * GX + 1],
                TX = CX[nX * XX.size * GX + cX * GX + 2];
              isNaN(bX) && (bX = 0), isNaN(QX) && (QX = 0), isNaN(TX) && (TX = 0), 0 === XX.type && (bX /= 255, QX /= 255, TX /= 255), XX.gammaSpace && (bX = Math.pow((0, aX.Clamp)(bX), AX.f), QX = Math.pow((0, aX.Clamp)(QX), AX.f), TX = Math.pow((0, aX.Clamp)(TX), AX.f));
              const uX = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const XX = Math.max(bX, QX, TX);
                if (XX > uX) {
                  const RX = uX / XX;
                  bX *= RX, QX *= RX, TX *= RX
                }
              } else bX = (0, aX.Clamp)(bX, 0, uX), QX = (0, aX.Clamp)(QX, 0, uX), TX = (0, aX.Clamp)(TX, 0, uX);
              const jX = new oX.b(bX, QX, TX);
              fX.addLight(hX, jX, eX), iX += eX, NX += LX
            }
            PX += cX
          }
        }
        const PX = 6 * (4 * Math.PI) / 6 / iX;
        return fX.scaleInPlace(PX), fX.convertIncidentRadianceToIrradiance(), fX.convertIrradianceToLambertianRadiance(), nX.c.FromHarmonics(fX)
      }
    }
    LX._FileFaces = [new iX("right", new fX.r(1, 0, 0), new fX.r(0, 0, -1), new fX.r(0, -1, 0)), new iX("left", new fX.r(-1, 0, 0), new fX.r(0, 0, 1), new fX.r(0, -1, 0)), new iX("up", new fX.r(0, 1, 0), new fX.r(1, 0, 0), new fX.r(0, 0, 1)), new iX("down", new fX.r(0, -1, 0), new fX.r(1, 0, 0), new fX.r(0, 0, -1)), new iX("front", new fX.r(0, 0, 1), new fX.r(1, 0, 0), new fX.r(0, -1, 0)), new iX("back", new fX.r(0, 0, -1), new fX.r(-1, 0, 0), new fX.r(0, -1, 0))], LX.MAX_HDRI_VALUE = 4096, LX.PRESERVE_CLAMPED_COLORS = !1
  },
  54202: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    var fX = CX(54192),
      aX = CX(54209);
    class nX {
      static ExpandRGBDTexture(XX) {
        const RX = XX._texture;
        if (!RX || !XX.isRGBD) return;
        const aX = RX.gG(),
          nX = aX.getCaps(),
          AX = RX.isReady;
        let oX = !1;
        nX.textureHalfFloatRender && nX.textureHalfFloatLinearFiltering ? (oX = !0, RX.type = 2) : nX.textureFloatRender && nX.textureFloatLinearFiltering && (oX = !0, RX.type = 1), oX && (RX.isReady = !1, RX._isRGBD = !1, RX.invertY = !1);
        const iX = async () => {
          const nX = aX.isWebGPU,
            AX = nX ? 1 : 0;
          RX.isReady = !1, nX ? await CX.e(661).then((() => CX(64902))) : await CX.e(643).then((() => CX(64907)));
          const oX = new fX.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, aX, !1, void 0, RX.type, void 0, null, !1, void 0, AX);
          oX.externalTextureSamplerBinding = !0;
          const iX = aX.createRenderTargetTexture(RX.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: RX.samplingMode,
            type: RX.type,
            format: 5
          });
          oX.onEffectCreatedObservable.addOnce((CX => {
            CX.executeWhenCompiled((() => {
              oX.onApply = XX => {
                XX._bindTexture("textureSampler", RX), XX.setFloat2("scale", 1, 1)
              }, XX.Bx()?.postProcessManager.directRender([oX], iX, !0), aX.restoreDefaultFramebuffer(), aX._releaseTexture(RX), oX && oX.dispose(), iX._swapAndDie(RX), RX.isReady = !0
            }))
          }))
        };
        oX && (AX ? iX() : XX.onLoadObservable.addOnce(iX))
      }
      static async EncodeTextureToRGBD(XX, RX) {
        let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return RX.gG().isWebGPU ? await CX.e(662).then((() => CX(64921))) : await CX.e(644).then((() => CX(64918))), await (0, aX.e)("rgbdEncode", XX, RX, fX, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);