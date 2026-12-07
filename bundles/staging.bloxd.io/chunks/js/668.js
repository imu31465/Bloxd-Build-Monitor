export const id = 668;
export const ids = [668];
export const modules = {
  57415: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      _ENVTextureLoader: () => gb
    });
    var Yb = Qb(44115),
      Vb = Qb(40628),
      Hb = Qb(40659),
      Sb = Qb(44178),
      rb = Qb(44007),
      fb = Qb(44180),
      mb = (Qb(44283), Qb(57417)),
      Ab = Qb(42366),
      Fb = (Qb(57424), Qb(57446), Qb(44258));
    const wb = "image/png",
      Xb = [134, 22, 135, 150, 246, 214, 150, 54];

    function Gb(bb) {
      const Lb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
      let Qb = 0;
      for (let Sb = 0; Sb < Xb.length; Sb++)
        if (Lb.getUint8(Qb++) !== Xb[Sb]) return Ab.d.Error("Not a babylon environment map"), null;
      let Yb, Vb = "";
      for (; Yb = Lb.getUint8(Qb++);) Vb += String.fromCharCode(Yb);
      let Hb = JSON.parse(Vb);
      return Hb = Tb(Hb), Hb.binaryDataPosition = Qb, Hb.specular && (Hb.specular.lodGenerationScale = Hb.specular.lodGenerationScale || .8), Hb
    }

    function Tb(bb) {
      if (bb.version > 2) throw new Error(`Unsupported babylon environment map version "${bb.version}". Latest supported version is "2".`);
      return 2 === bb.version ? bb : bb = {
        ...bb,
        version: 2,
        imageType: wb
      }
    }

    function kb(bb, Lb) {
      const Qb = (Lb = Tb(Lb)).specular;
      let Yb = Math.log2(Lb.width);
      if (Yb = Math.round(Yb) + 1, Qb.mipmaps.length !== 6 * Yb) throw new Error(`Unsupported specular mipmaps number "${Qb.mipmaps.length}"`);
      const Vb = new Array(Yb);
      for (let Hb = 0; Hb < Yb; Hb++) {
        Vb[Hb] = new Array(6);
        for (let Yb = 0; Yb < 6; Yb++) {
          const Sb = Qb.mipmaps[6 * Hb + Yb];
          Vb[Hb][Yb] = new Uint8Array(bb.buffer, bb.byteOffset + Lb.binaryDataPosition + Sb.position, Sb.length)
        }
      }
      return Vb
    }

    function ib(bb, Lb) {
      Lb = Tb(Lb);
      const Qb = new Array(6),
        Yb = Lb.irradiance?.irradianceTexture;
      if (Yb) {
        if (6 !== Yb.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Yb.faces.length}"`);
        for (let Vb = 0; Vb < 6; Vb++) {
          const Hb = Yb.faces[Vb];
          Qb[Vb] = new Uint8Array(bb.buffer, bb.byteOffset + Lb.binaryDataPosition + Hb.position, Hb.length)
        }
      }
      return Qb
    }

    function ab(bb, Lb, Qb) {
      const Yb = (Qb = Tb(Qb)).specular;
      if (!Yb) return Promise.resolve([]);
      bb._lodGenerationScale = Yb.lodGenerationScale;
      const Hb = [],
        Sb = kb(Lb, Qb);
      Hb.push(Nb(bb, Sb, Qb.imageType));
      const rb = Qb.irradiance?.irradianceTexture;
      if (rb) {
        const Yb = ib(Lb, Qb);
        let Sb = null;
        Qb.irradiance?.irradianceTexture?.dominantDirection && (Sb = Vb.l.FromArray(Qb.irradiance.irradianceTexture.dominantDirection)), Hb.push(sb(bb, Yb, rb.size, Qb.imageType, Sb))
      }
      return Promise.all(Hb)
    }
    async function lb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
      return await new Promise(((Fb, wb) => {
        if (Qb) {
          const Qb = Lb.createTexture(null, !0, !0, null, 1, null, (bb => {
            wb(bb)
          }), bb);
          Yb?.onEffectCreatedObservable.addOnce((rb => {
            rb.executeWhenCompiled((() => {
              Yb.externalTextureSamplerBinding = !0, Yb.onApply = Yb => {
                Yb._bindTexture("textureSampler", Qb), Yb.setFloat2("scale", 1, Lb._features.needsInvertingBitmap && bb instanceof ImageBitmap ? -1 : 1)
              }, Lb.scenes.length && (Lb.scenes[0].postProcessManager.directRender([Yb], mb, !0, Hb, Sb), Lb.restoreDefaultFramebuffer(), Qb.dispose(), URL.revokeObjectURL(Vb), Fb())
            }))
          }))
        } else {
          if (Lb._uploadImageToTexture(Ab, bb, Hb, Sb), rb) {
            const Qb = fb[Sb];
            Qb && Lb._uploadImageToTexture(Qb._texture, bb, Hb, 0)
          }
          Fb()
        }
      }))
    }
    async function Nb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wb;
      const Yb = bb.MG();
      bb.format = 5, bb.type = 0, bb.generateMipMaps = !0, bb._cachedAnisotropicFilteringLevel = null, Yb.updateTextureSamplingMode(3, bb), await xb(bb, Lb, !0, Qb), bb.isReady = !0
    }
    async function sb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wb,
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Hb = bb.MG(),
        Sb = new rb.e(Hb, 5),
        mb = new fb.e(Hb, Sb);
      bb._irradianceTexture = mb, mb._dominantDirection = Vb, Sb.isCube = !0, Sb.format = 5, Sb.type = 0, Sb.generateMipMaps = !0, Sb._cachedAnisotropicFilteringLevel = null, Sb.generateMipMaps = !0, Sb.width = Qb, Sb.height = Qb, Hb.updateTextureSamplingMode(3, Sb), await xb(Sb, [Lb], !1, Yb), Hb.generateMipMapsForCubemap(Sb), Sb.isReady = !0
    }
    async function xb(bb, Lb, Vb) {
      let Sb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wb;
      if (!(0, Yb.i)(bb.width)) throw new Error("Texture size must be a power of two");
      const Ab = (0, Hb.ILog2)(bb.width) + 1,
        Xb = bb.MG();
      let Gb = !1,
        Tb = !1,
        kb = null,
        ib = null,
        ab = null;
      const Nb = Xb.getCaps();
      Nb.textureLOD ? Xb._features.supportRenderAndCopyToLodForFloatTextures ? Nb.textureHalfFloatRender && Nb.textureHalfFloatLinearFiltering ? (Gb = !0, bb.type = 2) : Nb.textureFloatRender && Nb.textureFloatLinearFiltering && (Gb = !0, bb.type = 1) : Gb = !1 : (Gb = !1, Tb = Vb);
      let sb = 0;
      if (Gb) Xb.isWebGPU ? (sb = 1, await Qb.e(702).then((() => Qb(68174)))) : await Qb.e(684).then((() => Qb(68183))), kb = new mb.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Xb, !1, void 0, bb.type, void 0, null, !1, void 0, sb), bb._isRGBD = !1, bb.invertY = !1, ib = Xb.createRenderTargetCubeTexture(bb.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: bb.type,
        format: 5
      });
      else if (bb._isRGBD = !0, bb.invertY = !0, Tb) {
        const Lb = 3;
        ab = {};
        const Qb = bb._lodGenerationScale,
          Yb = bb._lodGenerationOffset;
        for (let Vb = 0; Vb < Lb; Vb++) {
          const Hb = (Ab - 1) * Qb + Yb,
            Sb = Yb + (Hb - Yb) * (1 - Vb / (Lb - 1)),
            mb = Math.round(Math.min(Math.max(Sb, 0), Hb)),
            Fb = new rb.e(Xb, 2);
          Fb.isCube = !0, Fb.invertY = !0, Fb.generateMipMaps = !1, Xb.updateTextureSamplingMode(2, Fb);
          const wb = new fb.e(null);
          switch (wb._isCube = !0, wb._texture = Fb, ab[mb] = wb, Vb) {
            case 0:
              bb._lodTextureLow = wb;
              break;
            case 1:
              bb._lodTextureMid = wb;
              break;
            case 2:
              bb._lodTextureHigh = wb
          }
        }
      }
      const xb = [];
      for (let Qb = 0; Qb < Lb.length; Qb++)
        for (let Yb = 0; Yb < 6; Yb++) {
          const Vb = Lb[Qb][Yb],
            Hb = (0, Fb.l)(Vb),
            rb = new Blob([Hb], {
              type: Sb
            }),
            fb = URL.createObjectURL(rb);
          let mb;
          if (Xb._features.forceBitmapOverHTMLImageElement) mb = Xb.createImageBitmap(rb, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Lb => await lb(Lb, Xb, Gb, kb, fb, Yb, Qb, Tb, ab, ib, bb)));
          else {
            const Lb = new Image;
            Lb.src = fb, mb = new Promise(((Vb, Hb) => {
              Lb.onload = () => {
                lb(Lb, Xb, Gb, kb, fb, Yb, Qb, Tb, ab, ib, bb).then((() => Vb())).catch((bb => {
                  Hb(bb)
                }))
              }, Lb.onerror = bb => {
                Hb(bb)
              }
            }))
          }
          xb.push(mb)
        }
      if (await Promise.all(xb), Lb.length < Ab) {
        let Qb;
        const Yb = Math.pow(2, Ab - 1 - Lb.length),
          Vb = Yb * Yb * 4;
        switch (bb.type) {
          case 0:
            Qb = new Uint8Array(Vb);
            break;
          case 2:
            Qb = new Uint16Array(Vb);
            break;
          case 1:
            Qb = new Float32Array(Vb)
        }
        for (let Hb = Lb.length; Hb < Ab; Hb++)
          for (let Lb = 0; Lb < 6; Lb++) Xb._uploadArrayBufferViewToTexture(ib?.texture || bb, Qb, Lb, Hb)
      }
      if (ib) {
        const Lb = bb._irradianceTexture;
        bb._irradianceTexture = null, Xb._releaseTexture(bb), ib._swapAndDie(bb), bb._irradianceTexture = Lb
      }
      kb && kb.dispose(), Tb && (bb._lodTextureHigh && bb._lodTextureHigh._texture && (bb._lodTextureHigh._texture.isReady = !0), bb._lodTextureMid && bb._lodTextureMid._texture && (bb._lodTextureMid._texture.isReady = !0), bb._lodTextureLow && bb._lodTextureLow._texture && (bb._lodTextureLow._texture.isReady = !0))
    }

    function zb(bb, Lb) {
      const Qb = (Lb = Tb(Lb)).irradiance;
      if (!Qb) return;
      const Yb = new Sb.h;
      Vb.l.FromArrayToRef(Qb.x, 0, Yb.x), Vb.l.FromArrayToRef(Qb.y, 0, Yb.y), Vb.l.FromArrayToRef(Qb.z, 0, Yb.z), Vb.l.FromArrayToRef(Qb.xx, 0, Yb.xx), Vb.l.FromArrayToRef(Qb.yy, 0, Yb.yy), Vb.l.FromArrayToRef(Qb.zz, 0, Yb.zz), Vb.l.FromArrayToRef(Qb.yz, 0, Yb.yz), Vb.l.FromArrayToRef(Qb.zx, 0, Yb.zx), Vb.l.FromArrayToRef(Qb.xy, 0, Yb.xy), bb._sphericalPolynomial = Yb
    }
    var Pb = Qb(57452);
    class gb {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(bb, Lb, Qb, Yb, Vb) {
        if (Array.isArray(bb)) return;
        const Hb = Gb(bb);
        if (Hb) {
          Lb.width = Hb.width, Lb.height = Hb.width;
          try {
            (0, Pb.e)(), zb(Lb, Hb), ab(Lb, bb, Hb).then((() => {
              Lb.isReady = !0, Lb.onLoadedObservable.notifyObservers(Lb), Lb.onLoadedObservable.clear(), Yb && Yb()
            }), (bb => {
              Vb?.("Can not upload environment levels", bb)
            }))
          } catch (Sb) {
            Vb?.("Can not upload environment file", Sb)
          }
        } else Vb && Vb("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  57452: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(57397),
      Vb = Qb(44180);
    let Hb = !1;

    function Sb() {
      Hb || (Hb = !0, Vb.e.prototype._sphericalPolynomialTargetSize = 0, Vb.e.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(Vb.e.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Yb.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((bb => {
              this._texture._sphericalPolynomial = bb, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(bb) {
          this._texture && (this._texture._sphericalPolynomial = bb)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  57397: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb
    });
    var Yb = Qb(40628),
      Vb = Qb(40659),
      Hb = Qb(44178),
      Sb = Qb(40630),
      rb = Qb(40749);
    class fb {
      constructor(bb, Lb, Qb, Yb) {
        this.name = bb, this.worldAxisForNormal = Lb, this.worldAxisForFileX = Qb, this.worldAxisForFileY = Yb
      }
    }
    class mb {
      static _NearestPow2Floor(bb) {
        return bb <= 1 ? 1 : 1 << Math.floor(Math.log2(bb))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(bb) {
        if (!bb.isCube) return null;
        bb.N_()?.MG().flushFramebuffer();
        const Lb = bb.getSize().width,
          Qb = bb._sphericalPolynomialTargetSize,
          Yb = Qb > 0 ? this._NearestPow2Floor(Qb) : 0,
          Vb = !bb.noMipmap && !0 === bb._texture?.generateMipMaps,
          Hb = Yb > 0 && Yb < Lb && Vb,
          Sb = Hb ? Math.max(0, Math.round(Math.log2(Lb / Yb))) : 0,
          rb = Hb ? Math.max(1, Math.floor(Lb / Math.pow(2, Sb))) : Lb,
          fb = bb.readPixels(0, Sb, void 0, !1),
          mb = bb.readPixels(1, Sb, void 0, !1);
        let Ab, Fb;
        bb.isRenderTarget ? (Ab = bb.readPixels(3, Sb, void 0, !1), Fb = bb.readPixels(2, Sb, void 0, !1)) : (Ab = bb.readPixels(2, Sb, void 0, !1), Fb = bb.readPixels(3, Sb, void 0, !1));
        const wb = bb.readPixels(4, Sb, void 0, !1),
          Xb = bb.readPixels(5, Sb, void 0, !1),
          Gb = bb.gammaSpace,
          Tb = Yb > 0 && Yb < Lb && !Hb;
        return new Promise((bb => {
          Promise.all([mb, fb, Ab, Fb, wb, Xb]).then((Qb => {
            let [Vb, Hb, Sb, fb, mb, Ab] = Qb, Fb = rb;
            if (Tb) {
              const bb = 4;
              Vb = this._DownsampleFace(Vb, Lb, Yb, bb), Hb = this._DownsampleFace(Hb, Lb, Yb, bb), Sb = this._DownsampleFace(Sb, Lb, Yb, bb), fb = this._DownsampleFace(fb, Lb, Yb, bb), mb = this._DownsampleFace(mb, Lb, Yb, bb), Ab = this._DownsampleFace(Ab, Lb, Yb, bb), Fb = Yb
            }
            const wb = {
              size: Fb,
              right: Hb,
              left: Vb,
              up: Sb,
              down: fb,
              front: mb,
              back: Ab,
              format: 5,
              type: Vb instanceof Float32Array ? 1 : 0,
              gammaSpace: Gb
            };
            bb(this.ConvertCubeMapToSphericalPolynomial(wb))
          }))
        }))
      }
      static _AreaElement(bb, Lb) {
        return Math.atan2(bb * Lb, Math.sqrt(bb * bb + Lb * Lb + 1))
      }
      static _DownsampleFace(bb, Lb, Qb, Yb) {
        const Vb = bb instanceof Float32Array ? bb : Float32Array.from(bb),
          Hb = Qb * Qb * Yb,
          Sb = new Float32Array(Hb),
          rb = Lb / Qb,
          fb = 1 / (rb * rb);
        for (let Ab = 0; Ab < Qb; Ab++) {
          const bb = Math.floor(Ab * rb),
            Hb = Math.floor((Ab + 1) * rb);
          for (let mb = 0; mb < Qb; mb++) {
            const Fb = Math.floor(mb * rb),
              wb = Math.floor((mb + 1) * rb),
              Xb = (Ab * Qb + mb) * Yb;
            for (let Qb = 0; Qb < Yb; Qb++) {
              let rb = 0;
              for (let Sb = bb; Sb < Hb; Sb++)
                for (let bb = Fb; bb < wb; bb++) rb += Vb[(Sb * Lb + bb) * Yb + Qb];
              Sb[Xb + Qb] = rb * fb
            }
          }
        }
        if (bb instanceof Float32Array) return Sb;
        const mb = new(0, bb.constructor)(Hb);
        for (let Ab = 0; Ab < Hb; Ab++) mb[Ab] = Sb[Ab] + .5 | 0;
        return mb
      }
      static ConvertCubeMapToSphericalPolynomial(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qb = Lb > 0 ? this._NearestPow2Floor(Lb) : 0;
        if (Qb > 0 && bb.size > Qb) {
          const Lb = 5 === bb.format ? 4 : 3,
            Yb = ["right", "left", "up", "down", "front", "back"],
            Vb = {};
          for (const Hb of Yb) Vb[Hb] = this._DownsampleFace(bb[Hb], bb.size, Qb, Lb);
          bb = {
            ...bb,
            ...Vb,
            size: Qb
          }
        }
        const Yb = new Hb.e;
        let fb = 0;
        const mb = 2 / bb.size,
          Ab = mb,
          Fb = .5 * mb,
          wb = Fb - 1;
        for (let Hb = 0; Hb < 6; Hb++) {
          const Lb = this._FileFaces[Hb],
            Qb = bb[Lb.name];
          let Xb = wb;
          const Gb = 5 === bb.format ? 4 : 3;
          for (let Hb = 0; Hb < bb.size; Hb++) {
            let Tb = wb;
            for (let Ab = 0; Ab < bb.size; Ab++) {
              const wb = Lb.worldAxisForFileX.scale(Tb).add(Lb.worldAxisForFileY.scale(Xb)).add(Lb.worldAxisForNormal);
              wb.normalize();
              const kb = this._AreaElement(Tb - Fb, Xb - Fb) - this._AreaElement(Tb - Fb, Xb + Fb) - this._AreaElement(Tb + Fb, Xb - Fb) + this._AreaElement(Tb + Fb, Xb + Fb);
              let ib = Qb[Hb * bb.size * Gb + Ab * Gb + 0],
                ab = Qb[Hb * bb.size * Gb + Ab * Gb + 1],
                lb = Qb[Hb * bb.size * Gb + Ab * Gb + 2];
              isNaN(ib) && (ib = 0), isNaN(ab) && (ab = 0), isNaN(lb) && (lb = 0), 0 === bb.type && (ib /= 255, ab /= 255, lb /= 255), bb.gammaSpace && (ib = Math.pow((0, Vb.Clamp)(ib), Sb.i), ab = Math.pow((0, Vb.Clamp)(ab), Sb.i), lb = Math.pow((0, Vb.Clamp)(lb), Sb.i));
              const Nb = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const bb = Math.max(ib, ab, lb);
                if (bb > Nb) {
                  const Lb = Nb / bb;
                  ib *= Lb, ab *= Lb, lb *= Lb
                }
              } else ib = (0, Vb.Clamp)(ib, 0, Nb), ab = (0, Vb.Clamp)(ab, 0, Nb), lb = (0, Vb.Clamp)(lb, 0, Nb);
              const sb = new rb.c(ib, ab, lb);
              Yb.addLight(wb, sb, kb), fb += kb, Tb += mb
            }
            Xb += Ab
          }
        }
        const Xb = 6 * (4 * Math.PI) / 6 / fb;
        return Yb.scaleInPlace(Xb), Yb.convertIncidentRadianceToIrradiance(), Yb.convertIrradianceToLambertianRadiance(), Hb.h.FromHarmonics(Yb)
      }
    }
    mb._FileFaces = [new fb("right", new Yb.l(1, 0, 0), new Yb.l(0, 0, -1), new Yb.l(0, -1, 0)), new fb("left", new Yb.l(-1, 0, 0), new Yb.l(0, 0, 1), new Yb.l(0, -1, 0)), new fb("up", new Yb.l(0, 1, 0), new Yb.l(1, 0, 0), new Yb.l(0, 0, 1)), new fb("down", new Yb.l(0, -1, 0), new Yb.l(1, 0, 0), new Yb.l(0, 0, -1)), new fb("front", new Yb.l(0, 0, 1), new Yb.l(1, 0, 0), new Yb.l(0, -1, 0)), new fb("back", new Yb.l(0, 0, -1), new Yb.l(-1, 0, 0), new Yb.l(0, -1, 0))], mb.MAX_HDRI_VALUE = 4096, mb.PRESERVE_CLAMPED_COLORS = !1
  },
  57424: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb
    });
    var Yb = Qb(57417),
      Vb = Qb(57427);
    class Hb {
      static ExpandRGBDTexture(bb) {
        const Lb = bb._texture;
        if (!Lb || !bb.isRGBD) return;
        const Vb = Lb.MG(),
          Hb = Vb.getCaps(),
          Sb = Lb.isReady;
        let rb = !1;
        Hb.textureHalfFloatRender && Hb.textureHalfFloatLinearFiltering ? (rb = !0, Lb.type = 2) : Hb.textureFloatRender && Hb.textureFloatLinearFiltering && (rb = !0, Lb.type = 1), rb && (Lb.isReady = !1, Lb._isRGBD = !1, Lb.invertY = !1);
        const fb = async () => {
          const Hb = Vb.isWebGPU,
            Sb = Hb ? 1 : 0;
          Lb.isReady = !1, Hb ? await Qb.e(702).then((() => Qb(68174))) : await Qb.e(684).then((() => Qb(68183)));
          const rb = new Yb.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Vb, !1, void 0, Lb.type, void 0, null, !1, void 0, Sb);
          rb.externalTextureSamplerBinding = !0;
          const fb = Vb.createRenderTargetTexture(Lb.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Lb.samplingMode,
            type: Lb.type,
            format: 5
          });
          rb.onEffectCreatedObservable.addOnce((Qb => {
            Qb.executeWhenCompiled((() => {
              rb.onApply = bb => {
                bb._bindTexture("textureSampler", Lb), bb.setFloat2("scale", 1, 1)
              }, bb.N_()?.postProcessManager.directRender([rb], fb, !0), Vb.restoreDefaultFramebuffer(), Vb._releaseTexture(Lb), rb && rb.dispose(), fb._swapAndDie(Lb), Lb.isReady = !0
            }))
          }))
        };
        rb && (Sb ? fb() : bb.onLoadObservable.addOnce(fb))
      }
      static async EncodeTextureToRGBD(bb, Lb) {
        let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Lb.MG().isWebGPU ? await Qb.e(703).then((() => Qb(68202))) : await Qb.e(685).then((() => Qb(68197))), await (0, Vb.d)("rgbdEncode", bb, Lb, Yb, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);