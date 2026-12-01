export const id = 642;
export const ids = [642];
export const modules = {
  55053: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      _ENVTextureLoader: () => fr
    });
    var pr = tr(42704),
      sr = tr(39282),
      Kr = tr(39319),
      Cr = tr(42762),
      br = tr(42611),
      kr = tr(42771),
      Sr = (tr(42863), tr(55057)),
      Rr = tr(41029),
      Nr = (tr(55065), tr(55090), tr(42830));
    const yr = "image/png",
      qr = [134, 22, 135, 150, 246, 214, 150, 54];

    function Br(rr) {
      const Lr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
      let tr = 0;
      for (let Cr = 0; Cr < qr.length; Cr++)
        if (Lr.getUint8(tr++) !== qr[Cr]) return Rr.b.Error("Not a babylon environment map"), null;
      let pr, sr = "";
      for (; pr = Lr.getUint8(tr++);) sr += String.fromCharCode(pr);
      let Kr = JSON.parse(sr);
      return Kr = ar(Kr), Kr.binaryDataPosition = tr, Kr.specular && (Kr.specular.lodGenerationScale = Kr.specular.lodGenerationScale || .8), Kr
    }

    function ar(rr) {
      if (rr.version > 2) throw new Error(`Unsupported babylon environment map version "${rr.version}". Latest supported version is "2".`);
      return 2 === rr.version ? rr : rr = {
        ...rr,
        version: 2,
        imageType: yr
      }
    }

    function er(rr, Lr) {
      const tr = (Lr = ar(Lr)).specular;
      let pr = Math.log2(Lr.width);
      if (pr = Math.round(pr) + 1, tr.mipmaps.length !== 6 * pr) throw new Error(`Unsupported specular mipmaps number "${tr.mipmaps.length}"`);
      const sr = new Array(pr);
      for (let Kr = 0; Kr < pr; Kr++) {
        sr[Kr] = new Array(6);
        for (let pr = 0; pr < 6; pr++) {
          const Cr = tr.mipmaps[6 * Kr + pr];
          sr[Kr][pr] = new Uint8Array(rr.buffer, rr.byteOffset + Lr.binaryDataPosition + Cr.position, Cr.length)
        }
      }
      return sr
    }

    function Zr(rr, Lr) {
      Lr = ar(Lr);
      const tr = new Array(6),
        pr = Lr.irradiance?.irradianceTexture;
      if (pr) {
        if (6 !== pr.faces.length) throw new Error(`Incorrect irradiance texture faces number "${pr.faces.length}"`);
        for (let sr = 0; sr < 6; sr++) {
          const Kr = pr.faces[sr];
          tr[sr] = new Uint8Array(rr.buffer, rr.byteOffset + Lr.binaryDataPosition + Kr.position, Kr.length)
        }
      }
      return tr
    }

    function vr(rr, Lr, tr) {
      const pr = (tr = ar(tr)).specular;
      if (!pr) return Promise.resolve([]);
      rr._lodGenerationScale = pr.lodGenerationScale;
      const Kr = [],
        Cr = er(Lr, tr);
      Kr.push(xr(rr, Cr, tr.imageType));
      const br = tr.irradiance?.irradianceTexture;
      if (br) {
        const pr = Zr(Lr, tr);
        let Cr = null;
        tr.irradiance?.irradianceTexture?.dominantDirection && (Cr = sr.r.FromArray(tr.irradiance.irradianceTexture.dominantDirection)), Kr.push(jr(rr, pr, br.size, tr.imageType, Cr))
      }
      return Promise.all(Kr)
    }
    async function wr(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
      return await new Promise(((Nr, yr) => {
        if (tr) {
          const tr = Lr.createTexture(null, !0, !0, null, 1, null, (rr => {
            yr(rr)
          }), rr);
          pr?.onEffectCreatedObservable.addOnce((br => {
            br.executeWhenCompiled((() => {
              pr.externalTextureSamplerBinding = !0, pr.onApply = pr => {
                pr._bindTexture("textureSampler", tr), pr.setFloat2("scale", 1, Lr._features.needsInvertingBitmap && rr instanceof ImageBitmap ? -1 : 1)
              }, Lr.scenes.length && (Lr.scenes[0].postProcessManager.directRender([pr], Sr, !0, Kr, Cr), Lr.restoreDefaultFramebuffer(), tr.dispose(), URL.revokeObjectURL(sr), Nr())
            }))
          }))
        } else {
          if (Lr._uploadImageToTexture(Rr, rr, Kr, Cr), br) {
            const tr = kr[Cr];
            tr && Lr._uploadImageToTexture(tr._texture, rr, Kr, 0)
          }
          Nr()
        }
      }))
    }
    async function xr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yr;
      const pr = rr.zB();
      rr.format = 5, rr.type = 0, rr.generateMipMaps = !0, rr._cachedAnisotropicFilteringLevel = null, pr.updateTextureSamplingMode(3, rr), await gr(rr, Lr, !0, tr), rr.isReady = !0
    }
    async function jr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yr,
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Kr = rr.zB(),
        Cr = new br.b(Kr, 5),
        Sr = new kr.c(Kr, Cr);
      rr._irradianceTexture = Sr, Sr._dominantDirection = sr, Cr.isCube = !0, Cr.format = 5, Cr.type = 0, Cr.generateMipMaps = !0, Cr._cachedAnisotropicFilteringLevel = null, Cr.generateMipMaps = !0, Cr.width = tr, Cr.height = tr, Kr.updateTextureSamplingMode(3, Cr), await gr(Cr, [Lr], !1, pr), Kr.generateMipMapsForCubemap(Cr), Cr.isReady = !0
    }
    async function gr(rr, Lr, sr) {
      let Cr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yr;
      if (!(0, pr.g)(rr.width)) throw new Error("Texture size must be a power of two");
      const Rr = (0, Kr.ILog2)(rr.width) + 1,
        qr = rr.zB();
      let Br = !1,
        ar = !1,
        er = null,
        Zr = null,
        vr = null;
      const xr = qr.getCaps();
      xr.textureLOD ? qr._features.supportRenderAndCopyToLodForFloatTextures ? xr.textureHalfFloatRender && xr.textureHalfFloatLinearFiltering ? (Br = !0, rr.type = 2) : xr.textureFloatRender && xr.textureFloatLinearFiltering && (Br = !0, rr.type = 1) : Br = !1 : (Br = !1, ar = sr);
      let jr = 0;
      if (Br) qr.isWebGPU ? (jr = 1, await tr.e(676).then((() => tr(65619)))) : await tr.e(658).then((() => tr(65625))), er = new Sr.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, qr, !1, void 0, rr.type, void 0, null, !1, void 0, jr), rr._isRGBD = !1, rr.invertY = !1, Zr = qr.createRenderTargetCubeTexture(rr.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: rr.type,
        format: 5
      });
      else if (rr._isRGBD = !0, rr.invertY = !0, ar) {
        const Lr = 3;
        vr = {};
        const tr = rr._lodGenerationScale,
          pr = rr._lodGenerationOffset;
        for (let sr = 0; sr < Lr; sr++) {
          const Kr = (Rr - 1) * tr + pr,
            Cr = pr + (Kr - pr) * (1 - sr / (Lr - 1)),
            Sr = Math.round(Math.min(Math.max(Cr, 0), Kr)),
            Nr = new br.b(qr, 2);
          Nr.isCube = !0, Nr.invertY = !0, Nr.generateMipMaps = !1, qr.updateTextureSamplingMode(2, Nr);
          const yr = new kr.c(null);
          switch (yr._isCube = !0, yr._texture = Nr, vr[Sr] = yr, sr) {
            case 0:
              rr._lodTextureLow = yr;
              break;
            case 1:
              rr._lodTextureMid = yr;
              break;
            case 2:
              rr._lodTextureHigh = yr
          }
        }
      }
      const gr = [];
      for (let tr = 0; tr < Lr.length; tr++)
        for (let pr = 0; pr < 6; pr++) {
          const sr = Lr[tr][pr],
            Kr = (0, Nr.n)(sr),
            br = new Blob([Kr], {
              type: Cr
            }),
            kr = URL.createObjectURL(br);
          let Sr;
          if (qr._features.forceBitmapOverHTMLImageElement) Sr = qr.createImageBitmap(br, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Lr => await wr(Lr, qr, Br, er, kr, pr, tr, ar, vr, Zr, rr)));
          else {
            const Lr = new Image;
            Lr.src = kr, Sr = new Promise(((sr, Kr) => {
              Lr.onload = () => {
                wr(Lr, qr, Br, er, kr, pr, tr, ar, vr, Zr, rr).then((() => sr())).catch((rr => {
                  Kr(rr)
                }))
              }, Lr.onerror = rr => {
                Kr(rr)
              }
            }))
          }
          gr.push(Sr)
        }
      if (await Promise.all(gr), Lr.length < Rr) {
        let tr;
        const pr = Math.pow(2, Rr - 1 - Lr.length),
          sr = pr * pr * 4;
        switch (rr.type) {
          case 0:
            tr = new Uint8Array(sr);
            break;
          case 2:
            tr = new Uint16Array(sr);
            break;
          case 1:
            tr = new Float32Array(sr)
        }
        for (let Kr = Lr.length; Kr < Rr; Kr++)
          for (let Lr = 0; Lr < 6; Lr++) qr._uploadArrayBufferViewToTexture(Zr?.texture || rr, tr, Lr, Kr)
      }
      if (Zr) {
        const Lr = rr._irradianceTexture;
        rr._irradianceTexture = null, qr._releaseTexture(rr), Zr._swapAndDie(rr), rr._irradianceTexture = Lr
      }
      er && er.dispose(), ar && (rr._lodTextureHigh && rr._lodTextureHigh._texture && (rr._lodTextureHigh._texture.isReady = !0), rr._lodTextureMid && rr._lodTextureMid._texture && (rr._lodTextureMid._texture.isReady = !0), rr._lodTextureLow && rr._lodTextureLow._texture && (rr._lodTextureLow._texture.isReady = !0))
    }

    function cr(rr, Lr) {
      const tr = (Lr = ar(Lr)).irradiance;
      if (!tr) return;
      const pr = new Cr.i;
      sr.r.FromArrayToRef(tr.x, 0, pr.x), sr.r.FromArrayToRef(tr.y, 0, pr.y), sr.r.FromArrayToRef(tr.z, 0, pr.z), sr.r.FromArrayToRef(tr.xx, 0, pr.xx), sr.r.FromArrayToRef(tr.yy, 0, pr.yy), sr.r.FromArrayToRef(tr.zz, 0, pr.zz), sr.r.FromArrayToRef(tr.yz, 0, pr.yz), sr.r.FromArrayToRef(tr.zx, 0, pr.zx), sr.r.FromArrayToRef(tr.xy, 0, pr.xy), rr._sphericalPolynomial = pr
    }
    var lr = tr(55096);
    class fr {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(rr, Lr, tr, pr, sr) {
        if (Array.isArray(rr)) return;
        const Kr = Br(rr);
        if (Kr) {
          Lr.width = Kr.width, Lr.height = Kr.width;
          try {
            (0, lr.b)(), cr(Lr, Kr), vr(Lr, rr, Kr).then((() => {
              Lr.isReady = !0, Lr.onLoadedObservable.notifyObservers(Lr), Lr.onLoadedObservable.clear(), pr && pr()
            }), (rr => {
              sr?.("Can not upload environment levels", rr)
            }))
          } catch (Cr) {
            sr?.("Can not upload environment file", Cr)
          }
        } else sr && sr("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55096: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr
    });
    var pr = tr(55037),
      sr = tr(42771);
    let Kr = !1;

    function Cr() {
      Kr || (Kr = !0, sr.c.prototype._sphericalPolynomialTargetSize = 0, sr.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(sr.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = pr.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((rr => {
              this._texture._sphericalPolynomial = rr, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(rr) {
          this._texture && (this._texture._sphericalPolynomial = rr)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  55037: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr
    });
    var pr = tr(39282),
      sr = tr(39319),
      Kr = tr(42762),
      Cr = tr(39287),
      br = tr(39406);
    class kr {
      constructor(rr, Lr, tr, pr) {
        this.name = rr, this.worldAxisForNormal = Lr, this.worldAxisForFileX = tr, this.worldAxisForFileY = pr
      }
    }
    class Sr {
      static _NearestPow2Floor(rr) {
        return rr <= 1 ? 1 : 1 << Math.floor(Math.log2(rr))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(rr) {
        if (!rr.isCube) return null;
        rr.rM()?.zB().flushFramebuffer();
        const Lr = rr.getSize().width,
          tr = rr._sphericalPolynomialTargetSize,
          pr = tr > 0 ? this._NearestPow2Floor(tr) : 0,
          sr = !rr.noMipmap && !0 === rr._texture?.generateMipMaps,
          Kr = pr > 0 && pr < Lr && sr,
          Cr = Kr ? Math.max(0, Math.round(Math.log2(Lr / pr))) : 0,
          br = Kr ? Math.max(1, Math.floor(Lr / Math.pow(2, Cr))) : Lr,
          kr = rr.readPixels(0, Cr, void 0, !1),
          Sr = rr.readPixels(1, Cr, void 0, !1);
        let Rr, Nr;
        rr.isRenderTarget ? (Rr = rr.readPixels(3, Cr, void 0, !1), Nr = rr.readPixels(2, Cr, void 0, !1)) : (Rr = rr.readPixels(2, Cr, void 0, !1), Nr = rr.readPixels(3, Cr, void 0, !1));
        const yr = rr.readPixels(4, Cr, void 0, !1),
          qr = rr.readPixels(5, Cr, void 0, !1),
          Br = rr.gammaSpace,
          ar = pr > 0 && pr < Lr && !Kr;
        return new Promise((rr => {
          Promise.all([Sr, kr, Rr, Nr, yr, qr]).then((tr => {
            let [sr, Kr, Cr, kr, Sr, Rr] = tr, Nr = br;
            if (ar) {
              const rr = 4;
              sr = this._DownsampleFace(sr, Lr, pr, rr), Kr = this._DownsampleFace(Kr, Lr, pr, rr), Cr = this._DownsampleFace(Cr, Lr, pr, rr), kr = this._DownsampleFace(kr, Lr, pr, rr), Sr = this._DownsampleFace(Sr, Lr, pr, rr), Rr = this._DownsampleFace(Rr, Lr, pr, rr), Nr = pr
            }
            const yr = {
              size: Nr,
              right: Kr,
              left: sr,
              up: Cr,
              down: kr,
              front: Sr,
              back: Rr,
              format: 5,
              type: sr instanceof Float32Array ? 1 : 0,
              gammaSpace: Br
            };
            rr(this.ConvertCubeMapToSphericalPolynomial(yr))
          }))
        }))
      }
      static _AreaElement(rr, Lr) {
        return Math.atan2(rr * Lr, Math.sqrt(rr * rr + Lr * Lr + 1))
      }
      static _DownsampleFace(rr, Lr, tr, pr) {
        const sr = rr instanceof Float32Array ? rr : Float32Array.from(rr),
          Kr = tr * tr * pr,
          Cr = new Float32Array(Kr),
          br = Lr / tr,
          kr = 1 / (br * br);
        for (let Rr = 0; Rr < tr; Rr++) {
          const rr = Math.floor(Rr * br),
            Kr = Math.floor((Rr + 1) * br);
          for (let Sr = 0; Sr < tr; Sr++) {
            const Nr = Math.floor(Sr * br),
              yr = Math.floor((Sr + 1) * br),
              qr = (Rr * tr + Sr) * pr;
            for (let tr = 0; tr < pr; tr++) {
              let br = 0;
              for (let Cr = rr; Cr < Kr; Cr++)
                for (let rr = Nr; rr < yr; rr++) br += sr[(Cr * Lr + rr) * pr + tr];
              Cr[qr + tr] = br * kr
            }
          }
        }
        if (rr instanceof Float32Array) return Cr;
        const Sr = new(0, rr.constructor)(Kr);
        for (let Rr = 0; Rr < Kr; Rr++) Sr[Rr] = Cr[Rr] + .5 | 0;
        return Sr
      }
      static ConvertCubeMapToSphericalPolynomial(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const tr = Lr > 0 ? this._NearestPow2Floor(Lr) : 0;
        if (tr > 0 && rr.size > tr) {
          const Lr = 5 === rr.format ? 4 : 3,
            pr = ["right", "left", "up", "down", "front", "back"],
            sr = {};
          for (const Kr of pr) sr[Kr] = this._DownsampleFace(rr[Kr], rr.size, tr, Lr);
          rr = {
            ...rr,
            ...sr,
            size: tr
          }
        }
        const pr = new Kr.e;
        let kr = 0;
        const Sr = 2 / rr.size,
          Rr = Sr,
          Nr = .5 * Sr,
          yr = Nr - 1;
        for (let Kr = 0; Kr < 6; Kr++) {
          const Lr = this._FileFaces[Kr],
            tr = rr[Lr.name];
          let qr = yr;
          const Br = 5 === rr.format ? 4 : 3;
          for (let Kr = 0; Kr < rr.size; Kr++) {
            let ar = yr;
            for (let Rr = 0; Rr < rr.size; Rr++) {
              const yr = Lr.worldAxisForFileX.scale(ar).add(Lr.worldAxisForFileY.scale(qr)).add(Lr.worldAxisForNormal);
              yr.normalize();
              const er = this._AreaElement(ar - Nr, qr - Nr) - this._AreaElement(ar - Nr, qr + Nr) - this._AreaElement(ar + Nr, qr - Nr) + this._AreaElement(ar + Nr, qr + Nr);
              let Zr = tr[Kr * rr.size * Br + Rr * Br + 0],
                vr = tr[Kr * rr.size * Br + Rr * Br + 1],
                wr = tr[Kr * rr.size * Br + Rr * Br + 2];
              isNaN(Zr) && (Zr = 0), isNaN(vr) && (vr = 0), isNaN(wr) && (wr = 0), 0 === rr.type && (Zr /= 255, vr /= 255, wr /= 255), rr.gammaSpace && (Zr = Math.pow((0, sr.Clamp)(Zr), Cr.f), vr = Math.pow((0, sr.Clamp)(vr), Cr.f), wr = Math.pow((0, sr.Clamp)(wr), Cr.f));
              const xr = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const rr = Math.max(Zr, vr, wr);
                if (rr > xr) {
                  const Lr = xr / rr;
                  Zr *= Lr, vr *= Lr, wr *= Lr
                }
              } else Zr = (0, sr.Clamp)(Zr, 0, xr), vr = (0, sr.Clamp)(vr, 0, xr), wr = (0, sr.Clamp)(wr, 0, xr);
              const jr = new br.d(Zr, vr, wr);
              pr.addLight(yr, jr, er), kr += er, ar += Sr
            }
            qr += Rr
          }
        }
        const qr = 6 * (4 * Math.PI) / 6 / kr;
        return pr.scaleInPlace(qr), pr.convertIncidentRadianceToIrradiance(), pr.convertIrradianceToLambertianRadiance(), Kr.i.FromHarmonics(pr)
      }
    }
    Sr._FileFaces = [new kr("right", new pr.r(1, 0, 0), new pr.r(0, 0, -1), new pr.r(0, -1, 0)), new kr("left", new pr.r(-1, 0, 0), new pr.r(0, 0, 1), new pr.r(0, -1, 0)), new kr("up", new pr.r(0, 1, 0), new pr.r(1, 0, 0), new pr.r(0, 0, 1)), new kr("down", new pr.r(0, -1, 0), new pr.r(1, 0, 0), new pr.r(0, 0, -1)), new kr("front", new pr.r(0, 0, 1), new pr.r(1, 0, 0), new pr.r(0, -1, 0)), new kr("back", new pr.r(0, 0, -1), new pr.r(-1, 0, 0), new pr.r(0, -1, 0))], Sr.MAX_HDRI_VALUE = 4096, Sr.PRESERVE_CLAMPED_COLORS = !1
  },
  55065: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(55057),
      sr = tr(55072);
    class Kr {
      static ExpandRGBDTexture(rr) {
        const Lr = rr._texture;
        if (!Lr || !rr.isRGBD) return;
        const sr = Lr.zB(),
          Kr = sr.getCaps(),
          Cr = Lr.isReady;
        let br = !1;
        Kr.textureHalfFloatRender && Kr.textureHalfFloatLinearFiltering ? (br = !0, Lr.type = 2) : Kr.textureFloatRender && Kr.textureFloatLinearFiltering && (br = !0, Lr.type = 1), br && (Lr.isReady = !1, Lr._isRGBD = !1, Lr.invertY = !1);
        const kr = async () => {
          const Kr = sr.isWebGPU,
            Cr = Kr ? 1 : 0;
          Lr.isReady = !1, Kr ? await tr.e(676).then((() => tr(65619))) : await tr.e(658).then((() => tr(65625)));
          const br = new pr.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, sr, !1, void 0, Lr.type, void 0, null, !1, void 0, Cr);
          br.externalTextureSamplerBinding = !0;
          const kr = sr.createRenderTargetTexture(Lr.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Lr.samplingMode,
            type: Lr.type,
            format: 5
          });
          br.onEffectCreatedObservable.addOnce((tr => {
            tr.executeWhenCompiled((() => {
              br.onApply = rr => {
                rr._bindTexture("textureSampler", Lr), rr.setFloat2("scale", 1, 1)
              }, rr.rM()?.postProcessManager.directRender([br], kr, !0), sr.restoreDefaultFramebuffer(), sr._releaseTexture(Lr), br && br.dispose(), kr._swapAndDie(Lr), Lr.isReady = !0
            }))
          }))
        };
        br && (Cr ? kr() : rr.onLoadObservable.addOnce(kr))
      }
      static async EncodeTextureToRGBD(rr, Lr) {
        let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Lr.zB().isWebGPU ? await tr.e(677).then((() => tr(65640))) : await tr.e(659).then((() => tr(65635))), await (0, sr.e)("rgbdEncode", rr, Lr, pr, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);