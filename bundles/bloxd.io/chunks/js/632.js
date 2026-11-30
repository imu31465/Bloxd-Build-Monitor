export const id = 632;
export const ids = [632];
export const modules = {
  54666: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      _ENVTextureLoader: () => jC
    });
    var oC = lC(42459),
      aC = lC(39144),
      PC = lC(39177),
      AC = lC(42517),
      KC = lC(42360),
      LC = lC(42521),
      vC = (lC(42644), lC(54675)),
      bC = lC(40814),
      cC = (lC(54687), lC(54708), lC(42614));
    const hC = "image/png",
      kC = [134, 22, 135, 150, 246, 214, 150, 54];

    function QC(CC) {
      const DC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
      let lC = 0;
      for (let AC = 0; AC < kC.length; AC++)
        if (DC.getUint8(lC++) !== kC[AC]) return bC.c.Error("Not a babylon environment map"), null;
      let oC, aC = "";
      for (; oC = DC.getUint8(lC++);) aC += String.fromCharCode(oC);
      let PC = JSON.parse(aC);
      return PC = rC(PC), PC.binaryDataPosition = lC, PC.specular && (PC.specular.lodGenerationScale = PC.specular.lodGenerationScale || .8), PC
    }

    function rC(CC) {
      if (CC.version > 2) throw new Error(`Unsupported babylon environment map version "${CC.version}". Latest supported version is "2".`);
      return 2 === CC.version ? CC : CC = {
        ...CC,
        version: 2,
        imageType: hC
      }
    }

    function yC(CC, DC) {
      const lC = (DC = rC(DC)).specular;
      let oC = Math.log2(DC.width);
      if (oC = Math.round(oC) + 1, lC.mipmaps.length !== 6 * oC) throw new Error(`Unsupported specular mipmaps number "${lC.mipmaps.length}"`);
      const aC = new Array(oC);
      for (let PC = 0; PC < oC; PC++) {
        aC[PC] = new Array(6);
        for (let oC = 0; oC < 6; oC++) {
          const AC = lC.mipmaps[6 * PC + oC];
          aC[PC][oC] = new Uint8Array(CC.buffer, CC.byteOffset + DC.binaryDataPosition + AC.position, AC.length)
        }
      }
      return aC
    }

    function iC(CC, DC) {
      DC = rC(DC);
      const lC = new Array(6),
        oC = DC.irradiance?.irradianceTexture;
      if (oC) {
        if (6 !== oC.faces.length) throw new Error(`Incorrect irradiance texture faces number "${oC.faces.length}"`);
        for (let aC = 0; aC < 6; aC++) {
          const PC = oC.faces[aC];
          lC[aC] = new Uint8Array(CC.buffer, CC.byteOffset + DC.binaryDataPosition + PC.position, PC.length)
        }
      }
      return lC
    }

    function XC(CC, DC, lC) {
      const oC = (lC = rC(lC)).specular;
      if (!oC) return Promise.resolve([]);
      CC._lodGenerationScale = oC.lodGenerationScale;
      const PC = [],
        AC = yC(DC, lC);
      PC.push(EC(CC, AC, lC.imageType));
      const KC = lC.irradiance?.irradianceTexture;
      if (KC) {
        const oC = iC(DC, lC);
        let AC = null;
        lC.irradiance?.irradianceTexture?.dominantDirection && (AC = aC.k.FromArray(lC.irradiance.irradianceTexture.dominantDirection)), PC.push(xC(CC, oC, KC.size, lC.imageType, AC))
      }
      return Promise.all(PC)
    }
    async function RC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
      return await new Promise(((cC, hC) => {
        if (lC) {
          const lC = DC.createTexture(null, !0, !0, null, 1, null, (CC => {
            hC(CC)
          }), CC);
          oC?.onEffectCreatedObservable.addOnce((KC => {
            KC.executeWhenCompiled((() => {
              oC.externalTextureSamplerBinding = !0, oC.onApply = oC => {
                oC._bindTexture("textureSampler", lC), oC.setFloat2("scale", 1, DC._features.needsInvertingBitmap && CC instanceof ImageBitmap ? -1 : 1)
              }, DC.scenes.length && (DC.scenes[0].postProcessManager.directRender([oC], vC, !0, PC, AC), DC.restoreDefaultFramebuffer(), lC.dispose(), URL.revokeObjectURL(aC), cC())
            }))
          }))
        } else {
          if (DC._uploadImageToTexture(bC, CC, PC, AC), KC) {
            const lC = LC[AC];
            lC && DC._uploadImageToTexture(lC._texture, CC, PC, 0)
          }
          cC()
        }
      }))
    }
    async function EC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hC;
      const oC = CC.eQ();
      CC.format = 5, CC.type = 0, CC.generateMipMaps = !0, CC._cachedAnisotropicFilteringLevel = null, oC.updateTextureSamplingMode(3, CC), await nC(CC, DC, !0, lC), CC.isReady = !0
    }
    async function xC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hC,
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const PC = CC.eQ(),
        AC = new KC.c(PC, 5),
        vC = new LC.b(PC, AC);
      CC._irradianceTexture = vC, vC._dominantDirection = aC, AC.isCube = !0, AC.format = 5, AC.type = 0, AC.generateMipMaps = !0, AC._cachedAnisotropicFilteringLevel = null, AC.generateMipMaps = !0, AC.width = lC, AC.height = lC, PC.updateTextureSamplingMode(3, AC), await nC(AC, [DC], !1, oC), PC.generateMipMapsForCubemap(AC), AC.isReady = !0
    }
    async function nC(CC, DC, aC) {
      let AC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hC;
      if (!(0, oC.j)(CC.width)) throw new Error("Texture size must be a power of two");
      const bC = (0, PC.ILog2)(CC.width) + 1,
        kC = CC.eQ();
      let QC = !1,
        rC = !1,
        yC = null,
        iC = null,
        XC = null;
      const EC = kC.getCaps();
      EC.textureLOD ? kC._features.supportRenderAndCopyToLodForFloatTextures ? EC.textureHalfFloatRender && EC.textureHalfFloatLinearFiltering ? (QC = !0, CC.type = 2) : EC.textureFloatRender && EC.textureFloatLinearFiltering && (QC = !0, CC.type = 1) : QC = !1 : (QC = !1, rC = aC);
      let xC = 0;
      if (QC) kC.isWebGPU ? (xC = 1, await lC.e(666).then((() => lC(65190)))) : await lC.e(648).then((() => lC(65195))), yC = new vC.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, kC, !1, void 0, CC.type, void 0, null, !1, void 0, xC), CC._isRGBD = !1, CC.invertY = !1, iC = kC.createRenderTargetCubeTexture(CC.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: CC.type,
        format: 5
      });
      else if (CC._isRGBD = !0, CC.invertY = !0, rC) {
        const DC = 3;
        XC = {};
        const lC = CC._lodGenerationScale,
          oC = CC._lodGenerationOffset;
        for (let aC = 0; aC < DC; aC++) {
          const PC = (bC - 1) * lC + oC,
            AC = oC + (PC - oC) * (1 - aC / (DC - 1)),
            vC = Math.round(Math.min(Math.max(AC, 0), PC)),
            cC = new KC.c(kC, 2);
          cC.isCube = !0, cC.invertY = !0, cC.generateMipMaps = !1, kC.updateTextureSamplingMode(2, cC);
          const hC = new LC.b(null);
          switch (hC._isCube = !0, hC._texture = cC, XC[vC] = hC, aC) {
            case 0:
              CC._lodTextureLow = hC;
              break;
            case 1:
              CC._lodTextureMid = hC;
              break;
            case 2:
              CC._lodTextureHigh = hC
          }
        }
      }
      const nC = [];
      for (let lC = 0; lC < DC.length; lC++)
        for (let oC = 0; oC < 6; oC++) {
          const aC = DC[lC][oC],
            PC = (0, cC.j)(aC),
            KC = new Blob([PC], {
              type: AC
            }),
            LC = URL.createObjectURL(KC);
          let vC;
          if (kC._features.forceBitmapOverHTMLImageElement) vC = kC.createImageBitmap(KC, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async DC => await RC(DC, kC, QC, yC, LC, oC, lC, rC, XC, iC, CC)));
          else {
            const DC = new Image;
            DC.src = LC, vC = new Promise(((aC, PC) => {
              DC.onload = () => {
                RC(DC, kC, QC, yC, LC, oC, lC, rC, XC, iC, CC).then((() => aC())).catch((CC => {
                  PC(CC)
                }))
              }, DC.onerror = CC => {
                PC(CC)
              }
            }))
          }
          nC.push(vC)
        }
      if (await Promise.all(nC), DC.length < bC) {
        let lC;
        const oC = Math.pow(2, bC - 1 - DC.length),
          aC = oC * oC * 4;
        switch (CC.type) {
          case 0:
            lC = new Uint8Array(aC);
            break;
          case 2:
            lC = new Uint16Array(aC);
            break;
          case 1:
            lC = new Float32Array(aC)
        }
        for (let PC = DC.length; PC < bC; PC++)
          for (let DC = 0; DC < 6; DC++) kC._uploadArrayBufferViewToTexture(iC?.texture || CC, lC, DC, PC)
      }
      if (iC) {
        const DC = CC._irradianceTexture;
        CC._irradianceTexture = null, kC._releaseTexture(CC), iC._swapAndDie(CC), CC._irradianceTexture = DC
      }
      yC && yC.dispose(), rC && (CC._lodTextureHigh && CC._lodTextureHigh._texture && (CC._lodTextureHigh._texture.isReady = !0), CC._lodTextureMid && CC._lodTextureMid._texture && (CC._lodTextureMid._texture.isReady = !0), CC._lodTextureLow && CC._lodTextureLow._texture && (CC._lodTextureLow._texture.isReady = !0))
    }

    function wC(CC, DC) {
      const lC = (DC = rC(DC)).irradiance;
      if (!lC) return;
      const oC = new AC.i;
      aC.k.FromArrayToRef(lC.x, 0, oC.x), aC.k.FromArrayToRef(lC.y, 0, oC.y), aC.k.FromArrayToRef(lC.z, 0, oC.z), aC.k.FromArrayToRef(lC.xx, 0, oC.xx), aC.k.FromArrayToRef(lC.yy, 0, oC.yy), aC.k.FromArrayToRef(lC.zz, 0, oC.zz), aC.k.FromArrayToRef(lC.yz, 0, oC.yz), aC.k.FromArrayToRef(lC.zx, 0, oC.zx), aC.k.FromArrayToRef(lC.xy, 0, oC.xy), CC._sphericalPolynomial = oC
    }
    var uC = lC(54712);
    class jC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(CC, DC, lC, oC, aC) {
        if (Array.isArray(CC)) return;
        const PC = QC(CC);
        if (PC) {
          DC.width = PC.width, DC.height = PC.width;
          try {
            (0, uC.e)(), wC(DC, PC), XC(DC, CC, PC).then((() => {
              DC.isReady = !0, DC.onLoadedObservable.notifyObservers(DC), DC.onLoadedObservable.clear(), oC && oC()
            }), (CC => {
              aC?.("Can not upload environment levels", CC)
            }))
          } catch (AC) {
            aC?.("Can not upload environment file", AC)
          }
        } else aC && aC("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  54712: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC
    });
    var oC = lC(54648),
      aC = lC(42521);
    let PC = !1;

    function AC() {
      PC || (PC = !0, aC.b.prototype._sphericalPolynomialTargetSize = 0, aC.b.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(aC.b.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = oC.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((CC => {
              this._texture._sphericalPolynomial = CC, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(CC) {
          this._texture && (this._texture._sphericalPolynomial = CC)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  54648: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => vC
    });
    var oC = lC(39144),
      aC = lC(39177),
      PC = lC(42517),
      AC = lC(39147),
      KC = lC(39268);
    class LC {
      constructor(CC, DC, lC, oC) {
        this.name = CC, this.worldAxisForNormal = DC, this.worldAxisForFileX = lC, this.worldAxisForFileY = oC
      }
    }
    class vC {
      static _NearestPow2Floor(CC) {
        return CC <= 1 ? 1 : 1 << Math.floor(Math.log2(CC))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(CC) {
        if (!CC.isCube) return null;
        CC.YV()?.eQ().flushFramebuffer();
        const DC = CC.getSize().width,
          lC = CC._sphericalPolynomialTargetSize,
          oC = lC > 0 ? this._NearestPow2Floor(lC) : 0,
          aC = !CC.noMipmap && !0 === CC._texture?.generateMipMaps,
          PC = oC > 0 && oC < DC && aC,
          AC = PC ? Math.max(0, Math.round(Math.log2(DC / oC))) : 0,
          KC = PC ? Math.max(1, Math.floor(DC / Math.pow(2, AC))) : DC,
          LC = CC.readPixels(0, AC, void 0, !1),
          vC = CC.readPixels(1, AC, void 0, !1);
        let bC, cC;
        CC.isRenderTarget ? (bC = CC.readPixels(3, AC, void 0, !1), cC = CC.readPixels(2, AC, void 0, !1)) : (bC = CC.readPixels(2, AC, void 0, !1), cC = CC.readPixels(3, AC, void 0, !1));
        const hC = CC.readPixels(4, AC, void 0, !1),
          kC = CC.readPixels(5, AC, void 0, !1),
          QC = CC.gammaSpace,
          rC = oC > 0 && oC < DC && !PC;
        return new Promise((CC => {
          Promise.all([vC, LC, bC, cC, hC, kC]).then((lC => {
            let [aC, PC, AC, LC, vC, bC] = lC, cC = KC;
            if (rC) {
              const CC = 4;
              aC = this._DownsampleFace(aC, DC, oC, CC), PC = this._DownsampleFace(PC, DC, oC, CC), AC = this._DownsampleFace(AC, DC, oC, CC), LC = this._DownsampleFace(LC, DC, oC, CC), vC = this._DownsampleFace(vC, DC, oC, CC), bC = this._DownsampleFace(bC, DC, oC, CC), cC = oC
            }
            const hC = {
              size: cC,
              right: PC,
              left: aC,
              up: AC,
              down: LC,
              front: vC,
              back: bC,
              format: 5,
              type: aC instanceof Float32Array ? 1 : 0,
              gammaSpace: QC
            };
            CC(this.ConvertCubeMapToSphericalPolynomial(hC))
          }))
        }))
      }
      static _AreaElement(CC, DC) {
        return Math.atan2(CC * DC, Math.sqrt(CC * CC + DC * DC + 1))
      }
      static _DownsampleFace(CC, DC, lC, oC) {
        const aC = CC instanceof Float32Array ? CC : Float32Array.from(CC),
          PC = lC * lC * oC,
          AC = new Float32Array(PC),
          KC = DC / lC,
          LC = 1 / (KC * KC);
        for (let bC = 0; bC < lC; bC++) {
          const CC = Math.floor(bC * KC),
            PC = Math.floor((bC + 1) * KC);
          for (let vC = 0; vC < lC; vC++) {
            const cC = Math.floor(vC * KC),
              hC = Math.floor((vC + 1) * KC),
              kC = (bC * lC + vC) * oC;
            for (let lC = 0; lC < oC; lC++) {
              let KC = 0;
              for (let AC = CC; AC < PC; AC++)
                for (let CC = cC; CC < hC; CC++) KC += aC[(AC * DC + CC) * oC + lC];
              AC[kC + lC] = KC * LC
            }
          }
        }
        if (CC instanceof Float32Array) return AC;
        const vC = new(0, CC.constructor)(PC);
        for (let bC = 0; bC < PC; bC++) vC[bC] = AC[bC] + .5 | 0;
        return vC
      }
      static ConvertCubeMapToSphericalPolynomial(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const lC = DC > 0 ? this._NearestPow2Floor(DC) : 0;
        if (lC > 0 && CC.size > lC) {
          const DC = 5 === CC.format ? 4 : 3,
            oC = ["right", "left", "up", "down", "front", "back"],
            aC = {};
          for (const PC of oC) aC[PC] = this._DownsampleFace(CC[PC], CC.size, lC, DC);
          CC = {
            ...CC,
            ...aC,
            size: lC
          }
        }
        const oC = new PC.e;
        let LC = 0;
        const vC = 2 / CC.size,
          bC = vC,
          cC = .5 * vC,
          hC = cC - 1;
        for (let PC = 0; PC < 6; PC++) {
          const DC = this._FileFaces[PC],
            lC = CC[DC.name];
          let kC = hC;
          const QC = 5 === CC.format ? 4 : 3;
          for (let PC = 0; PC < CC.size; PC++) {
            let rC = hC;
            for (let bC = 0; bC < CC.size; bC++) {
              const hC = DC.worldAxisForFileX.scale(rC).add(DC.worldAxisForFileY.scale(kC)).add(DC.worldAxisForNormal);
              hC.normalize();
              const yC = this._AreaElement(rC - cC, kC - cC) - this._AreaElement(rC - cC, kC + cC) - this._AreaElement(rC + cC, kC - cC) + this._AreaElement(rC + cC, kC + cC);
              let iC = lC[PC * CC.size * QC + bC * QC + 0],
                XC = lC[PC * CC.size * QC + bC * QC + 1],
                RC = lC[PC * CC.size * QC + bC * QC + 2];
              isNaN(iC) && (iC = 0), isNaN(XC) && (XC = 0), isNaN(RC) && (RC = 0), 0 === CC.type && (iC /= 255, XC /= 255, RC /= 255), CC.gammaSpace && (iC = Math.pow((0, aC.Clamp)(iC), AC.i), XC = Math.pow((0, aC.Clamp)(XC), AC.i), RC = Math.pow((0, aC.Clamp)(RC), AC.i));
              const EC = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const CC = Math.max(iC, XC, RC);
                if (CC > EC) {
                  const DC = EC / CC;
                  iC *= DC, XC *= DC, RC *= DC
                }
              } else iC = (0, aC.Clamp)(iC, 0, EC), XC = (0, aC.Clamp)(XC, 0, EC), RC = (0, aC.Clamp)(RC, 0, EC);
              const xC = new KC.e(iC, XC, RC);
              oC.addLight(hC, xC, yC), LC += yC, rC += vC
            }
            kC += bC
          }
        }
        const kC = 6 * (4 * Math.PI) / 6 / LC;
        return oC.scaleInPlace(kC), oC.convertIncidentRadianceToIrradiance(), oC.convertIrradianceToLambertianRadiance(), PC.i.FromHarmonics(oC)
      }
    }
    vC._FileFaces = [new LC("right", new oC.k(1, 0, 0), new oC.k(0, 0, -1), new oC.k(0, -1, 0)), new LC("left", new oC.k(-1, 0, 0), new oC.k(0, 0, 1), new oC.k(0, -1, 0)), new LC("up", new oC.k(0, 1, 0), new oC.k(1, 0, 0), new oC.k(0, 0, 1)), new LC("down", new oC.k(0, -1, 0), new oC.k(1, 0, 0), new oC.k(0, 0, -1)), new LC("front", new oC.k(0, 0, 1), new oC.k(1, 0, 0), new oC.k(0, -1, 0)), new LC("back", new oC.k(0, 0, -1), new oC.k(-1, 0, 0), new oC.k(0, -1, 0))], vC.MAX_HDRI_VALUE = 4096, vC.PRESERVE_CLAMPED_COLORS = !1
  },
  54687: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC
    });
    var oC = lC(54675),
      aC = lC(54691);
    class PC {
      static ExpandRGBDTexture(CC) {
        const DC = CC._texture;
        if (!DC || !CC.isRGBD) return;
        const aC = DC.eQ(),
          PC = aC.getCaps(),
          AC = DC.isReady;
        let KC = !1;
        PC.textureHalfFloatRender && PC.textureHalfFloatLinearFiltering ? (KC = !0, DC.type = 2) : PC.textureFloatRender && PC.textureFloatLinearFiltering && (KC = !0, DC.type = 1), KC && (DC.isReady = !1, DC._isRGBD = !1, DC.invertY = !1);
        const LC = async () => {
          const PC = aC.isWebGPU,
            AC = PC ? 1 : 0;
          DC.isReady = !1, PC ? await lC.e(666).then((() => lC(65190))) : await lC.e(648).then((() => lC(65195)));
          const KC = new oC.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, aC, !1, void 0, DC.type, void 0, null, !1, void 0, AC);
          KC.externalTextureSamplerBinding = !0;
          const LC = aC.createRenderTargetTexture(DC.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: DC.samplingMode,
            type: DC.type,
            format: 5
          });
          KC.onEffectCreatedObservable.addOnce((lC => {
            lC.executeWhenCompiled((() => {
              KC.onApply = CC => {
                CC._bindTexture("textureSampler", DC), CC.setFloat2("scale", 1, 1)
              }, CC.YV()?.postProcessManager.directRender([KC], LC, !0), aC.restoreDefaultFramebuffer(), aC._releaseTexture(DC), KC && KC.dispose(), LC._swapAndDie(DC), DC.isReady = !0
            }))
          }))
        };
        KC && (AC ? LC() : CC.onLoadObservable.addOnce(LC))
      }
      static async EncodeTextureToRGBD(CC, DC) {
        let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return DC.eQ().isWebGPU ? await lC.e(667).then((() => lC(65214))) : await lC.e(649).then((() => lC(65207))), await (0, aC.d)("rgbdEncode", CC, DC, oC, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);