export const id = 670;
export const ids = [670];
export const modules = {
  57842: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      _ENVTextureLoader: () => aP
    });
    var AP = RP(44483),
      fP = RP(40968),
      sP = RP(41003),
      SP = RP(44538),
      GP = RP(44389),
      lP = RP(44543),
      wP = (RP(44646), RP(57846)),
      IP = RP(42702),
      gP = (RP(57856), RP(57884), RP(44616));
    const jP = "image/png",
      vP = [134, 22, 135, 150, 246, 214, 150, 54];

    function yP(PP) {
      const JP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
      let RP = 0;
      for (let SP = 0; SP < vP.length; SP++)
        if (JP.getUint8(RP++) !== vP[SP]) return IP.e.Error("Not a babylon environment map"), null;
      let AP, fP = "";
      for (; AP = JP.getUint8(RP++);) fP += String.fromCharCode(AP);
      let sP = JSON.parse(fP);
      return sP = zP(sP), sP.binaryDataPosition = RP, sP.specular && (sP.specular.lodGenerationScale = sP.specular.lodGenerationScale || .8), sP
    }

    function zP(PP) {
      if (PP.version > 2) throw new Error(`Unsupported babylon environment map version "${PP.version}". Latest supported version is "2".`);
      return 2 === PP.version ? PP : PP = {
        ...PP,
        version: 2,
        imageType: jP
      }
    }

    function pP(PP, JP) {
      const RP = (JP = zP(JP)).specular;
      let AP = Math.log2(JP.width);
      if (AP = Math.round(AP) + 1, RP.mipmaps.length !== 6 * AP) throw new Error(`Unsupported specular mipmaps number "${RP.mipmaps.length}"`);
      const fP = new Array(AP);
      for (let sP = 0; sP < AP; sP++) {
        fP[sP] = new Array(6);
        for (let AP = 0; AP < 6; AP++) {
          const SP = RP.mipmaps[6 * sP + AP];
          fP[sP][AP] = new Uint8Array(PP.buffer, PP.byteOffset + JP.binaryDataPosition + SP.position, SP.length)
        }
      }
      return fP
    }

    function xP(PP, JP) {
      JP = zP(JP);
      const RP = new Array(6),
        AP = JP.irradiance?.irradianceTexture;
      if (AP) {
        if (6 !== AP.faces.length) throw new Error(`Incorrect irradiance texture faces number "${AP.faces.length}"`);
        for (let fP = 0; fP < 6; fP++) {
          const sP = AP.faces[fP];
          RP[fP] = new Uint8Array(PP.buffer, PP.byteOffset + JP.binaryDataPosition + sP.position, sP.length)
        }
      }
      return RP
    }

    function LP(PP, JP, RP) {
      const AP = (RP = zP(RP)).specular;
      if (!AP) return Promise.resolve([]);
      PP._lodGenerationScale = AP.lodGenerationScale;
      const sP = [],
        SP = pP(JP, RP);
      sP.push(ZP(PP, SP, RP.imageType));
      const GP = RP.irradiance?.irradianceTexture;
      if (GP) {
        const AP = xP(JP, RP);
        let SP = null;
        RP.irradiance?.irradianceTexture?.dominantDirection && (SP = fP.s.FromArray(RP.irradiance.irradianceTexture.dominantDirection)), sP.push(nP(PP, AP, GP.size, RP.imageType, SP))
      }
      return Promise.all(sP)
    }
    async function HP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
      return await new Promise(((gP, jP) => {
        if (RP) {
          const RP = JP.createTexture(null, !0, !0, null, 1, null, (PP => {
            jP(PP)
          }), PP);
          AP?.onEffectCreatedObservable.addOnce((GP => {
            GP.executeWhenCompiled((() => {
              AP.externalTextureSamplerBinding = !0, AP.onApply = AP => {
                AP._bindTexture("textureSampler", RP), AP.setFloat2("scale", 1, JP._features.needsInvertingBitmap && PP instanceof ImageBitmap ? -1 : 1)
              }, JP.scenes.length && (JP.scenes[0].postProcessManager.directRender([AP], wP, !0, sP, SP), JP.restoreDefaultFramebuffer(), RP.dispose(), URL.revokeObjectURL(fP), gP())
            }))
          }))
        } else {
          if (JP._uploadImageToTexture(IP, PP, sP, SP), GP) {
            const RP = lP[SP];
            RP && JP._uploadImageToTexture(RP._texture, PP, sP, 0)
          }
          gP()
        }
      }))
    }
    async function ZP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jP;
      const AP = PP.Ky();
      PP.format = 5, PP.type = 0, PP.generateMipMaps = !0, PP._cachedAnisotropicFilteringLevel = null, AP.updateTextureSamplingMode(3, PP), await DP(PP, JP, !0, RP), PP.isReady = !0
    }
    async function nP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jP,
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const sP = PP.Ky(),
        SP = new GP.d(sP, 5),
        wP = new lP.e(sP, SP);
      PP._irradianceTexture = wP, wP._dominantDirection = fP, SP.isCube = !0, SP.format = 5, SP.type = 0, SP.generateMipMaps = !0, SP._cachedAnisotropicFilteringLevel = null, SP.generateMipMaps = !0, SP.width = RP, SP.height = RP, sP.updateTextureSamplingMode(3, SP), await DP(SP, [JP], !1, AP), sP.generateMipMapsForCubemap(SP), SP.isReady = !0
    }
    async function DP(PP, JP, fP) {
      let SP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jP;
      if (!(0, AP.k)(PP.width)) throw new Error("Texture size must be a power of two");
      const IP = (0, sP.ILog2)(PP.width) + 1,
        vP = PP.Ky();
      let yP = !1,
        zP = !1,
        pP = null,
        xP = null,
        LP = null;
      const ZP = vP.getCaps();
      ZP.textureLOD ? vP._features.supportRenderAndCopyToLodForFloatTextures ? ZP.textureHalfFloatRender && ZP.textureHalfFloatLinearFiltering ? (yP = !0, PP.type = 2) : ZP.textureFloatRender && ZP.textureFloatLinearFiltering && (yP = !0, PP.type = 1) : yP = !1 : (yP = !1, zP = fP);
      let nP = 0;
      if (yP) vP.isWebGPU ? (nP = 1, await RP.e(704).then((() => RP(68365)))) : await RP.e(686).then((() => RP(68372))), pP = new wP.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, vP, !1, void 0, PP.type, void 0, null, !1, void 0, nP), PP._isRGBD = !1, PP.invertY = !1, xP = vP.createRenderTargetCubeTexture(PP.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: PP.type,
        format: 5
      });
      else if (PP._isRGBD = !0, PP.invertY = !0, zP) {
        const JP = 3;
        LP = {};
        const RP = PP._lodGenerationScale,
          AP = PP._lodGenerationOffset;
        for (let fP = 0; fP < JP; fP++) {
          const sP = (IP - 1) * RP + AP,
            SP = AP + (sP - AP) * (1 - fP / (JP - 1)),
            wP = Math.round(Math.min(Math.max(SP, 0), sP)),
            gP = new GP.d(vP, 2);
          gP.isCube = !0, gP.invertY = !0, gP.generateMipMaps = !1, vP.updateTextureSamplingMode(2, gP);
          const jP = new lP.e(null);
          switch (jP._isCube = !0, jP._texture = gP, LP[wP] = jP, fP) {
            case 0:
              PP._lodTextureLow = jP;
              break;
            case 1:
              PP._lodTextureMid = jP;
              break;
            case 2:
              PP._lodTextureHigh = jP
          }
        }
      }
      const DP = [];
      for (let RP = 0; RP < JP.length; RP++)
        for (let AP = 0; AP < 6; AP++) {
          const fP = JP[RP][AP],
            sP = (0, gP.p)(fP),
            GP = new Blob([sP], {
              type: SP
            }),
            lP = URL.createObjectURL(GP);
          let wP;
          if (vP._features.forceBitmapOverHTMLImageElement) wP = vP.createImageBitmap(GP, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async JP => await HP(JP, vP, yP, pP, lP, AP, RP, zP, LP, xP, PP)));
          else {
            const JP = new Image;
            JP.src = lP, wP = new Promise(((fP, sP) => {
              JP.onload = () => {
                HP(JP, vP, yP, pP, lP, AP, RP, zP, LP, xP, PP).then((() => fP())).catch((PP => {
                  sP(PP)
                }))
              }, JP.onerror = PP => {
                sP(PP)
              }
            }))
          }
          DP.push(wP)
        }
      if (await Promise.all(DP), JP.length < IP) {
        let RP;
        const AP = Math.pow(2, IP - 1 - JP.length),
          fP = AP * AP * 4;
        switch (PP.type) {
          case 0:
            RP = new Uint8Array(fP);
            break;
          case 2:
            RP = new Uint16Array(fP);
            break;
          case 1:
            RP = new Float32Array(fP)
        }
        for (let sP = JP.length; sP < IP; sP++)
          for (let JP = 0; JP < 6; JP++) vP._uploadArrayBufferViewToTexture(xP?.texture || PP, RP, JP, sP)
      }
      if (xP) {
        const JP = PP._irradianceTexture;
        PP._irradianceTexture = null, vP._releaseTexture(PP), xP._swapAndDie(PP), PP._irradianceTexture = JP
      }
      pP && pP.dispose(), zP && (PP._lodTextureHigh && PP._lodTextureHigh._texture && (PP._lodTextureHigh._texture.isReady = !0), PP._lodTextureMid && PP._lodTextureMid._texture && (PP._lodTextureMid._texture.isReady = !0), PP._lodTextureLow && PP._lodTextureLow._texture && (PP._lodTextureLow._texture.isReady = !0))
    }

    function TP(PP, JP) {
      const RP = (JP = zP(JP)).irradiance;
      if (!RP) return;
      const AP = new SP.f;
      fP.s.FromArrayToRef(RP.x, 0, AP.x), fP.s.FromArrayToRef(RP.y, 0, AP.y), fP.s.FromArrayToRef(RP.z, 0, AP.z), fP.s.FromArrayToRef(RP.xx, 0, AP.xx), fP.s.FromArrayToRef(RP.yy, 0, AP.yy), fP.s.FromArrayToRef(RP.zz, 0, AP.zz), fP.s.FromArrayToRef(RP.yz, 0, AP.yz), fP.s.FromArrayToRef(RP.zx, 0, AP.zx), fP.s.FromArrayToRef(RP.xy, 0, AP.xy), PP._sphericalPolynomial = AP
    }
    var hP = RP(57891);
    class aP {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(PP, JP, RP, AP, fP) {
        if (Array.isArray(PP)) return;
        const sP = yP(PP);
        if (sP) {
          JP.width = sP.width, JP.height = sP.width;
          try {
            (0, hP.d)(), TP(JP, sP), LP(JP, PP, sP).then((() => {
              JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), AP && AP()
            }), (PP => {
              fP?.("Can not upload environment levels", PP)
            }))
          } catch (SP) {
            fP?.("Can not upload environment file", SP)
          }
        } else fP && fP("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  57891: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(57818),
      fP = RP(44543);
    let sP = !1;

    function SP() {
      sP || (sP = !0, fP.e.prototype._sphericalPolynomialTargetSize = 0, fP.e.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(fP.e.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = AP.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((PP => {
              this._texture._sphericalPolynomial = PP, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(PP) {
          this._texture && (this._texture._sphericalPolynomial = PP)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  57818: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP
    });
    var AP = RP(40968),
      fP = RP(41003),
      sP = RP(44538),
      SP = RP(40976),
      GP = RP(41088);
    class lP {
      constructor(PP, JP, RP, AP) {
        this.name = PP, this.worldAxisForNormal = JP, this.worldAxisForFileX = RP, this.worldAxisForFileY = AP
      }
    }
    class wP {
      static _NearestPow2Floor(PP) {
        return PP <= 1 ? 1 : 1 << Math.floor(Math.log2(PP))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(PP) {
        if (!PP.isCube) return null;
        PP.YM()?.Ky().flushFramebuffer();
        const JP = PP.getSize().width,
          RP = PP._sphericalPolynomialTargetSize,
          AP = RP > 0 ? this._NearestPow2Floor(RP) : 0,
          fP = !PP.noMipmap && !0 === PP._texture?.generateMipMaps,
          sP = AP > 0 && AP < JP && fP,
          SP = sP ? Math.max(0, Math.round(Math.log2(JP / AP))) : 0,
          GP = sP ? Math.max(1, Math.floor(JP / Math.pow(2, SP))) : JP,
          lP = PP.readPixels(0, SP, void 0, !1),
          wP = PP.readPixels(1, SP, void 0, !1);
        let IP, gP;
        PP.isRenderTarget ? (IP = PP.readPixels(3, SP, void 0, !1), gP = PP.readPixels(2, SP, void 0, !1)) : (IP = PP.readPixels(2, SP, void 0, !1), gP = PP.readPixels(3, SP, void 0, !1));
        const jP = PP.readPixels(4, SP, void 0, !1),
          vP = PP.readPixels(5, SP, void 0, !1),
          yP = PP.gammaSpace,
          zP = AP > 0 && AP < JP && !sP;
        return new Promise((PP => {
          Promise.all([wP, lP, IP, gP, jP, vP]).then((RP => {
            let [fP, sP, SP, lP, wP, IP] = RP, gP = GP;
            if (zP) {
              const PP = 4;
              fP = this._DownsampleFace(fP, JP, AP, PP), sP = this._DownsampleFace(sP, JP, AP, PP), SP = this._DownsampleFace(SP, JP, AP, PP), lP = this._DownsampleFace(lP, JP, AP, PP), wP = this._DownsampleFace(wP, JP, AP, PP), IP = this._DownsampleFace(IP, JP, AP, PP), gP = AP
            }
            const jP = {
              size: gP,
              right: sP,
              left: fP,
              up: SP,
              down: lP,
              front: wP,
              back: IP,
              format: 5,
              type: fP instanceof Float32Array ? 1 : 0,
              gammaSpace: yP
            };
            PP(this.ConvertCubeMapToSphericalPolynomial(jP))
          }))
        }))
      }
      static _AreaElement(PP, JP) {
        return Math.atan2(PP * JP, Math.sqrt(PP * PP + JP * JP + 1))
      }
      static _DownsampleFace(PP, JP, RP, AP) {
        const fP = PP instanceof Float32Array ? PP : Float32Array.from(PP),
          sP = RP * RP * AP,
          SP = new Float32Array(sP),
          GP = JP / RP,
          lP = 1 / (GP * GP);
        for (let IP = 0; IP < RP; IP++) {
          const PP = Math.floor(IP * GP),
            sP = Math.floor((IP + 1) * GP);
          for (let wP = 0; wP < RP; wP++) {
            const gP = Math.floor(wP * GP),
              jP = Math.floor((wP + 1) * GP),
              vP = (IP * RP + wP) * AP;
            for (let RP = 0; RP < AP; RP++) {
              let GP = 0;
              for (let SP = PP; SP < sP; SP++)
                for (let PP = gP; PP < jP; PP++) GP += fP[(SP * JP + PP) * AP + RP];
              SP[vP + RP] = GP * lP
            }
          }
        }
        if (PP instanceof Float32Array) return SP;
        const wP = new(0, PP.constructor)(sP);
        for (let IP = 0; IP < sP; IP++) wP[IP] = SP[IP] + .5 | 0;
        return wP
      }
      static ConvertCubeMapToSphericalPolynomial(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const RP = JP > 0 ? this._NearestPow2Floor(JP) : 0;
        if (RP > 0 && PP.size > RP) {
          const JP = 5 === PP.format ? 4 : 3,
            AP = ["right", "left", "up", "down", "front", "back"],
            fP = {};
          for (const sP of AP) fP[sP] = this._DownsampleFace(PP[sP], PP.size, RP, JP);
          PP = {
            ...PP,
            ...fP,
            size: RP
          }
        }
        const AP = new sP.b;
        let lP = 0;
        const wP = 2 / PP.size,
          IP = wP,
          gP = .5 * wP,
          jP = gP - 1;
        for (let sP = 0; sP < 6; sP++) {
          const JP = this._FileFaces[sP],
            RP = PP[JP.name];
          let vP = jP;
          const yP = 5 === PP.format ? 4 : 3;
          for (let sP = 0; sP < PP.size; sP++) {
            let zP = jP;
            for (let IP = 0; IP < PP.size; IP++) {
              const jP = JP.worldAxisForFileX.scale(zP).add(JP.worldAxisForFileY.scale(vP)).add(JP.worldAxisForNormal);
              jP.normalize();
              const pP = this._AreaElement(zP - gP, vP - gP) - this._AreaElement(zP - gP, vP + gP) - this._AreaElement(zP + gP, vP - gP) + this._AreaElement(zP + gP, vP + gP);
              let xP = RP[sP * PP.size * yP + IP * yP + 0],
                LP = RP[sP * PP.size * yP + IP * yP + 1],
                HP = RP[sP * PP.size * yP + IP * yP + 2];
              isNaN(xP) && (xP = 0), isNaN(LP) && (LP = 0), isNaN(HP) && (HP = 0), 0 === PP.type && (xP /= 255, LP /= 255, HP /= 255), PP.gammaSpace && (xP = Math.pow((0, fP.Clamp)(xP), SP.j), LP = Math.pow((0, fP.Clamp)(LP), SP.j), HP = Math.pow((0, fP.Clamp)(HP), SP.j));
              const ZP = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const PP = Math.max(xP, LP, HP);
                if (PP > ZP) {
                  const JP = ZP / PP;
                  xP *= JP, LP *= JP, HP *= JP
                }
              } else xP = (0, fP.Clamp)(xP, 0, ZP), LP = (0, fP.Clamp)(LP, 0, ZP), HP = (0, fP.Clamp)(HP, 0, ZP);
              const nP = new GP.c(xP, LP, HP);
              AP.addLight(jP, nP, pP), lP += pP, zP += wP
            }
            vP += IP
          }
        }
        const vP = 6 * (4 * Math.PI) / 6 / lP;
        return AP.scaleInPlace(vP), AP.convertIncidentRadianceToIrradiance(), AP.convertIrradianceToLambertianRadiance(), sP.f.FromHarmonics(AP)
      }
    }
    wP._FileFaces = [new lP("right", new AP.s(1, 0, 0), new AP.s(0, 0, -1), new AP.s(0, -1, 0)), new lP("left", new AP.s(-1, 0, 0), new AP.s(0, 0, 1), new AP.s(0, -1, 0)), new lP("up", new AP.s(0, 1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, 1)), new lP("down", new AP.s(0, -1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, -1)), new lP("front", new AP.s(0, 0, 1), new AP.s(1, 0, 0), new AP.s(0, -1, 0)), new lP("back", new AP.s(0, 0, -1), new AP.s(-1, 0, 0), new AP.s(0, -1, 0))], wP.MAX_HDRI_VALUE = 4096, wP.PRESERVE_CLAMPED_COLORS = !1
  },
  57856: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(57846),
      fP = RP(57865);
    class sP {
      static ExpandRGBDTexture(PP) {
        const JP = PP._texture;
        if (!JP || !PP.isRGBD) return;
        const fP = JP.Ky(),
          sP = fP.getCaps(),
          SP = JP.isReady;
        let GP = !1;
        sP.textureHalfFloatRender && sP.textureHalfFloatLinearFiltering ? (GP = !0, JP.type = 2) : sP.textureFloatRender && sP.textureFloatLinearFiltering && (GP = !0, JP.type = 1), GP && (JP.isReady = !1, JP._isRGBD = !1, JP.invertY = !1);
        const lP = async () => {
          const sP = fP.isWebGPU,
            SP = sP ? 1 : 0;
          JP.isReady = !1, sP ? await RP.e(704).then((() => RP(68365))) : await RP.e(686).then((() => RP(68372)));
          const GP = new AP.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, fP, !1, void 0, JP.type, void 0, null, !1, void 0, SP);
          GP.externalTextureSamplerBinding = !0;
          const lP = fP.createRenderTargetTexture(JP.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: JP.samplingMode,
            type: JP.type,
            format: 5
          });
          GP.onEffectCreatedObservable.addOnce((RP => {
            RP.executeWhenCompiled((() => {
              GP.onApply = PP => {
                PP._bindTexture("textureSampler", JP), PP.setFloat2("scale", 1, 1)
              }, PP.YM()?.postProcessManager.directRender([GP], lP, !0), fP.restoreDefaultFramebuffer(), fP._releaseTexture(JP), GP && GP.dispose(), lP._swapAndDie(JP), JP.isReady = !0
            }))
          }))
        };
        GP && (SP ? lP() : PP.onLoadObservable.addOnce(lP))
      }
      static async EncodeTextureToRGBD(PP, JP) {
        let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return JP.Ky().isWebGPU ? await RP.e(705).then((() => RP(68389))) : await RP.e(687).then((() => RP(68383))), await (0, fP.d)("rgbdEncode", PP, JP, AP, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);