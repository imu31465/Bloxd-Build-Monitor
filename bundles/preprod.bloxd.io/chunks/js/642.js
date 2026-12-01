export const id = 642;
export const ids = [642];
export const modules = {
  55200: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      _ENVTextureLoader: () => XF
    });
    var HF = pF(42745),
      oF = pF(39410),
      vF = pF(39433),
      WF = pF(42805),
      tF = pF(42641),
      KF = pF(42807),
      zF = (pF(42907), pF(55202)),
      CF = pF(41093),
      qF = (pF(55212), pF(55228), pF(42878));
    const gF = "image/png",
      iF = [134, 22, 135, 150, 246, 214, 150, 54];

    function lF(FF) {
      const jF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      let pF = 0;
      for (let WF = 0; WF < iF.length; WF++)
        if (jF.getUint8(pF++) !== iF[WF]) return CF.e.Error("Not a babylon environment map"), null;
      let HF, oF = "";
      for (; HF = jF.getUint8(pF++);) oF += String.fromCharCode(HF);
      let vF = JSON.parse(oF);
      return vF = sF(vF), vF.binaryDataPosition = pF, vF.specular && (vF.specular.lodGenerationScale = vF.specular.lodGenerationScale || .8), vF
    }

    function sF(FF) {
      if (FF.version > 2) throw new Error(`Unsupported babylon environment map version "${FF.version}". Latest supported version is "2".`);
      return 2 === FF.version ? FF : FF = {
        ...FF,
        version: 2,
        imageType: gF
      }
    }

    function ZF(FF, jF) {
      const pF = (jF = sF(jF)).specular;
      let HF = Math.log2(jF.width);
      if (HF = Math.round(HF) + 1, pF.mipmaps.length !== 6 * HF) throw new Error(`Unsupported specular mipmaps number "${pF.mipmaps.length}"`);
      const oF = new Array(HF);
      for (let vF = 0; vF < HF; vF++) {
        oF[vF] = new Array(6);
        for (let HF = 0; HF < 6; HF++) {
          const WF = pF.mipmaps[6 * vF + HF];
          oF[vF][HF] = new Uint8Array(FF.buffer, FF.byteOffset + jF.binaryDataPosition + WF.position, WF.length)
        }
      }
      return oF
    }

    function yF(FF, jF) {
      jF = sF(jF);
      const pF = new Array(6),
        HF = jF.irradiance?.irradianceTexture;
      if (HF) {
        if (6 !== HF.faces.length) throw new Error(`Incorrect irradiance texture faces number "${HF.faces.length}"`);
        for (let oF = 0; oF < 6; oF++) {
          const vF = HF.faces[oF];
          pF[oF] = new Uint8Array(FF.buffer, FF.byteOffset + jF.binaryDataPosition + vF.position, vF.length)
        }
      }
      return pF
    }

    function JF(FF, jF, pF) {
      const HF = (pF = sF(pF)).specular;
      if (!HF) return Promise.resolve([]);
      FF._lodGenerationScale = HF.lodGenerationScale;
      const vF = [],
        WF = ZF(jF, pF);
      vF.push(DF(FF, WF, pF.imageType));
      const tF = pF.irradiance?.irradianceTexture;
      if (tF) {
        const HF = yF(jF, pF);
        let WF = null;
        pF.irradiance?.irradianceTexture?.dominantDirection && (WF = oF.q.FromArray(pF.irradiance.irradianceTexture.dominantDirection)), vF.push(hF(FF, HF, tF.size, pF.imageType, WF))
      }
      return Promise.all(vF)
    }
    async function RF(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
      return await new Promise(((qF, gF) => {
        if (pF) {
          const pF = jF.createTexture(null, !0, !0, null, 1, null, (FF => {
            gF(FF)
          }), FF);
          HF?.onEffectCreatedObservable.addOnce((tF => {
            tF.executeWhenCompiled((() => {
              HF.externalTextureSamplerBinding = !0, HF.onApply = HF => {
                HF._bindTexture("textureSampler", pF), HF.setFloat2("scale", 1, jF._features.needsInvertingBitmap && FF instanceof ImageBitmap ? -1 : 1)
              }, jF.scenes.length && (jF.scenes[0].postProcessManager.directRender([HF], zF, !0, vF, WF), jF.restoreDefaultFramebuffer(), pF.dispose(), URL.revokeObjectURL(oF), qF())
            }))
          }))
        } else {
          if (jF._uploadImageToTexture(CF, FF, vF, WF), tF) {
            const pF = KF[WF];
            pF && jF._uploadImageToTexture(pF._texture, FF, vF, 0)
          }
          qF()
        }
      }))
    }
    async function DF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gF;
      const HF = FF.Gl();
      FF.format = 5, FF.type = 0, FF.generateMipMaps = !0, FF._cachedAnisotropicFilteringLevel = null, HF.updateTextureSamplingMode(3, FF), await bF(FF, jF, !0, pF), FF.isReady = !0
    }
    async function hF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gF,
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const vF = FF.Gl(),
        WF = new tF.d(vF, 5),
        zF = new KF.b(vF, WF);
      FF._irradianceTexture = zF, zF._dominantDirection = oF, WF.isCube = !0, WF.format = 5, WF.type = 0, WF.generateMipMaps = !0, WF._cachedAnisotropicFilteringLevel = null, WF.generateMipMaps = !0, WF.width = pF, WF.height = pF, vF.updateTextureSamplingMode(3, WF), await bF(WF, [jF], !1, HF), vF.generateMipMapsForCubemap(WF), WF.isReady = !0
    }
    async function bF(FF, jF, oF) {
      let WF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gF;
      if (!(0, HF.h)(FF.width)) throw new Error("Texture size must be a power of two");
      const CF = (0, vF.ILog2)(FF.width) + 1,
        iF = FF.Gl();
      let lF = !1,
        sF = !1,
        ZF = null,
        yF = null,
        JF = null;
      const DF = iF.getCaps();
      DF.textureLOD ? iF._features.supportRenderAndCopyToLodForFloatTextures ? DF.textureHalfFloatRender && DF.textureHalfFloatLinearFiltering ? (lF = !0, FF.type = 2) : DF.textureFloatRender && DF.textureFloatLinearFiltering && (lF = !0, FF.type = 1) : lF = !1 : (lF = !1, sF = oF);
      let hF = 0;
      if (lF) iF.isWebGPU ? (hF = 1, await pF.e(676).then((() => pF(65847)))) : await pF.e(658).then((() => pF(65850))), ZF = new zF.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, iF, !1, void 0, FF.type, void 0, null, !1, void 0, hF), FF._isRGBD = !1, FF.invertY = !1, yF = iF.createRenderTargetCubeTexture(FF.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: FF.type,
        format: 5
      });
      else if (FF._isRGBD = !0, FF.invertY = !0, sF) {
        const jF = 3;
        JF = {};
        const pF = FF._lodGenerationScale,
          HF = FF._lodGenerationOffset;
        for (let oF = 0; oF < jF; oF++) {
          const vF = (CF - 1) * pF + HF,
            WF = HF + (vF - HF) * (1 - oF / (jF - 1)),
            zF = Math.round(Math.min(Math.max(WF, 0), vF)),
            qF = new tF.d(iF, 2);
          qF.isCube = !0, qF.invertY = !0, qF.generateMipMaps = !1, iF.updateTextureSamplingMode(2, qF);
          const gF = new KF.b(null);
          switch (gF._isCube = !0, gF._texture = qF, JF[zF] = gF, oF) {
            case 0:
              FF._lodTextureLow = gF;
              break;
            case 1:
              FF._lodTextureMid = gF;
              break;
            case 2:
              FF._lodTextureHigh = gF
          }
        }
      }
      const bF = [];
      for (let pF = 0; pF < jF.length; pF++)
        for (let HF = 0; HF < 6; HF++) {
          const oF = jF[pF][HF],
            vF = (0, qF.h)(oF),
            tF = new Blob([vF], {
              type: WF
            }),
            KF = URL.createObjectURL(tF);
          let zF;
          if (iF._features.forceBitmapOverHTMLImageElement) zF = iF.createImageBitmap(tF, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async jF => await RF(jF, iF, lF, ZF, KF, HF, pF, sF, JF, yF, FF)));
          else {
            const jF = new Image;
            jF.src = KF, zF = new Promise(((oF, vF) => {
              jF.onload = () => {
                RF(jF, iF, lF, ZF, KF, HF, pF, sF, JF, yF, FF).then((() => oF())).catch((FF => {
                  vF(FF)
                }))
              }, jF.onerror = FF => {
                vF(FF)
              }
            }))
          }
          bF.push(zF)
        }
      if (await Promise.all(bF), jF.length < CF) {
        let pF;
        const HF = Math.pow(2, CF - 1 - jF.length),
          oF = HF * HF * 4;
        switch (FF.type) {
          case 0:
            pF = new Uint8Array(oF);
            break;
          case 2:
            pF = new Uint16Array(oF);
            break;
          case 1:
            pF = new Float32Array(oF)
        }
        for (let vF = jF.length; vF < CF; vF++)
          for (let jF = 0; jF < 6; jF++) iF._uploadArrayBufferViewToTexture(yF?.texture || FF, pF, jF, vF)
      }
      if (yF) {
        const jF = FF._irradianceTexture;
        FF._irradianceTexture = null, iF._releaseTexture(FF), yF._swapAndDie(FF), FF._irradianceTexture = jF
      }
      ZF && ZF.dispose(), sF && (FF._lodTextureHigh && FF._lodTextureHigh._texture && (FF._lodTextureHigh._texture.isReady = !0), FF._lodTextureMid && FF._lodTextureMid._texture && (FF._lodTextureMid._texture.isReady = !0), FF._lodTextureLow && FF._lodTextureLow._texture && (FF._lodTextureLow._texture.isReady = !0))
    }

    function OF(FF, jF) {
      const pF = (jF = sF(jF)).irradiance;
      if (!pF) return;
      const HF = new WF.f;
      oF.q.FromArrayToRef(pF.x, 0, HF.x), oF.q.FromArrayToRef(pF.y, 0, HF.y), oF.q.FromArrayToRef(pF.z, 0, HF.z), oF.q.FromArrayToRef(pF.xx, 0, HF.xx), oF.q.FromArrayToRef(pF.yy, 0, HF.yy), oF.q.FromArrayToRef(pF.zz, 0, HF.zz), oF.q.FromArrayToRef(pF.yz, 0, HF.yz), oF.q.FromArrayToRef(pF.zx, 0, HF.zx), oF.q.FromArrayToRef(pF.xy, 0, HF.xy), FF._sphericalPolynomial = HF
    }
    var YF = pF(55234);
    class XF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, jF, pF, HF, oF) {
        if (Array.isArray(FF)) return;
        const vF = lF(FF);
        if (vF) {
          jF.width = vF.width, jF.height = vF.width;
          try {
            (0, YF.b)(), OF(jF, vF), JF(jF, FF, vF).then((() => {
              jF.isReady = !0, jF.onLoadedObservable.notifyObservers(jF), jF.onLoadedObservable.clear(), HF && HF()
            }), (FF => {
              oF?.("Can not upload environment levels", FF)
            }))
          } catch (WF) {
            oF?.("Can not upload environment file", WF)
          }
        } else oF && oF("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55234: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(55172),
      oF = pF(42807);
    let vF = !1;

    function WF() {
      vF || (vF = !0, oF.b.prototype._sphericalPolynomialTargetSize = 0, oF.b.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(oF.b.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = HF.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((FF => {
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
  55172: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    var HF = pF(39410),
      oF = pF(39433),
      vF = pF(42805),
      WF = pF(39416),
      tF = pF(39509);
    class KF {
      constructor(FF, jF, pF, HF) {
        this.name = FF, this.worldAxisForNormal = jF, this.worldAxisForFileX = pF, this.worldAxisForFileY = HF
      }
    }
    class zF {
      static _NearestPow2Floor(FF) {
        return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(FF) {
        if (!FF.isCube) return null;
        FF.TE()?.Gl().flushFramebuffer();
        const jF = FF.getSize().width,
          pF = FF._sphericalPolynomialTargetSize,
          HF = pF > 0 ? this._NearestPow2Floor(pF) : 0,
          oF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
          vF = HF > 0 && HF < jF && oF,
          WF = vF ? Math.max(0, Math.round(Math.log2(jF / HF))) : 0,
          tF = vF ? Math.max(1, Math.floor(jF / Math.pow(2, WF))) : jF,
          KF = FF.readPixels(0, WF, void 0, !1),
          zF = FF.readPixels(1, WF, void 0, !1);
        let CF, qF;
        FF.isRenderTarget ? (CF = FF.readPixels(3, WF, void 0, !1), qF = FF.readPixels(2, WF, void 0, !1)) : (CF = FF.readPixels(2, WF, void 0, !1), qF = FF.readPixels(3, WF, void 0, !1));
        const gF = FF.readPixels(4, WF, void 0, !1),
          iF = FF.readPixels(5, WF, void 0, !1),
          lF = FF.gammaSpace,
          sF = HF > 0 && HF < jF && !vF;
        return new Promise((FF => {
          Promise.all([zF, KF, CF, qF, gF, iF]).then((pF => {
            let [oF, vF, WF, KF, zF, CF] = pF, qF = tF;
            if (sF) {
              const FF = 4;
              oF = this._DownsampleFace(oF, jF, HF, FF), vF = this._DownsampleFace(vF, jF, HF, FF), WF = this._DownsampleFace(WF, jF, HF, FF), KF = this._DownsampleFace(KF, jF, HF, FF), zF = this._DownsampleFace(zF, jF, HF, FF), CF = this._DownsampleFace(CF, jF, HF, FF), qF = HF
            }
            const gF = {
              size: qF,
              right: vF,
              left: oF,
              up: WF,
              down: KF,
              front: zF,
              back: CF,
              format: 5,
              type: oF instanceof Float32Array ? 1 : 0,
              gammaSpace: lF
            };
            FF(this.ConvertCubeMapToSphericalPolynomial(gF))
          }))
        }))
      }
      static _AreaElement(FF, jF) {
        return Math.atan2(FF * jF, Math.sqrt(FF * FF + jF * jF + 1))
      }
      static _DownsampleFace(FF, jF, pF, HF) {
        const oF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
          vF = pF * pF * HF,
          WF = new Float32Array(vF),
          tF = jF / pF,
          KF = 1 / (tF * tF);
        for (let CF = 0; CF < pF; CF++) {
          const FF = Math.floor(CF * tF),
            vF = Math.floor((CF + 1) * tF);
          for (let zF = 0; zF < pF; zF++) {
            const qF = Math.floor(zF * tF),
              gF = Math.floor((zF + 1) * tF),
              iF = (CF * pF + zF) * HF;
            for (let pF = 0; pF < HF; pF++) {
              let tF = 0;
              for (let WF = FF; WF < vF; WF++)
                for (let FF = qF; FF < gF; FF++) tF += oF[(WF * jF + FF) * HF + pF];
              WF[iF + pF] = tF * KF
            }
          }
        }
        if (FF instanceof Float32Array) return WF;
        const zF = new(0, FF.constructor)(vF);
        for (let CF = 0; CF < vF; CF++) zF[CF] = WF[CF] + .5 | 0;
        return zF
      }
      static ConvertCubeMapToSphericalPolynomial(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const pF = jF > 0 ? this._NearestPow2Floor(jF) : 0;
        if (pF > 0 && FF.size > pF) {
          const jF = 5 === FF.format ? 4 : 3,
            HF = ["right", "left", "up", "down", "front", "back"],
            oF = {};
          for (const vF of HF) oF[vF] = this._DownsampleFace(FF[vF], FF.size, pF, jF);
          FF = {
            ...FF,
            ...oF,
            size: pF
          }
        }
        const HF = new vF.c;
        let KF = 0;
        const zF = 2 / FF.size,
          CF = zF,
          qF = .5 * zF,
          gF = qF - 1;
        for (let vF = 0; vF < 6; vF++) {
          const jF = this._FileFaces[vF],
            pF = FF[jF.name];
          let iF = gF;
          const lF = 5 === FF.format ? 4 : 3;
          for (let vF = 0; vF < FF.size; vF++) {
            let sF = gF;
            for (let CF = 0; CF < FF.size; CF++) {
              const gF = jF.worldAxisForFileX.scale(sF).add(jF.worldAxisForFileY.scale(iF)).add(jF.worldAxisForNormal);
              gF.normalize();
              const ZF = this._AreaElement(sF - qF, iF - qF) - this._AreaElement(sF - qF, iF + qF) - this._AreaElement(sF + qF, iF - qF) + this._AreaElement(sF + qF, iF + qF);
              let yF = pF[vF * FF.size * lF + CF * lF + 0],
                JF = pF[vF * FF.size * lF + CF * lF + 1],
                RF = pF[vF * FF.size * lF + CF * lF + 2];
              isNaN(yF) && (yF = 0), isNaN(JF) && (JF = 0), isNaN(RF) && (RF = 0), 0 === FF.type && (yF /= 255, JF /= 255, RF /= 255), FF.gammaSpace && (yF = Math.pow((0, oF.Clamp)(yF), WF.g), JF = Math.pow((0, oF.Clamp)(JF), WF.g), RF = Math.pow((0, oF.Clamp)(RF), WF.g));
              const DF = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const FF = Math.max(yF, JF, RF);
                if (FF > DF) {
                  const jF = DF / FF;
                  yF *= jF, JF *= jF, RF *= jF
                }
              } else yF = (0, oF.Clamp)(yF, 0, DF), JF = (0, oF.Clamp)(JF, 0, DF), RF = (0, oF.Clamp)(RF, 0, DF);
              const hF = new tF.e(yF, JF, RF);
              HF.addLight(gF, hF, ZF), KF += ZF, sF += zF
            }
            iF += CF
          }
        }
        const iF = 6 * (4 * Math.PI) / 6 / KF;
        return HF.scaleInPlace(iF), HF.convertIncidentRadianceToIrradiance(), HF.convertIrradianceToLambertianRadiance(), vF.f.FromHarmonics(HF)
      }
    }
    zF._FileFaces = [new KF("right", new HF.q(1, 0, 0), new HF.q(0, 0, -1), new HF.q(0, -1, 0)), new KF("left", new HF.q(-1, 0, 0), new HF.q(0, 0, 1), new HF.q(0, -1, 0)), new KF("up", new HF.q(0, 1, 0), new HF.q(1, 0, 0), new HF.q(0, 0, 1)), new KF("down", new HF.q(0, -1, 0), new HF.q(1, 0, 0), new HF.q(0, 0, -1)), new KF("front", new HF.q(0, 0, 1), new HF.q(1, 0, 0), new HF.q(0, -1, 0)), new KF("back", new HF.q(0, 0, -1), new HF.q(-1, 0, 0), new HF.q(0, -1, 0))], zF.MAX_HDRI_VALUE = 4096, zF.PRESERVE_CLAMPED_COLORS = !1
  },
  55212: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF
    });
    var HF = pF(55202),
      oF = pF(55217);
    class vF {
      static ExpandRGBDTexture(FF) {
        const jF = FF._texture;
        if (!jF || !FF.isRGBD) return;
        const oF = jF.Gl(),
          vF = oF.getCaps(),
          WF = jF.isReady;
        let tF = !1;
        vF.textureHalfFloatRender && vF.textureHalfFloatLinearFiltering ? (tF = !0, jF.type = 2) : vF.textureFloatRender && vF.textureFloatLinearFiltering && (tF = !0, jF.type = 1), tF && (jF.isReady = !1, jF._isRGBD = !1, jF.invertY = !1);
        const KF = async () => {
          const vF = oF.isWebGPU,
            WF = vF ? 1 : 0;
          jF.isReady = !1, vF ? await pF.e(676).then((() => pF(65847))) : await pF.e(658).then((() => pF(65850)));
          const tF = new HF.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, oF, !1, void 0, jF.type, void 0, null, !1, void 0, WF);
          tF.externalTextureSamplerBinding = !0;
          const KF = oF.createRenderTargetTexture(jF.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: jF.samplingMode,
            type: jF.type,
            format: 5
          });
          tF.onEffectCreatedObservable.addOnce((pF => {
            pF.executeWhenCompiled((() => {
              tF.onApply = FF => {
                FF._bindTexture("textureSampler", jF), FF.setFloat2("scale", 1, 1)
              }, FF.TE()?.postProcessManager.directRender([tF], KF, !0), oF.restoreDefaultFramebuffer(), oF._releaseTexture(jF), tF && tF.dispose(), KF._swapAndDie(jF), jF.isReady = !0
            }))
          }))
        };
        tF && (WF ? KF() : FF.onLoadObservable.addOnce(KF))
      }
      static async EncodeTextureToRGBD(FF, jF) {
        let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return jF.Gl().isWebGPU ? await pF.e(677).then((() => pF(65871))) : await pF.e(659).then((() => pF(65862))), await (0, oF.d)("rgbdEncode", FF, jF, HF, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);