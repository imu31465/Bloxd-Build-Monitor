export const id = 661;
export const ids = [661];
export const modules = {
  56695: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      _ENVTextureLoader: () => bs
    });
    var fs = xs(43652),
      Bs = xs(40273),
      Gs = xs(40301),
      Ys = xs(43709),
      Xs = xs(43560),
      rs = xs(43715),
      Es = (xs(43818), xs(56704)),
      qs = xs(42004),
      Ns = (xs(56710), xs(56724), xs(43784));
    const Ks = "image/png",
      ws = [134, 22, 135, 150, 246, 214, 150, 54];

    function Ls(ss) {
      const ds = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      let xs = 0;
      for (let Ys = 0; Ys < ws.length; Ys++)
        if (ds.getUint8(xs++) !== ws[Ys]) return qs.d.Error("Not a babylon environment map"), null;
      let fs, Bs = "";
      for (; fs = ds.getUint8(xs++);) Bs += String.fromCharCode(fs);
      let Gs = JSON.parse(Bs);
      return Gs = Vs(Gs), Gs.binaryDataPosition = xs, Gs.specular && (Gs.specular.lodGenerationScale = Gs.specular.lodGenerationScale || .8), Gs
    }

    function Vs(ss) {
      if (ss.version > 2) throw new Error(`Unsupported babylon environment map version "${ss.version}". Latest supported version is "2".`);
      return 2 === ss.version ? ss : ss = {
        ...ss,
        version: 2,
        imageType: Ks
      }
    }

    function Fs(ss, ds) {
      const xs = (ds = Vs(ds)).specular;
      let fs = Math.log2(ds.width);
      if (fs = Math.round(fs) + 1, xs.mipmaps.length !== 6 * fs) throw new Error(`Unsupported specular mipmaps number "${xs.mipmaps.length}"`);
      const Bs = new Array(fs);
      for (let Gs = 0; Gs < fs; Gs++) {
        Bs[Gs] = new Array(6);
        for (let fs = 0; fs < 6; fs++) {
          const Ys = xs.mipmaps[6 * Gs + fs];
          Bs[Gs][fs] = new Uint8Array(ss.buffer, ss.byteOffset + ds.binaryDataPosition + Ys.position, Ys.length)
        }
      }
      return Bs
    }

    function is(ss, ds) {
      ds = Vs(ds);
      const xs = new Array(6),
        fs = ds.irradiance?.irradianceTexture;
      if (fs) {
        if (6 !== fs.faces.length) throw new Error(`Incorrect irradiance texture faces number "${fs.faces.length}"`);
        for (let Bs = 0; Bs < 6; Bs++) {
          const Gs = fs.faces[Bs];
          xs[Bs] = new Uint8Array(ss.buffer, ss.byteOffset + ds.binaryDataPosition + Gs.position, Gs.length)
        }
      }
      return xs
    }

    function Os(ss, ds, xs) {
      const fs = (xs = Vs(xs)).specular;
      if (!fs) return Promise.resolve([]);
      ss._lodGenerationScale = fs.lodGenerationScale;
      const Gs = [],
        Ys = Fs(ds, xs);
      Gs.push(us(ss, Ys, xs.imageType));
      const Xs = xs.irradiance?.irradianceTexture;
      if (Xs) {
        const fs = is(ds, xs);
        let Ys = null;
        xs.irradiance?.irradianceTexture?.dominantDirection && (Ys = Bs.o.FromArray(xs.irradiance.irradianceTexture.dominantDirection)), Gs.push(gs(ss, fs, Xs.size, xs.imageType, Ys))
      }
      return Promise.all(Gs)
    }
    async function ps(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
      return await new Promise(((Ns, Ks) => {
        if (xs) {
          const xs = ds.createTexture(null, !0, !0, null, 1, null, (ss => {
            Ks(ss)
          }), ss);
          fs?.onEffectCreatedObservable.addOnce((Xs => {
            Xs.executeWhenCompiled((() => {
              fs.externalTextureSamplerBinding = !0, fs.onApply = fs => {
                fs._bindTexture("textureSampler", xs), fs.setFloat2("scale", 1, ds._features.needsInvertingBitmap && ss instanceof ImageBitmap ? -1 : 1)
              }, ds.scenes.length && (ds.scenes[0].postProcessManager.directRender([fs], Es, !0, Gs, Ys), ds.restoreDefaultFramebuffer(), xs.dispose(), URL.revokeObjectURL(Bs), Ns())
            }))
          }))
        } else {
          if (ds._uploadImageToTexture(qs, ss, Gs, Ys), Xs) {
            const xs = rs[Ys];
            xs && ds._uploadImageToTexture(xs._texture, ss, Gs, 0)
          }
          Ns()
        }
      }))
    }
    async function us(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ks;
      const fs = ss.IK();
      ss.format = 5, ss.type = 0, ss.generateMipMaps = !0, ss._cachedAnisotropicFilteringLevel = null, fs.updateTextureSamplingMode(3, ss), await es(ss, ds, !0, xs), ss.isReady = !0
    }
    async function gs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ks,
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Gs = ss.IK(),
        Ys = new Xs.b(Gs, 5),
        Es = new rs.e(Gs, Ys);
      ss._irradianceTexture = Es, Es._dominantDirection = Bs, Ys.isCube = !0, Ys.format = 5, Ys.type = 0, Ys.generateMipMaps = !0, Ys._cachedAnisotropicFilteringLevel = null, Ys.generateMipMaps = !0, Ys.width = xs, Ys.height = xs, Gs.updateTextureSamplingMode(3, Ys), await es(Ys, [ds], !1, fs), Gs.generateMipMapsForCubemap(Ys), Ys.isReady = !0
    }
    async function es(ss, ds, Bs) {
      let Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ks;
      if (!(0, fs.m)(ss.width)) throw new Error("Texture size must be a power of two");
      const qs = (0, Gs.ILog2)(ss.width) + 1,
        ws = ss.IK();
      let Ls = !1,
        Vs = !1,
        Fs = null,
        is = null,
        Os = null;
      const us = ws.getCaps();
      us.textureLOD ? ws._features.supportRenderAndCopyToLodForFloatTextures ? us.textureHalfFloatRender && us.textureHalfFloatLinearFiltering ? (Ls = !0, ss.type = 2) : us.textureFloatRender && us.textureFloatLinearFiltering && (Ls = !0, ss.type = 1) : Ls = !1 : (Ls = !1, Vs = Bs);
      let gs = 0;
      if (Ls) ws.isWebGPU ? (gs = 1, await xs.e(695).then((() => xs(67306)))) : await xs.e(677).then((() => xs(67312))), Fs = new Es.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, ws, !1, void 0, ss.type, void 0, null, !1, void 0, gs), ss._isRGBD = !1, ss.invertY = !1, is = ws.createRenderTargetCubeTexture(ss.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ss.type,
        format: 5
      });
      else if (ss._isRGBD = !0, ss.invertY = !0, Vs) {
        const ds = 3;
        Os = {};
        const xs = ss._lodGenerationScale,
          fs = ss._lodGenerationOffset;
        for (let Bs = 0; Bs < ds; Bs++) {
          const Gs = (qs - 1) * xs + fs,
            Ys = fs + (Gs - fs) * (1 - Bs / (ds - 1)),
            Es = Math.round(Math.min(Math.max(Ys, 0), Gs)),
            Ns = new Xs.b(ws, 2);
          Ns.isCube = !0, Ns.invertY = !0, Ns.generateMipMaps = !1, ws.updateTextureSamplingMode(2, Ns);
          const Ks = new rs.e(null);
          switch (Ks._isCube = !0, Ks._texture = Ns, Os[Es] = Ks, Bs) {
            case 0:
              ss._lodTextureLow = Ks;
              break;
            case 1:
              ss._lodTextureMid = Ks;
              break;
            case 2:
              ss._lodTextureHigh = Ks
          }
        }
      }
      const es = [];
      for (let xs = 0; xs < ds.length; xs++)
        for (let fs = 0; fs < 6; fs++) {
          const Bs = ds[xs][fs],
            Gs = (0, Ns.o)(Bs),
            Xs = new Blob([Gs], {
              type: Ys
            }),
            rs = URL.createObjectURL(Xs);
          let Es;
          if (ws._features.forceBitmapOverHTMLImageElement) Es = ws.createImageBitmap(Xs, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async ds => await ps(ds, ws, Ls, Fs, rs, fs, xs, Vs, Os, is, ss)));
          else {
            const ds = new Image;
            ds.src = rs, Es = new Promise(((Bs, Gs) => {
              ds.onload = () => {
                ps(ds, ws, Ls, Fs, rs, fs, xs, Vs, Os, is, ss).then((() => Bs())).catch((ss => {
                  Gs(ss)
                }))
              }, ds.onerror = ss => {
                Gs(ss)
              }
            }))
          }
          es.push(Es)
        }
      if (await Promise.all(es), ds.length < qs) {
        let xs;
        const fs = Math.pow(2, qs - 1 - ds.length),
          Bs = fs * fs * 4;
        switch (ss.type) {
          case 0:
            xs = new Uint8Array(Bs);
            break;
          case 2:
            xs = new Uint16Array(Bs);
            break;
          case 1:
            xs = new Float32Array(Bs)
        }
        for (let Gs = ds.length; Gs < qs; Gs++)
          for (let ds = 0; ds < 6; ds++) ws._uploadArrayBufferViewToTexture(is?.texture || ss, xs, ds, Gs)
      }
      if (is) {
        const ds = ss._irradianceTexture;
        ss._irradianceTexture = null, ws._releaseTexture(ss), is._swapAndDie(ss), ss._irradianceTexture = ds
      }
      Fs && Fs.dispose(), Vs && (ss._lodTextureHigh && ss._lodTextureHigh._texture && (ss._lodTextureHigh._texture.isReady = !0), ss._lodTextureMid && ss._lodTextureMid._texture && (ss._lodTextureMid._texture.isReady = !0), ss._lodTextureLow && ss._lodTextureLow._texture && (ss._lodTextureLow._texture.isReady = !0))
    }

    function Rs(ss, ds) {
      const xs = (ds = Vs(ds)).irradiance;
      if (!xs) return;
      const fs = new Ys.d;
      Bs.o.FromArrayToRef(xs.x, 0, fs.x), Bs.o.FromArrayToRef(xs.y, 0, fs.y), Bs.o.FromArrayToRef(xs.z, 0, fs.z), Bs.o.FromArrayToRef(xs.xx, 0, fs.xx), Bs.o.FromArrayToRef(xs.yy, 0, fs.yy), Bs.o.FromArrayToRef(xs.zz, 0, fs.zz), Bs.o.FromArrayToRef(xs.yz, 0, fs.yz), Bs.o.FromArrayToRef(xs.zx, 0, fs.zx), Bs.o.FromArrayToRef(xs.xy, 0, fs.xy), ss._sphericalPolynomial = fs
    }
    var Ss = xs(56726);
    class bs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, ds, xs, fs, Bs) {
        if (Array.isArray(ss)) return;
        const Gs = Ls(ss);
        if (Gs) {
          ds.width = Gs.width, ds.height = Gs.width;
          try {
            (0, Ss.d)(), Rs(ds, Gs), Os(ds, ss, Gs).then((() => {
              ds.isReady = !0, ds.onLoadedObservable.notifyObservers(ds), ds.onLoadedObservable.clear(), fs && fs()
            }), (ss => {
              Bs?.("Can not upload environment levels", ss)
            }))
          } catch (Ys) {
            Bs?.("Can not upload environment file", Ys)
          }
        } else Bs && Bs("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  56726: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    var fs = xs(56681),
      Bs = xs(43715);
    let Gs = !1;

    function Ys() {
      Gs || (Gs = !0, Bs.e.prototype._sphericalPolynomialTargetSize = 0, Bs.e.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(Bs.e.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = fs.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ss => {
              this._texture._sphericalPolynomial = ss, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(ss) {
          this._texture && (this._texture._sphericalPolynomial = ss)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  56681: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Es
    });
    var fs = xs(40273),
      Bs = xs(40301),
      Gs = xs(43709),
      Ys = xs(40277),
      Xs = xs(40390);
    class rs {
      constructor(ss, ds, xs, fs) {
        this.name = ss, this.worldAxisForNormal = ds, this.worldAxisForFileX = xs, this.worldAxisForFileY = fs
      }
    }
    class Es {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.x_()?.IK().flushFramebuffer();
        const ds = ss.getSize().width,
          xs = ss._sphericalPolynomialTargetSize,
          fs = xs > 0 ? this._NearestPow2Floor(xs) : 0,
          Bs = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          Gs = fs > 0 && fs < ds && Bs,
          Ys = Gs ? Math.max(0, Math.round(Math.log2(ds / fs))) : 0,
          Xs = Gs ? Math.max(1, Math.floor(ds / Math.pow(2, Ys))) : ds,
          rs = ss.readPixels(0, Ys, void 0, !1),
          Es = ss.readPixels(1, Ys, void 0, !1);
        let qs, Ns;
        ss.isRenderTarget ? (qs = ss.readPixels(3, Ys, void 0, !1), Ns = ss.readPixels(2, Ys, void 0, !1)) : (qs = ss.readPixels(2, Ys, void 0, !1), Ns = ss.readPixels(3, Ys, void 0, !1));
        const Ks = ss.readPixels(4, Ys, void 0, !1),
          ws = ss.readPixels(5, Ys, void 0, !1),
          Ls = ss.gammaSpace,
          Vs = fs > 0 && fs < ds && !Gs;
        return new Promise((ss => {
          Promise.all([Es, rs, qs, Ns, Ks, ws]).then((xs => {
            let [Bs, Gs, Ys, rs, Es, qs] = xs, Ns = Xs;
            if (Vs) {
              const ss = 4;
              Bs = this._DownsampleFace(Bs, ds, fs, ss), Gs = this._DownsampleFace(Gs, ds, fs, ss), Ys = this._DownsampleFace(Ys, ds, fs, ss), rs = this._DownsampleFace(rs, ds, fs, ss), Es = this._DownsampleFace(Es, ds, fs, ss), qs = this._DownsampleFace(qs, ds, fs, ss), Ns = fs
            }
            const Ks = {
              size: Ns,
              right: Gs,
              left: Bs,
              up: Ys,
              down: rs,
              front: Es,
              back: qs,
              format: 5,
              type: Bs instanceof Float32Array ? 1 : 0,
              gammaSpace: Ls
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(Ks))
          }))
        }))
      }
      static _AreaElement(ss, ds) {
        return Math.atan2(ss * ds, Math.sqrt(ss * ss + ds * ds + 1))
      }
      static _DownsampleFace(ss, ds, xs, fs) {
        const Bs = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          Gs = xs * xs * fs,
          Ys = new Float32Array(Gs),
          Xs = ds / xs,
          rs = 1 / (Xs * Xs);
        for (let qs = 0; qs < xs; qs++) {
          const ss = Math.floor(qs * Xs),
            Gs = Math.floor((qs + 1) * Xs);
          for (let Es = 0; Es < xs; Es++) {
            const Ns = Math.floor(Es * Xs),
              Ks = Math.floor((Es + 1) * Xs),
              ws = (qs * xs + Es) * fs;
            for (let xs = 0; xs < fs; xs++) {
              let Xs = 0;
              for (let Ys = ss; Ys < Gs; Ys++)
                for (let ss = Ns; ss < Ks; ss++) Xs += Bs[(Ys * ds + ss) * fs + xs];
              Ys[ws + xs] = Xs * rs
            }
          }
        }
        if (ss instanceof Float32Array) return Ys;
        const Es = new(0, ss.constructor)(Gs);
        for (let qs = 0; qs < Gs; qs++) Es[qs] = Ys[qs] + .5 | 0;
        return Es
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xs = ds > 0 ? this._NearestPow2Floor(ds) : 0;
        if (xs > 0 && ss.size > xs) {
          const ds = 5 === ss.format ? 4 : 3,
            fs = ["right", "left", "up", "down", "front", "back"],
            Bs = {};
          for (const Gs of fs) Bs[Gs] = this._DownsampleFace(ss[Gs], ss.size, xs, ds);
          ss = {
            ...ss,
            ...Bs,
            size: xs
          }
        }
        const fs = new Gs.b;
        let rs = 0;
        const Es = 2 / ss.size,
          qs = Es,
          Ns = .5 * Es,
          Ks = Ns - 1;
        for (let Gs = 0; Gs < 6; Gs++) {
          const ds = this._FileFaces[Gs],
            xs = ss[ds.name];
          let ws = Ks;
          const Ls = 5 === ss.format ? 4 : 3;
          for (let Gs = 0; Gs < ss.size; Gs++) {
            let Vs = Ks;
            for (let qs = 0; qs < ss.size; qs++) {
              const Ks = ds.worldAxisForFileX.scale(Vs).add(ds.worldAxisForFileY.scale(ws)).add(ds.worldAxisForNormal);
              Ks.normalize();
              const Fs = this._AreaElement(Vs - Ns, ws - Ns) - this._AreaElement(Vs - Ns, ws + Ns) - this._AreaElement(Vs + Ns, ws - Ns) + this._AreaElement(Vs + Ns, ws + Ns);
              let is = xs[Gs * ss.size * Ls + qs * Ls + 0],
                Os = xs[Gs * ss.size * Ls + qs * Ls + 1],
                ps = xs[Gs * ss.size * Ls + qs * Ls + 2];
              isNaN(is) && (is = 0), isNaN(Os) && (Os = 0), isNaN(ps) && (ps = 0), 0 === ss.type && (is /= 255, Os /= 255, ps /= 255), ss.gammaSpace && (is = Math.pow((0, Bs.Clamp)(is), Ys.e), Os = Math.pow((0, Bs.Clamp)(Os), Ys.e), ps = Math.pow((0, Bs.Clamp)(ps), Ys.e));
              const us = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(is, Os, ps);
                if (ss > us) {
                  const ds = us / ss;
                  is *= ds, Os *= ds, ps *= ds
                }
              } else is = (0, Bs.Clamp)(is, 0, us), Os = (0, Bs.Clamp)(Os, 0, us), ps = (0, Bs.Clamp)(ps, 0, us);
              const gs = new Xs.c(is, Os, ps);
              fs.addLight(Ks, gs, Fs), rs += Fs, Vs += Es
            }
            ws += qs
          }
        }
        const ws = 6 * (4 * Math.PI) / 6 / rs;
        return fs.scaleInPlace(ws), fs.convertIncidentRadianceToIrradiance(), fs.convertIrradianceToLambertianRadiance(), Gs.d.FromHarmonics(fs)
      }
    }
    Es._FileFaces = [new rs("right", new fs.o(1, 0, 0), new fs.o(0, 0, -1), new fs.o(0, -1, 0)), new rs("left", new fs.o(-1, 0, 0), new fs.o(0, 0, 1), new fs.o(0, -1, 0)), new rs("up", new fs.o(0, 1, 0), new fs.o(1, 0, 0), new fs.o(0, 0, 1)), new rs("down", new fs.o(0, -1, 0), new fs.o(1, 0, 0), new fs.o(0, 0, -1)), new rs("front", new fs.o(0, 0, 1), new fs.o(1, 0, 0), new fs.o(0, -1, 0)), new rs("back", new fs.o(0, 0, -1), new fs.o(-1, 0, 0), new fs.o(0, -1, 0))], Es.MAX_HDRI_VALUE = 4096, Es.PRESERVE_CLAMPED_COLORS = !1
  },
  56710: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs
    });
    var fs = xs(56704),
      Bs = xs(56712);
    class Gs {
      static ExpandRGBDTexture(ss) {
        const ds = ss._texture;
        if (!ds || !ss.isRGBD) return;
        const Bs = ds.IK(),
          Gs = Bs.getCaps(),
          Ys = ds.isReady;
        let Xs = !1;
        Gs.textureHalfFloatRender && Gs.textureHalfFloatLinearFiltering ? (Xs = !0, ds.type = 2) : Gs.textureFloatRender && Gs.textureFloatLinearFiltering && (Xs = !0, ds.type = 1), Xs && (ds.isReady = !1, ds._isRGBD = !1, ds.invertY = !1);
        const rs = async () => {
          const Gs = Bs.isWebGPU,
            Ys = Gs ? 1 : 0;
          ds.isReady = !1, Gs ? await xs.e(695).then((() => xs(67306))) : await xs.e(677).then((() => xs(67312)));
          const Xs = new fs.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Bs, !1, void 0, ds.type, void 0, null, !1, void 0, Ys);
          Xs.externalTextureSamplerBinding = !0;
          const rs = Bs.createRenderTargetTexture(ds.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: ds.samplingMode,
            type: ds.type,
            format: 5
          });
          Xs.onEffectCreatedObservable.addOnce((xs => {
            xs.executeWhenCompiled((() => {
              Xs.onApply = ss => {
                ss._bindTexture("textureSampler", ds), ss.setFloat2("scale", 1, 1)
              }, ss.x_()?.postProcessManager.directRender([Xs], rs, !0), Bs.restoreDefaultFramebuffer(), Bs._releaseTexture(ds), Xs && Xs.dispose(), rs._swapAndDie(ds), ds.isReady = !0
            }))
          }))
        };
        Xs && (Ys ? rs() : ss.onLoadObservable.addOnce(rs))
      }
      static async EncodeTextureToRGBD(ss, ds) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return ds.IK().isWebGPU ? await xs.e(696).then((() => xs(67325))) : await xs.e(678).then((() => xs(67321))), await (0, Bs.d)("rgbdEncode", ss, ds, fs, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);