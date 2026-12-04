export const id = 660;
export const ids = [660];
export const modules = {
  56619: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      _ENVTextureLoader: () => eF
    });
    var KF = IF(43402),
      sF = IF(40071),
      AF = IF(40104),
      uF = IF(43446),
      iF = IF(43296),
      bF = IF(43454),
      oF = (IF(43549), IF(56626)),
      rF = IF(41720),
      GF = (IF(56635), IF(56655), IF(43527));
    const kF = "image/png",
      QF = [134, 22, 135, 150, 246, 214, 150, 54];

    function YF(FF) {
      const cF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      let IF = 0;
      for (let uF = 0; uF < QF.length; uF++)
        if (cF.getUint8(IF++) !== QF[uF]) return rF.e.Error("Not a babylon environment map"), null;
      let KF, sF = "";
      for (; KF = cF.getUint8(IF++);) sF += String.fromCharCode(KF);
      let AF = JSON.parse(sF);
      return AF = zF(AF), AF.binaryDataPosition = IF, AF.specular && (AF.specular.lodGenerationScale = AF.specular.lodGenerationScale || .8), AF
    }

    function zF(FF) {
      if (FF.version > 2) throw new Error(`Unsupported babylon environment map version "${FF.version}". Latest supported version is "2".`);
      return 2 === FF.version ? FF : FF = {
        ...FF,
        version: 2,
        imageType: kF
      }
    }

    function BF(FF, cF) {
      const IF = (cF = zF(cF)).specular;
      let KF = Math.log2(cF.width);
      if (KF = Math.round(KF) + 1, IF.mipmaps.length !== 6 * KF) throw new Error(`Unsupported specular mipmaps number "${IF.mipmaps.length}"`);
      const sF = new Array(KF);
      for (let AF = 0; AF < KF; AF++) {
        sF[AF] = new Array(6);
        for (let KF = 0; KF < 6; KF++) {
          const uF = IF.mipmaps[6 * AF + KF];
          sF[AF][KF] = new Uint8Array(FF.buffer, FF.byteOffset + cF.binaryDataPosition + uF.position, uF.length)
        }
      }
      return sF
    }

    function JF(FF, cF) {
      cF = zF(cF);
      const IF = new Array(6),
        KF = cF.irradiance?.irradianceTexture;
      if (KF) {
        if (6 !== KF.faces.length) throw new Error(`Incorrect irradiance texture faces number "${KF.faces.length}"`);
        for (let sF = 0; sF < 6; sF++) {
          const AF = KF.faces[sF];
          IF[sF] = new Uint8Array(FF.buffer, FF.byteOffset + cF.binaryDataPosition + AF.position, AF.length)
        }
      }
      return IF
    }

    function SF(FF, cF, IF) {
      const KF = (IF = zF(IF)).specular;
      if (!KF) return Promise.resolve([]);
      FF._lodGenerationScale = KF.lodGenerationScale;
      const AF = [],
        uF = BF(cF, IF);
      AF.push(tF(FF, uF, IF.imageType));
      const iF = IF.irradiance?.irradianceTexture;
      if (iF) {
        const KF = JF(cF, IF);
        let uF = null;
        IF.irradiance?.irradianceTexture?.dominantDirection && (uF = sF.o.FromArray(IF.irradiance.irradianceTexture.dominantDirection)), AF.push(RF(FF, KF, iF.size, IF.imageType, uF))
      }
      return Promise.all(AF)
    }
    async function VF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
      return await new Promise(((GF, kF) => {
        if (IF) {
          const IF = cF.createTexture(null, !0, !0, null, 1, null, (FF => {
            kF(FF)
          }), FF);
          KF?.onEffectCreatedObservable.addOnce((iF => {
            iF.executeWhenCompiled((() => {
              KF.externalTextureSamplerBinding = !0, KF.onApply = KF => {
                KF._bindTexture("textureSampler", IF), KF.setFloat2("scale", 1, cF._features.needsInvertingBitmap && FF instanceof ImageBitmap ? -1 : 1)
              }, cF.scenes.length && (cF.scenes[0].postProcessManager.directRender([KF], oF, !0, AF, uF), cF.restoreDefaultFramebuffer(), IF.dispose(), URL.revokeObjectURL(sF), GF())
            }))
          }))
        } else {
          if (cF._uploadImageToTexture(rF, FF, AF, uF), iF) {
            const IF = bF[uF];
            IF && cF._uploadImageToTexture(IF._texture, FF, AF, 0)
          }
          GF()
        }
      }))
    }
    async function tF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kF;
      const KF = FF.gY();
      FF.format = 5, FF.type = 0, FF.generateMipMaps = !0, FF._cachedAnisotropicFilteringLevel = null, KF.updateTextureSamplingMode(3, FF), await pF(FF, cF, !0, IF), FF.isReady = !0
    }
    async function RF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kF,
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const AF = FF.gY(),
        uF = new iF.e(AF, 5),
        oF = new bF.e(AF, uF);
      FF._irradianceTexture = oF, oF._dominantDirection = sF, uF.isCube = !0, uF.format = 5, uF.type = 0, uF.generateMipMaps = !0, uF._cachedAnisotropicFilteringLevel = null, uF.generateMipMaps = !0, uF.width = IF, uF.height = IF, AF.updateTextureSamplingMode(3, uF), await pF(uF, [cF], !1, KF), AF.generateMipMapsForCubemap(uF), uF.isReady = !0
    }
    async function pF(FF, cF, sF) {
      let uF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kF;
      if (!(0, KF.h)(FF.width)) throw new Error("Texture size must be a power of two");
      const rF = (0, AF.ILog2)(FF.width) + 1,
        QF = FF.gY();
      let YF = !1,
        zF = !1,
        BF = null,
        JF = null,
        SF = null;
      const tF = QF.getCaps();
      tF.textureLOD ? QF._features.supportRenderAndCopyToLodForFloatTextures ? tF.textureHalfFloatRender && tF.textureHalfFloatLinearFiltering ? (YF = !0, FF.type = 2) : tF.textureFloatRender && tF.textureFloatLinearFiltering && (YF = !0, FF.type = 1) : YF = !1 : (YF = !1, zF = sF);
      let RF = 0;
      if (YF) QF.isWebGPU ? (RF = 1, await IF.e(694).then((() => IF(67180)))) : await IF.e(676).then((() => IF(67186))), BF = new oF.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, QF, !1, void 0, FF.type, void 0, null, !1, void 0, RF), FF._isRGBD = !1, FF.invertY = !1, JF = QF.createRenderTargetCubeTexture(FF.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: FF.type,
        format: 5
      });
      else if (FF._isRGBD = !0, FF.invertY = !0, zF) {
        const cF = 3;
        SF = {};
        const IF = FF._lodGenerationScale,
          KF = FF._lodGenerationOffset;
        for (let sF = 0; sF < cF; sF++) {
          const AF = (rF - 1) * IF + KF,
            uF = KF + (AF - KF) * (1 - sF / (cF - 1)),
            oF = Math.round(Math.min(Math.max(uF, 0), AF)),
            GF = new iF.e(QF, 2);
          GF.isCube = !0, GF.invertY = !0, GF.generateMipMaps = !1, QF.updateTextureSamplingMode(2, GF);
          const kF = new bF.e(null);
          switch (kF._isCube = !0, kF._texture = GF, SF[oF] = kF, sF) {
            case 0:
              FF._lodTextureLow = kF;
              break;
            case 1:
              FF._lodTextureMid = kF;
              break;
            case 2:
              FF._lodTextureHigh = kF
          }
        }
      }
      const pF = [];
      for (let IF = 0; IF < cF.length; IF++)
        for (let KF = 0; KF < 6; KF++) {
          const sF = cF[IF][KF],
            AF = (0, GF.k)(sF),
            iF = new Blob([AF], {
              type: uF
            }),
            bF = URL.createObjectURL(iF);
          let oF;
          if (QF._features.forceBitmapOverHTMLImageElement) oF = QF.createImageBitmap(iF, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async cF => await VF(cF, QF, YF, BF, bF, KF, IF, zF, SF, JF, FF)));
          else {
            const cF = new Image;
            cF.src = bF, oF = new Promise(((sF, AF) => {
              cF.onload = () => {
                VF(cF, QF, YF, BF, bF, KF, IF, zF, SF, JF, FF).then((() => sF())).catch((FF => {
                  AF(FF)
                }))
              }, cF.onerror = FF => {
                AF(FF)
              }
            }))
          }
          pF.push(oF)
        }
      if (await Promise.all(pF), cF.length < rF) {
        let IF;
        const KF = Math.pow(2, rF - 1 - cF.length),
          sF = KF * KF * 4;
        switch (FF.type) {
          case 0:
            IF = new Uint8Array(sF);
            break;
          case 2:
            IF = new Uint16Array(sF);
            break;
          case 1:
            IF = new Float32Array(sF)
        }
        for (let AF = cF.length; AF < rF; AF++)
          for (let cF = 0; cF < 6; cF++) QF._uploadArrayBufferViewToTexture(JF?.texture || FF, IF, cF, AF)
      }
      if (JF) {
        const cF = FF._irradianceTexture;
        FF._irradianceTexture = null, QF._releaseTexture(FF), JF._swapAndDie(FF), FF._irradianceTexture = cF
      }
      BF && BF.dispose(), zF && (FF._lodTextureHigh && FF._lodTextureHigh._texture && (FF._lodTextureHigh._texture.isReady = !0), FF._lodTextureMid && FF._lodTextureMid._texture && (FF._lodTextureMid._texture.isReady = !0), FF._lodTextureLow && FF._lodTextureLow._texture && (FF._lodTextureLow._texture.isReady = !0))
    }

    function fF(FF, cF) {
      const IF = (cF = zF(cF)).irradiance;
      if (!IF) return;
      const KF = new uF.f;
      sF.o.FromArrayToRef(IF.x, 0, KF.x), sF.o.FromArrayToRef(IF.y, 0, KF.y), sF.o.FromArrayToRef(IF.z, 0, KF.z), sF.o.FromArrayToRef(IF.xx, 0, KF.xx), sF.o.FromArrayToRef(IF.yy, 0, KF.yy), sF.o.FromArrayToRef(IF.zz, 0, KF.zz), sF.o.FromArrayToRef(IF.yz, 0, KF.yz), sF.o.FromArrayToRef(IF.zx, 0, KF.zx), sF.o.FromArrayToRef(IF.xy, 0, KF.xy), FF._sphericalPolynomial = KF
    }
    var MF = IF(56663);
    class eF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, cF, IF, KF, sF) {
        if (Array.isArray(FF)) return;
        const AF = YF(FF);
        if (AF) {
          cF.width = AF.width, cF.height = AF.width;
          try {
            (0, MF.b)(), fF(cF, AF), SF(cF, FF, AF).then((() => {
              cF.isReady = !0, cF.onLoadedObservable.notifyObservers(cF), cF.onLoadedObservable.clear(), KF && KF()
            }), (FF => {
              sF?.("Can not upload environment levels", FF)
            }))
          } catch (uF) {
            sF?.("Can not upload environment file", uF)
          }
        } else sF && sF("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  56663: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF
    });
    var KF = IF(56596),
      sF = IF(43454);
    let AF = !1;

    function uF() {
      AF || (AF = !0, sF.e.prototype._sphericalPolynomialTargetSize = 0, sF.e.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(sF.e.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = KF.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((FF => {
              this._texture._sphericalPolynomial = FF, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(FF) {
          this._texture && (this._texture._sphericalPolynomial = FF)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  56596: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF
    });
    var KF = IF(40071),
      sF = IF(40104),
      AF = IF(43446),
      uF = IF(40076),
      iF = IF(40184);
    class bF {
      constructor(FF, cF, IF, KF) {
        this.name = FF, this.worldAxisForNormal = cF, this.worldAxisForFileX = IF, this.worldAxisForFileY = KF
      }
    }
    class oF {
      static _NearestPow2Floor(FF) {
        return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(FF) {
        if (!FF.isCube) return null;
        FF.vN()?.gY().flushFramebuffer();
        const cF = FF.getSize().width,
          IF = FF._sphericalPolynomialTargetSize,
          KF = IF > 0 ? this._NearestPow2Floor(IF) : 0,
          sF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
          AF = KF > 0 && KF < cF && sF,
          uF = AF ? Math.max(0, Math.round(Math.log2(cF / KF))) : 0,
          iF = AF ? Math.max(1, Math.floor(cF / Math.pow(2, uF))) : cF,
          bF = FF.readPixels(0, uF, void 0, !1),
          oF = FF.readPixels(1, uF, void 0, !1);
        let rF, GF;
        FF.isRenderTarget ? (rF = FF.readPixels(3, uF, void 0, !1), GF = FF.readPixels(2, uF, void 0, !1)) : (rF = FF.readPixels(2, uF, void 0, !1), GF = FF.readPixels(3, uF, void 0, !1));
        const kF = FF.readPixels(4, uF, void 0, !1),
          QF = FF.readPixels(5, uF, void 0, !1),
          YF = FF.gammaSpace,
          zF = KF > 0 && KF < cF && !AF;
        return new Promise((FF => {
          Promise.all([oF, bF, rF, GF, kF, QF]).then((IF => {
            let [sF, AF, uF, bF, oF, rF] = IF, GF = iF;
            if (zF) {
              const FF = 4;
              sF = this._DownsampleFace(sF, cF, KF, FF), AF = this._DownsampleFace(AF, cF, KF, FF), uF = this._DownsampleFace(uF, cF, KF, FF), bF = this._DownsampleFace(bF, cF, KF, FF), oF = this._DownsampleFace(oF, cF, KF, FF), rF = this._DownsampleFace(rF, cF, KF, FF), GF = KF
            }
            const kF = {
              size: GF,
              right: AF,
              left: sF,
              up: uF,
              down: bF,
              front: oF,
              back: rF,
              format: 5,
              type: sF instanceof Float32Array ? 1 : 0,
              gammaSpace: YF
            };
            FF(this.ConvertCubeMapToSphericalPolynomial(kF))
          }))
        }))
      }
      static _AreaElement(FF, cF) {
        return Math.atan2(FF * cF, Math.sqrt(FF * FF + cF * cF + 1))
      }
      static _DownsampleFace(FF, cF, IF, KF) {
        const sF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
          AF = IF * IF * KF,
          uF = new Float32Array(AF),
          iF = cF / IF,
          bF = 1 / (iF * iF);
        for (let rF = 0; rF < IF; rF++) {
          const FF = Math.floor(rF * iF),
            AF = Math.floor((rF + 1) * iF);
          for (let oF = 0; oF < IF; oF++) {
            const GF = Math.floor(oF * iF),
              kF = Math.floor((oF + 1) * iF),
              QF = (rF * IF + oF) * KF;
            for (let IF = 0; IF < KF; IF++) {
              let iF = 0;
              for (let uF = FF; uF < AF; uF++)
                for (let FF = GF; FF < kF; FF++) iF += sF[(uF * cF + FF) * KF + IF];
              uF[QF + IF] = iF * bF
            }
          }
        }
        if (FF instanceof Float32Array) return uF;
        const oF = new(0, FF.constructor)(AF);
        for (let rF = 0; rF < AF; rF++) oF[rF] = uF[rF] + .5 | 0;
        return oF
      }
      static ConvertCubeMapToSphericalPolynomial(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const IF = cF > 0 ? this._NearestPow2Floor(cF) : 0;
        if (IF > 0 && FF.size > IF) {
          const cF = 5 === FF.format ? 4 : 3,
            KF = ["right", "left", "up", "down", "front", "back"],
            sF = {};
          for (const AF of KF) sF[AF] = this._DownsampleFace(FF[AF], FF.size, IF, cF);
          FF = {
            ...FF,
            ...sF,
            size: IF
          }
        }
        const KF = new AF.c;
        let bF = 0;
        const oF = 2 / FF.size,
          rF = oF,
          GF = .5 * oF,
          kF = GF - 1;
        for (let AF = 0; AF < 6; AF++) {
          const cF = this._FileFaces[AF],
            IF = FF[cF.name];
          let QF = kF;
          const YF = 5 === FF.format ? 4 : 3;
          for (let AF = 0; AF < FF.size; AF++) {
            let zF = kF;
            for (let rF = 0; rF < FF.size; rF++) {
              const kF = cF.worldAxisForFileX.scale(zF).add(cF.worldAxisForFileY.scale(QF)).add(cF.worldAxisForNormal);
              kF.normalize();
              const BF = this._AreaElement(zF - GF, QF - GF) - this._AreaElement(zF - GF, QF + GF) - this._AreaElement(zF + GF, QF - GF) + this._AreaElement(zF + GF, QF + GF);
              let JF = IF[AF * FF.size * YF + rF * YF + 0],
                SF = IF[AF * FF.size * YF + rF * YF + 1],
                VF = IF[AF * FF.size * YF + rF * YF + 2];
              isNaN(JF) && (JF = 0), isNaN(SF) && (SF = 0), isNaN(VF) && (VF = 0), 0 === FF.type && (JF /= 255, SF /= 255, VF /= 255), FF.gammaSpace && (JF = Math.pow((0, sF.Clamp)(JF), uF.j), SF = Math.pow((0, sF.Clamp)(SF), uF.j), VF = Math.pow((0, sF.Clamp)(VF), uF.j));
              const tF = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const FF = Math.max(JF, SF, VF);
                if (FF > tF) {
                  const cF = tF / FF;
                  JF *= cF, SF *= cF, VF *= cF
                }
              } else JF = (0, sF.Clamp)(JF, 0, tF), SF = (0, sF.Clamp)(SF, 0, tF), VF = (0, sF.Clamp)(VF, 0, tF);
              const RF = new iF.d(JF, SF, VF);
              KF.addLight(kF, RF, BF), bF += BF, zF += oF
            }
            QF += rF
          }
        }
        const QF = 6 * (4 * Math.PI) / 6 / bF;
        return KF.scaleInPlace(QF), KF.convertIncidentRadianceToIrradiance(), KF.convertIrradianceToLambertianRadiance(), AF.f.FromHarmonics(KF)
      }
    }
    oF._FileFaces = [new bF("right", new KF.o(1, 0, 0), new KF.o(0, 0, -1), new KF.o(0, -1, 0)), new bF("left", new KF.o(-1, 0, 0), new KF.o(0, 0, 1), new KF.o(0, -1, 0)), new bF("up", new KF.o(0, 1, 0), new KF.o(1, 0, 0), new KF.o(0, 0, 1)), new bF("down", new KF.o(0, -1, 0), new KF.o(1, 0, 0), new KF.o(0, 0, -1)), new bF("front", new KF.o(0, 0, 1), new KF.o(1, 0, 0), new KF.o(0, -1, 0)), new bF("back", new KF.o(0, 0, -1), new KF.o(-1, 0, 0), new KF.o(0, -1, 0))], oF.MAX_HDRI_VALUE = 4096, oF.PRESERVE_CLAMPED_COLORS = !1
  },
  56635: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(56626),
      sF = IF(56637);
    class AF {
      static ExpandRGBDTexture(FF) {
        const cF = FF._texture;
        if (!cF || !FF.isRGBD) return;
        const sF = cF.gY(),
          AF = sF.getCaps(),
          uF = cF.isReady;
        let iF = !1;
        AF.textureHalfFloatRender && AF.textureHalfFloatLinearFiltering ? (iF = !0, cF.type = 2) : AF.textureFloatRender && AF.textureFloatLinearFiltering && (iF = !0, cF.type = 1), iF && (cF.isReady = !1, cF._isRGBD = !1, cF.invertY = !1);
        const bF = async () => {
          const AF = sF.isWebGPU,
            uF = AF ? 1 : 0;
          cF.isReady = !1, AF ? await IF.e(694).then((() => IF(67180))) : await IF.e(676).then((() => IF(67186)));
          const iF = new KF.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, sF, !1, void 0, cF.type, void 0, null, !1, void 0, uF);
          iF.externalTextureSamplerBinding = !0;
          const bF = sF.createRenderTargetTexture(cF.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: cF.samplingMode,
            type: cF.type,
            format: 5
          });
          iF.onEffectCreatedObservable.addOnce((IF => {
            IF.executeWhenCompiled((() => {
              iF.onApply = FF => {
                FF._bindTexture("textureSampler", cF), FF.setFloat2("scale", 1, 1)
              }, FF.vN()?.postProcessManager.directRender([iF], bF, !0), sF.restoreDefaultFramebuffer(), sF._releaseTexture(cF), iF && iF.dispose(), bF._swapAndDie(cF), cF.isReady = !0
            }))
          }))
        };
        iF && (uF ? bF() : FF.onLoadObservable.addOnce(bF))
      }
      static async EncodeTextureToRGBD(FF, cF) {
        let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return cF.gY().isWebGPU ? await IF.e(695).then((() => IF(67203))) : await IF.e(677).then((() => IF(67200))), await (0, sF.c)("rgbdEncode", FF, cF, KF, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);